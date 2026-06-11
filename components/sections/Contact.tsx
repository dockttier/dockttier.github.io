"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Star,
  GitFork,
  CircleDot,
  Users,
  ArrowUpRight,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/brand/BrandIcons";
import { GITHUB_URL, LINKEDIN_URL, EMAIL, GITHUB_STATS } from "@/lib/site";

interface SocialCard {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  desc: string;
  handle: string;
  href: string;
}

const SOCIAL_CARDS: SocialCard[] = [
  {
    icon: GithubIcon,
    title: "GitHub",
    desc: "Follow the project and contribute.",
    handle: "@onedord1",
    href: GITHUB_URL,
  },
  {
    icon: LinkedinIcon,
    title: "LinkedIn",
    desc: "Let's connect and build together.",
    handle: "/in/abir-k",
    href: LINKEDIN_URL,
  },
  {
    icon: Mail,
    title: "Email",
    desc: "Have questions or want to collaborate?",
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
  },
];

const STATS = [
  { icon: Star, label: "Stars", value: GITHUB_STATS.stars },
  { icon: GitFork, label: "Forks", value: GITHUB_STATS.forks },
  { icon: CircleDot, label: "Issues", value: GITHUB_STATS.issues },
  { icon: Users, label: "Contributors", value: GITHUB_STATS.contributors },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center px-4 py-24 sm:px-6"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Get In Touch
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s Build <span className="text-gradient">Better</span> Developer Tools
          </h2>
          <p className="mt-4 text-muted">
            Interested in open source, DevOps, Docker, or CLI tooling? Let&apos;s connect.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[2fr_1fr]">
          <div className="grid gap-5 sm:grid-cols-3">
            {SOCIAL_CARDS.map((card, i) => (
              <motion.a
                key={card.title}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass group flex flex-col rounded-2xl p-6 transition-shadow hover:shadow-[0_24px_60px_-24px_var(--glow)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <card.icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {card.title}
                </h3>
                <p className="mt-1 flex-1 text-sm text-muted">{card.desc}</p>
                <p className="mt-4 font-mono text-sm text-primary">{card.handle}</p>
              </motion.a>
            ))}
          </div>

          {/* GitHub stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="font-display text-lg font-semibold">GitHub Stats</h3>
            <dl className="mt-5 space-y-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-sm text-muted">
                    <stat.icon className="h-4 w-4 text-primary" />
                    {stat.label}
                  </dt>
                  <dd className="font-display font-semibold text-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
