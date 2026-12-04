# ==============================================================================
# ASPIRE1 — MULTI-STAGE PRODUCTION DOCKERFILE
# Node.js 20 Alpine | Minimal Attack Surface | Secure Non-Root Execution
# ==============================================================================

# ---- Stage 1: Build Stage ----
FROM node:20-alpine AS builder

WORKDIR /app

# Install system dependencies needed for native builds
RUN apk add --no-cache libc6-compat python3 make g++

# Copy dependency manifests
COPY package.json package-lock.json ./

# Install all dependencies (including devDependencies for build)
RUN npm ci

# Copy application source code
COPY . .

# Build frontend assets
RUN npm run build

# ---- Stage 2: Production Runner ----
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001

# Add secure non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 aspire1

# Install only production dependencies
COPY package.json package-lock.json ./

RUN npm ci --omit=dev && \
    npm cache clean --force

# Copy built distribution from builder
COPY --from=builder --chown=aspire1:nodejs /app/dist ./dist
COPY --from=builder --chown=aspire1:nodejs /app/public ./public
COPY --from=builder --chown=aspire1:nodejs /app/server ./server
COPY --from=builder --chown=aspire1:nodejs /app/src/data ./src/data
COPY --from=builder --chown=aspire1:nodejs /app/src/services ./src/services
COPY --from=builder --chown=aspire1:nodejs /app/src/types ./src/types
COPY --from=builder --chown=aspire1:nodejs /app/tsconfig.json ./tsconfig.json
COPY --chown=aspire1:nodejs scripts/start_production.sh ./scripts/start_production.sh
RUN chmod +x ./scripts/start_production.sh

# Create writable directory for local JSON database fallback and logs
RUN mkdir -p /app/server/data && chown -R aspire1:nodejs /app/server/data

USER aspire1

EXPOSE 3001

# Health check probe against Express /healthz endpoint
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3001/healthz || exit 1

# Start production server with automated Prisma migration support
CMD ["./scripts/start_production.sh"]
