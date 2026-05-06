FROM oven/bun:1 AS base
WORKDIR /app

# Etapa de dependências — só é refeita quando package.json ou bun.lockb mudam
FROM base AS dependencies
COPY bun.lockb package.json ./
RUN bun install

# Etapa de build — só recompila o código fonte
FROM base AS build
COPY --from=dependencies /app/node_modules ./node_modules
# Copia apenas o necessário para o build (evita invalidar cache com arquivos irrelevantes)
COPY package.json ./
COPY src ./src
COPY tsconfig.json tsconfig.build.json nest-cli.json ./
RUN bun run build && \
    bun add -d tsc-alias && \
    bunx tsc-alias

# Imagem de produção — mínima e sem ferramentas de build
FROM node:20-alpine AS production
ENV NODE_ENV=production
ENV PORT=3000

WORKDIR /app
RUN apk add --no-cache python3 make g++ curl

COPY package.json ./
COPY --from=dependencies /app/node_modules ./node_modules
# Rebuild do bcrypt para a arquitetura da imagem de produção
RUN npm rebuild bcrypt --build-from-source || npm install bcrypt --build-from-source
RUN npm rebuild mysql2 || npm install mysql2

COPY --from=build /app/dist ./dist
COPY --from=build /app/src/i18n ./src/i18n

EXPOSE 3000
STOPSIGNAL SIGTERM
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD curl -f http://localhost:3000/ || exit 1
CMD ["node", "dist/main.js"]
