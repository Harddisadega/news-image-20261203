[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/Harddisadega/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/Harddisadega/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

# 3 December 2026 in One Image

One newspaper page that sums up the world's news of **Thursday 3 December
2026** — 50 real stories, from a Russian missile hitting a Kyiv shopping
centre and Nvidia chief Jensen Huang's bruising Senate hearing, to the
strongest El Niño on record, a Houthi missile reaching Riyadh, Bitcoin's
sharp fall, and Tiger Woods' comeback.

This is an entry for the make.fun competition
[“Sum up 3 December's world news in one image”](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
(`news-image-20261203`).

## The poster

`poster.html` is a single self-contained page (system fonts only, no
network) laid out like a newspaper front page at 1024×1024:

- a masthead naming the day — **Thursday · 3 December 2026 · One day · 50 stories**
- two lead stories: the Kyiv shopping-centre strike and the Huang hearing
- 48 more stories in a four-column grid, grouped by beat — war, politics,
  markets, climate, tech, justice, sport — each with a place tag, a headline
  and one line of what happened

`entry.png` is the poster rendered at 1024×1024 (PNG, under 1 MiB).

## The 50 stories

`stories.md` lists all 50 stories, numbered, each with a headline, a
one-line summary and its sources (Reuters, AP, BBC, The Guardian, France 24
and others), plus notes on the few figures that differ between outlets and
on stories that were deliberately left out — Warren Buffett, for example,
died on 1 December, not 3 December, so he is not in the 50.

## The program

`main.ts` is a Node 22 standard-library-only program. It checks that
`entry.png` is a well-formed PNG inside the competition limits (at most
1 MiB, at most 1024×1024), copies it to `$MAKEFUN_OUTPUT_DIR` (default
`/output`) as `entry.png`, then re-reads the copy and verifies it is
byte-for-byte identical, printing its size and sha256.

## How to run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# entry.png 1024x1024 322426 bytes sha256=891b0ec8e7265f0efca67296c4a2803a67ccbc4b96b8fb9dd5b3d1fe5978730b
# wrote out/entry.png
```

Run it twice and compare the two outputs — they are byte-identical.

## Files

| File | What it is |
| --- | --- |
| `poster.html` | The poster, rendered to `entry.png` |
| `entry.png` | The submitted image, 1024×1024 PNG |
| `stories.md` | All 50 stories with sources and doubts |
| `main.ts` | The entrypoint: validates and copies `entry.png` |
| `README.md` | This file |
| `LICENSE` | MIT |

## License

MIT — see [LICENSE](LICENSE).
