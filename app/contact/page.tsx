import type { Metadata } from "next";
import { Reveal } from "@/components/sections/Reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Button } from "@/components/ui/button";
import { siteInfo, hoursByActivity } from "@/lib/data/info";
import { MapPin, Phone, AtSign, Share2, Car, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact — Utama Seafood Village & Farm",
  description:
    "Find Utama Seafood Village & Farm between Avanté Hotel and Shell Station, across from 1 Utama Shopping Centre in Bandar Utama, Petaling Jaya.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-forest text-cream py-16 relative overflow-hidden">
        <div className="farm-texture" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="font-heading text-4xl sm:text-5xl font-semibold">Contact Us</h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 gap-10">
          <Reveal className="flex flex-col gap-4">
            <PlaceholderImage aspectRatio="aspect-[4/3]" label="Map — Persiaran Bandar Utama" />
            <a
              href="https://www.google.com/maps/search/?api=1&query=Utama+Seafood+Village+%26+Farm+Bandar+Utama"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terracotta font-medium hover:underline"
            >
              Open in Google Maps →
            </a>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-5">
            <div className="flex gap-3">
              <MapPin className="size-5 text-terracotta shrink-0 mt-0.5" />
              <div>
                <p className="text-forest-dark font-medium">{siteInfo.address}</p>
                <p className="text-sm text-forest-dark/60">{siteInfo.landmark}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="size-5 text-terracotta shrink-0 mt-0.5" />
              <a href={siteInfo.phoneHref} className="text-forest-dark">
                {siteInfo.phone}
              </a>
            </div>
            <div className="flex gap-3">
              <AtSign className="size-5 text-terracotta shrink-0 mt-0.5" />
              <a href={siteInfo.instagram} target="_blank" rel="noopener noreferrer" className="text-forest-dark">
                @utamaseafoodvillage
              </a>
            </div>
            <div className="flex gap-3">
              <Share2 className="size-5 text-terracotta shrink-0 mt-0.5" />
              <a href={siteInfo.facebook} target="_blank" rel="noopener noreferrer" className="text-forest-dark">
                utamaseafoodvillagemalaysia
              </a>
            </div>
            <Button
              render={<a href={siteInfo.whatsappHref} target="_blank" rel="noopener noreferrer" />}
              className="w-fit bg-terracotta hover:bg-terracotta/80 text-white"
            >
              Message on WhatsApp
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-dark py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-3xl font-semibold text-forest-dark mb-6 text-center">
              Hours
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <table className="w-full text-sm bg-cream rounded-xl overflow-hidden">
              <tbody>
                {hoursByActivity.map((h) => (
                  <tr key={h.activity} className="border-b border-forest/10 last:border-0">
                    <td className="py-3 px-4 font-medium text-forest-dark">{h.activity}</td>
                    <td className="py-3 px-4 text-forest-dark/70">{h.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex gap-3 items-start">
            <Car className="size-6 text-terracotta shrink-0 mt-0.5" />
            <div>
              <h3 className="font-heading text-xl text-forest-dark mb-2">How to Get Here</h3>
              <p className="text-sm text-forest-dark/70">
                We&apos;re located on Persiaran Bandar Utama, directly across from 1 Utama
                Shopping Centre, tucked between Avanté Hotel and a Shell station. On-site parking
                is available for diners.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest text-cream py-16 relative overflow-hidden">
        <div className="farm-texture" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex gap-3 items-start">
            <Building2 className="size-6 text-gold shrink-0 mt-0.5" />
            <div>
              <h3 className="font-heading text-xl mb-2">Partner With Us</h3>
              <p className="text-sm text-cream/80">
                Planning a corporate event, team-building day, or private function? Reach out via
                WhatsApp or phone and our events team will help you build the right package.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
