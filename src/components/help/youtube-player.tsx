"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { formatDuration, thumbnailUrl } from "@/content/help";

const SEEK_EVENT = "help:seek";

/**
 * Lightweight YouTube embed: shows the thumbnail and only loads the YouTube player
 * when clicked (faster pages, no YouTube cookies until the visitor presses play).
 * <SeekButton> elsewhere on the page starts it at a given second.
 */
export function YouTubePlayer({ id, title }: { id: string; title: string }) {
  // null = not started; a number = playing from that second (bumped key restarts the iframe).
  const [start, setStart] = useState<{ at: number; n: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onSeek = (e: Event) => {
      const at = (e as CustomEvent<number>).detail;
      setStart((s) => ({ at, n: (s?.n ?? 0) + 1 }));
      box.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    window.addEventListener(SEEK_EVENT, onSeek);
    return () => window.removeEventListener(SEEK_EVENT, onSeek);
  }, []);

  return (
    <div
      ref={box}
      className="relative aspect-video scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-black shadow-[0_30px_70px_-35px_rgba(4,60,40,0.55)]"
    >
      {start ? (
        <iframe
          key={start.n}
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&start=${start.at}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setStart({ at: 0, n: 1 })} className="group absolute inset-0 size-full" aria-label={`Play video: ${title}`}>
          <Image
            src={thumbnailUrl(id)}
            alt=""
            fill
            sizes="(min-width: 1024px) 800px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            priority
          />
          <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />
          <span className="absolute top-1/2 left-1/2 grid size-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-[0_12px_40px_-8px_rgba(5,150,105,0.8)] ring-8 ring-white/25 transition-transform duration-300 group-hover:scale-110">
            <Play className="size-7 translate-x-0.5 fill-current" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}

/** Plays the page's video from `at` seconds. */
export function SeekButton({ at, label }: { at: number; label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(SEEK_EVENT, { detail: at }))}
      aria-label={`Watch ${label} in the video, from ${formatDuration(at)}`}
      className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-2 py-0.5 text-xs font-medium text-muted tabular-nums transition-colors hover:border-brand hover:text-brand"
    >
      <Play className="size-3 fill-current" aria-hidden /> {formatDuration(at)}
    </button>
  );
}
