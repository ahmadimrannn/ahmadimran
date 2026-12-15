import Link from "next/link";
import { failureEntries, failureLogHeading, failureLogSubheading } from "@/content/failures";

// Failure log section rendering all six project failures from content/failures.ts.
export function FailureLogSection() {
  return (
    <section id="failure-log" className="section-space">
      <div className="reading-col">
        <h2 className="type-h2 text-[var(--text)]">{failureLogHeading}</h2>
        <p className="mt-3 text-[var(--muted)]">{failureLogSubheading}</p>

        <div className="mt-10 space-y-4">
          {failureEntries.map((entry, index) => (
            <details
              key={entry.id}
              open={index === 0}
              className="surface-card p-5"
            >
              <summary className="type-h3 cursor-pointer list-none text-[var(--text)]">
                {entry.title}
              </summary>
              <div className="mt-4 space-y-3 text-[var(--muted)]">
                <p>
                  <span className="text-[var(--text)]">What I saw:</span>{" "}
                  {entry.whatISaw}
                </p>
                <p>
                  <span className="text-[var(--text)]">What I assumed:</span>{" "}
                  {entry.whatIAssumed}
                </p>
                <p>
                  <span className="text-[var(--text)]">The real cause:</span>{" "}
                  {entry.realCause}
                </p>
                <p>
                  <span className="text-[var(--text)]">The fix:</span>{" "}
                  {entry.fix}
                </p>
                {entry.snippetCode && (
                  <pre className="type-mono overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-[var(--text)]">
                    <code>{entry.snippetCode}</code>
                  </pre>
                )}
                <p className="type-small">
                  <span className="text-[var(--text)]">Project:</span>{" "}
                  <Link href={`/projects/${entry.projectSlug}`} className="accent-link">
                    {entry.projectName}
                  </Link>
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
