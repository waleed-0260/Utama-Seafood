"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cartStore";
import { toast } from "sonner";

type MarketPriceModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: { id: string; name: string } | null;
};

export function MarketPriceModal({
  open,
  onOpenChange,
  item,
}: MarketPriceModalProps) {
  const addItem = useCartStore((s) => s.addItem);

  function handleConfirm() {
    if (!item) return;
    addItem({ id: item.id, name: item.name, price: null, isMarketPrice: true });
    toast.success("Added to order!");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item?.name}</DialogTitle>
          <DialogDescription>
            Price subject to daily market rate — our team will confirm before
            preparation.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={handleConfirm}>Confirm & Add</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
