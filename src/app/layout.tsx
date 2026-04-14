import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Providers } from "@/components/providers";
import { LocalBusinessJsonLd } from "@/components/json-ld";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXTAUTH_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "AMK Driving School | Kilkenny, Adelaide SA",
    template: "%s | AMK Driving School",
  },
  description:
    "Professional driving lessons and VORT preparation in Kilkenny and Adelaide, South Australia.",
  openGraph: {
    title: "AMK Driving School",
    description: "Learn to drive with confidence in Adelaide.",
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className="dark">
      <body className={cn(inter.variable, "min-h-screen font-sans")}>
        <LocalBusinessJsonLd />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
