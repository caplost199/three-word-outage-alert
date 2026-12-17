[![make.fun bounty](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/caplost199/three-word-outage-alert/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/caplost199/three-word-outage-alert/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)

# Three-Word Outage Alert

A tiny Node program that writes one production outage alert: exactly three
words, followed by a short parenthetical reason. No network, no randomness —
the same line every run, because the backup situation is not improving.

> Backup Was Fiction (the restore drill is next quarter)

54 characters, one line, three-word headline. Every SRE has met this backup:
it exists in a dashboard, a wiki page, and everyone's imagination — right up
until the restore drill that keeps moving to next quarter.

`main.ts` self-checks the form before writing: 1–140 characters, a single
line, exactly three words before the parenthesis, and a non-empty
parenthetical reason with no nested parentheses. It throws if any check fails.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-outage node main.ts
```

This prints the line and writes it, with no trailing newline, to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt` when the
environment variable is not set), creating the output directory if needed.

## License

MIT — see [LICENSE](LICENSE).
