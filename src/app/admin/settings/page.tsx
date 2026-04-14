import { requireAdmin } from "@/lib/admin-guard";
import { getSettings } from "@/lib/settings";
import { SettingsForm } from "@/components/admin/settings-form";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  await requireAdmin();
  const settings = await getSettings();

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#ffd700] mb-8">Settings</h1>
      <SettingsForm settings={settings} />
    </div>
  );
}
