import type { GradeKey, LessonDefinition } from "../types/curriculum";
import { GRADE_10_LESSONS } from "./lessonsGrade10";
import { GRADE_11_LESSONS } from "./lessonsGrade11";
import { GRADE_12_LESSONS } from "./lessonsGrade12";

export const ALL_LESSONS: LessonDefinition[] = [
  ...GRADE_10_LESSONS,
  ...GRADE_11_LESSONS,
  ...GRADE_12_LESSONS
];

export const LESSON_MAP: Record<string, LessonDefinition> = Object.fromEntries(
  ALL_LESSONS.map((lesson) => [lesson.id, lesson])
);

export function getLessonsForGrade(grade: GradeKey): LessonDefinition[] {
  return ALL_LESSONS.filter((lesson) => lesson.grade === grade).sort(
    (a, b) => a.order - b.order
  );
}

function shuffleItems<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const ASSESSMENT_SOURCE_IDS: Record<string, string[]> = {
  grade10assessment1: ["grade10lesson1", "grade10lesson2"],
  grade10assessment2: ["grade10lesson7", "grade10lesson8"],
  grade10assessment3: ["grade10lesson9", "grade10lesson10", "grade10lesson11"],
  grade11assessment1: ["grade11lesson1", "grade11lesson2", "grade11lesson3", "grade11lesson4"],
  grade11assessment2: ["grade11lesson3", "grade11lesson4"],
  grade11assessment3: ["grade11lesson5", "grade11lesson6"],
  grade12assessment1: ["grade12lesson1", "grade12lesson2", "grade12lesson3", "grade12lesson4"],
  grade12assessment2: ["grade12lesson3", "grade12lesson4"],
  grade12assessment3: ["grade12lesson5", "grade12lesson6"]
};

export function prepareExamLesson(lessonId: string): LessonDefinition {
  const base = LESSON_MAP[lessonId];
  if (!base) {
    throw new Error(`Lesson not found: ${lessonId}`);
  }

  const sourceIds = ASSESSMENT_SOURCE_IDS[lessonId];
  if (!base.isAssessment || !sourceIds) {
    return base;
  }

  const sourceLessons = sourceIds
    .map((id) => LESSON_MAP[id])
    .filter((item): item is LessonDefinition => Boolean(item));

  const multipleChoicePool = sourceLessons.flatMap((item) => item.questions);
  const trueFalseGroups = sourceLessons.flatMap((item) => [
    item.trueFalse.slice(0, 4),
    item.trueFalse.slice(4, 8)
  ]);

  return {
    ...base,
    questions: shuffleItems(multipleChoicePool).slice(0, 8),
    trueFalse: shuffleItems(trueFalseGroups).slice(0, 2).flat()
  };
}
