import { heroData } from "@/content/site";

// Hero section with the core positioning headline, summary line, and anchor to the failure log.
export function HeroSection() {
  return (
    <section id="top">
      <div>
        <h1>{heroData.headline}</h1>
        <p>{heroData.subheadline}</p>
        <a href={heroData.ctaHref}>{heroData.ctaLabel}</a>
      </div>
    </section>
  );
}
