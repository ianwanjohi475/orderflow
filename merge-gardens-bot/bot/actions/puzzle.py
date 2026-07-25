"""Match-3 puzzle solver.

Puzzles earn the coins that buy garden upgrades, so the bot plays them:
1. Recognize tiles on screen (templates/tiles/, one per tile type).
2. Snap detections to a grid.
3. Try every adjacent swap in the model, keep the one clearing the most.
4. Drag to execute, wait for cascades, repeat.

Greedy, not lookahead — but greedy plus never wasting moves already beats
casual play. Crates/blockers are simply cells with no detected tile; swaps
are only attempted between two recognized tiles.
"""

import logging
from typing import Dict, List, Optional, Tuple

import numpy as np

from .. import humanizer
from ..controls import Controls
from ..vision import Vision

log = logging.getLogger("mgbot")

Cell = Tuple[int, int]  # (row, col)


class Grid:
    def __init__(self, cells: Dict[Cell, str], centers: Dict[Cell, Tuple[int, int]]):
        self.cells = cells
        self.centers = centers


def build_grid(vision: Vision, frame, config: dict) -> Optional[Grid]:
    detections = vision.find_all_in_dir(frame, "tiles", threshold=config.get("puzzle", {}).get("tile_threshold", 0.82))
    points = [(m.center, name) for name, ms in detections.items() for m in ms]
    if len(points) < 6:
        return None

    xs = sorted(p[0][0] for p in points)
    ys = sorted(p[0][1] for p in points)

    # Cell pitch = median gap between distinct neighboring coordinates.
    def _pitch(vals: List[int]) -> float:
        gaps = [b - a for a, b in zip(vals, vals[1:]) if b - a > 12]
        return float(np.median(gaps)) if gaps else 0.0

    pitch = _pitch(xs) or _pitch(ys)
    if pitch <= 0:
        return None

    x0, y0 = xs[0], ys[0]
    cells: Dict[Cell, str] = {}
    centers: Dict[Cell, Tuple[int, int]] = {}
    for (x, y), name in points:
        col = round((x - x0) / pitch)
        row = round((y - y0) / pitch)
        cells[(row, col)] = name
        centers[(row, col)] = (x, y)
    return Grid(cells, centers)


def _run_length(cells: Dict[Cell, str], cell: Cell, color: str) -> int:
    """Tiles cleared if `cell` held `color`: longest h/v runs through it."""
    r, c = cell
    total = 0
    for dr, dc in ((0, 1), (1, 0)):
        run = 1
        for sign in (1, -1):
            rr, cc = r + dr * sign, c + dc * sign
            while cells.get((rr, cc)) == color:
                run += 1
                rr += dr * sign
                cc += dc * sign
        if run >= 3:
            total += run
    return total


def best_swap(grid: Grid) -> Optional[Tuple[Cell, Cell, int]]:
    best: Optional[Tuple[Cell, Cell, int]] = None
    for (r, c), color in grid.cells.items():
        for dr, dc in ((0, 1), (1, 0)):
            other = (r + dr, c + dc)
            ocolor = grid.cells.get(other)
            if ocolor is None or ocolor == color:
                continue
            # simulate the swap
            trial = dict(grid.cells)
            trial[(r, c)], trial[other] = ocolor, color
            score = _run_length(trial, (r, c), ocolor) + _run_length(trial, other, color)
            if score >= 3 and (best is None or score > best[2]):
                best = ((r, c), other, score)
    return best


def step(vision: Vision, controls: Controls, frame, config: dict) -> str:
    """One solver step on an active puzzle board. Returns what happened."""
    grid = build_grid(vision, frame, config)
    if grid is None:
        return "no_grid"

    move = best_swap(grid)
    if move is None:
        log.info("no productive swap found (%d tiles seen)", len(grid.cells))
        return "no_move"

    a, b, score = move
    log.info("swap %s <-> %s (clears ~%d)", a, b, score)
    controls.drag(*grid.centers[a], *grid.centers[b])
    # let cascades settle before the next capture
    humanizer.pause(1.0, 1.8)
    return "moved"


def handle_lobby(vision: Vision, controls: Controls, frame) -> str:
    """Puzzle N / booster-select screen: just press Start (never buy boosters)."""
    m = vision.find_first(frame, "buttons/puzzle_start")
    if m:
        log.info("starting puzzle")
        controls.click(*m.center)
        humanizer.pause(1.5, 2.5)
        return "started"
    return "none"


def has_lives(vision: Vision, frame) -> bool:
    return not vision.exists(frame, "markers/no_lives")
