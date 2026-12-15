"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

// Load GradientASCII only on the client so it never blocks first paint.
const GradientASCII = dynamic(() => import("@/components/GradientASCII"), {
  ssr: false,
});

function subscribeToMediaChanges(callback: () => void) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(pointer: coarse)");
  const noHover = window.matchMedia("(hover: none)");

  reduced.addEventListener("change", callback);
  coarse.addEventListener("change", callback);
  noHover.addEventListener("change", callback);

  return () => {
    reduced.removeEventListener("change", callback);
    coarse.removeEventListener("change", callback);
    noHover.removeEventListener("change", callback);
  };
}

function getStaticFallbackSnapshot() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice =
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(hover: none)").matches;
  return reducedMotion || isTouchDevice;
}

// Full-hero GradientASCII background with strongest glow behind/right of the headline,
// fading over the bottom 25 percent, and static fallback for reduced-motion or touch devices.
export function HeroAsciiBackground() {
  const useStaticFallback = useSyncExternalStore(
    subscribeToMediaChanges,
    getStaticFallbackSnapshot,
    () => true
  );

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
      <div
        className="absolute inset-0 opacity-80"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 80% at 76% 42%, black 35%, rgba(0,0,0,0.25) 75%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 80% at 76% 42%, black 35%, rgba(0,0,0,0.25) 75%, transparent 100%)",
        }}
      >
        <GradientASCII
          colors={["#08090A", "#4A2E0A", "#F5A524", "#24190B"]}
          shape="eclipse"
          cellSize={14}
          density={0.92}
          glyphOpacity={0.8}
          gradientOpacity={0.68}
          glow={0.55}
          speed={0.75}
          mouseInteraction={true}
          clickEffect="none"
          intro={false}
          dpr={1.5}
          className="h-full w-full"
        />
      </div>
      {/* Left-side scrim keeps the headline readable while letting the right-half glow shine */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(8, 9, 10, 0.78) 0%, rgba(8, 9, 10, 0.38) 52%, rgba(8, 9, 10, 0.05) 100%)",
        }}
      />
    </div>
  );
}
