"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Phone, Wrench, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { mainMenu, servicesMenu } from "@/menu.config";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";

export function Nav() {
  const [open, setOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-background border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link href="/" className="flex flex-col leading-tight hover:opacity-80 transition-opacity">
            <span className="font-bold text-primary text-base tracking-tight">KO Edmonton</span>
            <span className="text-xs text-muted-foreground">Plumbing &amp; Heating</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {Object.entries(mainMenu).map(([label, href]) =>
              label === "Services" ? (
                <div key={label} className="relative group">
                  <button
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted transition-colors"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    Services <ChevronDown size={14} />
                  </button>
                  {servicesOpen && (
                    <div
                      className="absolute left-0 top-full w-56 bg-background border rounded-xl shadow-lg p-1 z-50"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      {Object.entries(servicesMenu).map(([name, url]) => (
                        <Link
                          key={url}
                          href={url}
                          className="block px-3 py-2 text-sm rounded-lg hover:bg-muted transition-colors"
                        >
                          {name}
                        </Link>
                      ))}
                      <Separator className="my-1" />
                      <Link
                        href="/services"
                        className="block px-3 py-2 text-sm font-medium text-primary rounded-lg hover:bg-muted transition-colors"
                      >
                        View all services →
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <Button key={label} asChild variant="ghost" size="sm">
                  <Link href={href}>{label}</Link>
                </Button>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="hidden sm:flex bg-accent hover:bg-accent/90 text-accent-foreground font-semibold gap-1.5">
              <a href={`tel:${siteConfig.phone}`} aria-label={`Call us on ${siteConfig.phone_display}`}>
                <Phone size={14} />
                {siteConfig.phone_display}
              </a>
            </Button>
            <MobileMenu open={open} setOpen={setOpen} />
          </div>
        </div>
      </nav>

      <MobileEmergencyBar />
    </>
  );
}

function MobileMenu({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const router = useRouter();

  function navigate(href: string) {
    router.push(href);
    setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden border w-10 px-0">
          <Menu size={18} />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 pr-0">
        <SheetHeader>
          <SheetTitle className="text-left">
            <button onClick={() => navigate("/")} className="flex flex-col leading-tight">
              <span className="font-bold text-primary">KO Edmonton</span>
              <span className="text-xs text-muted-foreground">Plumbing &amp; Heating</span>
            </button>
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-6rem)] pb-10 pl-2 pr-6 mt-4">
          <div className="flex flex-col gap-1">
            {Object.entries(mainMenu).map(([label, href]) => (
              <button
                key={label}
                onClick={() => navigate(href)}
                className="text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
              >
                {label}
              </button>
            ))}
            <Separator className="my-2" />
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Services</p>
            {Object.entries(servicesMenu).map(([label, href]) => (
              <button
                key={label}
                onClick={() => navigate(href)}
                className="text-left px-3 py-2 rounded-lg text-sm hover:bg-muted transition-colors"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => navigate("/services")}
              className="text-left px-3 py-2 rounded-lg text-sm font-medium text-primary hover:bg-muted transition-colors"
            >
              View all services →
            </button>
            <Separator className="my-2" />
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
              aria-label={`Call ${siteConfig.phone_display}`}
            >
              <Phone size={14} />
              {siteConfig.phone_display}
            </a>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

function MobileEmergencyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden">
      <a
        href="tel:07888862245"
        className={cn(
          "flex items-center justify-center gap-2 w-full py-3 px-4",
          "bg-accent text-accent-foreground font-semibold text-sm",
          "shadow-lg border-t border-accent/20"
        )}
        aria-label="Emergency? Call 07888 862245"
      >
        <Wrench size={16} />
        Emergency? Call 07888 862245
      </a>
    </div>
  );
}
