"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import type { Metric } from "@/content/metrics";
import { MetricBadge } from "@/components/MetricBadge";

interface StatCellProps {
  metric: Metric;
  className?: string;
}

// Single metric cell: tag on its own line, non-wrapping number + unit, label, and optional viz bar.
export function StatCell({ metric, className = "" }: StatCellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setFilled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const kindClass = metric.kind === "measured" ? "stat-measured" : "stat-estimated";
  const showZeroCheck = metric.value === "0" && metric.kind === "measured" && !metric.viz;

  return (
    <div ref={containerRef} className={`min-w-0 space-y-2.5 ${kindClass} ${className}`}>
      <div>
        <MetricBadge metric={metric} />
      </div>

      <div className="flex items-baseline gap-1.5 whitespace-nowrap">
        {metric.prefix && (
          <span className="font-mono text-[12px] text-[var(--text-3)]">
            {metric.prefix}
          </span>
        )}
        <span className="type-stat stat-value">{metric.value}</span>
        {metric.unit && (
          <span className="text-[16px] text-[var(--text-2)]">{metric.unit}</span>
        )}
        {showZeroCheck && (
          <Check
            aria-hidden="true"
            className="ml-1 h-4 w-4 shrink-0 self-center text-[var(--green)]"
          />
        )}
      </div>

      <p className="text-[14px] leading-[1.45] text-[var(--text-2)]">{metric.label}</p>

      {metric.viz && (
        <div className="pt-1">
          {metric.viz.type === "bar" && (
            <div className="h-[6px] w-full overflow-hidden rounded-[3px] bg-[rgba(255,255,255,0.08)]">
              <div
                className="h-full rounded-[3px] bg-[var(--green)] transition-[width] duration-[600ms] ease-[cubic-bezier(0.2,0,0,1)]"
                style={{
                  width: filled
                    ? `${Math.min(100, (metric.viz.value / metric.viz.max) * 100)}%`
                    : "0%",
                }}
              />
            </div>
          )}

          {metric.viz.type === "segments" && (
            <div
              className="grid gap-[2px]"
              style={{
                gridTemplateColumns: `repeat(${metric.viz.total}, minmax(0, 1fr))`,
              }}
              aria-hidden="true"
            >
              {Array.from({ length: metric.viz.total }).map((_, idx) => {
                const isActive = filled && idx < metric.viz!.filled;
                return (
                  <span
                    key={idx}
                    className="h-[6px] rounded-[2px] transition-colors duration-[600ms] ease-[cubic-bezier(0.2,0,0,1)]"
                    style={{
                      backgroundColor: isActive
                        ? "var(--green)"
                        : "rgba(255,255,255,0.08)",
                    }}
                  />
                );
              })}
            </div>
          )}

          {metric.viz.type === "threshold" && (
            <div className="space-y-1.5">
              <div className="relative h-[6px] w-full rounded-[3px] bg-[rgba(255,255,255,0.08)]">
                <div
                  className="h-full rounded-[3px] bg-[var(--green)] transition-[width] duration-[600ms] ease-[cubic-bezier(0.2,0,0,1)]"
                  style={{
                    width: filled
                      ? `${(metric.viz.zoneEnd / metric.viz.max) * 100}%`
                      : "0%",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -top-1 h-[14px] w-[1px] bg-[var(--green)]"
                  style={{ left: `${(metric.viz.zoneEnd / metric.viz.max) * 100}%` }}
                />
              </div>
              <div className="font-mono text-[11px] text-[var(--green)]">
                must land here (0 to {metric.viz.zoneEnd})
              </div>
            </div>
          )}

          {metric.viz.type === "compare" && (
            <div className="space-y-2">
              <div className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-3)]">
                  <span>By hand</span>
                  <span>
                    {metric.viz.before} {metric.viz.unit}
                  </span>
                </div>
                <div className="h-[6px] w-full overflow-hidden rounded-[3px] bg-[rgba(255,255,255,0.08)]">
                  <div
                    className="h-full rounded-[3px] bg-[rgba(255,255,255,0.35)] transition-[width] duration-[600ms] ease-[cubic-bezier(0.2,0,0,1)]"
                    style={{ width: filled ? "100%" : "0%" }}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[11px] text-[var(--blue)]">
                  <span>With the tool</span>
                  <span>
                    {metric.viz.after} {metric.viz.unit}
                  </span>
                </div>
                <div className="h-[6px] w-full overflow-hidden rounded-[3px] bg-[rgba(255,255,255,0.08)]">
                  <div
                    className="h-full rounded-[3px] bg-[var(--blue)] transition-[width] duration-[600ms] ease-[cubic-bezier(0.2,0,0,1)]"
                    style={{
                      width: filled
                        ? `${Math.max(4, (metric.viz.after / metric.viz.before) * 100)}%`
                        : "0%",
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
