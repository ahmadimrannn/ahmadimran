import Link from "next/link";
import {
  earlierBuilds,
  featuredProjectSlugs,
  projects,
  projectsHeading,
  secondaryProjectSlugs,
} from "@/content/projects";
import { getMetric } from "@/content/metrics";

// Projects section rendering featured cards, the Lumen card, and earlier builds links.
export function ProjectsSection() {
  const featured = featuredProjectSlugs.map((slug) => projects[slug]);
  const secondary = secondaryProjectSlugs.map((slug) => projects[slug]);

  return (
    <section id="projects">
      <div>
        <h2>{projectsHeading}</h2>

        <div>
          {featured.map((project) => (
            <article key={project.slug}>
              <div>{project.screenshotPlaceholderNote}</div>
              <h3>{project.cardTitle}</h3>
              {project.statusNote && <p>{project.statusNote}</p>}
              <p>{project.summary}</p>
              <p>
                {project.metricIds.map((id) => {
                  const metric = getMetric(id);
                  return (
                    <span key={metric.id}>
                      {metric.label}: {metric.value} ({metric.kind}){" "}
                    </span>
                  );
                })}
              </p>
              <p>{project.stack}</p>
              <div>
                {project.liveUrl && <a href={project.liveUrl}>Live demo</a>}{" "}
                {project.githubUrl && <a href={project.githubUrl}>GitHub</a>}{" "}
                <Link href={`/projects/${project.slug}`}>View project</Link>
              </div>
            </article>
          ))}
        </div>

        <div>
          {secondary.map((project) => (
            <article key={project.slug}>
              <h3>{project.cardTitle}</h3>
              <p>{project.summary}</p>
              <p>{project.stack}</p>
              <Link href={`/projects/${project.slug}`}>View project</Link>
            </article>
          ))}
        </div>

        <p>
          Earlier builds:{" "}
          {earlierBuilds.map((item, idx) => (
            <span key={item.name}>
              <a href={item.href}>{item.name}</a>
              {idx < earlierBuilds.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
