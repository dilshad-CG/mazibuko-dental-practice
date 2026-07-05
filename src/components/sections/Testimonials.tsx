"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS, SITE } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const count = TESTIMONIALS.length;

  const go = useCallback(
    (next: number) => {
      setDir(next > index ? 1 : -1);
      setIndex((next + count) % count);
    },
    [index, count]
  );

  const next = useCallback(() => {
    setDir(1);
    setIndex((i) => (i + 1) % count);
  }, [count]);

  // Auto-advance
  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const active = TESTIMONIALS[index];

  return (
    <section id="reviews" className="section bg-mist">
      <div className="container">
        <SectionHeading
          eyebrow="Patient Reviews"
          title="Loved by Families Across Midrand"
          subtitle={
            <span className="inline-flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </span>
              <strong className="text-ink">{SITE.rating}</strong> from{" "}
              {SITE.reviewCount}+ Google reviews
            </span>
          }
        />

        <div className="relative mx-auto mt-12 max-w-3xl">
          <div className="relative min-h-[260px] overflow-hidden rounded-[2rem] border border-slate-100 bg-white p-8 shadow-card sm:p-12">
            <Quote className="absolute right-8 top-8 h-16 w-16 text-brand-50" />
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <blockquote className="mt-5 font-display text-xl font-semibold leading-relaxed text-ink sm:text-2xl">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-teal-500 font-display text-sm font-bold text-white">
                    {active.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">
                      {active.name}
                    </span>
                    <span className="block text-sm text-slate-500">
                      {active.detail}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-700 transition-colors hover:bg-brand-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={
                    "h-2.5 rounded-full transition-all " +
                    (i === index
                      ? "w-7 bg-brand-700"
                      : "w-2.5 bg-slate-300 hover:bg-slate-400")
                  }
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-700 transition-colors hover:bg-brand-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
