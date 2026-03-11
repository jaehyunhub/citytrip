import { Skeleton } from "@/components/ui/skeleton";

export default function CitiesLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      {/* Filter bar skeleton */}
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
      </div>

      {/* City cards grid skeleton */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-lg border border-gray-100">
            <Skeleton className="h-48 w-full rounded-none" />
            <div className="p-4">
              <Skeleton className="mb-2 h-5 w-3/4" />
              <Skeleton className="mb-1 h-4 w-1/2" />
              <Skeleton className="mb-4 h-4 w-full" />
              <Skeleton className="h-9 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
