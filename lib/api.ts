import siteData from "@/data/site.json";
import type {
  Business,
  HeroContent,
  Service,
  About,
  Review,
  FaqItem,
  Navigation,
} from "@/lib/types";

export async function getBusiness(): Promise<Business> {
  return siteData.business as Business;
}

export async function getHero(): Promise<HeroContent> {
  return siteData.hero as HeroContent;
}

export async function getAllServices(): Promise<Service[]> {
  return siteData.services as Service[];
}

export async function getServiceBySlug(
  slug: string
): Promise<Service | undefined> {
  return (siteData.services as Service[]).find((s) => s.slug === slug);
}

export async function getAbout(): Promise<About> {
  return siteData.about as About;
}

export async function getReviews(): Promise<Review[]> {
  return siteData.reviews as Review[];
}

export async function getFaq(): Promise<FaqItem[]> {
  return siteData.faq as FaqItem[];
}

export async function getNavigation(): Promise<Navigation> {
  return siteData.navigation as Navigation;
}
