# Next versions: what we already know

Status on 2026-12-26. Nothing here is implemented yet.

## v0.3.0: levels above 40

### Data

Levels 41 to 55 of the 6 paths (90 rows) were already extracted from DubTrackr v1.43.2.

- Only a sample (level 50) was compared with a second source, AllThings.How. Levels 51 to 55 have a single source, and AllThings.How links them to the Red Kyber event.
- The charts validated by players stop at level 40, so nothing above it was validated by them.
- Every droid is already in the page's catalog, and every variant is known.
- Credit costs are the same on all paths:

| 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50 | 51 | 52 | 53 | 54 | 55 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 25Qa | 42Qa | 70Qa | 115Qa | 190Qa | 310Qa | 500Qa | 800Qa | 1.3Qt | 2.1Qt | 3.5Qt | 5.8Qt | 9.5Qt | 15.5Qt | 26Qt |

- The only listed unlock is Base Paint, at level 50. Nova Crystals and bonuses above level 40 were not collected.

### What changes compared with levels 1 to 40

- **Fusion droids are required by name.** Up to level 40 they only stand in for the droids in their recipe. Above it, 22 different fusion droids are requested, plus the Protocol droids LOM, PZ and TDA.
- **Almost everything is Kyber.** From level 46 on, all of it. Galactic only appears at level 41, and Stellar at 41, 42, 43 and 45.
- **A droid can come back at a lower variant**: on path 1, SEN-TRI is Stellar at level 31 and Galactic at 41.
- Selling advice changes: between 9 and 18 droids per path, already used up to level 40, are required again after it.

### Impact on the page

- `LEVELS` and `PATHS` grow; `MAX_LEVEL` follows `LEVELS`.
- The 22 fusions and the 3 Protocol droids must be accepted as required droids. Today the filters and tables read rarity from `DROIDS`, which does not include them.
- The notes about the level 40 limit must be reviewed, in both languages.
- `docs/rebirth-tables.md` and the test that compares it with the page must cover the new rows.

### To decide or confirm

- [ ] Go up to level 50 or 55?
- [ ] Compare all of levels 41 to 50 with AllThings.How, and check some of them in-game.
- [ ] Should a required fusion droid show its recipe or link to the fusion calculator?
- [ ] Default target level for new players: still 40, or the new maximum?

## v0.4.0: chip planner

Shows how many chips the player will spend up to the target level and suggests the cheapest upgrades.

### What we know

- The cost depends on rarity and variant. The table (v1.35) is in [rebirth-rules.md](rebirth-rules.md#upgrade-cost-chips).
- Fusion droids can be upgraded with chips (confirmed by players).
- Today's advice is safe but does not compare costs. Example: path 2, level 9, target 20, with OPT-AR Gold and R2 Diamond. The page upgrades both to Rainbow, although a Rainbow OPT-AR would also cover R2.
- After v0.3.0 it matters more, because Kyber is the most expensive variant.

### To decide or confirm

- [ ] Is the cost counted from Base or from the previous variant? Taking an Epic from Gold (120) to Diamond (180): 180 chips or 60? **Everything else depends on this.**
- [ ] Are the v1.35 costs still valid?
- [ ] Does a fusion droid cost the same as another droid of its rarity?
- [ ] How is Kyber obtained and activated, and does activation have its own cost?
- [ ] Show only the total, or also compare options?
- [ ] Should the player enter how many chips they have?
