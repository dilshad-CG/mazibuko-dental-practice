import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { LOCAL_PAGE_SLUGS } from "@/lib/localPages";

// Required for `output: "export"` static generation.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: SITE.url,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...LOCAL_PAGE_SLUGS.map((slug) => ({
      url: `${SITE.url}/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
