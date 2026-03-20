import Link from "next/link";
import { ServiceCard } from "@/components/cards/service-card";
import type { Service } from "@/lib/types";

interface ServicesGridProps {
  services: Service[];
  limit?: number;
  showViewAll?: boolean;
}

export function ServicesGrid({ services, limit, showViewAll = false }: ServicesGridProps) {
  const displayed = limit ? services.slice(0, limit) : services;

  return (
    <section className="py-16 md:py-20 bg-muted/30" id="services">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary mb-3">
            Our Plumbing Services
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From emergency call-outs to full installations — we handle all aspects of residential and commercial plumbing.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayed.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        {showViewAll && (
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-primary font-semibold hover:underline underline-offset-4"
            >
              View all services →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
