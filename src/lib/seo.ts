import type { Metadata } from "next";

/**
 * Social preview (Open Graph + Twitter/X) tags shared by every page.
 * Next.js replaces a parent's `openGraph`/`twitter` objects rather than merging them,
 * so each page builds its own full set with this helper.
 */
export const SITE_NAME = "Ailegr";

export function socialMeta({
  title,
  description,
  path,
  type = "website",
  images,
  videos,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "video.other";
  /** Leave out to use the route's opengraph-image file. */
  images?: { url: string; width: number; height: number; alt: string }[];
  videos?: { url: string }[];
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      title,
      description,
      ...(images ? { images } : {}),
      ...(videos ? { videos } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images ? { images: images.map((i) => ({ url: i.url, alt: i.alt })) } : {}),
    },
  };
}
