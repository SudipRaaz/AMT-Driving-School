import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { BookingsTable } from "@/components/admin/bookings-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  await requireAdmin();
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: { package: true },
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
        <h1 className="text-2xl font-bold text-[#ffd700]">Bookings</h1>
        <Button variant="outline" className="border-primary/40" asChild>
          <Link href="/api/admin/bookings/export">Export CSV</Link>
        </Button>
      </div>
      <BookingsTable bookings={bookings} />
    </div>
  );
}
