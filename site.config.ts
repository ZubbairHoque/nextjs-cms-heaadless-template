type SiteConfig = {
  site_domain: string;
  site_name: string;
  site_description: string;
  phone: string;
  phone_display: string;
  email: string;
  address: string;
  maps_url: string;
};

export const siteConfig: SiteConfig = {
  site_name: "KO Edmonton Plumbing & Heating",
  site_description:
    "KO Edmonton Plumbing and Heating Ltd — trusted local plumbers available 24/7. Leak repair, boiler installation, drain cleaning and more.",
  site_domain: "https://plumberedmonton.co.uk",
  phone: "07888862245",
  phone_display: "07888 862245",
  email: "bookings@plumberedmonton.co.uk",
  address: "82 Galahad Rd, London N9 9WL",
  maps_url: "https://www.google.com/maps?cid=3154480415399477925",
};
