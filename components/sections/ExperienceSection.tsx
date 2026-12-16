import Link from "next/link";
import {
  autoPulseExperience,
  experienceRail,
  secondaryBuilds,
} from "@/content/experience";
import { getMetric } from "@/content/metrics";
import { SectionRail } from "@/components/sections/SectionRail";
import { AgentGraph } from "@/components/AgentGraph";
import { StatCell } from "@/components/StatCell";

// Experience section: AutoPulse full-width block + Prospex and WhatsApp Bot cards.
export function ExperienceSection() {
  const autoPulseMetrics = autoPulseExperience.metricIds.map((id) => getMetric(id));

  return (
    <SectionRail
      id="experience"
      heading={experienceRail.heading}
      description={experienceRail.description}
    >
      {/* 1. AutoPulse full-width block */}
      <article className="space-y-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[26px] leading-[1.2] tracking-[-0.02em] text-[var(--text)] sm:text-[32px]">
              {autoPulseExperience.name}
            </h3>
            <span className="type-mono-label text-[var(--text-3)]">
              {autoPulseExperience.tag}
            </span>
          </div>
          <p className="mt-3 text-[var(--text-2)]">{autoPulseExperience.summary}</p>
        </div>

        {/* Full-width AutoPulse architecture graph */}
        <div className="ring-surface p-4 sm:p-6">
          <AgentGraph title={autoPulseExperience.name} graph={autoPulseExperience.graph} />
        </div>

        {/* 3-cell stat row with auto-fit grid so numbers never wrap */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-6 border-y border-[var(--ring)] py-6">
          {autoPulseMetrics.map((metric) => (
            <StatCell key={metric.id} metric={metric} />
          ))}
        </div>

        {/* Five structured mono-label rows with lead phrases and colored dots */}
        <div className="divide-y divide-[var(--ring)] border-b border-[var(--ring)]">
          {autoPulseExperience.rows.map((row) => {
            const dotColor =
              row.dot === "green"
                ? "var(--green)"
                : row.dot === "amber"
                  ? "var(--amber)"
                  : row.dot === "blue"
                    ? "var(--blue)"
                    : "var(--text-3)";

            return (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-2 py-4 min-[901px]:grid-cols-12 min-[901px]:gap-6"
              >
                <div className="type-mono-label flex items-center gap-2 text-[var(--text-3)] min-[901px]:col-span-3 min-[901px]:self-start min-[901px]:pt-1">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: dotColor }}
                  />
                  {row.label}
                </div>
                <p className="text-[15px] leading-[1.6] text-[var(--text-2)] min-[901px]:col-span-9">
                  <span className="text-[var(--text)]">{row.lead}</span> {row.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="space-y-3 text-[15px] text-[var(--text-2)]">
          <p>{autoPulseExperience.teamLine}</p>
          <p className="type-mono-label text-[var(--text-3)]">
            {autoPulseExperience.stack}
          </p>

          <details className="pt-1">
            <summary className="cursor-pointer text-[14px] text-[var(--text-2)] hover:text-[var(--text)]">
              Details
            </summary>
            <div className="mt-3 space-y-2 border-l border-[var(--ring)] pl-4 text-[14px] leading-[1.6] text-[var(--text-2)]">
              {autoPulseExperience.rows
                .filter((row) => "fullText" in row && row.fullText)
                .map((row) => (
                  <p key={row.label}>
                    <span className="type-mono-label mr-2 text-[var(--text-3)]">
                      {row.label}
                    </span>
                    {"fullText" in row ? row.fullText : row.text}
                  </p>
                ))}
            </div>
          </details>

          <div className="flex flex-wrap gap-6 pt-1 text-[14px]">
            <Link href={`/projects/${autoPulseExperience.slug}`} className="text-link">
              Read the AutoPulse page
            </Link>
            <a href="#failure-log" className="text-link">
              Two failure log entries come from this work
            </a>
          </div>
        </div>
      </article>

      {/* 2. Two more builds: Prospex and WhatsApp Bot */}
      <div className="mt-16 grid grid-cols-1 gap-6 min-[901px]:grid-cols-2">
        {secondaryBuilds.map((build) => (
          <article key={build.slug} className="ring-surface flex flex-col justify-between p-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[22px] leading-[1.25] tracking-[-0.02em] text-[var(--text)] sm:text-[26px]">
                  {build.name}
                </h3>
                <span className="type-mono-label text-[var(--text-3)]">{build.tag}</span>
              </div>

              <p className="text-[15px] leading-[1.6] text-[var(--text-2)]">
                {build.summary}
              </p>

              <div className="rounded-lg bg-[rgba(255,255,255,0.02)] p-3 ring-1 ring-[var(--ring)]">
                <AgentGraph title={build.name} graph={build.graph} />
              </div>

              <p className="text-[14px] leading-[1.6] text-[var(--text-2)]">
                {build.keyGuard}
              </p>

              <details>
                <summary className="cursor-pointer text-[13px] text-[var(--text-3)] hover:text-[var(--text)]">
                  Details
                </summary>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--text-2)]">
                  {build.details}
                </p>
              </details>
            </div>

            <div className="mt-5 space-y-3 border-t border-[var(--ring)] pt-4">
              <p className="type-mono-label text-[var(--text-3)]">{build.stack}</p>
              {(build.liveUrl || build.githubUrl) && (
                <div className="flex flex-wrap gap-5 text-[14px]">
                  {build.liveUrl && (
                    <a
                      href={build.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Live
                    </a>
                  )}
                  {build.githubUrl && (
                    <a
                      href={build.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </SectionRail>
  );
}
