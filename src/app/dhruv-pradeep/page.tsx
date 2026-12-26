import { CompanyPage } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { PageSchema, personSchema } from "@/components/json-ld";
import { Signature } from "@/components/signature";
import { pageMetadata } from "@/lib/seo";
import { DHRUV } from "@/lib/team";

const PAGE = {
  title: "Dhruv Pradeep | Co-founder & CEO of Cnvrted",
  description:
    "Dhruv Pradeep is the co-founder and CEO of Cnvrted, the Bengaluru startup building Memularity. Before that: Manipal for a semester, then marketing at Morphic.",
  path: "/dhruv-pradeep",
};

export const metadata = pageMetadata(PAGE);

const PHOTO = {
  src: "/dhruv-pradeep.webp",
  srcSet: "/dhruv-pradeep-480.webp 480w, /dhruv-pradeep.webp 960w",
  sizes: "(max-width: 700px) 20vh, 34vw",
  alt: "Dhruv Pradeep, co-founder and CEO of Cnvrted, smiling with arms crossed",
  width: 960,
  height: 1200,
};

export default function Dhruv() {
  return (
    <CompanyPage photo={PHOTO}>
      <PageSchema
        page={PAGE}
        type="ProfilePage"
        photos={[PHOTO]}
        trail={[
          ["Team", "/team"],
          ["Dhruv Pradeep", "/dhruv-pradeep"],
        ]}
        more={{ mainEntity: personSchema(DHRUV) }}
      />
      <h1>
        <Ink seed={2}>Hello, I’m Dhruv Pradeep.</Ink>
      </h1>
      <p>
        <Ink>
          Born and raised in Bangalore. I like building things, figuring stuff out and
          listening to good music.
        </Ink>
      </p>
      <p>
        <Ink seed={4}>
          I dropped out of Manipal after one semester, did marketing at Morphic, then
          started Cnvrted with Kailas. Now we’re building Memularity.
        </Ink>
      </p>
      <p>
        <Ink seed={8}>
          You’ll usually find me in a café around Indiranagar or Kammanahalli.
        </Ink>
      </p>
      <Signature person={DHRUV} />
    </CompanyPage>
  );
}
