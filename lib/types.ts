export interface CTA {
  label: string;
  href: string;
}

export interface Business {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  area: string;
  hours: string;
  founded: string;
  logo: string;
  og_image: string;
  social: {
    facebook: string;
    twitter: string;
  };
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  body: string;
  cta_primary: CTA;
  cta_secondary: CTA;
  image: string;
}

export interface Service {
  slug: string;
  title: string;
  icon: string;
  short_description: string;
  full_description: string;
  href: string;
}

export interface AboutHighlight {
  label: string;
  description: string;
}

export interface About {
  headline: string;
  body: string;
  highlights: AboutHighlight[];
}

export interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Navigation {
  main: NavItem[];
  services_dropdown: NavItem[];
}

export interface SiteData {
  business: Business;
  hero: HeroContent;
  services: Service[];
  about: About;
  reviews: Review[];
  faq: FaqItem[];
  navigation: Navigation;
}
