"""Merge planning and execution on the garden board.

Merge Gardens rules that drive this logic:
- 3 identical adjacent items auto-merge into 1 of the next stage.
- 5 identical items connected at once merge into 2 of the next stage —
  a 40%+ efficiency gain, so we always prefer 5-merges when possible.

The classic human 5-merge technique, automated here: park four items on the
N/E/S/W cells around an EMPTY center (those four are only diagonal to each
other, so nothing triggers early), then drop the fifth into the center to
connect all five simultaneously.
"""

import logging
from typing import Dict, List, Optional, Tuple

from .. import humanizer
from ..controls import Controls
from ..vision import Match, Vision

log = logging.getLogger("mgbot")


def _all_positions(detections: Dict[str, List[Match]]) -> List[Tuple[int, int]]:
    return [m.center for ms in detections.values() for m in ms]


def _cell_free(pos: Tuple[int, int], occupied: List[Tuple[int, int]], cell: int) -> bool:
    x, y = pos
    for ox, oy in occupied:
        if abs(ox - x) < cell * 0.7 and abs(oy - y) < cell * 0.7:
            return False
    return True


def _find_empty_plus(
    occupied: List[Tuple[int, int]],
    region: Tuple[int, int, int, int],
    cell: int,
) -> Optional[Tuple[int, int]]:
    """A center point whose cell and 4 orthogonal neighbors are all free."""
    x0, y0, w, h = region
    step = cell
    for y in range(y0 + cell, y0 + h - cell, step):
        for x in range(x0 + cell, x0 + w - cell, step):
            plus = [(x, y), (x, y - cell), (x, y + cell), (x - cell, y), (x + cell, y)]
            if all(_cell_free(p, occupied, cell) for p in plus):
                return (x, y)
    return None


def _find_empty_pair_beside(
    anchor: Tuple[int, int],
    occupied: List[Tuple[int, int]],
    cell: int,
) -> Optional[Tuple[Tuple[int, int], Tuple[int, int]]]:
    """Two free cells on opposite sides of the anchor (for a line of 3)."""
    ax, ay = anchor
    for d in ((cell, 0), (0, cell)):
        a = (ax - d[0], ay - d[1])
        b = (ax + d[0], ay + d[1])
        if _cell_free(a, occupied, cell) and _cell_free(b, occupied, cell):
            return a, b
    return None


def merge_pass(vision: Vision, controls: Controls, frame, config: dict) -> bool:
    """Scan the board and execute at most one merge. Returns True if merged.

    One merge per pass on purpose: the board changes after every merge, so
    we re-capture rather than acting on stale positions.
    """
    gcfg = config.get("garden", {})
    cell = int(gcfg.get("cell_px", 62))
    frac = gcfg.get("merge_region", [0.10, 0.18, 0.80, 0.62])
    fh, fw = frame.shape[:2]
    region = (int(frac[0] * fw), int(frac[1] * fh), int(frac[2] * fw), int(frac[3] * fh))
    five_merge = bool(gcfg.get("five_merge", True))

    detections = vision.find_all_in_dir(frame, "items")
    if not detections:
        return False
    occupied = _all_positions(detections)

    # Largest same-item group first: closest to a 5-merge payoff.
    groups = sorted(detections.items(), key=lambda kv: len(kv[1]), reverse=True)

    for name, matches in groups:
        n = len(matches)
        if n < 3:
            continue

        if five_merge and n >= 5:
            center = _find_empty_plus(occupied, region, cell)
            if center:
                cx, cy = center
                arms = [(cx, cy - cell), (cx + cell, cy), (cx, cy + cell), (cx - cell, cy)]
                movers = matches[:5]
                log.info("5-merge of %s at %s", name, center)
                for item, target in zip(movers[:4], arms):
                    controls.drag(*item.center, *target)
                    humanizer.pause(0.3, 0.7)
                controls.drag(*movers[4].center, cx, cy)
                humanizer.think()
                return True

        # Fall back to a plain 3-merge: build a line through the anchor.
        anchor = matches[0]
        others = [m for m in matches[1:] if m.center != anchor.center]
        if len(others) < 2:
            continue
        pair = _find_empty_pair_beside(anchor.center, occupied, cell)
        if not pair:
            continue
        log.info("3-merge of %s around %s", name, anchor.center)
        controls.drag(*others[0].center, *pair[0])
        humanizer.pause(0.3, 0.7)
        controls.drag(*others[1].center, *pair[1])
        humanizer.think()
        return True

    return False
