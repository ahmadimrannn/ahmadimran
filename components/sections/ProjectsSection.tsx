import Link from "next/link";
import {
  earlierBuilds,
  featuredProjectSlugs,
  projects,
  projectsHeading,
  secondaryProjectSlugs,
} from "@/content/projects";
import { getMetric } from "@/content/metrics";

// Projects section rendering featured cards in the 1100px grid, the Lumen card, and earlier builds.
export function ProjectsSection() {
  const featured = featuredProjectSlugs.map((slug) => projects[slug]);
  const secondary = secondaryProjectSlugs.map((slug) => projects[slug]);

  return (
    <section id="projects" className="section-space">
      <div className="grid-col">
        <h2 className="type-h2 text-[var(--text)]">{projectsHeading}</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featured.map((project) => (
            <article key={project.slug} className="surface-card flex flex-col justify-between p-5">
              <div className="space-y-4">
                <div className="type-small flex aspect-video items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-center text-[var(--muted)]">
                  {project.screenshotPlaceholderNote}
                </div>

                <div className="space-y-2">
                  <h3 className="type-h3 text-[var(--text)]">{project.cardTitle}</h3>
                  {project.statusNote && (
                    <p className="type-small text-[var(--muted)]">{project.statusNote}</p>
                  )}
                  <p className="type-small text-[var(--muted)]">{project.summary}</p>
                </div>

                <div className="type-small space-y-1 text-[var(--text)]">
                  {project.metricIds.map((id) => {
                    const metric = getMetric(id);
                    return (
                      <p key={metric.id}>
                        {metric.label}: {metric.value} ({metric.kind})
                      </p>
                    );
                  })}
                </div>

                <p className="type-small text-[var(--muted)]">{project.stack}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-4 type-small">
                {project.liveUrl && (
                  <a href={project.liveUrl} className="accent-link">
                    Live demo
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} className="accent-link">
                    GitHub
                  </a>
                )}
                <Link href={`/projects/${project.slug}`} className="accent-link">
                  View project
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {secondary.map((project) => (
            <article key={project.slug} className="surface-card p-5 space-y-3">
              <h3 className="type-h3 text-[var(--text)]">{project.cardTitle}</h3>
              <p className="type-small text-[var(--muted)]">{project.summary}</p>
              <p className="type-small text-[var(--muted)]">{project.stack}</p>
              <div className="type-small">
                <Link href={`/projects/${project.slug}`} className="accent-link">
                  View project
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="type-small mt-8 text-[var(--muted)]">
          Earlier builds:{" "}
          {earlierBuilds.map((item, idx) => (
            <span key={item.name}>
              <a href={item.href} className="accent-link">
                {item.name}
              </a>
              {idx < earlierBuilds.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
