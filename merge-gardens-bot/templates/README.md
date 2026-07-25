# Template checklist

The bot is blind until you capture these reference images from **your own
screen** with `python tools/capture_templates.py`. Names matter — save each
capture with exactly the name shown. Crop tight around the element.

Run the game **windowed, always at the same size**. If you resize the window
later, re-capture (or add scales in config.yaml).

## anchors/ — screen identification (capture ALL of these first)

| Template | What to capture |
|---|---|
| `anchors/garden_shop_button` | The "Shop" button, bottom-left of the garden |
| `anchors/garden_book` | The recipe book icon above the Shop button |
| `anchors/quests_title` | The "Daisy's Quests" banner text |
| `anchors/shop_title` | The "Shop" banner at the top of the shop screen |
| `anchors/puzzle_board` | The moves counter area / hammer booster visible during a match-3 level |

## buttons/

| Template | What to capture |
|---|---|
| `buttons/close_x` | The green X that closes panels (quests, shop) |
| `buttons/close_x_round` | The round X on popups/offers (top-right) |
| `buttons/no_thanks` | "No thanks" on offer popups (capture when one appears) |
| `buttons/cancel` | "Cancel" on confirm dialogs |
| `buttons/claim` | "Claim" on reward popups |
| `buttons/collect` | "Collect" on reward screens |
| `buttons/continue` | "Continue" on level-complete screens |
| `buttons/level_up` | The Level Up button (greyed state NOT needed) |
| `buttons/level_up_ready` | The Level Up button when it's lit/enabled |
| `buttons/find` | The blue "Find" button in the quest panel |
| `buttons/puzzle_start` | The green "Start" button on the puzzle lobby |
| `buttons/shop_free` | Any "Free" claim button in the shop |
| `buttons/shop_open_green` | The green "Open" button on the free wildlife-egg card |
| `buttons/buy` | A gem-priced purchase button (used to RECOGNIZE and AVOID buying) |

## markers/ — things the bot reacts to but never clicks

| Template | What to capture |
|---|---|
| `markers/tap_bubble` | The white "Tap!" speech bubble above producers |
| `markers/sleep_z` | The "z" over a sleeping birdhouse |
| `markers/gem_price` | A small gem icon next to a price (from any priced button) |
| `markers/real_money_price` | A real-currency price label from a cash offer |
| `markers/coin_price` | A coin icon next to a shop price |
| `markers/offer_banner` | The "OFFER" ribbon on promo popups |
| `markers/no_lives` | The empty-hearts indicator when you're out of puzzle lives |

## items/ — garden merge chains (add as you go)

One template per item stage you want auto-merged, named `items/<chain>_<stage>`:
`items/sprout_1`, `items/dandelion_2`, `items/nectar_1`, `items/egg_blue_1`,
`items/star_1`, ... Start with the 2–3 chains you merge most; add more anytime.
The bot only merges what it can see, and it can only see what you've captured.

## pickups/ — things lying on the board worth tapping

`pickups/coin`, `pickups/xp_star`, `pickups/chest`, `pickups/gem`, ...
Anything tappable-to-collect. Same idea: capture it once, bot collects it forever.

## tiles/ — match-3 puzzle pieces

One per tile type: `tiles/blue_hat`, `tiles/red_camera`, `tiles/green_bush`,
`tiles/yellow_burger`, `tiles/purple`, ... Capture from inside a puzzle,
cropping just inside the tile edges.

## ui/ — navigation

| Template | What to capture |
|---|---|
| `ui/quest_book` | The quest checklist icon on the garden screen (bottom-right clipboard) |
| `ui/puzzles_button` | The "Puzzles" house button, bottom-right |

## Verify

After capturing, run `python tools/debug_vision.py` with the game open and
confirm green boxes land on the right things (and nothing else). If a
template misfires, re-capture it tighter or raise `vision.threshold`.
