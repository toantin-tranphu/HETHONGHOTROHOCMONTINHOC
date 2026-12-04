import type { SubmissionRecord } from "../types/curriculum";

const DEFAULT_SPREADSHEET_TITLE = "Sao lưu kết quả Tin học - THPT Trần Phú";
const LINKED_SHEET_STORAGE_PREFIX = "tinhoc_gsheet_link_v1_";

export interface LinkedSpreadsheetInfo {
  spreadsheetId: string;
  title: string;
  spreadsheetUrl: string;
  lastSyncedAt?: string;
}

export interface ClassSheetPlan {
  className: string;
  localCount: number;
  willCreateTab: boolean;
}

export interface BackupPlan {
  targetIsNew: boolean;
  spreadsheetId?: string;
  spreadsheetUrl?: string;
  spreadsheetTitle: string;
  totalLocalRecords: number;
  classPlans: ClassSheetPlan[];
}

export interface BackupResult {
  spreadsheetId: string;
  spreadsheetUrl: string;
  spreadsheetTitle: string;
  sheetsUpdated: { className: string; rowCount: number }[];
  totalRowsWritten: number;
  syncedAt: string;
}

interface SheetMetadataResponse {
  spreadsheetId: string;
  spreadsheetUrl: string;
  properties?: { title?: string };
  sheets?: Array<{
    properties?: {
      sheetId?: number;
      title?: string;
      index?: number;
    };
  }>;
}

export class GoogleApiAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GoogleApiAuthError";
  }
}

export function loadLinkedSpreadsheet(userUid: string): LinkedSpreadsheetInfo | null {
  if (!userUid) return null;
  try {
    const raw = localStorage.getItem(`${LINKED_SHEET_STORAGE_PREFIX}${userUid}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LinkedSpreadsheetInfo>;
    if (!parsed.spreadsheetId || !parsed.title || !parsed.spreadsheetUrl) {
      return null;
    }
    return {
      spreadsheetId: parsed.spreadsheetId,
      title: parsed.title,
      spreadsheetUrl: parsed.spreadsheetUrl,
      lastSyncedAt: parsed.lastSyncedAt
    };
  } catch {
    return null;
  }
}

export function saveLinkedSpreadsheet(
  userUid: string,
  info: LinkedSpreadsheetInfo
): void {
  if (!userUid) return;
  try {
    localStorage.setItem(
      `${LINKED_SHEET_STORAGE_PREFIX}${userUid}`,
      JSON.stringify(info)
    );
  } catch {
    // Ignore localStorage persistence error
  }
}

export function clearLinkedSpreadsheet(userUid: string): void {
  if (!userUid) return;
  try {
    localStorage.removeItem(`${LINKED_SHEET_STORAGE_PREFIX}${userUid}`);
  } catch {
    // Ignore localStorage removal error
  }
}

export function parseSpreadsheetIdFromInput(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;
  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch?.[1]) return urlMatch[1];
  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return trimmed;
  return null;
}

export function sanitizeSheetTabName(rawClass: string): string {
  const cleaned = rawClass
    .replace(/[\\/?*[\]:]/g, "-")
    .trim()
    .slice(0, 100);
  return cleaned || "Chưa phân lớp";
}

function escapeA1SheetName(sheetName: string): string {
  return `'${sheetName.replace(/'/g, "''")}'`;
}

async function googleFetch<T>(
  url: string,
  accessToken: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...(init?.headers ?? {})
    }
  });

  if (res.status === 401) {
    throw new GoogleApiAuthError(
      "Phiên đăng nhập Google đã hết hạn. Vui lòng đăng nhập lại bằng Google."
    );
  }

  if (!res.ok) {
    let detail = `Lỗi Google API (${res.status})`;
    try {
      const errBody = (await res.json()) as {
        error?: { message?: string };
      };
      if (errBody?.error?.message) {
        detail = errBody.error.message;
      }
    } catch {
      // Ignore JSON parse error
    }
    throw new Error(detail);
  }

  return (await res.json()) as T;
}

async function verifySpreadsheetAccessible(
  accessToken: string,
  spreadsheetId: string
): Promise<SheetMetadataResponse | null> {
  try {
    // Check Drive trashed status first so we don't write to a deleted file.
    const driveMeta = await googleFetch<{
      id: string;
      trashed?: boolean;
      mimeType?: string;
    }>(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(
        spreadsheetId
      )}?fields=id,trashed,mimeType`,
      accessToken
    );

    if (
      driveMeta.trashed ||
      driveMeta.mimeType !== "application/vnd.google-apps.spreadsheet"
    ) {
      return null;
    }

    return await googleFetch<SheetMetadataResponse>(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
        spreadsheetId
      )}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets.properties`,
      accessToken
    );
  } catch (err) {
    if (err instanceof GoogleApiAuthError) throw err;
    return null;
  }
}

export async function linkCustomSpreadsheet(
  accessToken: string,
  userUid: string,
  urlOrId: string
): Promise<LinkedSpreadsheetInfo> {
  const parsedId = parseSpreadsheetIdFromInput(urlOrId);
  if (!parsedId) {
    throw new Error(
      "Đường dẫn hoặc mã Google Sheet không hợp lệ. Vui lòng kiểm tra lại."
    );
  }

  const meta = await verifySpreadsheetAccessible(accessToken, parsedId);
  if (!meta) {
    throw new Error(
      "Không thể truy cập tệp Google Sheet này với tài khoản Google hiện tại."
    );
  }

  const info: LinkedSpreadsheetInfo = {
    spreadsheetId: meta.spreadsheetId,
    title: meta.properties?.title || "Bảng điểm Google Sheet",
    spreadsheetUrl:
      meta.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${meta.spreadsheetId}/edit`
  };
  saveLinkedSpreadsheet(userUid, info);
  return info;
}

export async function resolveOrDiscoverSpreadsheet(
  accessToken: string,
  userUid: string
): Promise<SheetMetadataResponse | null> {
  const saved = loadLinkedSpreadsheet(userUid);
  if (saved) {
    const existing = await verifySpreadsheetAccessible(
      accessToken,
      saved.spreadsheetId
    );
    if (existing) {
      saveLinkedSpreadsheet(userUid, {
        ...saved,
        title: existing.properties?.title || saved.title,
        spreadsheetUrl: existing.spreadsheetUrl || saved.spreadsheetUrl
      });
      return existing;
    }
    clearLinkedSpreadsheet(userUid);
  }

  const q = `name = '${DEFAULT_SPREADSHEET_TITLE.replace(
    /'/g,
    "\\'"
  )}' and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false`;

  const searchRes = await googleFetch<{
    files?: Array<{ id: string; name: string; webViewLink?: string }>;
  }>(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(
      q
    )}&orderBy=modifiedTime%20desc&pageSize=1&fields=files(id,name,webViewLink)`,
    accessToken
  );

  const firstFile = searchRes.files?.[0];
  if (!firstFile) return null;

  const meta = await googleFetch<SheetMetadataResponse>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      firstFile.id
    )}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets.properties`,
    accessToken
  );

  saveLinkedSpreadsheet(userUid, {
    spreadsheetId: meta.spreadsheetId,
    title: meta.properties?.title || DEFAULT_SPREADSHEET_TITLE,
    spreadsheetUrl:
      meta.spreadsheetUrl ||
      firstFile.webViewLink ||
      `https://docs.google.com/spreadsheets/d/${meta.spreadsheetId}/edit`
  });

  return meta;
}

export function groupRecordsByClass(
  records: SubmissionRecord[]
): Map<string, SubmissionRecord[]> {
  const map = new Map<string, SubmissionRecord[]>();
  for (const record of records) {
    const classTab = sanitizeSheetTabName(record.student_class);
    const list = map.get(classTab) ?? [];
    list.push(record);
    map.set(classTab, list);
  }
  return new Map(
    [...map.entries()].sort(([a], [b]) => a.localeCompare(b, "vi"))
  );
}

export async function prepareBackupPlan(
  accessToken: string,
  userUid: string,
  records: SubmissionRecord[]
): Promise<{
  plan: BackupPlan;
  metadata: SheetMetadataResponse | null;
}> {
  const grouped = groupRecordsByClass(records);
  const metadata = await resolveOrDiscoverSpreadsheet(accessToken, userUid);

  const existingTabNames = new Set(
    (metadata?.sheets ?? [])
      .map((s) => s.properties?.title)
      .filter((t): t is string => Boolean(t))
  );

  const classPlans: ClassSheetPlan[] = [...grouped.entries()].map(
    ([className, items]) => ({
      className,
      localCount: items.length,
      willCreateTab: !existingTabNames.has(className)
    })
  );

  return {
    metadata,
    plan: {
      targetIsNew: !metadata,
      spreadsheetId: metadata?.spreadsheetId,
      spreadsheetUrl: metadata?.spreadsheetUrl,
      spreadsheetTitle: metadata?.properties?.title || DEFAULT_SPREADSHEET_TITLE,
      totalLocalRecords: records.length,
      classPlans
    }
  };
}

const SHEET_HEADERS = [
  "STT",
  "Họ và tên",
  "Lớp",
  "Khối",
  "Bài học / Đánh giá",
  "Loại bài",
  "Phần I (đúng/tổng)",
  "Điểm Phần I",
  "Phần II (đúng/tổng)",
  "Điểm Phần II",
  "Tổng điểm",
  "Thang điểm",
  "Thời gian nộp",
  "Bài tự luận",
  "Mã bài nộp"
];

function recordToRow(
  index: number,
  record: SubmissionRecord
): (string | number)[] {
  const formattedTime = new Date(record.submitted_at).toLocaleString("vi-VN");
  const typeLabel = record.lesson_id.includes("assessment")
    ? "Kiểm tra ĐGTX"
    : "Ôn tập bài học";

  return [
    index,
    record.student_name,
    record.student_class,
    `Khối ${record.grade}`,
    record.lesson_title,
    typeLabel,
    `${record.part1_correct}/${record.part1_total}`,
    record.part1_score,
    `${record.part2_correct}/${record.part2_total}`,
    record.part2_score,
    record.score,
    record.total_possible,
    formattedTime,
    record.essay_answer || "",
    record.id
  ];
}

function parseLocaleOrIsoDate(value: string): number {
  const isoTs = Date.parse(value);
  if (!Number.isNaN(isoTs)) return isoTs;
  // Handle Vietnamese format like "17:09:15, 03/12/2026" or "03/12/2026, 17:09:15"
  const match = value.match(
    /(\d{1,2})[/:](\d{1,2})[/:](\d{2,4}).*?(\d{1,2})\/(\d{1,2})\/(\d{4})/
  );
  if (match) {
    const [, hh, mm, ss, dd, mo, yyyy] = match;
    return new Date(
      Number(yyyy),
      Number(mo) - 1,
      Number(dd),
      Number(hh),
      Number(mm),
      Number(ss)
    ).getTime();
  }
  return 0;
}

export async function executeGoogleSheetsBackup(
  accessToken: string,
  userUid: string,
  records: SubmissionRecord[],
  existingMetadata: SheetMetadataResponse | null
): Promise<BackupResult> {
  if (records.length === 0) {
    throw new Error("Chưa có dữ liệu bài làm để sao lưu.");
  }

  const grouped = groupRecordsByClass(records);
  const classNames = [...grouped.keys()];

  let meta = existingMetadata;
  if (!meta) {
    meta = await googleFetch<SheetMetadataResponse>(
      "https://sheets.googleapis.com/v4/spreadsheets",
      accessToken,
      {
        method: "POST",
        body: JSON.stringify({
          properties: {
            title: DEFAULT_SPREADSHEET_TITLE,
            locale: "vi_VN"
          },
          sheets: classNames.map((name) => ({
            properties: {
              title: name,
              gridProperties: { frozenRowCount: 1 }
            }
          }))
        })
      }
    );
  }

  const spreadsheetId = meta.spreadsheetId;
  const spreadsheetTitle = meta.properties?.title || DEFAULT_SPREADSHEET_TITLE;
  const spreadsheetUrl =
    meta.spreadsheetUrl ||
    `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;

  // Refresh sheet map and add any missing class tabs
  const currentSheets = new Map<string, number>();
  for (const s of meta.sheets ?? []) {
    if (s.properties?.title && typeof s.properties.sheetId === "number") {
      currentSheets.set(s.properties.title, s.properties.sheetId);
    }
  }

  const missingClasses = classNames.filter((name) => !currentSheets.has(name));
  if (missingClasses.length > 0) {
    const addRes = await googleFetch<{
      replies?: Array<{
        addSheet?: { properties?: { sheetId?: number; title?: string } };
      }>;
    }>(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
        spreadsheetId
      )}:batchUpdate`,
      accessToken,
      {
        method: "POST",
        body: JSON.stringify({
          requests: missingClasses.map((name) => ({
            addSheet: {
              properties: {
                title: name,
                gridProperties: { frozenRowCount: 1 }
              }
            }
          }))
        })
      }
    );

    for (const reply of addRes.replies ?? []) {
      const props = reply.addSheet?.properties;
      if (props?.title && typeof props.sheetId === "number") {
        currentSheets.set(props.title, props.sheetId);
      }
    }

    // If a leftover default empty Sheet1 exists alongside our class sheets, remove it cleanly
    const defaultSheetId = currentSheets.get("Sheet1");
    if (typeof defaultSheetId === "number" && !grouped.has("Sheet1")) {
      try {
        const sheet1Values = await googleFetch<{ values?: string[][] }>(
          `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
            spreadsheetId
          )}/values/${encodeURIComponent("Sheet1!A1:B2")}`,
          accessToken
        );
        if (!sheet1Values.values || sheet1Values.values.length === 0) {
          await googleFetch(
            `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
              spreadsheetId
            )}:batchUpdate`,
            accessToken,
            {
              method: "POST",
              body: JSON.stringify({
                requests: [{ deleteSheet: { sheetId: defaultSheetId } }]
              })
            }
          );
          currentSheets.delete("Sheet1");
        }
      } catch {
        // Keep Sheet1 if checking/deleting fails
      }
    }
  }

  const sheetsUpdated: { className: string; rowCount: number }[] = [];
  let totalRowsWritten = 0;

  for (const [className, classRecords] of grouped.entries()) {
    const escapedTab = escapeA1SheetName(className);
    const idColIndex = SHEET_HEADERS.length - 1;

    // Read existing rows in this class sheet to deduplicate and merge by Mã bài nộp (ID)
    const mergedById = new Map<
      string,
      { sortTs: number; values: (string | number)[] }
    >();

    try {
      const existingData = await googleFetch<{ values?: string[][] }>(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
          spreadsheetId
        )}/values/${encodeURIComponent(`${escapedTab}!A1:O10000`)}`,
        accessToken
      );

      const rows = existingData.values ?? [];
      const hasMatchingHeader =
        rows.length > 0 && rows[0]?.[idColIndex] === "Mã bài nộp";

      if (hasMatchingHeader) {
        for (let i = 1; i < rows.length; i++) {
          const row = rows[i];
          if (!row || row.length === 0) continue;
          const rowId = String(row[idColIndex] || "").trim();
          const key = rowId || `legacy-${i}`;
          const padded: (string | number)[] = Array.from(
            { length: SHEET_HEADERS.length },
            (_, colIdx) => row[colIdx] ?? ""
          );
          mergedById.set(key, {
            sortTs: parseLocaleOrIsoDate(String(padded[12] ?? "")),
            values: padded
          });
        }
      }
    } catch {
      // Tab may be empty or newly created
    }

    for (const rec of classRecords) {
      mergedById.set(rec.id, {
        sortTs: Date.parse(rec.submitted_at) || 0,
        values: recordToRow(0, rec)
      });
    }

    const sortedRows = [...mergedById.values()]
      .sort((a, b) => b.sortTs - a.sortTs)
      .map((entry, idx) => {
        const rowCopy = [...entry.values];
        rowCopy[0] = idx + 1;
        return rowCopy;
      });

    // Clear previous values on the class sheet then write fresh sorted rows
    await googleFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
        spreadsheetId
      )}/values/${encodeURIComponent(`${escapedTab}!A1:O10000`)}:clear`,
      accessToken,
      { method: "POST", body: JSON.stringify({}) }
    );

    const payloadRows = [SHEET_HEADERS, ...sortedRows];
    await googleFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
        spreadsheetId
      )}/values/${encodeURIComponent(
        `${escapedTab}!A1`
      )}?valueInputOption=RAW`,
      accessToken,
      {
        method: "PUT",
        body: JSON.stringify({
          range: `${escapedTab}!A1`,
          majorDimension: "ROWS",
          values: payloadRows
        })
      }
    );

    const sheetId = currentSheets.get(className);
    if (typeof sheetId === "number") {
      try {
        await googleFetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
            spreadsheetId
          )}:batchUpdate`,
          accessToken,
          {
            method: "POST",
            body: JSON.stringify({
              requests: [
                {
                  updateSheetProperties: {
                    properties: {
                      sheetId,
                      gridProperties: { frozenRowCount: 1 }
                    },
                    fields: "gridProperties.frozenRowCount"
                  }
                },
                {
                  repeatCell: {
                    range: {
                      sheetId,
                      startRowIndex: 0,
                      endRowIndex: 1,
                      startColumnIndex: 0,
                      endColumnIndex: SHEET_HEADERS.length
                    },
                    cell: {
                      userEnteredFormat: {
                        backgroundColor: {
                          red: 0.094,
                          green: 0.169,
                          blue: 0.286
                        },
                        textFormat: {
                          foregroundColor: { red: 1, green: 1, blue: 1 },
                          bold: true
                        }
                      }
                    },
                    fields:
                      "userEnteredFormat(backgroundColor,textFormat)"
                  }
                },
                {
                  autoResizeDimensions: {
                    dimensions: {
                      sheetId,
                      dimension: "COLUMNS",
                      startIndex: 0,
                      endIndex: SHEET_HEADERS.length - 1
                    }
                  }
                }
              ]
            })
          }
        );
      } catch {
        // Formatting is non-critical; data is already written
      }
    }

    sheetsUpdated.push({ className, rowCount: sortedRows.length });
    totalRowsWritten += sortedRows.length;
  }

  const syncedAt = new Date().toISOString();
  saveLinkedSpreadsheet(userUid, {
    spreadsheetId,
    title: spreadsheetTitle,
    spreadsheetUrl,
    lastSyncedAt: syncedAt
  });

  return {
    spreadsheetId,
    spreadsheetUrl,
    spreadsheetTitle,
    sheetsUpdated,
    totalRowsWritten,
    syncedAt
  };
}
