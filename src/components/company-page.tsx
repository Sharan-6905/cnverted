import Link from "next/link";

export const COMPANY = {
  name: "Cnvrted Private Limited",
  email: "work@cnvrted.com",
  address: [
    "#41, VJ Infinity, 2nd Cross, Doctors Layout",
    "B. Channasandra, Bengaluru, Karnataka 560043, India",
  ],
};

const FOOTER_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

/** The one shell every page shares: logo, the page's text, then the footer. */
export function CompanyPage({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <header>
        <Link href="/" className="brand" aria-label="Cnvrted home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/crockedglass/logo-mark-color.webp" alt="" width={36} height={36} />
          <span>Cnvrted</span>
        </Link>
      </header>

      <main>{children}</main>

      <footer>
        <nav aria-label="Footer">
          {FOOTER_LINKS.map((link, i) => (
            <span key={link.href}>
              {i > 0 && <span className="dot" aria-hidden="true">•</span>}
              <Link href={link.href}>{link.label}</Link>
            </span>
          ))}
        </nav>
        <p>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </p>
        <address>
          <strong>{COMPANY.name}</strong>
          {COMPANY.address.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
      </footer>
    </div>
  );
}
