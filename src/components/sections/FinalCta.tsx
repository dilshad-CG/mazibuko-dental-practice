import { MessageCircle, Phone, Star } from "lucide-react";
import { SITE, telHref, whatsappHref } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCta() {
  return (
    <section className="bg-mist py-16 sm:py-20">
      <div className="container">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-500 via-brand-600 to-brand-800 px-6 py-12 text-center text-white shadow-card sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold">
              <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
              {SITE.rating} rating · {SITE.reviewCount}+ happy patients
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              Ready for a healthier, brighter smile?
            </h2>
            <p className="mt-4 text-base text-white/80 sm:text-lg">
              Book your appointment at Mazibuko Dental Practice today.
              Pain-free, affordable, family dental care is just one WhatsApp
              message away.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                href={whatsappHref}
                variant="white"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 text-[#1fae54]" />
                WhatsApp Us Now
              </Button>
              <Button
                href={telHref}
                variant="teal"
                size="lg"
                className="w-full border-2 border-white/30 sm:w-auto"
              >
                <Phone className="h-5 w-5" />
                Call {SITE.phoneDisplay}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
