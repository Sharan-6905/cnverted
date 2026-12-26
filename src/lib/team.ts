export type Person = {
  name: string;
  /** For search engines, where the page only says the first name. */
  fullName?: string;
  role: string;
  /** Has left: name and role are struck through. */
  left?: boolean;
  links: { label: string; href: string }[];
};

const linkedin = (id: string) => ({
  label: "LinkedIn",
  href: `https://www.linkedin.com/in/${id}/`,
});
const x = (handle: string) => ({ label: "X", href: `https://x.com/${handle}` });

export const FOUNDERS: (Person & { email: string })[] = [
  {
    name: "Dhruv",
    fullName: "Dhruv Pradeep",
    role: "co-founder & CEO",
    email: "dhruv@cnvrted.com",
    links: [
      linkedin("dhruvprad"),
      x("dhruvprad"),
      { label: "Website", href: "https://dhruvpradeep.in/" },
    ],
  },
  {
    name: "Kailas",
    fullName: "Kailas Krsna",
    role: "co-founder & CTO",
    email: "kailas@cnvrted.com",
    links: [linkedin("kailaskrsna"), x("kailaskrsna")],
  },
];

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
