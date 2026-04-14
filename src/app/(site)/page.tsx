import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Gauge } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { HomeHero } from "@/components/home-hero";
import { WhyCards } from "@/components/why-cards";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Learn to drive with confidence. AMK Driving School in Kilkenny, Adelaide.",
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const tips = await prisma.tip.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  return (
    <>
      <HomeHero />

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
          Why <span className="text-primary">AMK</span>?
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
          We combine patience, clear teaching, and local route knowledge across
          Adelaide&apos;s north-west suburbs.
        </p>
        <WhyCards />
      </section>

      <section className="border-t border-border bg-[#0d0d0d] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#ffd700]">
                Driving tips
              </h2>
              <p className="text-muted-foreground mt-2">
                Practical guides for learners and returning drivers.
              </p>
            </div>
            <Button variant="outline" className="border-primary/40 shrink-0" asChild>
              <Link href="/tips">All articles</Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {tips.map((t) => (
              <Card
                key={t.id}
                className="h-full border-border bg-card/80 backdrop-blur"
              >
                <CardContent className="p-6 flex flex-col h-full">
                  <p className="text-xs uppercase tracking-wider text-primary mb-2">
                    {t.readTime}
                  </p>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {t.title}
                  </h3>
                  <p className="text-sm text-muted-foreground flex-1 mb-4">
                    {t.excerpt}
                  </p>
                  <Button variant="outline" className="border-primary/40" asChild>
                    <Link href={`/tips/${t.slug}`}>Read more</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <Gauge className="h-6 w-6 mx-auto text-primary mb-4" />
        <p className="text-muted-foreground max-w-lg mx-auto">
          Ready to start? Book online or call us — we&apos;ll match you with a
          lesson time that works.
        </p>
        <Button className="mt-6 bg-primary text-primary-foreground" asChild>
          <Link href="/booking">Get started</Link>
        </Button>
      </section>
    </>
  );
}
