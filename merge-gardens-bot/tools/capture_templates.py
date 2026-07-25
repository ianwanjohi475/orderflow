#!/usr/bin/env python3
"""Interactive template capturer.

The bot recognizes the game purely from small reference images ("templates")
cropped from YOUR screen. This tool makes capturing them painless:

    python tools/capture_templates.py

1. Get the game showing the thing you want to capture (button, item, tile...).
2. Press Enter here — the game window is screenshotted and opened in a viewer.
3. Drag a tight box around the element, press SPACE/ENTER to confirm.
4. Type the template name (e.g. buttons/close_x, items/sprout_1) and it's
   saved to templates/<name>.png. Repeat. Ctrl+C to quit.

Tips: crop TIGHT around the element, avoid grass/background, and keep the
game window at the size you'll run the bot with.
"""

import os
import sys

import cv2

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from bot.vision import TEMPLATE_DIR, Screen  # noqa: E402
from bot.window import GameWindow  # noqa: E402


def main() -> int:
    window = GameWindow()
    screen = Screen()

    print(__doc__)
    while True:
        try:
            input("\n[Enter] to screenshot the game window (Ctrl+C to quit)... ")
        except (KeyboardInterrupt, EOFError):
            print("\nbye")
            return 0

        if not window.find():
            print("!! Merge Gardens window not found — is the game open?")
            continue
        rect = window.client_rect()
        frame = screen.grab(rect)

        print("Drag a box around the element, then press SPACE or ENTER. (c cancels)")
        roi = cv2.selectROI("capture — drag a box, SPACE to confirm", frame, showCrosshair=True)
        cv2.destroyAllWindows()
        x, y, w, h = roi
        if w == 0 or h == 0:
            print("empty selection, skipped")
            continue

        crop = frame[y : y + h, x : x + w]
        name = input("Template name (e.g. buttons/close_x): ").strip().replace("\\", "/")
        if not name:
            print("no name, skipped")
            continue
        path = os.path.join(TEMPLATE_DIR, name + ".png")
        os.makedirs(os.path.dirname(path), exist_ok=True)
        cv2.imwrite(path, crop)
        print(f"saved {path}  ({w}x{h}px)")


if __name__ == "__main__":
    sys.exit(main())
