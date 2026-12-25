export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col h-full animate-pulse" aria-hidden="true">
      <div className="aspect-[4/3] w-full bg-[#E3E3DC] dark:bg-[#1B1B1B]" />
      <div className="pt-4 space-y-2.5">
        <div className="flex justify-between">
          <div className="h-3 w-24 bg-[#E3E3DC] dark:bg-[#1B1B1B]" />
          <div className="flex gap-1.5">
            <div className="w-3.5 h-3.5 bg-[#E3E3DC] dark:bg-[#1B1B1B]" />
            <div className="w-3.5 h-3.5 bg-[#E3E3DC] dark:bg-[#1B1B1B]" />
          </div>
        </div>
        <div className="h-5 w-44 bg-[#E3E3DC] dark:bg-[#1B1B1B]" />
        <div className="h-4 w-16 bg-[#E3E3DC] dark:bg-[#1B1B1B]" />
      </div>
    </div>
  );
}
