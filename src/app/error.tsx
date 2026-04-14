"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-6">
      <p className="text-primary text-sm uppercase tracking-wider mb-2">Error</p>
      <h1 className="text-2xl font-bold text-[#ffd700] mb-4">Something went wrong</h1>
      <p className="text-muted-foreground text-center max-w-md mb-8">
        Please try again. If the problem continues, contact support.
      </p>
      <div className="flex gap-3">
        <Button variant="outline" className="border-primary/40" onClick={() => reset()}>
          Try again
        </Button>
        <Button asChild className="bg-primary text-primary-foreground">
          <Link href="/">Home</Link>
        </Button>
      </div>
    </div>
  );
}
