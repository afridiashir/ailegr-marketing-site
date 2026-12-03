import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ailegr: AI accounting & bookkeeping",
    short_name: "Ailegr",
    description: "AI-powered accounting software. Your books, done by AI. Approved by you.",
    start_url: "/",
    display: "browser",
    background_color: "#eef2f0",
    theme_color: "#059669",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
