import type { Metadata } from "next";
import { Reveal } from "@/components/sections/Reveal";
import { ReservationForm } from "@/components/sections/ReservationForm";
import { Button } from "@/components/ui/button";
import { siteInfo } from "@/lib/data/info";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Reservation — Utama Seafood Village & Farm",
  description:
    "Book a dinner, prawning session, farm tour, or private event at Utama Seafood Village & Farm in Bandar Utama.",
};

export default function ReservationPage() {
  return (
    <div>
      <section className="bg-forest text-cream py-16 relative overflow-hidden">
        <div className="farm-texture" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-6">
          <Reveal>
            <h1 className="font-heading text-4xl sm:text-5xl font-semibold">Reservation</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-cream/80 max-w-xl">
              The fastest way to book is on WhatsApp — our team replies quickly to confirm dates
              and details.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Button
              render={<a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" />}
              size="lg"
              className="bg-gold hover:bg-gold-dark text-forest-dark"
            >
              <MessageCircle data-icon="inline-start" />
              Book via WhatsApp
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <ReservationForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
