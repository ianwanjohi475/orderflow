"""Human-like timing and geometry noise.

Uniform machine timing is the easiest bot tell there is, so every wait and
every click position goes through here.
"""

import math
import random
import time
from typing import List, Tuple


def pause(lo: float = 0.15, hi: float = 0.45) -> None:
    time.sleep(random.uniform(lo, hi))


def think() -> None:
    """Occasional longer hesitation, like a human deciding what to do."""
    if random.random() < 0.12:
        time.sleep(random.uniform(0.8, 2.2))
    else:
        pause(0.2, 0.6)


def jitter_point(x: int, y: int, radius: int = 4) -> Tuple[int, int]:
    """Never click the exact same pixel twice."""
    angle = random.uniform(0, 2 * math.pi)
    r = random.uniform(0, radius)
    return int(x + r * math.cos(angle)), int(y + r * math.sin(angle))


def bezier_path(x0: int, y0: int, x1: int, y1: int, steps: int = 0) -> List[Tuple[int, int]]:
    """Curved mouse path between two points with a random bow."""
    dist = math.hypot(x1 - x0, y1 - y0)
    if steps <= 0:
        steps = max(8, min(40, int(dist / 18)))
    # control point off the straight line, proportional to distance
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    bow = random.uniform(-0.18, 0.18) * dist
    # perpendicular direction
    if dist > 0:
        px, py = -(y1 - y0) / dist, (x1 - x0) / dist
    else:
        px, py = 0, 0
    cx, cy = mx + px * bow, my + py * bow

    points = []
    for i in range(1, steps + 1):
        t = i / steps
        # ease-in-out so speed ramps like a real hand
        t = t * t * (3 - 2 * t)
        x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t**2 * x1
        y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t**2 * y1
        points.append((int(x), int(y)))
    return points


class SessionPacer:
    """Plays in bounded sessions with rests in between.

    A bot that acts every N seconds for 14 hours straight is trivially
    detectable. This keeps activity in human-shaped bursts.
    """

    def __init__(self, config: dict):
        cfg = config.get("pacing", {})
        self.enabled = bool(cfg.get("enabled", True))
        self.play_min = float(cfg.get("play_minutes_min", 15))
        self.play_max = float(cfg.get("play_minutes_max", 40))
        self.rest_min = float(cfg.get("rest_minutes_min", 20))
        self.rest_max = float(cfg.get("rest_minutes_max", 90))
        self._session_end = 0.0
        self._rest_end = 0.0
        self._start_session()

    def _start_session(self):
        self._session_end = time.time() + random.uniform(self.play_min, self.play_max) * 60
        self._rest_end = 0.0

    def should_rest(self) -> bool:
        if not self.enabled:
            return False
        now = time.time()
        if self._rest_end:
            if now >= self._rest_end:
                self._start_session()
                return False
            return True
        if now >= self._session_end:
            self._rest_end = now + random.uniform(self.rest_min, self.rest_max) * 60
            return True
        return False

    def rest_remaining(self) -> float:
        return max(0.0, self._rest_end - time.time())
