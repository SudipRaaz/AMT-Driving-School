import type { Metadata } from "next";
import { getSettings } from "@/lib/settings";
import { ContactForm } from "@/components/contact-form";
import { Share2, Camera, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Location",
  description: "Visit AMK Driving School in Kilkenny, Adelaide SA 5009.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const s = await getSettings();
  const phone = s.business_phone ?? "+61 400 000 000";
  const email = s.business_email ?? "hello@amkdriving.com.au";
  const hours = s.operating_hours ?? "Mon–Sat: 7:00am – 7:00pm";
  const mapsKey = s.google_maps_api_key ?? process.env.GOOGLE_MAPS_API_KEY ?? "";
  const embedSrc = mapsKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapsKey)}&q=Kilkenny+SA+5009+Australia&zoom=14`
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[#ffd700] text-center mb-12">
        Contact &amp; Location
      </h1>

      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex gap-3 text-muted-foreground">
            <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase text-primary font-medium">Phone</p>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-foreground">
                {phone}
              </a>
            </div>
          </div>
          <div className="flex gap-3 text-muted-foreground">
            <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase text-primary font-medium">Email</p>
              <a href={`mailto:${email}`} className="hover:text-foreground">
                {email}
              </a>
            </div>
          </div>
          <div className="flex gap-3 text-muted-foreground">
            <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase text-primary font-medium">Hours</p>
              <p>{hours}</p>
            </div>
          </div>
          <div className="flex gap-4 pt-4">
            <a
              href={s.social_facebook ?? "https://www.facebook.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border p-3 hover:border-primary/50"
              aria-label="Facebook"
            >
              <Share2 className="h-5 w-5" />
            </a>
            <a
              href={s.social_instagram ?? "https://www.instagram.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border p-3 hover:border-primary/50"
              aria-label="Instagram"
            >
              <Camera className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden border border-border bg-card min-h-[280px]">
          {embedSrc ? (
            <iframe
              title="AMK Driving School location"
              src={embedSrc}
              className="w-full h-[320px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="h-[320px] flex items-center justify-center text-muted-foreground text-sm p-6 text-center">
              Add <code className="text-primary">GOOGLE_MAPS_API_KEY</code> or set it in
              Admin → Settings to enable the map embed.
            </div>
          )}
        </div>
      </div>

      <div className="max-w-md mx-auto border border-border rounded-xl p-8 bg-card/50">
        <h2 className="text-lg font-semibold text-primary mb-4">Quick contact</h2>
        <ContactForm />
      </div>
    </div>
  );
}
