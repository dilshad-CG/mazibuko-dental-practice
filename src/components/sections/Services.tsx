"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SERVICES, SITE, whatsappHrefWith } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tilt3D } from "@/components/ui/Tilt3D";

const ease = [0.22, 1, 0.36, 1] as const;

export function Services() {
  return (
    <section id="services" className="section bg-mist">
      <div className="container">
        <SectionHeading
          eyebrow="Our Services"
          title="Comprehensive Dental Care, All In One Place"
          subtitle="From routine checkups to emergency treatment, we offer the full range of dental services for the whole family — always at honest, affordable prices."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const href = whatsappHrefWith(
              `Hello ${SITE.name}, I would like to book an appointment for ${service.title}.`
            );
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 24, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                style={{ transformPerspective: 900 }}
                transition={{ duration: 0.35, ease, delay: (i % 3) * 0.05 }}
              >
                <Tilt3D max={8} className="h-full">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-soft transition-shadow hover:shadow-card"
                  >
                    {/* hover accent */}
                    <span className="absolute inset-x-0 -top-px h-1 scale-x-0 bg-gradient-to-r from-brand-600 to-teal-500 transition-transform duration-200 group-hover:scale-x-100" />

                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-teal-500 group-hover:text-white">
                      <Icon name={service.icon} className="h-7 w-7" />
                    </span>

                    <h3 className="mt-5 font-display text-lg font-bold text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                      {service.blurb}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600">
                      <MessageCircle className="h-4 w-4" />
                      Book this service
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </a>
                </Tilt3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
