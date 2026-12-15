"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navData } from "@/content/site";

// Sticky plain navbar: solid --bg, 1px bottom border, no blur.
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]">
      <nav
        aria-label="Primary navigation"
        className="grid-col flex h-16 items-center justify-between gap-4"
      >
        <a
          href="#top"
          className="text-[16px] font-normal tracking-[-0.015em] text-[var(--text)] hover:text-[var(--accent)]"
        >
          {navData.brand}
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {navData.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="type-small text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href={`mailto:${navData.email}`}
            className="type-small text-[var(--muted)] hover:text-[var(--text)]"
          >
            {navData.email}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text)] md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {navData.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="type-small block py-1 text-[var(--text)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-[var(--border)]">
              <a
                href={`mailto:${navData.email}`}
                onClick={() => setMenuOpen(false)}
                className="type-small block py-1 text-[var(--muted)]"
              >
                {navData.email}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
