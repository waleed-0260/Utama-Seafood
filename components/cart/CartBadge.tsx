"use client";

import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore";
import { motion, AnimatePresence } from "framer-motion";

export function CartBadge() {
  const count = useCartStore((s) => s.itemCount());
  const openCart = useCartStore((s) => s.openCart);

  return (
    <button
      onClick={openCart}
      aria-label="Open cart"
      className="relative p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
    >
      <ShoppingBag className="size-5" />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -top-1 -right-1 size-4 rounded-full bg-terracotta text-white text-[10px] font-bold flex items-center justify-center"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
