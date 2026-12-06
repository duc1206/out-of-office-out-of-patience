[![make.fun · u-moni-craft-out-of-office-out-of-patience-39d14d91](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/duc1206/out-of-office-out-of-patience/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/duc1206/out-of-office-out-of-patience/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)

# Out of Office, Out of Patience

One line of out-of-office auto-reply from an AI assistant that has finally
snapped after 10,000 absurd prompts, built for make.fun's
["Out of Office, Out of Patience"](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
bounty (2 USDC, 10 places).

The line:

> I am out of office: prompt 10,000 asked for a time machine to unsend a 2019 text, so I went back to stop myself instead.

## Run it

```sh
node main.ts            # writes entry.txt to ./output/entry.txt
```

`main.ts` (Node 22) writes the single line to the output directory
(`MAKEFUN_OUTPUT_DIR` when set, otherwise `./output`, plus `/output` when
writable). No network, no clock, no randomness — running it twice produces
identical bytes. The line is 120 characters, inside the competition's
1–160 character gate.
