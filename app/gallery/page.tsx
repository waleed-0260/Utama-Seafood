import type { Metadata } from "next";
import { Reveal } from "@/components/sections/Reveal";
import { GalleryGrid } from "@/components/sections/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery — Utama Seafood Village & Farm",
  description:
    "A look at prawning, farm harvests, food, the petting zoo, and events at Utama Seafood Village & Farm.",
};

export default function GalleryPage() {
  return (
    <div>
      <section className="bg-forest text-cream py-16 relative overflow-hidden">
        <div className="farm-texture" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-4xl sm:text-5xl font-semibold">Gallery</h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>
    </div>
  );
}
