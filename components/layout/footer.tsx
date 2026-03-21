import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Twitter } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { siteConfig } from "@/site.config";
import { mainMenu } from "@/menu.config";

export function Footer() {
  return (
    <footer className="bg-background border-t mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div className="flex flex-col gap-4">
            <div>
              <p className="font-bold text-lg leading-tight text-primary">KO Edmonton</p>
              <p className="text-sm text-muted-foreground">Plumbing &amp; Heating Ltd</p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Trusted local plumbers serving Edmonton, London. Available 24 hours a day, 7 days a week.
            </p>
            <div className="flex gap-3 mt-1">
              <a
                href="https://www.facebook.com/profile.php?id=61564830341051"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Facebook page"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://x.com/koedmontonplumb"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Twitter/X profile"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Quick Links</h3>
            {Object.entries(mainMenu).map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="text-sm text-foreground hover:text-primary transition-colors hover:underline underline-offset-4"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Contact Us</h3>
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
              aria-label={`Call ${siteConfig.phone_display}`}
            >
              <Phone size={15} className="text-accent shrink-0" />
              {siteConfig.phone_display}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
            >
              <Mail size={15} className="text-accent shrink-0" />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 text-sm text-foreground hover:text-primary transition-colors"
              aria-label="View our address on Google Maps"
            >
              <MapPin size={15} className="text-accent mt-0.5 shrink-0" />
              {siteConfig.address}
            </a>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock size={15} className="text-accent shrink-0" />
              Open 24 hours, 7 days a week
            </div>
          </div>
        </div>
      </div>

      <div className="border-t">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} KO Edmonton Plumbing and Heating Ltd. All rights reserved.
            </p>
            <Link
              href="/terms"
              className="text-xs text-muted-foreground hover:text-primary transition-colors hover:underline underline-offset-4 whitespace-nowrap"
            >
              Terms &amp; Conditions
            </Link>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
