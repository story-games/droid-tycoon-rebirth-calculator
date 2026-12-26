# Droid inventory

The "My droids" tab (v0.2.0) compares the droids the player owns with everything required up to the target level.

## Rules

- Each **copy** is registered with its own variant.
- A rebirth does not consume droids: the player only needs to own them. One copy, upgraded over time, covers every level that asks for it.
- The required variant is the minimum.
- A fusion droid counts as itself and as every droid in its recipe, all at once.
- **Scourge** replaces any variant, so it ranks above Kyber.

## Input

- Path, current level and target level are one block of fields, shared with the Calculator tab.
- The droid is chosen in a picker that filters as you type. It ignores case, spaces and hyphens: "xonk" finds X-ONK. The filters in the Calculator and Tables tabs use the same picker.

## Status of each copy

| Status | Meaning |
|---|---|
| Ready | Keep it. It already has the highest variant that will be required |
| Upgrade | Keep it and upgrade it with chips. The page lists the variants and levels |
| Keep for now | A fusion droid that covers some levels until another copy is upgraded |
| Spare | Not required up to the target level, or another droid the player owns already covers it |

Fusion droids can also be upgraded with chips (confirmed by players). The page only suggests it when no copy of the droid itself exists, because the cost depends on rarity: upgrading a Mythic fusion to cover a Common droid is much more expensive than upgrading that droid.

## How copies are chosen (`analyzeInventory`)

1. Fusion droids that fully cover one or more required droids come first, starting with the one that covers the most.
2. For the remaining droids, the copy with the highest variant is kept. A fusion droid is also kept if it covers levels that copy does not cover yet.
3. If only fusion droids count as a required droid, the one with the highest variant is upgraded. On a tie, the one that solves more droids wins.
4. Everything else is spare.

The main guarantee, checked by a randomized test: **selling every spare droid never makes a requirement harder to meet**, and following the suggested upgrades is enough for every droid the player has a copy or fusion of.

## Storage

- Saved in `localStorage` under `rebirth-calculator:state`. The prefix matters because the fusion calculator shares the same origin on GitHub Pages.
- Saved fields: path, current level, target level and the list of copies.
- If the saved text cannot be read, it is moved to `rebirth-calculator:state:backup` and the list starts empty.
- Export and import use the same JSON format. Unknown droids or variants are left out and reported.

## Tests

`node --test` runs `tests/logic.test.js`, which reads the logic straight from `index.html`. It needs Node.js and has no dependencies.
