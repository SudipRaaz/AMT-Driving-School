import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6">
      <p className="text-primary text-sm uppercase tracking-wider mb-2">404</p>
      <h1 className="text-3xl font-bold text-[#ffd700] mb-4">Page not found</h1>
      <p className="text-muted-foreground text-center max-w-md mb-8">
        The page you are looking for does not exist or has been moved.
      </p>
      <Button asChild className="bg-primary text-primary-foreground">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
