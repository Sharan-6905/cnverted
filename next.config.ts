import type { NextConfig } from "next";

/**
 * Sent on every response. The Content-Security-Policy is not here — it carries
 * a per-request nonce, so it is built in Proxy where the request exists.
 */
const SECURITY_HEADERS = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  async redirects() {
    // The product site that lived here closed in December 2026. Its old pages
    // (and any links or search results pointing at them) land on the one-pager.
    const OLD_SECTIONS = [
      "blog", "blogs", "book-demo", "careers", "case-studies", "creators",
      "customers", "early-access", "help-center", "join-slack", "learn",
      "new-home", "og-preview", "pricing", "product",
      "refund-policy", "why-cnvrted",
    ];
    return [
      { source: "/about.html", destination: "/", permanent: false },
      { source: "/about", destination: "/", permanent: false },
      { source: "/favicon.svg", destination: "/favicon.png", permanent: true },
      // Contact has the email for old account data and policy questions
      { source: "/data-deletion", destination: "/contact", permanent: false },
      { source: "/privacy", destination: "/contact", permanent: false },
      { source: "/terms", destination: "/contact", permanent: false },
      // /memory was a Memularity teaser; send it to the real thing
      { source: "/memory", destination: "https://memularity.com", permanent: false },
      { source: "/memory/:path*", destination: "https://memularity.com", permanent: false },
      ...OLD_SECTIONS.flatMap((section) => [
        { source: `/${section}`, destination: "/", permanent: true },
        { source: `/${section}/:path*`, destination: "/", permanent: true },
      ]),
    ];
  },
  images: {
    qualities: [60, 75, 95],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      {
        // Files in public/ default to max-age=0, so every visit re-checked ~30 images and videos. Their names
        // aren't hashed, so not immutable: a day fresh, then served stale while it revalidates. Rename a file
        // if a change must show up sooner.
        // (skips /_next/, which Next already serves immutable)
        source: "/:file((?!_next/).*\\.(?:png|jpe?g|webp|avif|gif|svg|ico|mp4|webm|woff2?))",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/indexnow-key.txt",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/downloads/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
