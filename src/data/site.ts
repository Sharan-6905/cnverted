// Every fact on the site, in one place. Sources: www.cnvrted.com (all its pages) and memularity.com.
export const MEMULARITY = 'https://memularity.com';
export const EMAIL = 'work@cnvrted.com';
export const ADDRESS = ['#41, VJ Infinity, 2nd Cross, Doctors Layout', 'B. Channasandra, Bengaluru', 'Karnataka 560043, India'];
export const CIN = 'U62099KA2026PTC228823';
export const SOCIAL = [['LinkedIn', 'https://www.linkedin.com/company/cnvrted'], ['X', 'https://x.com/cnvrted']] as const;

// The photos are in public/. Not in public/team or public/creators: a folder with a page's name can hide the page on some hosts.
export interface Photo { src: string; w: number; h: number; alt: string; note?: string }
const photo = (path: string, w: number, h: number, alt: string, note?: string): Photo => ({ src: path, w, h, alt, note });

export type Link = [name: string, href: string];
export interface Person { name: string; role: string; links: Link[] }
export interface Founder extends Person { slug: string; email: string; photo: Photo; bio: string[]; title: string; description: string }
export const FOUNDERS: Founder[] = [
  {
    slug: 'dhruv-pradeep', name: 'Dhruv Pradeep', role: 'Co-founder & CEO', email: 'dhruv@cnvrted.com',
    links: [['LinkedIn', 'https://www.linkedin.com/in/dhruvprad/'], ['X', 'https://x.com/dhruvprad'], ['Website', 'https://dhruvpradeep.in/']],
    photo: photo('/dhruv-pradeep.webp', 960, 1200, 'Dhruv Pradeep, co-founder and CEO of Cnvrted, smiling with arms crossed'),
    bio: [
      'Born and raised in Bangalore. I like building things, figuring stuff out and listening to good music.',
      'I dropped out of Manipal after one semester, did marketing at Morphic, then started Cnvrted with Kailas. Now we’re building Memularity.',
      'You’ll usually find me in a café around Indiranagar or Kammanahalli.',
    ],
    title: 'Dhruv Pradeep | Co-founder & CEO of Cnvrted',
    description: 'Dhruv Pradeep is the co-founder and CEO of Cnvrted, the Bengaluru startup building Memularity. Before that: Manipal for a semester, then marketing at Morphic.',
  },
  {
    slug: 'kailas-krsna', name: 'Kailas Krsna', role: 'Co-founder & CTO', email: 'kailas@cnvrted.com',
    links: [['LinkedIn', 'https://www.linkedin.com/in/kailaskrsna/'], ['X', 'https://x.com/kailaskrsna']],
    photo: photo('/kailas-krsna.webp', 632, 790, 'Kailas Krsna, co-founder and CTO of Cnvrted, drawing a plan on a whiteboard'),
    bio: [
      'I’ve always wanted to fly. In school I built RC planes. Most of them flew beautifully, for about four seconds.',
      'Then I swapped propellers for prompts. Now I run the tech side of Cnvrted and Memularity, which crash a lot less than my planes did. Mostly.',
      'The flying dream is still alive. Just waiting on the taxiway.',
    ],
    title: 'Kailas Krsna (Kailas Krishna) | Co-founder & CTO, Cnvrted',
    description: 'Kailas Krsna (also spelled Kailas Krishna) is the co-founder and CTO of Cnvrted in Bengaluru. From RC planes to AI, he runs the tech behind Memularity.',
  },
];
export const TEAM: Person[] = [
  { name: 'Praanesh Nair', role: 'Founding engineer', links: [['LinkedIn', 'https://www.linkedin.com/in/praanesh-nair/'], ['X', 'https://x.com/compileartisan']] },
  { name: 'Anupam Bagchi', role: 'Product designer', links: [['LinkedIn', 'https://www.linkedin.com/in/anupambagchi2/'], ['X', 'https://x.com/Anupambagchi3']] },
  { name: 'Pavana', role: 'Marketing intern', links: [['LinkedIn', 'https://www.linkedin.com/in/pavana-h-879616333/'], ['X', 'https://x.com/pavanah22']] },
  { name: 'Sanjushree', role: 'Frontend dev', links: [['LinkedIn', 'https://www.linkedin.com/in/sanjushree-rajan-1s9a0n2j0u5/'], ['X', 'https://x.com/sanjxx19']] },
];
export const EARLIER = { name: 'Sharan', role: 'founding engineer', link: 'https://www.linkedin.com/in/sharan-s-6278b3360/' };

export const PHOTOS = {
  selfie: photo('/photos/team/street-selfie.webp', 960, 774, 'Three of the team smiling in a selfie at night, holding a Cnvrted Pvt. Ltd. folder', 'Three of us and the company folder'),
  table: photo('/photos/team.webp', 1024, 768, 'Four of the team smiling around a meeting table covered in laptops', 'Around the table'),
  todo: photo('/photos/team/to-do-board.webp', 640, 853, 'A Cnvrted to-do list on a whiteboard, and the old Cnvrted website open on a laptop', 'The to-do list, and the old website'),
  stickers: photo('/photos/team/sticker-desk.webp', 640, 853, 'Sheets of Cnvrted stickers spread over a desk with laptops and boxes of sweets', 'Stickers and sweets'),
  plan: photo('/photos/team/whiteboard-plan.webp', 640, 853, 'Someone standing in front of a whiteboard covered in product plans', 'Product plans'),
  down: photo('/photos/team/head-down.webp', 640, 853, 'Someone resting their head on a desk full of laptops, under a poster that says sometimes you win, sometimes you learn', 'Sometimes you win, sometimes you learn'),
  london: photo('/photos/team/london-room.webp', 640, 853, 'A small meeting room named London, its table covered in laptops and snacks', 'A room named London'),
  walk: photo('/photos/team/night-walk.webp', 640, 853, 'The shadows of two people walking down a tree-lined street at night', 'Night walk'),
  room: photo('/photos/team/meeting-room.webp', 640, 853, 'An empty meeting room with a Cnvrted to-do list on the whiteboard', 'An empty meeting room'),
  screen: photo('/meeting-room.webp', 1120, 630, 'Two of the team working at laptops in a small meeting room, in front of a big screen', 'In the meeting room'),
  lake: photo('/lake.webp', 1024, 768, 'Two people sitting side by side at the end of a stone jetty, facing a lake covered in green leaves and purple flowers', 'By the lake'),
  card: photo('/cnvrted-card.webp', 768, 1024, 'Two hands holding up a printed Cnvrted Pvt. Ltd. card on a street at night', 'Our card'),
};

export interface Reel { handle: string; title: string; href: string; photo: Photo }
const reel = (id: string, handle: string, title: string, file: string, alt: string, w = 720, h = 1280): Reel => ({ handle, title, href: `https://www.instagram.com/reel/${id}/`, photo: photo(`/photos/creators/${file}.webp`, w, h, alt) });
export const REELS: Reel[] = [
  reel('DcWAc8Cz3bm', 'v.i.s.h.ai', 'AI tool for high quality leads', 'vishai-ai-tool-quality-leads', '@v.i.s.h.ai below a Cnvrted lead list'),
  reel('DfOjDLqzGKs', 'v.i.s.h.ai', 'This tool gives you high-intent leads', 'vishai-high-intent-leads', '@v.i.s.h.ai presenting a Cnvrted target list'),
  reel('DfmpiI5OA3N', 'simranbuildss', 'I use this platform called Cnvrted', 'simranbuildss-cnvrted-leads', '@simranbuildss holding a microphone below the Cnvrted login screen'),
  reel('Df7GDPazkAZ', 'startkabir', 'I got replies from 10 YC companies', 'startkabir-yc-replies', '@startkabir talking to the camera'),
  reel('Dfzd25xBNQh', 'bohottej18', 'You’re not getting deals because you’re late', 'bohottej18-late-deals', '@bohottej18 speaking into a microphone', 640, 425),
  reel('Dg655vyBEKZ', 'your_gtm_guy', 'Hot leads on your WhatsApp', 'your-gtm-guy-hot-leads', '@your_gtm_guy below the Cnvrted logo'),
  reel('Dc4f7YGDNNz', 'pulsetechcorp', 'Find high-intent leads with AI', 'pulsetechcorp-high-intent', '@pulsetechcorp smiling in a cap'),
];
export const POSTS = [
  { quote: 'Finding potential B2B customers is one thing. Knowing who’s actually ready to buy is another.', by: 'Himanshu, on LinkedIn', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7526139225113686016' },
  { quote: 'Finding B2B leads is easy. Finding companies that are actually ready to buy? That’s the real challenge.', by: 'Himanshu, on X', href: 'https://x.com/_HimanshuBuilds/status/2120378789620552102' },
];
