"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const WEEKS = 26;
const DAYS = 7;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

// Deterministic pseudo-random so server and client markup match (no hydration drift).
function seeded(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const LEVELS = [
  "bg-border",
  "bg-primary/30",
  "bg-primary/55",
  "bg-primary/80",
  "bg-primary",
];

export function ContributionGrid() {
  const cells = useMemo(
    () =>
      Array.from({ length: WEEKS * DAYS }, (_, i) => {
        const r = seeded(i);
        const level = r > 0.82 ? 4 : r > 0.65 ? 3 : r > 0.45 ? 2 : r > 0.2 ? 1 : 0;
        return level;
      }),
    []
  );

  return (
    <div className="w-full">
      <div className="mb-2 flex justify-between px-1 text-[10px] text-muted">
        {MONTHS.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      <div
        className="grid grid-flow-col gap-1"
        style={{ gridTemplateRows: `repeat(${DAYS}, minmax(0, 1fr))` }}
      >
        {cells.map((level, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: (i % WEEKS) * 0.012 }}
            className={`aspect-square w-full rounded-[3px] transition-transform hover:scale-125 ${LEVELS[level]}`}
            title={`${level * 3} contributions`}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-end gap-1 text-[10px] text-muted">
        <span>Less</span>
        {LEVELS.map((c, i) => (
          <span key={i} className={`h-2.5 w-2.5 rounded-[3px] ${c}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
