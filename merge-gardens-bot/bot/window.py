"""Locate and track the Merge Gardens game window (Windows only)."""

import ctypes
import logging
from dataclasses import dataclass
from typing import Optional

try:
    import win32con
    import win32gui
except ImportError:  # allows importing the package on non-Windows for review
    win32gui = None
    win32con = None

log = logging.getLogger("mgbot")

# Make coordinates match physical pixels on HiDPI displays.
try:
    ctypes.windll.shcore.SetProcessDpiAwareness(2)
except Exception:
    try:
        ctypes.windll.user32.SetProcessDPIAware()
    except Exception:
        pass


@dataclass
class WindowRect:
    left: int
    top: int
    width: int
    height: int

    @property
    def region(self) -> dict:
        return {"left": self.left, "top": self.top, "width": self.width, "height": self.height}

    def to_screen(self, x: int, y: int) -> tuple:
        """Window-relative coords -> absolute screen coords."""
        return self.left + x, self.top + y


class GameWindow:
    def __init__(self, title_substring: str = "Merge Gardens"):
        if win32gui is None:
            raise RuntimeError("pywin32 is required — this bot runs on Windows only.")
        self.title_substring = title_substring.lower()
        self.hwnd: Optional[int] = None

    def find(self) -> bool:
        """Locate the game window. Returns True when found."""
        matches = []

        def _enum(hwnd, _):
            if not win32gui.IsWindowVisible(hwnd):
                return
            title = win32gui.GetWindowText(hwnd)
            if title and self.title_substring in title.lower():
                matches.append(hwnd)

        win32gui.EnumWindows(_enum, None)
        self.hwnd = matches[0] if matches else None
        return self.hwnd is not None

    def is_alive(self) -> bool:
        return bool(self.hwnd) and win32gui.IsWindow(self.hwnd)

    def focus(self) -> None:
        if not self.is_alive():
            return
        try:
            if win32gui.IsIconic(self.hwnd):
                win32gui.ShowWindow(self.hwnd, win32con.SW_RESTORE)
            win32gui.SetForegroundWindow(self.hwnd)
        except Exception as exc:  # SetForegroundWindow is famously moody
            log.debug("focus failed: %s", exc)

    def is_foreground(self) -> bool:
        return self.is_alive() and win32gui.GetForegroundWindow() == self.hwnd

    def client_rect(self) -> Optional[WindowRect]:
        """The window's client area (game viewport) in screen coordinates."""
        if not self.is_alive():
            return None
        left, top, right, bottom = win32gui.GetClientRect(self.hwnd)
        sx, sy = win32gui.ClientToScreen(self.hwnd, (left, top))
        return WindowRect(left=sx, top=sy, width=right - left, height=bottom - top)
