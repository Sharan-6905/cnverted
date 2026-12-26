import { COMPANY } from "@/components/company-page";
import { absoluteUrl, SITE_DESCRIPTION, SITE_URL } from "@/lib/seo";
import { FOUNDERS, type Person } from "@/lib/team";

/** Facts for search engines, in schema.org's format. Nothing here is drawn on the page. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}

const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };

export function personSchema(person: Person) {
  return {
    "@type": "Person",
    ...(person.page && {
      "@id": `${absoluteUrl(person.page)}#person`,
      url: absoluteUrl(person.page),
      image: absoluteUrl(`${person.page}.webp`),
    }),
    name: person.fullName ?? person.name,
    jobTitle: person.role,
    worksFor: ORGANIZATION,
    sameAs: person.links.map((link) => link.href),
  };
}

/** On the home page: who we are, and the name Google should show for the site. */
export const COMPANY_SCHEMA = {
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Cnvrted",
      alternateName: ["Cnvrted AI", COMPANY.name],
      publisher: ORGANIZATION,
    },
    {
      "@type": "Organization",
      ...ORGANIZATION,
      name: "Cnvrted",
      legalName: COMPANY.name,
      alternateName: "Cnvrted AI",
      url: `${SITE_URL}/`,
      logo: absoluteUrl("/favicon.png"),
      image: absoluteUrl("/cnvrted-share.jpg"),
      description: SITE_DESCRIPTION,
      email: COMPANY.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "#41, VJ Infinity, 2nd Cross, Doctors Layout, B. Channasandra",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560043",
        addressCountry: "IN",
      },
      founder: FOUNDERS.map(personSchema),
      brand: { "@type": "Brand", name: "Memularity", url: "https://memularity.com/" },
      sameAs: ["https://www.linkedin.com/company/cnvrted", "https://x.com/cnvrted"],
    },
  ],
};

/** The trail Google shows above a result, e.g. Cnvrted > Scrapbook > Creators. */
export function Breadcrumbs({ trail }: { trail: [name: string, path: string][] }) {
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [["Cnvrted", "/"], ...trail].map(([name, path], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: absoluteUrl(path),
        })),
      }}
    />
  );
}
