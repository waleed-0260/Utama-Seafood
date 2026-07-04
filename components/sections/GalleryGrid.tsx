"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const filters = ["All", "Prawning & Fishing", "Farm & Harvest", "Food", "Petting Zoo", "Events"] as const;

type GalleryImage = {
  id: number;
  category: (typeof filters)[number];
  aspect: string;
  caption: string;
};

const images: GalleryImage[] = Array.from({ length: 24 }).map((_, i) => {
  const category = filters[(i % (filters.length - 1)) + 1];
  const aspects = ["aspect-square", "aspect-[3/4]", "aspect-[4/3]", "aspect-[4/5]"];
  return {
    id: i + 1,
    category,
    aspect: aspects[i % aspects.length],
    caption: `${category} — Utama Seafood Village & Farm`,
  };
});

export function GalleryGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  const filtered = active === "All" ? images : images.filter((img) => img.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium border transition-colors",
              active === f
                ? "bg-terracotta text-white border-terracotta"
                : "border-forest/20 text-forest-dark/70 hover:bg-forest/5"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
        {filtered.map((img) => (
          <motion.button
            key={img.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setLightbox(img)}
            className={cn(
              "group relative w-full break-inside-avoid rounded-xl overflow-hidden bg-gray-300 dark:bg-gray-700 block",
              img.aspect
            )}
          >
            <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/30 transition-colors flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity scale-95 group-hover:scale-100 text-cream text-xs font-medium px-2 text-center">
                {img.caption}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl aspect-[4/3] bg-gray-300 dark:bg-gray-700 rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute bottom-0 inset-x-0 bg-forest-dark/70 text-cream text-sm p-4">
                {lightbox.caption}
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 size-8 rounded-full bg-black/40 text-white flex items-center justify-center"
              >
                <X className="size-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
