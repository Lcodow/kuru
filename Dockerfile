# KURU web — Next.js + Payload (SQLite). Content and uploads live in /data and /app/media; mount both as volumes.
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat && corepack enable pnpm
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm i --frozen-lockfile

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# the build reads the CMS, so it needs a database: pass DATABASE_URL / PAYLOAD_SECRET as build args
ARG DATABASE_URL=file:/data/kuru.db
ARG PAYLOAD_SECRET
ENV DATABASE_URL=$DATABASE_URL PAYLOAD_SECRET=$PAYLOAD_SECRET
RUN pnpm build

FROM base AS runner
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000
COPY --from=builder /app ./
EXPOSE 3000
CMD ["pnpm", "start"]
