import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
export const metadata: Metadata = {
  title: "Packages & Pricing",
  description: "Driving lesson packages and VORT preparation in Adelaide.",
};

export const dynamic = "force-dynamic";

export default async function PackagesPage() {
  const packages = await prisma.package.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h1 className="text-3xl md:text-4xl font-bold text-[#ffd700]">
          Packages &amp; Pricing
        </h1>
        <p className="mt-4 text-muted-foreground">
          Transparent pricing for lessons, bundles, and VORT-focused sessions in
          Kilkenny and across Adelaide.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={
              pkg.badge === "Most Popular"
                ? "ring-2 ring-primary rounded-xl shadow-[0_0_30px_rgba(201,168,76,0.12)]"
                : ""
            }
          >
            <Card className="h-full flex flex-col border-border bg-card">
              <CardHeader className="space-y-2 relative pb-2">
                {pkg.badge && (
                  <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
                    {pkg.badge}
                  </Badge>
                )}
                <h2 className="text-xl font-semibold text-foreground pr-24">
                  {pkg.title}
                </h2>
                <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                <p className="text-3xl font-bold text-primary">{pkg.price}</p>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">{pkg.description}</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-primary text-primary-foreground" asChild>
                  <Link href={`/booking?package=${pkg.id}`}>Book This Package</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
