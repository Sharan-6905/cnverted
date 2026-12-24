import { COMPANY, CompanyPage } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact | Cnvrted",
  description: "How to reach Cnvrted Private Limited.",
  path: "/contact",
});

const LAKE = {
  src: "/lake.webp",
  srcSet: "/lake-640.webp 640w, /lake.webp 1024w",
  sizes: "(max-width: 700px) 60vw, 34vw",
  alt: "Two people sitting side by side at the end of a stone jetty, facing a lake covered in green leaves and purple flowers",
  width: 1024,
  height: 768,
};

const FOUNDERS = [
  {
    name: "Dhruv",
    email: "dhruv@cnvrted.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/dhruvprad/" },
      { label: "X", href: "https://x.com/dhruvprad" },
      { label: "Website", href: "https://dhruvpradeep.in/" },
    ],
  },
  {
    name: "Kailas",
    email: "kailas@cnvrted.com",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kailaskrsna/" },
      { label: "X", href: "https://x.com/kailaskrsna" },
    ],
  },
];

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
            {person.links.map((link, n) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={`${link.label}, ${person.name}`}
              >
                <Ink seed={i + n + 2}>{link.label}</Ink>
              </a>
            ))}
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
