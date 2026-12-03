import { ImageResponse } from "next/og";
import { OG_BACKGROUND, OgLogo } from "@/components/og/brand";
import { formatDuration, lessonNumber, orderedHelpVideos, thumbnailUrl } from "@/content/help";

export const alt = "Ailegr video tutorial";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return orderedHelpVideos().map((v) => ({ slug: v.slug }));
}

/** Share card for one tutorial: its title and lesson on the left, the video thumbnail on the right. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = orderedHelpVideos();
  const v = all.find((x) => x.slug === slug) ?? all[0];
  const title = v.title.replace(/ in Ailegr\b/, "").replace(/the Ailegr /, "the ");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 64, gap: 48, color: "white", background: OG_BACKGROUND }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <OgLogo size={48} />
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: 26, color: "#a7f3d0", fontWeight: 600 }}>
              {`Help & demos · ${v.category}`}
            </div>
            <div style={{ fontSize: title.length > 48 ? 50 : 60, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }}>{title}</div>
          </div>
          <div style={{ display: "flex", gap: 12, fontSize: 24 }}>
            <div style={{ display: "flex", padding: "8px 18px", borderRadius: 999, background: "white", color: "#064e3b", fontWeight: 700 }}>
              {`Lesson ${lessonNumber(v.slug)} of ${all.length}`}
            </div>
            <div style={{ display: "flex", padding: "8px 18px", borderRadius: 999, background: "rgba(255,255,255,0.16)" }}>{`▶ ${formatDuration(v.durationSeconds)}`}</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img tags */}
          <img
            src={thumbnailUrl(v.youtubeId)}
            width={480}
            height={270}
            alt=""
            style={{ borderRadius: 20, border: "4px solid rgba(255,255,255,0.35)", boxShadow: "0 30px 60px rgba(0,0,0,0.35)", objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
