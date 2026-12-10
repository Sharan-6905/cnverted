import { PageSchema } from "@/components/page-schema";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";
import { IllustratedShell } from "@/components/illustrated/shell";
import { inter } from "@/components/crockedglass/fonts";
import { PixelMark } from "@/components/crockedglass/pixel-mark";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import "./memory.css";

export const metadata: Metadata = pageMetadata({
  title: "Memory for AI | Coming soon from Cnvrted",
  description: "Your AI forgets everything. We're fixing that. The Cnvrted team is building memory for LLMs and AI agents. Coming soon.",
  path: "/memory",
});

/** Teaser for the memory work, linked from the announcement banner in the header.
 *  One screen, no scrolling: no footer here, and memory.css locks the page to the viewport. */
export default function MemoryPage() {
  return (
    <IllustratedShell className="design-memory-page" faqItems={[]} footer={<></>}>
      <PageSchema path="/memory" metadata={metadata} type="WebPage" />
      <BreadcrumbSchema trail={[{ name: "Memory" }]} />
      <section className={`memory-teaser ${inter.className}`} aria-labelledby="memory-title">
        <div className="memory-teaser-inner">
          <PixelMark className="memory-teaser-mark" size={140} />
          {/* inline so the site-wide heading font (Bricolage) can't win over Inter here */}
          <h1 id="memory-title" className="memory-teaser-copy" style={{ fontFamily: inter.style.fontFamily }}>
            <span className="memory-hl">Your AI forgets everything.</span> We&rsquo;re fixing that. The team is
            cooking something for memory in LLMs and AI agents. <span className="memory-hl">Soon.</span>
          </h1>
        </div>
      </section>
    </IllustratedShell>
  );
}
