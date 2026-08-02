import React from 'react';

export const DoctorCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-xs flex flex-col h-full animate-pulse">
      {/* Photo Placeholder */}
      <div className="relative aspect-square sm:aspect-[4/3] w-full bg-slate-200">
        {/* Rating Badge Skeleton */}
        <div className="absolute top-3 left-3 w-16 h-6 rounded-full bg-slate-300/80" />
        {/* Experience Badge Skeleton */}
        <div className="absolute bottom-3 right-3 w-24 h-6 rounded-full bg-slate-300/80" />
      </div>

      {/* Info Content Placeholder */}
      <div className="p-5 bg-white flex-1 flex flex-col justify-between gap-4 border-t border-slate-100">
        <div className="space-y-2">
          {/* Tag Skeleton */}
          <div className="w-24 h-5 rounded-full bg-slate-200" />
          {/* Title Skeleton */}
          <div className="w-4/5 h-6 rounded-md bg-slate-200" />
          {/* Position Skeleton */}
          <div className="w-3/5 h-4 rounded-md bg-slate-200" />
        </div>

        {/* Buttons Skeleton */}
        <div className="flex flex-col gap-2 pt-3 border-t border-slate-100">
          <div className="w-full h-10 rounded-lg bg-slate-200" />
          <div className="w-full h-9 rounded-lg bg-slate-100" />
        </div>
      </div>
    </div>
  );
};
