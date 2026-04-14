import Link from "next/link";
import { cn } from "@/lib/utils";
import { Circle, ShipWheel } from "lucide-react";

type Props = { className?: string; showText?: boolean };

export function Logo({ className, showText = true }: Props) {
  return (
    <Link href="/" className={cn("flex items-center gap-3 group", className)}>
      <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#111] ring-2 ring-primary/60 shadow-[0_0_20px_rgba(201,168,76,0.15)]">
        <Circle className="absolute h-9 w-9 text-primary/30" strokeWidth={1.5} />
        <ShipWheel className="relative h-5 w-5 text-[#ffd700]" aria-hidden />
      </span>
      {showText && (
        <span className="font-semibold tracking-tight text-[#ffd700] drop-shadow-sm">
          AMK Driving School
        </span>
      )}
    </Link>
  );
}
