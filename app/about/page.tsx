import type { Metadata } from "next";
import Link from "next/link";
import { Leaf, Users, Utensils, HeartHandshake } from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/sections/Reveal";
import { experiences } from "@/lib/data/experiences";

export const metadata: Metadata = {
  title: "Our Story — Utama Seafood Village & Farm",
  description:
    "How a 1.6-acre urban farm in Bandar Utama became KL's only farm-to-table seafood village — zero food miles, aquaponic fish, and pesticide-free vegetables.",
};

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Closed-loop aquaponic farming, near-zero food miles, pesticide-free vegetables.",
  },
  {
    icon: HeartHandshake,
    title: "Muhibbah Community",
    description: "A true muhibbah dining experience — perfect for family gatherings and group dinners.",
  },
  {
    icon: Utensils,
    title: "Farm to Table",
    description: "Fish raised on-site, veggies from the farm next door — as fresh as it gets.",
  },
  {
    icon: Users,
    title: "Affordable Family Fun",
    description: "RM 20–40 per person for a full farm, food, and fun experience.",
  },
];

const activityCards = experiences.slice(0, 4);

export default function AboutPage() {
  return (
    <div>
      <section className="bg-forest text-cream py-20 relative overflow-hidden">
        <div className="farm-texture" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-4xl sm:text-5xl font-semibold mb-4">Our Story</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-cream/80 text-lg">
              Founded by Emil, Utama Farm began as an aquaponic urban farm and grew into a
              complete kampung dining experience — right between a hotel and a Shell station in
              the heart of Bandar Utama.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 gap-10 items-center">
          <Reveal>
            <PlaceholderImage label="Emil at the farm" />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-4 text-forest-dark/80">
            <p>
              What started as a small aquaponic setup has grown into a 1.6-acre urban farm and
              seafood village — a true muhibbah dining experience, perfect for family gatherings
              and group dinners.
            </p>
            <p>
              Fish like Red Tail Patin, Seabass, and Baung Merah are raised in aquaponic tanks on
              the balconies of the adjacent Menara 1 Powerhouse building, meaning near-zero food
              miles from tank to table.
            </p>
            <p>
              Vegetables are grown pesticide-free on the farm next door, and organic fruits come
              from a trusted kampung consignment partner — closing the loop on sustainable,
              hyper-local dining.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-dark py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold text-forest-dark mb-4 text-center">
              Sustainability at the Core
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-center text-forest-dark/70 max-w-2xl mx-auto">
              Our closed-loop aquaponic system means fish waste nourishes the vegetables, and the
              vegetables filter the water for the fish — a self-sustaining cycle with almost no
              carbon footprint.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest py-16 relative overflow-hidden">
        <div className="farm-texture" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold text-cream mb-4 text-center">
              The Farm Family
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-center text-cream/70 max-w-2xl mx-auto">
              From the farmhands who tend the greens to the kitchen team who fires up the
              steamboat pots, our farm family is what makes every visit feel like coming home to
              the kampung.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold text-forest-dark mb-10 text-center">
              Activities
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activityCards.map((exp, i) => (
              <Reveal key={exp.id} delay={i * 0.08} className="flex flex-col gap-3">
                <PlaceholderImage label={exp.title} />
                <h3 className="font-medium text-forest-dark">{exp.title}</h3>
                <p className="text-sm text-forest-dark/70">{exp.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-dark py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold text-forest-dark mb-10 text-center">
              Our Values
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="flex flex-col items-center text-center gap-3 p-6 rounded-xl bg-cream">
                <v.icon className="size-8 text-terracotta" />
                <h3 className="font-medium text-forest-dark">{v.title}</h3>
                <p className="text-sm text-forest-dark/70">{v.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold text-forest-dark mb-8 text-center">
              A Glimpse of the Farm
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <PlaceholderImage />
              </Reveal>
            ))}
          </div>
          <div className="text-center">
            <Link href="/gallery" className="text-terracotta font-medium hover:underline">
              View Full Gallery →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
