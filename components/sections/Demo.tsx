"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BookOpenText,
  ScrollText,
  Table2,
  Container,
  Repeat,
  Heart,
  type LucideIcon,
} from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface Feature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const FEATURES: Feature[] = [
  { icon: BookOpenText, title: "Better Readability", desc: "Clean, structured and easy to scan output." },
  { icon: ScrollText, title: "Beautiful Logs", desc: "Syntax highlighted and developer friendly." },
  { icon: Table2, title: "Rich Tables", desc: "Formatted tables for containers, images & more." },
  { icon: Container, title: "Docker Native", desc: "Feels like Docker. Works like Docker." },
  { icon: Repeat, title: "Zero Workflow Changes", desc: "Just a drop-in replacement. That's it." },
  { icon: Heart, title: "Open Source", desc: "Built for developers. By developers." },
];

export function Demo() {
  const container = useRef<HTMLDivElement>(null);
  const videoWrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        videoWrap.current,
        { scale: 0.94 },
        {
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: container.current,
            start: "top bottom",
            end: "center center",
            scrub: 1,
          },
        }
      );
    },
    { scope: container }
  );

  return (
    <section
      id="demo"
      ref={container}
      className="relative flex min-h-[120vh] flex-col justify-center px-4 py-24 sm:px-6"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            The Demo
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            See Dockttier In Action
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            A better Docker experience without changing your workflow.
          </p>
        </div>

        {/* Video centerpiece — full width */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mt-14"
        >
          <div
            ref={videoWrap}
            className="group relative mx-auto w-full overflow-hidden rounded-2xl border border-primary/40 bg-surface shadow-[0_50px_140px_-40px_var(--glow)]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2rem] bg-primary/20 opacity-60 blur-3xl"
            />
            <video
              className="block aspect-video w-full"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Dockttier terminal demo"
            >
              <source src="/assets/demo-video.mp4" type="video/mp4" />
            </video>
          </div>
        </motion.div>

        {/* Feature grid below the video */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="glass flex items-start gap-3 rounded-xl p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                <f.icon className="h-5 w-5" />
              </span>
              <div>
                <h4 className="font-display text-sm font-semibold text-foreground">
                  {f.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
