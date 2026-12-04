import React, { useMemo, useRef, useState } from "react";
import type { User } from "firebase/auth";
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  RotateCcw,
  Send,
  XCircle
} from "lucide-react";
import type {
  GradeKey,
  LessonDefinition,
  ResultDetail,
  SubmissionRecord
} from "../types/curriculum";
import { GoogleSheetsBackupCard } from "./GoogleSheetsBackupCard";

interface ExamWorkspaceProps {
  lesson: LessonDefinition;
  grade: GradeKey;
  studentClass: string;
  studentName: string;
  allSubmissions: SubmissionRecord[];
  googleUser: User | null;
  googleAccessToken: string | null;
  isSigningInGoogle: boolean;
  googleAuthError: string;
  unauthorizedDomain?: string;
  onGoogleSignIn: () => Promise<void>;
  onGoogleLogout: () => Promise<void>;
  onGoogleTokenExpired: () => void;
  onBackToGate: () => void;
  onSubmitResult: (record: SubmissionRecord) => { ok: boolean; reason?: string };
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  lesson,
  grade,
  studentClass,
  studentName,
  allSubmissions,
  googleUser,
  googleAccessToken,
  isSigningInGoogle,
  googleAuthError,
  unauthorizedDomain,
  onGoogleSignIn,
  onGoogleLogout,
  onGoogleTokenExpired,
  onBackToGate,
  onSubmitResult
}) => {
  const [mcAnswers, setMcAnswers] = useState<Record<number, number>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<number, boolean>>({});
  const [essayAnswer, setEssayAnswer] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState<SubmissionRecord | null>(null);
  const [details, setDetails] = useState<ResultDetail[]>([]);
  const [saveMessage, setSaveMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const resultsRef = useRef<HTMLElement | null>(null);

  const totalMc = lesson.questions.length;
  const totalTf = lesson.trueFalse.length;
  const totalObjective = totalMc + totalTf;

  const answeredCount = useMemo(() => {
    return Object.keys(mcAnswers).length + Object.keys(tfAnswers).length;
  }, [mcAnswers, tfAnswers]);

  const totalPossible = useMemo(() => {
    const tfWeight = lesson.isAssessment ? 0.25 : 1;
    return totalMc + totalTf * tfWeight;
  }, [lesson.isAssessment, totalMc, totalTf]);

  const scrollToQuestion = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleReset = () => {
    setMcAnswers({});
    setTfAnswers({});
    setEssayAnswer("");
    setSubmittedRecord(null);
    setDetails([]);
    setSaveMessage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let part1Correct = 0;
    let part2Correct = 0;
    const computedDetails: ResultDetail[] = [];
    const mcArray: number[] = [];
    const tfArray: (boolean | null)[] = [];
    const tfWeight = lesson.isAssessment ? 0.25 : 1;

    lesson.questions.forEach((question, index) => {
      const chosen = mcAnswers[index] ?? -1;
      const correct = chosen === question.answer;
      if (correct) part1Correct++;
      mcArray.push(chosen);

      computedDetails.push({
        index: index + 1,
        part: "multiple",
        correct,
        question: question.q,
        studentAnswerLabel:
          chosen >= 0 ? question.options[chosen] : "Chưa chọn đáp án",
        correctAnswerLabel: question.options[question.answer],
        explain: question.explain
      });
    });

    lesson.trueFalse.forEach((question, index) => {
      const chosen = index in tfAnswers ? tfAnswers[index] : null;
      const correct = chosen === question.answer;
      if (correct) part2Correct++;
      tfArray.push(chosen);

      computedDetails.push({
        index: index + 1,
        part: "truefalse",
        correct,
        question: question.q,
        studentAnswerLabel:
          chosen === null ? "Chưa chọn đáp án" : chosen ? "Đúng" : "Sai",
        correctAnswerLabel: question.answer ? "Đúng" : "Sai",
        explain: question.explain
      });
    });

    const part1Score = part1Correct;
    const part2Score = part2Correct * tfWeight;
    const score = Number((part1Score + part2Score).toFixed(2));
    const correctCount = part1Correct + part2Correct;
    const wrongCount = totalObjective - correctCount;

    const record: SubmissionRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      student_name: studentName,
      student_class: studentClass,
      grade,
      lesson_id: lesson.id,
      lesson_title: lesson.title,
      part1_correct: part1Correct,
      part1_total: totalMc,
      part1_score: part1Score,
      part2_correct: part2Correct,
      part2_total: totalTf,
      part2_score: part2Score,
      score,
      total_possible: totalPossible,
      correct_count: correctCount,
      wrong_count: wrongCount,
      answers_json: JSON.stringify({ multiple: mcArray, truefalse: tfArray }),
      essay_answer: essayAnswer.trim(),
      submitted_at: new Date().toISOString()
    };

    const saveStatus = onSubmitResult(record);
    setSubmittedRecord(record);
    setDetails(computedDetails);
    setSaveMessage(
      saveStatus.ok
        ? { ok: true, text: "Đã lưu kết quả bài làm vào bảng điểm trên thiết bị." }
        : { ok: false, text: saveStatus.reason || "Không thể lưu kết quả." }
    );

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const optionLetters = ["A", "B", "C", "D"];

  return (
    <div>
      {/* Exam Header Banner */}
      <section className="border-b border-slate-200 bg-[#182B49] text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <span>{lesson.kicker}</span>
              <span aria-hidden="true">·</span>
              <span>Khối {grade}</span>
              <span aria-hidden="true">·</span>
              <span>Lớp {studentClass}</span>
            </div>
            <h1 className="display-font mt-2 text-2xl font-bold leading-tight sm:text-3xl [text-wrap:balance]">
              {lesson.title}
            </h1>
            <p className="mt-2 text-sm text-slate-200 tracking-wide">
              Học sinh: <strong className="font-semibold text-white">{studentName}</strong>
              <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
              <span>{lesson.subtitle}</span>
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-left md:text-right">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-300">
              Thang điểm đánh giá
            </p>
            <p className="mono-font mt-0.5 text-2xl font-bold text-amber-300 tabular-nums">
              {submittedRecord
                ? `${submittedRecord.score} / ${submittedRecord.total_possible}`
                : `${totalPossible} điểm`}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Main Exam Content */}
          <div className="space-y-10 lg:col-span-8">
            <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-5">
              <BookOpenCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#205B8D]" />
              <div>
                <h2 className="text-sm font-bold text-[#182B49]">
                  Hướng dẫn làm bài
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {lesson.isAssessment
                    ? "Hoàn thành đủ 8 câu trắc nghiệm nhiều lựa chọn (1 điểm/câu) và 8 nhận định Đúng/Sai (0.25 điểm/ý), sau đó bấm Nộp bài để xem kết quả chi tiết."
                    : "Hoàn thành Phần I (8 câu trắc nghiệm nhiều lựa chọn), Phần II (8 nhận định Đúng/Sai) và trả lời Phần III (câu hỏi tự luận) trước khi bấm Nộp bài."}
                </p>
              </div>
            </div>

            <form id="exam-form" onSubmit={handleSubmit} className="space-y-10">
              {/* Part I */}
              <section aria-labelledby="part1-heading">
                <div className="mb-4 border-b border-slate-200 pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#205B8D]">
                    Phần I · {totalMc} câu hỏi · 1 điểm / câu
                  </p>
                  <h2
                    id="part1-heading"
                    className="display-font mt-1 text-xl font-bold text-[#182B49]"
                  >
                    Trắc nghiệm nhiều lựa chọn
                  </h2>
                </div>

                <div className="space-y-4">
                  {lesson.questions.map((question, qIndex) => (
                    <article
                      key={qIndex}
                      id={`mc-${qIndex}`}
                      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                    >
                      <p className="whitespace-pre-line text-base font-semibold leading-relaxed text-[#182B49]">
                        <span className="mono-font mr-1.5 text-sm font-bold text-[#205B8D]">
                          Câu {qIndex + 1}.
                        </span>
                        {question.q}
                      </p>

                      <div className="mt-4 grid gap-2.5">
                        {question.options.map((opt, optIndex) => {
                          const checked = mcAnswers[qIndex] === optIndex;
                          return (
                            <label
                              key={optIndex}
                              className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-2.5 text-sm leading-relaxed transition-colors ${
                                checked
                                  ? "border-[#205B8D] bg-sky-50/80 text-[#182B49] font-medium"
                                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                              }`}
                            >
                              <input
                                type="radio"
                                name={`mc-${qIndex}`}
                                value={optIndex}
                                checked={checked}
                                onChange={() =>
                                  setMcAnswers((prev) => ({
                                    ...prev,
                                    [qIndex]: optIndex
                                  }))
                                }
                                className="mt-1 h-4 w-4 shrink-0 accent-[#205B8D]"
                              />
                              <span className="whitespace-pre-line">
                                <strong className="mr-1.5 font-semibold text-[#205B8D]">
                                  {optionLetters[optIndex]}.
                                </strong>
                                {opt}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Part II */}
              <section aria-labelledby="part2-heading">
                <div className="mb-4 border-b border-slate-200 pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#205B8D]">
                    Phần II · {totalTf} nhận định ·{" "}
                    {lesson.isAssessment ? "0.25 điểm / ý" : "1 điểm / ý"}
                  </p>
                  <h2
                    id="part2-heading"
                    className="display-font mt-1 text-xl font-bold text-[#182B49]"
                  >
                    Trắc nghiệm Đúng / Sai
                  </h2>
                </div>

                <div className="space-y-4">
                  {lesson.trueFalse.map((item, tfIndex) => {
                    const currentVal = tfAnswers[tfIndex];
                    const prevItem = tfIndex > 0 ? lesson.trueFalse[tfIndex - 1] : null;
                    const showContext =
                      Boolean(item.context || item.code) &&
                      (!prevItem ||
                        prevItem.context !== item.context ||
                        prevItem.code !== item.code);

                    return (
                      <React.Fragment key={tfIndex}>
                        {showContext && (
                          <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-5">
                            {item.context && (
                              <p className="text-sm font-semibold leading-relaxed text-[#182B49]">
                                {item.context}
                              </p>
                            )}
                            {item.code && (
                              <pre className="mono-font mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white p-4 text-xs leading-relaxed text-[#182B49]">
                                <code>{item.code}</code>
                              </pre>
                            )}
                          </div>
                        )}

                        <article
                          id={`tf-${tfIndex}`}
                          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                        >
                          <p className="text-base font-semibold leading-relaxed text-[#182B49]">
                            <span className="mono-font mr-1.5 text-sm font-bold text-[#205B8D]">
                              Nhận định {tfIndex + 1}.
                            </span>
                            {item.q}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-3">
                            {[
                              { val: true, label: "Đúng" },
                              { val: false, label: "Sai" }
                            ].map(({ val, label }) => {
                              const checked = currentVal === val;
                              return (
                                <label
                                  key={label}
                                  className={`flex min-h-[44px] min-w-[120px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                                    checked
                                      ? "border-[#205B8D] bg-sky-50/80 text-[#182B49]"
                                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={`tf-${tfIndex}`}
                                    checked={checked}
                                    onChange={() =>
                                      setTfAnswers((prev) => ({
                                        ...prev,
                                        [tfIndex]: val
                                      }))
                                    }
                                    className="h-4 w-4 accent-[#205B8D]"
                                  />
                                  <span>{label}</span>
                                </label>
                              );
                            })}
                          </div>
                        </article>
                      </React.Fragment>
                    );
                  })}
                </div>
              </section>

              {/* Part III Essay */}
              {!lesson.isAssessment && lesson.essay && (
                <section aria-labelledby="part3-heading">
                  <div className="mb-4 border-b border-slate-200 pb-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#205B8D]">
                      Phần III · Tự luận ôn tập
                    </p>
                    <h2
                      id="part3-heading"
                      className="display-font mt-1 text-xl font-bold text-[#182B49]"
                    >
                      Câu hỏi tự luận
                    </h2>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                    <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-sm font-semibold leading-relaxed text-[#182B49] whitespace-pre-line">
                      {lesson.essay}
                    </div>

                    <label
                      htmlFor="essay-input"
                      className="mt-4 block text-sm font-semibold text-slate-700"
                    >
                      Bài làm tự luận của em
                    </label>
                    <textarea
                      id="essay-input"
                      rows={6}
                      value={essayAnswer}
                      onChange={(e) => setEssayAnswer(e.target.value)}
                      placeholder="Nhập câu trả lời tự luận rõ ràng, đầy đủ ý..."
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-[#182B49] placeholder:text-slate-400 focus:border-[#205B8D] focus:outline-none"
                    />
                    <p className="mt-2 text-xs text-slate-500">
                      Câu trả lời tự luận được lưu kèm kết quả để giáo viên đối chiếu và nhận xét.
                    </p>
                  </div>
                </section>
              )}

              {/* Bottom Mobile/Inline Actions */}
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-6 lg:hidden">
                <button
                  type="button"
                  onClick={onBackToGate}
                  className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Quay lại
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Làm lại
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-xl bg-[#205B8D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#17476F]"
                >
                  Nộp bài và chấm điểm
                </button>
              </div>
            </form>

            {/* Results & Explanations */}
            {submittedRecord && (
              <section
                ref={resultsRef}
                aria-live="polite"
                className="space-y-6 border-t border-slate-200 pt-8"
              >
                <div className="rounded-2xl bg-[#182B49] p-6 text-white sm:p-7">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                        Kết quả chấm điểm tự động
                      </p>
                      <h2 className="display-font mt-1 text-2xl font-bold">
                        Hoàn thành bài làm
                      </h2>
                      <p className="mt-1.5 text-sm text-slate-200">
                        Phần I: {submittedRecord.part1_correct}/{submittedRecord.part1_total} câu
                        <span className="mx-2 text-slate-400">·</span>
                        Phần II: {submittedRecord.part2_correct}/{submittedRecord.part2_total} ý
                      </p>
                    </div>
                    <p className="mono-font text-4xl font-bold text-amber-300 tabular-nums sm:text-5xl">
                      {submittedRecord.score}/{submittedRecord.total_possible}
                    </p>
                  </div>
                </div>

                {saveMessage && (
                  <div
                    role="status"
                    className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
                      saveMessage.ok
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-amber-200 bg-amber-50 text-amber-800"
                    }`}
                  >
                    {saveMessage.text}
                  </div>
                )}

                <GoogleSheetsBackupCard
                  compact
                  records={allSubmissions.length > 0 ? allSubmissions : [submittedRecord]}
                  googleUser={googleUser}
                  accessToken={googleAccessToken}
                  isSigningIn={isSigningInGoogle}
                  authError={googleAuthError}
                  unauthorizedDomain={unauthorizedDomain}
                  onGoogleSignIn={onGoogleSignIn}
                  onGoogleLogout={onGoogleLogout}
                  onTokenExpired={onGoogleTokenExpired}
                />

                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="display-font text-lg font-bold text-[#182B49]">
                    Bảng thông báo kết quả
                  </h3>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-xl bg-slate-50 p-3.5">
                      <dt className="text-xs font-semibold text-slate-500">Khối · Lớp</dt>
                      <dd className="mt-1 font-bold text-[#182B49]">
                        Khối {submittedRecord.grade} · {submittedRecord.student_class}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3.5">
                      <dt className="text-xs font-semibold text-slate-500">Họ và tên học sinh</dt>
                      <dd className="mt-1 font-bold text-[#182B49]">
                        {submittedRecord.student_name}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3.5">
                      <dt className="text-xs font-semibold text-slate-500">Bài học / Đánh giá</dt>
                      <dd className="mt-1 font-bold text-[#182B49]">
                        {submittedRecord.lesson_title}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-emerald-50/70 p-3.5">
                      <dt className="text-xs font-semibold text-emerald-700">Số câu đúng</dt>
                      <dd className="mono-font mt-1 text-xl font-bold text-emerald-800 tabular-nums">
                        {submittedRecord.correct_count} / {totalObjective}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-red-50/70 p-3.5">
                      <dt className="text-xs font-semibold text-red-700">Số câu chưa đúng</dt>
                      <dd className="mono-font mt-1 text-xl font-bold text-red-800 tabular-nums">
                        {submittedRecord.wrong_count} / {totalObjective}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-sky-50/70 p-3.5">
                      <dt className="text-xs font-semibold text-[#205B8D]">Điểm trắc nghiệm</dt>
                      <dd className="mono-font mt-1 text-xl font-bold text-[#182B49] tabular-nums">
                        {submittedRecord.score} / {submittedRecord.total_possible}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="space-y-3">
                  <h3 className="display-font text-lg font-bold text-[#182B49]">
                    Đáp án và giải thích chi tiết
                  </h3>
                  {details.map((detail, idx) => (
                    <article
                      key={idx}
                      className={`rounded-xl border p-5 ${
                        detail.correct
                          ? "border-emerald-200 bg-emerald-50/40"
                          : "border-red-200 bg-red-50/40"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-bold">
                        {detail.correct ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-700">
                            <CheckCircle2 className="h-4 w-4" />
                            Đúng
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-red-700">
                            <XCircle className="h-4 w-4" />
                            Chưa đúng
                          </span>
                        )}
                        <span className="text-slate-400">·</span>
                        <span className="text-[#182B49]">
                          {detail.part === "multiple"
                            ? `Phần I - Câu ${detail.index}`
                            : `Phần II - Nhận định ${detail.index}`}
                        </span>
                      </div>

                      <p className="mt-2 whitespace-pre-line font-semibold text-[#182B49]">
                        {detail.question}
                      </p>

                      {!detail.correct && (
                        <div className="mt-2.5 grid gap-1.5 text-sm sm:grid-cols-2">
                          <p className="text-red-800">
                            <span className="font-semibold">Em chọn:</span>{" "}
                            {detail.studentAnswerLabel}
                          </p>
                          <p className="text-emerald-800">
                            <span className="font-semibold">Đáp án đúng:</span>{" "}
                            {detail.correctAnswerLabel}
                          </p>
                        </div>
                      )}

                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        <span className="font-semibold text-[#182B49]">Giải thích:</span>{" "}
                        {detail.explain}
                      </p>
                    </article>
                  ))}
                </div>

                {!lesson.isAssessment && lesson.essayAnswerGuide && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h3 className="display-font text-lg font-bold text-[#182B49]">
                      Gợi ý đáp án và hướng dẫn phần Tự luận
                    </h3>
                    <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-sm leading-relaxed text-[#182B49]">
                      {lesson.essayAnswerGuide}
                    </pre>
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Right Sticky Question Navigator & Controls */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-4 lg:sticky lg:top-20">
            <div className="border-b border-slate-100 pb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Tiến độ làm bài
              </p>
              <div className="mt-1 flex items-baseline justify-between">
                <p className="display-font text-lg font-bold text-[#182B49]">
                  Bảng theo dõi câu hỏi
                </p>
                <span className="mono-font text-sm font-bold text-[#205B8D] tabular-nums">
                  {answeredCount}/{totalObjective}
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full bg-[#205B8D] transition-all duration-200"
                  style={{
                    width: `${totalObjective > 0 ? Math.round((answeredCount / totalObjective) * 100) : 0}%`
                  }}
                />
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Phần I · Trắc nghiệm ({Object.keys(mcAnswers).length}/{totalMc})
                </p>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {lesson.questions.map((_, i) => {
                    const answered = i in mcAnswers;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => scrollToQuestion(`mc-${i}`)}
                        className={`mono-font min-h-[38px] rounded-lg border text-xs font-semibold tabular-nums transition-colors ${
                          answered
                            ? "border-[#205B8D] bg-[#205B8D] text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Phần II · Đúng / Sai ({Object.keys(tfAnswers).length}/{totalTf})
                </p>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {lesson.trueFalse.map((_, i) => {
                    const answered = i in tfAnswers;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => scrollToQuestion(`tf-${i}`)}
                        className={`mono-font min-h-[38px] rounded-lg border text-xs font-semibold tabular-nums transition-colors ${
                          answered
                            ? "border-[#205B8D] bg-[#205B8D] text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        ĐS {i + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
              <button
                type="submit"
                form="exam-form"
                className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#205B8D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17476F]"
              >
                <Send className="h-4 w-4" />
                <span>Nộp bài và chấm điểm</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Làm lại</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToGate}
                  className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Chọn bài khác</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
