import { Skeleton } from "@/components/ui/skeleton";

export default function SiteLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 space-y-6">
      <Skeleton className="h-10 w-2/3 max-w-md bg-muted" />
      <Skeleton className="h-4 w-full max-w-xl bg-muted" />
      <div className="grid gap-4 md:grid-cols-3 pt-8">
        <Skeleton className="h-40 rounded-lg bg-muted" />
        <Skeleton className="h-40 rounded-lg bg-muted" />
        <Skeleton className="h-40 rounded-lg bg-muted" />
      </div>
    </div>
  );
}
