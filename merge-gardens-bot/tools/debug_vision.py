#!/usr/bin/env python3
"""Live detection viewer — see exactly what the bot sees.

    python tools/debug_vision.py                  # match ALL templates
    python tools/debug_vision.py buttons items    # only these subdirs
    python tools/debug_vision.py --threshold 0.8

Opens a window mirroring the game with boxes drawn around every template
match. Use it to verify captures and tune vision.threshold before running
the bot for real. Press q to quit.
"""

import argparse
import os
import sys

import cv2
import yaml

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from bot.vision import Screen, Vision  # noqa: E402
from bot.window import GameWindow  # noqa: E402


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("subdirs", nargs="*", help="template subdirs to match (default: all)")
    parser.add_argument("--threshold", type=float, default=None)
    args = parser.parse_args()

    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    with open(os.path.join(root, "config.yaml"), "r", encoding="utf-8") as fh:
        config = yaml.safe_load(fh) or {}
    if args.threshold:
        config.setdefault("vision", {})["threshold"] = args.threshold

    window = GameWindow(config.get("window_title", "Merge Gardens"))
    screen = Screen()
    vision = Vision(config)

    subdirs = args.subdirs or ["anchors", "buttons", "markers", "items", "pickups", "tiles", "ui"]
    print(f"matching subdirs: {subdirs} at threshold {vision.threshold}; press q to quit")

    while True:
        if not window.find():
            print("waiting for game window...")
            cv2.waitKey(1000)
            continue
        rect = window.client_rect()
        frame = screen.grab(rect)
        canvas = frame.copy()

        total = 0
        for sub in subdirs:
            for name, matches in vision.find_all_in_dir(frame, sub).items():
                for m in matches:
                    total += 1
                    cv2.rectangle(canvas, (m.x, m.y), (m.x + m.w, m.y + m.h), (0, 255, 0), 2)
                    cv2.putText(
                        canvas,
                        f"{name} {m.score:.2f}",
                        (m.x, max(12, m.y - 4)),
                        cv2.FONT_HERSHEY_SIMPLEX,
                        0.45,
                        (0, 255, 255),
                        1,
                    )
        cv2.imshow("bot vision (q quits)", canvas)
        if cv2.waitKey(400) & 0xFF == ord("q"):
            break

    cv2.destroyAllWindows()
    return 0


if __name__ == "__main__":
    sys.exit(main())
