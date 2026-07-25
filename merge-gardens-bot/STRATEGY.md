# How the bot plays (and why)

Distilled from Merge Gardens guides/wikis and the game's own help. This is
the knowledge encoded in `bot/brain.py` and friends.

## The progression loop

1. **Producers** (fountains, dandelions, bushes) show **"Tap!"** when charged —
   tapping spawns items. Charges refill on server timers; nothing can rush
   them for free, so the bot taps whatever is ready and waits out the rest.
2. **Merging**: 3 identical adjacent items → 1 next-stage item.
   **5 at once → 2 next-stage items** (8→3, 10→4...). 5-merges are ~40% more
   efficient, so the bot arranges them deliberately: four items parked on the
   N/E/S/W cells around an empty center (diagonals don't touch, so nothing
   triggers early), then the fifth dropped in the middle connects all five.
3. **Chains**: Sprouts → Dandelions → harvest for Nectar → higher flowers.
   Wildlife eggs → creatures; creatures harvest flowers and earn the feather
   points that **reveal new areas**. Creatures rest in birdhouses (the "z")
   on a cooldown — the bot detects and waits, it can't be skipped for free.
4. **Quests → XP → Level Up → area unlocks.** Daisy's quests award XP; a full
   bar enables Level Up; leveling unlocks land. The bot checks the panel
   every few minutes, presses **Find** to chase quest targets, and presses
   **Level Up** the moment it's lit.
5. **Puzzles (match-3) → coins → garden upgrades.** The bot enters puzzles
   when lives are available and plays a greedy best-swap solver: simulate
   every adjacent swap, take the one clearing the most tiles. It never buys
   boosters or pays gems to continue after running out of moves.

## Money safety (hard rules)

- The bot **only clicks buttons it has templates for**, and priced buttons
  are deliberately not clickable — `buttons/buy`, gem prices, and cash
  offers exist as templates purely so dialogs containing them are
  recognized as payment dialogs and **cancelled**.
- Shop visits collect **free** items only. Coin/gem/cash tabs are never browsed.
- Out-of-moves "continue for gems?" prompts are dismissed; failing a puzzle
  level costs nothing but a life that refills on a timer.

## What the throttles mean for expectations

Energy charges, producer cooldowns, resting wildlife, puzzle lives, and XP
requirements are all enforced server-side. The bot converts 100% of what the
game makes available — it cannot create more availability. Expect steady,
hands-free progress at the game's designed pace, not overnight completion.

## Detection hygiene

- Randomized click positions, curved mouse paths, variable delays.
- Play/rest sessions (`pacing` in config.yaml) instead of 24/7 activity.
- No memory reading, no packet tampering, no game-file modification —
  screen-in, mouse-out only, same as a human. This lowers the profile but
  does **not** eliminate ban risk; see README.
