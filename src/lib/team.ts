export type Person = {
  name: string;
  /** For search engines, where the page only says the first name. */
  fullName?: string;
  role: string;
  /** Another spelling people search for. */
  alsoKnownAs?: string;
  /** Has left: name and role are struck through. */
  left?: boolean;
  /** Their own page. Found through search only: nothing on the site links to it. */
  page?: string;
  links: { label: string; href: string }[];
};

const linkedin = (id: string) => ({
  label: "LinkedIn",
  href: `https://www.linkedin.com/in/${id}/`,
});
const x = (handle: string) => ({ label: "X", href: `https://x.com/${handle}` });

export type Founder = Person & { email: string };

export const DHRUV: Founder = {
  name: "Dhruv",
  fullName: "Dhruv Pradeep",
  role: "co-founder & CEO",
  page: "/dhruv-pradeep",
  email: "dhruv@cnvrted.com",
  links: [
    linkedin("dhruvprad"),
    x("dhruvprad"),
    { label: "Website", href: "https://dhruvpradeep.in/" },
  ],
};

export const KAILAS: Founder = {
  name: "Kailas",
  fullName: "Kailas Krsna",
  alsoKnownAs: "Kailas Krishna",
  role: "co-founder & CTO",
  page: "/kailas-krsna",
  email: "kailas@cnvrted.com",
  links: [linkedin("kailaskrsna"), x("kailaskrsna")],
};

export const FOUNDERS = [DHRUV, KAILAS];

export const TEAM: Person[] = [
  ...FOUNDERS,
  {
    name: "Praanesh Nair",
    role: "founding engineer",
    links: [linkedin("praanesh-nair"), x("compileartisan")],
  },
  {
    name: "Sharan",
    role: "ex founding engineer",
    left: true,
    links: [linkedin("sharan-s-6278b3360")],
  },
  {
    name: "Anupam Bagchi",
    role: "product designer",
    links: [linkedin("anupambagchi2"), x("Anupambagchi3")],
  },
  {
    name: "Pavana",
    role: "marketing intern",
    links: [linkedin("pavana-h-879616333"), x("pavanah22")],
  },
  {
    name: "Sanjushree",
    role: "frontend dev",
    links: [linkedin("sanjushree-rajan-1s9a0n2j0u5"), x("sanjxx19")],
  },
];
