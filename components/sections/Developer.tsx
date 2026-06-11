"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand/BrandIcons";
import { Timeline } from "@/components/developer/Timeline";
import { ContributionGrid } from "@/components/developer/ContributionGrid";
import { GITHUB_URL, LINKEDIN_URL, EMAIL } from "@/lib/site";

const SKILLS = [
  "Terraform",
  "Kubernetes",
  "Docker",
  "AWS",
  "ArgoCD",
  "Helm",
  "Go",
  "Prometheus",
  "Ansible",
  "Linux",
];

const SOCIALS = [
  { icon: GithubIcon, href: GITHUB_URL, label: "GitHub" },
  { icon: LinkedinIcon, href: LINKEDIN_URL, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${EMAIL}`, label: "Email" },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
      {children}
    </p>
  );
}

export function Developer() {
  return (
    <section
      id="developer"
      className="relative flex min-h-screen items-center px-4 py-24 sm:px-6"
    >
      {/* faint command stream backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden font-mono text-xs leading-7 text-foreground opacity-[0.04]"
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <p key={i} className="whitespace-nowrap">
            $ docker ps --format &quot;table&#123;&#123;.Names&#125;&#125;&quot; &nbsp; dockttier logs
            web-app &nbsp; $ docker stats &nbsp; dockttier pull nginx:latest &nbsp; $ docker
            compose up -d
          </p>
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <SectionLabel>The Developer</SectionLabel>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Built by a Docker Enthusiast
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[360px_1fr]">
          {/* Developer card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass h-fit rounded-2xl p-6"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gradient-to-br from-primary/25 via-secondary/20 to-accent-pink/25">
              <Image
                src="/assets/devprofile.jpeg"
                alt="Kader Khan"
                fill
                sizes="(max-width: 1024px) 90vw, 320px"
                className="object-cover"
                priority
              />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold">Kader Khan</h3>
            <div className="mt-2 space-y-0.5 text-sm text-muted">
              <p>DevOps Engineer</p>
              <p>SRE &amp; Cloud Engineer</p>
              <p>CKA — Certified Kubernetes Admin</p>
            </div>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:text-primary"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mt-6">
              <SectionLabel>Tech &amp; Tools</SectionLabel>
              <div className="mt-3 flex flex-wrap gap-2">
                {SKILLS.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="rounded-lg border border-border bg-surface-2 px-3 py-1 text-xs font-medium text-foreground/90"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Story / journey / contributions */}
          <div className="space-y-10">
            <div>
              <SectionLabel>The Story</SectionLabel>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                Result-driven DevOps Engineer focused on infrastructure
                optimization through scalable DevSecOps. I build cloud-native
                orchestration, observability and IaC pipelines — shipping{" "}
                <span className="font-medium text-foreground">60% faster deployments</span>{" "}
                and cutting MTTR by{" "}
                <span className="font-medium text-foreground">65%</span> with
                Terraform, Kubernetes and ArgoCD. Dockttier grew out of that
                daily work: Docker&apos;s output deserved to be as good as the
                tooling around it.
              </p>
            </div>
            <div>
              <SectionLabel>The Journey</SectionLabel>
              <div className="mt-5">
                <Timeline />
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <SectionLabel>Contributions</SectionLabel>
              <div className="mt-4">
                <ContributionGrid />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
