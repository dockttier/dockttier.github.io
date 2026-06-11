import type { NextConfig } from "next";

// `NEXT_OUTPUT=export` produces a fully static site in `out/` for GitHub Pages.
// Without it, we keep the standalone server output used by the Docker image.
const isExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  output: isExport ? "export" : "standalone",
  images: {
    // GitHub Pages has no image optimization server, so serve images as-is.
    unoptimized: isExport,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "@react-three/drei"],
  },
  // Security headers apply to the server/standalone build. Static export hosts
  // (like GitHub Pages) set headers at the CDN layer, so we skip them there.
  ...(isExport
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "DENY" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                {
                  key: "Permissions-Policy",
                  value: "camera=(), microphone=(), geolocation=()",
                },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
