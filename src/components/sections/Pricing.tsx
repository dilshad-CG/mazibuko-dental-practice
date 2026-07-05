"use client";

import { motion } from "framer-motion";
import { MessageCircle, BadgeCheck, ArrowRight } from "lucide-react";
import { PRICING, PRICE_LABEL, SITE, whatsappHrefWith } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Pricing() {
  return (
    <section id="pricing" className="section bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Affordable Dental Pricing"
          title="Honest, Transparent Pricing"
          subtitle="We believe quality dental care should be accessible and affordable. Pricing depends on your individual needs — message us for current pricing and we'll always confirm any costs before treatment begins."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ show: { transition: { staggerChildren: 0.04 } } }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PRICING.map((group) => {
            const href = whatsappHrefWith(
              `Hello ${SITE.name}, I would like a quote for ${group.title}.`
            );
            return (
              <motion.a
                key={group.title}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                variants={{
                  hidden: { opacity: 0, y: 24, scale: 0.96 },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.35, ease },
                  },
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 350, damping: 22 }}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-3xl border bg-white p-6 shadow-soft transition-shadow hover:shadow-card sm:p-7",
                  group.featured
                    ? "border-teal-200 ring-1 ring-teal-100"
                    : "border-slate-100"
                )}
              >
                {group.featured && (
                  <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Most Booked
                  </span>
                )}

                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-teal-500 group-hover:text-white">
                  <Icon name={group.icon} className="h-7 w-7" />
                </span>

                <h3 className="mt-5 font-display text-lg font-bold text-ink">
                  {group.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                  {group.blurb}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="font-display text-sm font-bold text-brand-700">
                    {PRICE_LABEL}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600">
                    Request quote
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-display text-xl font-bold">
              Contact us for current pricing
            </p>
            <p className="mt-1 text-sm text-white/70">
              Send us a message for a clear, upfront quote — free of charge, with
              no obligation.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-teal-400/20 px-3 py-1.5 text-xs font-semibold text-teal-200">
              <BadgeCheck className="h-4 w-4" />
              We accept most medical aids
            </p>
          </div>
          <Button
            href={whatsappHrefWith(
              `Hello ${SITE.name}, I would like a quote for dental treatment.`
            )}
            variant="whatsapp"
            size="lg"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full shrink-0 sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Request Quote On WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
