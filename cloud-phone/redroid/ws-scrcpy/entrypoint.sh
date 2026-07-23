#!/usr/bin/env bash
set -eu

REDROID_HOST="${REDROID_HOST:-redroid}"

adb start-server

# redroid takes a minute to boot on first run; keep retrying the connection.
until adb connect "${REDROID_HOST}:5555" 2>/dev/null | grep -q connected; do
  echo "waiting for ${REDROID_HOST}:5555 ..."
  sleep 3
done
echo "adb connected to ${REDROID_HOST}:5555"

exec npm start
