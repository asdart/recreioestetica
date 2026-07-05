import { Skeleton } from "@/components/ui/skeleton";

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 lg:gap-5">
      <Skeleton className="aspect-[434/532] w-full rounded-[24px]" />
      <div className="flex flex-col gap-3 lg:gap-5">
        <Skeleton className="hidden h-3 w-16 lg:block" />
        <div className="flex flex-col gap-2 lg:gap-1">
          <Skeleton className="h-6 w-3/4 lg:h-8" />
          <Skeleton className="h-6 w-24" />
        </div>
        <Skeleton className="h-6 w-36" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 9 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-[79px] sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
