import { COMPANY, CompanyPage } from "@/components/company-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact | Cnvrted",
  description: "How to reach Cnvrted Private Limited.",
  path: "/contact",
});

export default function Contact() {
  return (
    <CompanyPage>
      <h1>Contact</h1>
      <p>
        Email us at <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
      </p>
      <p>
        For help with Memularity, visit{" "}
        <a href="https://memularity.com">memularity.com</a>.
      </p>
      <p>
        By post:
        <br />
        {COMPANY.name}
        {COMPANY.address.map((line) => (
          <span key={line}>
            <br />
            {line}
          </span>
        ))}
      </p>
    </CompanyPage>
  );
}
