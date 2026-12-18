# Before You Ask — One Line: The Funniest Excuse for Being Late to Work

[![make.fun · u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/sura19/latework2-entry/rank.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/sura19/latework2-entry/reward.svg)](https://make.fun/bounty/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61?utm_source=github&utm_medium=readme&utm_campaign=u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

Entry for the make.fun bounty "One Line: The Funniest Excuse for Being Late to Work".
The judge brief in the competition kit scores App Store descriptions, so
`main.ts` writes a store listing for **Before You Ask**, an app that pairs a
believable late-to-work one-liner with a live ETA and the real train delay,
sends it at 8:47 before the boss asks, and keeps a 90-day cooldown per
manager so no excuse ever repeats. The listing's sample excuse: a bus that
stopped while its driver returned an umbrella to a man chasing it in slippers.

## Run

```sh
node main.ts
```

Writes the entry text to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set). Node 22,
standard library only, no network.
