# Data sources and checks

Checked on 2026-12-26.

| Source | Version or date | Levels | Use |
|---|---|---|---|
| [DubTrackr](https://www.dubtrackr.win/droidex/droid-tycoon-tools/rebirth-cycles/) | v1.43.2, 2026-12-22 | 1 to 55 | Base of the tables |
| [Tycoon Tools](https://tycoon-tools.com/droid-tycoon/rebirth-requirements/) | 2026-11-26 | 1 to 40 | Cross-check |
| Fan-made "Super Rebirth - Cycle 1 to 6" charts | v1.35, 2026-10-17 | 1 to 40 | Cross-check; validated by players |
| [AllThings.How](https://allthings.how/droid-tycoon-rebirth-requirements/) | 2026-12-24 | 1 to 50 | Rules and a sample of the tables |
| [Dilly](https://dillyapp.gg/droidex/rebirths) | 2026-12-23 | 1 to 46 | Discarded: it omits droids |

Tycoon Tools says it will no longer be updated. The charts were transcribed and are not kept in the repository.

## Result

All 240 rows (6 paths × 40 levels) were compared by script, droid and variant:

- DubTrackr and Tycoon Tools: **no differences**.
- Charts and sites: **238 of 240 rows match**.
- Rewards for levels 12 to 40: charts and Tycoon Tools match.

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
- [ ] Levels 41 to 55 (v0.3.0): only DubTrackr has all of them. See [roadmap.md](roadmap.md).
