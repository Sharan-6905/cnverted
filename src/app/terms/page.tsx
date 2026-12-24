import { COMPANY, CompanyPage } from "@/components/company-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms | Cnvrted",
  description: "Terms of use for cnvrted.com.",
  path: "/terms",
});

export default function Terms() {
  return (
    <CompanyPage>
      <h1>Terms</h1>
      <p className="muted">Last updated 24 December 2026</p>

      <p>
        These terms cover your use of cnvrted.com, run by {COMPANY.name}. By using
        the site you agree to them.
      </p>

      <h2>The site</h2>
      <p>
        This site only tells you about our company and products. It is provided as is,
        and we may change or remove it at any time.
      </p>

      <h2>Our products</h2>
      <p>
        Memularity has its own terms, published on{" "}
        <a href="https://memularity.com">memularity.com</a>. Those terms, not these,
        apply when you use it.
      </p>

      <h2>Our content</h2>
      <p>
        The Cnvrted and Memularity names, logos and the text on this site belong to
        us. Please don&rsquo;t reuse them without asking.
      </p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, we are not liable for any loss that comes from
        using this site.
      </p>

      <h2>Law</h2>
      <p>
        These terms are governed by the laws of India, and the courts of Bengaluru,
        Karnataka have jurisdiction.
      </p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </p>
    </CompanyPage>
  );
}
