"""Garden-board routines: tap producers, collect drops, respect cooldowns."""

import logging

from .. import humanizer
from ..controls import Controls
from ..vision import Vision

log = logging.getLogger("mgbot")


def tap_producers(vision: Vision, controls: Controls, frame, config: dict) -> int:
    """Click every producer showing a "Tap!" bubble.

    The bubble floats above the object, so we click below its center.
    Sleeping birdhouses (z markers) and timer badges mean cooldown — skipped
    automatically because they simply don't show "Tap!".
    """
    offset_y = int(config.get("garden", {}).get("tap_bubble_offset_y", 45))
    max_taps = int(config.get("garden", {}).get("max_taps_per_pass", 12))

    bubbles = vision.find(frame, "markers/tap_bubble")
    if not bubbles:
        return 0

    taps = 0
    for m in bubbles[:max_taps]:
        cx, cy = m.center
        controls.click(cx, cy + offset_y)
        taps += 1
        humanizer.pause(0.25, 0.7)
    log.info("tapped %d producer(s)", taps)
    return taps


def collect_pickups(vision: Vision, controls: Controls, frame, config: dict) -> int:
    """Tap floating rewards lying on the board (coins, XP stars, chests...).

    Matches everything the user has captured under templates/pickups/.
    """
    max_picks = int(config.get("garden", {}).get("max_pickups_per_pass", 10))
    found = vision.find_all_in_dir(frame, "pickups")
    picked = 0
    for name, matches in found.items():
        for m in matches:
            if picked >= max_picks:
                break
            controls.click(*m.center)
            picked += 1
            humanizer.pause(0.2, 0.5)
    if picked:
        log.info("collected %d pickup(s)", picked)
    return picked


def count_sleeping(vision: Vision, frame) -> int:
    """Birdhouses with a 'z' are creatures resting — nothing to do but wait."""
    return len(vision.find(frame, "markers/sleep_z", threshold=0.8))
