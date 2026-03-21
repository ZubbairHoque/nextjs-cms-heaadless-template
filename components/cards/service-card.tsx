import Link from "next/link";
import Image from "next/image";
import {
  Droplets,
  Filter,
  AlertCircle,
  Flame,
  Wrench,
  Droplet,
  Zap,
  Thermometer,
  Bath,
  UtensilsCrossed,
  ShowerHead,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Service } from "@/lib/types";

const iconMap: Record<string, React.ElementType> = {
  droplets: Droplets,
  filter: Filter,
  "alert-circle": AlertCircle,
  flame: Flame,
  wrench: Wrench,
  droplet: Droplet,
  zap: Zap,
  thermometer: Thermometer,
  bath: Bath,
  utensils: UtensilsCrossed,
  "shower-head": ShowerHead,
  pipe: Wrench,
};

interface ServiceCardProps {
  service: Service;
  className?: string;
  showImage?: boolean;
}

export function ServiceCard({ service, className, showImage = true }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Wrench;
  const imagePath = `/images/services/${service.slug}.png`;

  return (
    <div
      className={cn(
        "border rounded-xl bg-card hover:shadow-lg transition-all duration-200 flex flex-col group overflow-hidden",
        className
      )}
    >
      {showImage && (
        <div className="relative h-44 w-full overflow-hidden bg-muted shrink-0">
          <Image
            src={imagePath}
            alt={`${service.title} service`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute bottom-3 left-3">
            <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center shadow-lg">
              <Icon className="text-accent-foreground" size={18} aria-hidden="true" />
            </div>
          </div>
        </div>
      )}

      <div className="p-5 flex flex-col gap-2.5 flex-1">
        {!showImage && (
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
            <Icon className="text-accent" size={20} aria-hidden="true" />
          </div>
        )}
        <h3 className="font-semibold text-lg leading-snug">{service.title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed flex-1">
          {service.short_description}
        </p>
        <Link
          href={service.href}
          className="text-primary font-medium text-sm mt-auto inline-flex items-center gap-1 hover:gap-2 transition-all pt-1"
          aria-label={`Learn more about ${service.title}`}
        >
          Learn more →
        </Link>
      </div>
    </div>
  );
}
