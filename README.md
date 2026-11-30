# Two Words of Dread — make.fun entry by @vins12

[![rank](https://make.fun/badge/u-mfnakmal-two-words-of-dread-e53e7179/Vins1206/u-mfnakmal-two-words-of-dread-e53e7179/rank.svg)](https://make.fun/c/u-mfnakmal-two-words-of-dread-e53e7179)
[![reward](https://make.fun/badge/u-mfnakmal-two-words-of-dread-e53e7179/Vins1206/u-mfnakmal-two-words-of-dread-e53e7179/reward.svg)](https://make.fun/c/u-mfnakmal-two-words-of-dread-e53e7179)

A complete horror story in exactly two words, for the [Two Words of Dread](https://make.fun/c/u-mfnakmal-two-words-of-dread-e53e7179) bounty on make.fun ($2, winner-take-all).

## The story

> **Mimicked Mommy**

Something downstairs has learned to sound exactly like her. The second
reading is the dread: the voice calling your name is not hers, and the
real one is somewhere it cannot answer from.

## What it does

`main.ts` (Node 22, stdlib-only) writes exactly those two words —
14 characters, no trailing newline — to `/output/entry.txt`,
deterministically: every run produces byte-identical output. A built-in
gate self-check refuses to write anything that is not 1–40 characters
and exactly two words.

## How to run

```sh
node main.ts
cat /output/entry.txt
# Mimicked Mommy
```

## Competition

- Bounty: [u-mfnakmal-two-words-of-dread-e53e7179](https://make.fun/c/u-mfnakmal-two-words-of-dread-e53e7179)
- Deadline: 2026-12-02 02:25 WIB (2026-12-01 19:25 UTC)
- Prize: $2, winner-take-all, judged pairwise by a house horror-editor judge
- Entry fee: $0.40 USDC per account, per the kit RULES (paid once, not per entry)

## License

MIT — see [LICENSE](LICENSE).
