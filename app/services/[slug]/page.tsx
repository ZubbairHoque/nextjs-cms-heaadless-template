import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { getServiceBySlug, getAllServices } from "@/lib/api";
import { ServiceCard } from "@/components/cards/service-card";

export const revalidate = 3600;

export async function generateStaticParams() {
  const services = await getAllServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} | KO Edmonton Plumbing & Heating`,
    description: service.short_description,
    openGraph: {
      images: [{ url: `/images/services/${slug}.png` }],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices] = await Promise.all([
    getServiceBySlug(slug),
    getAllServices(),
  ]);

  if (!service) {
    notFound();
  }

  const related = allServices.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <main>
      <div className="relative bg-primary text-primary-foreground overflow-hidden min-h-[320px] flex items-end">
        <div className="absolute inset-0">
          <Image
            src={`/images/services/${slug}.png`}
            alt={`${service.title} service`}
            fill
            className="object-cover"
            priority
            quality={85}
          />
          <div className="absolute inset-0 bg-primary/75" />
        </div>
        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 pb-10 pt-24">
          <nav className="text-sm opacity-70 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:opacity-100 transition-opacity">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href="/services" className="hover:opacity-100 transition-opacity">Services</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span>{service.title}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{service.title}</h1>
          <p className="opacity-85 max-w-xl text-base leading-relaxed">{service.short_description}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">About This Service</h2>
              <p className="text-muted-foreground leading-relaxed">{service.full_description}</p>
            </div>

            <div className="bg-primary text-primary-foreground rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-lg">Need this service?</p>
                <p className="text-sm opacity-80">Available 24/7 — call now for a free quote.</p>
              </div>
              <a
                href="tel:07888862245"
                className="flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-5 py-2.5 rounded-lg hover:bg-accent/90 transition-colors text-sm shrink-0"
                aria-label="Call KO Edmonton on 07888 862245"
              >
                <Phone size={16} />
                07888 862245
              </a>
            </div>
          </div>

          <aside>
            <h3 className="text-lg font-semibold text-primary mb-4">Related Services</h3>
            <div className="flex flex-col gap-4">
              {related.map((s) => (
                <ServiceCard key={s.slug} service={s} showImage={false} />
              ))}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
