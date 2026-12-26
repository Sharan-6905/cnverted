import { CompanyPage } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { PageSchema, personSchema } from "@/components/json-ld";
import { PersonLinks } from "@/components/person-links";
import { pageMetadata } from "@/lib/seo";
import { MOMENTS } from "@/lib/moments";
import { TEAM } from "@/lib/team";

const PAGE = {
  title: "Cnvrted Team | Founders Dhruv Pradeep & Kailas Krsna",
  description:
    "Meet the team behind Cnvrted and Memularity in Bengaluru: co-founders Dhruv Pradeep (CEO) and Kailas Krsna (CTO), with engineering, design and marketing.",
  path: "/team",
};

export const metadata = pageMetadata(PAGE);

const collage = (
  <ul className="collage wall">
    {MOMENTS.map((photo) => (
      <li key={photo.src}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...photo} alt={photo.alt} />
      </li>
    ))}
  </ul>
);

export default function Team() {
  return (
    <CompanyPage collage={collage}>
      <PageSchema
        page={PAGE}
        type="AboutPage"
        photos={MOMENTS}
        trail={[["Team", "/team"]]}
        more={{ mentions: TEAM.filter((person) => !person.left).map(personSchema) }}
      />
      <h1>
        <Ink seed={3}>The team</Ink>
      </h1>
      <ul className="people">
        {TEAM.map((person, i) => {
          const Label = person.left ? "s" : "span";
          return (
            <li key={person.name}>
              <Label>
                <Ink seed={i * 3}>{`${person.name}, ${person.role}`}</Ink>
              </Label>
              <PersonLinks person={person} seed={i} />
            </li>
          );
        })}
      </ul>
    </CompanyPage>
  );
}
