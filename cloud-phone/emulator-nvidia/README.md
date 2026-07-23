# Option B — Google Android Emulator containers (NVIDIA GPUs)

Use this path when your cloud server has an **NVIDIA** GPU (T4, A10, RTX…).
redroid's `gpu_mode=host` needs Mesa (Intel/AMD) and does not work with
NVIDIA's proprietary driver — but Google's official
[android-emulator-container-scripts](https://github.com/google/android-emulator-container-scripts)
do hardware GPU rendering on NVIDIA and ship a WebRTC web client, which is
essentially how commercial cloud-Android services are built.

## Host requirements

- `/dev/kvm` — bare metal, or a VM with nested virtualization enabled
  (most dedicated GPU instances qualify; run `../check-host.sh` to verify)
- NVIDIA driver + [nvidia-container-toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)
  (`docker run --rm --gpus all nvidia/cuda:12.4.1-base-ubuntu22.04 nvidia-smi` must work)
- Docker + docker compose, Python 3.9+

## Setup

```bash
./bootstrap.sh
```

The script clones Google's repo, installs their `emu-docker` tool, accepts
the Android SDK licenses, and drops you into their interactive image builder.
When it asks:

- pick a recent **stable** emulator build,
- pick a **google_apis_playstore x86_64** system image (Android 12+),
- answer **yes** to GPU support.

Then build the WebRTC web frontend (from inside the cloned repo):

```bash
source venv/bin/activate
./create_web_container.sh -g     # -g = GPU-enabled emulator
docker compose -f js/docker/docker-compose-build.yaml up -d
```

Open `https://localhost` (self-signed cert) for the streamed emulator.
Same security rule as Option A: don't expose it publicly — tunnel via
Tailscale or SSH.

## Notes

- The emulator's WebRTC stream is hardware-encoded and quite playable; you
  can also `adb connect` and use scrcpy exactly like the redroid path.
- ARM-only games: Android 11+ *google_apis* x86_64 images include Google's
  ARM-to-x86 translation, so compatibility is generally better than stock
  redroid on x86.
