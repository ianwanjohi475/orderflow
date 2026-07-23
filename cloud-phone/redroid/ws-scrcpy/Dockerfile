# ws-scrcpy: scrcpy in the browser (screen + touch/keyboard input over websocket)
FROM node:18-bullseye AS build
RUN apt-get update && apt-get install -y --no-install-recommends git python3 make g++ \
    && rm -rf /var/lib/apt/lists/* \
    && git clone --depth 1 https://github.com/NetrisTV/ws-scrcpy.git /build
WORKDIR /build
RUN npm ci && npm run dist

FROM node:18-bullseye-slim
RUN apt-get update && apt-get install -y --no-install-recommends adb \
    && rm -rf /var/lib/apt/lists/*
COPY --from=build /build/dist /app
WORKDIR /app
RUN npm ci --omit=dev
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh
EXPOSE 8000
ENTRYPOINT ["/entrypoint.sh"]
