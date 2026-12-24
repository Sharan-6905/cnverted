import { COMPANY, CompanyPage, LAKE } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { PersonLinks } from "@/components/person-links";
import { pageMetadata } from "@/lib/seo";
import { FOUNDERS } from "@/lib/team";

export const metadata = pageMetadata({
  title: "Contact | Cnvrted",
  description: "How to reach Cnvrted Private Limited.",
  path: "/contact",
});

export default function Contact() {
  return (
    <CompanyPage photo={LAKE}>
      <h1 className="sr-only">Contact</h1>
      <p>
        <Ink>Email us at</Ink>{" "}
        <a href={`mailto:${COMPANY.email}`}>
          <Ink seed={6}>{COMPANY.email}</Ink>
        </a>
      </p>
      <p>
        <Ink seed={3}>
          You can also reach out to Dhruv and Kailas, co-founders of Cnvrted.
        </Ink>
      </p>
      <ul className="people">
        {FOUNDERS.map((person, i) => (
          <li key={person.name}>
            <span>
              <Ink seed={i}>{`${person.name}:`}</Ink>
            </span>
            <a href={`mailto:${person.email}`}>
              <Ink seed={i + 5}>{person.email}</Ink>
            </a>
            <PersonLinks person={person} seed={i} />
          </li>
        ))}
      </ul>
      <p>
        <Ink seed={4}>For help with Memularity, visit</Ink>{" "}
        <a href="https://memularity.com">
          <Ink seed={2}>memularity.com</Ink>
        </a>
      </p>
      <p>
        <Ink seed={9}>Or send us a letter! The address is below.</Ink>
      </p>
    </CompanyPage>
  );
}
