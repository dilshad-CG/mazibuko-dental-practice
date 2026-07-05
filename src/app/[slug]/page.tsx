import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCAL_PAGES, LOCAL_PAGE_SLUGS } from "@/lib/localPages";
import { SITE } from "@/lib/site";
import { LandingTemplate } from "@/components/sections/LandingTemplate";

// Only the known local-SEO slugs are valid; everything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCAL_PAGE_SLUGS.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = LOCAL_PAGES[slug];
  if (!page) return {};
  const url = `${SITE.url}/${slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      type: "website",
    },
  };
}

export default async function LocalPage({ params }: Props) {
  const { slug } = await params;
  const page = LOCAL_PAGES[slug];
  if (!page) notFound();
  return <LandingTemplate page={page} />;
}
