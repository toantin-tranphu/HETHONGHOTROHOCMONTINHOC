import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  Bell,
  BookOpen,
  CheckCircle2,
  FileSpreadsheet,
  Gift,
  Lock,
  Search,
  Snowflake,
  Star,
  Trash2,
  TreePine
} from "lucide-react";
import { STUDENTS } from "../data/students";
import { getLessonsForGrade } from "../data/lessons";
import type { GradeKey, LessonDefinition } from "../types/curriculum";

interface StudentGateProps {
  selectedGrade: GradeKey | "";
  selectedClass: string;
  selectedStudent: string;
  selectedLessonId: string;
  assessmentPassword: string;
  gateError: string;
  passwordError: string;
  submissionCount: number;
  googleEmail: string | null;
  isGoogleConnected: boolean;
  onSelectGrade: (grade: GradeKey | "") => void;
  onSelectClass: (className: string) => void;
  onSelectStudent: (studentName: string) => void;
  onSelectLesson: (lessonId: string) => void;
  onPasswordChange: (password: string) => void;
  onStartExam: () => void;
  onClearSavedData: () => void;
  onOpenLedger: () => void;
}

type LessonFilter = "all" | "lesson" | "assessment";

export const StudentGate: React.FC<StudentGateProps> = ({
  selectedGrade,
  selectedClass,
  selectedStudent,
  selectedLessonId,
  assessmentPassword,
  gateError,
  passwordError,
  submissionCount,
  googleEmail,
  isGoogleConnected,
  onSelectGrade,
  onSelectClass,
  onSelectStudent,
  onSelectLesson,
  onPasswordChange,
  onStartExam,
  onClearSavedData,
  onOpenLedger
}) => {
  const [studentQuery, setStudentQuery] = useState("");
  const [lessonFilter, setLessonFilter] = useState<LessonFilter>("all");
  const [confirmClear, setConfirmClear] = useState(false);

  const classList = useMemo(() => {
    if (!selectedGrade) return [];
    return Object.keys(STUDENTS[selectedGrade]);
  }, [selectedGrade]);

  const studentList = useMemo(() => {
    if (!selectedGrade || !selectedClass) return [];
    const list = STUDENTS[selectedGrade][selectedClass] ?? [];
    if (!studentQuery.trim()) return list;
    const normalized = studentQuery.trim().toLowerCase();
    return list.filter((name) => name.toLowerCase().includes(normalized));
  }, [selectedGrade, selectedClass, studentQuery]);

  const gradeLessons = useMemo<LessonDefinition[]>(() => {
    if (!selectedGrade) return [];
    const items = getLessonsForGrade(selectedGrade);
    if (lessonFilter === "lesson") return items.filter((item) => !item.isAssessment);
    if (lessonFilter === "assessment") return items.filter((item) => item.isAssessment);
    return items;
  }, [selectedGrade, lessonFilter]);

  const selectedLesson = useMemo(
    () => gradeLessons.find((l) => l.id === selectedLessonId) || (selectedGrade ? getLessonsForGrade(selectedGrade).find((l) => l.id === selectedLessonId) : undefined),
    [gradeLessons, selectedGrade, selectedLessonId]
  );

  const handleClearClick = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    onClearSavedData();
    setConfirmClear(false);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-10">
      <section className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-br from-[#143D2B] via-[#184A35] to-[#1D573E] px-6 py-7 text-white sm:px-8 sm:py-8">
        {/* Subtle festive snowfall and winter accents in banner */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <Snowflake className="christmas-snow-particle absolute right-10 top-3 h-7 w-7 text-white/20" />
          <Snowflake
            className="christmas-snow-particle absolute right-36 top-2 h-4 w-4 text-amber-200/30"
            style={{ animationDelay: "1.8s" }}
          />
          <Snowflake
            className="christmas-snow-particle absolute right-64 top-4 h-5 w-5 text-white/15"
            style={{ animationDelay: "3.4s" }}
          />
          <TreePine className="absolute -bottom-3 right-6 hidden h-28 w-28 text-white/8 sm:block" />
          <Gift className="absolute bottom-3 right-36 hidden h-12 w-12 text-amber-300/15 sm:block" />
        </div>

        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-amber-300">
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Giáng Sinh An Lành</span>
            <span aria-hidden="true">·</span>
            <span>Trường THPT Trần Phú</span>
            <span aria-hidden="true">·</span>
            <span>Khối 10 · 11 · 12</span>
          </div>
          <h1 className="display-font mt-2.5 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Hệ thống ôn tập và kiểm tra đánh giá môn Tin học
          </h1>
          <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-emerald-50/90">
            Chọn đúng khối, lớp và họ tên học sinh để vào bài ôn tập theo từng bài học hoặc tham gia kiểm tra đánh giá thường xuyên.
          </p>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Student Identity Panel */}
        <aside className="rounded-2xl border border-[#DCE5DF] bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#B91C1C]">
                Bước 1 · Xác nhận thông tin
              </p>
              <h2 className="display-font mt-1 text-xl font-bold text-[#132A20]">
                Hồ sơ học sinh
              </h2>
            </div>
            <TreePine className="h-5 w-5 text-[#143D2B]/70" aria-hidden="true" />
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <span className="block text-sm font-semibold text-[#132A20]">
                Chọn khối học
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2 rounded-xl bg-[#F2F6F3] p-1">
                {(["10", "11", "12"] as GradeKey[]).map((grade) => {
                  const active = selectedGrade === grade;
                  return (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => {
                        setStudentQuery("");
                        onSelectGrade(grade);
                      }}
                      className={`min-h-[42px] rounded-lg px-3 py-2 text-sm font-semibold transition-all whitespace-nowrap ${
                        active
                          ? "bg-[#143D2B] text-white shadow-sm"
                          : "text-slate-600 hover:text-[#143D2B]"
                      }`}
                    >
                      Khối {grade}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="class-select"
                className="block text-sm font-semibold text-[#132A20]"
              >
                Chọn lớp
              </label>
              <select
                id="class-select"
                disabled={!selectedGrade}
                value={selectedClass}
                onChange={(e) => {
                  setStudentQuery("");
                  onSelectClass(e.target.value);
                }}
                className="mt-2 w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#132A20] disabled:bg-slate-50 disabled:text-slate-400 focus:border-[#143D2B] focus:outline-none"
              >
                <option value="">-- Chọn lớp --</option>
                {classList.map((cls) => (
                  <option key={cls} value={cls}>
                    Lớp {cls}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="student-select"
                  className="block text-sm font-semibold text-[#132A20]"
                >
                  Họ và tên học sinh
                </label>
                {selectedClass && (
                  <span className="text-xs text-slate-500 tabular-nums">
                    {studentList.length} học sinh
                  </span>
                )}
              </div>

              {selectedClass && (
                <div className="relative mt-2">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={studentQuery}
                    onChange={(e) => setStudentQuery(e.target.value)}
                    placeholder="Tìm nhanh theo tên học sinh..."
                    aria-label="Tìm nhanh theo tên học sinh"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-[#132A20] placeholder:text-slate-400 focus:border-[#143D2B] focus:bg-white focus:outline-none"
                  />
                </div>
              )}

              <select
                id="student-select"
                disabled={!selectedClass}
                value={selectedStudent}
                onChange={(e) => onSelectStudent(e.target.value)}
                className="mt-2 w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#132A20] disabled:bg-slate-50 disabled:text-slate-400 focus:border-[#143D2B] focus:outline-none"
              >
                <option value="">-- Chọn họ và tên học sinh --</option>
                {studentList.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            {selectedStudent && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#B91C1C] text-white">
                    <Gift className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-[#143D2B]">
                      Đã xác nhận học sinh
                    </p>
                    <p className="display-font mt-0.5 truncate text-lg font-bold text-[#132A20]">
                      {selectedStudent}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-600">
                      Khối {selectedGrade} · Lớp {selectedClass}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {gateError && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{gateError}</span>
              </div>
            )}

            <div className="border-t border-slate-100 pt-4 space-y-2.5">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Bài đã lưu trên thiết bị</span>
                <button
                  type="button"
                  onClick={onOpenLedger}
                  className="font-semibold text-[#B91C1C] hover:underline tabular-nums"
                >
                  {submissionCount} bài nộp
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenLedger}
                className="flex w-full min-h-[42px] items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
              >
                <FileSpreadsheet className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  {isGoogleConnected && googleEmail
                    ? `Sao lưu Google Sheets (${googleEmail})`
                    : "Bảng kết quả & Sao lưu Google Sheets"}
                </span>
              </button>

              {!confirmClear ? (
                <button
                  type="button"
                  onClick={handleClearClick}
                  disabled={submissionCount === 0}
                  className="flex w-full min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Xóa dữ liệu đã lưu và làm mới</span>
                </button>
              ) : (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3">
                  <p className="text-xs font-semibold text-red-800">
                    Xác nhận xóa toàn bộ {submissionCount} bài đã lưu trên trình duyệt này?
                  </p>
                  <div className="mt-2.5 flex gap-2">
                    <button
                      type="button"
                      onClick={handleClearClick}
                      className="flex-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                    >
                      Xóa ngay
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Hủy
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Right Column: Lesson & Assessment Catalog */}
        <section className="rounded-2xl border border-[#DCE5DF] bg-white p-6 lg:col-span-7">
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#B91C1C]">
                Bước 2 · Chọn nội dung
              </p>
              <h2 className="display-font mt-1 text-xl font-bold text-[#132A20]">
                Bài học và kiểm tra đánh giá
              </h2>
            </div>

            {selectedGrade && (
              <div className="flex items-center gap-1 rounded-lg bg-[#F2F6F3] p-1">
                {(
                  [
                    ["all", "Tất cả"],
                    ["lesson", "Bài học"],
                    ["assessment", "Kiểm tra ĐGTX"]
                  ] as [LessonFilter, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setLessonFilter(key)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      lessonFilter === key
                        ? "bg-white text-[#143D2B] shadow-sm"
                        : "text-slate-600 hover:text-[#143D2B]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {!selectedGrade ? (
            <div className="mt-6 rounded-xl border border-dashed border-[#C7D7CD] bg-[#F7FAF8] p-10 text-center">
              <Snowflake className="mx-auto h-8 w-8 text-[#143D2B]/60" />
              <p className="mt-3 text-base font-semibold text-[#132A20]">
                Chưa chọn khối lớp
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Vui lòng chọn Khối 10, Khối 11 hoặc Khối 12 ở bảng bên trái để hiển thị danh sách bài học tương ứng.
              </p>
            </div>
          ) : (
            <>
              <div className="mt-5 grid gap-3">
                {gradeLessons.map((lesson) => {
                  const isSelected = lesson.id === selectedLessonId;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onSelectLesson(lesson.id)}
                      aria-pressed={isSelected}
                      className={`group w-full rounded-xl border p-4 text-left transition-all ${
                        isSelected
                          ? "border-[#B91C1C] bg-red-50/45 ring-1 ring-[#B91C1C]"
                          : "border-[#E3EAE5] bg-white hover:border-[#B7C9BE] hover:bg-[#F7FAF8]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#143D2B]">
                            <span>{lesson.kicker}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-500 font-medium">
                              {lesson.isAssessment
                                ? "8 trắc nghiệm · 8 đúng/sai · Thang 10"
                                : "8 trắc nghiệm · 8 đúng/sai · 1 tự luận"}
                            </span>
                          </div>
                          <h3 className="display-font mt-1 text-base font-bold text-[#132A20]">
                            {lesson.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600">
                            {lesson.summary}
                          </p>
                        </div>

                        <div className="shrink-0 pt-1">
                          {isSelected ? (
                            <CheckCircle2 className="h-5 w-5 text-[#B91C1C]" />
                          ) : lesson.isAssessment ? (
                            <Bell className="h-5 w-5 text-amber-600" />
                          ) : (
                            <BookOpen className="h-5 w-5 text-emerald-700/40 group-hover:text-[#143D2B]" />
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedLesson?.isAssessment && (
                <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#132A20]">
                    <Lock className="h-4 w-4 text-amber-700" />
                    <label htmlFor="assessment-password">
                      Mật khẩu mở đề kiểm tra đánh giá thường xuyên
                    </label>
                  </div>
                  <input
                    id="assessment-password"
                    type="password"
                    inputMode="numeric"
                    autoComplete="off"
                    value={assessmentPassword}
                    onChange={(e) => onPasswordChange(e.target.value)}
                    placeholder="Nhập mã mật khẩu do giáo viên cung cấp..."
                    className="mono-font mt-2.5 w-full min-h-[44px] rounded-xl border border-amber-300 bg-white px-4 py-2.5 text-sm text-[#132A20] focus:border-[#B91C1C] focus:outline-none"
                  />
                  <p className="mt-1.5 text-xs text-slate-600">
                    Đề kiểm tra sẽ trộn ngẫu nhiên câu hỏi từ các bài học thuộc phạm vi đánh giá.
                  </p>
                  {passwordError && (
                    <p
                      role="status"
                      className="mt-2 text-sm font-semibold text-red-700"
                    >
                      {passwordError}
                    </p>
                  )}
                </div>
              )}

              <div className="mt-6 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={onStartExam}
                  className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#991B1B]"
                >
                  <Star className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <span>Bắt đầu làm bài</span>
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
};
