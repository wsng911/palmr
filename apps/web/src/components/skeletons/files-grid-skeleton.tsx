import { Skeleton } from "@/components/ui/skeleton";

interface FilesGridSkeletonProps {
  itemCount?: number;
}

export function FilesGridSkeleton({ itemCount = 12 }: FilesGridSkeletonProps) {
  return (
    <>
      {/* Select All Checkbox Skeleton */}
      <div class名称="flex items-center gap-2 px-2 mb-4">
        <Skeleton class名称="h-4 w-4 rounded" />
        <Skeleton class名称="h-4 w-24" />
      </div>

      <div class名称="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {Array.from({ length: itemCount }).map((_, index) => (
          <div key={index} class名称="border rounded-lg p-3 space-y-3">
            {/* Icon/Preview skeleton */}
            <div class名称="flex flex-col items-center space-y-3">
              <Skeleton class名称="w-16 h-16 rounded-lg" />

              {/* File name skeleton */}
              <div class名称="w-full space-y-1">
                <Skeleton class名称="h-4 w-full" />

                {/* 描述 skeleton (optional, 50% chance) */}
                {index % 2 === 0 && <Skeleton class名称="h-3 w-3/4" />}

                {/* Size and date skeleton */}
                <div class名称="space-y-1">
                  <Skeleton class名称="h-3 w-16" />
                  <Skeleton class名称="h-3 w-24" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
