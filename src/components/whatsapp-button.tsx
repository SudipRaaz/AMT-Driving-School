"use client";

import { MessageCircle } from "lucide-react";

type Props = { number: string };

export function WhatsAppButton({ number }: Props) {
  const n = number.replace(/\D/g, "");
  const href = `https://wa.me/${n}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform md:bottom-8"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
