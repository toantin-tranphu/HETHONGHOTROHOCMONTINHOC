import React, { useEffect, useMemo, useState } from "react";
import type { User } from "firebase/auth";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  Link2,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldAlert,
  X
} from "lucide-react";
import firebaseConfig from "../../firebase-applet-config.json";
import type { SubmissionRecord } from "../types/curriculum";
import { GoogleSignInButton } from "./GoogleSignInButton";
import {
  clearLinkedSpreadsheet,
  executeGoogleSheetsBackup,
  GoogleApiAuthError,
  groupRecordsByClass,
  linkCustomSpreadsheet,
  loadLinkedSpreadsheet,
  prepareBackupPlan,
  type BackupPlan,
  type BackupResult,
  type LinkedSpreadsheetInfo
} from "../utils/googleSheetsBackup";

interface GoogleSheetsBackupCardProps {
  records: SubmissionRecord[];
  googleUser: User | null;
  accessToken: string | null;
  isSigningIn: boolean;
  authError: string;
  unauthorizedDomain?: string;
  compact?: boolean;
  onGoogleSignIn: () => Promise<void>;
  onGoogleLogout: () => Promise<void>;
  onTokenExpired: () => void;
}

export const GoogleSheetsBackupCard: React.FC<GoogleSheetsBackupCardProps> = ({
  records,
  googleUser,
  accessToken,
  isSigningIn,
  authError,
  unauthorizedDomain = "",
  compact = false,
  onGoogleSignIn,
  onGoogleLogout,
  onTokenExpired
}) => {
  const [linkedSheet, setLinkedSheet] = useState<LinkedSpreadsheetInfo | null>(
    null
  );
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [showCustomLink, setShowCustomLink] = useState(false);
  const [customSheetInput, setCustomSheetInput] = useState("");
  const [isLinkingSheet, setIsLinkingSheet] = useState(false);

  const [isPreparing, setIsPreparing] = useState(false);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [pendingConfirm, setPendingConfirm] = useState<{
    plan: BackupPlan;
    metadata: Awaited<ReturnType<typeof prepareBackupPlan>>["metadata"];
  } | null>(null);

  const [backupResult, setBackupResult] = useState<BackupResult | null>(null);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    if (googleUser) {
      setLinkedSheet(loadLinkedSpreadsheet(googleUser.uid));
    } else {
      setLinkedSheet(null);
      setBackupResult(null);
      setPendingConfirm(null);
    }
  }, [googleUser]);

  const classSummary = useMemo(() => {
    const grouped = groupRecordsByClass(records);
    return [...grouped.entries()].map(([className, items]) => ({
      className,
      count: items.length
    }));
  }, [records]);

  const isConnected = Boolean(googleUser && accessToken);

  const handleOpenBackupConfirm = async () => {
    if (!googleUser || !accessToken) {
      setActionError("Vui lòng đăng nhập tài khoản Google trước khi sao lưu.");
      return;
    }
    if (records.length === 0) {
      setActionError("Chưa có kết quả bài học nào để sao lưu.");
      return;
    }

    setActionError("");
    setBackupResult(null);
    setIsPreparing(true);
    try {
      const prepared = await prepareBackupPlan(
        accessToken,
        googleUser.uid,
        records
      );
      setLinkedSheet(loadLinkedSpreadsheet(googleUser.uid));
      setPendingConfirm(prepared);
    } catch (err) {
      if (err instanceof GoogleApiAuthError) {
        onTokenExpired();
      }
      setActionError(
        err instanceof Error
          ? err.message
          : "Không thể kiểm tra tệp Google Sheets."
      );
    } finally {
      setIsPreparing(false);
    }
  };

  const handleConfirmBackup = async () => {
    if (!googleUser || !accessToken || !pendingConfirm) return;
    setActionError("");
    setIsBackingUp(true);
    try {
      const result = await executeGoogleSheetsBackup(
        accessToken,
        googleUser.uid,
        records,
        pendingConfirm.metadata
      );
      setBackupResult(result);
      setLinkedSheet(loadLinkedSpreadsheet(googleUser.uid));
      setPendingConfirm(null);
    } catch (err) {
      if (err instanceof GoogleApiAuthError) {
        onTokenExpired();
        setPendingConfirm(null);
      }
      setActionError(
        err instanceof Error
          ? err.message
          : "Sao lưu lên Google Sheets thất bại."
      );
    } finally {
      setIsBackingUp(false);
    }
  };

  const handleLinkCustomSheet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!googleUser || !accessToken) return;
    setActionError("");
    setIsLinkingSheet(true);
    try {
      const info = await linkCustomSpreadsheet(
        accessToken,
        googleUser.uid,
        customSheetInput
      );
      setLinkedSheet(info);
      setCustomSheetInput("");
      setShowCustomLink(false);
    } catch (err) {
      if (err instanceof GoogleApiAuthError) {
        onTokenExpired();
      }
      setActionError(
        err instanceof Error
          ? err.message
          : "Không thể liên kết tệp Google Sheet này."
      );
    } finally {
      setIsLinkingSheet(false);
    }
  };

  const handleResetLinkedSheet = () => {
    if (!googleUser) return;
    clearLinkedSpreadsheet(googleUser.uid);
    setLinkedSheet(null);
    setActionError("");
  };

  const handleCopyDomain = async () => {
    if (!unauthorizedDomain) return;
    try {
      await navigator.clipboard.writeText(unauthorizedDomain);
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <>
      <section
        aria-label="Sao lưu kết quả bằng Google Sheets"
        className={`rounded-2xl border border-slate-200 bg-white ${
          compact ? "p-5" : "p-6"
        }`}
      >
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="display-font text-lg font-bold text-[#182B49]">
                Sao lưu kết quả lên Google Sheets
              </h2>
              <p className="mt-0.5 text-sm text-slate-600">
                Đồng bộ toàn bộ kết quả bài học đã làm vào một tệp Google Sheet theo tài khoản Google đang sử dụng;{" "}
                <strong className="font-semibold text-[#182B49]">
                  mỗi lớp được lưu trên một sheet riêng biệt
                </strong>
                .
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!isConnected ? (
              <GoogleSignInButton
                onClick={() => void onGoogleSignIn()}
                disabled={isSigningIn}
                label={
                  isSigningIn
                    ? "Đang đăng nhập..."
                    : googleUser
                      ? "Kết nối lại với Google"
                      : "Sign in with Google"
                }
              />
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => void handleOpenBackupConfirm()}
                  disabled={isPreparing || isBackingUp || records.length === 0}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 whitespace-nowrap"
                >
                  {isPreparing ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <FileSpreadsheet className="h-4 w-4" />
                  )}
                  <span>
                    {isPreparing
                      ? "Đang kiểm tra tệp..."
                      : `Sao lưu lên Google Sheets (${records.length} bài)`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => void onGoogleSignIn()}
                  disabled={isSigningIn}
                  title="Đổi tài khoản Google khác"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Đổi tài khoản</span>
                </button>

                <button
                  type="button"
                  onClick={() => void onGoogleLogout()}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700 whitespace-nowrap"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Đăng xuất</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Account & Target Spreadsheet Info */}
        <div className="mt-4 space-y-3">
          {googleUser && (
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 min-w-0">
                {googleUser.photoURL ? (
                  <img
                    src={googleUser.photoURL}
                    alt={googleUser.displayName || "Tài khoản Google"}
                    referrerPolicy="no-referrer"
                    className="h-9 w-9 shrink-0 rounded-full border border-slate-200 object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#205B8D] text-xs font-bold text-white">
                    {(googleUser.email || "G").charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#182B49]">
                    {googleUser.displayName || "Tài khoản Google"}
                  </p>
                  <p className="truncate text-xs text-slate-600">
                    {googleUser.email}
                    {!accessToken && " · Cần bấm Kết nối lại với Google để cấp quyền phiên mới"}
                  </p>
                </div>
              </div>

              {isConnected && (
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {linkedSheet ? (
                    <>
                      <a
                        href={linkedSheet.spreadsheetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-800 hover:bg-emerald-100"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span className="max-w-[220px] truncate">
                          Mở: {linkedSheet.title}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetLinkedSheet}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-600 hover:bg-slate-100"
                      >
                        Gỡ liên kết
                      </button>
                    </>
                  ) : (
                    <span className="text-slate-500">
                      Sẽ tự tìm hoặc tạo tệp{" "}
                      <strong className="text-[#182B49]">
                        Sao lưu kết quả Tin học - THPT Trần Phú
                      </strong>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowCustomLink((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-[#205B8D] hover:bg-sky-50"
                  >
                    <Link2 className="h-3.5 w-3.5" />
                    <span>{showCustomLink ? "Đóng" : "Chọn file Sheet khác"}</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {isConnected && showCustomLink && (
            <form
              onSubmit={handleLinkCustomSheet}
              className="flex flex-col gap-2.5 rounded-xl border border-sky-200 bg-sky-50/50 p-3.5 sm:flex-row sm:items-center"
            >
              <input
                type="text"
                value={customSheetInput}
                onChange={(e) => setCustomSheetInput(e.target.value)}
                placeholder="Dán link hoặc ID Google Sheet có sẵn của bạn..."
                className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#182B49] focus:border-[#205B8D] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLinkingSheet || !customSheetInput.trim()}
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#205B8D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17476F] disabled:opacity-50"
              >
                {isLinkingSheet && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Liên kết file này</span>
              </button>
            </form>
          )}

          {classSummary.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="font-semibold text-slate-500">
                Các sheet theo lớp sẽ đồng bộ:
              </span>
              {classSummary.map((cls) => (
                <span
                  key={cls.className}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-semibold text-[#182B49] tabular-nums"
                >
                  <span>Lớp {cls.className}</span>
                  <span className="text-[#205B8D]">({cls.count} bài)</span>
                </span>
              ))}
            </div>
          )}

          {(authError || actionError) && (
            <div
              role="status"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
            >
              <div className="flex items-start gap-2.5 font-semibold">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{actionError || authError}</span>
              </div>

              {unauthorizedDomain && !actionError && (
                <div className="mt-3 space-y-2 border-t border-red-200/80 pt-3 text-xs leading-relaxed text-slate-700">
                  <p className="font-semibold text-[#182B49]">
                    Cách khắc phục nhanh (chỉ mất 30 giây khi chạy trên GitHub Pages):
                  </p>
                  <ol className="list-decimal space-y-1.5 pl-4">
                    <li>
                      Sao chép tên miền đang chạy:{" "}
                      <code className="mono-font rounded bg-white px-1.5 py-0.5 font-semibold text-[#182B49] border border-red-200">
                        {unauthorizedDomain}
                      </code>
                      <button
                        type="button"
                        onClick={() => void handleCopyDomain()}
                        className="ml-2 inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-[#205B8D] hover:bg-slate-50"
                      >
                        {copiedDomain ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span>Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>
                    </li>
                    <li>
                      Mở mục{" "}
                      <a
                        href={`https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/settings`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#205B8D] underline hover:text-[#17476F]"
                      >
                        <span>Authorized domains trong Firebase Console</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>{" "}
                      → chọn <strong>Authorized domains</strong> → bấm <strong>Add domain</strong> → dán{" "}
                      <code className="mono-font font-semibold">{unauthorizedDomain}</code> → bấm <strong>Add</strong>.
                    </li>
                    <li>
                      Quay lại trang này, tải lại trang (F5) và bấm <strong>Sign in with Google</strong>.
                    </li>
                  </ol>
                </div>
              )}
            </div>
          )}

          {backupResult && (
            <div
              role="status"
              className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-2.5 text-sm text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div>
                  <p className="font-bold">
                    Đã sao lưu thành công {backupResult.totalRowsWritten} dòng kết quả vào {backupResult.sheetsUpdated.length} sheet lớp!
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-800">
                    Các sheet đã cập nhật:{" "}
                    {backupResult.sheetsUpdated
                      .map((s) => `${s.className} (${s.rowCount} bài)`)
                      .join(", ")}
                    {" · "}
                    Lúc {new Date(backupResult.syncedAt).toLocaleString("vi-VN")}
                  </p>
                </div>
              </div>
              <a
                href={backupResult.spreadsheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Xem Google Sheet</span>
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Mandatory User Confirmation Modal before creating/updating Google Sheet */}
      {pendingConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="backup-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="backup-confirm-title"
                    className="display-font text-lg font-bold text-[#182B49]"
                  >
                    Xác nhận sao lưu lên Google Sheets
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Vui lòng kiểm tra thông tin trước khi ghi dữ liệu vào tài khoản Google của bạn.
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={isBackingUp}
                onClick={() => setPendingConfirm(null)}
                aria-label="Đóng hộp thoại"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <div className="rounded-xl bg-slate-50 p-3.5 space-y-1.5">
                <p>
                  <span className="font-semibold text-[#182B49]">Tài khoản Google:</span>{" "}
                  {googleUser?.email}
                </p>
                <p>
                  <span className="font-semibold text-[#182B49]">Tệp Google Sheet:</span>{" "}
                  {pendingConfirm.plan.spreadsheetTitle}{" "}
                  <span className="text-xs font-semibold text-[#205B8D]">
                    (
                    {pendingConfirm.plan.targetIsNew
                      ? "Tạo tệp mới trên Google Drive"
                      : "Cập nhật tệp hiện có"}
                    )
                  </span>
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#182B49]">
                  Chi tiết {pendingConfirm.plan.classPlans.length} sheet lớp sẽ được tạo/cập nhật ({pendingConfirm.plan.totalLocalRecords} bài trên thiết bị):
                </p>
                <ul className="mt-2 max-h-44 space-y-1.5 overflow-y-auto rounded-xl border border-slate-200 p-3">
                  {pendingConfirm.plan.classPlans.map((cls) => (
                    <li
                      key={cls.className}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="font-semibold text-[#182B49]">
                        Sheet "{cls.className}"
                      </span>
                      <span className="text-slate-600">
                        {cls.willCreateTab ? "Tạo sheet mới" : "Gộp & cập nhật dữ liệu"} ·{" "}
                        <strong className="text-[#205B8D]">{cls.localCount} bài</strong>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs leading-relaxed text-slate-500">
                Dữ liệu cũ đã sao lưu trên các sheet lớp sẽ được giữ lại và gộp tự động theo mã bài nộp để tránh trùng lặp.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                disabled={isBackingUp}
                onClick={() => setPendingConfirm(null)}
                className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={isBackingUp}
                onClick={() => void handleConfirmBackup()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
              >
                {isBackingUp && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{isBackingUp ? "Đang sao lưu..." : "Xác nhận sao lưu"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
