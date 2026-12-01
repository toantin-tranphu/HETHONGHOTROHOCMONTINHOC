import React from "react";

export type AppView = "gate" | "exam" | "ledger";

interface TopBarProps {
  currentView: AppView;
  submissionCount: number;
  canStartExam: boolean;
  onNavigate: (view: AppView) => void;
  onPrimaryAction: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentView,
  submissionCount,
  canStartExam,
  onNavigate,
  onPrimaryAction
}) => {
  const primaryLabel =
    currentView === "gate"
      ? "Bắt đầu làm bài"
      : currentView === "exam"
        ? "Quay lại chọn bài"
        : "Xuất bảng điểm CSV";

  const primaryDisabled =
    (currentView === "gate" && !canStartExam) ||
    (currentView === "ledger" && submissionCount === 0);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate("gate")}
          className="display-font text-left text-lg font-bold tracking-tight text-[#182B49] whitespace-nowrap shrink-0 hover:text-[#205B8D] transition-colors focus-visible:outline-2 focus-visible:outline-[#D9A441] focus-visible:outline-offset-2 rounded"
        >
          Hệ Thống Hỗ Trợ Môn Tin Học
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => onNavigate("gate")}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              currentView === "gate"
                ? "border-[#205B8D] text-[#182B49] font-semibold"
                : "border-transparent text-slate-600 hover:text-[#182B49]"
            }`}
          >
            Chọn bài học
          </button>
          <button
            type="button"
            onClick={() => onNavigate("ledger")}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 tabular-nums ${
              currentView === "ledger"
                ? "border-[#205B8D] text-[#182B49] font-semibold"
                : "border-transparent text-slate-600 hover:text-[#182B49]"
            }`}
          >
            Kết quả đã lưu ({submissionCount})
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            disabled={primaryDisabled}
            className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              primaryDisabled
                ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                : "bg-[#205B8D] text-white hover:bg-[#17476F]"
            }`}
          >
            {primaryLabel}
          </button>
        </div>
      </div>
    </header>
  );
};
