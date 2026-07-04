"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cartStore";
import { MarketPriceModal } from "@/components/cart/MarketPriceModal";
import { toast } from "sonner";
import { Plus } from "lucide-react";

type AddToOrderButtonProps = {
  id: string;
  name: string;
  price: number | null;
  isMarketPrice: boolean;
  className?: string;
};

export function AddToOrderButton({
  id,
  name,
  price,
  isMarketPrice,
  className,
}: AddToOrderButtonProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  function handleClick() {
    if (isMarketPrice) {
      setModalOpen(true);
      return;
    }
    addItem({ id, name, price, isMarketPrice });
    toast.success("Added to order!");
  }

  return (
    <>
      <Button size="sm" className={className} onClick={handleClick}>
        <Plus data-icon="inline-start" />
        Add to Order
      </Button>
      <MarketPriceModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        item={{ id, name }}
      />
    </>
  );
}
