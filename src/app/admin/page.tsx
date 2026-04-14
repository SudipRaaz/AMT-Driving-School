import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { Card, CardContent } from "@/components/ui/card";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireAdmin();
  const [
    bookings,
    enquiries,
    reviews,
    settings,
  ] = await Promise.all([
    prisma.booking.count(),
    prisma.enquiry.count({ where: { isRead: false } }),
    prisma.review.count({ where: { isApproved: false } }),
    getSettings(),
  ]);
  const revenueCents = Number(settings.revenue_month_cents ?? "0");
  const revenue = (revenueCents / 100).toLocaleString("en-AU", {
    style: "currency",
    currency: "AUD",
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#ffd700] mb-8">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-xs uppercase text-muted-foreground">Total bookings</p>
            <p className="text-3xl font-bold mt-2">{bookings}</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-xs uppercase text-muted-foreground">Unread enquiries</p>
            <p className="text-3xl font-bold mt-2">{enquiries}</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-xs uppercase text-muted-foreground">Reviews to approve</p>
            <p className="text-3xl font-bold mt-2">{reviews}</p>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <p className="text-xs uppercase text-muted-foreground">Revenue (month)</p>
            <p className="text-3xl font-bold mt-2 text-primary">{revenue}</p>
            <p className="text-xs text-muted-foreground mt-2">
              Manual entry — edit in Settings
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
