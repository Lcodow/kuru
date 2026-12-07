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
# pages render at request time from the CMS in the /data volume, so the build never reads the database;
# the placeholder only lets Payload load. Set the real PAYLOAD_SECRET and DATABASE_URL as runtime env.
RUN DATABASE_URL=file:/tmp/build.db PAYLOAD_SECRET=build-only-placeholder pnpm build

FROM base AS runner
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000
COPY --from=builder /app ./
EXPOSE 3000
CMD ["pnpm", "start"]
