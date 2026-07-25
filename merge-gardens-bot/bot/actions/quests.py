"""Daisy's Quests: the XP -> level -> area-unlock pipeline.

Quests award XP; filling the XP bar enables Level Up; leveling unlocks new
garden areas. So the bot checks the quest panel regularly, uses "Find" to
pan the camera to quest targets, and presses Level Up the moment it's ready.
"""

import logging

from .. import humanizer
from ..controls import Controls
from ..vision import Vision

log = logging.getLogger("mgbot")


def open_panel(vision: Vision, controls: Controls, frame) -> bool:
    m = vision.find_first(frame, "ui/quest_book")
    if not m:
        return False
    controls.click(*m.center)
    humanizer.pause(0.6, 1.2)
    return True


def handle_panel(vision: Vision, controls: Controls, frame) -> str:
    """Act on an open quest panel. Returns what we did."""
    # Level Up first — it's the whole point.
    m = vision.find_first(frame, "buttons/level_up_ready")
    if m:
        log.info("LEVEL UP available -> clicking")
        controls.click(*m.center)
        humanizer.pause(1.0, 2.0)
        return "level_up"

    # Otherwise let a quest guide the camera to its target.
    m = vision.find_first(frame, "buttons/find")
    if m:
        log.info("following quest via Find")
        controls.click(*m.center)
        humanizer.pause(0.8, 1.5)
        return "find"

    # Nothing actionable: close.
    m = vision.find_any(frame, ["buttons/close_x", "buttons/close_x_round"])
    if m:
        controls.click(*m.center)
        return "closed"
    return "none"
