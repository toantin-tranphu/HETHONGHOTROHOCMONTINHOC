import React, { useMemo, useState } from "react";
import type { User } from "firebase/auth";
import {
  ArrowLeft,
  Cloud,
  Download,
  FileText,
  Loader2,
  Search,
  Snowflake,
  Trash2,
  TreePine
} from "lucide-react";
import type { GradeKey, SubmissionRecord } from "../types/curriculum";
import { ADMIN_EMAIL } from "../utils/firestoreSubmissions";
import { GoogleSheetsBackupCard } from "./GoogleSheetsBackupCard";
import { GoogleSignInButton } from "./GoogleSignInButton";

interface SubmissionsLedgerProps {
  records: SubmissionRecord[];
  googleUser: User | null;
  googleAccessToken: string | null;
  isSigningInGoogle: boolean;
  googleAuthError: string;
  unauthorizedDomain?: string;
  isAdminUser: boolean;
  isLoadingCloud: boolean;
  cloudSyncError: string;
  onGoogleSignIn: () => Promise<void>;
  onGoogleLogout: () => Promise<void>;
  onGoogleTokenExpired: () => void;
  onExportCsv: () => void;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
  onBackToGate: () => void;
}

export const SubmissionsLedger: React.FC<SubmissionsLedgerProps> = ({
  records,
  googleUser,
  googleAccessToken,
  isSigningInGoogle,
  googleAuthError,
  unauthorizedDomain,
  isAdminUser,
  isLoadingCloud,
  cloudSyncError,
  onGoogleSignIn,
  onGoogleLogout,
  onGoogleTokenExpired,
  onExportCsv,
  onDeleteRecord,
  onClearAll,
  onBackToGate
}) => {
  const [gradeFilter, setGradeFilter] = useState<"all" | GradeKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return records.filter((item) => {
      if (gradeFilter !== "all" && item.grade !== gradeFilter) return false;
      if (!query) return true;
      return (
        item.student_name.toLowerCase().includes(query) ||
        item.student_class.toLowerCase().includes(query) ||
        item.lesson_title.toLowerCase().includes(query)
      );
    });
  }, [records, gradeFilter, searchQuery]);

  const stats = useMemo(() => {
    const total = records.length;
    const uniqueStudents = new Set(
      records.map((r) => `${r.student_class}:${r.student_name}`)
    ).size;
    const assessments = records.filter((r) =>
      r.lesson_id.includes("assessment")
    ).length;
    const avgPct =
      total > 0
        ? Math.round(
            (records.reduce(
              (acc, r) => acc + (r.total_possible > 0 ? r.score / r.total_possible : 0),
              0
            ) /
              total) *
              100
          )
        : 0;
    return { total, uniqueStudents, assessments, avgPct };
  }, [records]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:py-10">
      <div className="flex flex-col justify-between gap-4 border-b border-[#DCE5DF] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B91C1C]">
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lưu trữ kết quả học tập</span>
          </p>
          <h1 className="display-font mt-1 flex items-center gap-2.5 text-3xl font-bold text-[#132A20]">
            <span>Bảng kết quả đã lưu</span>
            <TreePine className="h-6 w-6 text-[#143D2B]" aria-hidden="true" />
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Theo dõi điểm số trắc nghiệm, bài tự luận của học sinh, xuất tệp CSV hoặc sao lưu theo từng lớp lên Google Sheets.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToGate}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Chọn bài học</span>
          </button>

          <button
            type="button"
            onClick={onExportCsv}
            disabled={records.length === 0}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#991B1B] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            <span>Xuất CSV</span>
          </button>
        </div>
      </div>

      {/* Cloud Sync Banner for Teacher Viewing Student Submissions Across Devices */}
      <div className="mt-6">
        {!googleUser ? (
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C] text-white">
                <Cloud className="h-5 w-5" />
              </div>
              <div>
                <h2 className="display-font text-base font-bold text-[#132A20]">
                  Đăng nhập tài khoản giáo viên để xem bài học sinh từ mọi thiết bị
                </h2>
                <p className="mt-0.5 text-sm text-slate-700">
                  Các bài học sinh nộp qua link GitHub đã được lưu trực tuyến trên hệ thống. Giáo viên vui lòng đăng nhập bằng tài khoản{" "}
                  <strong className="font-semibold text-[#143D2B]">{ADMIN_EMAIL}</strong>{" "}
                  để tải danh sách kết quả toàn trường.
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <GoogleSignInButton
                onClick={() => void onGoogleSignIn()}
                disabled={isSigningInGoogle}
                label={isSigningInGoogle ? "Đang đăng nhập..." : "Đăng nhập Google giáo viên"}
              />
            </div>
          </div>
        ) : (
          <div
            className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
              cloudSyncError
                ? "border-red-200 bg-red-50 text-red-800"
                : isAdminUser
                  ? "border-emerald-200 bg-emerald-50/70 text-emerald-900"
                  : "border-amber-200 bg-amber-50 text-amber-900"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {isLoadingCloud ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#143D2B]" />
              ) : (
                <Cloud className="h-4 w-4 shrink-0" />
              )}
              <span>
                {isLoadingCloud
                  ? "Đang tải kết quả bài làm của học sinh từ hệ thống trực tuyến..."
                  : cloudSyncError
                    ? cloudSyncError
                    : isAdminUser
                      ? `Đã kết nối dữ liệu trực tuyến (${googleUser.email}) · Hiển thị bài nộp của học sinh từ tất cả thiết bị.`
                      : `Đang đăng nhập bằng ${googleUser.email}. Chỉ hiển thị bài nộp từ tài khoản này; để xem kết quả toàn trường vui lòng đổi sang ${ADMIN_EMAIL}.`}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Google Sheets Per-Class Backup */}
      <div className="mt-4">
        <GoogleSheetsBackupCard
          records={records}
          googleUser={googleUser}
          accessToken={googleAccessToken}
          isSigningIn={isSigningInGoogle}
          authError={googleAuthError}
          unauthorizedDomain={unauthorizedDomain}
          onGoogleSignIn={onGoogleSignIn}
          onGoogleLogout={onGoogleLogout}
          onTokenExpired={onGoogleTokenExpired}
        />
      </div>

      {/* Summary KPI Row */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#DCE5DF] bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Tổng lượt nộp bài</p>
          <p className="mono-font mt-1 text-2xl font-bold text-[#132A20] tabular-nums">
            {stats.total}
          </p>
        </div>
        <div className="rounded-xl border border-[#DCE5DF] bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Số học sinh đã làm</p>
          <p className="mono-font mt-1 text-2xl font-bold text-[#132A20] tabular-nums">
            {stats.uniqueStudents}
          </p>
        </div>
        <div className="rounded-xl border border-[#DCE5DF] bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Tỷ lệ đạt trung bình</p>
          <p className="mono-font mt-1 text-2xl font-bold text-[#B91C1C] tabular-nums">
            {stats.avgPct}%
          </p>
        </div>
        <div className="rounded-xl border border-[#DCE5DF] bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Lượt kiểm tra ĐGTX</p>
          <p className="mono-font mt-1 text-2xl font-bold text-[#143D2B] tabular-nums">
            {stats.assessments}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#DCE5DF] bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ["all", "Tất cả khối"],
              ["10", "Khối 10"],
              ["11", "Khối 11"],
              ["12", "Khối 12"]
            ] as ["all" | GradeKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setGradeFilter(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                gradeFilter === key
                  ? "bg-[#143D2B] text-white"
                  : "bg-[#F2F6F3] text-slate-600 hover:text-[#143D2B]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1 sm:flex-initial">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên học sinh, lớp, bài học..."
              aria-label="Tìm kiếm kết quả đã lưu"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-[#132A20] focus:border-[#143D2B] focus:bg-white focus:outline-none"
            />
          </div>

          {records.length > 0 && !confirmClearAll && (
            <button
              type="button"
              onClick={() => setConfirmClearAll(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 whitespace-nowrap"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Xóa tất cả</span>
            </button>
          )}

          {confirmClearAll && (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5">
              <span className="text-xs font-semibold text-red-800">Xác nhận xóa?</span>
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setConfirmClearAll(false);
                }}
                className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700"
              >
                Xóa
              </button>
              <button
                type="button"
                onClick={() => setConfirmClearAll(false)}
                className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 border border-slate-300"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-[#DCE5DF] bg-white p-12 text-center">
          <FileText className="mx-auto h-9 w-9 text-[#143D2B]/60" />
          <p className="mt-3 text-base font-semibold text-[#132A20]">
            Chưa có bài làm nào được lưu
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Sau khi học sinh hoàn thành và nộp bài, kết quả sẽ hiển thị tại đây để tra cứu và xuất CSV.
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#DCE5DF] bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#DCE5DF] bg-[#F7FAF8] text-xs font-semibold uppercase tracking-wider text-slate-600">
                <th className="px-4 py-3.5">Học sinh</th>
                <th className="px-4 py-3.5">Lớp</th>
                <th className="px-4 py-3.5">Bài học / Đánh giá</th>
                <th className="px-4 py-3.5 text-right">Phần I</th>
                <th className="px-4 py-3.5 text-right">Phần II</th>
                <th className="px-4 py-3.5 text-right">Tổng điểm</th>
                <th className="px-4 py-3.5">Thời gian</th>
                <th className="px-4 py-3.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <React.Fragment key={item.id}>
                    <tr className="hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 font-semibold text-[#132A20]">
                        {item.student_name}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                        {item.student_class}
                      </td>
                      <td className="px-4 py-3.5 text-slate-700 max-w-xs">
                        {item.lesson_title}
                      </td>
                      <td className="mono-font px-4 py-3.5 text-right text-slate-700 tabular-nums whitespace-nowrap">
                        {item.part1_correct}/{item.part1_total}
                      </td>
                      <td className="mono-font px-4 py-3.5 text-right text-slate-700 tabular-nums whitespace-nowrap">
                        {item.part2_correct}/{item.part2_total}
                      </td>
                      <td className="mono-font px-4 py-3.5 text-right font-bold text-[#B91C1C] tabular-nums whitespace-nowrap">
                        {item.score}/{item.total_possible}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-500 tabular-nums whitespace-nowrap">
                        {new Date(item.submitted_at).toLocaleString("vi-VN")}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {item.essay_answer && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedId(isExpanded ? null : item.id)
                              }
                              className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-[#143D2B] hover:bg-emerald-50"
                            >
                              {isExpanded ? "Ẩn tự luận" : "Xem tự luận"}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onDeleteRecord(item.id)}
                            aria-label={`Xóa bài của ${item.student_name}`}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {isExpanded && item.essay_answer && (
                      <tr className="bg-amber-50/40">
                        <td colSpan={8} className="px-5 py-4">
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            Bài làm tự luận của {item.student_name}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#132A20] whitespace-pre-line">
                            {item.essay_answer}
                          </p>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
