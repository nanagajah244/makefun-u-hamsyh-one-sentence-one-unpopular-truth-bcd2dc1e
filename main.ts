import { mkdirSync, writeFileSync } from "node:fs";

// One Sentence, One Unpopular Truth — u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// Writes exactly one sentence to /output/entry.txt, deterministically.
const ENTRY =
  "We say 'let me know if you need anything' at funerals because it sounds kind and costs us nothing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
