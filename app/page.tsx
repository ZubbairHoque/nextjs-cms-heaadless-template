import type { Metadata } from "next";
import { getHero, getAllServices, getAbout, getReviews, getFaq } from "@/lib/api";
import { Hero } from "@/components/sections/hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { AboutSection } from "@/components/sections/about";
import { ReviewsSection } from "@/components/sections/reviews";
import { FaqSection } from "@/components/sections/faq";
import { ContactCta } from "@/components/sections/contact-cta";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Emergency Plumber Edmonton, London | KO Edmonton Plumbing & Heating",
  description:
    "KO Edmonton Plumbing and Heating Ltd — trusted local plumbers available 24/7. Leak repair, boiler installation, drain cleaning and more.",
  openGraph: {
    images: [
      {
        url: "https://assets.cdn.filesafe.space/DbcoegXHS3OWEMS2tXZe/media/67d1f9d79138271b48e93d1d.jpeg",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default async function HomePage() {
  const [hero, services, about, reviews, faq] = await Promise.all([
    getHero(),
    getAllServices(),
    getAbout(),
    getReviews(),
    getFaq(),
  ]);

  return (
    <main>
      <Hero hero={hero} />
      <ServicesGrid services={services} limit={6} showViewAll />
      <AboutSection about={about} />
      <ReviewsSection reviews={reviews} />
      <FaqSection items={faq} />
      <ContactCta />
    </main>
  );
}
