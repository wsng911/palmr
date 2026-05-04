FROM node:24-alpine AS builder
WORKDIR /app
RUN apk add --no-cache git && git config --global user.email "dev@example.com" && git config --global user.name "dev"
RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN git init && git add -A && git commit -m "init" || true
RUN pnpm build
FROM node:24-alpine
WORKDIR /app
COPY --from=builder /app/apps/web/.next/standalone ./
COPY --from=builder /app/apps/web/.next/static ./.next/static
COPY --from=builder /app/apps/web/public ./public
RUN mkdir -p /app/data
ENV NODE_ENV=production PORT=5487
EXPOSE 5487
CMD ["node","server.js"]
