import { Phone, MessageCircle, MapPin, Clock, Mail, Star } from "lucide-react";
import { LogoWhite } from "@/components/brand/Logo";
import {
  SITE,
  telHref,
  whatsappHref,
  mapsDirectionsHref,
  SERVICES,
} from "@/lib/site";
import { withBase } from "@/lib/utils";

const LOCAL_PAGES = [
  { label: "Dentist in Midrand", href: "/dentist-midrand" },
  { label: "Dentist in Kaalfontein", href: "/dentist-kaalfontein" },
  { label: "Dentist in Ivory Park", href: "/dentist-ivory-park" },
  { label: "Emergency Dentist Midrand", href: "/emergency-dentist-midrand" },
  { label: "Tooth Extraction Midrand", href: "/tooth-extraction-midrand" },
  { label: "Wisdom Tooth Removal Midrand", href: "/wisdom-tooth-removal-midrand" },
];

export function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="container py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <LogoWhite withTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Pain-free, professional and affordable dental care for families
              across Midrand and Kaalfontein. Book your appointment on WhatsApp
              today.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold">
                {SITE.rating.toFixed(1)} Google Rating · {SITE.reviewCount}+
                Reviews
              </span>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-teal-300">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <a
                    href="#services"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Local areas */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-teal-300">
              Areas We Serve
            </h3>
            <ul className="mt-4 space-y-2.5">
              {LOCAL_PAGES.map((p) => (
                <li key={p.href}>
                  <a
                    href={withBase(p.href)}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-teal-300">
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                <a href={mapsDirectionsHref} target="_blank" rel="noopener noreferrer">
                  {SITE.address.street}, {SITE.address.suburb}, {SITE.address.city},{" "}
                  {SITE.address.postalCode}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-teal-300" />
                <a href={telHref} className="hover:text-white">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-teal-300" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-teal-300" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                <div>
                  {SITE.hours.map((h) => (
                    <div key={h.day} className="flex flex-col">
                      <span className="font-medium text-white">{h.day}</span>
                      <span className="text-white/60">{h.time}</span>
                    </div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center text-xs text-white/50 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>
            {SITE.tagline} · Serving {SITE.serviceAreas.slice(0, 4).join(", ")} &
            beyond.
          </p>
        </div>
      </div>
    </footer>
  );
}
