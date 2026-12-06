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
  const { multiple_answers, truefalse_answers } = parseAnswersForFirestore(
    record.answers_json
  );

  const safeLessonId = record.lesson_id
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 64);

  const payload = {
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
    createdAt: serverTimestamp(),
    uid: auth.currentUser?.uid || ""
  };

  try {
    await setDoc(doc(db, SUBMISSIONS_COLLECTION, docId), payload);
  } catch (error) {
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
