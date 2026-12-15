import { heroData } from "@/content/site";
import { HeroAsciiBackground } from "@/components/sections/HeroAsciiBackground";
import { ButtonLink } from "@/components/ui/button";

// Full-viewport hero bottom-aligned with the 3-column facts row so there is no dead space.
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-64px)] flex-col justify-end overflow-hidden pt-16"
    >
      <HeroAsciiBackground />

      <div className="site-container relative z-10 flex flex-1 flex-col justify-end">
        <div className="grid grid-cols-1 gap-8 pb-12 pt-16 min-[901px]:grid-cols-12 min-[901px]:pb-16">
          <div className="min-[901px]:col-span-10">
            <h1 className="type-hero text-[var(--text)]">
              {heroData.headlinePrefix}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(90deg, #F5A524, #FFD27A)",
                }}
              >
                {heroData.headlineAccent}
              </span>
            </h1>

            <p className="type-lead mt-6 max-w-[560px] text-[var(--text-2)]">
              {heroData.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink variant="primary" size="md" href={heroData.primaryCtaHref}>
                {heroData.primaryCtaLabel}
              </ButtonLink>
              <ButtonLink variant="secondary" size="md" href={heroData.secondaryCtaHref}>
                {heroData.secondaryCtaLabel}
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Bottom facts row separated by 1px rings */}
        <div className="grid grid-cols-1 border-t border-[var(--ring)] min-[901px]:grid-cols-3">
          {heroData.facts.map((fact, idx) => (
            <div
              key={fact.label}
              className={`py-5 ${idx > 0
                  ? "border-t border-[var(--ring)] min-[901px]:border-l min-[901px]:border-t-0 min-[901px]:pl-6"
                  : ""
                } ${idx < heroData.facts.length - 1 ? "min-[901px]:pr-6" : ""}`}
            >
              <div className="type-mono-label text-[var(--text-3)]">{fact.label}</div>
              <p className="mt-2 text-[14px] leading-[1.55] text-[var(--text-2)]">
                {fact.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
