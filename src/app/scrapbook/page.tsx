import Link from "next/link";
import { CompanyPage } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { PageSchema } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";

const PAGE = {
  title: "Cnvrted Scrapbook | Things We Kept Along the Way",
  description:
    "Photos, people and moments from building Cnvrted, a Bengaluru startup now making Memularity. It starts with the creators who helped Cnvrted grow.",
  path: "/scrapbook",
};

export const metadata = pageMetadata(PAGE);

const PHOTO = {
  src: "/meeting-room.webp",
  srcSet: "/meeting-room-640.webp 640w, /meeting-room.webp 1120w",
  sizes: "(max-width: 700px) 60vw, 34vw",
  alt: "Two of the Cnvrted team working at laptops in a small meeting room, in front of a big screen",
  width: 1120,
  height: 630,
};

// Each entry is a page of its own. Add the next one here.
const PAGES = [{ name: "Creators", about: "who helped Cnvrted grow", href: "/creators" }];

export default function Scrapbook() {
  return (
    <CompanyPage photo={PHOTO}>
      <PageSchema
        page={PAGE}
        type="CollectionPage"
        photos={[PHOTO]}
        trail={[["Scrapbook", "/scrapbook"]]}
      />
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
