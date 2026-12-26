import { COMPANY } from "@/components/company-page";
import { absoluteUrl, type PageInfo, SITE_DESCRIPTION, SITE_URL } from "@/lib/seo";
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

export const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };

export function personSchema(person: Person) {
  return {
    "@type": "Person",
    ...(person.page && {
      "@id": `${absoluteUrl(person.page)}#person`,
      url: absoluteUrl(person.page),
      image: absoluteUrl(`${person.page}.webp`),
    }),
    name: person.fullName ?? person.name,
    ...(person.alsoKnownAs && { alternateName: person.alsoKnownAs }),
    jobTitle: person.role,
    worksFor: ORGANIZATION,
    ...(person.about && {
      description: person.about.description,
      knowsAbout: person.about.knowsAbout,
      homeLocation: { "@type": "Place", name: "Bengaluru, India" },
    }),
    sameAs: [...person.links.map((link) => link.href), ...(person.about?.profiles ?? [])],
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

type Picture = {
  src?: string | Blob;
  alt?: string;
  width?: number | string;
  height?: number | string;
};

/**
 * What a page is, the photos on it, and the trail Google shows above its result,
 * e.g. Cnvrted > Scrapbook > Creators. `more` adds facts only that page has.
 */
export function PageSchema({
  page,
  type = "WebPage",
  photos,
  trail = [],
  more,
}: {
  page: PageInfo;
  type?: string;
  photos: Picture[];
  trail?: [name: string, path: string][];
  more?: object;
}) {
  const url = absoluteUrl(page.path);
  const images = photos.map((photo) => ({
    "@type": "ImageObject",
    contentUrl: absoluteUrl(String(photo.src)),
    caption: photo.alt,
    width: photo.width,
    height: photo.height,
    creator: ORGANIZATION,
  }));
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [["Cnvrted", "/"], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": type,
            "@id": `${url}#page`,
            url,
            name: page.title,
            description: page.description,
            inLanguage: "en",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: ORGANIZATION,
            primaryImageOfPage: images[0],
            image: images,
            ...(trail.length > 0 && { breadcrumb: { "@id": breadcrumb["@id"] } }),
            ...more,
          },
          ...(trail.length > 0 ? [breadcrumb] : []),
        ],
      }}
    />
  );
}
