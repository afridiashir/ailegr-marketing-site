/**
 * Help & demos: video tutorials from the Ailegr YouTube channel
 * (https://www.youtube.com/@AiLegr/videos, last fetched 4 Dec 2026: 14 videos).
 * Add a new entry here (and its article in help-articles.ts) and its page,
 * sidebar link and sitemap entry appear automatically.
 */

export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@AiLegr";

/** Sidebar and overview order. */
export const HELP_CATEGORIES = [
  "Getting started",
  "AI assistant",
  "Sales",
  "Purchases",
  "Banking",
  "Accounting",
  "Inventory & assets",
] as const;

export type HelpVideo = {
  slug: string;
  youtubeId: string;
  /** Sort order within the whole series. */
  order: number;
  category: (typeof HELP_CATEGORIES)[number];
  title: string;
  /** Short label for the sidebar. */
  navTitle: string;
  summary: string;
  /** Video chapters; `start` in seconds when the video has YouTube chapters. */
  chapters: { title: string; start?: number }[];
  durationSeconds: number;
  published: string; // ISO date
};

export const helpVideos: HelpVideo[] = [
  // Getting started
  {
    slug: "create-your-account",
    youtubeId: "neHeJ7fegSo",
    order: 1,
    category: "Getting started",
    title: "How to create your Ailegr account",
    navTitle: "Create your account",
    summary:
      "Create your Ailegr account in a couple of minutes. This quick guide walks you through starting your free trial, entering your full name and work email, setting a password, and creating your account.",
    chapters: [{ title: "Start free trial" }, { title: "Full name" }, { title: "Work email" }, { title: "Password" }, { title: "Create account" }],
    durationSeconds: 72,
    published: "2026-11-30T19:14:02Z",
  },
  {
    slug: "set-up-your-company",
    youtubeId: "mtU09TN6yMs",
    order: 2,
    category: "Getting started",
    title: "How to set up your company in Ailegr",
    navTitle: "Set up your company",
    summary:
      "Set up your company in Ailegr, step by step: create the company, name it, choose your settings, fill in the company profile, and save your books.",
    chapters: [{ title: "New company" }, { title: "Name it" }, { title: "Settings" }, { title: "Company profile" }, { title: "Books & save" }],
    durationSeconds: 86,
    published: "2026-11-30T19:14:27Z",
  },
  {
    slug: "dashboard-tour",
    youtubeId: "KoJwAHXLMJk",
    order: 3,
    category: "Getting started",
    title: "A tour of the Ailegr dashboard",
    navTitle: "Dashboard tour",
    summary:
      "Take a full tour of the Ailegr dashboard: your net profit, cash in versus cash out, and the numbers that need your attention, so you always know where your business stands.",
    chapters: [{ title: "Your net profit at a glance" }, { title: "Cash in vs cash out" }, { title: "The numbers that need your attention" }],
    durationSeconds: 226,
    published: "2026-12-01T14:08:56Z",
  },

  // AI assistant
  {
    slug: "ai-assistant",
    youtubeId: "F-wP4Z4cKmk",
    order: 4,
    category: "AI assistant",
    title: "Ask about your books and record transactions with the Ailegr AI assistant",
    navTitle: "Meet the AI assistant",
    summary:
      "Ask questions about your books in plain English, get instant reports, and let the AI assistant do the data entry. Nothing posts until you approve it.",
    chapters: [
      { title: "Intro", start: 0 },
      { title: "Ask about your books", start: 9 },
      { title: "Instant reports", start: 21 },
      { title: "Record a transaction with approval", start: 34 },
      { title: "Bulk tasks and recap", start: 52 },
    ],
    durationSeconds: 71,
    published: "2026-12-02T21:22:16Z",
  },

  // Sales
  {
    slug: "add-a-new-customer",
    youtubeId: "Prdj3l2TS7o",
    order: 5,
    category: "Sales",
    title: "How to add a new customer in Ailegr",
    navTitle: "Add a new customer",
    summary:
      "Add a new customer in Ailegr in under two minutes. Set up a customer once, then invoice them any time: open Customers, start a new customer, add their name and email, company and address, and billing options.",
    chapters: [
      { title: "Open Customers" },
      { title: "New customer" },
      { title: "Name & email" },
      { title: "Company & address" },
      { title: "Billing options" },
      { title: "Add customer" },
    ],
    durationSeconds: 79,
    published: "2026-11-30T19:14:53Z",
  },
  {
    slug: "create-a-customer-invoice",
    youtubeId: "e5bbTta72q4",
    order: 6,
    category: "Sales",
    title: "How to create a customer invoice in Ailegr",
    navTitle: "Create a customer invoice",
    summary:
      "Create and send a customer invoice in Ailegr in a few clicks: start a new invoice, choose the customer, add line items, review the summary and note, then create and send.",
    chapters: [{ title: "New invoice" }, { title: "Customer" }, { title: "Line items" }, { title: "Summary & note" }, { title: "Create" }, { title: "Send" }],
    durationSeconds: 86,
    published: "2026-11-30T19:13:42Z",
  },

  // Purchases
  {
    slug: "vendors-bills-and-payments",
    youtubeId: "_lLydezsUfM",
    order: 7,
    category: "Purchases",
    title: "How to add vendors, enter bills and pay them in Ailegr",
    navTitle: "Vendors, bills & payments",
    summary:
      "The full accounts payable workflow in Ailegr: add a new vendor, enter a vendor bill by hand or from a photo, and pay every bill that's due in one batch.",
    chapters: [
      { title: "Intro", start: 0 },
      { title: "Add a new vendor", start: 9 },
      { title: "Enter a vendor bill", start: 54 },
      { title: "Pay vendor bills", start: 112 },
      { title: "Recap", start: 151 },
    ],
    durationSeconds: 158,
    published: "2026-12-02T21:03:45Z",
  },
  {
    slug: "record-expenses",
    youtubeId: "jXtOAKOMZuA",
    order: 8,
    category: "Purchases",
    title: "How to record expenses in Ailegr: receipts, card and cash purchases",
    navTitle: "Record expenses",
    summary:
      "Record any purchase you've already paid for, like a receipt, card payment or cash, in about a minute. Upload the receipt and Ailegr reads it, fills in the form and suggests the right expense account.",
    chapters: [
      { title: "Intro", start: 0 },
      { title: "Start a new expense", start: 10 },
      { title: "Payee, payment account & AI suggestion", start: 27 },
      { title: "Record the expense", start: 43 },
      { title: "Recap", start: 58 },
    ],
    durationSeconds: 68,
    published: "2026-12-02T21:05:59Z",
  },

  // Banking
  {
    slug: "bank-accounts-and-import-rules",
    youtubeId: "Azq7clMmCd0",
    order: 9,
    category: "Banking",
    title: "Add bank accounts, create import rules and import bank statements in Ailegr",
    navTitle: "Bank accounts & import rules",
    summary:
      "Set up your bank account in Ailegr and bring in transactions from your statement. Import rules and AI categorise each line before anything posts.",
    chapters: [
      { title: "Intro", start: 0 },
      { title: "Add your bank account", start: 9 },
      { title: "Set the opening balance", start: 41 },
      { title: "Create import rules", start: 52 },
      { title: "Import your bank statement", start: 102 },
      { title: "Review and post", start: 134 },
      { title: "Recap", start: 159 },
    ],
    durationSeconds: 171,
    published: "2026-12-02T21:08:27Z",
  },
  {
    slug: "bank-reconciliation",
    youtubeId: "q8hPozrdTE4",
    order: 10,
    category: "Banking",
    title: "How to do a bank reconciliation in Ailegr",
    navTitle: "Bank reconciliation",
    summary:
      "Make sure your books match your bank statement: start a reconciliation, enter the statement balance, match or tick cleared transactions, and complete it once the difference is zero.",
    chapters: [
      { title: "Intro", start: 0 },
      { title: "Start a reconciliation", start: 8 },
      { title: "Tick cleared transactions", start: 25 },
      { title: "Complete and recap", start: 46 },
    ],
    durationSeconds: 69,
    published: "2026-12-02T21:10:32Z",
  },

  // Accounting
  {
    slug: "chart-of-accounts",
    youtubeId: "TfpHPqSEDlE",
    order: 11,
    category: "Accounting",
    title: "Chart of accounts in Ailegr: add accounts one by one or in bulk with AI",
    navTitle: "Chart of accounts",
    summary:
      "Keep your chart of accounts organised. Add accounts one at a time with a suggested code, or create several at once by listing them to the AI assistant.",
    chapters: [
      { title: "Intro", start: 0 },
      { title: "Add a new account", start: 10 },
      { title: "Bulk-add accounts with AI and recap", start: 46 },
    ],
    durationSeconds: 77,
    published: "2026-12-02T21:15:00Z",
  },
  {
    slug: "journal-entries",
    youtubeId: "2I8s9bHMXrw",
    order: 12,
    category: "Accounting",
    title: "Journal entries in Ailegr: create them by hand or upload from Excel or CSV",
    navTitle: "Journal entries",
    summary:
      "Record adjustments, accruals and opening balances with journal entries, one at a time or in bulk from a spreadsheet, then review, post or undo a whole import in one step.",
    chapters: [
      { title: "Intro", start: 0 },
      { title: "Create a journal entry", start: 11 },
      { title: "Upload journal entries from a file", start: 56 },
      { title: "Review, post and recap", start: 82 },
    ],
    durationSeconds: 102,
    published: "2026-12-02T21:12:43Z",
  },

  // Inventory & assets
  {
    slug: "products-and-inventory",
    youtubeId: "rNnq6gFovA4",
    order: 13,
    category: "Inventory & assets",
    title: "How to add products and track inventory in Ailegr",
    navTitle: "Products & inventory",
    summary:
      "Set up products and services so invoices and bills fill in prices, costs and accounts for you, with stocked goods tracked as inventory, valued and adjusted.",
    chapters: [
      { title: "Intro", start: 0 },
      { title: "Create a product", start: 11 },
      { title: "Accounts and opening stock", start: 31 },
      { title: "Stock value and insights", start: 45 },
      { title: "Stock adjustments and recap", start: 61 },
    ],
    durationSeconds: 79,
    published: "2026-12-02T21:17:18Z",
  },
  {
    slug: "fixed-assets",
    youtubeId: "tfh-UYsUW8Y",
    order: 14,
    category: "Inventory & assets",
    title: "Fixed asset register and automatic depreciation in Ailegr",
    navTitle: "Fixed assets",
    summary:
      "Track equipment, vehicles and computers in the fixed asset register, and let straight-line depreciation post itself at every month end.",
    chapters: [
      { title: "Intro", start: 0 },
      { title: "Add a fixed asset", start: 10 },
      { title: "Record the purchase", start: 33 },
      { title: "Depreciation schedule", start: 49 },
      { title: "Register overview and recap", start: 67 },
    ],
    durationSeconds: 89,
    published: "2026-12-02T21:19:39Z",
  },
];

/** Every video in series order (category, then order). */
export function orderedHelpVideos() {
  const rank = (v: HelpVideo) => HELP_CATEGORIES.indexOf(v.category) * 1000 + v.order;
  return [...helpVideos].sort((a, b) => rank(a) - rank(b));
}

/** Videos grouped by category, in series order. */
export function helpCategories() {
  const groups = new Map<string, HelpVideo[]>();
  for (const v of orderedHelpVideos()) groups.set(v.category, [...(groups.get(v.category) ?? []), v]);
  return [...groups].map(([name, videos]) => ({ name, videos }));
}

/** 1-based lesson number in the series. */
export const lessonNumber = (slug: string) => orderedHelpVideos().findIndex((v) => v.slug === slug) + 1;

export const formatDuration = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
/** ISO 8601 duration for structured data, e.g. PT1M12S. */
export const isoDuration = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;
export const thumbnailUrl = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
export const HELP_BASE = "/resources/help-demos";
