# Merge Gardens Bot

A computer-vision bot that plays **Merge Gardens** (Plarium Play, Windows)
hands-free: taps charged producers, collects drops, performs efficient
5-merges, follows Daisy's quests, levels up to unlock new areas, solves
match-3 puzzles for coins, grabs free shop items — and **cancels anything
that asks for gems or real money**.

> ⚠️ **Ban risk — read this.** Automation violates Plarium's Terms of Use and
> they actively detect and ban bot accounts. This bot uses humanized input
> and play/rest pacing to lower its profile, but the risk is real and
> permanent account loss is possible. Use at your own risk.

## How it works

No memory hacking, no modified game files — the bot sees the screen and
moves the mouse, exactly like you do:

```
capture window  →  recognize UI via template matching  →  decide by priority  →  humanized clicks/drags
     (mss)                  (OpenCV)                        (bot/brain.py)        (pydirectinput)
```

Because it's vision-based, it must be **taught what your screen looks like
once**, by cropping small reference images ("templates") from screenshots —
there's a guided tool for that, and it takes about 20–30 minutes.

## Setup (on your Windows PC)

1. Install [Python 3.10+](https://www.python.org/downloads/) (check "Add to PATH").
2. ```
   cd merge-gardens-bot
   pip install -r requirements.txt
   ```
3. Open Merge Gardens **windowed**, at the size you'll always use.
4. Capture templates (the bot's "eyes"):
   ```
   python tools/capture_templates.py
   ```
   Follow **templates/README.md** — it's a full checklist of what to capture
   and what to name each crop. Start with `anchors/`, `buttons/`, `markers/`,
   and `ui/`; add `items/`, `pickups/`, and `tiles/` as you go.
5. Verify the bot sees correctly:
   ```
   python tools/debug_vision.py
   ```
   Green boxes should land on the right elements. Tune `vision.threshold`
   in `config.yaml` if needed (higher = stricter).
6. Measure your board's cell size (px between two adjacent items on the
   garden grid) and set `garden.cell_px` in `config.yaml`.

## Run

```
python run_bot.py
```

Leave it running — it waits in the background and starts playing whenever
the game window is open, then goes back to waiting when you close the game.

- **F8** pause/resume · **F9** quit · emergency stop: slam the mouse into the
  top-left corner of the screen.
- Logs: `logs/bot.log`; unrecognized screens are saved as PNGs in `logs/`
  so you know which template to capture next.

## What it does, in priority order

1. **Popups** — claims free rewards; **cancels every gem/cash prompt** (the
   no-spend rule is hard-coded, see STRATEGY.md).
2. **Match-3 puzzles** — greedy best-swap solver; never buys moves/boosters.
3. **Quests** — presses Find, and **Level Up** the moment it's available
   (leveling is what unlocks new areas).
4. **Shop** — collects free items only, then leaves.
5. **Garden** — taps every "Tap!" producer, collects coins/XP/chests,
   merges items (arranging **5-merges** for double output), skips sleeping
   wildlife automatically.

## Honest limitations

- **Not literally "perfect"** — progress is capped by the game's server-side
  timers (producer charges, egg timers, puzzle lives, XP). The bot converts
  everything the game offers, at the game's designed pace.
- **Needs the window visible** on screen and owns the mouse while acting.
  It cannot click a minimized/hidden window (the game engine ignores
  synthetic background input). Best setup: a spare monitor, or run it while
  you're away from the PC.
- **Game updates can break templates** — art changes mean re-capturing a few
  crops. The debug viewer makes this a 2-minute fix.
- Camera panning: keep the garden zoomed/framed consistently; the merge
  workspace (`garden.merge_region`) assumes a stable view.

## Project layout

```
run_bot.py                entry point
config.yaml               all tuning knobs
bot/window.py             game-window tracking (pywin32, DPI-aware)
bot/vision.py             capture + template matching (mss, OpenCV)
bot/controls.py           humanized mouse (bezier paths, jitter)
bot/humanizer.py          timing noise + play/rest session pacing
bot/state.py              which screen are we on?
bot/brain.py              the decision loop
bot/actions/popups.py     dialog handling + the no-spend rule
bot/actions/garden.py     tap producers, collect pickups
bot/actions/merging.py    3-merge and 5-merge planning/execution
bot/actions/quests.py     Find / Level Up
bot/actions/shop.py       free items only
bot/actions/puzzle.py     match-3 grid reader + greedy solver
tools/capture_templates.py  guided template cropper
tools/debug_vision.py       live view of what the bot sees
templates/README.md         capture checklist (start here)
STRATEGY.md                 the game knowledge behind the logic
```
