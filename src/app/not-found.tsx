import Link from "next/link";
import { CompanyPage } from "@/components/company-page";

export const metadata = {
  title: "Page not found | Cnvrted",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <CompanyPage>
      <h1>Page not found</h1>
      <p>
        That page doesn&rsquo;t exist. <Link href="/">Go to the home page</Link>.
      </p>
    </CompanyPage>
  );
}
