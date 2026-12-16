import type { Metric } from "@/content/metrics";
import { StatusTag } from "@/components/StatusTag";

interface MetricBadgeProps {
  metric: Metric;
}


// Renders a colored StatusTag: MEASURED in green, EST. in blue with hover/focus basis tooltip.
export function MetricBadge({ metric }: MetricBadgeProps) {
  if (metric.kind === "measured") {
    return <StatusTag color="green" label="MEASURED" />;
  }

  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        aria-label={`Estimated metric basis: ${metric.basis}`}
        className="inline-flex rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amber)]"
      >
        <StatusTag color="blue" label="EST." />
      </button>
      <span
        role="tooltip"
        className="pointer-events-none invisible absolute bottom-full left-0 z-20 mb-2 w-64 rounded-lg bg-[#121316] p-3 text-left text-[12px] leading-[1.45] text-[var(--text-2)] opacity-0 ring-1 ring-[var(--ring)] transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
      >
        {metric.basis}
      </span>
    </span>
  );
}
