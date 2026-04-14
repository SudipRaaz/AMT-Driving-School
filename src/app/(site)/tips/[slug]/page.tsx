import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tip = await prisma.tip.findUnique({ where: { slug } });
  if (!tip) return { title: "Article" };
  return {
    title: tip.title,
    description: tip.excerpt,
  };
}

export const dynamic = "force-dynamic";

export default async function TipArticlePage({ params }: Props) {
  const { slug } = await params;
  const tip = await prisma.tip.findFirst({
    where: { slug, isPublished: true },
  });
  if (!tip) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <Button variant="ghost" className="mb-8 -ml-2 text-primary" asChild>
        <Link href="/tips">
          <ArrowLeft className="h-4 w-4 mr-2" />
          All tips
        </Link>
      </Button>
      <div className="h-56 rounded-xl bg-gradient-to-br from-[#2a2410] to-[#0a0a0a] border border-border mb-10" />
      <p className="text-sm text-primary mb-2">{tip.readTime}</p>
      <h1 className="text-3xl md:text-4xl font-bold text-[#ffd700] mb-6">
        {tip.title}
      </h1>
      <div
        className="prose prose-invert max-w-none tip-article"
        dangerouslySetInnerHTML={{ __html: tip.content }}
      />
    </article>
  );
}
