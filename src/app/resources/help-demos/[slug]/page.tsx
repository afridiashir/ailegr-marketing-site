import { ArrowLeft, ArrowRight, Clock, ExternalLink, ListOrdered } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HelpCta } from "@/components/help/help-cta";
import { YouTubePlayer } from "@/components/help/youtube-player";
import { formatDuration, HELP_BASE, helpVideos, isoDuration, thumbnailUrl } from "@/content/help";
import { SITE_URL } from "@/content/site";

const ordered = [...helpVideos].sort((a, b) => a.episode - b.episode);
const find = (slug: string) => ordered.find((v) => v.slug === slug);

export function generateStaticParams() {
  return ordered.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/help-demos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const v = find(slug);
  if (!v) return {};
  const url = `${HELP_BASE}/${v.slug}`;
  return {
    title: v.title.replace(/ in Ailegr$/, ""),
    description: v.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "video.other",
      url,
      title: v.title,
      description: v.summary,
      images: [{ url: thumbnailUrl(v.youtubeId), width: 1280, height: 720 }],
      videos: [{ url: `https://www.youtube.com/watch?v=${v.youtubeId}` }],
    },
    twitter: { card: "summary_large_image", title: v.title, description: v.summary, images: [thumbnailUrl(v.youtubeId)] },
  };
}

export default async function HelpVideoPage({ params }: PageProps<"/resources/help-demos/[slug]">) {
  const { slug } = await params;
  const v = find(slug);
  if (!v) notFound();

  const i = ordered.indexOf(v);
  const prev = ordered[i - 1];
  const next = ordered[i + 1];
  const watchUrl = `https://www.youtube.com/watch?v=${v.youtubeId}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.summary,
    thumbnailUrl: [thumbnailUrl(v.youtubeId)],
    uploadDate: v.published,
    duration: isoDuration(v.durationSeconds),
    embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
    contentUrl: watchUrl,
    url: `${SITE_URL}${HELP_BASE}/${v.slug}`,
    publisher: { "@type": "Organization", name: "Ailegr", url: SITE_URL },
  };

  return (
    <article className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <header>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          <Link href={HELP_BASE} className="hover:text-foreground">
            Help &amp; demos
          </Link>
          <span aria-hidden>/</span>
          <span>{v.category}</span>
        </nav>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-[40px] sm:leading-[1.12]">{v.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="rounded-full bg-brand-soft px-2.5 py-1 font-medium text-brand-ink">
            Lesson {v.episode} of {ordered.length}
          </span>
          <span className="flex items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1">
            <Clock className="size-3.5" aria-hidden /> {formatDuration(v.durationSeconds)}
          </span>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1 transition-colors hover:border-brand/40 hover:text-foreground"
          >
            Watch on YouTube <ExternalLink className="size-3" aria-hidden />
          </a>
        </div>
      </header>

      <YouTubePlayer id={v.youtubeId} title={v.title} />

      <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section>
          <h2 className="text-lg font-semibold">About this video</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{v.summary}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Ailegr is AI-driven accounting software built on real double-entry foundations. Ask questions, give instructions,
            and review everything before it posts, so you stay in control.
          </p>
        </section>

        <section className="rounded-2xl border border-border bg-white p-5">
          <h2 className="flex items-center gap-2 font-semibold">
            <ListOrdered className="size-4 text-brand" aria-hidden /> In this video
          </h2>
          <ol className="mt-3 space-y-2">
            {v.steps.map((step, n) => (
              <li key={step} className="flex items-center gap-3 text-sm">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-semibold text-brand tabular-nums">
                  {n + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <nav aria-label="More lessons" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`${HELP_BASE}/${prev.slug}`}
            className="group rounded-2xl border border-border bg-white p-4 transition-colors hover:border-brand/40"
          >
            <span className="flex items-center gap-1 text-xs text-muted">
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden /> Previous lesson
            </span>
            <span className="mt-1 block font-medium">{prev.navTitle}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link
            href={`${HELP_BASE}/${next.slug}`}
            className="group rounded-2xl border border-border bg-white p-4 text-right transition-colors hover:border-brand/40"
          >
            <span className="flex items-center justify-end gap-1 text-xs text-muted">
              Next lesson <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
            <span className="mt-1 block font-medium">{next.navTitle}</span>
          </Link>
        )}
      </nav>

      <HelpCta />
    </article>
  );
}
