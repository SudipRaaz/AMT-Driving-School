import { PublicNav } from "@/components/public-nav";
import { PublicFooter } from "@/components/public-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { CookieConsent } from "@/components/cookie-consent";
import { RecaptchaScript } from "@/components/recaptcha-script";
import { getSettings } from "@/lib/settings";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const s = await getSettings();
  const phone = s.business_phone ?? "+61 400 000 000";
  const email = s.business_email ?? "hello@amkdriving.com.au";
  const hours = s.operating_hours ?? "Mon–Sat: 7:00am – 7:00pm";
  const wa = s.whatsapp_number ?? "61400000000";

  return (
    <>
      <RecaptchaScript />
      <PublicNav />
      <main className="min-h-screen pb-28 md:pb-8">{children}</main>
      <PublicFooter
        phone={phone}
        email={email}
        hours={hours}
        facebook={s.social_facebook}
        instagram={s.social_instagram}
      />
      <MobileActionBar phone={phone} />
      <WhatsAppButton number={wa} />
      <CookieConsent />
    </>
  );
}
