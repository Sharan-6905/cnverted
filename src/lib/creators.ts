/**
 * Everything on /creators. To add something, append it to one of the lists:
 * pictures go in public/creators/ as WebP, 9:16.
 */

export type Picture = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

type Creator = { name: string; title: string; href: string; cover: Picture };
type Post = { name: string; where: string; quote: string; href: string };

const reel = (id: string) => `https://www.instagram.com/reel/${id}/`;
const cover = (file: string, alt: string): Picture => ({
  src: `/creators/${file}.webp`,
  width: 720,
  height: 1280,
  alt,
});

export const CREATORS: Creator[] = [
  {
    name: "@startkabir",
    title: "I got replies from 10 YC companies",
    href: reel("Df7GDPazkAZ"),
    cover: cover("startkabir-yc-replies", "@startkabir talking to the camera"),
  },
  {
    name: "@simranbuildss",
    title: "I use this platform called Cnvrted",
    href: reel("DfmpiI5OA3N"),
    cover: cover(
      "simranbuildss-cnvrted-leads",
      "@simranbuildss holding a microphone below the Cnvrted login screen",
    ),
  },
  {
    name: "@v.i.s.h.ai",
    title: "This tool gives you high-intent leads",
    href: reel("DfOjDLqzGKs"),
    cover: cover(
      "vishai-high-intent-leads",
      "@v.i.s.h.ai presenting a Cnvrted target list",
    ),
  },
  {
    name: "@v.i.s.h.ai",
    title: "AI tool for high quality leads",
    href: reel("DcWAc8Cz3bm"),
    cover: cover("vishai-ai-tool-quality-leads", "@v.i.s.h.ai below a Cnvrted lead list"),
  },
];

export const POSTS: Post[] = [
  {
    name: "Himanshu",
    where: "LinkedIn",
    quote:
      "Finding potential B2B customers is one thing. Knowing who’s actually ready to buy is another.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7526139225113686016",
  },
  {
    name: "Himanshu",
    where: "X",
    quote:
      "Finding B2B leads is easy. Finding companies that are actually ready to buy? That’s the real challenge.",
    href: "https://x.com/_HimanshuBuilds/status/2120378789620552102",
  },
];
