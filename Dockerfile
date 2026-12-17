FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund
# Self-hosted diagram editor for the diagrams extension. --build-arg DIAGRAMS=0 skips it (existing diagrams still show).
ARG DIAGRAMS=1
COPY extensions extensions
RUN if [ "$DIAGRAMS" = "1" ]; then apk add --no-cache git && node extensions/diagrams/scripts/fetch-drawio.mjs; fi

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production DATA_DIR=/data
COPY --from=deps /app/node_modules node_modules
COPY --from=deps /app/extensions extensions
COPY package.json ./
COPY server server
COPY web web
RUN mkdir -p /data && chown node:node /data
USER node
VOLUME /data
EXPOSE 4000
CMD ["node", "server/app/wikistead.mjs"]
