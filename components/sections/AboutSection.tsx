import { aboutData } from "@/content/site";

// About section rendering the three plain paragraphs from content/site.ts.
export function AboutSection() {
  return (
    <section id="about">
      <div>
        <h2>{aboutData.heading}</h2>
        {aboutData.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
