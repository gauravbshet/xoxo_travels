# The Next.js site as a plain Node.js server, for Cloudflare Containers (linux/amd64).
# Build stage: needs .env.production (live NEXT_PUBLIC_* values, and DATABASE_URL so pages can be
# pre-built from the real data). Only the final stage is shipped, and env files are removed from it.
FROM --platform=linux/amd64 node:24-slim AS build
WORKDIR /app
COPY . .
RUN npm ci
ENV NEXT_OUTPUT=standalone NEXT_TELEMETRY_DISABLED=1
RUN npx next build

FROM --platform=linux/amd64 node:24-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
# Settings come from Cloudflare secrets at start, never from files baked into the image.
RUN rm -f .env .env.*
USER node
EXPOSE 3000
CMD ["node", "--max-http-header-size=65536", "server.js"]
