/**
 * Single source of truth for all business data.
 * Used across UI components, schema markup, and SEO pages.
 */

export const SITE = {
  name: "Mazibuko Dental Practice",
  shortName: "Mazibuko Dental",
  tagline: "Your Smile, Our Priority",
  description:
    "Pain-free, professional and affordable dental care in Midrand. Mazibuko Dental Practice offers gentle tooth extractions, wisdom teeth removal, fillings, cleaning and emergency dentistry for the whole family. Call or WhatsApp to book.",
  url: "https://mazibukodental.co.za",
  rating: 5.0,
  reviewCount: 30,
  phoneDisplay: "+27 72 975 0064",
  phoneRaw: "+27729750064",
  whatsappRaw: "27729750064",
  whatsappMessage:
    "Hello Mazibuko Dental Practice, I would like to book a dental appointment.",
  email: "info@mazibukodental.co.za",
  address: {
    street: "Archers Crossing, Archerfish Drive and Mudhopper St",
    suburb: "Kaalfontein",
    city: "Midrand",
    region: "Gauteng",
    postalCode: "1632",
    country: "South Africa",
    countryCode: "ZA",
    // Approximate coordinates for Archers Crossing, Kaalfontein, Midrand
    latitude: -25.9871,
    longitude: 28.1876,
  },
  hours: [
    { day: "Monday – Friday", time: "09:00 – 16:00" },
    { day: "Saturday", time: "09:00 – 12:00" },
    { day: "Sunday", time: "Closed" },
  ],
  openingHoursSpec: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "16:00",
    },
    { days: ["Saturday"], opens: "09:00", closes: "12:00" },
  ],
  medicalAids: "We accept most medical aids",
  serviceAreas: [
    "Kaalfontein",
    "Midrand",
    "Ivory Park",
    "Tembisa",
    "Clayville",
    "Olifantsfontein",
    "Rabie Ridge",
    "Ebony Park",
    "Midrand CBD",
  ],
  social: {
    google:
      "https://www.google.com/maps/search/?api=1&query=Mazibuko+Dental+Practice+Archers+Crossing+Archerfish+Drive+Kaalfontein+Midrand",
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
  },
} as const;

/** Pre-built href helpers */
export const whatsappHref = `https://wa.me/${SITE.whatsappRaw}?text=${encodeURIComponent(
  SITE.whatsappMessage
)}`;

export function whatsappHrefWith(message: string) {
  return `https://wa.me/${SITE.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export const telHref = `tel:${SITE.phoneRaw}`;

export const mapsDirectionsHref =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(
    `${SITE.address.street}, ${SITE.address.suburb}, ${SITE.address.city}, ${SITE.address.postalCode}`
  );

export const mapsEmbedHref =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(
    `${SITE.address.street}, ${SITE.address.suburb}, ${SITE.address.city}, ${SITE.address.postalCode}, South Africa`
  ) +
  "&output=embed";

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  title: string;
  icon: string; // lucide-react icon name
  blurb: string;
};

export const SERVICES: Service[] = [
  {
    slug: "dental-consultations",
    title: "Consultations",
    icon: "Stethoscope",
    blurb:
      "A thorough examination with clear, jargon-free explanations and a personalised treatment plan so you always know exactly where your oral health stands.",
  },
  {
    slug: "tooth-extractions",
    title: "Tooth Extractions",
    icon: "Pickaxe",
    blurb:
      "Pain-free removal of damaged or decayed teeth using modern numbing techniques and gentle aftercare — the reason our patients keep recommending us.",
  },
  {
    slug: "wisdom-teeth-removal",
    title: "Wisdom Tooth Removal",
    icon: "Brain",
    blurb:
      "Fast, expert removal of problematic wisdom teeth to relieve pain, swelling and crowding — patients are amazed how quick and comfortable it is.",
  },
  {
    slug: "scaling-polishing",
    title: "Scaling & Polishing",
    icon: "Sparkles",
    blurb:
      "Professional cleaning to remove plaque and tartar, freshen breath and keep your gums healthy — leaving your teeth smooth and visibly brighter.",
  },
  {
    slug: "dental-fillings",
    title: "Restorations (Fillings)",
    icon: "CircleDot",
    blurb:
      "Tooth-coloured, durable fillings and restorations that repair decayed teeth, stop pain and protect your smile for years to come.",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    icon: "Syringe",
    blurb:
      "Save a badly infected or damaged tooth and relieve severe pain with gentle, expert root canal therapy — keeping your natural tooth in place.",
  },
  {
    slug: "crowns-bridges-veneers",
    title: "Crowns, Bridges & Veneers",
    icon: "Crown",
    blurb:
      "Restore strength and transform your smile with natural-looking crowns, bridges and veneers — including gold, silver and platinum options.",
  },
  {
    slug: "braces-orthodontics",
    title: "Braces",
    icon: "Grid2x2",
    blurb:
      "Straighten crooked or crowded teeth and correct your bite with braces tailored to you — for a healthier, more confident smile.",
  },
  {
    slug: "oral-hygiene-education",
    title: "Oral Hygiene Education",
    icon: "GraduationCap",
    blurb:
      "Practical, friendly advice on brushing, flossing and diet to help you and your family keep your teeth strong and decay-free at home.",
  },
  {
    slug: "emergency-dental-care",
    title: "Emergency Dentistry",
    icon: "Siren",
    blurb:
      "Fast relief for severe toothache, broken teeth, swelling and dental infection — message us on WhatsApp and we'll fit you in.",
  },
];

/* ------------------------------------------------------------------ */
/* Pricing — "Contact Us For Current Pricing" model                    */
/* ------------------------------------------------------------------ */

export type PriceGroup = {
  title: string;
  icon: string;
  blurb: string;
  featured?: boolean;
};

/** Displayed on every pricing card instead of a fixed figure. */
export const PRICE_LABEL = "Contact Us";

export const PRICING: PriceGroup[] = [
  {
    title: "Consultations",
    icon: "Stethoscope",
    blurb:
      "Comprehensive dental exam, diagnosis and a personalised treatment plan with everything explained clearly.",
  },
  {
    title: "Tooth Extractions",
    icon: "Pickaxe",
    featured: true,
    blurb:
      "Gentle, pain-free removal of damaged or decayed teeth — including wisdom teeth and difficult cases.",
  },
  {
    title: "Scaling & Polishing",
    icon: "Sparkles",
    blurb:
      "Professional cleaning for fresher breath, healthier gums and a brighter smile.",
  },
  {
    title: "Restorations (Fillings)",
    icon: "CircleDot",
    blurb:
      "Durable, natural-looking tooth-coloured fillings that restore and protect your teeth.",
  },
  {
    title: "Root Canal Treatment",
    icon: "Syringe",
    blurb:
      "Save an infected tooth and relieve severe pain with gentle root canal therapy.",
  },
  {
    title: "Crowns, Bridges & Veneers",
    icon: "Crown",
    blurb:
      "Restore and beautify your smile — including gold, silver and platinum options.",
  },
  {
    title: "Braces",
    icon: "Grid2x2",
    blurb:
      "Straighten teeth and correct your bite with orthodontic braces tailored to you.",
  },
  {
    title: "Emergency Visits",
    icon: "Siren",
    blurb:
      "Same-day urgent care for severe toothache, swelling, infection and dental trauma.",
  },
];

/* ------------------------------------------------------------------ */
/* Why choose us                                                       */
/* ------------------------------------------------------------------ */

export const WHY_CHOOSE_US: { icon: string; title: string }[] = [
  { icon: "Smile", title: "Pain-Free Treatment" },
  { icon: "HeartHandshake", title: "Friendly, Caring Dentist" },
  { icon: "MessageSquare", title: "Clear, Honest Explanations" },
  { icon: "ShieldCheck", title: "Most Medical Aids Accepted" },
  { icon: "Wallet", title: "Affordable Pricing" },
  { icon: "Siren", title: "Emergency Appointments" },
  { icon: "MessageCircle", title: "Easy WhatsApp Booking" },
  { icon: "MapPin", title: "Trusted Midrand Local" },
];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Honestly the most pain-free tooth extraction I've ever had. I was so nervous but the dentist kept me calm and I genuinely didn't feel a thing.",
    name: "Lerato M.",
    detail: "Tooth Extraction · Kaalfontein",
  },
  {
    quote:
      "Professional and friendly from start to finish. Everything was explained clearly before we began and the practice is spotless and modern.",
    name: "Sipho N.",
    detail: "Consultation · Midrand",
  },
  {
    quote:
      "My wisdom tooth was removed so fast and with zero pain. Excellent service — I've already recommended the studio to my whole family.",
    name: "Thabo K.",
    detail: "Wisdom Tooth Removal · Ivory Park",
  },
  {
    quote:
      "I'm a very nervous patient and they made me feel completely comfortable. Outstanding customer care and such a gentle approach.",
    name: "Nomsa D.",
    detail: "Dental Filling · Tembisa",
  },
  {
    quote:
      "Booked on WhatsApp in seconds and was seen quickly. Fast, efficient treatment and the friendliest dentist in Midrand. Highly recommended!",
    name: "Kagiso P.",
    detail: "Teeth Cleaning · Clayville",
  },
  {
    quote:
      "Came in with a dental emergency and severe pain. They sorted me out the same day and explained everything. Truly exceptional care.",
    name: "Refilwe S.",
    detail: "Emergency Visit · Ebony Park",
  },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "How do I book an appointment?",
    a: "The fastest way is to WhatsApp us on +27 72 975 0064 — simply send a message and we'll confirm your slot. You can also call us directly or complete the booking form on this website.",
  },
  {
    q: "Do you have WhatsApp booking?",
    a: "Yes! WhatsApp is our preferred and quickest booking channel. Message us on +27 72 975 0064 to book an appointment, ask about pricing, or get advice on a dental concern.",
  },
  {
    q: "Do you accept walk-ins?",
    a: "Yes, we welcome walk-in patients whenever we have availability. To avoid waiting we strongly recommend booking ahead via WhatsApp or phone — especially for extractions and emergencies.",
  },
  {
    q: "Do you offer emergency treatment?",
    a: "Absolutely. We prioritise dental emergencies such as severe toothache, swelling, dental infection, broken teeth and trauma. Message us on WhatsApp and we'll do everything we can to see you the same day.",
  },
  {
    q: "Do you remove wisdom teeth?",
    a: "Yes. Wisdom tooth removal is one of our most-praised treatments — patients consistently mention how fast and pain-free it is. We handle simple and more complex cases with modern numbing techniques.",
  },
  {
    q: "Do you treat children?",
    a: "Yes. Mazibuko Dental Practice has a gentle, friendly approach to children's dentistry. We help kids feel relaxed and calm while building healthy habits for life.",
  },
  {
    q: "How much is a consultation?",
    a: "Pricing is affordable and transparent, and it can vary depending on your needs. WhatsApp or call us on +27 72 975 0064 for current consultation pricing — we'll always confirm any costs before treatment begins.",
  },
  {
    q: "How quickly can I get an appointment?",
    a: "Very quickly. We keep slots open for new patients and urgent cases, and emergency appointments are often available the same day. Send us a WhatsApp message and we'll find a time that suits you.",
  },
];

/* ------------------------------------------------------------------ */
/* Treatment options for the booking form                             */
/* ------------------------------------------------------------------ */

export const TREATMENT_OPTIONS = [
  "Consultation",
  "Tooth Extraction",
  "Wisdom Tooth Removal",
  "Scaling & Polishing",
  "Filling / Restoration",
  "Root Canal Treatment",
  "Crowns / Bridges / Veneers",
  "Braces",
  "Emergency Dental Care",
  "Other / Not Sure",
];
