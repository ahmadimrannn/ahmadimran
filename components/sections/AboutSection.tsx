import { aboutData } from "@/content/site";
import { SectionRail } from "@/components/sections/SectionRail";

// About section in the 12-column rail layout with a 640px max reading width.
export function AboutSection() {
  return (
    <SectionRail id="about" heading={aboutData.heading}>
      <div className="max-w-[640px] space-y-5">
        {aboutData.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-[var(--text-2)]">
            {paragraph}
          </p>
        ))}
      </div>
    </SectionRail>
  );
}
