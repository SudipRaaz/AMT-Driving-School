"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = { phone: string };

export function MobileActionBar({ phone }: Props) {
  const tel = phone.replace(/\s/g, "");
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex gap-2 border-t border-border bg-[#0a0a0a]/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden backdrop-blur">
      <Button
        variant="outline"
        className="flex-1 border-primary/40 text-primary"
        asChild
      >
        <a href={`tel:${tel}`}>
          <Phone className="h-4 w-4 mr-2" />
          Call Now
        </a>
      </Button>
      <Button className="flex-1 bg-primary text-primary-foreground" asChild>
        <Link href="/booking">Book Now</Link>
      </Button>
    </div>
  );
}
