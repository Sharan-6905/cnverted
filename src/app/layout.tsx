import type { Metadata } from "next";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION, SOCIAL_IMAGE } from "@/lib/seo";
import { Inter, Schoolbell } from "next/font/google";
import { Remembering } from "@/components/remembering";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600"],
  preload: false,
});

// The handwriting on every page.
const hand = Schoolbell({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
});

// The CSP nonce is minted per request in Proxy, so pages have to render
// per request for Next to stamp it onto the inline bootstrap. Prerendered
// HTML would carry a stale nonce and every script would be blocked.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  authors: [{ name: "Cnvrted", url: SITE_URL }],
  creator: "Cnvrted",
  publisher: "Cnvrted",
  verification: { google: "a75IvLpxbTPDRrbkfayrxglnfwi7ukJnVAUkMWMiQ1k" },
  icons: {
    icon: [
      { url: "/favicon.ico?v=20261011", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon-brand-32.png?v=20261011", sizes: "32x32", type: "image/png" },
      { url: "/favicon-brand-48.png?v=20261011", sizes: "48x48", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=20261011",
    apple: { url: "/apple-touch-icon-brand.png", sizes: "180x180", type: "image/png" },
  },
  // titles, descriptions and share pictures come from each page: see lib/seo.ts
  openGraph: { siteName: "Cnvrted", images: [SOCIAL_IMAGE] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${hand.variable}`}
    >
      <body>
        {children}
        <Remembering />
      </body>
    </html>
  );
}
