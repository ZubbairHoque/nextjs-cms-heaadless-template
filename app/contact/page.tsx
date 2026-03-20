import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/site.config";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Contact Us | KO Edmonton Plumbing & Heating",
  description:
    "Get in touch with KO Edmonton Plumbing and Heating Ltd. Call us 24/7 or send a message for a free, no-obligation quote.",
};

export default function ContactPage() {
  return (
    <main>
      <div className="bg-primary text-primary-foreground py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Contact Us</h1>
          <p className="opacity-80 max-w-xl">
            Get a free, no-obligation quote or call us any time — we&apos;re available 24/7.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">Get in Touch</h2>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4 p-4 border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-0.5">Phone</p>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="text-primary font-medium hover:underline underline-offset-4"
                      aria-label={`Call us on ${siteConfig.phone_display}`}
                    >
                      {siteConfig.phone_display}
                    </a>
                    <p className="text-xs text-muted-foreground mt-0.5">Available 24 hours, 7 days a week</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-0.5">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-primary font-medium hover:underline underline-offset-4"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-0.5">Address</p>
                    <a
                      href={siteConfig.maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-medium hover:underline underline-offset-4"
                      aria-label="View on Google Maps"
                    >
                      {siteConfig.address}
                    </a>
                    <p className="text-xs text-muted-foreground mt-0.5">Edmonton, London Borough of Enfield</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border rounded-xl">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <Clock size={20} className="text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-0.5">Opening Hours</p>
                    <p className="text-primary font-medium">Open 24 hours, 7 days a week</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Including bank holidays</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2478.3!2d-0.0535!3d51.6195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x2bd2e5bc84d99265!2sKO+Edmonton+Plumbing+and+Heating+Ltd!5e0!3m2!1sen!2suk!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KO Edmonton Plumbing location on Google Maps"
              />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
            <form
              className="flex flex-col gap-4"
              onSubmit={undefined}
              aria-label="Contact form"
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium">
                  Your Name <span className="text-destructive" aria-hidden="true">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Smith"
                  className="border rounded-lg px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-required="true"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-sm font-medium">
                  Phone Number <span className="text-destructive" aria-hidden="true">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="07700 900000"
                  className="border rounded-lg px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-required="true"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium">
                  Message <span className="text-destructive" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Describe your plumbing issue or what you need..."
                  className="border rounded-lg px-3 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-y"
                  aria-required="true"
                />
              </div>

              <p className="text-xs text-muted-foreground">
                For urgent issues, please call us directly on{" "}
                <a href="tel:07888862245" className="font-medium text-primary hover:underline">
                  07888 862245
                </a>{" "}
                — we&apos;re available 24/7.
              </p>

              <button
                type="submit"
                className="bg-accent text-accent-foreground font-semibold px-5 py-2.5 rounded-lg hover:bg-accent/90 transition-colors text-sm w-full"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
