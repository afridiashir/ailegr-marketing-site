/**
 * Help & demos: video tutorials from the Ailegr YouTube channel
 * (https://www.youtube.com/@AiLegr/videos, fetched 1 Dec 2026).
 * Add a new entry here and its page, sidebar link and sitemap entry appear automatically.
 */

export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@AiLegr";

export type HelpVideo = {
  slug: string;
  youtubeId: string;
  /** Series number shown on the thumbnail. */
  episode: number;
  category: string;
  title: string;
  /** Short label for the sidebar. */
  navTitle: string;
  summary: string;
  steps: string[];
  durationSeconds: number;
  published: string; // ISO date
};

export const helpVideos: HelpVideo[] = [
  {
    slug: "create-your-account",
    youtubeId: "neHeJ7fegSo",
    episode: 1,
    category: "Getting started",
    title: "How to create your Ailegr account",
    navTitle: "Create your account",
    summary:
      "Create your Ailegr account in a couple of minutes. This quick guide walks you through starting your free trial, entering your full name and work email, setting a password, and creating your account.",
    steps: ["Start free trial", "Full name", "Work email", "Password", "Create account"],
    durationSeconds: 72,
    published: "2026-11-30T19:14:02Z",
  },
  {
    slug: "set-up-your-company",
    youtubeId: "mtU09TN6yMs",
    episode: 2,
    category: "Getting started",
    title: "How to set up your company in Ailegr",
    navTitle: "Set up your company",
    summary:
      "Set up your company in Ailegr, step by step: create the company, name it, choose your settings, fill in the company profile, and save your books.",
    steps: ["New company", "Name it", "Settings", "Company profile", "Books & save"],
    durationSeconds: 86,
    published: "2026-11-30T19:14:27Z",
  },
  {
    slug: "add-a-new-customer",
    youtubeId: "Prdj3l2TS7o",
    episode: 3,
    category: "Sales",
    title: "How to add a new customer in Ailegr",
    navTitle: "Add a new customer",
    summary:
      "Add a new customer in Ailegr in under two minutes. Set up a customer once, then invoice them any time: open Customers, start a new customer, add their name and email, company and address, and billing options.",
    steps: ["Open Customers", "New customer", "Name & email", "Company & address", "Billing options", "Add customer"],
    durationSeconds: 79,
    published: "2026-11-30T19:14:53Z",
  },
  {
    slug: "create-a-customer-invoice",
    youtubeId: "e5bbTta72q4",
    episode: 4,
    category: "Sales",
    title: "How to create a customer invoice in Ailegr",
    navTitle: "Create a customer invoice",
    summary:
      "Create and send a customer invoice in Ailegr in a few clicks: start a new invoice, choose the customer, add line items, review the summary and note, then create and send.",
    steps: ["New invoice", "Customer", "Line items", "Summary & note", "Create", "Send"],
    durationSeconds: 86,
    published: "2026-11-30T19:13:42Z",
  },
];

/** Videos grouped by category, in series order. */
export function helpCategories() {
  const groups = new Map<string, HelpVideo[]>();
  for (const v of [...helpVideos].sort((a, b) => a.episode - b.episode)) {
    groups.set(v.category, [...(groups.get(v.category) ?? []), v]);
  }
  return [...groups].map(([name, videos]) => ({ name, videos }));
}

export const formatDuration = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
/** ISO 8601 duration for structured data, e.g. PT1M12S. */
export const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;
export const thumbnailUrl = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
export const HELP_BASE = "/resources/help-demos";
