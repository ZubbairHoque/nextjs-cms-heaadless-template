import type { About } from "@/lib/types";

interface AboutProps {
  about: About;
}

export function AboutSection({ about }: AboutProps) {
  return (
    <section className="py-16 md:py-20" id="about">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            {about.highlights.map((h) => (
              <div
                key={h.label}
                className="border rounded-xl p-6 flex flex-col gap-1 bg-card hover:border-accent/40 transition-colors"
              >
                <span className="text-3xl font-bold text-primary">{h.label}</span>
                <span className="text-sm text-muted-foreground">{h.description}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <span className="text-sm font-semibold text-accent uppercase tracking-wider">About Us</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary mt-1">
                {about.headline}
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">{about.body}</p>
            <a
              href="tel:07888862245"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-5 py-2.5 rounded-lg hover:bg-accent/90 transition-colors w-fit text-sm"
              aria-label="Call us on 07888 862245"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
