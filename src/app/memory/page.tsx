import { PageSchema } from "@/components/page-schema";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { IllustratedShell } from "@/components/illustrated/shell";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "./memory.css";

export const metadata: Metadata = pageMetadata({
  title: "Memory for AI | Coming soon from Cnvrted",
  description: "Your AI forgets everything. We're fixing that. The Cnvrted team is building memory for LLMs and AI agents. Coming soon.",
  path: "/memory",
});

/** Teaser for the memory work, linked from the announcement banner in the header. */
export default function MemoryPage() {
  return (
    <IllustratedShell className="design-memory-page" faqItems={[]}>
      <PageSchema path="/memory" metadata={metadata} type="WebPage" />
      <BreadcrumbSchema trail={[{ name: "Memory" }]} />
      <header className="marketing-page-heading design-container memory-teaser">
        <span className="marketing-eyebrow">
          <span className="memory-teaser-dot" aria-hidden="true" />
          Coming soon
        </span>
        <h1>
          Your AI forgets everything.
          <br />
          We&rsquo;re fixing that.
        </h1>
        <p>The team is cooking something for memory in LLMs and AI agents. Soon.</p>
      </header>
    </IllustratedShell>
  );
}
