import type { User } from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
  type Unsubscribe
} from "firebase/firestore";
import type { GradeKey, SubmissionRecord } from "../types/curriculum";
import firebaseConfig from "../../firebase-applet-config.json";
import {
  auth,
  db,
  handleFirestoreError,
  OperationType
} from "./firebaseClient";

export const ADMIN_EMAIL = "toantin@tranphudlk.edu.vn";
const SUBMISSIONS_COLLECTION = "submissions";
const ADMINS_COLLECTION = "admins";

type TfCode = "T" | "F" | "N";

interface FirestoreRestValue {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  timestampValue?: string;
  arrayValue?: {
    values?: FirestoreRestValue[];
  };
}

function isTransportUnavailableError(error: unknown): boolean {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code || "")
      : "";
  const msg = error instanceof Error ? error.message : String(error);
  return (
    code === "unavailable" ||
    msg.includes("code=unavailable") ||
    msg.includes("the client is offline") ||
    msg.includes("Could not reach Cloud Firestore backend") ||
    msg.includes("Failed to get document because the client is offline")
  );
}

function fromRestValue(val: FirestoreRestValue | undefined): unknown {
  if (!val) return undefined;
  if (val.stringValue !== undefined) return val.stringValue;
  if (val.integerValue !== undefined) return Number(val.integerValue);
  if (val.doubleValue !== undefined) return Number(val.doubleValue);
  if (val.timestampValue !== undefined) return val.timestampValue;
  if (val.arrayValue !== undefined) {
    return (val.arrayValue.values || []).map((item) => fromRestValue(item));
  }
  return undefined;
}

function buildSubmissionFields(
  record: SubmissionRecord,
  docId: string,
  uid: string
) {
  const { multiple_answers, truefalse_answers } = parseAnswersForFirestore(
    record.answers_json
  );
  const safeLessonId = record.lesson_id
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 64);

  return {
    id: docId,
    student_name: record.student_name.trim().slice(0, 120) || "Học sinh",
    student_class: record.student_class.trim().slice(0, 20) || "Khác",
    grade: (record.grade === "10" || record.grade === "11" || record.grade === "12"
      ? record.grade
      : "10") as GradeKey,
    lesson_id: safeLessonId || "lesson",
    lesson_title: record.lesson_title.trim().slice(0, 200) || "Bài tập",
    part1_correct: Math.max(0, Math.min(100, Math.trunc(record.part1_correct))),
    part1_total: Math.max(0, Math.min(100, Math.trunc(record.part1_total))),
    part1_score: Math.max(0, Math.min(100, Number(record.part1_score) || 0)),
    part2_correct: Math.max(0, Math.min(100, Math.trunc(record.part2_correct))),
    part2_total: Math.max(0, Math.min(100, Math.trunc(record.part2_total))),
    part2_score: Math.max(0, Math.min(100, Number(record.part2_score) || 0)),
    score: Math.max(0, Math.min(100, Number(record.score) || 0)),
    total_possible: Math.max(
      0,
      Math.min(100, Number(record.total_possible) || 0)
    ),
    correct_count: Math.max(0, Math.min(200, Math.trunc(record.correct_count))),
    wrong_count: Math.max(0, Math.min(200, Math.trunc(record.wrong_count))),
    multiple_answers,
    truefalse_answers,
    essay_answer: (record.essay_answer || "").slice(0, 5000),
    submitted_at: (record.submitted_at || new Date().toISOString()).slice(
      0,
      40
    ),
    uid
  };
}

async function commitSubmissionViaRest(
  docId: string,
  fields: ReturnType<typeof buildSubmissionFields>
): Promise<void> {
  const { projectId, firestoreDatabaseId, apiKey } = firebaseConfig;
  const docName = `projects/${projectId}/databases/${firestoreDatabaseId}/documents/${SUBMISSIONS_COLLECTION}/${docId}`;
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${firestoreDatabaseId}/documents:commit?key=${encodeURIComponent(
    apiKey
  )}`;

  const headers: Record<string, string> = {
    "Content-Type": "application/json"
  };
  if (auth.currentUser) {
    const token = await auth.currentUser.getIdToken();
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({
      writes: [
        {
          update: {
            name: docName,
            fields: {
              id: { stringValue: fields.id },
              student_name: { stringValue: fields.student_name },
              student_class: { stringValue: fields.student_class },
              grade: { stringValue: fields.grade },
              lesson_id: { stringValue: fields.lesson_id },
              lesson_title: { stringValue: fields.lesson_title },
              part1_correct: { integerValue: String(fields.part1_correct) },
              part1_total: { integerValue: String(fields.part1_total) },
              part1_score: { doubleValue: fields.part1_score },
              part2_correct: { integerValue: String(fields.part2_correct) },
              part2_total: { integerValue: String(fields.part2_total) },
              part2_score: { doubleValue: fields.part2_score },
              score: { doubleValue: fields.score },
              total_possible: { doubleValue: fields.total_possible },
              correct_count: { integerValue: String(fields.correct_count) },
              wrong_count: { integerValue: String(fields.wrong_count) },
              multiple_answers: {
                arrayValue: {
                  values: fields.multiple_answers.map((v) => ({
                    integerValue: String(v)
                  }))
                }
              },
              truefalse_answers: {
                arrayValue: {
                  values: fields.truefalse_answers.map((v) => ({
                    stringValue: v
                  }))
                }
              },
              essay_answer: { stringValue: fields.essay_answer },
              submitted_at: { stringValue: fields.submitted_at },
              uid: { stringValue: fields.uid }
            }
          },
          updateTransforms: [
            { fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }
          ],
          currentDocument: { exists: false }
        }
      ]
    })
  });

  if (!response.ok) {
    const bodyText = await response.text().catch(() => "");
    throw new Error(
      `Firestore REST commit failed (${response.status}): ${bodyText}`
    );
  }
}

async function querySubmissionsViaRest(
  user: User,
  isAdminUser: boolean
): Promise<SubmissionRecord[]> {
  const { projectId, firestoreDatabaseId, apiKey } = firebaseConfig;
  const parent = `projects/${projectId}/databases/${firestoreDatabaseId}/documents`;
  const url = `https://firestore.googleapis.com/v1/${parent}:runQuery?key=${encodeURIComponent(
    apiKey
  )}`;
  const token = await user.getIdToken();

  const structuredQuery = isAdminUser
    ? {
        from: [{ collectionId: SUBMISSIONS_COLLECTION }],
        orderBy: [
          { field: { fieldPath: "createdAt" }, direction: "DESCENDING" }
        ],
        limit: 500
      }
    : {
        from: [{ collectionId: SUBMISSIONS_COLLECTION }],
        where: {
          fieldFilter: {
            field: { fieldPath: "uid" },
            op: "EQUAL",
            value: { stringValue: user.uid }
          }
        },
        limit: 200
      };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ structuredQuery })
  });

  if (!response.ok) {
    const bodyText = await response.text().catch(() => "");
    throw new Error(
      `Firestore REST runQuery failed (${response.status}): ${bodyText}`
    );
  }

  const rows = (await response.json()) as Array<{
    document?: {
      name?: string;
      fields?: Record<string, FirestoreRestValue>;
    };
  }>;

  const items: SubmissionRecord[] = [];
  for (const row of rows) {
    const fields = row.document?.fields;
    if (!fields) continue;
    const docName = row.document?.name || "";
    const docId = docName.split("/").pop() || "";
    const gradeVal = fromRestValue(fields.grade);
    items.push({
      id: String(fromRestValue(fields.id) || docId),
      student_name: String(fromRestValue(fields.student_name) || ""),
      student_class: String(fromRestValue(fields.student_class) || ""),
      grade: (gradeVal === "11" || gradeVal === "12"
        ? gradeVal
        : "10") as GradeKey,
      lesson_id: String(fromRestValue(fields.lesson_id) || ""),
      lesson_title: String(fromRestValue(fields.lesson_title) || ""),
      part1_correct: Number(fromRestValue(fields.part1_correct) || 0),
      part1_total: Number(fromRestValue(fields.part1_total) || 0),
      part1_score: Number(fromRestValue(fields.part1_score) || 0),
      part2_correct: Number(fromRestValue(fields.part2_correct) || 0),
      part2_total: Number(fromRestValue(fields.part2_total) || 0),
      part2_score: Number(fromRestValue(fields.part2_score) || 0),
      score: Number(fromRestValue(fields.score) || 0),
      total_possible: Number(fromRestValue(fields.total_possible) || 0),
      correct_count: Number(fromRestValue(fields.correct_count) || 0),
      wrong_count: Number(fromRestValue(fields.wrong_count) || 0),
      answers_json: reconstructAnswersJson(
        fromRestValue(fields.multiple_answers),
        fromRestValue(fields.truefalse_answers)
      ),
      essay_answer: String(fromRestValue(fields.essay_answer) || ""),
      submitted_at: String(
        fromRestValue(fields.submitted_at) || new Date().toISOString()
      )
    });
  }

  return items.sort(
    (a, b) =>
      new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime()
  );
}

function sanitizeDocId(rawId: string): string {
  const cleaned = rawId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64);
  return cleaned || `sub_${Date.now()}`;
}

function parseAnswersForFirestore(answersJson: string): {
  multiple_answers: number[];
  truefalse_answers: TfCode[];
} {
  try {
    const parsed = JSON.parse(answersJson) as {
      multiple?: unknown[];
      truefalse?: unknown[];
    };

    const multiple = Array.isArray(parsed.multiple)
      ? parsed.multiple.slice(0, 30).map((val) => {
          const num = typeof val === "number" ? Math.trunc(val) : -1;
          return num >= 0 && num <= 3 ? num : -1;
        })
      : [];

    const truefalse = Array.isArray(parsed.truefalse)
      ? parsed.truefalse.slice(0, 30).map((val): TfCode => {
          if (val === true) return "T";
          if (val === false) return "F";
          return "N";
        })
      : [];

    return { multiple_answers: multiple, truefalse_answers: truefalse };
  } catch {
    return { multiple_answers: [], truefalse_answers: [] };
  }
}

function reconstructAnswersJson(
  multiple: unknown,
  truefalse: unknown
): string {
  const mc = Array.isArray(multiple)
    ? multiple.map((v) => (typeof v === "number" ? v : -1))
    : [];
  const tf = Array.isArray(truefalse)
    ? truefalse.map((v) => {
        if (v === "T") return true;
        if (v === "F") return false;
        return null;
      })
    : [];
  return JSON.stringify({ multiple: mc, truefalse: tf });
}

export async function checkIsTeacherAdmin(user: User | null): Promise<boolean> {
  if (!user) return false;
  if (user.email === ADMIN_EMAIL && user.emailVerified) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, ADMINS_COLLECTION, user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function saveSubmissionToFirestore(
  record: SubmissionRecord
): Promise<void> {
  const docId = sanitizeDocId(record.id);
  const path = `${SUBMISSIONS_COLLECTION}/${docId}`;
  const uid = auth.currentUser?.uid || "";
  const baseFields = buildSubmissionFields(record, docId, uid);

  const payload = {
    ...baseFields,
    createdAt: serverTimestamp()
  };

  try {
    await setDoc(doc(db, SUBMISSIONS_COLLECTION, docId), payload);
  } catch (error) {
    if (isTransportUnavailableError(error)) {
      try {
        await commitSubmissionViaRest(docId, baseFields);
        return;
      } catch (restError) {
        handleFirestoreError(restError, OperationType.CREATE, path);
      }
    }
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeSubmissionsFromFirestore(
  user: User,
  isAdminUser: boolean,
  onRecords: (records: SubmissionRecord[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const colRef = collection(db, SUBMISSIONS_COLLECTION);
  const q = isAdminUser
    ? query(colRef, orderBy("createdAt", "desc"), limit(500))
    : query(colRef, where("uid", "==", user.uid), limit(200));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: SubmissionRecord[] = snapshot.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: String(data.id || d.id),
          student_name: String(data.student_name || ""),
          student_class: String(data.student_class || ""),
          grade: (data.grade === "11" || data.grade === "12"
            ? data.grade
            : "10") as GradeKey,
          lesson_id: String(data.lesson_id || ""),
          lesson_title: String(data.lesson_title || ""),
          part1_correct: Number(data.part1_correct || 0),
          part1_total: Number(data.part1_total || 0),
          part1_score: Number(data.part1_score || 0),
          part2_correct: Number(data.part2_correct || 0),
          part2_total: Number(data.part2_total || 0),
          part2_score: Number(data.part2_score || 0),
          score: Number(data.score || 0),
          total_possible: Number(data.total_possible || 0),
          correct_count: Number(data.correct_count || 0),
          wrong_count: Number(data.wrong_count || 0),
          answers_json: reconstructAnswersJson(
            data.multiple_answers,
            data.truefalse_answers
          ),
          essay_answer: String(data.essay_answer || ""),
          submitted_at: String(data.submitted_at || new Date().toISOString())
        };
      });

      items.sort(
        (a, b) =>
          new Date(b.submitted_at).getTime() -
          new Date(a.submitted_at).getTime()
      );
      onRecords(items);
    },
    (error) => {
      if (isTransportUnavailableError(error)) {
        void querySubmissionsViaRest(user, isAdminUser)
          .then((items) => onRecords(items))
          .catch((restErr) => {
            try {
              handleFirestoreError(
                restErr,
                OperationType.LIST,
                SUBMISSIONS_COLLECTION
              );
            } catch (wrapped) {
              onError(
                wrapped instanceof Error ? wrapped : new Error(String(wrapped))
              );
            }
          });
        return;
      }

      try {
        handleFirestoreError(error, OperationType.LIST, SUBMISSIONS_COLLECTION);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function deleteSubmissionFromFirestore(id: string): Promise<void> {
  const docId = sanitizeDocId(id);
  const path = `${SUBMISSIONS_COLLECTION}/${docId}`;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, SUBMISSIONS_COLLECTION, docId));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function clearSubmissionsFromFirestore(
  ids: string[]
): Promise<void> {
  if (ids.length === 0) return;
  try {
    const chunkSize = 400;
    for (let i = 0; i < ids.length; i += chunkSize) {
      const chunk = ids.slice(i, i + chunkSize);
      const batch = writeBatch(db);
      for (const rawId of chunk) {
        const docId = sanitizeDocId(rawId);
        batch.delete(doc(db, SUBMISSIONS_COLLECTION, docId));
      }
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, SUBMISSIONS_COLLECTION);
  }
}
