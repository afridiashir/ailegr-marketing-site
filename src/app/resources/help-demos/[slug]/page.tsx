import { ArrowLeft, ArrowRight, Clock, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HelpArticleBody, HelpArticleToc } from "@/components/help/help-article";
import { HelpCta } from "@/components/help/help-cta";
import { YouTubePlayer } from "@/components/help/youtube-player";
import { formatDuration, HELP_BASE, isoDuration, orderedHelpVideos, thumbnailUrl } from "@/content/help";
import { helpArticles } from "@/content/help-articles";
import { SITE_URL } from "@/content/site";

const ordered = orderedHelpVideos();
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
    // The layout adds " | Ailegr", so drop the brand from the page's own title.
    title: v.title.replace(/ in Ailegr/, "").replace(/the Ailegr /, "the "),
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
  const article = helpArticles[v.slug];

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
            Lesson {i + 1} of {ordered.length}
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

      {article ? (
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_240px]">
          <HelpArticleBody article={article} next={next ? { href: `${HELP_BASE}/${next.slug}`, title: `Next: ${next.navTitle}` } : undefined} />
          <div className="order-first xl:order-none">
            <HelpArticleToc article={article} />
          </div>
        </div>
      ) : (
        <section>
          <h2 className="text-lg font-semibold">About this video</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{v.summary}</p>
        </section>
      )}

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
