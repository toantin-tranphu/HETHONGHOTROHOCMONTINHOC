import type {
  GradeKey,
  LessonDefinition,
  MultipleChoiceQuestion,
  TrueFalseQuestion
} from "../types/curriculum";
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

function shuffleDistinct<T>(items: T[]): T[] {
  if (items.length <= 1) return [...items];
  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate = shuffleItems(items);
    const identical = candidate.every((item, idx) => item === items[idx]);
    if (!identical) return candidate;
  }
  const fallback = shuffleItems(items);
  [fallback[0], fallback[1]] = [fallback[1], fallback[0]];
  return fallback;
}

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

function remapExplanationLetters(
  explain: string,
  newAnswerIndex: number
): string {
  const newLetter = OPTION_LETTERS[newAnswerIndex];
  if (!newLetter) return explain;

  let updated = explain.replace(
    /^Đáp án\s+[A-D](?=[\s.:–-]|$)/i,
    `Đáp án ${newLetter}`
  );
  updated = updated.replace(
    /Các phương án\s+[A-D],\s*[A-D],\s*[A-D]\s+sai/gi,
    "Các phương án còn lại sai"
  );
  updated = updated.replace(
    /Phương án\s+[A-D],\s*[A-D],\s*[A-D]\s+đều/gi,
    "Các phương án còn lại đều"
  );
  return updated;
}

export function shuffleMultipleChoiceQuestion(
  question: MultipleChoiceQuestion
): MultipleChoiceQuestion {
  const indexed = question.options.map((text, origIdx) => ({
    text,
    origIdx
  }));
  const shuffled = shuffleDistinct(indexed);
  const newOptions = shuffled.map((item) => item.text);
  const newAnswer = shuffled.findIndex(
    (item) => item.origIdx === question.answer
  );

  if (newAnswer < 0) {
    return {
      ...question,
      options: [...question.options]
    };
  }

  return {
    ...question,
    options: newOptions,
    answer: newAnswer,
    explain: remapExplanationLetters(question.explain, newAnswer)
  };
}

function splitTrueFalseIntoGroups(
  items: TrueFalseQuestion[]
): TrueFalseQuestion[][] {
  const groups: TrueFalseQuestion[][] = [];
  for (let i = 0; i < items.length; i++) {
    const current = items[i];
    const hasContext = Boolean(current.context || current.code);
    if (!hasContext) {
      groups.push([{ ...current }]);
      continue;
    }

    const lastGroup = groups[groups.length - 1];
    const prev = lastGroup?.[0];
    if (
      lastGroup &&
      prev &&
      Boolean(prev.context || prev.code) &&
      (prev.context || "") === (current.context || "") &&
      (prev.code || "") === (current.code || "")
    ) {
      lastGroup.push({ ...current });
    } else {
      groups.push([{ ...current }]);
    }
  }
  return groups;
}

export function shuffleTrueFalseItems(
  items: TrueFalseQuestion[]
): TrueFalseQuestion[] {
  const groups = splitTrueFalseIntoGroups(items).map((group) =>
    group.length > 1 ? shuffleDistinct(group) : group
  );
  return shuffleDistinct(groups).flat();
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
    return {
      ...base,
      questions: shuffleDistinct(base.questions).map(
        shuffleMultipleChoiceQuestion
      ),
      trueFalse: shuffleTrueFalseItems(base.trueFalse)
    };
  }

  const sourceLessons = sourceIds
    .map((id) => LESSON_MAP[id])
    .filter((item): item is LessonDefinition => Boolean(item));

  const multipleChoicePool = sourceLessons.flatMap((item) => item.questions);
  const trueFalseGroups = sourceLessons.flatMap((item) => [
    item.trueFalse.slice(0, 4).map((tf) => ({ ...tf })),
    item.trueFalse.slice(4, 8).map((tf) => ({ ...tf }))
  ]);

  const pickedTfGroups = shuffleItems(trueFalseGroups)
    .slice(0, 2)
    .map((group) => shuffleDistinct(group));

  return {
    ...base,
    questions: shuffleItems(multipleChoicePool)
      .slice(0, 8)
      .map(shuffleMultipleChoiceQuestion),
    trueFalse: pickedTfGroups.flat()
  };
}
