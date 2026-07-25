"""Figure out which screen the game is currently showing."""

import logging
from enum import Enum, auto

from .vision import Vision

log = logging.getLogger("mgbot")


class ScreenState(Enum):
    GARDEN = auto()        # main merge board
    QUESTS = auto()        # Daisy's Quests panel
    PUZZLE_LOBBY = auto()  # "Puzzle N / Start" screen
    PUZZLE_BOARD = auto()  # match-3 in progress
    SHOP = auto()          # shop screen
    POPUP = auto()         # some dialog/offer covering the screen
    UNKNOWN = auto()


# Anchor templates that uniquely identify each screen. Ordered most-specific
# first: dialogs sit on top of the garden, so they must win.
ANCHORS = [
    (ScreenState.QUESTS, ["anchors/quests_title"]),
    (ScreenState.SHOP, ["anchors/shop_title"]),
    (ScreenState.PUZZLE_LOBBY, ["buttons/puzzle_start"]),
    (ScreenState.PUZZLE_BOARD, ["anchors/puzzle_board"]),
    (
        ScreenState.POPUP,
        ["buttons/close_x", "buttons/no_thanks", "buttons/cancel", "buttons/claim"],
    ),
    (ScreenState.GARDEN, ["anchors/garden_shop_button", "anchors/garden_book"]),
]


def detect_state(vision: Vision, frame) -> ScreenState:
    for state, names in ANCHORS:
        for name in names:
            if vision.exists(frame, name):
                return state
    return ScreenState.UNKNOWN
