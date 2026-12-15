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
    <section id="experience">
      <div>
        <h2>{experienceHeading}</h2>

        <article>
          <h3>{mbStackExperience.role}</h3>
          <p>{mbStackExperience.locationAndDates}</p>
          <p>{mbStackExperience.summary}</p>
          <ul>
            {mbStackExperience.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <p>
            {experienceMetrics.map((metric) => (
              <span key={metric.id}>
                {metric.label}: {metric.value} ({metric.kind}){" "}
              </span>
            ))}
          </p>
          <p>{mbStackExperience.stack}</p>
          <p>
            <a href="#failure-log">{mbStackExperience.failureLinkText}</a>
          </p>
          <p>
            <Link href={`/projects/${mbStackExperience.projectSlug}`}>
              {mbStackExperience.projectLinkText}
            </Link>
          </p>
        </article>

        <div>
          <h3>{otherBuildsHeading}</h3>
          {otherBuilds.map((build) => (
            <article key={build.id}>
              <h4>{build.name}</h4>
              <p>{build.description}</p>
              <p>Cleared to show: {build.clearedToShow}</p>
              <p>Stack: {build.stack}</p>
              <p>Relation: {build.jarvisRelation}</p>
              <p>Failure and fix: {build.failureAndFix}</p>
              <p>Status: {build.status}</p>
              <p>
                {build.metricIds.map((id) => {
                  const metric = getMetric(id);
                  return (
                    <span key={metric.id}>
                      {metric.label} ({metric.scope}): {metric.value} ({metric.kind}){" "}
                    </span>
                  );
                })}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
