import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [new URL("https://res.cloudinary.com/da8ybzkit/**")],
  },
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  redirects: async () => [
    { source: "/entrar", destination: "/login", permanent: true },
    { source: "/entrar/codigo", destination: "/login/code", permanent: true },
    {
      source: "/panel/escanear",
      has: [{ type: "query", key: "accion", value: "sellar" }],
      destination: "/dashboard/scan?action=stamp",
      permanent: true,
    },
    {
      source: "/panel/escanear",
      has: [{ type: "query", key: "accion", value: "canjear" }],
      destination: "/dashboard/scan?action=redeem",
      permanent: true,
    },
    { source: "/panel/escanear", destination: "/dashboard/scan", permanent: true },
    { source: "/panel/clientes", destination: "/dashboard/customers", permanent: true },
    { source: "/panel/sellar/:passId", destination: "/dashboard/stamp/:passId", permanent: true },
    { source: "/panel/canjear/:passId", destination: "/dashboard/redeem/:passId", permanent: true },
    { source: "/panel", destination: "/dashboard", permanent: true },
  ],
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
