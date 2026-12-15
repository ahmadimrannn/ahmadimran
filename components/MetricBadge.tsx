import type { Metric } from "@/content/metrics";

interface MetricBadgeProps {
  metric: Metric;
}

// Renders a metric tag: `measured` in --text-3, or `est.` with an amber dot
// and a hover/focus disclosure showing the basis.
export function MetricBadge({ metric }: MetricBadgeProps) {
  if (metric.kind === "measured") {
    return (
      <span className="type-mono-label inline-flex items-center rounded px-2 py-0.5 text-[var(--text-3)] ring-1 ring-[var(--ring)]">
        measured
      </span>
    );
  }

  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        aria-label={`Estimated metric basis: ${metric.basis}`}
        className="type-mono-label inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[var(--text-2)] ring-1 ring-[var(--ring)] transition-colors hover:text-[var(--text)]"
      >
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
        />
        est.
      </button>
      <span
        role="tooltip"
        className="pointer-events-none invisible absolute bottom-full left-0 z-20 mb-2 w-64 rounded-lg bg-[#121316] p-3 text-left text-[12px] leading-[1.45] text-[var(--text-2)] opacity-0 shadow-none ring-1 ring-[var(--ring)] transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
      >
        {metric.basis}
      </span>
    </span>
  );
}
