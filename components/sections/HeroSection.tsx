import { heroData } from "@/content/site";
import { HeroAsciiBackground } from "@/components/sections/HeroAsciiBackground";

// Hero section with GradientASCII background, headline, summary line, and CTA button.
export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden section-space">
      <HeroAsciiBackground />
      <div className="reading-col relative z-10">
        <h1 className="type-hero text-[var(--text)]">{heroData.headline}</h1>
        <p className="mt-6 text-[var(--muted)]">{heroData.subheadline}</p>
        <div className="mt-8">
          <a href={heroData.ctaHref} className="btn-accent">
            {heroData.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
