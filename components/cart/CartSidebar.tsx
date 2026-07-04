"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { useCartStore } from "@/lib/store/cartStore";
import { Waves, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export function CartSidebar() {
  const isOpen = useCartStore((s) => s.isOpen);
  const setOpen = useCartStore((s) => s.setOpen);
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal());
  const clear = useCartStore((s) => s.clear);

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const hasMarketPrice = items.some((i) => i.isMarketPrice);

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setPlaced(true);
    setTimeout(() => {
      clear();
      setCheckoutOpen(false);
      setPlaced(false);
      setName("");
      setPhone("");
      setOpen(false);
      toast.success("Order placed! Our team will confirm shortly.");
    }, 1400);
  }

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="w-full sm:max-w-md p-0 flex flex-col">
        <SheetHeader className="border-b border-border">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="size-5 text-terracotta" />
            Your Order
          </SheetTitle>
        </SheetHeader>

        {!checkoutOpen && (
          <div className="flex-1 overflow-y-auto px-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full gap-3 py-16 text-center">
                <Waves className="size-10 text-forest-deep/40" />
                <p className="text-sm text-muted-foreground max-w-[220px]">
                  Your feast awaits — add dishes or book a prawning session!
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-4 py-4">
                {items.map((item) => (
                  <motion.li
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex gap-3 items-center"
                  >
                    <PlaceholderImage
                      aspectRatio="aspect-square"
                      className="w-16 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.isMarketPrice
                          ? "Market Price"
                          : `RM ${item.price?.toFixed(2)}`}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="size-6 flex items-center justify-center rounded border border-border hover:bg-muted"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="text-sm w-4 text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="size-6 flex items-center justify-center rounded border border-border hover:bg-muted"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </motion.li>
                ))}
              </ul>
            )}
          </div>
        )}

        {checkoutOpen && (
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <AnimatePresence mode="wait">
              {placed ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full gap-3 py-16 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="size-14 rounded-full bg-forest-deep/20 flex items-center justify-center"
                  >
                    <ShoppingBag className="size-6 text-forest-deep" />
                  </motion.div>
                  <p className="font-heading text-lg">Order placed!</p>
                  <p className="text-sm text-muted-foreground">
                    We&apos;ll confirm your dishes shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handlePlaceOrder}
                  className="flex flex-col gap-3"
                >
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={() => setCheckoutOpen(false)}
                    >
                      Back
                    </Button>
                  </div>
                  <label className="text-sm font-medium">Name</label>
                  <Input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                  />
                  <label className="text-sm font-medium">Phone</label>
                  <Input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 012-345 6789"
                  />
                  <label className="text-sm font-medium">
                    Dine-in / Takeout
                  </label>
                  <div className="flex gap-2">
                    <Button type="button" variant="secondary" className="flex-1">
                      Dine-in
                    </Button>
                    <Button type="button" variant="secondary" className="flex-1">
                      Takeout
                    </Button>
                  </div>
                  <label className="text-sm font-medium">
                    Special notes (optional)
                  </label>
                  <Input placeholder="Allergies, requests, etc." />
                  <Button type="submit" className="mt-2">
                    Confirm Order
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        )}

        {!checkoutOpen && (
          <SheetFooter className="border-t border-border">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">RM {subtotal.toFixed(2)}</span>
            </div>
            {hasMarketPrice && (
              <p className="text-xs text-muted-foreground mb-2">
                Market price items will be confirmed by our team.
              </p>
            )}
            <p className="text-xs text-terracotta mb-2">
              Ask us about Catch & Cook — prawn your own catch, then have it
              cooked to order.
            </p>
            <Button
              disabled={items.length === 0}
              onClick={() => setCheckoutOpen(true)}
            >
              Place Order
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
