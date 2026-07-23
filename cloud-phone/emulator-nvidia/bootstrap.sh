#!/usr/bin/env bash
# bootstrap.sh — set up Google's android-emulator-container-scripts for
# GPU-accelerated Android on an NVIDIA + KVM host. See README.md in this dir.
set -euo pipefail

if [ ! -e /dev/kvm ]; then
  echo "ERROR: /dev/kvm missing. Bare metal or nested virtualization required." >&2
  exit 1
fi
if ! command -v nvidia-smi >/dev/null 2>&1 || ! nvidia-smi >/dev/null 2>&1; then
  echo "ERROR: NVIDIA driver not working (nvidia-smi failed)." >&2
  exit 1
fi
if ! docker info 2>/dev/null | grep -qi nvidia; then
  echo "WARNING: nvidia-container-toolkit may not be configured for docker." >&2
  echo "         Install it and re-run: https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/" >&2
fi

REPO_DIR="${REPO_DIR:-$HOME/android-emulator-container-scripts}"
if [ ! -d "$REPO_DIR" ]; then
  git clone https://github.com/google/android-emulator-container-scripts.git "$REPO_DIR"
fi
cd "$REPO_DIR"

python3 -m venv venv
# shellcheck disable=SC1091
source venv/bin/activate
pip install --upgrade pip
pip install -e .

emu-docker licenses --accept

echo
echo "Launching Google's interactive builder."
echo "Pick: stable emulator, google_apis_playstore x86_64 (Android 12+), GPU: yes."
emu-docker interactive --start

echo
echo "Emulator container started. For the WebRTC browser frontend, run:"
echo "  cd $REPO_DIR && source venv/bin/activate"
echo "  ./create_web_container.sh -g"
echo "  docker compose -f js/docker/docker-compose-build.yaml up -d"
