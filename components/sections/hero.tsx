import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { HeroContent } from "@/lib/types";

interface HeroProps {
  hero: HeroContent;
}

export function Hero({ hero }: HeroProps) {
  return (
    <section className="relative bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <Image
          src={hero.image}
          alt="Plumbing services"
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
        <div className="max-w-2xl flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground border border-accent/30 rounded-full px-3 py-1 text-sm font-medium w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Available 24/7 — Emergency Response
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            {hero.subheadline}
          </h1>

          <p className="text-base md:text-lg opacity-85 leading-relaxed max-w-xl">
            {hero.body}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold gap-2 text-base"
            >
              <a href={hero.cta_primary.href} aria-label="Call us now">
                <Phone size={18} />
                {hero.cta_primary.label}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-base"
            >
              <Link href={hero.cta_secondary.href}>
                {hero.cta_secondary.label}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
