import type { NextConfig } from "next";

// Static CSP (no nonce): a per-request nonce would make every page dynamic and defeat Cache Components.
// Next streams inline bootstrap scripts, so script-src keeps 'unsafe-inline' but only same-origin script files load.
const scriptSrc = ["'self'", "'unsafe-inline'", "https://va.vercel-scripts.com"];
// next dev uses eval for debugging. Production responses stay without it.
if (process.env.NODE_ENV !== "production") scriptSrc.push("'unsafe-eval'");
const CSP = [
  "default-src 'self'",
  `script-src ${scriptSrc.join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://va.vercel-scripts.com",
  "media-src 'self' blob: https://*.public.blob.vercel-storage.com",
  "frame-src 'self' https://www.youtube-nocookie.com https://www.google.com https://maps.google.com https://calendar.google.com",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  /* config options here */
  // Admin cover uploads go through a Server Action (covers are capped at 5 MB).
  experimental: { serverActions: { bodySizeLimit: "6mb" }, globalNotFound: true, inlineCss: true },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com", pathname: "/covers/**" },
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com", pathname: "/shop/**" },
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560, 3440, 3840],
    qualities: [75, 90, 95],
  },
  // Baseline hardening for every response.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
          { key: "Content-Security-Policy", value: CSP },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/markdown; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600" },
          { key: "X-Robots-Tag", value: "all" },
        ],
      },
      {
        source: "/.well-known/ard.json",
        headers: [
          { key: "Content-Type", value: "application/json; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
      {
        source: "/.well-known/ai-catalog.json",
        headers: [
          { key: "Content-Type", value: "application/json; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
    ];
  },
  // The old /work pages were replaced by /projects (website concepts map to the websites category).
  async rewrites() {
    return [{ source: "/:key([a-fA-F0-9]{8,128})\\.txt", destination: "/api/indexnow-key/:key" }];
  },
  async redirects() {
    return [
      { source: "/work", destination: "/projects", permanent: true },
      { source: "/work/:slug", destination: "/projects/websites", permanent: true },
      { source: "/en/work", destination: "/en/projects", permanent: true },
      // Webapp category lives on its service page; /projects/webapps/agenda-easy stays.
      { source: "/projects/webapps", destination: "/services/webapp", permanent: true },
      { source: "/en/projects/webapps", destination: "/en/services/webapp", permanent: true },
      // The "Mockup realistici" placeholder category was replaced by the managed security service.
      { source: "/projects/commercial-mockups", destination: "/services/web-security", permanent: true },
      { source: "/en/projects/commercial-mockups", destination: "/en/services/web-security", permanent: true },
      { source: "/projects/web-security", destination: "/services/web-security", permanent: true },
      { source: "/en/projects/web-security", destination: "/en/services/web-security", permanent: true },
      { source: "/en/work/:slug", destination: "/en/projects/websites", permanent: true },
      // OMAMA Social Hotel left the showcase; its slot went to the Valli & Associati demo.
      { source: "/projects/websites/omama", destination: "/projects/websites/valli-associati", permanent: true },
      { source: "/:lang(en|de|fr)/projects/websites/omama", destination: "/:lang/projects/websites/valli-associati", permanent: true },
      // The Studio page was removed; the home has no about section, so send it home.
      { source: "/about", destination: "/", permanent: true },
      { source: "/en/about", destination: "/en", permanent: true },
      // Admin IA: Social lives in Settings, Media and the journal editor live under Journal.
      { source: "/admin/social", destination: "/admin/settings/sito", permanent: true },
      { source: "/admin/media", destination: "/admin/journal/media", permanent: true },
      { source: "/admin/posts/new", destination: "/admin/journal/new", permanent: true },
    ];
  },
  // Mail libraries use Node sockets/streams; keep them out of the bundle.
  serverExternalPackages: ["imapflow", "nodemailer", "mailparser"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      "*": {
        condition: { path: /(?:^|\/)polyfill-module\.js$/ },
        loaders: ["./lib/empty-polyfill-loader.cjs"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
