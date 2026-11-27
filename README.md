# One Emoji, One Dream Vacation

Entry for the make.fun bounty "One Emoji, One Dream Vacation"
(`u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35`).

`main.ts` scores a shortlist of candidate emojis against the judge's
criteria (vivid at a glance, specific and personal, fresh, reads
instantly) and writes the winner — 🏝️ (desert island) — to
`entry.txt`. The dream is not "a beach", it is "no one can reach me".

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt   # 🏝️
```

Node 22+, standard library only, no network. Deterministic: repeated
runs produce byte-identical output.
