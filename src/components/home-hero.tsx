"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1508] via-[#0a0a0a] to-[#0a0a0a]" />
      <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
            Kilkenny · Adelaide SA
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#ffd700] drop-shadow-sm">
            Learn to Drive with Confidence
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Calm, structured lessons with a focus on South Australian road rules
            and VORT readiness — from your first hour behind the wheel to test day.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              asChild
            >
              <Link href="/booking">Book a Lesson</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary/50" asChild>
              <Link href="/packages">View Packages</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
