import type { SubmissionRecord } from "../types/curriculum";

const STORAGE_KEY = "tinhoc_thpt_submissions_v1";
const MAX_RECORDS = 999;

export function loadSubmissions(): SubmissionRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSubmission(record: SubmissionRecord): { ok: boolean; records: SubmissionRecord[]; reason?: string } {
  const current = loadSubmissions();
  if (current.length >= MAX_RECORDS) {
    return { ok: false, records: current, reason: "Đã đạt giới hạn lưu trữ (999 bài)." };
  }
  const updated = [record, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return { ok: true, records: updated };
  } catch {
    return { ok: false, records: current, reason: "Không thể lưu vào bộ nhớ trình duyệt." };
  }
}

export function deleteSubmissionById(id: string): SubmissionRecord[] {
  const updated = loadSubmissions().filter((item) => item.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage write error
  }
  return updated;
}

export function clearAllSubmissions(): SubmissionRecord[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal error
  }
  return [];
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportSubmissionsCsv(records: SubmissionRecord[]): void {
  const headers = [
    "Thời gian nộp",
    "Khối",
    "Lớp",
    "Họ và tên",
    "Bài học / Đánh giá",
    "Phần I đúng",
    "Phần I điểm",
    "Phần II đúng",
    "Phần II điểm",
    "Tổng điểm",
    "Thang điểm",
    "Câu trả lời tự luận"
  ];

  const rows = records.map((r) => [
    new Date(r.submitted_at).toLocaleString("vi-VN"),
    `Khối ${r.grade}`,
    r.student_class,
    r.student_name,
    r.lesson_title,
    `${r.part1_correct}/${r.part1_total}`,
    r.part1_score,
    `${r.part2_correct}/${r.part2_total}`,
    r.part2_score,
    r.score,
    r.total_possible,
    r.essay_answer || ""
  ]);

  const csvContent =
    "\uFEFF" +
    [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(","))
      .join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ket-qua-tin-hoc-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
