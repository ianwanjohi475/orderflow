#!/usr/bin/env python3
"""Merge Gardens bot — entry point.

Usage:
    python run_bot.py                 # default config.yaml
    python run_bot.py --config my.yaml
    python run_bot.py --debug         # verbose logging

Leave it running; it idles until the Merge Gardens window appears, plays
while the game is open, and goes back to waiting if you close it.
Hotkeys: F8 pause/resume, F9 quit. Emergency stop: slam the mouse into the
top-left corner of the screen.
"""

import argparse
import os
import sys

import yaml

from bot.brain import Brain
from bot.logger import setup

BANNER = r"""
  __  __                          ___              _
 |  \/  | ___ _ _ __ _ ___       / __|__ _ _ _ __| |___ _ _  ___
 | |\/| |/ -_) '_/ _` / -_)     | (_ / _` | '_/ _` / -_) ' \(_-<
 |_|  |_|\___|_| \__, \___|      \___\__,_|_| \__,_\___|_||_/__/
                 |___/                                   B O T
"""


def main() -> int:
    parser = argparse.ArgumentParser(description="Merge Gardens automation bot")
    parser.add_argument("--config", default="config.yaml", help="path to config file")
    parser.add_argument("--debug", action="store_true", help="verbose logging")
    args = parser.parse_args()

    if sys.platform != "win32":
        print("This bot only runs on Windows (it drives the Plarium Play desktop game).")
        return 1

    config_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), args.config)
    if not os.path.exists(config_path):
        config_path = args.config
    with open(config_path, "r", encoding="utf-8") as fh:
        config = yaml.safe_load(fh) or {}

    log = setup("DEBUG" if args.debug else config.get("log_level", "INFO"))
    print(BANNER)
    log.info("config: %s", config_path)
    log.info("safety: the bot never clicks priced buttons — gem/cash dialogs are always cancelled")

    Brain(config).run()
    return 0


if __name__ == "__main__":
    sys.exit(main())
