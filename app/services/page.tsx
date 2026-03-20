import type { Metadata } from "next";
import { getAllServices } from "@/lib/api";
import { ServiceCard } from "@/components/cards/service-card";
import { ContactCta } from "@/components/sections/contact-cta";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Plumbing Services | KO Edmonton Plumbing & Heating",
  description:
    "Explore all plumbing and heating services offered by KO Edmonton Plumbing and Heating Ltd — from emergency repairs to full installations.",
};

export default async function ServicesPage() {
  const services = await getAllServices();

  return (
    <main>
      <div className="bg-primary text-primary-foreground py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Our Services</h1>
          <p className="opacity-80 max-w-xl">
            Professional plumbing and heating services for homes and businesses across Edmonton, London.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>

      <ContactCta />
    </main>
  );
}
