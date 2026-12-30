import type { MetadataRoute } from "next";
import { HELP_BASE, orderedHelpVideos, thumbnailUrl } from "@/content/help";
import { BILLS_BY_EMAIL_PATH, BILLS_BY_EMAIL_UPDATED } from "@/content/bills-by-email";
import { SITE_URL } from "@/content/site";

/** Update when the landing page content changes meaningfully. */
const HOME_UPDATED = "2026-12-04";

export default function sitemap(): MetadataRoute.Sitemap {
  const videos = orderedHelpVideos();
  const newest = videos.map((v) => v.published).sort().at(-1);

  return [
    { url: SITE_URL, lastModified: HOME_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/demo`, lastModified: "2026-12-30", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}${BILLS_BY_EMAIL_PATH}`, lastModified: BILLS_BY_EMAIL_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}${HELP_BASE}`, lastModified: newest, changeFrequency: "weekly", priority: 0.8 },
    ...videos.map((v) => ({
      url: `${SITE_URL}${HELP_BASE}/${v.slug}`,
      lastModified: v.published,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      // Video sitemap entries help Google show the tutorials in video results.
      videos: [
        {
          title: v.title,
          description: v.summary,
          thumbnail_loc: thumbnailUrl(v.youtubeId),
          player_loc: `https://www.youtube.com/embed/${v.youtubeId}`,
          duration: v.durationSeconds,
          publication_date: v.published,
          family_friendly: "yes" as const,
        },
      ],
    })),
  ];
}
