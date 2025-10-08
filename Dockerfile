# syntax=docker/dockerfile:1
FROM node:20-alpine AS base
WORKDIR /app
COPY package.json package-lock.json* yarn.lock* pnpm-lock.yaml* ./
RUN npm ci || npm install
COPY client ./client
COPY server ./server

FROM base AS build
WORKDIR /app
RUN npm run build -w client

FROM node:20-alpine AS server
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app /app
WORKDIR /app/server
RUN npm ci --omit=dev || npm install --omit=dev
EXPOSE 3000
CMD ["node", "src/index.js"]
