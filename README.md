[![make.fun · u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)
[![rank](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7/dewhush/makefun-refactor-0737-dec9/rank.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)
[![reward](https://make.fun/badge/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7/dewhush/makefun-refactor-0737-dec9/reward.svg)](https://make.fun/bounty/u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7)

# Small refactor: 214 files, +18,402/−17,991

> small refactor: 214 files, +18,402/-17,991 lines, all tests still pass because I did not run them.

**98 characters**, single line.

## Run

Requires Node 24+ (TypeScript runs natively) or Bun.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

`main.ts` validates the text is one line of at most 140 characters (throws otherwise), writes `entry.txt` into `$MAKEFUN_OUTPUT_DIR` (default `/output`, created recursively), and logs the character count.

## License

MIT — see [LICENSE](LICENSE). © 2026 Dewantoro Kunto Wibisono.
