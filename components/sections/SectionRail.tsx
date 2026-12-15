import type { ReactNode } from "react";

interface SectionRailProps {
  id: string;
  heading: string;
  description?: string;
  children: ReactNode;
}

// Shared 12-column rail layout: sticky left rail (columns 1 to 3) and content (columns 4 to 12).
export function SectionRail({ id, heading, description, children }: SectionRailProps) {
  return (
    <section id={id} className="section-band">
      <div className="site-container">
        <div className="rail-grid">
          <div className="rail-col">
            <h2 className="type-rail text-[var(--text)]">{heading}</h2>
            {description && (
              <p className="mt-3 text-[15px] leading-[1.6] text-[var(--text-2)]">
                {description}
              </p>
            )}
          </div>
          <div className="content-col">{children}</div>
        </div>
      </div>
    </section>
  );
}
