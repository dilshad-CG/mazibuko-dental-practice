import { Check, MessageCircle, Phone, Star, MapPin, ArrowRight } from "lucide-react";
import type { LocalPage } from "@/lib/localPages";
import { SITE, SERVICES, telHref, whatsappHref, whatsappHrefWith } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCTABar } from "@/components/layout/MobileCTABar";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Location } from "@/components/sections/Location";
import { FaqSchema } from "@/components/seo/Schema";

export function LandingTemplate({ page }: { page: LocalPage }) {
  const services = page.serviceFilter
    ? SERVICES.filter((s) => page.serviceFilter!.includes(s.slug))
    : SERVICES.slice(0, 6);

  return (
    <>
      <Header />
      <main className="pb-20 lg:pb-0">
        {/* Hero */}
        <section className="relative overflow-hidden bg-mist pt-28 lg:pt-36">
          <div className="pointer-events-none absolute inset-0 bg-radial-brand" />
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
          <div className="container relative pb-16 lg:pb-24">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <Reveal>
                <span className="eyebrow">{page.eyebrow}</span>
                <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl">
                  {page.h1}
                </h1>
                <p className="mt-5 max-w-xl text-lg text-slate-600">
                  {page.intro}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button
                    href={whatsappHref}
                    variant="whatsapp"
                    size="lg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp Us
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
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    {SITE.rating.toFixed(1)} Star Rating
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-teal-500" />
                    Kaalfontein, Midrand
                  </span>
                </div>
              </Reveal>

              {/* Highlights card */}
              <Reveal delay={0.1}>
                <div className="rounded-[2rem] border border-slate-100 bg-white p-7 shadow-card sm:p-8">
                  <h2 className="font-display text-lg font-bold text-ink">
                    Why patients choose us
                  </h2>
                  <ul className="mt-5 space-y-3.5">
                    {page.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-slate-700">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-500 text-white">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href={whatsappHrefWith(
                      `Hello ${SITE.name}, I am interested in ${page.primaryKeyword}.`
                    )}
                    variant="primary"
                    size="md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full"
                  >
                    Book Your Appointment
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Body copy */}
        <section className="section bg-white">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <div className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                  {page.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Related services */}
        <section className="section bg-mist">
          <div className="container">
            <SectionHeading
              eyebrow="Related Services"
              title="How We Can Help You"
            />
            <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <RevealItem
                  key={service.slug}
                  className="group rounded-3xl border border-slate-100 bg-white p-6 shadow-soft transition-shadow hover:shadow-card"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon name={service.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {service.blurb}
                  </p>
                  <a
                    href={whatsappHrefWith(
                      `Hello ${SITE.name}, I would like to book ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Book now
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        <Testimonials />
        <Faq />
        <Contact />
        <Location />
      </main>
      <Footer />
      <MobileCTABar />
      <FloatingButtons />
      <FaqSchema />
    </>
  );
}
