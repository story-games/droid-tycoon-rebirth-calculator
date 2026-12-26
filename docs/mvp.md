# v0.1.0 scope (MVP)

This is the scope of the first version. See the [README](../README.md#roadmap) for what was added since, and [roadmap.md](roadmap.md) for what comes next.

A single page (`index.html`) that answers: **"what do I need to rebirth, and which droids will still be useful?"**

## Input

- **Path**: 1 to 6.
- **Current rebirth level**: 0 to 40.
- **Target level**: how far the player plans to go on this path, 40 at most. It decides what is still useful and what can be sold.

## Screen

1. **Next rebirth**, highlighted: credits, the 3 droids with their minimum variant and what it unlocks.
2. **What is still required** up to the target level, filtered by droid name, rarity and variant.
3. **What can be sold**: droids not required again up to the target level (rule in [rebirth-rules.md](rebirth-rules.md#when-a-droid-can-be-sold)).
4. **Full tables** for the 6 paths, with the same filters.
5. **How to use**: a short guide in English and Brazilian Portuguese, including how to find your path.

At level 40 there is no next rebirth to show in this version. The page must say so, instead of implying the game is over.

## Out of the MVP

| Version | What it adds |
|---|---|
| v0.2.0 | The player's droid inventory, saved in `localStorage` |
| v0.3.0 | Levels above 40 |
| v0.4.0 | Chip planner |

## Decisions

- There are two filters, rarity (Common to Mythic) and variant (Base to Kyber), because they are different concepts in the game.
- "Can sell" depends on the chosen target level, not on a fixed limit.
- The project is in English by default. Only "How to use" also has a Brazilian Portuguese version.
