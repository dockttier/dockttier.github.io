"use client";

import { AnimatedGrid } from "./AnimatedGrid";
import { BackgroundParticles } from "./BackgroundParticles";

/**
 * Fixed, full-viewport ambient background that sits behind all content.
 * Layers (back to front): base tint → animated grid → network particles →
 * radial accent glows → SVG noise texture. Everything is pointer-transparent
 * and kept at very low opacity so it never competes with the content.
 */
export function GlobalBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div className="absolute inset-0 opacity-70">
        <AnimatedGrid />
      </div>

      <div className="absolute inset-0 opacity-90">
        <BackgroundParticles />
      </div>

      {/* Accent glows */}
      <div
        className="absolute -left-40 top-[-10%] h-[520px] w-[520px] rounded-full opacity-[0.18] blur-[120px]"
        style={{ background: "var(--primary)" }}
      />
      <div
        className="absolute right-[-12%] top-[35%] h-[460px] w-[460px] rounded-full opacity-[0.12] blur-[130px]"
        style={{ background: "var(--accent-pink)" }}
      />

      {/* Subtle noise texture */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
