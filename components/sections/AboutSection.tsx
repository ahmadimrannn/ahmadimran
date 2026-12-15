import { aboutData } from "@/content/site";

// About section rendering the three plain paragraphs in the 720px reading column.
export function AboutSection() {
  return (
    <section id="about" className="section-space">
      <div className="reading-col space-y-5">
        <h2 className="type-h2 text-[var(--text)]">{aboutData.heading}</h2>
        {aboutData.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-[var(--muted)]">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
