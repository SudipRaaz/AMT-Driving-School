import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { ReviewsAdminTable } from "@/components/admin/reviews-admin-table";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  await requireAdmin();
  const reviews = await prisma.review.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#ffd700] mb-8">Reviews</h1>
      <ReviewsAdminTable reviews={reviews} />
    </div>
  );
}
