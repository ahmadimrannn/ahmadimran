import Link from "next/link";
import { earlierBuilds, projects, projectsRail } from "@/content/projects";
import { getMetric } from "@/content/metrics";
import { SectionRail } from "@/components/sections/SectionRail";
import { AgentGraph } from "@/components/AgentGraph";
import { MetricBadge } from "@/components/MetricBadge";

// Projects section: four equal stacked rows (SentryLoop, Triax, CogniLead, Lumen)
// with an AgentGraph on the right (above on mobile) and earlier builds below.
export function ProjectsSection() {
  return (
    <SectionRail
      id="projects"
      heading={projectsRail.heading}
      description={projectsRail.description}
    >
      <div className="divide-y divide-[var(--ring)] border-y border-[var(--ring)]">
        {projects.map((project) => (
          <article key={project.slug} className="py-12">
            <div className="grid grid-cols-1 gap-8 min-[901px]:grid-cols-9 min-[901px]:items-center">
              {/* Left 5 columns: title, sentence, two tagged numbers, stack, links */}
              <div className="min-w-0 space-y-4 min-[901px]:col-span-5">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="type-row-title text-[24px] text-[var(--text)]">
                    {project.name}
                  </h3>
                  {project.status && (
                    <span className="type-mono-label rounded px-2 py-0.5 text-[var(--text-2)] ring-1 ring-[var(--ring)]">
                      {project.status}
                    </span>
                  )}
                </div>

                <p className="text-[15px] leading-[1.6] text-[var(--text-2)]">
                  {project.sentence}
                </p>

                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                  {project.metrics.map((metricId) => {
                    const metric = getMetric(metricId);
                    return (
                      <div key={metric.id} className="space-y-1">
                        <div className="flex items-baseline gap-2">
                          <span className="type-stat text-[24px] text-[var(--text)]">
                            {metric.value}
                          </span>
                          <MetricBadge metric={metric} />
                        </div>
                        <p className="text-[13px] leading-[1.45] text-[var(--text-2)]">
                          {metric.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <p className="type-mono-label text-[var(--text-3)]">{project.stack}</p>

                <div className="flex flex-wrap gap-5 pt-1 text-[14px]">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Live demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      GitHub
                    </a>
                  )}
                  <Link href={`/projects/${project.slug}`} className="text-link">
                    Read the page
                  </Link>
                </div>
              </div>

              {/* Right 4 columns (above text on mobile): AgentGraph */}
              <div className="order-first min-w-0 min-[901px]:order-last min-[901px]:col-span-4">
                <div className="ring-surface p-4">
                  <AgentGraph title={project.name} graph={project.graph} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 text-[14px] text-[var(--text-2)]">
        Earlier builds:{" "}
        {earlierBuilds.map((item, idx) => (
          <span key={item.name}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              {item.name}
            </a>
            {idx < earlierBuilds.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
    </SectionRail>
  );
}
