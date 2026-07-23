# Cloud Phone — GPU-accelerated Android in Docker

A self-hosted "cloud phone" you can play games on, like BlueStacks or Xbox Cloud
Gaming — but running on *your* Linux host and streamed to your browser or the
scrcpy desktop client.

## Why your WSL2 redroid can't do this (the short version)

| Setup              | Where it runs        | GPU it uses                  | Games? |
|--------------------|----------------------|------------------------------|--------|
| BlueStacks         | Local VM on Windows  | Your real Windows GPU        | ✅     |
| Xbox Cloud         | Microsoft's servers  | Their datacenter GPU         | ✅     |
| redroid in WSL2    | Local container      | ❌ none (software rendering) | ❌     |
| **This stack**     | Native Linux host    | Host GPU via `/dev/dri`      | ✅     |

WSL2 exposes your Windows GPU as `/dev/dxg`, a Microsoft paravirtual device
that only works with Mesa's special `d3d12` driver. Android's graphics stack
(what redroid ships) needs a **real Linux DRM device** — `/dev/dri/renderD128`
with a native Mesa driver (i915/amdgpu). WSL2 simply doesn't have one, so
redroid falls back to SwiftShader (CPU) rendering. No config flag fixes this.

**You need a machine with a Linux-native GPU.** Any of these work:

1. **A spare PC / your PC dual-booted into Ubuntu** with an Intel iGPU or AMD
   GPU → use the [redroid stack](#option-a--redroid-intelamd-gpu) below. This
   is the closest thing to "BlueStacks but self-hosted".
2. **A cloud VM or bare-metal server with an Intel/AMD GPU** (many budget
   bare-metal providers ship Intel iGPUs) → same redroid stack. This is your
   actual "cloud phone".
3. **A cloud VM with an NVIDIA GPU** (T4/A10 etc.) → redroid does *not*
   support NVIDIA's proprietary driver; use the
   [Google emulator stack](#option-b--android-emulator-nvidia-gpu) instead.

Run `./check-host.sh` on any candidate machine — it tells you which option
(if any) that machine supports.

## Quick start

```bash
# On the target Linux host (Ubuntu 22.04+ recommended):
./check-host.sh          # 1. verify the host qualifies
sudo ./setup-host.sh     # 2. install docker + load binder kernel modules
cd redroid
docker compose up -d --build   # 3. boot the phone + web streamer
```

Then open **http://localhost:8000** (ws-scrcpy) — you'll see the Android
screen in your browser with touch/keyboard input. First boot takes a minute
or two.

### Playing from another machine (the "cloud" part)

The compose file binds everything to `127.0.0.1` on purpose — **never expose
adb (5555) or the web UI to the public internet**; an open adb port is
root-equivalent access to the phone. Reach it one of these ways:

- **Tailscale (recommended):** install Tailscale on the server and your
  devices, then browse to `http://<server-tailscale-ip>:8000`. To allow this,
  change the port bindings in `docker-compose.yml` from `127.0.0.1:` to your
  tailscale interface IP or `0.0.0.0` *only if* the server firewall blocks
  the ports publicly.
- **SSH tunnel:** `ssh -L 8000:localhost:8000 -L 5555:localhost:5555 user@server`
  then open `http://localhost:8000` locally.

### Best gaming experience: scrcpy desktop client

The browser (ws-scrcpy) is convenient, but the native **scrcpy** client has
lower latency and better input handling — this is what makes it feel like
BlueStacks. On your Windows machine (with the tunnel/Tailscale up):

```powershell
adb connect localhost:5555   # or <tailscale-ip>:5555
scrcpy -s localhost:5555 --video-bit-rate 8M --max-fps 60
```

## Option A — redroid (Intel/AMD GPU)

Everything is in [`redroid/`](redroid/). Key settings in
`docker-compose.yml`:

- `androidboot.redroid_gpu_mode=host` — renders on the host GPU via
  `/dev/dri` (this is the whole point).
- Resolution/DPI/FPS via `WIDTH`/`HEIGHT`/`DPI`/`FPS` env vars
  (defaults 1280×720@60, a good balance for streaming).

### Installing games

```bash
adb connect localhost:5555
adb install game.apk
```

For Play Store access and ARM-only games, note the caveat below.

### ⚠️ The ARM game caveat (read this before renting a server)

Most x86 servers run the x86_64 redroid image, but **many Android games ship
ARM-only native code**. Stock redroid has no ARM translation, so those games
won't launch. Fixes:

- Use [redroid-script](https://github.com/ayasa520/redroid-script) to build a
  patched redroid image with **libndk** (good on AMD) or **libhoudini**
  (good on Intel) ARM translation, plus optional GApps/Magisk. Point the
  compose file's `image:` at your patched image. Translation compatibility is
  good but not universal — test your specific games.
- Or rent an **ARM (Ampere) server** and use the arm64 redroid image — games
  run natively, but ARM servers with usable GPUs are rare, so expect
  software rendering for 3D there.

## Option B — Android Emulator (NVIDIA GPU)

For NVIDIA cloud instances (T4, A10, RTX-anything), redroid won't do GPU
mode, but **Google's official Android emulator containers** do hardware GPU
rendering on NVIDIA + KVM, with built-in WebRTC streaming (this is closer to
how commercial cloud-Android services work). Requirements: `/dev/kvm` on the
host (bare metal or a VM with nested virtualization) + nvidia-container-toolkit.

See [`emulator-nvidia/`](emulator-nvidia/) — `bootstrap.sh` walks through
building the containers with Google's `emu-docker` tool.

## What performance to expect

- Intel iGPU (UHD 630+) at 720p: light/mid 3D games run well; heavy titles
  (Genshin-class) need a real dGPU.
- Streaming adds ~30–80 ms latency on a good link — fine for RPGs, gacha,
  strategy; noticeable for competitive shooters.
- CPU matters too: give redroid 4+ cores.
