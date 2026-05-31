import { cn } from '@/utils/helpers';

interface SkeletonProps {
  className?: string;
  count?: number;
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn("skeleton", className)} />;
}

export function SkeletonCard() {
  return (
    <div className="glass-card p-4 space-y-3">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-7 w-16" />
      <Skeleton className="h-2 w-12" />
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex justify-between">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-20" />
      </div>
      <Skeleton className="h-[200px] w-full" />
    </div>
  );
}

export function SkeletonTable() {
  return (
    <div className="glass-card p-4 space-y-3">
      <Skeleton className="h-4 w-40" />
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-10 w-full" />
      ))}
    </div>
  );
}
