/** Shared pieces for generated share images (next/og). Inline styles only. */

export const BOLT_PATH =
  "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z";

export const OG_BACKGROUND = "linear-gradient(135deg, #064e3b 0%, #047857 55%, #10b981 100%)";

export function OgLogo({ size = 56 }: { size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.25,
          background: "#d1fae5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
          <path d={BOLT_PATH} />
        </svg>
      </div>
      <div style={{ display: "flex", fontSize: size * 0.72, fontWeight: 700, color: "white" }}>
        <span style={{ color: "#6ee7b7" }}>Ai</span>legr
      </div>
    </div>
  );
}
