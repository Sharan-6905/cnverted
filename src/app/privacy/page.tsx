import { COMPANY, CompanyPage } from "@/components/company-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy | Cnvrted",
  description: "What cnvrted.com collects, which is almost nothing.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <CompanyPage>
      <h1>Privacy</h1>
      <p className="muted">Last updated 24 December 2026</p>

      <p>
        This policy covers cnvrted.com, run by {COMPANY.name} (&ldquo;we&rdquo;).
      </p>

      <h2>What we collect</h2>
      <p>
        This site has no accounts, no forms, no cookies and no analytics. Our hosting
        provider keeps standard server logs, such as IP address, browser type and the
        pages requested, for security and to keep the site running. If you email us,
        we use your address and message only to reply.
      </p>

      <h2>Memularity</h2>
      <p>
        Memularity has its own privacy policy, published on{" "}
        <a href="https://memularity.com">memularity.com</a>. This policy does not
        cover it.
      </p>

      <h2>Former Cnvrted accounts</h2>
      <p>
        Our earlier product, Cnvrted, closed in December 2026. To have data from a
        Cnvrted account deleted, email{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> from the address on
        the account.
      </p>

      <h2>Questions and grievances</h2>
      <p>
        Write to our Grievance Officer at{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>, or by post to{" "}
        {COMPANY.name}, {COMPANY.address.join(", ")}.
      </p>
    </CompanyPage>
  );
}
