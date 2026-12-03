import { ImageResponse } from "next/og";
import { OG_BACKGROUND, OgLogo } from "@/components/og/brand";
import { HELP_CATEGORIES, helpVideos } from "@/content/help";

export const alt = "Ailegr Help & demos: step-by-step video tutorials";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const minutes = Math.round(helpVideos.reduce((s, v) => s + v.durationSeconds, 0) / 60);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "white", background: OG_BACKGROUND }}>
        <OgLogo />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 30, color: "#a7f3d0", fontWeight: 600 }}>Resources</div>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>Help &amp; demos</div>
          <div style={{ fontSize: 34, color: "#d1fae5" }}>
            {`${helpVideos.length} video tutorials with written guides · about ${minutes} minutes`}
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {HELP_CATEGORIES.map((c) => (
            <div key={c} style={{ display: "flex", padding: "8px 18px", borderRadius: 999, background: "rgba(255,255,255,0.14)", fontSize: 24, color: "white" }}>
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
