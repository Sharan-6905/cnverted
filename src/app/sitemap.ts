import type { MetadataRoute } from "next";
import { CREATORS } from "@/lib/creators";
import { MOMENTS } from "@/lib/moments";
import { absoluteUrl } from "@/lib/seo";

/**
 * Every page, with the photos on it so they can show up in image search.
 * `updated` is the day the page last really changed: Google stops trusting the
 * dates if they move without a reason.
 */
const PAGES: { path: string; updated: string; images: string[] }[] = [
  { path: "/", updated: "2026-12-26", images: ["/cnvrted-card.webp"] },
  {
    path: "/team",
    updated: "2026-12-26",
    images: MOMENTS.map((photo) => photo.src),
  },
  { path: "/dhruv-pradeep", updated: "2026-12-26", images: ["/dhruv-pradeep.webp"] },
  { path: "/kailas-krsna", updated: "2026-12-26", images: ["/kailas-krsna.webp"] },
  { path: "/contact", updated: "2026-12-26", images: ["/lake.webp"] },
  { path: "/scrapbook", updated: "2026-12-26", images: ["/meeting-room.webp"] },
  {
    path: "/creators",
    updated: "2026-12-26",
    images: CREATORS.map((creator) => creator.cover.src),
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, updated, images }) => ({
    url: absoluteUrl(path),
    lastModified: updated,
    images: images.map(absoluteUrl),
  }));
}
