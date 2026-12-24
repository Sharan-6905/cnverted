/**
 * Everything on /creators. To add something, append it to one of the lists:
 * pictures go in public/creators/ as WebP, 9:16. A new reel also needs a spot in the
 * collage (.collage in globals.css).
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

/** Most watched first: the collage gives the first one the most room. */
export const CREATORS: Creator[] = [
  {
    name: "@v.i.s.h.ai",
    title: "AI tool for high quality leads",
    href: reel("DcWAc8Cz3bm"),
    cover: cover("vishai-ai-tool-quality-leads", "@v.i.s.h.ai below a Cnvrted lead list"),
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
    name: "@simranbuildss",
    title: "I use this platform called Cnvrted",
    href: reel("DfmpiI5OA3N"),
    cover: cover(
      "simranbuildss-cnvrted-leads",
      "@simranbuildss holding a microphone below the Cnvrted login screen",
    ),
  },
  {
    name: "@bohottej18",
    title: "You’re not getting deals because you’re late",
    href: reel("Dfzd25xBNQh"),
    // the reel is a wide shot between black bars, so only the shot is kept
    cover: {
      ...cover("bohottej18-late-deals", "@bohottej18 speaking into a microphone"),
      width: 640,
      height: 425,
    },
  },
  {
    name: "@startkabir",
    title: "I got replies from 10 YC companies",
    href: reel("Df7GDPazkAZ"),
    cover: cover("startkabir-yc-replies", "@startkabir talking to the camera"),
  },
  {
    name: "@your_gtm_guy",
    title: "Hot leads on your WhatsApp",
    href: reel("Dg655vyBEKZ"),
    cover: cover("your-gtm-guy-hot-leads", "@your_gtm_guy below the Cnvrted logo"),
  },
  {
    name: "@pulsetechcorp",
    title: "Find high-intent leads with AI",
    href: reel("Dc4f7YGDNNz"),
    cover: cover("pulsetechcorp-high-intent", "@pulsetechcorp smiling in a cap"),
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
