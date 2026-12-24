import { CompanyPage } from "@/components/company-page";

export default function Home() {
  return (
    <CompanyPage>
      <p className="tagline">We build software that gives AI a memory.</p>

      <p className="intro">
        <strong>Cnvrted Private Limited</strong> is a software company in Bengaluru,
        India. We make products that help people and teams get more out of the AI
        tools they already use.
      </p>

      <h2>Our products</h2>
      <ul className="products">
        <li>
          <a href="https://memularity.com">Memularity</a>: one memory for all your AI
          tools, so each one already knows your work and context.
        </li>
      </ul>
    </CompanyPage>
  );
}
