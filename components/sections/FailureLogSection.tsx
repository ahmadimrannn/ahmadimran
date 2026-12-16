"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { failureLogRail, failures, type Failure } from "@/content/failures";
import { SectionRail } from "@/components/sections/SectionRail";
import { StatusTag } from "@/components/StatusTag";
import { RichText } from "@/components/RichText";

type FilterKey = "All" | Failure["project"];
const filterOrder: FilterKey[] = ["All", "Lumen", "SentryLoop", "Triax", "AutoPulse"];

// Failure log section: filterable log rows with kind/fixed tags, colored dots, and RichText.
export function FailureLogSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    [failures[0].id]: true,
  });

  const visibleEntries =
    activeFilter === "All"
      ? failures
      : failures.filter((item) => item.project === activeFilter);

  const countFor = (key: FilterKey) =>
    key === "All"
      ? failures.length
      : failures.filter((item) => item.project === key).length;

  const toggleRow = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SectionRail
      id="failure-log"
      heading={failureLogRail.heading}
      description={failureLogRail.description}
    >
      {/* Plain text project filters with counts */}
      <div
        role="tablist"
        aria-label="Filter failures by project"
        className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2"
      >
        {filterOrder.map((key) => {
          const isActive = activeFilter === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(key)}
              className={`pb-1 text-[14px] transition-colors ${
                isActive
                  ? "border-b border-[var(--accent)] text-[var(--text)]"
                  : "border-b border-transparent text-[var(--text-2)] hover:text-[var(--text)]"
              }`}
            >
              {key} <span className="text-[var(--text-3)]">{countFor(key)}</span>
            </button>
          );
        })}
      </div>

      {/* Log rows separated by 1px rings */}
      <div className="border-t border-[var(--ring)]">
        {visibleEntries.map((entry) => {
          const isOpen = Boolean(openIds[entry.id]);
          const leftBarColor =
            entry.kind === "bug" ? "border-l-[var(--red)]" : "border-l-[var(--amber)]";

          return (
            <div key={entry.id} className="border-b border-[var(--ring)]">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`failure-panel-${entry.id}`}
                onClick={() => toggleRow(entry.id)}
                className="ring-surface-hover flex w-full flex-col gap-2.5 px-3 py-4 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="flex w-full items-center justify-between gap-2 sm:hidden">
                  <div className="flex items-center gap-2">
                    <span className="type-mono-label text-[var(--text-3)]">
                      {entry.id}
                    </span>
                    <StatusTag
                      color={entry.kind === "bug" ? "red" : "amber"}
                      label={entry.kind === "bug" ? "BUG" : "DESIGN RULE"}
                    />
                    <StatusTag color="green" label="FIXED" />
                  </div>
                  <ChevronRight
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[var(--text-3)] transition-transform duration-150 ${
                      isOpen ? "rotate-90 text-[var(--accent)]" : ""
                    }`}
                  />
                </div>

                <div className="flex min-w-0 flex-1 items-baseline gap-x-4">
                  <span className="type-mono-label hidden w-12 shrink-0 text-[var(--text-3)] sm:inline">
                    {entry.id}
                  </span>
                  <span className="type-row-title min-w-0 flex-1 text-[18px] text-[var(--text)] sm:text-[20px]">
                    {entry.title}
                  </span>
                </div>

                <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
                  <span className="type-mono-label hidden text-[var(--text-2)] md:inline">
                    {entry.project}
                  </span>
                  <StatusTag
                    color={entry.kind === "bug" ? "red" : "amber"}
                    label={entry.kind === "bug" ? "BUG" : "DESIGN RULE"}
                  />
                  <StatusTag color="green" label="FIXED" />
                  <ChevronRight
                    aria-hidden="true"
                    className={`h-4 w-4 text-[var(--text-3)] transition-transform duration-150 ${
                      isOpen ? "rotate-90 text-[var(--accent)]" : ""
                    }`}
                  />
                </div>
              </button>

              <div
                id={`failure-panel-${entry.id}`}
                data-open={isOpen}
                className="accordion-panel"
              >
                <div className="accordion-panel-inner">
                  <div className={`ml-3 border-l-2 pl-4 pb-6 pt-2 ${leftBarColor}`}>
                    <div className="mb-4 flex flex-wrap items-center gap-2 sm:hidden">
                      <span className="type-mono-label text-[var(--text-2)]">
                        {entry.project}
                      </span>
                      <StatusTag
                        color={entry.kind === "bug" ? "red" : "amber"}
                        label={entry.kind === "bug" ? "BUG" : "DESIGN RULE"}
                      />
                      <StatusTag color="green" label="FIXED" />
                    </div>

                    <div className="grid grid-cols-1 gap-6 border-t border-[var(--ring)] pt-5 min-[901px]:grid-cols-2 min-[901px]:gap-0">
                      {/* Left column: What I saw (red dot) & What I assumed */}
                      <div className="space-y-4 min-[901px]:pr-6">
                        <div>
                          <div className="type-mono-label flex items-center gap-2 text-[var(--text-3)]">
                            <span
                              aria-hidden="true"
                              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--red)]"
                            />
                            What I saw
                          </div>
                          <p className="mt-1.5 text-[15px] leading-[1.6] text-[var(--text-2)]">
                            <RichText text={entry.saw} />
                          </p>
                        </div>
                        <div>
                          <div className="type-mono-label text-[var(--text-3)]">
                            What I assumed
                          </div>
                          <p className="mt-1.5 text-[15px] leading-[1.6] text-[var(--text-2)]">
                            <RichText text={entry.assumed} />
                          </p>
                        </div>
                      </div>

                      {/* Right column: The real cause & The fix (green dot) */}
                      <div className="space-y-4 border-t border-[var(--ring)] pt-4 min-[901px]:border-l min-[901px]:border-t-0 min-[901px]:pl-6 min-[901px]:pt-0">
                        <div>
                          <div className="type-mono-label text-[var(--text-3)]">
                            The real cause
                          </div>
                          <p className="mt-1.5 text-[15px] leading-[1.6] text-[var(--text-2)]">
                            <RichText text={entry.cause} />
                          </p>
                        </div>
                        <div>
                          <div className="type-mono-label flex items-center gap-2 text-[var(--text-3)]">
                            <span
                              aria-hidden="true"
                              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--green)]"
                            />
                            The fix
                          </div>
                          <p className="mt-1.5 text-[15px] leading-[1.6] text-[var(--text-2)]">
                            <RichText text={entry.fix} />
                          </p>
                        </div>
                      </div>
                    </div>

                    {entry.code && (
                      <div className="mt-5">
                        <div className="type-mono-label mb-2 text-[var(--text-3)]">
                          {entry.code.caption}
                        </div>
                        <pre className="type-code ring-surface overflow-x-auto rounded-lg p-4 text-[var(--text)]">
                          <code>{entry.code.body}</code>
                        </pre>
                      </div>
                    )}

                    <div className="mt-4 flex justify-end">
                      <Link
                        href={`/projects/${entry.projectSlug}`}
                        className="text-link text-[14px]"
                      >
                        Read the {entry.project} page
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionRail>
  );
}
