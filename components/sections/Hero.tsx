"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Sparkles, Container, Cpu } from "lucide-react";
import { GithubIcon } from "@/components/brand/BrandIcons";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { DockttierPreview } from "@/components/terminal/DockttierPreview";
import { FloatingContainers } from "@/components/three/FloatingContainers";
import { GITHUB_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const STATS = [
  { icon: Sparkles, value: <AnimatedCounter to={100} suffix="%" />, label: "Open Source" },
  { icon: Cpu, value: "Go", label: "Go Powered" },
  { icon: Container, value: "Docker", label: "Docker Native" },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-28 pb-16 sm:px-6"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Left content */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10"
        >
          <motion.div variants={item}>
            <Badge>
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Open Source Docker Enhancement Tool
            </Badge>
          </motion.div>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <motion.span variants={item} className="block">
              Docker deserves
            </motion.span>
            <motion.span variants={item} className="block">
              <span className="text-gradient">better</span> output.
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg"
          >
            Dockttier transforms Docker commands into beautiful, readable and
            developer-friendly terminal experiences.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={() => scrollTo("#demo")}>
              View Demo
              <ArrowRight className="h-4 w-4" />
            </Button>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              <GithubIcon className="h-4 w-4" />
              Star on GitHub
            </a>
          </motion.div>

          <motion.dl variants={item} className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <stat.icon className="mb-2 h-5 w-5 text-primary" />
                <dd className="font-display text-2xl font-bold text-foreground">
                  {stat.value}
                </dd>
                <dt className="text-xs text-muted">{stat.label}</dt>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Right terminal preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          className="relative"
        >
          <FloatingContainers />
          <DockttierPreview />
        </motion.div>
      </div>
    </section>
  );
}
