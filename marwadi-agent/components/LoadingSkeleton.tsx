'use client';

export function LoadingSkeleton() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 p-6 animate-pulse">
      <div className="h-44 w-44 rounded-full bg-[#e6d4b6]" />
      <div className="h-5 w-48 rounded-full bg-[#e6d4b6]" />
      <div className="h-4 w-32 rounded-full bg-[#e6d4b6]" />
      <div className="mt-4 h-16 w-16 rounded-full bg-[#e6d4b6]" />
    </div>
  );
}
