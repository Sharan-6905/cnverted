import { Sheet } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { CREATORS, POSTS } from "@/lib/creators";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Creators | Cnvrted",
  description: "The creators who helped Cnvrted grow, and what they made.",
  path: "/creators",
});

export default function Creators() {
  return (
    <Sheet>
      <main className="book">
        <h1>
          <Ink seed={2}>Creators</Ink>
        </h1>
        <p>
          <Ink seed={5}>The creators who helped Cnvrted grow. Tap one to watch.</Ink>
        </p>

        <ul className="reels">
          {CREATORS.map((creator, i) => (
            <li key={creator.href}>
              <a href={creator.href}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" {...creator.cover} alt={creator.cover.alt} />
                <Ink seed={i * 3}>{creator.name}</Ink>
              </a>
              <p>
                <Ink seed={i * 5}>{creator.title}</Ink>
              </p>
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
