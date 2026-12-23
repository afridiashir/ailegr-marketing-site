import { ImageResponse } from "next/og";
import { OG_BACKGROUND, OgLogo } from "@/components/og/brand";

export const alt = "Ailegr Bills by email: vendors email bills, AI reads them, you post";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const points = ["Trusted senders only", "Forged mail caught", "AI reads every invoice", "Nothing posts on its own"];

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "white", background: OG_BACKGROUND }}>
        <OgLogo />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 30, color: "#a7f3d0", fontWeight: 600 }}>Bills by email</div>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1.05 }}>Vendors email the bills. AI reads them. You post.</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {points.map((p) => (
            <div key={p} style={{ display: "flex", padding: "8px 18px", borderRadius: 999, background: "rgba(255,255,255,0.14)", fontSize: 24, color: "white" }}>
              {p}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
