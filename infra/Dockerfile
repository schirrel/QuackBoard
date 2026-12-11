FROM node:24-alpine AS base
# ============================================================================
# STAGE 1: Instalar dependências 
# ============================================================================
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY webapp/package.json webapp/package-lock.json ./
RUN npm ci

# ============================================================================
# STAGE 2: Build do app
# ============================================================================

FROM base AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY webapp/ ./
RUN npm run build

# ============================================================================
# STAGE 3: Imagem de produção (mínima)
# ============================================================================

FROM base AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8000
COPY --link --from=build /app/.output ./.output
USER node
EXPOSE 8000

# Healthcheck do próprio servidor
HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -q --spider http://localhost:8000/ || exit 1

CMD ["node", ".output/server/index.mjs"]