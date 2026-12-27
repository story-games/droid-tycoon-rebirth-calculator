# Data sources and checks

Checked on 2026-12-26 (levels 1 to 40) and 2026-12-27 (levels 41 to 55).

| Source | Version or date | Levels | Use |
|---|---|---|---|
| [DubTrackr](https://www.dubtrackr.win/droidex/droid-tycoon-tools/rebirth-cycles/) | v1.43.2, 2026-12-22 | 1 to 55 | Base of the tables |
| [Tycoon Tools](https://tycoon-tools.com/droid-tycoon/rebirth-requirements/) | 2026-11-26 | 1 to 40 | Cross-check |
| Fan-made "Super Rebirth - Cycle 1 to 6" charts | v1.35, 2026-10-17 | 1 to 40 | Cross-check; validated by players |
| [AllThings.How](https://allthings.how/droid-tycoon-rebirth-requirements/) | 2026-12-27 | 1 to 50 | Rules and cross-check |
| [Droid Tycoon Helper](https://droidtycoonhelper.com/rebirth-requirements/) | v1.43, 2026-12-23 | 1 to 50 | Cross-check; Kyber colors |
| [Droid Tycoon Wiki](https://star-wars-droid-tycoon.fandom.com/wiki/Rebirths) | 2026-12-27 | 1 to 55 | Cross-check of 41 to 55; Kyber colors |
| [Dilly](https://dillyapp.gg/droidex/rebirths) | 2026-12-23 | 1 to 46 | Discarded: it omits droids |

Tycoon Tools says it will no longer be updated. The charts were transcribed and are not kept in the repository.

## Result

Everything was compared by script, droid and variant.

Levels 1 to 40 (240 rows):

- DubTrackr, Tycoon Tools, AllThings.How and Droid Tycoon Helper: **no differences**.
- Charts and sites: **238 of 240 rows match**.
- Rewards for levels 12 to 40: charts and Tycoon Tools match.

Levels 41 to 55 (90 rows):

- 41 to 50: DubTrackr, AllThings.How, Droid Tycoon Helper and the wiki match on all 60 rows.
- 51 to 55: DubTrackr and the wiki match on all 30 rows. Epic's community page confirms the cap went from 50 to 55 with the Red Kyber event of 2026-12-26.
- Kyber colors: DubTrackr does not list them. For levels 41 to 50, Droid Tycoon Helper and the wiki match on all 180 droids. **For 51 to 55 the wiki is the only source.**
- The wiki writes colors as "Blue+", meaning that color or a higher one. The order was confirmed by a player.
- Credits above 999Qa use Qi, as most sources do. DubTrackr writes Qt.

## Differences

Both rows are on path 2. The tables use the value from the sites, which are more recent.

| Level | Droid | Charts | Sites |
|---|---|---|---|
| 3 | BDX EXPLORER | Base | Gold |
| 4 | BAL-CORE | Base | Gold |
| 4 | 2BB | Base | Gold |

LOW-MO is listed as Worker by DubTrackr and as Astromech by our fusion calculator. The page follows the fusion calculator.

## To validate in-game

- [ ] The differences above.
- [x] A variant higher than the required one works (confirmed by players).
- [x] A fusion droid counts as the droids in its recipe (confirmed by players).
- [x] A normal rebirth keeps your droids (confirmed by players).
- [x] A fusion droid can be upgraded with chips after the fusion (confirmed by players).
- [ ] Kyber colors of levels 51 to 55.
- [ ] Whether a Scourge droid replaces a Kyber color.

## Droid photos

- Source: the image of each droid on the [Droid Tycoon Wiki](https://star-wars-droid-tycoon.fandom.com/wiki/Droidex), saved by hand on 2026-12-27, reduced to 128×128 WebP and stored in `images/droids/`. The enlarged version (up to 512×512) is in `images/droids-large/` and is downloaded only when a photo is clicked.
- The file name is the droid name in lowercase, with hyphens instead of spaces: B1 HEAVY is `b1-heavy.webp`. A test checks that every droid has a photo.
- The pictures belong to Epic Games, Lucasfilm and Disney. We have no written permission: they are credited, used only to identify each droid, and removed if the owners ask.
