import { CirclePlay, Clock } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HelpCta } from "@/components/help/help-cta";
import { socialMeta } from "@/lib/seo";
import { formatDuration, HELP_BASE, helpCategories, helpVideos, lessonNumber, thumbnailUrl, YOUTUBE_CHANNEL_URL } from "@/content/help";

const description =
  "Step-by-step Ailegr video tutorials with written guides: invoicing, bills and expenses, bank reconciliation, journal entries, inventory, fixed assets and the AI assistant.";

export const metadata: Metadata = {
  title: "Help & demos: video tutorials",
  description,
  alternates: { canonical: HELP_BASE },
  ...socialMeta({ title: "Help & demos: Ailegr video tutorials", description, path: HELP_BASE }),
};

export default function HelpIndex() {
  const totalMinutes = Math.round(helpVideos.reduce((s, v) => s + v.durationSeconds, 0) / 60);

  return (
    <div className="space-y-12">
      <header>
        <p className="text-sm font-medium text-brand">Resources</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-[42px] sm:leading-[1.1]">Help &amp; demos</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
          Short, step-by-step videos for everything in Ailegr, from creating your account and sending your first invoice to
          bank reconciliation, inventory and fixed assets. Each comes with a written guide.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs text-muted">
          <span className="rounded-full border border-border bg-white px-3 py-1">{helpVideos.length} videos</span>
          <span className="rounded-full border border-border bg-white px-3 py-1">About {totalMinutes} minutes in total</span>
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border bg-white px-3 py-1 transition-colors hover:border-brand/40 hover:text-foreground"
          >
            Watch on YouTube →
          </a>
        </div>
      </header>

      {helpCategories().map((g) => (
        <section key={g.name} aria-labelledby={`cat-${g.name}`}>
          <h2 id={`cat-${g.name}`} className="text-lg font-semibold">
            {g.name}
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {g.videos.map((v) => (
              <li key={v.slug}>
                <Link
                  href={`${HELP_BASE}/${v.slug}`}
                  className="group block h-full overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_50px_-28px_rgba(4,60,40,0.45)]"
                >
                  <div className="relative aspect-video overflow-hidden bg-black">
                    <Image
                      src={thumbnailUrl(v.youtubeId)}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 bottom-3 flex items-center gap-1 rounded-md bg-black/75 px-1.5 py-0.5 text-[11px] font-medium text-white tabular-nums">
                      <Clock className="size-3" aria-hidden /> {formatDuration(v.durationSeconds)}
                    </span>
                    <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity group-hover:opacity-100">
                      <span className="grid size-14 place-items-center rounded-full bg-brand text-white shadow-lg">
                        <CirclePlay className="size-7" aria-hidden />
                      </span>
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-brand">Lesson {String(lessonNumber(v.slug)).padStart(2, "0")}</p>
                    <h3 className="mt-1 font-semibold group-hover:text-brand-ink">{v.navTitle}</h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{v.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <HelpCta />
    </div>
  );
}
