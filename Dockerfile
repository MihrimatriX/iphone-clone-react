FROM oven/bun:1.4.2-alpine AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN --mount=type=cache,target=/root/.bun/install/cache bun install --frozen-lockfile --production --omit=peer
COPY src src
COPY public public
COPY scripts scripts
# Client: code-split bundle (three.js only loads in 3D mode), precompressed with brotli and gzip.
# dist/assets is a copy of public/assets, which the server already serves on /assets.
RUN bun run build && rm -rf dist/assets && bun scripts/compress.ts dist
# Server: frame-check API, /assets and the static client above.
RUN bun build src/index.ts --target=bun --production --outdir=server

FROM oven/bun:1.4.2-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY public public
COPY --from=build /app/dist dist
COPY --from=build /app/server server
USER bun
EXPOSE 3000
CMD ["bun", "server/index.js"]
