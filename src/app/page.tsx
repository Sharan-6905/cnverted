import Link from "next/link";
import { CARD, COMPANY, CompanyPage } from "@/components/company-page";
import { Ink } from "@/components/ink";
import { COMPANY_SCHEMA, JsonLd, PageSchema } from "@/components/json-ld";
import { pageMetadata, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";

const PAGE = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
};

export const metadata = pageMetadata(PAGE);

export default function Home() {
  return (
    <CompanyPage>
      <JsonLd data={COMPANY_SCHEMA} />
      <PageSchema page={PAGE} photos={[CARD]} />
      <h1 className="sr-only">Cnvrted</h1>
      <p>
        <Ink>Hello,</Ink>
      </p>
      <p>
        <Ink seed={3}>
          Cnvrted was our first product, and 500+ of you signed up. We loved building it,
          but we couldn’t see a clear road ahead.
        </Ink>
      </p>
      <p>
        <Ink seed={5}>So we took a pivot. Right now, the same</Ink>{" "}
        <Link href="/team">
          <Ink seed={4}>team</Ink>
        </Link>{" "}
        <Ink seed={1}>is building</Ink>{" "}
        <a href="https://memularity.com">
          <Ink seed={2}>Memularity,</Ink>
        </a>{" "}
        <Ink seed={8}>
          a memory layer for your AI agents and LLMs. Thank you for being here early.
        </Ink>
      </p>
      <p className="signed">
        <Ink seed={4}>The Cnvrted team</Ink>
      </p>
      <p className="ps">
        <Ink seed={1}>P.S. Write to us!</Ink>{" "}
        <a href={`mailto:${COMPANY.email}`}>
          <Ink seed={6}>{COMPANY.email}</Ink>
        </a>
      </p>
    </CompanyPage>
  );
}
