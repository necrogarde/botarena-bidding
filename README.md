# Deterministic BotArena bidding strategy

`main.ts` selects the sole `.in` file in `MAKEFUN_INPUT_DIR` (default `/input`) and writes the matching `.out` file in `MAKEFUN_OUTPUT_DIR` (default `/output`).

The cost floor is `3 × taille`. The bot passes only when that floor reaches the ceiling or the order exceeds the remaining capacity. Otherwise, it bids the floor plus a variable share of the available headroom: larger orders, scarcer capacity, seat 2, and a small deterministic turn-based adjustment increase urgency. Every bid is clamped to the legal interval, so a valid bid is always made when one exists.

Local run:

```sh
MAKEFUN_INPUT_DIR=/path/to/in MAKEFUN_OUTPUT_DIR=/path/to/out node main.ts
```
