# Call the Bitcoin number

[![make.fun · u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/Hendr1010/call-bitcoin-number-entry/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/Hendr1010/call-bitcoin-number-entry/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

One short Bitcoin price call for 00:00 UTC on 8 December 2026 — a make.fun entry. BTC at $45,813: the 23.6% retracement ($45,813) of the $59,642 to $41,541 flush, after $3.79B of liquidations cut open interest 13%.

## The call

> Bitcoin at 00:00 UTC 8 Dec 2026: $45,813. The $59,642-to-$41,541 flush liquidated $3.79B and cut open interest 13% to $90.8B, so with no ETF flow before Monday's US session the thin weekend book lets shorts cover back 23.6% to $45,813; below $42,000 the bounce is dead.

269 characters, one line, no trailing newline — inside the 1–280 character gate.

## How it works

`main.ts` derives the call from the flush endpoints instead of hardcoding the number: $41,541 + 0.236 × ($59,642 − $41,541) = $45,813, then writes that forecast to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Deterministic: two runs produce byte-identical output, no network, no randomness.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
