import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 py-16">
      <div className="flex flex-col items-center gap-4 max-w-md">
        <div className="text-7xl font-bold text-primary">404</div>
        <h1 className="text-2xl font-bold">Page Not Found</h1>
        <p className="text-muted-foreground leading-relaxed">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. If you need urgent plumbing help, call us now — we&apos;re available 24/7.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <Button asChild>
            <Link href="/">Return Home</Link>
          </Button>
          <Button asChild variant="outline" className="gap-2">
            <a href="tel:07888862245" aria-label="Call 07888 862245">
              <Phone size={16} />
              07888 862245
            </a>
          </Button>
        </div>
      </div>
    </main>
  );
}
