"use client";

import { motion } from "framer-motion";
import { Lightbulb, Hammer, Rocket, Users, Map } from "lucide-react";

const STEPS = [
  {
    icon: Lightbulb,
    title: "Idea",
    desc: "Noticed Docker CLI output could be better.",
  },
  {
    icon: Hammer,
    title: "Prototype",
    desc: "Built the first working prototype.",
  },
  {
    icon: Rocket,
    title: "First Release",
    desc: "Released Dockttier to the world.",
  },
  {
    icon: Users,
    title: "Community Growth",
    desc: "Amazing developers started using it.",
  },
  {
    icon: Map,
    title: "Future Roadmap",
    desc: "More features, more themes, better DX.",
  },
];

export function Timeline() {
  return (
    <ol className="relative space-y-7 pl-2">
      <span className="absolute left-[18px] top-2 bottom-2 w-px bg-border" />
      {STEPS.map((step, i) => (
        <motion.li
          key={step.title}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: i * 0.1 }}
          className="relative flex gap-4"
        >
          <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-primary">
            <step.icon className="h-4 w-4" />
          </span>
          <div className="pt-1">
            <h4 className="font-display text-sm font-semibold text-foreground">
              {step.title}
            </h4>
            <p className="mt-0.5 text-sm text-muted">{step.desc}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
