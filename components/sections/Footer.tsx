import { footerData } from "@/content/site";

// Single-line footer with name, year, location, and plain text links.
export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="grid-col type-small flex flex-wrap items-center justify-between gap-4 text-[var(--muted)]">
        <span>
          {footerData.name}, {footerData.year}, {footerData.location}.
        </span>
        <div className="flex items-center gap-6">
          <a
            href={footerData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="accent-link"
          >
            {footerData.githubLabel}
          </a>
          <a
            href={footerData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="accent-link"
          >
            {footerData.linkedinLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
