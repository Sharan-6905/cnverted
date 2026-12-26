import type { Metadata } from "next";

export const SITE_URL = "https://www.cnvrted.com";
export const SITE_TITLE = "Cnvrted | The Company Behind Memularity";
export const SITE_DESCRIPTION =
  "Cnvrted Private Limited is a Bengaluru startup building tech around the frontier. The team behind Cnvrted AI now makes Memularity, a memory layer for AI agents.";

/** The picture WhatsApp, LinkedIn, X and Slack show beside a link. */
export const SOCIAL_IMAGE = {
  url: "/cnvrted-share.jpg",
  width: 1200,
  height: 630,
  alt: "Cnvrted: building tech around the frontier, now making Memularity",
};

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

/** Keep search snippets, canonical URLs and social previews in sync per page. */
export type PageInfo = { title: string; description: string; path: string };

export function pageMetadata({ title, description, path }: PageInfo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      siteName: "Cnvrted",
      url: absoluteUrl(path),
      title,
      description,
      images: [SOCIAL_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SOCIAL_IMAGE] },
  };
}
