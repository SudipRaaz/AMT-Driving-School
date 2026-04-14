import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { BookingForms } from "@/components/booking-forms";

export const metadata: Metadata = {
  title: "Book a Lesson",
  description: "Book driving lessons or send an enquiry to AMK Driving School.",
};

export const dynamic = "force-dynamic";

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const sp = await searchParams;
  const packages = await prisma.package.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
    select: { id: true, title: true },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-[#ffd700]">
          Booking &amp; Enquiry
        </h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Choose a date and package, or send us a message — we&apos;ll respond as
          soon as we can.
        </p>
      </div>
      <BookingForms
        packages={packages}
        defaultPackageId={sp.package}
      />
    </div>
  );
}
