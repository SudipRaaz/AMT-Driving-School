"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { saveSettingsAction, setRevenueMonthCents } from "@/app/admin/actions";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SettingsForm({
  settings,
}: {
  settings: Record<string, string>;
}) {
  const [form, setForm] = useState({
    business_phone: settings.business_phone ?? "",
    business_email: settings.business_email ?? "",
    business_address: settings.business_address ?? "",
    operating_hours: settings.operating_hours ?? "",
    social_facebook: settings.social_facebook ?? "",
    social_instagram: settings.social_instagram ?? "",
    whatsapp_number: settings.whatsapp_number ?? "",
    google_maps_api_key: settings.google_maps_api_key ?? "",
    review_count_display: settings.review_count_display ?? "120+",
    stripe_placeholder_note: settings.stripe_placeholder_note ?? "",
  });
  const revenueDollars = (
    Number(settings.revenue_month_cents ?? "0") / 100
  ).toFixed(2);
  const [rev, setRev] = useState(revenueDollars);

  async function saveBusiness() {
    try {
      await saveSettingsAction({
        ...form,
      });
      toast.success("Settings saved.");
    } catch {
      toast.error("Could not save.");
    }
  }

  async function saveRevenue() {
    const cents = Math.round(parseFloat(rev) * 100);
    if (Number.isNaN(cents)) {
      toast.error("Invalid amount.");
      return;
    }
    try {
      await setRevenueMonthCents(cents);
      toast.success("Revenue updated.");
    } catch {
      toast.error("Could not save revenue.");
    }
  }

  return (
    <div className="space-y-8 max-w-xl">
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-primary text-base">Business details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {(
            [
              ["business_phone", "Phone"],
              ["business_email", "Email"],
              ["business_address", "Address"],
              ["operating_hours", "Operating hours"],
              ["social_facebook", "Facebook URL"],
              ["social_instagram", "Instagram URL"],
              ["whatsapp_number", "WhatsApp (digits only, country code)"],
              ["google_maps_api_key", "Google Maps API key (embed)"],
              ["review_count_display", 'Public review count (e.g. "120+")'],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="grid gap-2">
              <Label>{label}</Label>
              <Input
                value={form[key]}
                onChange={(e) =>
                  setForm((f) => ({ ...f, [key]: e.target.value }))
                }
              />
            </div>
          ))}
          <div className="grid gap-2">
            <Label>Stripe (placeholder note)</Label>
            <Textarea
              rows={2}
              value={form.stripe_placeholder_note}
              onChange={(e) =>
                setForm((f) => ({ ...f, stripe_placeholder_note: e.target.value }))
              }
            />
          </div>
          <Button className="bg-primary text-primary-foreground" onClick={saveBusiness}>
            Save business settings
          </Button>
        </CardContent>
      </Card>

      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-primary text-base">Dashboard revenue (manual)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label>Revenue this month (AUD)</Label>
            <Input
              type="number"
              step="0.01"
              value={rev}
              onChange={(e) => setRev(e.target.value)}
            />
          </div>
          <Button variant="outline" className="border-primary/40" onClick={saveRevenue}>
            Update revenue figure
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
