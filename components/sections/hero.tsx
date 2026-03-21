import Image from "next/image";
import Link from "next/link";
import { Phone, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { HeroContent } from "@/lib/types";

interface HeroProps {
  hero: HeroContent;
}

const trustPoints = [
  "Gas Safe Registered Engineers",
  "24/7 Emergency Response",
  "Free No-Obligation Quotes",
];

export function Hero({ hero }: HeroProps) {
  return (
    <section className="relative bg-primary text-primary-foreground overflow-hidden min-h-[580px] flex items-center">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt="Professional plumber working in a modern London home"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-primary/80" />
      </div>

      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
        <div className="max-w-2xl flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 rounded-full px-4 py-1.5 text-sm font-medium w-fit backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            Available 24/7 — Emergency Response
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
            {hero.subheadline}
          </h1>

          <p className="text-base md:text-lg opacity-85 leading-relaxed max-w-xl">
            {hero.body}
          </p>

          <ul className="flex flex-col gap-2">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2 text-sm opacity-90">
                <CheckCircle size={16} className="text-accent shrink-0" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold gap-2 text-base shadow-lg shadow-accent/20"
            >
              <a href={hero.cta_primary.href} aria-label="Call us now on 07888 862245">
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
