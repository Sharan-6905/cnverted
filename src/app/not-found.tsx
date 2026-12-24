import Link from "next/link";
import { CARD, CompanyPage } from "@/components/company-page";
import { Ink } from "@/components/ink";

export const metadata = {
  title: "Page not found | Cnvrted",
  robots: { index: false, follow: true },
};

// Next sends this page's markup along with every other page, so an eager photo
// here would be downloaded everywhere.
const LAZY_CARD = { ...CARD, loading: "lazy", fetchPriority: "auto" } as const;

export default function NotFound() {
  return (
    <CompanyPage photo={LAZY_CARD}>
      <h1 className="sr-only">Page not found</h1>
      <p>
        <Ink seed={3}>That page doesn’t exist.</Ink>{" "}
        <Link href="/">
          <Ink seed={1}>Go to the home page.</Ink>
        </Link>
      </p>
    </CompanyPage>
  );
}
