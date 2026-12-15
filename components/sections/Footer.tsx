import { footerData } from "@/content/site";

// Single-line footer with name, year, location, and plain text links.
export function Footer() {
  return (
    <footer>
      <div>
        <span>
          {footerData.name}, {footerData.year}, {footerData.location}.
        </span>{" "}
        <a href={footerData.githubUrl} target="_blank" rel="noopener noreferrer">
          {footerData.githubLabel}
        </a>{" "}
        <a href={footerData.linkedinUrl} target="_blank" rel="noopener noreferrer">
          {footerData.linkedinLabel}
        </a>
      </div>
    </footer>
  );
}
