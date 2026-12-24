import Link from "next/link";
import { CompanyPage } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Scrapbook | Cnvrted",
  description:
    "Things we kept from building Cnvrted, starting with the creators who helped it grow.",
  path: "/scrapbook",
});

const PHOTO = {
  src: "/meeting-room.webp",
  srcSet: "/meeting-room-640.webp 640w, /meeting-room.webp 1120w",
  sizes: "(max-width: 700px) 60vw, 34vw",
  alt: "Two people working at laptops in a small meeting room, in front of a big screen",
  width: 1120,
  height: 630,
};

// Each entry is a page of its own. Add the next one here.
const PAGES = [{ name: "Creators", about: "who helped Cnvrted grow", href: "/creators" }];

export default function Scrapbook() {
  return (
    <CompanyPage photo={PHOTO}>
      <h1>
        <Ink seed={2}>Scrapbook</Ink>
      </h1>
      <ul className="people">
        {PAGES.map((page, i) => (
          <li key={page.href}>
            <Link href={page.href}>
              <Ink seed={i * 3 + 1}>{page.name}</Ink>
            </Link>
            <span>
              <Ink seed={i * 3}>{page.about}</Ink>
            </span>
          </li>
        ))}
      </ul>
    </CompanyPage>
  );
}
