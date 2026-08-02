import React from 'react';

interface Props {
  currentCategory?: string;
  totalDoctorsCount: number;
}

export const BreadcrumbsAndTitle: React.FC<Props> = ({ currentCategory, totalDoctorsCount }) => {
  return (
    <div className="max-w-[1792px] mx-auto px-4 sm:px-8 pt-6 pb-2">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2563eb]">
        <a href="#" className="hover:underline font-medium">
          Главная
        </a>
        <span className="w-1 h-1 rounded-full bg-slate-400 inline-block" />
        <span className="font-semibold text-[#2563eb]">Наши врачи</span>
        {currentCategory && currentCategory !== 'Все врачи' && (
          <>
            <span className="w-1 h-1 rounded-full bg-slate-400 inline-block" />
            <span className="text-slate-700 font-medium">{currentCategory}</span>
          </>
        )}
      </div>

      {/* Main Page Title with vertical accent bar */}
      <div className="mt-4 flex items-center gap-4">
        <div className="w-1.5 h-10 sm:h-12 bg-[#2563eb] rounded-full shrink-0 shadow-sm shadow-blue-500/20" />
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight">
            Наши врачи
          </h1>
          <span className="text-xs sm:text-sm text-slate-500 font-medium">
            ({totalDoctorsCount} специалистов в клинике)
          </span>
        </div>
      </div>
    </div>
  );
};
