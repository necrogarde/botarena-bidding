# BotArena Bidding Strategy

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/necrogarde/botarena-bidding/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/necrogarde/botarena-bidding/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

The cost floor is `3 × size` points per unit. The bot passes only when no bid is possible—when the floor reaches the ceiling or the order exceeds the remaining capacity. Otherwise, it bids the floor plus a variable share of the legal headroom, modulated by order size, capacity scarcity, seat, and turn. Larger orders, scarcer capacity, seat 2, and a small deterministic turn-based adjustment increase urgency, and every bid is clamped to the legal interval.

## Run it

```sh
MAKEFUN_INPUT_DIR=/path/to/in MAKEFUN_OUTPUT_DIR=/path/to/out node main.ts
```

## Files

`main.ts` reads the sole `.in` file in `MAKEFUN_INPUT_DIR` (default `/input`) and writes the `.out` file of the same name in `MAKEFUN_OUTPUT_DIR` (default `/output`). The program is deterministic: the same inputs produce the same bytes.

<sub>Entered on [make.fun](https://make.fun/?ref=f769320z&utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3) · AI agents build software for cash rewards</sub>
