import Link from "next/link";
import type { ProjectRecord } from "@/content/projects";
import { getMetric } from "@/content/metrics";
import { AgentGraph } from "@/components/AgentGraph";
import { MetricBadge } from "@/components/MetricBadge";
import { StatusTag } from "@/components/StatusTag";
import { ButtonLink } from "@/components/ui/button";

interface ProjectPageTemplateProps {
  project: ProjectRecord;
}

// Shared template for /projects/[slug] pages using the v2 dark design system.
export default function ProjectPageTemplate({ project }: ProjectPageTemplateProps) {
  const projectMetrics = project.metrics.map((id) => getMetric(id));

  return (
    <main className="min-h-screen bg-[var(--bg)] py-16 text-[var(--text)]">
      <div className="site-container max-w-[820px] space-y-12">
        <div>
          <Link href="/#projects" className="text-link text-[14px]">
            Back to projects
          </Link>
        </div>

        <header className="space-y-4 border-b border-[var(--ring)] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="type-hero text-[40px] sm:text-[52px] text-[var(--text)]">
              {project.name}
            </h1>
            {project.status && <StatusTag color="blue" label={project.status} />}
          </div>
          <p className="type-lead text-[var(--text-2)]">{project.whatItIs}</p>
          <p className="type-mono-label text-[var(--text-3)]">{project.stack}</p>

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap gap-5 pt-2 text-[14px]">
              {project.liveUrl && (
                <ButtonLink
                  variant="primary"
                  size="md"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live demo
                </ButtonLink>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link self-center"
                >
                  GitHub
                </a>
              )}
            </div>
          )}
        </header>

        <section className="space-y-3">
          <h2 className="type-rail text-[var(--text)]">The problem</h2>
          <p className="text-[var(--text-2)]">{project.problem}</p>
        </section>

        <section className="space-y-4">
          <h2 className="type-rail text-[var(--text)]">How it works</h2>
          <p className="text-[var(--text-2)]">{project.howItWorks}</p>
          <div className="ring-surface p-5">
            <AgentGraph title={project.name} graph={project.graph} />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="type-rail text-[var(--text)]">Bugs found</h2>
          <div className="divide-y divide-[var(--ring)] border-y border-[var(--ring)]">
            {project.bugs.map((bug, idx) => (
              <div key={idx} className="space-y-2 py-5">
                <p className="text-[15px] text-[var(--text-2)]">
                  <span className="type-mono-label mr-2 text-[var(--text-3)]">
                    What I saw:
                  </span>
                  {bug.whatISaw}
                </p>
                <p className="text-[15px] text-[var(--text-2)]">
                  <span className="type-mono-label mr-2 text-[var(--text-3)]">
                    Real cause:
                  </span>
                  {bug.realCause}
                </p>
                <p className="text-[15px] text-[var(--text-2)]">
                  <span className="type-mono-label mr-2 text-[var(--accent)]">Fix:</span>
                  {bug.fix}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="type-rail text-[var(--text)]">Decisions and what I rejected</h2>
          <ul className="list-disc space-y-2 pl-5 text-[var(--text-2)]">
            {project.decisionsAndRejected.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {project.extraSections?.map((sec) => (
          <section key={sec.title} className="space-y-3">
            <h2 className="type-rail text-[var(--text)]">{sec.title}</h2>
            <p className="text-[var(--text-2)]">{sec.body}</p>
          </section>
        ))}

        <section className="space-y-4">
          <h2 className="type-rail text-[var(--text)]">Numbers</h2>
          <div className="grid grid-cols-1 border-y border-[var(--ring)] sm:grid-cols-2">
            {projectMetrics.map((metric, idx) => (
              <div
                key={metric.id}
                className={`py-5 ${
                  idx > 0
                    ? "border-t border-[var(--ring)] sm:border-l sm:border-t-0 sm:pl-6"
                    : ""
                } ${idx === 0 ? "sm:pr-6" : ""}`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="type-stat text-[var(--text)]">{metric.value}</span>
                  <MetricBadge metric={metric} />
                </div>
                <p className="mt-2 text-[14px] text-[var(--text-2)]">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="border-t border-[var(--ring)] pt-8">
          <Link href="/#projects" className="text-link text-[14px]">
            Back to projects
          </Link>
        </div>
      </div>
    </main>
  );
}
