import Link from "next/link";
import {
  experienceHeading,
  mbStackExperience,
  otherBuilds,
  otherBuildsHeading,
} from "@/content/experience";
import { getMetric } from "@/content/metrics";

// Experience section covering MB Stack AutoPulse work and two additional MB Stack builds.
export function ExperienceSection() {
  const experienceMetrics = mbStackExperience.metricIds.map((id) => getMetric(id));

  return (
    <section id="experience" className="section-space">
      <div className="reading-col">
        <h2 className="type-h2 text-[var(--text)]">{experienceHeading}</h2>

        <article className="mt-8 space-y-5">
          <div>
            <h3 className="type-h3 text-[var(--text)]">{mbStackExperience.role}</h3>
            <p className="type-small mt-1 text-[var(--muted)]">
              {mbStackExperience.locationAndDates}
            </p>
          </div>

          <p className="text-[var(--text)]">{mbStackExperience.summary}</p>

          <ul className="list-disc space-y-2 pl-5 text-[var(--muted)]">
            {mbStackExperience.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <p className="type-small text-[var(--text)]">
            {experienceMetrics.map((metric, idx) => (
              <span key={metric.id}>
                {metric.label}: {metric.value} ({metric.kind})
                {idx < experienceMetrics.length - 1 ? " | " : ""}
              </span>
            ))}
          </p>

          <p className="type-small text-[var(--muted)]">{mbStackExperience.stack}</p>

          <div className="flex flex-wrap gap-6 pt-1 type-small">
            <a href="#failure-log" className="accent-link">
              {mbStackExperience.failureLinkText}
            </a>
            <Link href={`/projects/${mbStackExperience.projectSlug}`} className="accent-link">
              {mbStackExperience.projectLinkText}
            </Link>
          </div>
        </article>

        <div className="mt-14 space-y-4">
          <h3 className="type-h3 text-[var(--text)]">{otherBuildsHeading}</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {otherBuilds.map((build) => (
              <article key={build.id} className="surface-card p-5 space-y-2">
                <h4 className="tracking-[-0.015em] text-[var(--text)]">{build.name}</h4>
                <p className="type-small text-[var(--muted)]">{build.description}</p>
                <p className="type-small text-[var(--muted)]">
                  Cleared to show: {build.clearedToShow}
                </p>
                <p className="type-small text-[var(--muted)]">Stack: {build.stack}</p>
                <p className="type-small text-[var(--muted)]">Status: {build.status}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
