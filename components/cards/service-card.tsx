import Link from "next/link";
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
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Wrench;

  return (
    <div
      className={cn(
        "border rounded-xl p-6 bg-card hover:shadow-md transition-shadow flex flex-col gap-3 group",
        className
      )}
    >
      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
        <Icon className="text-accent" size={20} aria-hidden="true" />
      </div>
      <h3 className="font-semibold text-lg leading-snug">{service.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed flex-1">
        {service.short_description}
      </p>
      <Link
        href={service.href}
        className="text-primary font-medium text-sm mt-auto inline-flex items-center gap-1 hover:gap-2 transition-all"
        aria-label={`Learn more about ${service.title}`}
      >
        Learn more →
      </Link>
    </div>
  );
}
