import { HeartHandshake, Users, Wallet, Smile } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { whatsappHref } from "@/lib/site";

const pillars = [
  {
    icon: HeartHandshake,
    title: "Experienced Care",
    text: "Skilled clinicians who treat every patient with genuine compassion and attention.",
  },
  {
    icon: Users,
    title: "Family Friendly",
    text: "A warm, welcoming environment where patients of every age feel at ease.",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    text: "Transparent, honest prices with no hidden costs — quality care that fits your budget.",
  },
  {
    icon: Smile,
    title: "Gentle Treatment",
    text: "Modern techniques for comfortable, virtually painless dental visits.",
  },
];

export function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <span className="eyebrow">About Us</span>
              <h2 className="heading-lg mt-4">
                Welcome to Mazibuko Dental Practice
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                At Mazibuko Dental Practice, we are committed to providing
                pain-free, professional and genuinely affordable dental care to
                families throughout Midrand, Kaalfontein and the surrounding
                communities. Our patients consistently tell us they feel calm,
                comfortable and well looked after — and that&apos;s exactly the
                experience we set out to deliver.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                We take the time to explain every procedure clearly so you always
                know what to expect. Whether you need a routine checkup, a gentle
                tooth extraction, fast wisdom tooth removal, a filling, cleaning
                or emergency treatment, our friendly team is here to help —
                especially if you&apos;re a nervous patient.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-8">
                <Button
                  href={whatsappHref}
                  variant="primary"
                  size="lg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book Your Visit
                </Button>
              </div>
            </Reveal>
          </div>

          <RevealGroup className="grid gap-4 sm:grid-cols-2">
            {pillars.map((p) => (
              <RevealItem
                key={p.title}
                className="card-surface group p-6 transition-shadow hover:shadow-card"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-teal-500 text-white shadow-soft">
                  <p.icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {p.text}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
