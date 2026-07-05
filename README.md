# Mazibuko Dental Practice

Premium, mobile-first website and brand identity for **Mazibuko Dental Practice** — a 5-star dental practice in Kaalfontein, Midrand. Built to generate **WhatsApp bookings, phone calls and appointment requests**, and to rank locally across Midrand.

> **Tagline:** Pain-Free Dental Care You Can Trust

---

## Tech stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 3** with brand design tokens
- **Framer Motion** for scroll reveals, carousels, page motion
- **Lucide** icons · **shadcn-style** UI primitives (`Button`, `SectionHeading`, `Reveal`)
- Fully **static export** (`output: "export"`) — deployable to any static host or GitHub Pages

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export → ./out
```

## Brand

| Token        | Value     | Use                    |
| ------------ | --------- | ---------------------- |
| Primary Blue | `#0F4C81` | Headings, primary CTAs |
| Dental Teal  | `#00A8A8` | Accents, highlights    |
| Dark Gray    | `#1F2937` | Body text (`ink`)      |
| White / Mist | `#FFFFFF` / `#F8FAFC` | Surfaces    |

Fonts: **Plus Jakarta Sans** (display) + **Inter** (body).

### Logo package (`/public`)
- `logo-horizontal.svg` — primary horizontal lockup
- `logo-white.svg` — white version for dark backgrounds
- `logo-icon.svg` — icon-only (favicon / social)
- `src/app/icon.svg` — app favicon
- `src/components/brand/Logo.tsx` — responsive React logo (`Logo`, `LogoWhite`, `LogoMark`)

Concept: a modern geometric tooth with a medical-cross accent in negative space.

## Page structure (single page + local SEO)

The main experience is a **single conversion-focused page** with anchor navigation:
Hero → Trust strip → About → Services → Pricing → Why Us → Reviews → FAQ → Contact → Location → Final CTA.

Plus **6 local-SEO landing pages** (generated from `src/lib/localPages.ts`):
`/dentist-midrand` · `/dentist-kaalfontein` · `/dentist-ivory-park` · `/emergency-dentist-midrand` · `/tooth-extraction-midrand` · `/wisdom-tooth-removal-midrand`

## Conversion features

- Sticky **bottom mobile CTA bar** (Call · WhatsApp · Book)
- Floating **WhatsApp + Call** buttons (desktop)
- Click-to-call (`tel:`) and click-to-WhatsApp (`wa.me`) everywhere
- Booking form that composes a pre-filled **WhatsApp** message
- Large tap targets, reduced-motion support, lazy-loaded map

**Pricing model:** "Contact Us For Current Pricing" with a *Request Quote on WhatsApp* CTA per category.

## SEO & structured data

- Per-page metadata, Open Graph, canonical URLs, sitemap, robots, web manifest
- JSON-LD: **Dentist / LocalBusiness / MedicalBusiness**, Organization, FAQPage, AggregateRating + Reviews, Service OfferCatalog, GeoCoordinates, OpeningHours, areaServed cities
- Target keywords: Dentist Midrand, Dentist Kaalfontein, Tooth Extraction Midrand, Wisdom Tooth Removal Midrand, Emergency Dentist Midrand, and more.

## Edit business info

Everything lives in **one file**: [`src/lib/site.ts`](src/lib/site.ts) — name, phone, WhatsApp, address, hours, service areas, services, pricing, testimonials, FAQs. Local-SEO copy lives in [`src/lib/localPages.ts`](src/lib/localPages.ts).

### Business details
- **Phone / WhatsApp:** +27 72 975 0064
- **Address:** Archers Crossing, Archerfish Drive and Mudhopper St, Kaalfontein, Midrand, Gauteng, 1632
- **Rating:** 5.0 ★ (30+ reviews)
- **Areas served:** Kaalfontein, Midrand, Ivory Park, Tembisa, Clayville, Olifantsfontein, Rabie Ridge, Ebony Park, Midrand CBD

---

© Mazibuko Dental Practice. Built with Next.js.
