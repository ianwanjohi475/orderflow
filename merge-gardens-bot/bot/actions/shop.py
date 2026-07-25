"""Shop visits: collect what's free, never spend gems or real money.

The daily free item (and free wildlife-egg opens) are worth grabbing.
Coin purchases are OFF by default and gem/cash purchases are impossible by
design — the bot only ever clicks templates in its allowlist, and priced
buttons are not in it.
"""

import logging

from .. import humanizer
from ..controls import Controls
from ..vision import Vision

log = logging.getLogger("mgbot")

FREE_BUTTONS = ["buttons/shop_free", "buttons/shop_open_green"]


def open_shop(vision: Vision, controls: Controls, frame) -> bool:
    m = vision.find_first(frame, "anchors/garden_shop_button")
    if not m:
        return False
    controls.click(*m.center)
    humanizer.pause(0.8, 1.5)
    return True


def handle(vision: Vision, controls: Controls, frame, config: dict) -> str:
    """Act on an open shop screen. Returns what we did."""
    m = vision.find_any(frame, FREE_BUTTONS)
    if m:
        log.info("collecting free shop item via %s", m.name)
        controls.click(*m.center)
        humanizer.pause(0.6, 1.2)
        return "free_item"

    # Nothing free left — leave. We do NOT browse priced tabs.
    m = vision.find_any(frame, ["buttons/close_x", "buttons/close_x_round"])
    if m:
        controls.click(*m.center)
        return "closed"
    return "none"
