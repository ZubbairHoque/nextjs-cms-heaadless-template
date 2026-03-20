import { Phone, Mail } from "lucide-react";
import { siteConfig } from "@/site.config";

export function ContactCta() {
  return (
    <section className="py-16 md:py-20 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col gap-6 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Need a Plumber in Edmonton?
          </h2>
          <p className="opacity-80 max-w-xl mx-auto leading-relaxed">
            We&apos;re available 24 hours a day, 7 days a week — including bank holidays. Call us now or send an email for a free, no-obligation quote.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={`tel:${siteConfig.phone}`}
            className="flex items-center justify-center gap-2 bg-accent text-accent-foreground font-semibold px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors text-base"
            aria-label={`Call us on ${siteConfig.phone_display}`}
          >
            <Phone size={18} />
            {siteConfig.phone_display}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center justify-center gap-2 border border-primary-foreground/40 text-primary-foreground font-semibold px-6 py-3 rounded-lg hover:bg-primary-foreground/10 transition-colors text-base"
          >
            <Mail size={18} />
            {siteConfig.email}
          </a>
        </div>
      </div>
    </section>
  );
}
