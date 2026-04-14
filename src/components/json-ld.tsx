/** LocalBusiness JSON-LD — static + env (no DB) so build never depends on DB */
export function LocalBusinessJsonLd() {
  const phone =
    process.env.NEXT_PUBLIC_BUSINESS_PHONE ?? "+61 400 000 000";
  const base = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  const data = {
    "@context": "https://schema.org",
    "@type": "DrivingSchool",
    name: "AMK Driving School",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kilkenny",
      addressRegion: "SA",
      postalCode: "5009",
      addressCountry: "AU",
    },
    telephone: phone,
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? "hello@amkdriving.com.au",
    areaServed: "Adelaide",
    url: base,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
