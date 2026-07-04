import type { Metadata } from "next";
import { Reveal } from "@/components/sections/Reveal";
import { MenuGrid } from "@/components/sections/MenuGrid";
import { Fish, Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "Menu — Utama Seafood Village & Farm",
  description:
    "Steamboat, grilled seafood, farm veggies, snacks, desserts, and drinks — the full menu at Utama Seafood Village & Farm.",
};

export default function MenuPage() {
  return (
    <div>
      <section className="bg-forest text-cream py-16 relative overflow-hidden">
        <div className="farm-texture" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-4xl sm:text-5xl font-semibold mb-3">Menu</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-cream/80">Steamboat available from 6:30 PM</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-dark py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 gap-4">
          <Reveal className="flex gap-3 items-start p-5 rounded-xl bg-cream">
            <Fish className="size-6 text-terracotta shrink-0 mt-0.5" />
            <p className="text-sm text-forest-dark/80">
              <span className="font-medium text-forest-dark">Catch & Cook — </span>
              Prawn your own catch, then have it cooked. Ask our team about Catch & Cook
              packages.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex gap-3 items-start p-5 rounded-xl bg-cream">
            <Leaf className="size-6 text-terracotta shrink-0 mt-0.5" />
            <p className="text-sm text-forest-dark/80">
              <span className="font-medium text-forest-dark">Farm Harvest — </span>
              RM 12 per self-harvested bundle of farm vegetables, available during farm hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MenuGrid />
        </div>
      </section>
    </div>
  );
}
