"""Dialog handling with a hard no-spend rule.

THE RULE: if a dialog shows any payment marker (gem price, real-money price,
"Buy"/offer styling), the only allowed actions are Cancel / No thanks / X.
The bot never clicks a priced button. Free-claim buttons are fine.
"""

import logging

from ..controls import Controls
from ..vision import Vision
from .. import humanizer

log = logging.getLogger("mgbot")

# Anything that indicates the dialog wants currency. User captures these.
PAYMENT_MARKERS = [
    "markers/gem_price",
    "markers/real_money_price",
    "markers/coin_price",
    "buttons/buy",
    "markers/offer_banner",
]

# Safe dismissals, tried in order. "No thanks" first — politer flows first.
DISMISS_BUTTONS = [
    "buttons/no_thanks",
    "buttons/cancel",
    "buttons/close_x",
    "buttons/close_x_round",
]

# Free stuff we *do* want from popups (daily gifts, quest rewards, level-ups).
CLAIM_BUTTONS = [
    "buttons/claim",
    "buttons/collect",
    "buttons/free",
    "buttons/continue",
    "buttons/level_up",
]


def is_payment_popup(vision: Vision, frame) -> bool:
    return any(vision.exists(frame, m) for m in PAYMENT_MARKERS)


def handle(vision: Vision, controls: Controls, frame) -> bool:
    """Deal with whatever dialog is up. Returns True if we clicked something."""
    if is_payment_popup(vision, frame):
        log.info("popup wants money -> dismissing without buying")
        m = vision.find_any(frame, DISMISS_BUTTONS)
        if m:
            controls.click(*m.center)
            return True
        log.warning("payment popup but no dismiss button recognized; capturing debug frame")
        from ..logger import save_debug

        save_debug(frame, "payment-popup-unhandled")
        return False

    # Not a payment dialog: claim free rewards if offered.
    m = vision.find_any(frame, CLAIM_BUTTONS)
    if m:
        log.info("claiming free reward via %s", m.name)
        controls.click(*m.center)
        humanizer.pause(0.4, 0.9)
        return True

    m = vision.find_any(frame, DISMISS_BUTTONS)
    if m:
        log.info("dismissing popup via %s", m.name)
        controls.click(*m.center)
        return True
    return False
