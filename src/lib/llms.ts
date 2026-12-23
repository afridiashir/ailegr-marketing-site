/**
 * Builds /llms.txt and /llms-full.txt (https://llmstxt.org) from the same content
 * the site renders, so they stay in sync with pricing, FAQs and tutorials.
 */

import { BILLS_BY_EMAIL_PATH, billsByEmailSummary } from "@/content/bills-by-email";
import { HELP_BASE, helpCategories, formatDuration } from "@/content/help";
import { helpArticles } from "@/content/help-articles";
import { APP_URL, comingSoon, faqs, includedInEveryPlan, plans, price, SIGN_UP_URL, SITE_URL, YEARLY_SAVING } from "@/content/site";

const summary =
  "Ailegr is AI-powered accounting software for small and growing businesses, and for bookkeepers who manage several companies. It is real double-entry bookkeeping (invoices, bills, expenses, banking, inventory, fixed assets and reports) with an AI assistant that answers questions about your books and drafts the bookkeeping for you. Nothing posts until a person approves it.";

const keyFacts = [
  "The AI never posts on its own: every change is a draft on an approval card that you can edit, then approve or reject. Permissions follow your role.",
  "Ask the AI assistant in plain English: profit and loss, cash forecast, who owes you money, bills due, comparisons between periods.",
  "Smart Scan reads receipts, bills and invoices (PDF or photo) and fills in the expense or bill.",
  "Bills by email: each company gets its own address; vendors email invoices to it; senders are checked (trusted senders, SPF/DKIM/DMARC); AI reads each invoice and credit note, checks the math, duplicates and red flags, and drafts the bill for a person to post.",
  "Bank and card reconciliation, import rules and AI categorisation of bank statement imports.",
  "Invoices with Pay Now links (card and ACH), custom invoice branding, and automatic overdue reminders.",
  "Inventory with FIFO costing; fixed asset register with automatic monthly straight-line depreciation.",
  "Reports: profit and loss, balance sheet, cash flow, trial balance, general ledger, receivables and payables aging, and more, exportable to PDF and CSV.",
  "Multiple companies under one login; Owner, Admin and Member roles; two-step sign-in; audit log; backups every 3 hours.",
];

function pricingLines() {
  return [
    ...plans.map(
      (p) =>
        `- ${p.name}: ${price(p.monthly)}/month or ${price(p.yearly)}/year (save ${YEARLY_SAVING}). ${p.credits.toLocaleString("en-US")} AI credits per month, ${p.usersIncluded} ${p.usersIncluded === 1 ? "user" : "users"} included, extra users ${price(p.extraUser)}/month each. ${p.tagline}`,
    ),
    `- Every plan includes every AI feature: ${includedInEveryPlan.join("; ")}.`,
    `- Coming soon: ${comingSoon.join(", ")}.`,
    `- Free trial on every plan: ${SIGN_UP_URL}`,
  ];
}

function tutorialLinks() {
  return helpCategories().flatMap((g) => [
    `### ${g.name}`,
    ...g.videos.map((v) => `- [${v.navTitle}](${SITE_URL}${HELP_BASE}/${v.slug}): ${v.summary} (${formatDuration(v.durationSeconds)} video with a written guide)`),
    "",
  ]);
}

export function buildLlmsTxt() {
  return [
    "# Ailegr",
    "",
    `> ${summary}`,
    "",
    "## Key facts",
    ...keyFacts.map((f) => `- ${f}`),
    "",
    "## Pricing",
    ...pricingLines(),
    "",
    "## Main pages",
    `- [Home](${SITE_URL}/): product overview, AI assistant demo, features, security, pricing and FAQ`,
    `- [Pricing](${SITE_URL}/#pricing): plans, AI credits and what every plan includes`,
    `- [Bills by email](${SITE_URL}${BILLS_BY_EMAIL_PATH}): ${billsByEmailSummary}`,
    `- [Help & demos](${SITE_URL}${HELP_BASE}): step-by-step video tutorials with written guides`,
    `- [Contact](${SITE_URL}/#contact): contact form for sales and support questions`,
    `- [Sign up](${SIGN_UP_URL}) and [sign in](${APP_URL}/sign-in) to the Ailegr app`,
    "",
    "## Tutorials",
    ...tutorialLinks(),
    "## Optional",
    `- [Full text](${SITE_URL}/llms-full.txt): this file plus the FAQ and every tutorial's written guide`,
    `- [YouTube channel](https://www.youtube.com/@AiLegr): all Ailegr video tutorials`,
    "",
  ].join("\n");
}

export function buildLlmsFullTxt() {
  const guides = helpCategories().flatMap((g) =>
    g.videos.flatMap((v) => {
      const a = helpArticles[v.slug];
      const lines = [`## ${v.title}`, "", `URL: ${SITE_URL}${HELP_BASE}/${v.slug}`, `Video: https://www.youtube.com/watch?v=${v.youtubeId} (${formatDuration(v.durationSeconds)})`, "", v.summary, ""];
      if (!a) return lines;
      return [
        ...lines,
        a.intro,
        "",
        "Before you start:",
        ...a.beforeYouStart.map((b) => `- ${b}`),
        "",
        ...a.steps.flatMap((s, i) => [
          `### Step ${i + 1}: ${s.title}`,
          ...s.body,
          ...(s.fields ?? []).map((f) => `- ${f.label}${f.required ? " (required)" : ""}: ${f.detail}`),
          ...(s.tip ? [`Tip: ${s.tip}`] : []),
          "",
        ]),
        `Next: ${a.afterwards}`,
        "",
        "Questions:",
        ...a.faqs.flatMap((f) => [`- Q: ${f.q}`, `  A: ${f.a}`]),
        "",
      ];
    }),
  );

  return [
    buildLlmsTxt(),
    "# Frequently asked questions",
    "",
    ...faqs.flatMap((f) => [`## ${f.q}`, f.a, ""]),
    "# Tutorial guides",
    "",
    ...guides,
  ].join("\n");
}
