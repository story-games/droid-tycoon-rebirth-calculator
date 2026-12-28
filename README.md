# Droid Tycoon Rebirth Calculator v1.0.0

Rebirth calculator for the Fortnite island Droid Tycoon. It shows which droids you need for your next rebirths and which ones you can already sell.

**Live:** https://story-games.github.io/droid-tycoon-rebirth-calculator/

> **Looking for a fusion calculator?** Try the [Droid Tycoon Fusion Calculator](https://story-games.github.io/droid-tycoon-fusion-calculator/).

## Features

- **Calculator**: pick your path, current rebirth level and target level to see:
  - the next rebirth: credits, the 3 required droids and what it unlocks;
  - every droid still required up to your target level;
  - the droids you can sell, with a warning when one is required again after your target.
- **My droids**: register every droid you own, with its variant, and see which ones are ready, which ones your next rebirth needs, which ones to upgrade, which ones are spare and what is still missing. A missing droid can be added to your list with one button. Fusion droids count too. The list is saved in your browser and can be exported to a file.
- **Tables**: the requirements of all 6 paths, levels 1 to 55, including the Kyber color asked from level 43 on.
- **Droid photos** in every list, so you can recognize each droid. Click one to enlarge it.
- **Filters** by droid name, rarity and variant.

## How to use

Open the live link above, or open `index.html` in your browser. No build or dependencies needed.

The page opens in **dark mode**. Use the button at the top to switch to light mode; the choice is saved in the browser and shared with the fusion calculator.

### English

1. **Path**: if you have never done a Super Rebirth, you are on path 1. Each Super Rebirth moves you to the next path, and after path 6 you go back to path 1. If in doubt, compare the droids your Rebirth station asks for with the **Tables** tab.
2. **Current rebirth level**: how many rebirths you have done on this path. Use 0 if you have not done any yet.
3. **Target level**: how far you plan to go before your Super Rebirth. A droid can be sold when it is not required again up to this level.

4. **My droids** (optional): add every copy you own, with its variant. The page tells you which ones to keep, upgrade or sell. A rebirth does not consume your droids, but a Super Rebirth removes them, so update your list after one.

> **Path**, **Current rebirth level** and **Target level** are shared by the **Calculator** and **My droids** tabs. Change them in either tab and both are updated.

The variant shown is the **minimum**: if the game asks for Gold and you have Diamond, you meet the requirement. Kyber colors work the same way: Green, Blue, Purple, Yellow, Red. A fusion droid counts as the droids in its recipe.

### Português do Brasil

1. **Caminho (Path)**: quem nunca fez Super Rebirth está no caminho 1. Cada Super Rebirth leva ao próximo caminho, e depois do 6 volta ao 1. Na dúvida, compare os droids pedidos na estação de Rebirth com a aba **Tables**.
2. **Nível atual (Current rebirth level)**: quantos renascimentos você já fez neste caminho. Se ainda não fez nenhum, use 0.
3. **Nível alvo (Target level)**: até onde você pretende ir antes do Super Rebirth. Um droid pode ser vendido quando não é mais pedido até esse nível.

4. **Meus droids (My droids)** (opcional): adicione cada cópia que você tem, com a variante dela. A página diz quais guardar, melhorar ou vender. O renascimento não gasta os droids, mas o Super Rebirth remove, então atualize a lista depois dele.

> **Path**, **Current rebirth level** e **Target level** são os mesmos nas abas **Calculator** e **My droids**. Mude em qualquer uma delas e as duas são atualizadas.

A variante mostrada é a **mínima**: se o jogo pede Gold e você tem Diamond, você cumpre o requisito. As cores do Kyber funcionam igual: Green, Blue, Purple, Yellow, Red. Um droid de fusão conta como os droids da receita dele.

## Roadmap

| Version | Scope | Status |
|---|---|---|
| v0.1.0 | Calculator, tables for the 6 paths up to level 40, filters and target level | Done |
| v0.1.1 | Dark mode by default, light toggle and fusion calculator link | Done |
| v0.2.0 | Droid inventory saved in the browser (`localStorage`), showing whether each droid you own is still needed and at which variant | Done |
| v0.2.1 | Path, current level and target level can also be changed in the My droids tab | Done |
| v0.2.2 | Droid picker that filters as you type, made for phones, and a clearer My droids tab | Done |
| v0.3.0 | Levels 41 to 55, Kyber colors, and the My droids tab shows which levels need each droid | Done |
| v0.3.1 | Droid photos, and an Add button in the Still missing list | Done |
| v0.3.2 | Click a droid photo to enlarge it | Done |
| v1.0.0 | First full release: everything above, plus rarity tags | Current |
| v1.1.0 | Chip planner: total upgrade cost up to your target level and the cheapest way to get there | Coming soon |

What we already know about the next version is in [docs/roadmap.md](docs/roadmap.md).

## Structure

- `index.html`: single page (HTML + CSS + vanilla JS).
- `images/droids/`: one photo per droid (128×128 WebP). `images/droids-large/` has the enlarged ones.
- `tests/`: logic tests, run with `node --test` (no dependencies).
- `docs/`: rules, tables, inventory logic, data sources, scope and next versions ([start here](docs/README.md)).

## Data

Based on [DubTrackr](https://www.dubtrackr.win/droidex/droid-tycoon-tools/rebirth-cycles/) (v1.43.2) and cross-checked with [Tycoon Tools](https://tycoon-tools.com/droid-tycoon/rebirth-requirements/), [AllThings.How](https://allthings.how/droid-tycoon-rebirth-requirements/), [Droid Tycoon Helper](https://droidtycoonhelper.com/rebirth-requirements/), the [Droid Tycoon Wiki](https://star-wars-droid-tycoon.fandom.com/wiki/Rebirths) and fan-made charts. Three values on path 2 and the Kyber colors of levels 51 to 55 are still to be checked in-game: see [docs/data-sources.md](docs/data-sources.md).

## Credits

Made by **hckoalla** at **Story Games**.

- [Discord](https://www.storygames.com.br/p/discord.html)
- [Facebook](https://www.facebook.com/storydevgames/)
- [Instagram](https://www.instagram.com/storydevgames/)
- [X](https://x.com/storydevgames)
- [itch.io](https://storydevgames.itch.io/)
- [Website](https://www.storygames.com.br/)

Droid pictures come from the [Droid Tycoon Wiki](https://star-wars-droid-tycoon.fandom.com/wiki/Droidex) and show characters from the game. They belong to Epic Games, Lucasfilm and Disney, are used here only to identify each droid, and will be removed if the owners ask.

Visits are counted with [GoatCounter](https://www.goatcounter.com/), without cookies. The droid list is never sent: it stays in the player's browser. To leave your own visits out, open the live page once with `#toggle-goatcounter` at the end of the address.

Fan-made tool. Not affiliated with Epic Games, Lucasfilm or Disney. Fortnite and Star Wars are trademarks of their respective owners.

## Related project

- [Droid Tycoon Fusion Calculator](https://github.com/story-games/droid-tycoon-fusion-calculator) (repository)
