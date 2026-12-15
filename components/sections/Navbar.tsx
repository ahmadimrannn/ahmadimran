"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { navData } from "@/content/site";

// Sticky 64px navbar aligned to the 1120px container, with active-section tracking.
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sections = navData.links
      .map((l) => document.getElementById(l.sectionId))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--ring)] bg-[var(--bg)]">
      <nav
        aria-label="Primary navigation"
        className="site-container flex h-16 items-center justify-between gap-4"
      >
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[16px] tracking-[-0.015em] text-[var(--text)] transition-colors hover:text-[var(--accent)]"
        >
          <Image
            src="/ahmad-imran-header.png"
            alt="Ahmad Imran"
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-[var(--ring)]"
            priority
          />
          <span>{navData.brand}</span>
        </a>

        <ul className="hidden items-center gap-7 min-[901px]:flex">
          {navData.links.map((link) => {
            const isActive = activeId === link.sectionId;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`pb-1 text-[14px] transition-colors ${
                    isActive
                      ? "border-b border-[var(--accent)] text-[var(--text)]"
                      : "border-b border-transparent text-[var(--text-2)] hover:text-[var(--text)]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-5 min-[901px]:flex">
          <a
            href={navData.resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] text-[var(--text-2)] transition-colors hover:text-[var(--text)]"
          >
            {navData.resumeLabel}
          </a>
          <a
            href={`mailto:${navData.email}`}
            className="btn-accent px-3.5 py-1.5 text-[14px]"
          >
            {navData.ctaLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--text)] ring-1 ring-[var(--ring)] min-[901px]:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[var(--ring)] bg-[var(--bg)] px-6 py-4 min-[901px]:hidden">
          <ul className="flex flex-col gap-3">
            {navData.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 text-[15px] text-[var(--text-2)] hover:text-[var(--text)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={navData.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="block py-1 text-[15px] text-[var(--text-2)] hover:text-[var(--text)]"
              >
                {navData.resumeLabel}
              </a>
            </li>
            <li className="pt-2">
              <a
                href={`mailto:${navData.email}`}
                onClick={() => setMenuOpen(false)}
                className="btn-accent w-full text-[14px]"
              >
                {navData.ctaLabel}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
