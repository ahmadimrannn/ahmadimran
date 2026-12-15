"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Load GradientASCII only on the client so it never blocks first paint.
const GradientASCII = dynamic(() => import("@/components/GradientASCII"), {
  ssr: false,
});

// Renders the animated GradientASCII background on capable non-touch devices,
// and falls back to a static gradient on reduced-motion or touch devices.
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
    maskImage: "linear-gradient(to bottom, black 60%, transparent)",
    WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent)",
  };

  if (useStaticFallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          ...maskStyle,
          background:
            "radial-gradient(ellipse 75% 60% at 70% 35%, rgba(245, 165, 36, 0.16), rgba(19, 19, 21, 0.4) 55%, transparent 80%)",
        }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-45"
      style={maskStyle}
    >
      <GradientASCII
        colors={["#0B0B0C", "#2A1B07", "#F5A524", "#131315"]}
        shape="horizon"
        cellSize={14}
        glyphOpacity={0.55}
        gradientOpacity={0.45}
        glow={0.35}
        speed={0.8}
        mouseInteraction={true}
        clickEffect="none"
        intro={false}
        dpr={1.5}
        className="h-full w-full"
      />
    </div>
  );
}
