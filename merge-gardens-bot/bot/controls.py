"""Humanized mouse control targeting the game window."""

import logging
import random
import time
from typing import Tuple

import pyautogui
import pydirectinput

from . import humanizer
from .window import GameWindow

log = logging.getLogger("mgbot")

# Slam the mouse into the top-left screen corner to abort everything.
pyautogui.FAILSAFE = True
pydirectinput.PAUSE = 0  # we do our own pacing


class Controls:
    def __init__(self, window: GameWindow, config: dict):
        self.window = window
        cfg = config.get("input", {})
        self.click_radius = int(cfg.get("click_jitter_px", 4))
        self.move_step_delay = float(cfg.get("move_step_delay", 0.004))

    def _to_screen(self, x: int, y: int) -> Tuple[int, int]:
        rect = self.window.client_rect()
        if rect is None:
            raise RuntimeError("game window lost")
        return rect.to_screen(x, y)

    def _glide(self, sx: int, sy: int) -> None:
        cx, cy = pyautogui.position()
        for px, py in humanizer.bezier_path(cx, cy, sx, sy):
            pydirectinput.moveTo(px, py)
            time.sleep(self.move_step_delay * random.uniform(0.5, 1.6))

    def click(self, x: int, y: int) -> None:
        """Click at window-relative (x, y)."""
        jx, jy = humanizer.jitter_point(x, y, self.click_radius)
        sx, sy = self._to_screen(jx, jy)
        self._glide(sx, sy)
        humanizer.pause(0.03, 0.10)
        pydirectinput.mouseDown()
        time.sleep(random.uniform(0.04, 0.12))
        pydirectinput.mouseUp()
        humanizer.pause(0.10, 0.30)

    def drag(self, x0: int, y0: int, x1: int, y1: int) -> None:
        """Press at (x0,y0), glide to (x1,y1), release. Window-relative."""
        jx0, jy0 = humanizer.jitter_point(x0, y0, self.click_radius)
        jx1, jy1 = humanizer.jitter_point(x1, y1, max(2, self.click_radius - 1))
        sx0, sy0 = self._to_screen(jx0, jy0)
        sx1, sy1 = self._to_screen(jx1, jy1)

        self._glide(sx0, sy0)
        humanizer.pause(0.05, 0.12)
        pydirectinput.mouseDown()
        time.sleep(random.uniform(0.08, 0.16))
        for px, py in humanizer.bezier_path(sx0, sy0, sx1, sy1):
            pydirectinput.moveTo(px, py)
            time.sleep(self.move_step_delay * random.uniform(0.6, 1.8))
        time.sleep(random.uniform(0.06, 0.14))
        pydirectinput.mouseUp()
        humanizer.pause(0.15, 0.35)

    def move_away(self) -> None:
        """Park the cursor somewhere neutral so it doesn't cover UI."""
        rect = self.window.client_rect()
        if rect is None:
            return
        x = rect.left + int(rect.width * random.uniform(0.35, 0.65))
        y = rect.top + int(rect.height * random.uniform(0.80, 0.92))
        self._glide(x, y)
