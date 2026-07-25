"""Screen capture + template matching."""

import glob
import logging
import os
from dataclasses import dataclass
from typing import Dict, List, Optional, Tuple

import cv2
import mss
import numpy as np

from .window import WindowRect

log = logging.getLogger("mgbot")

TEMPLATE_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "templates"
)


@dataclass
class Match:
    x: int          # window-relative top-left
    y: int
    w: int
    h: int
    score: float
    name: str = ""

    @property
    def center(self) -> Tuple[int, int]:
        return self.x + self.w // 2, self.y + self.h // 2


class Screen:
    """Grabs frames of the game window's client area."""

    def __init__(self):
        self._sct = mss.mss()

    def grab(self, rect: WindowRect) -> np.ndarray:
        raw = self._sct.grab(rect.region)
        frame = np.asarray(raw)[:, :, :3]  # BGRA -> BGR
        return np.ascontiguousarray(frame)


class Templates:
    """Loads and caches template images from templates/ (recursive).

    Templates are referenced by their path relative to templates/, without
    extension, e.g. "buttons/close_x" or "items/sprout_1".
    """

    def __init__(self, root: str = TEMPLATE_DIR):
        self.root = root
        self._cache: Dict[str, np.ndarray] = {}

    def get(self, name: str) -> Optional[np.ndarray]:
        if name in self._cache:
            return self._cache[name]
        path = os.path.join(self.root, name + ".png")
        if not os.path.exists(path):
            return None
        img = cv2.imread(path, cv2.IMREAD_COLOR)
        if img is None:
            log.warning("template unreadable: %s", path)
            return None
        self._cache[name] = img
        return img

    def list_dir(self, subdir: str) -> List[str]:
        """All template names inside a subdirectory, e.g. list_dir('items')."""
        pattern = os.path.join(self.root, subdir, "**", "*.png")
        names = []
        for path in glob.glob(pattern, recursive=True):
            rel = os.path.relpath(path, self.root)
            names.append(os.path.splitext(rel)[0].replace(os.sep, "/"))
        return sorted(names)


def _nms(matches: List[Match], overlap: float = 0.4) -> List[Match]:
    """Greedy non-max suppression so one on-screen object = one match."""
    if not matches:
        return []
    matches = sorted(matches, key=lambda m: m.score, reverse=True)
    kept: List[Match] = []
    for m in matches:
        ok = True
        for k in kept:
            ix = max(0, min(m.x + m.w, k.x + k.w) - max(m.x, k.x))
            iy = max(0, min(m.y + m.h, k.y + k.h) - max(m.y, k.y))
            inter = ix * iy
            union = m.w * m.h + k.w * k.h - inter
            if union > 0 and inter / union > overlap:
                ok = False
                break
        if ok:
            kept.append(m)
    return kept


def find_template(
    frame: np.ndarray,
    template: np.ndarray,
    threshold: float = 0.85,
    name: str = "",
    scales: Tuple[float, ...] = (1.0,),
    region: Optional[Tuple[int, int, int, int]] = None,
) -> List[Match]:
    """All matches of `template` in `frame` above `threshold`.

    region: optional (x, y, w, h) window-relative area to restrict the search.
    scales: try the template at multiple sizes (window resize tolerance).
    """
    ox, oy = 0, 0
    if region is not None:
        x, y, w, h = region
        x = max(0, x)
        y = max(0, y)
        frame = frame[y : y + h, x : x + w]
        ox, oy = x, y
    if frame.size == 0:
        return []

    all_matches: List[Match] = []
    for scale in scales:
        if scale == 1.0:
            tpl = template
        else:
            tpl = cv2.resize(template, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
        th, tw = tpl.shape[:2]
        if th >= frame.shape[0] or tw >= frame.shape[1]:
            continue
        result = cv2.matchTemplate(frame, tpl, cv2.TM_CCOEFF_NORMED)
        ys, xs = np.where(result >= threshold)
        for x, y in zip(xs, ys):
            all_matches.append(
                Match(x=int(x) + ox, y=int(y) + oy, w=tw, h=th, score=float(result[y, x]), name=name)
            )
    return _nms(all_matches)


class Vision:
    """Convenience wrapper: look up templates by name and match on a frame."""

    def __init__(self, config: dict):
        self.templates = Templates()
        cfg = config.get("vision", {})
        self.threshold = float(cfg.get("threshold", 0.85))
        self.scales = tuple(cfg.get("scales", [1.0]))

    def find(
        self,
        frame: np.ndarray,
        name: str,
        threshold: Optional[float] = None,
        region: Optional[Tuple[int, int, int, int]] = None,
    ) -> List[Match]:
        tpl = self.templates.get(name)
        if tpl is None:
            return []
        return find_template(
            frame,
            tpl,
            threshold=threshold if threshold is not None else self.threshold,
            name=name,
            scales=self.scales,
            region=region,
        )

    def find_first(self, frame, name, threshold=None, region=None) -> Optional[Match]:
        matches = self.find(frame, name, threshold=threshold, region=region)
        return matches[0] if matches else None

    def exists(self, frame, name, threshold=None, region=None) -> bool:
        return self.find_first(frame, name, threshold=threshold, region=region) is not None

    def find_any(self, frame, names, threshold=None) -> Optional[Match]:
        """First match among a list of template names, in order."""
        for n in names:
            m = self.find_first(frame, n, threshold=threshold)
            if m:
                return m
        return None

    def find_all_in_dir(self, frame, subdir: str, threshold=None) -> Dict[str, List[Match]]:
        """Match every template under templates/<subdir>/ against the frame."""
        out: Dict[str, List[Match]] = {}
        for name in self.templates.list_dir(subdir):
            matches = self.find(frame, name, threshold=threshold)
            if matches:
                out[name] = matches
        return out
