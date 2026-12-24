import { CompanyPage } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { PersonLinks } from "@/components/person-links";
import { pageMetadata } from "@/lib/seo";
import { TEAM } from "@/lib/team";

export const metadata = pageMetadata({
  title: "Team | Cnvrted",
  description: "The people behind Cnvrted, now building Memularity.",
  path: "/team",
});

const PHOTO = {
  src: "/team.webp",
  srcSet: "/team-640.webp 640w, /team.webp 1024w",
  sizes: "(max-width: 700px) 60vw, 34vw",
  alt: "Four of the team smiling around a meeting table covered in laptops",
  width: 1024,
  height: 768,
};

export default function Team() {
  return (
    <CompanyPage photo={PHOTO}>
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
