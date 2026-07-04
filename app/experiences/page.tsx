import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/sections/Reveal";
import { experiences } from "@/lib/data/experiences";
import { siteInfo } from "@/lib/data/info";
import { Clock, Tag } from "lucide-react";

export const metadata: Metadata = {
  title: "Experiences — Utama Seafood Village & Farm",
  description:
    "Prawning & fishing, petting zoo, farm tours, corporate events, and a batting cage — all at Utama Seafood Village & Farm in Bandar Utama.",
};

export default function ExperiencesPage() {
  return (
    <div>
      <section className="bg-forest text-cream py-16 relative overflow-hidden">
        <div className="farm-texture" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-4xl sm:text-5xl font-semibold mb-4">
              Experiences
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-cream/80 text-lg">
              More than a meal — a full farm and kampung experience for the whole family.
            </p>
          </Reveal>
        </div>
      </section>

      {experiences.map((exp, i) => (
        <section
          key={exp.id}
          className={i % 2 === 0 ? "bg-cream py-16" : "bg-cream-dark py-16"}
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 gap-10 items-center">
            <Reveal className={i % 2 === 1 ? "sm:order-2" : ""}>
              <PlaceholderImage label={exp.title} />
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-4">
              <h2 className="font-heading text-3xl font-semibold text-forest-dark">
                {exp.title}
              </h2>
              <p className="text-forest-dark/70">{exp.description}</p>
              <ul className="flex flex-col gap-1.5">
                {exp.details.map((d) => (
                  <li key={d} className="text-sm text-forest-dark/70 flex gap-2">
                    <span className="text-terracotta">•</span>
                    {d}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-1 text-sm text-forest-dark/60">
                {exp.hours && (
                  <span className="flex items-center gap-2">
                    <Clock className="size-4 text-terracotta" /> {exp.hours}
                  </span>
                )}
                {exp.price && (
                  <span className="flex items-center gap-2">
                    <Tag className="size-4 text-terracotta" /> {exp.price}
                  </span>
                )}
              </div>
              <Button
                render={<a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" />}
                className="w-fit bg-terracotta hover:bg-terracotta/80 text-white"
              >
                Book via WhatsApp
              </Button>
            </Reveal>
          </div>
        </section>
      ))}
    </div>
  );
}
