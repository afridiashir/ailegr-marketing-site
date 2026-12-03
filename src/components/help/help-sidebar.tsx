"use client";

import { ChevronDown, CirclePlay, LayoutGrid, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { formatDuration, HELP_BASE, helpCategories, YOUTUBE_CHANNEL_URL } from "@/content/help";

/** Left-hand topic list. On small screens it collapses behind a "Topics" button. */
export function HelpSidebar() {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const q = query.trim().toLowerCase();
  const groups = helpCategories()
    .map((g) => ({ ...g, videos: g.videos.filter((v) => !q || `${v.navTitle} ${v.title} ${v.chapters.map((c) => c.title).join(" ")}`.toLowerCase().includes(q)) }))
    .filter((g) => g.videos.length);
  const current = helpCategories().flatMap((g) => g.videos).find((v) => pathname === `${HELP_BASE}/${v.slug}`);

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      {/* Mobile toggle */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-2xl border border-border bg-white px-4 py-3 text-left lg:hidden"
      >
        <span>
          <span className="block text-xs text-muted">Topics</span>
          <span className="block font-medium">{current ? current.navTitle : "All videos"}</span>
        </span>
        <ChevronDown className={`size-5 text-muted transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      <nav
        aria-label="Help topics"
        className={`${open ? "mt-3 block" : "hidden"} rounded-2xl border border-border bg-white p-3 lg:mt-0 lg:block`}
      >
        <label className="relative block">
          <span className="sr-only">Search topics</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics"
            className="w-full rounded-xl border border-border bg-surface-2 py-2 pr-3 pl-9 text-sm outline-none focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10"
          />
        </label>

        <Link
          href={HELP_BASE}
          onClick={() => setOpen(false)}
          aria-current={pathname === HELP_BASE ? "page" : undefined}
          className={`mt-3 flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors ${
            pathname === HELP_BASE ? "bg-brand-soft font-medium text-brand-ink" : "text-foreground/80 hover:bg-surface-2"
          }`}
        >
          <LayoutGrid className="size-4" aria-hidden /> All videos
        </Link>

        {groups.map((g) => (
          <div key={g.name} className="mt-4">
            <div className="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-muted uppercase">{g.name}</div>
            <ul className="space-y-0.5">
              {g.videos.map((v) => {
                const href = `${HELP_BASE}/${v.slug}`;
                const active = pathname === href;
                return (
                  <li key={v.slug}>
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors ${
                        active ? "bg-brand-soft font-medium text-brand-ink" : "text-foreground/80 hover:bg-surface-2"
                      }`}
                    >
                      <CirclePlay className={`mt-0.5 size-4 shrink-0 ${active ? "text-brand" : "text-muted group-hover:text-brand"}`} aria-hidden />
                      <span className="flex-1">{v.navTitle}</span>
                      <span className="mt-0.5 text-[11px] text-muted tabular-nums">{formatDuration(v.durationSeconds)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        {!groups.length && <p className="px-3 py-4 text-sm text-muted">No topics match “{query}”.</p>}

        <a
          href={YOUTUBE_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block rounded-xl border border-dashed border-border px-3 py-2.5 text-xs text-muted transition-colors hover:border-brand/40 hover:text-foreground"
        >
          More videos on our YouTube channel →
        </a>
      </nav>
    </aside>
  );
}
