import { footerData } from "@/content/site";

// Single-line footer aligned to the 1120px container.
export function Footer() {
  return (
    <footer className="border-t border-[var(--ring)] py-8">
      <div className="site-container flex flex-wrap items-center justify-between gap-4 text-[14px] text-[var(--text-2)]">
        <span>
          {footerData.name}, {footerData.year}, {footerData.location}.
        </span>
        <div className="flex items-center gap-6">
          <a
            href={footerData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {footerData.githubLabel}
          </a>
          <a
            href={footerData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {footerData.linkedinLabel}
          </a>
          <a
            href={footerData.resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {footerData.resumeLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
