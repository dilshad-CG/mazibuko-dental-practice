import { WHY_CHOOSE_US } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="section relative overflow-hidden bg-brand-950 text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.07]" />
      <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl" />

      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-300">
            Why Choose Us
          </span>
          <h2 className="heading-lg mt-4 text-white">
            The Dentist Midrand Families Trust
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
            Our patients choose Mazibuko Dental Practice for care that&apos;s
            pain-free, friendly and genuinely affordable — and they keep coming
            back, and recommending us.
          </p>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item) => (
            <RevealItem
              key={item.title}
              className="group flex flex-col items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:bg-white/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-brand-500 text-white shadow-glow">
                <Icon name={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="font-display text-base font-bold leading-snug text-white">
                {item.title}
              </h3>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
