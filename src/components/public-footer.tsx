import Link from "next/link";
import { Logo } from "@/components/logo";
import { Share2, Camera } from "lucide-react";

type Props = {
  phone?: string;
  email?: string;
  hours?: string;
  facebook?: string;
  instagram?: string;
};

export function PublicFooter({
  phone = "+61 400 000 000",
  email = "hello@amkdriving.com.au",
  hours = "Mon–Sat: 7:00am – 7:00pm",
  facebook = "https://www.facebook.com/amkdrivingschool",
  instagram = "https://www.instagram.com/amkdrivingschool",
}: Props) {
  return (
    <footer className="border-t border-border bg-[#0a0a0a] mt-24">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Professional driving lessons in Kilkenny and across Adelaide&apos;s inner north-west.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-primary mb-3">Contact</h3>
          <p className="text-sm text-muted-foreground">{phone}</p>
          <p className="text-sm text-muted-foreground">{email}</p>
          <p className="text-sm text-muted-foreground mt-2">{hours}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-primary mb-3">Quick links</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/packages" className="hover:text-primary">
                Packages &amp; pricing
              </Link>
            </li>
            <li>
              <Link href="/booking" className="hover:text-primary">
                Book a lesson
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-primary">
                Location
              </Link>
            </li>
          </ul>
          <div className="flex gap-3 mt-4">
            <a
              href={facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border p-2 text-muted-foreground hover:text-primary hover:border-primary/50"
              aria-label="Facebook"
            >
              <Share2 className="h-5 w-5" />
            </a>
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border p-2 text-muted-foreground hover:text-primary hover:border-primary/50"
              aria-label="Instagram"
            >
              <Camera className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} AMK Driving School · Kilkenny, Adelaide SA 5009
      </div>
    </footer>
  );
}
