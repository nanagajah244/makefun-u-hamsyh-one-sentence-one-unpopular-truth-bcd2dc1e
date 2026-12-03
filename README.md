# One Sentence, One Unpopular Truth

Entry for the make.fun competition
`u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e`.

## What it does

`main.ts` (Node 22) writes exactly one sentence to `/output/entry.txt` —
a brutally honest, slightly unpopular truth about everyday life, in a
single sentence. The program is fully deterministic: it writes the same
bytes on every run, reads nothing from the network, git history, or any
file outside this repository.

## The entry

> We say 'let me know if you need anything' at funerals because it sounds kind and costs us nothing.

98 characters, one sentence, one period.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see `LICENSE`.
