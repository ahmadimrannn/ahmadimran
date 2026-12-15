import Link from "next/link";
import { failureEntries, failureLogHeading, failureLogSubheading } from "@/content/failures";

// Failure log section rendering all six project failures from content/failures.ts.
export function FailureLogSection() {
  return (
    <section id="failure-log">
      <div>
        <h2>{failureLogHeading}</h2>
        <p>{failureLogSubheading}</p>
        <div>
          {failureEntries.map((entry, index) => (
            <details key={entry.id} open={index === 0}>
              <summary>{entry.title}</summary>
              <div>
                <p>
                  <strong>What I saw:</strong> {entry.whatISaw}
                </p>
                <p>
                  <strong>What I assumed:</strong> {entry.whatIAssumed}
                </p>
                <p>
                  <strong>The real cause:</strong> {entry.realCause}
                </p>
                <p>
                  <strong>The fix:</strong> {entry.fix}
                </p>
                {entry.snippetCode && (
                  <pre>
                    <code>{entry.snippetCode}</code>
                  </pre>
                )}
                <p>
                  <strong>Project:</strong>{" "}
                  <Link href={`/projects/${entry.projectSlug}`}>{entry.projectName}</Link>
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
