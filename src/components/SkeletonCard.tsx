import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white dark:bg-[#181b1b] rounded-2xl border border-[#e4e2dd] dark:border-zinc-800 p-4 shadow-sm animate-pulse space-y-4">
      <div className="aspect-square bg-zinc-200 dark:bg-zinc-800 rounded-xl w-full" />
      <div className="space-y-2">
        <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3" />
        <div className="h-5 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4" />
        <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2" />
      </div>
      <div className="pt-2 flex justify-between items-center border-t border-zinc-100 dark:border-zinc-800">
        <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-1/4" />
        <div className="h-8 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3" />
      </div>
    </div>
  );
};

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="w-10 h-10 border-4 border-[#10B981]/20 border-t-[#10B981] rounded-full animate-spin" />
      <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
        Loading Curated Pieces...
      </p>
    </div>
  );
};
