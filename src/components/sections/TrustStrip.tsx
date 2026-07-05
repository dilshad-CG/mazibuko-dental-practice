import { Star, MapPin, ShieldCheck, Siren } from "lucide-react";
import { SITE } from "@/lib/site";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

const items = [
  { icon: Star, value: `${SITE.rating.toFixed(1)}★`, label: "Patient Reviews" },
  { icon: ShieldCheck, value: "Trusted", label: "by Midrand Families" },
  { icon: Star, value: "Professional", label: "Dental Care" },
  { icon: Siren, value: "Emergency", label: "Appointments Available" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-slate-100 bg-white">
      <div className="container py-8">
        <RevealGroup className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {items.map((it) => (
            <RevealItem
              key={it.label}
              className="flex items-center gap-3"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <it.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-extrabold leading-none text-ink">
                  {it.value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {it.label}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
