"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Load GradientASCII only on the client so it never blocks first paint.
const GradientASCII = dynamic(() => import("@/components/GradientASCII"), {
  ssr: false,
});

// Full-hero GradientASCII background with strongest glow behind/right of the headline,
// fading over the bottom 25 percent, and static fallback for reduced-motion or touch devices.
export function HeroAsciiBackground() {
  const [useStaticFallback, setUseStaticFallback] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(hover: none)").matches;

    setUseStaticFallback(reducedMotion || isTouchDevice);
  }, []);

  const maskStyle = {
    maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
    WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
  };

  if (useStaticFallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          ...maskStyle,
          background:
            "radial-gradient(ellipse 65% 55% at 72% 38%, rgba(245, 165, 36, 0.24), rgba(245, 165, 36, 0.06) 48%, transparent 78%)",
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={maskStyle}
    >
      <div className="absolute inset-0 opacity-75">
        <GradientASCII
          colors={["#08090A", "#3B260A", "#F5A524", "#1A140B"]}
          shape="rise"
          cellSize={14}
          density={0.9}
          glyphOpacity={0.75}
          gradientOpacity={0.62}
          glow={0.5}
          speed={0.75}
          mouseInteraction={true}
          clickEffect="none"
          intro={false}
          dpr={1.5}
          className="h-full w-full"
        />
      </div>
      {/* Subtle left-side scrim so the left edge of the headline stays crisp at any cursor position */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(8, 9, 10, 0.72) 0%, rgba(8, 9, 10, 0.35) 55%, rgba(8, 9, 10, 0.1) 100%)",
        }}
      />
    </div>
  );
}
