"use client";

import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  ShieldCheck,
  MessageCircle,
  Phone,
  CalendarCheck,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/brand/Logo";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { SITE, telHref, whatsappHref } from "@/lib/site";

const badges = [
  { icon: Star, label: `${SITE.rating.toFixed(1)} Star Reviews` },
  { icon: Star, label: `${SITE.reviewCount}+ Happy Patients` },
  { icon: MapPin, label: "Trusted by Midrand Families" },
  { icon: ShieldCheck, label: "Emergency Appointments" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-mist pt-28 lg:pt-36"
    >
      {/* Decorative backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-radial-brand" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />

      <div className="container relative pb-16 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-teal-700 shadow-soft backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
              </span>
              Now accepting new patients · WhatsApp bookings open
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              style={{ transformPerspective: 900 }}
              transition={{ duration: 0.4, ease, delay: 0.03 }}
              className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              <span className="text-gradient">Pain-Free</span> Dental Care in
              Midrand
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease, delay: 0.08 }}
              className="mt-5 max-w-xl text-lg font-medium text-slate-600"
            >
              Professional, affordable &amp; gentle dental treatment for the
              whole family.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease, delay: 0.12 }}
              className="mt-3 max-w-xl text-base leading-relaxed text-slate-500"
            >
              From pain-free tooth extractions and fast wisdom tooth removal to
              fillings, cleaning and emergency dentistry — caring for Kaalfontein,
              Midrand and surrounding areas.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease, delay: 0.16 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <Button
                href={whatsappHref}
                variant="whatsapp"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                Book on WhatsApp
              </Button>
              <Button
                href={telHref}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Phone className="h-5 w-5" />
                Call Now
              </Button>
              <Button
                href="#services"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <CalendarCheck className="h-5 w-5" />
                View Services
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease, delay: 0.2 }}
              className="mt-8 grid grid-cols-2 gap-3 sm:max-w-lg"
            >
              {badges.map((b) => (
                <li
                  key={b.label}
                  className="flex items-center gap-2 rounded-2xl border border-slate-100 bg-white/70 px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-soft backdrop-blur"
                >
                  <b.icon className="h-4 w-4 shrink-0 fill-amber-400 text-amber-400" />
                  {b.label}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
            style={{ transformPerspective: 1200 }}
            transition={{ duration: 0.5, ease, delay: 0.08 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <Tilt3D max={7} lift={false}>
              <HeroCard />
            </Tilt3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Stylised, image-free hero visual — a premium "appointment" card. */
function HeroCard() {
  return (
    <div className="relative">
      {/* Main card */}
      <div className="relative overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-white shadow-card">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-teal-400/30 blur-2xl" />
        <div className="flex items-center justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-soft">
            <LogoMark className="h-9 w-9" />
          </div>
          <div className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {SITE.rating.toFixed(1)}
          </div>
        </div>

        <h3 className="mt-6 font-display text-2xl font-bold">
          Pain-free smiles, made affordable.
        </h3>
        <p className="mt-2 text-sm text-white/70">
          Trusted by {SITE.reviewCount}+ families across Midrand &amp;
          Kaalfontein.
        </p>

        <div className="mt-6 space-y-3">
          {[
            "Genuinely pain-free treatment",
            "Most medical aids accepted",
            "Same-day emergency appointments",
          ].map((line) => (
            <div key={line} className="flex items-center gap-3 text-sm">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-400/90 text-white">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              {line}
            </div>
          ))}
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 flex items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-semibold text-brand-800 transition-transform hover:scale-[1.02]"
        >
          <MessageCircle className="h-4 w-4" />
          Book on WhatsApp
        </a>
      </div>

      {/* Floating stat pill */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-card sm:block"
        style={{ z: 40 }}
      >
        <p className="text-2xl font-extrabold text-brand-700">5.0★</p>
        <p className="text-xs font-medium text-slate-500">Patient rating</p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 top-8 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-card sm:block"
        style={{ z: 40 }}
      >
        <p className="flex items-center gap-1 text-sm font-bold text-ink">
          <MapPin className="h-4 w-4 text-teal-500" /> Kaalfontein
        </p>
        <p className="text-xs font-medium text-slate-500">Archers Crossing, Archerfish Drive and Mudhopper St</p>
      </motion.div>
    </div>
  );
}
