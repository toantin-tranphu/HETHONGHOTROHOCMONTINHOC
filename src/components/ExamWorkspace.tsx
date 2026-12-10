import React, { useMemo, useRef, useState } from "react";
import type { User } from "firebase/auth";
import {
  ArrowLeft,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Gift,
  RotateCcw,
  Send,
  Snowflake,
  Star,
  TreePine,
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
  onResetExam: () => void;
  onSubmitResult: (
    record: SubmissionRecord
  ) => Promise<{ ok: boolean; cloudSaved: boolean; reason?: string }>;
  onRetryCloudSave: (record: SubmissionRecord) => Promise<boolean>;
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
  onResetExam,
  onSubmitResult,
  onRetryCloudSave
}) => {
  const [mcAnswers, setMcAnswers] = useState<Record<number, number>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<number, boolean>>({});
  const [essayAnswer, setEssayAnswer] = useState("");
  const [submittedRecord, setSubmittedRecord] = useState<SubmissionRecord | null>(null);
  const [details, setDetails] = useState<ResultDetail[]>([]);
  const [saveMessage, setSaveMessage] = useState<{
    ok: boolean;
    cloudSaved: boolean;
    text: string;
  } | null>(null);
  const [isRetryingSave, setIsRetryingSave] = useState(false);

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
    onResetExam();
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

    setSubmittedRecord(record);
    setDetails(computedDetails);
    setSaveMessage({
      ok: true,
      cloudSaved: false,
      text: "Đang lưu kết quả bài làm lên hệ thống trực tuyến..."
    });

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);

    void onSubmitResult(record).then((saveStatus) => {
      setSaveMessage(
        saveStatus.cloudSaved
          ? {
              ok: true,
              cloudSaved: true,
              text: "Đã lưu kết quả bài làm lên hệ thống trực tuyến và thiết bị."
            }
          : {
              ok: false,
              cloudSaved: false,
              text:
                saveStatus.reason ||
                "Đã lưu trên thiết bị, nhưng chưa gửi được lên hệ thống trực tuyến."
            }
      );
    });
  };

  const handleRetryCloud = async () => {
    if (!submittedRecord || isRetryingSave) return;
    setIsRetryingSave(true);
    const ok = await onRetryCloudSave(submittedRecord);
    setIsRetryingSave(false);
    setSaveMessage(
      ok
        ? {
            ok: true,
            cloudSaved: true,
            text: "Đã đồng bộ kết quả bài làm lên hệ thống trực tuyến thành công."
          }
        : {
            ok: false,
            cloudSaved: false,
            text: "Chưa thể kết nối máy chủ trực tuyến. Vui lòng kiểm tra lại kết nối mạng và thử lại."
          }
    );
  };

  const optionLetters = ["A", "B", "C", "D"];

  return (
    <div>
      {/* Exam Header Banner */}
      <section className="relative overflow-hidden border-b border-[#DCE5DF] bg-gradient-to-br from-[#143D2B] via-[#184A35] to-[#1D573E] text-white">
        <div className="pointer-events-none absolute -right-4 top-2 opacity-15" aria-hidden="true">
          <Snowflake className="h-24 w-24 text-white" />
        </div>
        <div className="pointer-events-none absolute right-24 bottom-2 opacity-15 hidden sm:block" aria-hidden="true">
          <TreePine className="h-16 w-16 text-amber-200" />
        </div>

        <div className="relative mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
              <span>{lesson.kicker}</span>
              <span aria-hidden="true">·</span>
              <span>Khối {grade}</span>
              <span aria-hidden="true">·</span>
              <span>Lớp {studentClass}</span>
            </div>
            <h1 className="display-font mt-2 text-2xl font-bold leading-tight sm:text-3xl [text-wrap:balance]">
              {lesson.title}
            </h1>
            <p className="mt-2 text-sm text-emerald-100 tracking-wide">
              Học sinh: <strong className="font-semibold text-white">{studentName}</strong>
              <span className="mx-2 text-emerald-300/70" aria-hidden="true">·</span>
              <span>{lesson.subtitle}</span>
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-amber-300/30 bg-white/10 px-5 py-3 text-left backdrop-blur-xs md:text-right">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-emerald-100">
              <Award className="h-3.5 w-3.5 text-amber-300" />
              <span>Thang điểm đánh giá</span>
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
            <div className="flex items-start gap-3.5 rounded-xl border border-[#DCE5DF] bg-white p-5">
              <BookOpenCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#143D2B]" />
              <div>
                <h2 className="text-sm font-bold text-[#132A20]">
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
                <div className="mb-4 border-b border-[#DCE5DF] pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                    Phần I · {totalMc} câu hỏi · 1 điểm / câu
                  </p>
                  <h2
                    id="part1-heading"
                    className="display-font mt-1 text-xl font-bold text-[#132A20]"
                  >
                    Trắc nghiệm nhiều lựa chọn
                  </h2>
                </div>

                <div className="space-y-4">
                  {lesson.questions.map((question, qIndex) => (
                    <article
                      key={qIndex}
                      id={`mc-${qIndex}`}
                      className="rounded-xl border border-[#DCE5DF] bg-white p-5 sm:p-6"
                    >
                      <p className="whitespace-pre-line text-base font-semibold leading-relaxed text-[#132A20]">
                        <span className="mono-font mr-1.5 text-sm font-bold text-[#B91C1C]">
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
                                  ? "border-[#143D2B] bg-emerald-50/70 text-[#132A20] font-medium"
                                  : "border-[#DCE5DF] bg-white text-slate-700 hover:border-emerald-200 hover:bg-[#F7FAF8]"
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
                                className="mt-1 h-4 w-4 shrink-0 accent-[#143D2B]"
                              />
                              <span className="whitespace-pre-line">
                                <strong className="mr-1.5 font-semibold text-[#143D2B]">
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
                <div className="mb-4 border-b border-[#DCE5DF] pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                    Phần II · {totalTf} nhận định ·{" "}
                    {lesson.isAssessment ? "0.25 điểm / ý" : "1 điểm / ý"}
                  </p>
                  <h2
                    id="part2-heading"
                    className="display-font mt-1 text-xl font-bold text-[#132A20]"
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
                          <div className="rounded-xl border border-[#DCE5DF] bg-[#F7FAF8] p-5">
                            {item.context && (
                              <p className="text-sm font-semibold leading-relaxed text-[#132A20]">
                                {item.context}
                              </p>
                            )}
                            {item.code && (
                              <pre className="mono-font mt-3 overflow-x-auto rounded-lg border border-[#DCE5DF] bg-white p-4 text-xs leading-relaxed text-[#132A20]">
                                <code>{item.code}</code>
                              </pre>
                            )}
                          </div>
                        )}

                        <article
                          id={`tf-${tfIndex}`}
                          className="rounded-xl border border-[#DCE5DF] bg-white p-5 sm:p-6"
                        >
                          <p className="text-base font-semibold leading-relaxed text-[#132A20]">
                            <span className="mono-font mr-1.5 text-sm font-bold text-[#B91C1C]">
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
                                      ? "border-[#143D2B] bg-emerald-50/70 text-[#132A20]"
                                      : "border-[#DCE5DF] bg-white text-slate-700 hover:border-emerald-200 hover:bg-[#F7FAF8]"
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
                                    className="h-4 w-4 accent-[#143D2B]"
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
                  <div className="mb-4 border-b border-[#DCE5DF] pb-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                      Phần III · Tự luận ôn tập
                    </p>
                    <h2
                      id="part3-heading"
                      className="display-font mt-1 text-xl font-bold text-[#132A20]"
                    >
                      Câu hỏi tự luận
                    </h2>
                  </div>

                  <div className="rounded-xl border border-[#DCE5DF] bg-white p-5 sm:p-6">
                    <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-sm font-semibold leading-relaxed text-[#132A20] whitespace-pre-line">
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
                      className="mt-2 w-full rounded-xl border border-[#DCE5DF] bg-white p-4 text-sm leading-relaxed text-[#132A20] placeholder:text-slate-400 focus:border-[#143D2B] focus:outline-none"
                    />
                    <p className="mt-2 text-xs text-slate-500">
                      Câu trả lời tự luận được lưu kèm kết quả để giáo viên đối chiếu và nhận xét.
                    </p>
                  </div>
                </section>
              )}

              {/* Bottom Mobile/Inline Actions */}
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#DCE5DF] pt-6 lg:hidden">
                <button
                  type="button"
                  onClick={onBackToGate}
                  className="min-h-[44px] rounded-xl border border-[#DCE5DF] bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#F7FAF8]"
                >
                  Quay lại
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] rounded-xl border border-[#DCE5DF] bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-[#F7FAF8]"
                >
                  Làm lại
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-xl bg-[#B91C1C] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#991B1B]"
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
                className="space-y-6 border-t border-[#DCE5DF] pt-8"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#143D2B] via-[#184A35] to-[#1D573E] p-6 text-white sm:p-7">
                  <div className="pointer-events-none absolute -right-3 -top-3 opacity-15" aria-hidden="true">
                    <Gift className="h-24 w-24 text-amber-200" />
                  </div>
                  <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                        <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                        <span>Kết quả chấm điểm tự động</span>
                      </p>
                      <h2 className="display-font mt-1 text-2xl font-bold">
                        Hoàn thành bài làm
                      </h2>
                      <p className="mt-1.5 text-sm text-emerald-100">
                        Phần I: {submittedRecord.part1_correct}/{submittedRecord.part1_total} câu
                        <span className="mx-2 text-emerald-300/70">·</span>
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
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-semibold ${
                      saveMessage.ok
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-amber-200 bg-amber-50 text-amber-800"
                    }`}
                  >
                    <span>{saveMessage.text}</span>
                    {!saveMessage.ok && !saveMessage.cloudSaved && (
                      <button
                        type="button"
                        onClick={() => void handleRetryCloud()}
                        disabled={isRetryingSave}
                        className="rounded-lg bg-[#B91C1C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#991B1B] disabled:opacity-60"
                      >
                        {isRetryingSave ? "Đang gửi lại..." : "Gửi lại lên hệ thống"}
                      </button>
                    )}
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

                <div className="rounded-2xl border border-[#DCE5DF] bg-white p-6">
                  <h3 className="display-font text-lg font-bold text-[#132A20]">
                    Bảng thông báo kết quả
                  </h3>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-xl bg-[#F7FAF8] p-3.5">
                      <dt className="text-xs font-semibold text-slate-500">Khối · Lớp</dt>
                      <dd className="mt-1 font-bold text-[#132A20]">
                        Khối {submittedRecord.grade} · {submittedRecord.student_class}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-[#F7FAF8] p-3.5">
                      <dt className="text-xs font-semibold text-slate-500">Họ và tên học sinh</dt>
                      <dd className="mt-1 font-bold text-[#132A20]">
                        {submittedRecord.student_name}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-[#F7FAF8] p-3.5">
                      <dt className="text-xs font-semibold text-slate-500">Bài học / Đánh giá</dt>
                      <dd className="mt-1 font-bold text-[#132A20]">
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
                    <div className="rounded-xl bg-amber-50/80 p-3.5">
                      <dt className="text-xs font-semibold text-amber-800">Điểm trắc nghiệm</dt>
                      <dd className="mono-font mt-1 text-xl font-bold text-[#132A20] tabular-nums">
                        {submittedRecord.score} / {submittedRecord.total_possible}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="space-y-3">
                  <h3 className="display-font text-lg font-bold text-[#132A20]">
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
                        <span className="text-[#132A20]">
                          {detail.part === "multiple"
                            ? `Phần I - Câu ${detail.index}`
                            : `Phần II - Nhận định ${detail.index}`}
                        </span>
                      </div>

                      <p className="mt-2 whitespace-pre-line font-semibold text-[#132A20]">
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
                        <span className="font-semibold text-[#132A20]">Giải thích:</span>{" "}
                        {detail.explain}
                      </p>
                    </article>
                  ))}
                </div>

                {!lesson.isAssessment && lesson.essayAnswerGuide && (
                  <div className="rounded-2xl border border-[#DCE5DF] bg-white p-6">
                    <h3 className="display-font text-lg font-bold text-[#132A20]">
                      Gợi ý đáp án và hướng dẫn phần Tự luận
                    </h3>
                    <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-[#DCE5DF] bg-[#F7FAF8] p-4 font-sans text-sm leading-relaxed text-[#132A20]">
                      {lesson.essayAnswerGuide}
                    </pre>
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Right Sticky Question Navigator & Controls */}
          <aside className="rounded-2xl border border-[#DCE5DF] bg-white p-5 lg:col-span-4 lg:sticky lg:top-20">
            <div className="border-b border-[#EDF3EE] pb-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                <TreePine className="h-3.5 w-3.5 text-[#143D2B]" />
                <span>Tiến độ làm bài</span>
              </p>
              <div className="mt-1 flex items-baseline justify-between">
                <p className="display-font text-lg font-bold text-[#132A20]">
                  Bảng theo dõi câu hỏi
                </p>
                <span className="mono-font text-sm font-bold text-[#143D2B] tabular-nums">
                  {answeredCount}/{totalObjective}
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#EDF3EE]">
                <div
                  className="h-full bg-[#B91C1C] transition-all duration-200"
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
                            ? "border-[#143D2B] bg-[#143D2B] text-white"
                            : "border-[#DCE5DF] bg-[#F7FAF8] text-slate-700 hover:border-emerald-200"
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
                            ? "border-[#143D2B] bg-[#143D2B] text-white"
                            : "border-[#DCE5DF] bg-[#F7FAF8] text-slate-700 hover:border-emerald-200"
                        }`}
                      >
                        ĐS {i + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#EDF3EE] pt-5">
              <button
                type="submit"
                form="exam-form"
                className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#991B1B]"
              >
                <Send className="h-4 w-4" />
                <span>Nộp bài và chấm điểm</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE5DF] bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F7FAF8]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Làm lại</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToGate}
                  className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE5DF] bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-[#F7FAF8]"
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
