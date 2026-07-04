import type { Metadata } from "next";
import Link from "next/link";
import {
  Waves,
  Fish,
  Leaf,
  PawPrint,
  PartyPopper,
  Users,
  Building2,
  Cake,
  TreePine,
  Star,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/sections/Reveal";
import { StatCounter } from "@/components/sections/StatCounter";
import { AddToOrderButton } from "@/components/cart/AddToOrderButton";
import { siteInfo } from "@/lib/data/info";
import { menuItems } from "@/lib/data/menu";

export const metadata: Metadata = {
  title: "Utama Seafood Village & Farm — Farm-to-Table Seafood in Bandar Utama",
  description:
    "KL's only farm-to-table seafood village. Prawn your own catch, harvest farm veggies, visit the petting zoo, and feast on live seafood steamboat in Bandar Utama, PJ.",
};

const whatWeAre = [
  { icon: Waves, label: "Prawning Pond" },
  { icon: Fish, label: "Live Seafood" },
  { icon: Leaf, label: "Veggie Farm" },
  { icon: PawPrint, label: "Petting Zoo" },
  { icon: PartyPopper, label: "Events Space" },
];

const experienceCards = [
  {
    title: "Prawn Your Own Catch",
    description:
      "Cast a line into our live ponds, catch your own prawns, then have them cooked exactly how you like.",
    href: "/experiences",
  },
  {
    title: "Farm-Fresh Vegetables",
    description:
      "Harvest pesticide-free kailan, kangkong, and more straight from our 1.6-acre urban farm.",
    href: "/experiences",
  },
  {
    title: "Steamboat & Grill",
    description:
      "Live fish raised on-site, cooked kampung-style — steamboat, grilled, or fried to order.",
    href: "/menu",
  },
];

const signatureDishIds = [
  "red-tail-patin",
  "fried-chicken-wings",
  "seabass-sweet-sour",
  "cendol",
];

const audiences = [
  { icon: Users, label: "Families" },
  { icon: Building2, label: "Corporate Teams" },
  { icon: Cake, label: "Birthday Parties" },
  { icon: TreePine, label: "Nature Lovers" },
];

export default function HomePage() {
  const signatureDishes = signatureDishIds
    .map((id) => menuItems.find((m) => m.id === id))
    .filter(Boolean);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest text-cream">
        <div className="farm-texture" />
        <div className="fairy-lights" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 flex flex-col items-center text-center gap-6">
          <Reveal>
            <h1 className="font-heading text-4xl sm:text-6xl font-semibold max-w-3xl">
              Fresh From Farm. Cooked With Love.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg sm:text-xl text-cream/80 max-w-2xl">
              KL&apos;s Only Farm-to-Table Seafood Village — Bandar Utama
            </p>
          </Reveal>
          <Reveal delay={0.2} className="flex flex-wrap gap-4 justify-center">
            <Button
              render={<Link href="/experiences" />}
              size="lg"
              className="bg-gold hover:bg-gold-dark text-forest-dark"
            >
              Explore the Experience
            </Button>
            <Button
              render={<a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" />}
              size="lg"
              variant="outline"
              className="border-cream/40 text-cream hover:bg-cream/10"
            >
              Book via WhatsApp
            </Button>
          </Reveal>
          <Reveal delay={0.3} className="w-full mt-6">
            <PlaceholderImage aspectRatio="aspect-auto" className="w-full h-[45vh] sm:h-[65vh]" label="Kampung dining at dusk" />
          </Reveal>
        </div>
      </section>

      {/* What We Are */}
      <section className="bg-cream-dark py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6">
            {whatWeAre.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.06} className="flex flex-col items-center gap-2 text-center">
                <div className="size-14 rounded-full bg-forest/10 flex items-center justify-center">
                  <item.icon className="size-6 text-forest-deep" />
                </div>
                <span className="text-sm font-medium text-forest-dark">{item.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-forest py-14 relative overflow-hidden">
        <div className="farm-texture" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
          <StatCounter value={5.0} decimals={1} suffix="★" label="Rating" />
          <StatCounter value={20} prefix="RM " suffix="–40/pax" label="Price Range" />
          <StatCounter value={1.6} decimals={1} suffix=" Acres" label="Urban Farm" />
          <StatCounter value={0} label="Farm-to-Table" />
        </div>
      </section>

      {/* Experience */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold text-forest-dark mb-10 text-center">
              The Experience
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-8">
            {experienceCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.1}>
                <div className="group flex flex-col gap-4 h-full transition-transform hover:-translate-y-1">
                  <PlaceholderImage label={card.title} />
                  <h3 className="font-heading text-xl font-medium text-forest-dark">
                    {card.title}
                  </h3>
                  <p className="text-sm text-forest-dark/70 flex-1">{card.description}</p>
                  <Link
                    href={card.href}
                    className="text-sm font-medium text-terracotta hover:underline"
                  >
                    Learn More →
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="bg-cream-dark py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold text-forest-dark mb-10 text-center">
              Signature Dishes
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureDishes.map((dish, i) => (
              <Reveal key={dish!.id} delay={i * 0.08}>
                <div className="flex flex-col gap-3 h-full transition-transform hover:-translate-y-1">
                  <PlaceholderImage label={dish!.name} />
                  <h3 className="font-medium text-forest-dark">{dish!.name}</h3>
                  <p className="text-sm text-terracotta font-semibold">
                    {dish!.isMarketPrice ? "Market Price" : `RM ${dish!.price?.toFixed(2)}`}
                  </p>
                  <AddToOrderButton
                    id={dish!.id}
                    name={dish!.name}
                    price={dish!.price}
                    isMarketPrice={dish!.isMarketPrice}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who We're Perfect For */}
      <section className="bg-forest py-16 relative overflow-hidden">
        <div className="farm-texture" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold text-cream mb-10 text-center">
              Who We&apos;re Perfect For
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {audiences.map((a, i) => (
              <Reveal key={a.label} delay={i * 0.08} className="flex flex-col items-center gap-2 text-center">
                <a.icon className="size-8 text-gold" />
                <span className="text-cream/90 text-sm font-medium">{a.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-4">
          <Reveal className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-gold text-gold" />
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-heading text-2xl sm:text-3xl max-w-2xl text-forest-dark">
              &ldquo;A muhibbah experience like no other.&rdquo;
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-sm text-forest-dark/60">
              5.0★ on Google · {siteInfo.reviewCount} reviews
            </p>
          </Reveal>
        </div>
      </section>

      {/* Hours & Location */}
      <section className="bg-forest-dark py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-cream">
            <Clock className="size-5 text-gold" />
            <p className="text-sm">Open daily from 11:00 AM</p>
          </div>
          <Button
            render={<a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" />}
            className="bg-terracotta hover:bg-terracotta/80 text-white"
          >
            Book via WhatsApp
          </Button>
        </div>
      </section>
    </div>
  );
}
