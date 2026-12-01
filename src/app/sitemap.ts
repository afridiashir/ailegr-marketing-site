import type { MetadataRoute } from "next";
import { HELP_BASE, helpVideos } from "@/content/help";
import { SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}${HELP_BASE}`, changeFrequency: "weekly", priority: 0.8 },
    ...helpVideos.map((v) => ({
      url: `${SITE_URL}${HELP_BASE}/${v.slug}`,
      lastModified: v.published,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
