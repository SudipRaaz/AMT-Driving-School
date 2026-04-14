import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { ReviewsForm } from "@/components/reviews-form";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Testimonials & Reviews",
  description: "What Adelaide learners say about AMK Driving School.",
};

export const dynamic = "force-dynamic";

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < n ? "fill-[#ffd700] text-[#ffd700]" : "text-muted-foreground/40"
          }`}
        />
      ))}
    </div>
  );
}

export default async function ReviewsPage() {
  const [reviews, settings] = await Promise.all([
    prisma.review.findMany({
      where: { isApproved: true, isVisible: true },
      orderBy: { createdAt: "desc" },
    }),
    getSettings(),
  ]);

  const avg =
    reviews.length > 0
      ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length
      : 5;
  const displayCount = settings.review_count_display ?? "120+";

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-[#ffd700]">
          Testimonials &amp; Reviews
        </h1>
        <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-primary/40 bg-card px-6 py-3">
          <Star className="h-8 w-8 fill-[#ffd700] text-[#ffd700]" />
          <div className="text-left">
            <p className="text-2xl font-bold text-foreground">
              {avg.toFixed(1)} / 5
            </p>
            <p className="text-sm text-muted-foreground">
              from {displayCount} students
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-20">
        {reviews.map((r) => (
          <Card key={r.id} className="border-border bg-card">
            <CardContent className="p-6">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-sm text-muted-foreground">{r.suburb}</p>
                </div>
                <Stars n={r.rating} />
              </div>
              <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                {r.comment}
              </p>
              <p className="mt-4 text-xs text-muted-foreground">
                {new Date(r.createdAt).toLocaleDateString("en-AU")}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="max-w-xl mx-auto border border-border rounded-xl p-8 bg-card/50">
        <h2 className="text-xl font-semibold text-primary mb-2">Leave a Review</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Submitted reviews are moderated before they appear publicly.
        </p>
        <ReviewsForm />
      </div>
    </div>
  );
}
