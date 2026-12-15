import { navData } from "@/content/site";

// Top navigation bar with brand on the left, section links in the middle, and email on the right.
export function Navbar() {
  return (
    <header>
      <nav aria-label="Primary navigation">
        <div>
          <a href="#top">{navData.brand}</a>
          <ul>
            {navData.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${navData.email}`}>{navData.email}</a>
        </div>
      </nav>
    </header>
  );
}
