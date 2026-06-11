"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/* Terminal palette — driven by CSS variables so it follows the site theme
   (white in light mode, GitHub-dark in dark mode). See globals.css. */
const theme = {
  bg: "var(--term-bg)",
  bgPanel: "var(--term-panel)",
  border: "var(--term-border)",
  track: "var(--term-track)",
  text: "var(--term-text)",
  textMuted: "var(--term-muted)",
  textDim: "var(--term-dim)",
  green: "var(--term-green)",
  blue: "var(--term-blue)",
  cyan: "var(--term-cyan)",
  teal: "var(--term-teal)",
  yellow: "var(--term-yellow)",
  orange: "var(--term-orange)",
  red: "var(--term-red)",
  purple: "var(--term-purple)",
  white: "var(--term-white)",
  brand: "var(--term-brand)",
  warnBg: "var(--term-warn-bg)",
} as const;

/** color-mix helper for translucent tints that works with CSS variables. */
const tint = (color: string, pct: number) =>
  `color-mix(in srgb, ${color} ${pct}%, transparent)`;

type CmdId =
  | "build"
  | "push"
  | "pull"
  | "rm"
  | "images"
  | "container"
  | "df"
  | "prune";

const COMMANDS: { id: CmdId; label: string; icon: string }[] = [
  { id: "build", label: "docker build", icon: "🔨" },
  { id: "push", label: "docker push", icon: "⬆️" },
  { id: "pull", label: "docker pull", icon: "⬇️" },
  { id: "rm", label: "docker rm", icon: "🗑️" },
  { id: "images", label: "docker images", icon: "🖼️" },
  { id: "container", label: "docker container ls", icon: "📦" },
  { id: "df", label: "docker system df", icon: "💾" },
  { id: "prune", label: "docker system prune", icon: "🧹" },
];

/* ----------------------------- shared atoms ----------------------------- */
function ProgressBar({
  percent,
  color = theme.brand,
  width = "100%",
  height = 6,
}: {
  percent: number;
  color?: string;
  width?: string;
  height?: number;
}) {
  return (
    <div style={{ width, height, background: theme.track, borderRadius: 3, overflow: "hidden", flexShrink: 0 }}>
      <div style={{ height: "100%", width: `${percent}%`, background: color, borderRadius: 3, transition: "width 0.4s ease" }} />
    </div>
  );
}

function Badge({ children, color = theme.brand, bg }: { children: ReactNode; color?: string; bg?: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "1px 7px",
        borderRadius: 4,
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: "0.06em",
        color,
        background: bg ?? tint(color, 9),
        border: `1px solid ${tint(color, 30)}`,
        fontFamily: "var(--font-mono)",
        textTransform: "uppercase",
      }}
    >
      {children}
    </span>
  );
}

function StatusDot({ color }: { color: string }) {
  return <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: color, marginRight: 6, flexShrink: 0 }} />;
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div style={{ fontSize: 10, color: theme.textDim, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600, marginBottom: 8, marginTop: 4 }}>
      {children}
    </div>
  );
}

function Divider() {
  return <div style={{ height: 1, background: theme.border, margin: "12px 0", opacity: 0.6 }} />;
}

function Prompt({ cmd, arg, color }: { cmd: string; arg?: string; color: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
      <span style={{ color: theme.brand, fontWeight: 700, fontSize: 13 }}>dockttier</span>
      <span style={{ color: theme.textDim }}>›</span>
      <span style={{ color }}>{cmd}</span>
      {arg && <span style={{ color: theme.textMuted }}>{arg}</span>}
    </div>
  );
}

/* ------------------------------- outputs -------------------------------- */
function BuildOutput() {
  const steps = [
    { n: 1, name: "FROM node:20-alpine", cached: false, time: "2.1s" },
    { n: 2, name: "WORKDIR /app", cached: true, time: "0.0s" },
    { n: 3, name: "COPY package*.json ./", cached: false, time: "0.1s" },
    { n: 4, name: "RUN npm ci --only=production", cached: false, time: "18.4s" },
    { n: 5, name: "COPY . .", cached: false, time: "0.3s" },
    { n: 6, name: "RUN npm run build", cached: false, time: "24.7s" },
    { n: 7, name: "EXPOSE 3000", cached: true, time: "0.0s" },
    { n: 8, name: 'CMD ["node", "dist/index.js"]', cached: false, time: "0.0s" },
  ];
  const layers = [
    { id: "sha256:a1b2c3d4", label: "node:20-alpine base", size: "71.2 MB", delta: null, base: true },
    { id: "sha256:e5f6a7b8", label: "npm ci --only=production", size: "14.3 MB", delta: "+14.3 MB", base: false },
    { id: "sha256:c9d0e1f2", label: "npm run build artifacts", size: "2.1 MB", delta: "+2.1 MB", base: false },
  ];
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <span style={{ color: theme.brand, fontWeight: 700, fontSize: 13 }}>dockttier</span>
        <span style={{ color: theme.textDim }}>›</span>
        <span style={{ color: theme.blue }}>docker build</span>
        <span style={{ color: theme.textMuted }}>-t myapp:latest .</span>
        <span style={{ marginLeft: "auto" }}><Badge color={theme.green}>buildkit</Badge></span>
      </div>
      <SectionLabel>build stages</SectionLabel>
      {steps.map((s) => (
        <div key={s.n} style={{ display: "flex", alignItems: "center", gap: 8, padding: "3px 0" }}>
          <span style={{ color: theme.textDim, width: 18, textAlign: "right", flexShrink: 0 }}>{s.n}</span>
          <span style={{ color: s.cached ? theme.textDim : theme.green, fontSize: 11, flexShrink: 0 }}>{s.cached ? "⊙" : "✓"}</span>
          <span style={{ color: s.cached ? theme.textDim : theme.text, flex: 1 }}>{s.name}</span>
          {s.cached ? <Badge color={theme.textDim} bg="transparent">cached</Badge> : <span style={{ color: s.time === "0.0s" ? theme.textDim : theme.yellow, fontSize: 11 }}>{s.time}</span>}
        </div>
      ))}
      <Divider />
      <SectionLabel>layer diff</SectionLabel>
      {layers.map((l) => (
        <div key={l.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 0" }}>
          <span style={{ color: theme.brand, fontSize: 10, width: 80, flexShrink: 0 }}>{l.id.slice(0, 14)}</span>
          <span style={{ color: theme.textMuted, flex: 1 }}>{l.label}</span>
          <span style={{ color: l.base ? theme.blue : theme.green, fontWeight: 600, minWidth: 60, textAlign: "right" }}>{l.size}</span>
          {l.delta && <span style={{ color: theme.green, fontSize: 11 }}>{l.delta}</span>}
        </div>
      ))}
      <Divider />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <StatusDot color={theme.green} />
          <span style={{ color: theme.text, fontWeight: 600 }}>Build successful</span>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <span style={{ color: theme.textMuted }}>image <span style={{ color: theme.brand }}>myapp:latest</span></span>
          <span style={{ color: theme.textMuted }}>total <span style={{ color: theme.yellow }}>87.6 MB</span></span>
          <span style={{ color: theme.textMuted }}>elapsed <span style={{ color: theme.purple }}>46.1s</span></span>
        </div>
      </div>
    </div>
  );
}

function PushOutput() {
  const layers = [
    { id: "7f3a91b0", label: "app layer", size: "2.1 MB", status: "pushed", pct: 100 },
    { id: "e5f6a7b8", label: "npm modules", size: "14.3 MB", status: "pushed", pct: 100 },
    { id: "a1b2c3d4", label: "node:20-alpine base", size: "71.2 MB", status: "layer exists", pct: 100 },
    { id: "9b8c7d6e", label: "metadata", size: "1.2 KB", status: "pushed", pct: 100 },
  ];
  const sc = (s: string) => (s === "layer exists" ? theme.textDim : theme.green);
  return (
    <div>
      <Prompt cmd="docker push" arg="docker.io/acmecorp/myapp:latest" color={theme.orange} />
      <SectionLabel>layers</SectionLabel>
      {layers.map((l) => (
        <div key={l.id} style={{ marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
            <span style={{ color: sc(l.status), flexShrink: 0 }}>{l.status === "layer exists" ? "⊙" : "✓"}</span>
            <span style={{ color: theme.brand, fontSize: 10, width: 72, flexShrink: 0 }}>{l.id}</span>
            <span style={{ color: l.status === "layer exists" ? theme.textDim : theme.text, flex: 1 }}>{l.label}</span>
            <span style={{ color: theme.textMuted, fontSize: 11 }}>{l.size}</span>
            <span style={{ color: sc(l.status), fontSize: 11, minWidth: 80, textAlign: "right" }}>{l.status}</span>
          </div>
          <div style={{ paddingLeft: 88 }}>
            <ProgressBar percent={l.pct} color={sc(l.status)} height={4} />
          </div>
        </div>
      ))}
      <Divider />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <StatusDot color={theme.green} />
          <span style={{ color: theme.text, fontWeight: 600 }}>Push complete</span>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <span style={{ color: theme.textMuted }}>new data <span style={{ color: theme.orange }}>17.6 MB</span></span>
          <span style={{ color: theme.textMuted }}>elapsed <span style={{ color: theme.purple }}>8.3s</span></span>
        </div>
      </div>
    </div>
  );
}

function PullOutput() {
  const layers = [
    { id: "3c4d5e6f", label: "alpine base", size: "3.4 MB", status: "pull complete", pct: 100 },
    { id: "a7b8c9d0", label: "node runtime", size: "41.8 MB", status: "pull complete", pct: 100 },
    { id: "e1f2a3b4", label: "npm + yarn", size: "25.9 MB", status: "pull complete", pct: 100 },
    { id: "c5d6e7f8", label: "already exists", size: "1.2 KB", status: "already exists", pct: 100 },
  ];
  const sc = (s: string) => (s === "already exists" ? theme.textDim : theme.cyan);
  return (
    <div>
      <Prompt cmd="docker pull" arg="node:20-alpine" color={theme.cyan} />
      <SectionLabel>layers</SectionLabel>
      {layers.map((l) => (
        <div key={l.id} style={{ marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
            <span style={{ color: sc(l.status), flexShrink: 0 }}>{l.status === "already exists" ? "⊙" : "✓"}</span>
            <span style={{ color: theme.brand, fontSize: 10, width: 72, flexShrink: 0 }}>{l.id}</span>
            <span style={{ color: l.status === "already exists" ? theme.textDim : theme.text, flex: 1 }}>{l.label}</span>
            <span style={{ color: theme.textMuted, fontSize: 11 }}>{l.size}</span>
            <span style={{ color: sc(l.status), fontSize: 11, minWidth: 90, textAlign: "right" }}>{l.status}</span>
          </div>
          <div style={{ paddingLeft: 88 }}>
            <ProgressBar percent={l.pct} color={sc(l.status)} height={4} />
          </div>
        </div>
      ))}
      <Divider />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <StatusDot color={theme.cyan} />
          <span style={{ color: theme.text, fontWeight: 600 }}>Pull complete</span>
        </div>
        <span style={{ color: theme.textMuted }}>downloaded <span style={{ color: theme.cyan }}>71.1 MB</span></span>
      </div>
    </div>
  );
}

function RmOutput() {
  const containers = [
    { id: "f3a8b2c1d9e0", name: "myapp_dev", image: "myapp:latest", removed: true },
    { id: "7e6d5c4b3a29", name: "redis_cache", image: "redis:7-alpine", removed: true },
    { id: "2b1a0f9e8d7c", name: "postgres_test", image: "postgres:15", removed: true },
    { id: "9c8b7a6f5e4d", name: "nginx_proxy", image: "nginx:alpine", removed: false },
    { id: "4d3c2b1a0f9e", name: "worker_queue", image: "myapp:latest", removed: true },
  ];
  return (
    <div>
      <Prompt cmd="docker rm" arg="$(docker ps -aq -f status=exited)" color={theme.red} />
      <SectionLabel>containers</SectionLabel>
      {containers.map((c) => (
        <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "3px 0" }}>
          <span style={{ color: c.removed ? theme.red : theme.yellow, flexShrink: 0 }}>{c.removed ? "✕" : "⚠"}</span>
          <span style={{ color: theme.brand, fontSize: 10, width: 80, flexShrink: 0 }}>{c.id.slice(0, 12)}</span>
          <span style={{ color: c.removed ? theme.textMuted : theme.text, flex: 1 }}>{c.name}</span>
          <span style={{ color: theme.textDim, flex: 1 }}>{c.image}</span>
          {c.removed ? <Badge color={theme.red}>removed</Badge> : <Badge color={theme.yellow}>skipped</Badge>}
        </div>
      ))}
      <Divider />
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <StatusDot color={theme.green} />
        <span style={{ color: theme.text, fontWeight: 600 }}>Done</span>
        <span style={{ color: theme.textMuted, marginLeft: "auto" }}>removed <span style={{ color: theme.red }}>4</span></span>
        <span style={{ color: theme.textMuted }}>reclaimed <span style={{ color: theme.green }}>~48 MB</span></span>
      </div>
    </div>
  );
}

function ImagesOutput() {
  const images = [
    { repo: "myapp", tag: "latest", id: "7f3a91b0c8e2", created: "2 mins ago", size: 87.6, layers: 8 },
    { repo: "myapp", tag: "v1.2.3", id: "4c5d6e7f8a9b", created: "3 days ago", size: 86.1, layers: 8 },
    { repo: "nginx", tag: "alpine", id: "b3c4d5e6f7a8", created: "2 weeks ago", size: 41.0, layers: 6 },
    { repo: "postgres", tag: "15", id: "a1b2c3d4e5f6", created: "1 month ago", size: 379.2, layers: 14 },
    { repo: "redis", tag: "7-alpine", id: "9e8d7c6b5a4f", created: "3 weeks ago", size: 40.4, layers: 7 },
    { repo: "<none>", tag: "<none>", id: "f1e2d3c4b5a6", created: "1 week ago", size: 84.2, layers: 7 },
  ];
  const sizeColor = (s: number) => (s > 300 ? theme.red : s > 100 ? theme.yellow : theme.green);
  const maxSize = Math.max(...images.map((i) => i.size));
  const cols = "1fr 80px 96px 100px 1fr 50px";
  return (
    <div style={{ minWidth: 540 }}>
      <Prompt cmd="docker images" color={theme.purple} />
      <div style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "4px 0", borderBottom: `1px solid ${theme.border}`, marginBottom: 4 }}>
        {["REPOSITORY", "TAG", "IMAGE ID", "CREATED", "SIZE", "LAYERS"].map((h) => (
          <span key={h} style={{ color: theme.textDim, fontSize: 10, letterSpacing: "0.08em" }}>{h}</span>
        ))}
      </div>
      {images.map((img) => (
        <div key={img.id} style={{ display: "grid", gridTemplateColumns: cols, gap: 12, padding: "4px 0", opacity: img.repo === "<none>" ? 0.5 : 1 }}>
          <span style={{ color: img.repo === "<none>" ? theme.textDim : theme.blue }}>{img.repo}</span>
          <span style={{ color: img.tag === "<none>" ? theme.textDim : theme.brand }}>{img.tag}</span>
          <span style={{ color: theme.textDim }}>{img.id.slice(0, 12)}</span>
          <span style={{ color: theme.textMuted }}>{img.created}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: sizeColor(img.size), minWidth: 52 }}>{img.size.toFixed(1)} MB</span>
            <ProgressBar percent={(img.size / maxSize) * 100} color={sizeColor(img.size)} width="70px" height={4} />
          </div>
          <span style={{ color: theme.textDim }}>{img.layers}</span>
        </div>
      ))}
      <Divider />
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <span style={{ color: theme.textMuted }}>total <span style={{ color: theme.blue }}>6 images</span></span>
        <span style={{ color: theme.textMuted }}>dangling <span style={{ color: theme.yellow }}>1</span></span>
        <span style={{ color: theme.textMuted }}>total size <span style={{ color: theme.orange }}>718.5 MB</span></span>
      </div>
    </div>
  );
}

function ContainerOutput() {
  const containers = [
    { id: "9c8b7a6f5e4d", name: "nginx_proxy", image: "nginx:alpine", status: "running", uptime: "3 days", cpu: 0.4, mem: 4.2 },
    { id: "1a2b3c4d5e6f", name: "api_server", image: "myapp:latest", status: "running", uptime: "2 hours", cpu: 1.8, mem: 62.4 },
    { id: "7f8a9b0c1d2e", name: "postgres_db", image: "postgres:15", status: "running", uptime: "3 days", cpu: 0.1, mem: 84.7 },
    { id: "3d4e5f6a7b8c", name: "redis_cache", image: "redis:7-alpine", status: "running", uptime: "3 days", cpu: 0.0, mem: 8.1 },
    { id: "2e3f4a5b6c7d", name: "scheduler", image: "myapp:latest", status: "paused", uptime: "1 day", cpu: 0.0, mem: 44.1 },
  ];
  const statusColor = (s: string) => (s === "running" ? theme.green : s === "paused" ? theme.yellow : theme.red);
  const cpuColor = (c: number) => (c > 2 ? theme.orange : c > 0.5 ? theme.yellow : theme.green);
  const memColor = (m: number) => (m > 70 ? theme.red : m > 40 ? theme.yellow : theme.green);
  const cols = "90px 110px 110px 80px 80px 56px 70px";
  return (
    <div style={{ minWidth: 560 }}>
      <Prompt cmd="docker container ls" color={theme.teal} />
      <div style={{ display: "grid", gridTemplateColumns: cols, gap: 10, padding: "4px 0", borderBottom: `1px solid ${theme.border}`, marginBottom: 4 }}>
        {["ID", "NAME", "IMAGE", "STATUS", "UPTIME", "CPU%", "MEM"].map((h) => (
          <span key={h} style={{ color: theme.textDim, fontSize: 10, letterSpacing: "0.08em" }}>{h}</span>
        ))}
      </div>
      {containers.map((c) => (
        <div key={c.id} style={{ display: "grid", gridTemplateColumns: cols, gap: 10, padding: "4px 0" }}>
          <span style={{ color: theme.textDim }}>{c.id.slice(0, 10)}</span>
          <span style={{ color: theme.blue }}>{c.name}</span>
          <span style={{ color: theme.textMuted }}>{c.image}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <StatusDot color={statusColor(c.status)} />
            <span style={{ color: statusColor(c.status), fontSize: 11 }}>{c.status}</span>
          </div>
          <span style={{ color: theme.textMuted }}>{c.uptime}</span>
          <span style={{ color: cpuColor(c.cpu) }}>{c.cpu.toFixed(1)}%</span>
          <span style={{ color: memColor(c.mem) }}>{c.mem.toFixed(1)} MB</span>
        </div>
      ))}
      <Divider />
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <span style={{ color: theme.textMuted }}>running <span style={{ color: theme.green }}>4</span></span>
        <span style={{ color: theme.textMuted }}>paused <span style={{ color: theme.yellow }}>1</span></span>
        <span style={{ color: theme.textMuted }}>total mem <span style={{ color: theme.orange }}>203.5 MB</span></span>
      </div>
    </div>
  );
}

function DfOutput() {
  const categories = [
    { label: "Images", count: 6, size: 718.5, reclaimable: 84.2, color: theme.blue, pct: 62 },
    { label: "Containers", count: 5, size: 48.3, reclaimable: 0, color: theme.teal, pct: 4 },
    { label: "Volumes", count: 4, size: 312.7, reclaimable: 21.4, color: theme.purple, pct: 26 },
    { label: "Build cache", count: 128, size: 104.2, reclaimable: 104.2, color: theme.yellow, pct: 8 },
  ];
  return (
    <div>
      <Prompt cmd="docker system df" color={theme.yellow} />
      <SectionLabel>storage usage</SectionLabel>
      {categories.map((cat) => (
        <div key={cat.label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span style={{ color: cat.color, width: 90, flexShrink: 0, fontWeight: 600 }}>{cat.label}</span>
          <span style={{ color: theme.textMuted, width: 28, textAlign: "right" }}>{cat.count}</span>
          <span style={{ color: theme.orange, minWidth: 70, textAlign: "right" }}>{cat.size.toFixed(1)} MB</span>
          <div style={{ flex: 1, margin: "0 8px" }}>
            <ProgressBar percent={cat.pct} color={cat.color} height={8} />
          </div>
          {cat.reclaimable > 0 ? (
            <span style={{ color: theme.yellow, fontSize: 11, minWidth: 84, textAlign: "right" }}>↩ {cat.reclaimable.toFixed(1)} MB</span>
          ) : (
            <span style={{ color: theme.textDim, fontSize: 11, minWidth: 84, textAlign: "right" }}>—</span>
          )}
        </div>
      ))}
      <div style={{ height: 12, borderRadius: 6, overflow: "hidden", display: "flex", margin: "14px 0" }}>
        {categories.map((cat) => (
          <div key={cat.label} style={{ width: `${cat.pct}%`, background: cat.color }} />
        ))}
      </div>
      <Divider />
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <span style={{ color: theme.textMuted }}>total used <span style={{ color: theme.orange }}>1.18 GB</span></span>
        <span style={{ color: theme.textMuted }}>reclaimable <span style={{ color: theme.yellow }}>209.8 MB</span></span>
      </div>
    </div>
  );
}

function PruneOutput() {
  const deleted = [
    { type: "container", id: "f3a8b2c1d9e0", name: "myapp_dev_old", size: 0 },
    { type: "image", id: "f1e2d3c4b5a6", name: "<none>:<none>", size: 84.2 },
    { type: "volume", id: "myapp_data_v1", name: "myapp_data_v1", size: 21.4 },
    { type: "cache", id: "build-cache-01", name: "build cache layers", size: 104.2 },
  ];
  const tc = (t: string) => (t === "container" ? theme.teal : t === "image" ? theme.blue : t === "volume" ? theme.purple : theme.yellow);
  const ti = (t: string) => (t === "container" ? "◫" : t === "image" ? "◱" : t === "volume" ? "◻" : "◈");
  const total = deleted.reduce((a, b) => a + b.size, 0);
  return (
    <div>
      <Prompt cmd="docker system prune" arg="--volumes" color={theme.orange} />
      <div style={{ padding: "8px 10px", background: theme.warnBg, border: `1px solid ${tint(theme.yellow, 40)}`, borderRadius: 6, marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: theme.yellow }}>⚠</span>
        <span style={{ color: theme.yellow, fontSize: 11 }}>Removes all stopped containers, dangling images, unused networks and volumes.</span>
      </div>
      <SectionLabel>deleted resources</SectionLabel>
      {deleted.map((d) => (
        <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "3px 0" }}>
          <span style={{ color: tc(d.type), flexShrink: 0 }}>{ti(d.type)}</span>
          <Badge color={tc(d.type)}>{d.type}</Badge>
          <span style={{ color: d.size > 0 ? theme.textMuted : theme.textDim, flex: 1 }}>{d.name}</span>
          {d.size > 0 ? <span style={{ color: theme.red }}>-{d.size.toFixed(1)} MB</span> : <span style={{ color: theme.textDim }}>0 B</span>}
        </div>
      ))}
      <Divider />
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <StatusDot color={theme.green} />
        <span style={{ color: theme.text, fontWeight: 600 }}>Prune complete</span>
        <span style={{ color: theme.textMuted, marginLeft: "auto" }}>reclaimed <span style={{ color: theme.green }}>{total.toFixed(1)} MB</span></span>
      </div>
    </div>
  );
}

const OUTPUTS: Record<CmdId, () => ReactNode> = {
  build: BuildOutput,
  push: PushOutput,
  pull: PullOutput,
  rm: RmOutput,
  images: ImagesOutput,
  container: ContainerOutput,
  df: DfOutput,
  prune: PruneOutput,
};

export function DockttierPreview({ className }: { className?: string }) {
  const [active, setActive] = useState<CmdId>("build");
  const [auto, setAuto] = useState(true);

  // Gently cycle through commands until the visitor interacts.
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      setActive((cur) => {
        const i = COMMANDS.findIndex((c) => c.id === cur);
        return COMMANDS[(i + 1) % COMMANDS.length].id;
      });
    }, 3200);
    return () => clearInterval(id);
  }, [auto]);

  const Output = OUTPUTS[active];

  const tabStyle = (isActive: boolean): CSSProperties => ({
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "5px 11px",
    borderRadius: 6,
    border: isActive ? `1px solid ${tint(theme.brand, 45)}` : `1px solid ${theme.border}`,
    background: isActive ? tint(theme.brand, 11) : theme.bgPanel,
    color: isActive ? theme.brand : theme.textMuted,
    fontSize: 11,
    cursor: "pointer",
    fontFamily: "var(--font-mono)",
    fontWeight: isActive ? 600 : 400,
    transition: "all 0.15s",
    whiteSpace: "nowrap",
  });

  return (
    <div
      className={className}
      style={{ fontFamily: "var(--font-mono)", fontSize: 12, lineHeight: 1.7 }}
      onMouseEnter={() => setAuto(false)}
    >
      {/* Command tabs */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
        {COMMANDS.map((cmd) => (
          <button
            key={cmd.id}
            type="button"
            onClick={() => {
              setAuto(false);
              setActive(cmd.id);
            }}
            style={tabStyle(active === cmd.id)}
            aria-pressed={active === cmd.id}
          >
            <span style={{ fontSize: 13 }} aria-hidden="true">{cmd.icon}</span>
            {cmd.label}
          </button>
        ))}
      </div>

      {/* Terminal window */}
      <div
        style={{
          background: theme.bg,
          border: `1px solid ${theme.border}`,
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 30px 80px -30px var(--term-shadow)",
        }}
      >
        <div style={{ background: theme.bgPanel, borderBottom: `1px solid ${theme.border}`, padding: "9px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
          <span style={{ color: theme.textDim, fontSize: 11, marginLeft: 8 }}>~/projects/myapp</span>
          <span style={{ color: theme.brand, fontSize: 11, fontWeight: 600, marginLeft: 4 }}>zsh</span>
          <span style={{ color: theme.textDim, marginLeft: "auto", fontSize: 10, letterSpacing: "0.1em" }}>dockttier v0.1.0</span>
        </div>
        <div style={{ padding: "16px 18px", maxHeight: 380, minHeight: 360, overflowY: "auto", overflowX: "auto" }}>
          <Output />
        </div>
      </div>
    </div>
  );
}
