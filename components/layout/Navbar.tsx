"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { CartBadge } from "@/components/cart/CartBadge";
import { siteInfo } from "@/lib/data/info";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experiences", label: "Experiences" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservation", label: "Reservation" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-forest/95 backdrop-blur supports-backdrop-filter:bg-forest/80 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-lg font-semibold text-cream whitespace-nowrap"
        >
          <Leaf className="size-5 text-gold" />
          Utama Seafood Village
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium text-cream/80 hover:text-cream transition-colors relative pb-1",
                  active && "text-cream after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-gold"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="text-cream">
            <CartBadge />
          </div>
          <Button
            render={
              <a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" />
            }
            className="hidden sm:inline-flex bg-terracotta hover:bg-terracotta/80 text-white"
          >
            WhatsApp Book
          </Button>
          <button
            className="lg:hidden text-cream p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="bg-forest border-white/10">
          <SheetTitle className="text-cream px-4 pt-4">Menu</SheetTitle>
          <nav className="flex flex-col gap-1 px-4 py-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "py-2 text-cream/80 hover:text-cream text-sm font-medium",
                  pathname === link.href && "text-gold"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button
              render={
                <a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" />
              }
              className="mt-3 bg-terracotta hover:bg-terracotta/80 text-white"
            >
              WhatsApp Book
            </Button>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
