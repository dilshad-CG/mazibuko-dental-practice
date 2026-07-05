import { MapPin, Navigation, Phone, Clock } from "lucide-react";
import { SITE, telHref, mapsDirectionsHref, mapsEmbedHref } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Location() {
  return (
    <section id="location" className="section bg-white">
      <div className="container">
        <div className="overflow-hidden rounded-[2rem] border border-slate-100 shadow-card lg:grid lg:grid-cols-2">
          {/* Details */}
          <Reveal className="bg-gradient-to-br from-brand-700 to-brand-900 p-8 text-white sm:p-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-200">
              Visit Our Clinic
            </span>
            <h2 className="heading-lg mt-4 text-white">
              Conveniently Located in Kaalfontein, Midrand
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Easy to find and easy to reach from across Midrand, Ivory Park,
              Tembisa, Clayville, Ebony Park, Rabie Ridge and Olifantsfontein.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-teal-200">Address</p>
                  <p className="font-semibold">
                    {SITE.address.street}
                    <br />
                    {SITE.address.suburb}, {SITE.address.city}
                    <br />
                    {SITE.address.postalCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-teal-200">Phone</p>
                  <a href={telHref} className="font-semibold hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-teal-200">
                    Opening Hours
                  </p>
                  {SITE.hours.map((h) => (
                    <p key={h.day} className="text-sm">
                      <span className="font-semibold">{h.day}:</span>{" "}
                      <span className="text-white/70">{h.time}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button
                href={mapsDirectionsHref}
                variant="white"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation className="h-5 w-5" />
                Get Directions
              </Button>
            </div>
          </Reveal>

          {/* Map */}
          <div className="relative min-h-[320px] bg-mist lg:min-h-full">
            <iframe
              title={`Map to ${SITE.name}`}
              src={mapsEmbedHref}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
