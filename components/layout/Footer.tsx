import Link from "next/link";
import { AtSign, Share2, Phone, MapPin, Link as LinkIcon } from "lucide-react";
import { siteInfo, hoursByActivity } from "@/lib/data/info";

export function Footer() {
  return (
    <footer className="bg-forest-dark text-cream/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <p className="font-heading text-lg text-cream">{siteInfo.name}</p>
          <p className="text-sm flex gap-2">
            <MapPin className="size-4 shrink-0 mt-0.5 text-gold" />
            {siteInfo.address}
          </p>
          <p className="text-sm flex gap-2 items-center">
            <Phone className="size-4 shrink-0 text-gold" />
            <a href={siteInfo.phoneHref}>{siteInfo.phone}</a>
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-heading text-cream mb-1">Hours</p>
          <table className="text-sm">
            <tbody>
              {hoursByActivity.map((h) => (
                <tr key={h.activity}>
                  <td className="pr-4 py-0.5 text-cream/70">{h.activity}</td>
                  <td className="py-0.5">{h.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-heading text-cream mb-1">Connect</p>
          <a href={siteInfo.instagram} target="_blank" rel="noopener noreferrer" className="text-sm flex items-center gap-2 hover:text-gold">
            <AtSign className="size-4" /> Instagram
          </a>
          <a href={siteInfo.facebook} target="_blank" rel="noopener noreferrer" className="text-sm flex items-center gap-2 hover:text-gold">
            <Share2 className="size-4" /> Facebook
          </a>
          <a href={siteInfo.linktree} target="_blank" rel="noopener noreferrer" className="text-sm flex items-center gap-2 hover:text-gold">
            <LinkIcon className="size-4" /> Linktree
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-heading text-cream mb-1">Explore</p>
          <Link href="/menu" className="text-sm hover:text-gold">Menu</Link>
          <Link href="/reservation" className="text-sm hover:text-gold">Reservation</Link>
          <Link href="/experiences" className="text-sm hover:text-gold">Experiences</Link>
          <Link href="/contact" className="text-sm hover:text-gold">Contact</Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2 text-xs">
            {["Sustainable", "Halal-Friendly", "Family First"].map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-gold/40 px-3 py-1 text-gold"
              >
                {badge}
              </span>
            ))}
          </div>
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} {siteInfo.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
