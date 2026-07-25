import logging
import os
import time

import cv2

LOG_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "logs")


def setup(level: str = "INFO") -> logging.Logger:
    os.makedirs(LOG_DIR, exist_ok=True)
    log = logging.getLogger("mgbot")
    if log.handlers:
        return log
    log.setLevel(getattr(logging, level.upper(), logging.INFO))
    fmt = logging.Formatter("%(asctime)s %(levelname)-7s %(message)s", datefmt="%H:%M:%S")

    console = logging.StreamHandler()
    console.setFormatter(fmt)
    log.addHandler(console)

    logfile = logging.FileHandler(os.path.join(LOG_DIR, "bot.log"), encoding="utf-8")
    logfile.setFormatter(fmt)
    log.addHandler(logfile)
    return log


def save_debug(frame, tag: str) -> str:
    """Save a frame to logs/ for later inspection. Returns the path."""
    os.makedirs(LOG_DIR, exist_ok=True)
    path = os.path.join(LOG_DIR, f"{time.strftime('%Y%m%d-%H%M%S')}-{tag}.png")
    cv2.imwrite(path, frame)
    return path
