import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { EnquiriesList } from "@/components/admin/enquiries-list";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  await requireAdmin();
  const enquiries = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#ffd700] mb-8">Enquiries</h1>
      <EnquiriesList enquiries={enquiries} />
    </div>
  );
}
