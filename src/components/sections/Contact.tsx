"use client";

import { useState } from "react";
import { Phone, MessageCircle, MapPin, Clock, Mail, Send } from "lucide-react";
import {
  SITE,
  telHref,
  whatsappHref,
  whatsappHrefWith,
  TREATMENT_OPTIONS,
} from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    treatment: TREATMENT_OPTIONS[0],
    date: "",
    message: "",
  });

  const update =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${SITE.name}, I would like to book an appointment.`,
      "",
      `Name: ${form.name || "—"}`,
      `Phone: ${form.phone || "—"}`,
      form.email ? `Email: ${form.email}` : null,
      `Treatment: ${form.treatment}`,
      form.date ? `Preferred date: ${form.date}` : null,
      form.message ? `Message: ${form.message}` : null,
    ].filter(Boolean);
    window.open(whatsappHrefWith(lines.join("\n")), "_blank");
  };

  const inputClass =
    "w-full rounded-2xl border border-slate-200 bg-mist px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-teal-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-100";

  return (
    <section id="contact" className="section bg-mist">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Info column */}
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">Contact</span>
            <h2 className="heading-lg mt-4">Book Your Appointment Today</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Fill in the form and we'll receive your request straight on
              WhatsApp — or reach us directly using the details below. We're
              ready to help you smile with confidence.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={telHref}
                className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft transition-shadow hover:shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-slate-500">
                    Call us
                  </span>
                  <span className="font-semibold text-ink">
                    {SITE.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft transition-shadow hover:shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#1fae54]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-slate-500">
                    WhatsApp us
                  </span>
                  <span className="font-semibold text-ink">
                    {SITE.phoneDisplay}
                  </span>
                </span>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-slate-500">
                    Visit us
                  </span>
                  <span className="font-semibold text-ink">
                    {SITE.address.street}, {SITE.address.suburb},{" "}
                    {SITE.address.city}, {SITE.address.postalCode}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Clock className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-slate-500">
                    Opening hours
                  </span>
                  <span className="font-semibold text-ink">
                    Mon–Fri 09:00–16:00 · Sat 09:00–12:00
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-card sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-ink">
                Request an appointment
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                We'll confirm your booking within minutes during opening hours.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Full Name <span className="text-teal-600">*</span>
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="e.g. Thabo Mokoena"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Phone Number <span className="text-teal-600">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="e.g. 072 975 0064"
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@email.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="treatment"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Treatment Required
                  </label>
                  <select
                    id="treatment"
                    value={form.treatment}
                    onChange={update("treatment")}
                    className={inputClass}
                  >
                    {TREATMENT_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="date"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="date"
                    type="date"
                    value={form.date}
                    onChange={update("date")}
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell us briefly about your dental concern…"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-[15px] font-semibold text-white shadow-soft transition-all hover:bg-[#1fb855] hover:shadow-card active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" />
                  Book via WhatsApp
                </button>
                <Button
                  href={telHref}
                  variant="outline"
                  size="md"
                  className="flex-1"
                >
                  <Phone className="h-4 w-4" />
                  Call Instead
                </Button>
              </div>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
                <Mail className="h-3.5 w-3.5" />
                Prefer email? Write to {SITE.email}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
