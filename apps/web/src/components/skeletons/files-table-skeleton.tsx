import { Skeleton } from "@/components/ui/skeleton";

interface FilesTableSkeletonProps {
  rowCount?: number;
}

export function FilesTableSkeleton({ rowCount = 10 }: FilesTableSkeletonProps) {
  return (
    <div class名称="rounded-md border">
      <div class名称="w-full">
        {/* Table Header */}
        <div class名称="border-b bg-muted/50">
          <div class名称="grid grid-cols-[auto_1fr_120px_120px_80px] gap-4 p-4">
            <Skeleton class名称="h-4 w-4" /> {/* Checkbox */}
            <Skeleton class名称="h-4 w-24" /> {/* 名称 */}
            <Skeleton class名称="h-4 w-16" /> {/* Size */}
            <Skeleton class名称="h-4 w-20" /> {/* Modified */}
            <Skeleton class名称="h-4 w-12" /> {/* 操作 */}
          </div>
        </div>

        {/* Table Rows */}
        <div class名称="divide-y">
          {Array.from({ length: rowCount }).map((_, index) => (
            <div key={index} class名称="grid grid-cols-[auto_1fr_120px_120px_80px] gap-4 p-4 hover:bg-muted/50">
              {/* Checkbox */}
              <div class名称="flex items-center gap-2 min-w-0">
                <Skeleton class名称="h-4 w-4" />
              </div>

              {/* 名称 column with icon */}
              <div class名称="flex items-center gap-2 min-w-0">
                <Skeleton class名称="h-6 w-6 rounded flex-shrink-0" />
                <Skeleton class名称="h-4 w-full max-w-[200px]" />
              </div>

              {/* Size */}
              <div class名称="flex items-center">
                <Skeleton class名称="h-4 w-16" />
              </div>

              {/* Modified date */}
              <div class名称="flex items-center">
                <Skeleton class名称="h-4 w-24" />
              </div>

              {/* 操作 */}
              <div class名称="flex items-center justify-end gap-2">
                <Skeleton class名称="h-6 w-6 rounded" />
                <Skeleton class名称="h-6 w-6 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
