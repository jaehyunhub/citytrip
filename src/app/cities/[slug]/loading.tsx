import { Skeleton } from "@/components/ui/skeleton";

export default function CityDetailLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      {/* Header skeleton */}
      <div className="mb-10">
        <Skeleton className="mb-3 h-10 w-80" />
        <Skeleton className="mb-2 h-5 w-64" />
        <Skeleton className="h-5 w-96" />
      </div>

      {/* Info cards grid skeleton */}
      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-gray-100 p-5">
            <Skeleton className="mb-3 h-5 w-24" />
            <Skeleton className="mb-1 h-8 w-20" />
            <Skeleton className="h-4 w-32" />
          </div>
        ))}
      </div>

      {/* Coworking list skeleton */}
      <div className="mb-6">
        <Skeleton className="mb-4 h-7 w-48" />
      </div>
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex gap-4 rounded-lg border border-gray-100 p-4">
            <Skeleton className="h-24 w-24 shrink-0 rounded-md" />
            <div className="flex-1">
              <Skeleton className="mb-2 h-5 w-48" />
              <Skeleton className="mb-1 h-4 w-64" />
              <Skeleton className="mb-1 h-4 w-40" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
