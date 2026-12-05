# News Image — 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/naipi11/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/naipi11/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

One image summing up the world news of Friday 5 December 2026, for the [make.fun news-image bounty](https://make.fun/bounty/news-image-20261205).

## The day in one front page

A newspaper front page covering the three biggest stories of the day:

- **F-16 down in the Strait of Hormuz** — a US F-16 fighter jet crashed near the Strait of Hormuz; the pilot was rescued alive from the sea as US–Iran tensions soared.
- **China tunnel fire: 26 dead** — a truck fire in a highway tunnel in Fujian province killed 26 people.
- **Bitcoin crashes 14%** — Bitcoin fell to about $41,400 in a broad market sell-off that wiped out hundreds of billions in crypto value.

## Run it

No network, no randomness — the program copies the pre-rendered image to the output directory, so two runs are byte-identical:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024x1024 JPEG, 240 KB)
```

## Files

- `entry.png` — the front-page image (1024x1024, JPEG)
- `main.ts` — the program (Node 22, copies `entry.png` to the output dir)
