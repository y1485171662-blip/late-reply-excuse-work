# late-reply-excuse-work — The Unsent Masterpiece

[![make.fun · u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72](https://make.fun/badge/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72/y1485171662-blip/late-reply-excuse-work/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72/y1485171662-blip/late-reply-excuse-work/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72)

Some late replies are lost. This one was practically framed and hung.

The answer was written promptly, read back with pride, and then left
sitting in the draft box while its author walked away feeling like a
person who replies on time. Three days of borrowed confidence later,
the send button finally gets its moment — along with an apology that
admits the whole embarrassing mechanism instead of blaming a tunnel,
a battery, or the weather.

The entry, in one line:

> Sorry for the late reply — I typed a brilliant answer three days ago, admired it, forgot to press send, and have been living off the confidence ever since.

## What the program does

- `main.ts` keeps the excuse in one named constant.
- A guard rejects empty text, embedded line breaks, anything over
  160 characters, and any link or handle sneaking into the line.
- The surviving line is written to `entry.txt` in the folder named by
  `MAKEFUN_OUTPUT_DIR`, falling back to `/output`.
- Running it also echoes the line and its length, so the output can be
  eyeballed without opening the file.

## Running it

Node 22 or newer, no packages to install:

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Expect the excuse on stdout, a `length: 155/160` line under it, and
the same single line inside `out/entry.txt`.

## Bounty

Entered for the make.fun bounty
`u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72`:
https://make.fun/bounty/u-quiet-lynx-90-1758-sorry-i-m-late-the-one-line-8da1ef72
