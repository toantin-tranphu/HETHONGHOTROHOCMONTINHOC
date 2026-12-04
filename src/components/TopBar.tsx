import React from "react";
import { TreePine } from "lucide-react";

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
    <header className="sticky top-0 z-30 border-b border-[#DCE5DF] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate("gate")}
          className="display-font inline-flex items-center gap-2 text-left text-lg font-bold tracking-tight text-[#143D2B] whitespace-nowrap shrink-0 hover:text-[#B91C1C] transition-colors focus-visible:outline-2 focus-visible:outline-[#D97706] focus-visible:outline-offset-2 rounded"
        >
          <TreePine className="h-5 w-5 text-[#143D2B] shrink-0" aria-hidden="true" />
          <span>Hệ Thống Hỗ Trợ Môn Tin Học</span>
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <button
            type="button"
            onClick={() => onNavigate("gate")}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
              currentView === "gate"
                ? "border-[#B91C1C] text-[#143D2B] font-semibold"
                : "border-transparent text-slate-600 hover:text-[#143D2B]"
            }`}
          >
            Chọn bài học
          </button>
          <button
            type="button"
            onClick={() => onNavigate("ledger")}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 tabular-nums ${
              currentView === "ledger"
                ? "border-[#B91C1C] text-[#143D2B] font-semibold"
                : "border-transparent text-slate-600 hover:text-[#143D2B]"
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
                : "bg-[#B91C1C] text-white hover:bg-[#991B1B]"
            }`}
          >
            {primaryLabel}
          </button>
        </div>
      </div>
    </header>
  );
};
