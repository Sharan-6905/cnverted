import type { Metadata } from "next";

export const SITE_URL = "https://www.cnvrted.com";
export const SITE_TITLE = "Cnvrted Private Limited";
export const SITE_DESCRIPTION =
  "Cnvrted Private Limited is a software company in Bengaluru, India, and the company behind Memularity.";
export const SOCIAL_IMAGE = { url: "/cnvrted-logo.png", width: 512, height: 361, alt: "Cnvrted" };

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

/** Keep search snippets, canonical URLs and social previews in sync per page. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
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
    twitter: { card: "summary", title, description },
  };
}
