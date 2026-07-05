/** Content for the local-SEO landing pages. */

export type LocalPage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** Long-form supporting paragraphs */
  body: string[];
  /** Bullet highlights */
  highlights: string[];
  /** Service slugs (titles) to feature */
  serviceFilter?: string[];
  primaryKeyword: string;
};

export const LOCAL_PAGES: Record<string, LocalPage> = {
  "dentist-midrand": {
    slug: "dentist-midrand",
    primaryKeyword: "Dentist in Midrand",
    metaTitle: "Dentist in Midrand | Pain-Free, Affordable Dental Care",
    metaDescription:
      "Looking for a trusted dentist in Midrand? Mazibuko Dental Practice offers pain-free extractions, fillings, cleaning & emergency care. 5-star rated. Call or WhatsApp today.",
    eyebrow: "Dentist in Midrand",
    h1: "Your Trusted Dentist in Midrand",
    intro:
      "Mazibuko Dental Practice is a welcoming, modern dental practice serving families across Midrand with pain-free, professional and genuinely affordable care.",
    body: [
      "Finding a dentist in Midrand you can trust shouldn't be complicated. At Mazibuko Dental Practice we combine a gentle, pain-free approach, clear explanations and honest pricing so every patient feels confident and cared for — from your very first consultation.",
      "Whether you need a routine checkup, a painful tooth removed, a filling, professional cleaning or urgent emergency treatment, our team is here to help residents of Midrand and the surrounding suburbs. Booking is quick and easy on WhatsApp, and we'll always confirm the cost of treatment before we begin.",
    ],
    highlights: [
      "5.0★ Google rating from 30+ Midrand patients",
      "Pain-free, gentle treatment every visit",
      "Same-day emergency appointments available",
      "Friendly dentist who explains everything clearly",
      "Easy WhatsApp booking",
    ],
  },
  "dentist-kaalfontein": {
    slug: "dentist-kaalfontein",
    primaryKeyword: "Dentist in Kaalfontein",
    metaTitle: "Dentist in Kaalfontein | Mazibuko Dental Practice",
    metaDescription:
      "Your local dentist in Kaalfontein, Midrand. Pain-free extractions, fillings, cleaning, children's & emergency dentistry at Archers Crossing, Archerfish Drive and Mudhopper St. Call or WhatsApp to book.",
    eyebrow: "Dentist in Kaalfontein",
    h1: "Your Local Dentist in Kaalfontein",
    intro:
      "Conveniently located at Archers Crossing, Archerfish Drive and Mudhopper St, Mazibuko Dental Practice is the friendly neighbourhood dental practice the Kaalfontein community trusts.",
    body: [
      "As a dedicated dentist in Kaalfontein, we're proud to care for our local community with treatments that are pain-free, professional and delivered with a gentle touch. Our central location makes it easy to pop in for a checkup, a cleaning or urgent care.",
      "From children's first visits to wisdom-teeth removal and emergency treatment, our team looks after the whole family. Send us a WhatsApp message and we'll find a time that suits you.",
    ],
    highlights: [
      "Right here at Archers Crossing, Archerfish Drive and Mudhopper St, Kaalfontein",
      "5-star rated, trusted local practice",
      "Pain-free extractions & wisdom tooth removal",
      "Family-friendly, welcoming environment",
      "Walk-ins welcome subject to availability",
    ],
  },
  "dentist-ivory-park": {
    slug: "dentist-ivory-park",
    primaryKeyword: "Dentist in Ivory Park",
    metaTitle: "Dentist in Ivory Park | Pain-Free Dental Care Near You",
    metaDescription:
      "Trusted dentist near Ivory Park. Mazibuko Dental Practice offers gentle, affordable extractions, fillings, cleaning & emergency dentistry. Book on WhatsApp today.",
    eyebrow: "Dentist in Ivory Park",
    h1: "A Trusted Dentist for Ivory Park",
    intro:
      "Just a short drive from Ivory Park, Mazibuko Dental Practice offers pain-free, affordable dental care for individuals and families across the area.",
    body: [
      "Patients from Ivory Park choose Mazibuko Dental Practice for our gentle approach, clear communication and honest pricing. From the moment you arrive you'll be looked after by a caring team in a clean, modern practice.",
      "We provide the full range of treatments — consultations, pain-free extractions, fast wisdom tooth removal, fillings, cleaning and emergency care. WhatsApp us to book a convenient time.",
    ],
    highlights: [
      "Easy to reach from Ivory Park & Ebony Park",
      "Pain-free, gentle treatment",
      "Fast, comfortable wisdom tooth removal",
      "Affordable, transparent pricing",
      "Same-day emergency appointments",
    ],
  },
  "emergency-dentist-midrand": {
    slug: "emergency-dentist-midrand",
    primaryKeyword: "Emergency Dentist Midrand",
    metaTitle: "Emergency Dentist in Midrand | Same-Day Dental Care",
    metaDescription:
      "Dental emergency in Midrand? Get fast relief for toothache, swelling, infection & broken teeth at Mazibuko Dental Practice. Same-day appointments. WhatsApp us now.",
    eyebrow: "Emergency Dentist Midrand",
    h1: "Emergency Dentist in Midrand",
    intro:
      "Severe toothache, swelling or a broken tooth? Don't wait in pain. Our emergency dental service offers fast, same-day relief for patients across Midrand.",
    body: [
      "Dental emergencies are stressful and painful — and they rarely happen at a convenient time. At Mazibuko Dental Practice we prioritise urgent cases so you can get out of pain quickly. Just send us a WhatsApp message describing your problem and we'll do everything we can to see you the same day.",
      "We treat severe toothache, dental abscesses and infection, broken or knocked-out teeth, wisdom tooth pain, lost fillings and trauma. Fast, affordable and gentle care when you need it most.",
    ],
    highlights: [
      "Same-day emergency appointments",
      "Fast relief for toothache & swelling",
      "Dental infection & abscess treatment",
      "Emergency tooth extractions — pain-free",
      "WhatsApp us for the quickest response",
    ],
    serviceFilter: [
      "emergency-dental-care",
      "tooth-extractions",
      "wisdom-teeth-removal",
    ],
  },
  "tooth-extraction-midrand": {
    slug: "tooth-extraction-midrand",
    primaryKeyword: "Tooth Extraction Midrand",
    metaTitle: "Tooth Extraction in Midrand | Gentle & Pain-Free",
    metaDescription:
      "Need a tooth extraction in Midrand? Gentle, pain-free extractions at Mazibuko Dental Practice. Wisdom & difficult teeth too. 5-star rated. Book on WhatsApp.",
    eyebrow: "Tooth Extraction Midrand",
    h1: "Pain-Free Tooth Extractions in Midrand",
    intro:
      "Painful or damaged tooth? Our patients consistently describe their extractions as genuinely pain-free. We make the experience as calm and comfortable as possible for everyone across Midrand.",
    body: [
      "Nobody looks forward to having a tooth removed, but at Mazibuko Dental Practice we make the experience as calm and comfortable as possible. Using modern numbing techniques and gentle aftercare, most patients are amazed by how painless their extraction is — it's the theme our reviews mention most.",
      "We handle the full range — incisors, premolars, molars, fractured teeth and wisdom teeth — with clear, upfront communication and honest pricing. We'll always explain the procedure and confirm any costs before we begin.",
    ],
    highlights: [
      "Genuinely pain-free, gentle technique",
      "Simple, fractured & difficult extractions",
      "Fast wisdom tooth removal",
      "Same-day emergency extractions",
      "Everything explained clearly beforehand",
    ],
    serviceFilter: [
      "tooth-extractions",
      "wisdom-teeth-removal",
      "emergency-dental-care",
    ],
  },
  "wisdom-tooth-removal-midrand": {
    slug: "wisdom-tooth-removal-midrand",
    primaryKeyword: "Wisdom Tooth Removal Midrand",
    metaTitle: "Wisdom Tooth Removal in Midrand | Fast & Pain-Free",
    metaDescription:
      "Fast, pain-free wisdom tooth removal in Midrand. Mazibuko Dental Practice relieves wisdom tooth pain, swelling & crowding. 5-star rated. Book on WhatsApp today.",
    eyebrow: "Wisdom Tooth Removal Midrand",
    h1: "Fast Wisdom Tooth Removal in Midrand",
    intro:
      "Aching wisdom teeth? Our patients are amazed how fast and pain-free their wisdom tooth removal is. Relieve pain, swelling and crowding with gentle, expert care in Midrand.",
    body: [
      "Wisdom teeth can cause pain, swelling, infection and crowding as they push through. At Mazibuko Dental Practice, fast and comfortable wisdom tooth removal is one of our most-praised treatments — patients regularly mention how quick, gentle and pain-free the whole experience is.",
      "We assess your wisdom teeth, explain exactly what's involved and remove them using modern numbing techniques for a calm, comfortable visit. WhatsApp us if you're in pain and we'll see you as soon as possible.",
    ],
    highlights: [
      "Fast, pain-free wisdom tooth removal",
      "Relief from pain, swelling & crowding",
      "Gentle, modern numbing techniques",
      "Same-day appointments for wisdom tooth pain",
      "Everything explained before we begin",
    ],
    serviceFilter: [
      "wisdom-teeth-removal",
      "tooth-extractions",
      "emergency-dental-care",
    ],
  },
};

export const LOCAL_PAGE_SLUGS = Object.keys(LOCAL_PAGES);
