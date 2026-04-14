import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { PackagesManager } from "@/components/admin/packages-manager";

export const dynamic = "force-dynamic";

export default async function AdminPackagesPage() {
  await requireAdmin();
  const packages = await prisma.package.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#ffd700] mb-8">Packages</h1>
      <PackagesManager packages={packages} />
    </div>
  );
}
