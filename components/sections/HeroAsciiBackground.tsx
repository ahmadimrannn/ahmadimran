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
      <div className="absolute inset-0 opacity-75">
        <GradientASCII
          colors={["#08090A", "#4A2E0A", "#F5A524", "#24190B"]}
          shape="horizon"
          mouseInteraction={true}
          clickEffect="none"
          intro={false}
          dpr={1.5}
          className="h-full w-full"
        />
      </div>
      {/* Subtle left-side scrim so the headline stays readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(8, 9, 10, 0.7) 0%, rgba(8, 9, 10, 0.3) 50%, rgba(8, 9, 10, 0) 100%)",
        }}
      />
    </div>
  );
}
