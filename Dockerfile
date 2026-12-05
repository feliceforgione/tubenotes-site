# syntax=docker/dockerfile:1
# Static export (next.config: output "export"): Node is only needed to build.
# The runtime image is nginx serving out/, with no Node or npm in it.
FROM node:22-alpine AS build
WORKDIR /app
# husky's "prepare" script fails without .git
ENV HUSKY=0 NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
# Cache mounts (npm here, .next/cache below) only help when the build cache is
# on: in Coolify, leave "Disable Build Cache" unticked.
RUN --mount=type=cache,target=/root/.npm npm ci --no-audit --no-fund

# Build-time NEXT_PUBLIC_* values would go here (ARG X + ENV X=$X), after
# `npm ci` so changing a value doesn't force a reinstall. None are used today.
COPY . .
# Next's compile cache persists between builds, so only changed code recompiles
RUN --mount=type=cache,target=/app/.next/cache npm run build

FROM nginxinc/nginx-unprivileged:alpine AS runner
# Runs as the non-root "nginx" user on 8080. nginx.conf listens on IPv4 and
# IPv6: Alpine resolves "localhost" to ::1, and Coolify's health check
# (wget localhost) fails against an IPv4-only listener.
USER root
# The upstream image lags behind Alpine security fixes (Grype found criticals in
# curl, zlib, brotli...), so patch OS packages. curl isn't needed: Coolify's
# health check falls back to busybox wget.
RUN apk upgrade --no-cache && apk del --no-cache curl
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
USER nginx
EXPOSE 8080
