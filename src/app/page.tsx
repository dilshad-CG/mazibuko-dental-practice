import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCTABar } from "@/components/layout/MobileCTABar";
import { FloatingButtons } from "@/components/layout/FloatingButtons";

import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Pricing } from "@/components/sections/Pricing";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { Location } from "@/components/sections/Location";
import { FinalCta } from "@/components/sections/FinalCta";
import { FaqSchema } from "@/components/seo/Schema";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <Pricing />
        <WhyChooseUs />
        <Testimonials />
        <Faq />
        <Contact />
        <Location />
        <FinalCta />
      </main>
      <Footer />

      {/* Conversion chrome */}
      <MobileCTABar />
      <FloatingButtons />

      {/* FAQ structured data */}
      <FaqSchema />
    </>
  );
}
