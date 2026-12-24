import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const UPDATED = "2026-12-24";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: UPDATED,
    priority: path === "" ? 1 : 0.5,
  }));
}
