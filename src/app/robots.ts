import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

/**
 * /robots.txt
 * The whole marketing site is public, so every crawler may read it. AI crawlers are
 * listed by name to make that explicit: we want Ailegr to show up in AI answers,
 * and /llms.txt gives them a summary of the site.
 */
const AI_CRAWLERS = [
  "GPTBot", // OpenAI (ChatGPT)
  "OAI-SearchBot", // OpenAI search
  "ChatGPT-User",
  "ClaudeBot", // Anthropic (Claude)
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended", // Google Gemini
  "Applebot-Extended", // Apple Intelligence
  "CCBot", // Common Crawl
];

const SEARCH_CRAWLERS = ["Googlebot", "Bingbot", "DuckDuckBot", "Applebot", "YandexBot", "Slurp"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: SEARCH_CRAWLERS, allow: "/" },
      { userAgent: AI_CRAWLERS, allow: ["/", "/llms.txt", "/llms-full.txt"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
