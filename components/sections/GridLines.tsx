// Faint fixed vertical grid lines aligned to the 1120px container and 3/9 rail split.
export function GridLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden min-[901px]:block"
    >
      <div className="site-container relative h-full">
        <div className="grid h-full grid-cols-12 gap-8 border-x border-[var(--grid-line)]">
          <div className="col-span-3 border-r border-[var(--grid-line)]" />
        </div>
      </div>
    </div>
  );
}
