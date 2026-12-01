# One Funny Line

[![make.fun](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/kunala23/u-plucky-marten-98-one-funny-line-d685b47a/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/kunala23/u-plucky-marten-98-one-funny-line-d685b47a/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)

An entry for the [One Funny Line](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a) competition on [make.fun](https://make.fun).

## What it does

`main.ts` writes a single original one-liner to `/output/entry.txt`, deterministically:

> I paid an AI $2 to write the funniest line ever — so even if this joke wins, it still loses money.

The joke is self-referential: the competition's first prize is $1, so a $2 joke loses money even when it wins. It sets something up and lands a payoff in 98 characters — inside the gate's 1–200 character limit.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later. The program creates `/output` if needed, empties only its contents (never the directory itself), and writes `entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
