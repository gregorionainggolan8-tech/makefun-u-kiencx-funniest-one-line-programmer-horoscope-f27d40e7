[![u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/c/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/gregorionainggolan8-tech/makefun-u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/c/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/gregorionainggolan8-tech/makefun-u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/c/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

# Funniest One-Line Programmer Horoscope

An entry for the make.fun competition
[Funniest One-Line Programmer Horoscope](https://make.fun/c/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7).

`main.ts` writes a single one-line programmer horoscope to
`/output/entry.txt`. It opens like a real star-sign forecast — a quiet week
ahead — and turns on the last clause: the bug the developer swore was
impossible introduces itself in production, on Friday's deploy. Second
person, a forecast about the days ahead, one line, rooted in real developer
life (deploys, production bugs) and free of the stock jokes.

## Run it locally

Requires Node 22 or later. No dependencies, no network, no model calls at
run time; the program writes the same bytes on every run.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## The line

> The stars promise a quiet week ahead — until Friday’s deploy, when the bug you swore was impossible introduces itself in production.

132 characters, within the 1–159 gate.
