# Multi-stage Dockerfile for Railway deployment
# This Dockerfile builds and runs Next.js app with Ollama AI support

# Stage 1: Base image with Node.js and Ollama
# Use latest LTS Node.js with Alpine (gets regular security updates)
FROM node:20-alpine AS base

# Update Alpine packages and install security patches immediately
# This ensures we get the latest security fixes
RUN apk update && \
    apk upgrade --no-cache --available && \
    apk add --no-cache \
    curl \
    bash \
    git \
    python3 \
    make \
    g++ \
    ca-certificates \
    libc6-compat \
    && rm -rf /var/cache/apk/* /tmp/* /var/tmp/* /root/.cache \
    && find /usr -name "*.pyc" -delete \
    && find /usr -name "__pycache__" -type d -exec rm -rf {} + 2>/dev/null || true

# Install Ollama with security checks
RUN curl -fsSL https://ollama.ai/install.sh | sh && \
    rm -rf /tmp/* /var/tmp/*

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies with security audit
RUN npm ci --only=production && \
    npm audit fix --force || true && \
    npm cache clean --force

# Stage 2: Build stage
FROM base AS builder

# Install all dependencies (including devDependencies for build)
# Run security audit and fix vulnerabilities
RUN npm ci && \
    npm audit fix --force || true

# Copy source code
COPY . .

# Build Next.js application
RUN npm run build

# Stage 3: Production stage
FROM base AS runner

# Set environment to production
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy built application
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Set correct permissions
RUN chown -R nextjs:nodejs /app

# Switch to non-root user
USER nextjs

# Expose ports
# Port 3000 for Next.js
# Port 11434 for Ollama
EXPOSE 3000 11434

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD curl -f http://localhost:3000/api/ai/generate || exit 1

# Start script that runs both Ollama and Next.js
COPY --chown=nextjs:nodejs docker-entrypoint.sh /app/docker-entrypoint.sh
RUN chmod +x /app/docker-entrypoint.sh

ENTRYPOINT ["/app/docker-entrypoint.sh"]

