import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const formatNum = (num: number) => (num < 10 ? `0${num}` : `${num}`);

  return (
    <div className="w-full py-5 flex items-center justify-between gap-4 border-t border-b border-slate-200 my-4 bg-white px-4 rounded-xl shadow-2xs">
      {/* Back Button */}
      <button
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all ${
          currentPage <= 1
            ? 'opacity-40 cursor-not-allowed text-slate-400'
            : 'text-[#2563eb] hover:bg-[#dbeafe]/60 active:scale-95'
        }`}
      >
        <ArrowLeft className="w-4 h-4 text-[#2563eb]" />
        <span>Назад</span>
      </button>

      {/* Page indicator */}
      <div className="flex items-center gap-2">
        <div className="w-8 sm:w-16 h-[1px] bg-slate-200 hidden sm:block" />
        <div className="flex items-baseline gap-1">
          <span className="text-lg sm:text-xl font-extrabold text-[#0f172a]">
            {formatNum(currentPage)}
          </span>
          <span className="text-xs text-slate-400">/</span>
          <span className="text-xs font-semibold text-slate-500">
            {formatNum(totalPages)}
          </span>
        </div>
        <div className="w-8 sm:w-16 h-[1px] bg-slate-200 hidden sm:block" />
      </div>

      {/* Forward Button */}
      <button
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all ${
          currentPage >= totalPages
            ? 'opacity-40 cursor-not-allowed text-slate-400'
            : 'text-[#2563eb] hover:bg-[#dbeafe]/60 active:scale-95'
        }`}
      >
        <span>Вперед</span>
        <ArrowRight className="w-4 h-4 text-[#2563eb]" />
      </button>
    </div>
  );
};
