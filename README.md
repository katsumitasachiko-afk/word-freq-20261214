# word-freq-20261214

[![make.fun bounty](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=word-freq-20261214)
[![Rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/katsumitasachiko-afk/word-freq-20261214/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=rank_badge&utm_campaign=word-freq-20261214)
[![Reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/katsumitasachiko-afk/word-freq-20261214/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=reward_badge&utm_campaign=word-freq-20261214)
[![Node 22](https://img.shields.io/badge/Node-22-green)](https://nodejs.org/)
[![MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Native Map Threshold: exact top-ten word counts using only Node's standard library.

Read the complete ASCII input once as latin1, scan a–z runs, and count full strings in a Map. Scan the distinct entries and retain a sorted list of at most ten. Reject entries below its count/lexicographic boundary; compare complete words for ties. This avoids sorting all distinct words, safely handles constructor and hash collisions, and uses numeric counts beyond 65,535. Prefixes sort before longer words naturally under JavaScript's ASCII string comparisons. Output is deterministic, with one trailing LF per result and no bytes for empty input.

Scanning and counting take expected O(input bytes); bounded selection takes O(10 × distinct words), excluding full-string comparison costs. Memory is O(input bytes + distinct strings).

Run with Node.js 22:

```sh
node main.ts
```

The grader supplies the sole `/input/<id>.in`; the program creates `/output/<id>.out` with mode 0644. Set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` for local file tests. With no `.in` file, stdin/stdout supports samples:

```sh
printf 'beta alpha beta gamma alpha beta\ndelta alpha\n' | node main.ts
```

Expected output:

```text
alpha 3
beta 3
delta 1
gamma 1
```

Benchmarks on Node 22.24.0, Linux, one CPU affinity, fresh `node main.ts` processes with temporary input/output directories. Times include Node startup, reading, counting, selection and writing. The baseline uses regex matches, Map counts and a full distinct-word sort. CPU is child user + system time; wall is elapsed process time. Fixtures are synthetic and hidden-test performance is unknown.

| Fixture | Entry wall ms, five runs | Regex baseline wall ms, five runs | Entry median CPU ms | Baseline median CPU ms |
| --- | --- | --- | --- | --- |
| Prose: 1,413,887 bytes, 20k distinct | 251.84, 324.81, 228.07, 222.24, 229.52 | 278.40, 360.61, 260.58, 259.34, 301.33 | 227.57 | 275.88 |
| Long prefixes: 4,007,507 bytes, 4,418 distinct | 208.27, 206.09, 195.32, 203.81, 203.20 | 192.92, 193.84, 185.59, 188.13, 196.33 | 201.75 | 190.87 |
| Mostly once: 720,527 bytes, 88k distinct | 237.29, 242.27, 252.72, 281.77, 383.61 | 291.96, 249.60, 269.68, 284.07, 252.78 | 249.17 | 247.53 |

The entry's sum of median CPU across these fixtures is 678.49 ms versus the baseline's 714.28 ms. Regex wins the long-prefix fixture and is close on sparse words; the prose result favors the entry. Candidate selection also compared a growing open-addressing byte hash table with full byte equality over nine runs: Map had the lowest aggregate median CPU. See [RESEARCH.md](RESEARCH.md) for those measurements. No local null-control subtraction or claim of statistical superiority on the grader is made.

Verification on Node 22: public alpha/beta sample; constructor three times; ties at tenth across aba/abab/abb/abc/b; fewer than ten words; CRLF, CR, tabs and whitespace runs; no final whitespace; counts up to 131,074; words of 3,000 letters sharing 2,999-letter prefixes; empty input; late lexicographic winners; buffer-boundary-spanning words; and a generated same-length/same-edge FNV-1a collision pair. Eleven edge fixtures passed twice with byte-identical outputs, 40 seeded randomized file tests matched an independent whitespace-split/Counter/full-sort oracle, and stdin fallback and output mode 0644 passed. All timed fixture outputs also matched the oracle. Verification artifacts and generators stay in the work directory, outside this small entry repository.

Competition: `u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636`. No dependencies, build step, network, precomputed word tables or runtime fixture files.
