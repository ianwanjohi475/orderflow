#!/usr/bin/env bash
# setup-host.sh — prepare an Ubuntu host for the redroid cloud phone.
# Installs docker (if missing) and loads the binder kernel modules redroid needs.
# Run as root: sudo ./setup-host.sh
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "Run as root: sudo $0" >&2
  exit 1
fi

echo "== 1/3 Docker =="
if ! command -v docker >/dev/null 2>&1; then
  apt-get update
  apt-get install -y docker.io docker-compose-v2
  systemctl enable --now docker
else
  echo "docker already installed, skipping"
fi

echo "== 2/3 binder kernel modules =="
# Ubuntu ships binder as a module in linux-modules-extra.
if ! modinfo binder_linux >/dev/null 2>&1 && ! grep -qw binder /proc/filesystems; then
  apt-get install -y "linux-modules-extra-$(uname -r)"
fi

if modinfo binder_linux >/dev/null 2>&1; then
  modprobe binder_linux devices="binder,hwbinder,vndbinder"
  # persist across reboots
  echo "binder_linux" > /etc/modules-load.d/redroid-binder.conf
  echo 'options binder_linux devices="binder,hwbinder,vndbinder"' \
    > /etc/modprobe.d/redroid-binder.conf
  echo "binder_linux loaded and persisted"
else
  echo "binder appears built into the kernel — nothing to load"
fi

# ashmem is only needed on older kernels; ignore failure on modern ones (memfd is used instead)
modprobe ashmem_linux 2>/dev/null || true

echo "== 3/3 GPU render node permissions =="
if ls /dev/dri/renderD* >/dev/null 2>&1; then
  echo "GPU render node found: $(ls /dev/dri/renderD*)"
else
  echo "WARNING: no /dev/dri render node — redroid will fall back to software rendering." >&2
fi

echo
echo "Done. Next: cd redroid && docker compose up -d --build"
