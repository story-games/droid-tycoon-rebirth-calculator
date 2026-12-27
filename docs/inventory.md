# Droid inventory

The "My droids" tab (v0.2.0) compares the droids the player owns with everything required up to the target level.

## Rules

- Each **copy** is registered with its own variant.
- A rebirth does not consume droids: the player only needs to own them. One copy, upgraded over time, covers every level that asks for it.
- The required variant is the minimum.
- A fusion droid counts as itself and as every droid in its recipe, all at once.
- **Kyber colors** are levels: Green < Blue < Purple < Yellow < Red. Plain "Kyber" in a requirement means any activated color, so a Green copy is stored as "Kyber". Lists saved before v0.3.0 have no color, so their Kybers count as Green.
- **Scourge** replaces any variant, so it ranks above every Kyber.

## Input

- Path, current level and target level are one block of fields, shared with the Calculator tab.
- The droid is chosen in a picker that filters as you type. It ignores case, spaces and hyphens: "xonk" finds X-ONK. The filters in the Calculator and Tables tabs use the same picker.
- Each droid in "Still missing" has its own variant field and an Add button (v0.3.1). The field starts at Base, so the page never assumes a better variant than the player has.

## Status of each copy

| Status | Meaning |
|---|---|
| Ready | Keep it. It already has the highest variant that will be required |
| Upgrade | Keep it and upgrade it with chips. The page lists the variants and levels |
| Keep for now | A fusion droid that covers some levels until another copy is upgraded |
| Spare | Not required up to the target level, or another droid the player owns already covers it |

The details of every copy that is not spare list the levels that require it. If the next rebirth is one of them, a badge says "Needed for your next rebirth", or "Upgrade before your next rebirth" when the variant is still too low and no other copy covers it.

Fusion droids can also be upgraded with chips (confirmed by players). The page only suggests it when no copy of the droid itself exists, because the cost depends on rarity: upgrading a Mythic fusion to cover a Common droid is much more expensive than upgrading that droid.

## How copies are chosen (`analyzeInventory`)

1. Fusion droids that fully cover one or more required droids come first, starting with the one that covers the most.
2. For the remaining droids, the copy with the highest variant is kept. A fusion droid is also kept if it covers levels that copy does not cover yet.
3. If only fusion droids count as a required droid, the one with the highest variant is upgraded. On a tie, the one that solves more droids wins.
4. The levels of every droid a copy covers are joined to list its upgrades. This matters for fusion droids, which from level 41 on can be required by name and also cover their recipe.
5. Everything else is spare.

The main guarantee, checked by a randomized test: **selling every spare droid never makes a requirement harder to meet**, and following the suggested upgrades is enough for every droid the player has a copy or fusion of.

## Storage

- Saved in `localStorage` under `rebirth-calculator:state`. The prefix matters because the fusion calculator shares the same origin on GitHub Pages.
- Saved fields: path, current level, target level and the list of copies.
- If the saved text cannot be read, it is moved to `rebirth-calculator:state:backup` and the list starts empty.
- Export and import use the same JSON format. Unknown droids or variants are left out and reported.

## Tests

`node --test` runs `tests/logic.test.js`, which reads the logic straight from `index.html`. It needs Node.js and has no dependencies.
