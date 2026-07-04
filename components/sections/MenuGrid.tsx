"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { AddToOrderButton } from "@/components/cart/AddToOrderButton";
import { Reveal } from "@/components/sections/Reveal";
import { menuCategories, menuItems } from "@/lib/data/menu";

export function MenuGrid() {
  return (
    <Tabs defaultValue={menuCategories[0].id} className="w-full">
      <div className="sticky top-16 z-30 bg-cream/95 backdrop-blur border-b border-forest/10 py-3 -mx-4 px-4 sm:mx-0 sm:px-0 mb-8">
        <TabsList className="w-full sm:w-fit flex-wrap h-auto">
          {menuCategories.map((cat) => (
            <TabsTrigger key={cat.id} value={cat.id}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {menuCategories.map((cat) => (
        <TabsContent key={cat.id} value={cat.id}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems
              .filter((item) => item.category === cat.id)
              .map((item, i) => (
                <Reveal key={item.id} delay={i * 0.05}>
                  <div className="flex flex-col gap-3 h-full">
                    <PlaceholderImage label={item.name} />
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium text-forest-dark">{item.name}</h3>
                      {item.seasonal && <Badge variant="secondary">Seasonal</Badge>}
                    </div>
                    <p className="text-sm text-forest-dark/70 flex-1">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      {item.isMarketPrice ? (
                        <Badge className="bg-terracotta text-white">
                          Ask for Today&apos;s Price
                        </Badge>
                      ) : (
                        <span className="text-terracotta font-semibold">
                          RM {item.price!.toFixed(2)}
                        </span>
                      )}
                      <AddToOrderButton
                        id={item.id}
                        name={item.name}
                        price={item.price}
                        isMarketPrice={item.isMarketPrice}
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
