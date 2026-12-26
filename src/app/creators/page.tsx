import { Sheet } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { PageSchema } from "@/components/json-ld";
import { CREATORS, POSTS } from "@/lib/creators";
import { pageMetadata } from "@/lib/seo";

const PAGE = {
  title: "Cnvrted Creators | Reels & Posts About Cnvrted AI",
  description:
    "Watch the Instagram reels and read the LinkedIn and X posts creators made about Cnvrted AI, from finding high-intent B2B leads to hot leads on WhatsApp.",
  path: "/creators",
};

export const metadata = pageMetadata(PAGE);

export default function Creators() {
  return (
    <Sheet>
      <PageSchema
        page={PAGE}
        type="CollectionPage"
        photos={CREATORS.map((creator) => creator.cover)}
        trail={[
          ["Scrapbook", "/scrapbook"],
          ["Creators", "/creators"],
        ]}
      />
      <main className="book">
        <h1>
          <Ink seed={2}>Creators</Ink>
        </h1>
        <p>
          <Ink seed={5}>The creators who helped Cnvrted grow. Tap one to watch.</Ink>
        </p>

        <ul className="collage">
          {CREATORS.map((creator, i) => (
            <li key={creator.href}>
              <a href={creator.href}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  loading={i < 4 ? "eager" : "lazy"}
                  {...creator.cover}
                  alt={creator.cover.alt}
                />
                <span className="slip">
                  {creator.name}
                  <span className="sr-only">: {creator.title}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <h2>
          <Ink seed={4}>Posts</Ink>
        </h2>
        <ul className="notes">
          {POSTS.map((post, i) => (
            <li key={post.href}>
              <blockquote>
                <Ink seed={i * 7}>{`“${post.quote}”`}</Ink>
              </blockquote>
              <a href={post.href}>
                <Ink seed={i + 2}>{`${post.name}, on ${post.where}`}</Ink>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </Sheet>
  );
}
