# Simplifying Your Life

[![make.fun bounty](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/qds123263/restart-required-honest-popup/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/qds123263/restart-required-honest-popup/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

A brutally honest restart notification, built for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7).

The program writes a single UTF-8 line to `/output/entry.txt`. It uses only Node's standard library, takes no input, and makes no network or model calls.

Run with Node 22.18+:

```sh
MAKEFUN_OUTPUT_DIR=/absolute/writable/output node main.ts
```

On PowerShell:

```powershell
$env:MAKEFUN_OUTPUT_DIR = "$PWD/output"
node main.ts
```

The artifact is 163 ASCII characters, with no BOM or trailing newline. Two local executions produced identical bytes. Official scoring and transcript validation are performed by make.fun; this repository does not claim a score or a prize.

Licensed under MIT. Build transcripts are kept separately and are not included in this public repository.
