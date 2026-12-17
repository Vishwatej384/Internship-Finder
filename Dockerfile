FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY *.jsx client.js style.css index.html ./
RUN npm run build
FROM node:24-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
COPY server.js model.js auth.js validate.js api.js ./
USER node
EXPOSE 5000
CMD ["node","server.js"]
