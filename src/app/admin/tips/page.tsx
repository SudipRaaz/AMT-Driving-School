import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { TipsManager } from "@/components/admin/tips-manager";

export const dynamic = "force-dynamic";

export default async function AdminTipsPage() {
  await requireAdmin();
  const tips = await prisma.tip.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#ffd700] mb-8">Tips / Blog</h1>
      <TipsManager tips={tips} />
    </div>
  );
}
