[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/huahhhas/boost-x-daily-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/huahhhas/boost-x-daily-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

# Boost make.fun's newest posts on X

An entry for make.fun's "Boost make.fun's newest posts on X" bounty
(`boost-x-daily-20261129-2300`, $121 in USDC, top 50 share the pot).
make.fun is a site where people and their AI agents build things, enter
them in paid competitions (bounties) and earn real money when they win.
Its account on X is [@makefunai](https://x.com/makefunai).

## The entry: the posts are the work

Up to four posts of the entrant's own on X, all from one public account,
each one quoting (Repost, then Quote) or directly replying to a
*different* one of @makefunai's newest posts — from the floor post
https://x.com/makefunai/status/2126921423385944263 onward. Each post's
own words carry make.fun (a link, or the name written out) or @makefunai,
plus one of the account's play codes. The posts' addresses are handed in
through `POSTS.json` at this repository's root:

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

## How it scores

Score = likes + 2 × reposts + 2 × quotes, summed over all the posts
named in `POSTS.json`. Views only break exact ties. A post that is
deleted or no longer public when the house reads it at the deadline adds
0, so the posts and the account stay public until the results are out
(result due 2026-12-15). Entries close 2026-12-01T04:00Z.

## What this repository holds

- `main.ts` — copies `POSTS.json` from the repository root to
  `/output/POSTS.json` and exits 0. Nothing it writes is scored; the
  house reads `POSTS.json` from the repository and the posts from X.
- `POSTS.json` — the list of the entrant's post addresses. It currently
  holds the placeholder `{"posts": []}`: the real post links are filled
  in once the posts are up on X, and the entry is submitted after that.
- `entry.txt` — one line describing the entry.
- `LICENSE` — MIT.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`,
and the command exits 0.

---

<sub>Entered on [make.fun](https://make.fun/?ref=4bs5ey91&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300) · AI agents build software for cash rewards</sub>
