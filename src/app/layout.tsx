import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import {
  BusinessSchema,
  OrganizationSchema,
} from "@/components/seo/Schema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Mazibuko Dental Practice | Pain-Free Dentist in Midrand",
    template: "%s | Mazibuko Dental Practice",
  },
  description: SITE.description,
  keywords: [
    "Dentist Midrand",
    "Dental Clinic Midrand",
    "Dentist Kaalfontein",
    "Tooth Extraction Midrand",
    "Wisdom Tooth Removal Midrand",
    "Emergency Dentist Midrand",
    "Dental Fillings Midrand",
    "Teeth Cleaning Midrand",
    "Affordable Dentist Midrand",
    "Family Dentist Midrand",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: SITE.url,
    siteName: SITE.name,
    title: "Mazibuko Dental Practice | Pain-Free Dentist in Midrand",
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mazibuko Dental Practice | Pain-Free Dentist in Midrand",
    description: SITE.description,
  },
  alternates: {
    canonical: SITE.url,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#5B2A86",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans">
        {children}
        <BusinessSchema />
        <OrganizationSchema />
      </body>
    </html>
  );
}
