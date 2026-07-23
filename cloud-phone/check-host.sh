#!/usr/bin/env bash
# check-host.sh — can this machine run a GPU-accelerated cloud phone?
# Run on any candidate host: ./check-host.sh
set -u

ok()   { printf '  \033[32m✅ %s\033[0m\n' "$1"; }
bad()  { printf '  \033[31m❌ %s\033[0m\n' "$1"; }
warn() { printf '  \033[33m⚠️  %s\033[0m\n' "$1"; }

echo "== Cloud Phone host check =="
echo

# --- WSL detection -----------------------------------------------------------
IS_WSL=0
if grep -qiE 'microsoft|wsl' /proc/sys/kernel/osrelease 2>/dev/null; then
  IS_WSL=1
  bad "This is WSL2. Your Windows GPU is exposed as /dev/dxg, which Android's"
  echo "     graphics stack cannot use. GPU-accelerated redroid is NOT possible here."
  echo "     Use a native Linux host (dual-boot, spare PC, or cloud server)."
else
  ok "Native Linux kernel ($(uname -r))"
fi

# --- GPU / DRM render node ---------------------------------------------------
HAS_DRI=0
GPU_VENDOR="none"
if ls /dev/dri/renderD* >/dev/null 2>&1; then
  HAS_DRI=1
  for card in /sys/class/drm/renderD*/device/vendor; do
    [ -r "$card" ] || continue
    case "$(cat "$card")" in
      0x8086) GPU_VENDOR="intel" ;;
      0x1002) GPU_VENDOR="amd" ;;
      0x10de) GPU_VENDOR="nvidia" ;;
    esac
  done
  ok "DRM render node present (/dev/dri, vendor: $GPU_VENDOR)"
else
  bad "No /dev/dri render node — no Linux-native GPU visible"
fi

HAS_NVIDIA=0
if command -v nvidia-smi >/dev/null 2>&1 && nvidia-smi >/dev/null 2>&1; then
  HAS_NVIDIA=1
  ok "NVIDIA driver working: $(nvidia-smi --query-gpu=name --format=csv,noheader | head -1)"
fi

# --- binder (required by redroid) -------------------------------------------
BINDER=0
if [ -d /sys/module/binder ] || modinfo binder_linux >/dev/null 2>&1 \
   || grep -qw binder /proc/filesystems 2>/dev/null; then
  BINDER=1
  ok "binder available (built-in or loadable module)"
else
  warn "binder module not found — on Ubuntu run: sudo apt install linux-modules-extra-\$(uname -r)"
fi

# --- KVM (required by emulator path) ----------------------------------------
HAS_KVM=0
if [ -e /dev/kvm ]; then HAS_KVM=1; ok "/dev/kvm present"; else warn "no /dev/kvm (only needed for the NVIDIA/emulator path)"; fi

# --- docker ------------------------------------------------------------------
if command -v docker >/dev/null 2>&1; then
  ok "docker installed ($(docker --version 2>/dev/null | cut -d, -f1))"
else
  warn "docker not installed — setup-host.sh will install it"
fi

# --- Verdict -----------------------------------------------------------------
echo
echo "== Verdict =="
if [ "$IS_WSL" = 1 ]; then
  bad "WSL2: cannot do GPU-accelerated Android. Use this script on a native Linux host."
  exit 1
fi
if [ "$HAS_DRI" = 1 ] && { [ "$GPU_VENDOR" = intel ] || [ "$GPU_VENDOR" = amd ]; }; then
  ok "READY for Option A (redroid, gpu_mode=host). Run: sudo ./setup-host.sh && cd redroid && docker compose up -d --build"
elif [ "$HAS_NVIDIA" = 1 ] && [ "$HAS_KVM" = 1 ]; then
  ok "READY for Option B (Google emulator + NVIDIA). See emulator-nvidia/README.md"
elif [ "$HAS_NVIDIA" = 1 ]; then
  warn "NVIDIA GPU but no /dev/kvm — enable nested virtualization / use bare metal for Option B."
  exit 1
else
  bad "No usable GPU for hardware rendering. redroid will run software-only (not good for games)."
  exit 1
fi
