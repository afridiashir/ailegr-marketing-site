import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // YouTube video descriptions link to ailegr.com/demo; send those visitors to the contact form.
      { source: "/demo", destination: "/#contact", permanent: false },
      { source: "/resources", destination: "/resources/help-demos", permanent: false },
    ];
  },
  images: {
    // YouTube video thumbnails on the Help & demos pages.
    remotePatterns: [new URL("https://i.ytimg.com/vi/**")],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
