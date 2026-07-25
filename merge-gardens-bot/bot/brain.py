"""The decision loop.

Every cycle: capture the window, classify the screen, act by priority:

  1. Popups        -> claim free things, cancel anything that costs money
  2. Puzzle board  -> solve match-3 (earns coins)
  3. Quest panel   -> Level Up if ready, else follow a quest
  4. Shop          -> grab free items only, then leave
  5. Garden        -> tap producers, collect drops, merge (5-merges first),
                      periodically open quests / shop / puzzles

The loop waits patiently when the game window is closed and resumes when it
reappears, so you can leave the bot running and just open the game.
"""

import logging
import random
import time

import keyboard

from . import humanizer
from .actions import garden, merging, popups, puzzle, quests, shop
from .controls import Controls
from .humanizer import SessionPacer
from .logger import save_debug
from .state import ScreenState, detect_state
from .vision import Screen, Vision
from .window import GameWindow

log = logging.getLogger("mgbot")


class Brain:
    def __init__(self, config: dict):
        self.config = config
        self.window = GameWindow(config.get("window_title", "Merge Gardens"))
        self.screen = Screen()
        self.vision = Vision(config)
        self.controls = Controls(self.window, config)
        self.pacer = SessionPacer(config)

        sched = config.get("schedule", {})
        self.quest_interval = float(sched.get("quest_check_minutes", 5)) * 60
        self.shop_interval = float(sched.get("shop_check_minutes", 60)) * 60
        self.puzzle_interval = float(sched.get("puzzle_check_minutes", 20)) * 60
        self._last_quest = 0.0
        self._last_shop = 0.0
        self._last_puzzle = 0.0
        self._unknown_streak = 0

        self.paused = False
        self.stopping = False
        try:
            keyboard.add_hotkey("f8", self._toggle_pause)
            keyboard.add_hotkey("f9", self._stop)
            log.info("hotkeys: F8 pause/resume, F9 quit (or slam mouse to top-left corner)")
        except Exception:
            log.warning("global hotkeys unavailable (try running as admin); Ctrl+C still works")

    def _toggle_pause(self):
        self.paused = not self.paused
        log.info("PAUSED" if self.paused else "RESUMED")

    def _stop(self):
        self.stopping = True
        log.info("stop requested")

    # ------------------------------------------------------------------

    def run(self):
        log.info("bot started — waiting for the game window")
        while not self.stopping:
            try:
                self._tick()
            except KeyboardInterrupt:
                break
            except Exception:
                log.exception("cycle error; continuing")
                time.sleep(3)
        log.info("bot stopped")

    def _tick(self):
        if self.paused:
            time.sleep(0.5)
            return

        if not self.window.find():
            time.sleep(3)
            return

        if self.pacer.should_rest():
            remaining = self.pacer.rest_remaining()
            if int(remaining) % 300 < 3:
                log.info("resting %.0f more minutes (human-shaped pacing)", remaining / 60)
            time.sleep(3)
            return

        rect = self.window.client_rect()
        if rect is None or rect.width < 300 or rect.height < 300:
            time.sleep(2)
            return
        if not self.window.is_foreground():
            self.window.focus()
            humanizer.pause(0.5, 1.0)
            return

        frame = self.screen.grab(rect)
        state = detect_state(self.vision, frame)
        log.debug("state=%s", state.name)

        if state is ScreenState.POPUP:
            self._unknown_streak = 0
            popups.handle(self.vision, self.controls, frame)

        elif state is ScreenState.PUZZLE_BOARD:
            self._unknown_streak = 0
            if popups.is_payment_popup(self.vision, frame):
                popups.handle(self.vision, self.controls, frame)
            else:
                result = puzzle.step(self.vision, self.controls, frame, self.config)
                if result in ("no_grid", "no_move"):
                    humanizer.pause(1.0, 2.0)

        elif state is ScreenState.PUZZLE_LOBBY:
            self._unknown_streak = 0
            if self.config.get("puzzle", {}).get("enabled", True) and puzzle.has_lives(self.vision, frame):
                puzzle.handle_lobby(self.vision, self.controls, frame)
            else:
                popups.handle(self.vision, self.controls, frame)

        elif state is ScreenState.QUESTS:
            self._unknown_streak = 0
            quests.handle_panel(self.vision, self.controls, frame)

        elif state is ScreenState.SHOP:
            self._unknown_streak = 0
            shop.handle(self.vision, self.controls, frame, self.config)

        elif state is ScreenState.GARDEN:
            self._unknown_streak = 0
            self._garden_routine(frame)

        else:
            self._unknown_streak += 1
            if self._unknown_streak == 5:
                path = save_debug(frame, "unknown-state")
                log.warning("screen not recognized for a while; saved %s — capture more anchor templates?", path)
                self._unknown_streak = 0
            # try a generic dismiss in case it's an unrecognized dialog
            popups.handle(self.vision, self.controls, frame)
            humanizer.pause(0.8, 1.5)

        humanizer.pause(0.6, 1.6)

    # ------------------------------------------------------------------

    def _garden_routine(self, frame):
        now = time.time()

        acted = garden.tap_producers(self.vision, self.controls, frame, self.config) > 0
        # re-capture after taps: drops appear where we clicked
        rect = self.window.client_rect()
        if rect is None:
            return
        if acted:
            humanizer.pause(0.5, 1.0)
            frame = self.screen.grab(rect)

        garden.collect_pickups(self.vision, self.controls, frame, self.config)

        frame = self.screen.grab(rect)
        merged = merging.merge_pass(self.vision, self.controls, frame, self.config)
        if merged:
            return  # board changed; next tick re-evaluates everything

        if now - self._last_quest > self.quest_interval:
            self._last_quest = now + random.uniform(-30, 30)
            if quests.open_panel(self.vision, self.controls, frame):
                return

        if now - self._last_shop > self.shop_interval:
            self._last_shop = now + random.uniform(-60, 60)
            if shop.open_shop(self.vision, self.controls, frame):
                return

        if self.config.get("puzzle", {}).get("enabled", True) and now - self._last_puzzle > self.puzzle_interval:
            self._last_puzzle = now + random.uniform(-60, 60)
            m = self.vision.find_first(frame, "ui/puzzles_button")
            if m:
                log.info("opening puzzles")
                self.controls.click(*m.center)
                humanizer.pause(1.0, 2.0)
                return

        # idle: park the cursor and breathe
        if not acted and not merged:
            self.controls.move_away()
            sleeping = garden.count_sleeping(self.vision, frame)
            if sleeping:
                log.debug("%d creature(s) resting; waiting on cooldowns", sleeping)
            humanizer.pause(2.0, 5.0)
