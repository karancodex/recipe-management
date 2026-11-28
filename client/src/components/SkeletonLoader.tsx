interface SkeletonLoaderProps {
  count?: number;
}

function SkeletonLoader({ count = 6 }: SkeletonLoaderProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden animate-pulse"
        >
          <div className="aspect-[16/10] bg-stone-200" />
          <div className="p-5 space-y-3">
            <div className="flex gap-2">
              <div className="h-5 w-16 bg-stone-200 rounded-full" />
              <div className="h-5 w-20 bg-stone-200 rounded-full" />
            </div>
            <div className="h-6 w-3/4 bg-stone-200 rounded" />
            <div className="h-4 w-full bg-stone-200 rounded" />
            <div className="h-4 w-2/3 bg-stone-200 rounded" />
            <div className="pt-3 border-t border-stone-100 flex justify-between">
              <div className="h-4 w-24 bg-stone-200 rounded" />
              <div className="h-4 w-20 bg-stone-200 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkeletonLoader;

