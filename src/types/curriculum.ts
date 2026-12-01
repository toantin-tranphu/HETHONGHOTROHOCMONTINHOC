export type GradeKey = "10" | "11" | "12";

export type StudentDirectory = Record<GradeKey, Record<string, string[]>>;

export interface MultipleChoiceQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface TrueFalseQuestion {
  q: string;
  answer: boolean;
  explain: string;
  context?: string;
  code?: string;
}

export interface LessonDefinition {
  id: string;
  grade: GradeKey;
  order: number;
  kicker: string;
  title: string;
  subtitle: string;
  summary: string;
  essay: string;
  essayAnswerGuide?: string;
  questions: MultipleChoiceQuestion[];
  trueFalse: TrueFalseQuestion[];
  isAssessment: boolean;
  assessmentPassword?: string;
}

export interface ResultDetail {
  index: number;
  part: "multiple" | "truefalse";
  correct: boolean;
  question: string;
  studentAnswerLabel: string;
  correctAnswerLabel: string;
  explain: string;
}

export interface SubmissionRecord {
  id: string;
  student_name: string;
  student_class: string;
  grade: GradeKey;
  lesson_id: string;
  lesson_title: string;
  part1_correct: number;
  part1_total: number;
  part1_score: number;
  part2_correct: number;
  part2_total: number;
  part2_score: number;
  score: number;
  total_possible: number;
  correct_count: number;
  wrong_count: number;
  answers_json: string;
  essay_answer: string;
  submitted_at: string;
}
