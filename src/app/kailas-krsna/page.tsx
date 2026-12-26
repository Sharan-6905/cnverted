import { CompanyPage } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { Breadcrumbs, JsonLd, personSchema } from "@/components/json-ld";
import { Signature } from "@/components/signature";
import { pageMetadata } from "@/lib/seo";
import { KAILAS } from "@/lib/team";

export const metadata = pageMetadata({
  title: "Kailas Krsna | Co-founder & CTO of Cnvrted",
  description:
    "Kailas Krsna is the co-founder and CTO of Cnvrted in Bengaluru. From RC planes to AI, now running the tech behind Memularity. Email, LinkedIn and X.",
  path: "/kailas-krsna",
});

const PHOTO = {
  src: "/kailas-krsna.webp",
  srcSet: "/kailas-krsna-480.webp 480w, /kailas-krsna.webp 632w",
  sizes: "(max-width: 700px) 20vh, 34vw",
  alt: "Kailas Krsna drawing a plan on a whiteboard",
  width: 632,
  height: 790,
};

export default function Kailas() {
  return (
    <CompanyPage photo={PHOTO}>
      <JsonLd data={{ "@type": "ProfilePage", mainEntity: personSchema(KAILAS) }} />
      <Breadcrumbs
        trail={[
          ["Team", "/team"],
          ["Kailas Krsna", "/kailas-krsna"],
        ]}
      />
      <h1>
        <Ink seed={5}>Hello, I’m Kailas Krsna.</Ink>
      </h1>
      <p>
        <Ink seed={1}>
          I’ve always wanted to fly. In school I built RC planes. Most of them flew
          beautifully, for about four seconds.
        </Ink>
      </p>
      <p>
        <Ink seed={6}>
          Then I swapped propellers for prompts. Now I run the tech side of Cnvrted and
          Memularity, which crash a lot less than my planes did. Mostly.
        </Ink>
      </p>
      <p>
        <Ink seed={3}>The flying dream is still alive. Just waiting on the taxiway.</Ink>
      </p>
      <Signature person={KAILAS} />
    </CompanyPage>
  );
}
