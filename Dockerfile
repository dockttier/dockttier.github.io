# syntax=docker/dockerfile:1.7

###############################################################################
# Dockttier landing — production-grade, security-focused multi-stage build.
# Uses Next.js standalone output, a non-root runtime user, pinned base images,
# and a minimal final layer to keep the attack surface small.
###############################################################################

# ----- 1. Dependencies -------------------------------------------------------
FROM node:22.21.0-alpine3.21 AS deps
# libc compatibility for some native deps.
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the lockfile only (reproducible builds).
COPY package.json package-lock.json* ./
RUN npm ci

# ----- 2. Builder ------------------------------------------------------------
FROM node:22.21.0-alpine3.21 AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ----- 3. Runner -------------------------------------------------------------
FROM node:22.21.0-alpine3.21 AS runner
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# Create an unprivileged user to run the app.
RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

# Copy only the standalone server, static assets and public files.
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000

# Lightweight healthcheck against the running server.
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
