import { CompanyPage } from "@/components/company-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About | Cnvrted",
  description: "Cnvrted Private Limited is a software company in Bengaluru and the company behind Memularity.",
  path: "/about",
});

export default function About() {
  return (
    <CompanyPage>
      <h1>About</h1>
      <p>
        Cnvrted Private Limited is a software company in Bengaluru, India. We are a
        small team, and we build and run{" "}
        <a href="https://memularity.com">Memularity</a>.
      </p>
      <p>
        Our earlier product, Cnvrted, a sales-intelligence tool at beta.cnvrted.com,
        closed in December 2026. If you had an account and want your data deleted,
        email <a href="mailto:work@cnvrted.com">work@cnvrted.com</a>.
      </p>
    </CompanyPage>
  );
}
