import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Driving Tips & Guidelines",
  description: "Guides for learners and VORT preparation in South Australia.",
};

export const dynamic = "force-dynamic";

export default async function TipsIndexPage() {
  const tips = await prisma.tip.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[#ffd700] text-center mb-4">
        Driving Tips &amp; Guidelines
      </h1>
      <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-14">
        Build confidence with practical articles on lessons, tests, and road rules.
      </p>
      <div className="grid gap-8 md:grid-cols-2">
        {tips.map((t) => (
          <Card
            key={t.id}
            className="overflow-hidden border-border bg-card flex flex-col"
          >
            <div className="h-40 bg-gradient-to-br from-[#2a2410] to-[#0a0a0a] border-b border-border" />
            <CardContent className="p-6 flex flex-col flex-1">
              <p className="text-xs text-primary uppercase tracking-wider mb-2">
                {t.readTime}
              </p>
              <h2 className="text-xl font-semibold mb-3">{t.title}</h2>
              <p className="text-sm text-muted-foreground flex-1 mb-4">{t.excerpt}</p>
              <Button variant="outline" className="border-primary/40 w-fit" asChild>
                <Link href={`/tips/${t.slug}`}>Read article</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
