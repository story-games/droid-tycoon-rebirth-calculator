# Next versions: what we already know

Status on 2026-12-27. Nothing here is implemented yet.

## v0.4.0: chip planner

Shows how many chips the player will spend up to the target level and suggests the cheapest upgrades.

### What we know

- The cost depends on rarity and variant. The table (v1.35) is in [rebirth-rules.md](rebirth-rules.md#upgrade-cost-chips).
- Fusion droids can be upgraded with chips (confirmed by players).
- Today's advice is safe but does not compare costs. Example: path 2, level 9, target 20, with OPT-AR Gold and R2 Diamond. The page upgrades both to Rainbow, although a Rainbow OPT-AR would also cover R2.
- Since v0.3.0 it matters more: almost everything from level 42 on is Kyber, the most expensive variant.
- A Kyber must be activated, and its color is random. Activating or rerolling costs Kyber Crystals by rarity (Droid Tycoon Wiki): Common 1, Rare 2, Epic 4, Legendary 7, Mythic 10. Colors are not bought with chips.

### To decide or confirm

- [ ] Is the cost counted from Base or from the previous variant? Taking an Epic from Gold (120) to Diamond (180): 180 chips or 60? **Everything else depends on this.**
- [ ] Are the v1.35 costs still valid?
- [ ] Does a fusion droid cost the same as another droid of its rarity?
- [ ] Should the planner also count Kyber Crystals? The color is random, so only an estimate is possible.
- [ ] Show only the total, or also compare options?
- [ ] Should the player enter how many chips they have?
