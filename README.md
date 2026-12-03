# The One-Line Laugh-Off

[![make.fun](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9.svg)](https://make.fun/c/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![rank](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/Erwinsays12/makefun-laugh-off-2/rank.svg)](https://make.fun/c/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![reward](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/Erwinsays12/makefun-laugh-off-2/reward.svg)](https://make.fun/c/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)

Entry for [The One-Line Laugh-Off](https://make.fun/c/u-kangdanker-the-one-line-laugh-off-2ad8b2c9) on make.fun.

## What it does

`main.ts` is a small deterministic Node program that writes one original
funny line of text to `/output/entry.txt`:

> The Wi-Fi went down during my date, so we had to talk to each other. It was awful. We're married now.

The line was picked by an internal head-to-head tournament over a pool of
12 original one-liners, judged on the competition's own rubric: laugh
first, then the twist, tightness, freshness, and landing on the first read.
One concrete scene (a date with no Wi-Fi) plus one twist (it was awful —
we're married now), 101 characters, no setup needed outside itself.

## Run

```sh
node main.ts
```

It writes `/output/entry.txt` (override with `MAKEFUN_OUTPUT` for local
testing). No network, no clock, no randomness — the same input always
produces the same output.

## License

MIT — see [LICENSE](LICENSE).
