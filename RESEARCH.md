# Research — word-freq-20261214

## 1. Requirements and gate

Source: coordinator brief and competition.json rules, retrieved 2026-12-14 10:00 WIB; requirements.json supplies program/v1 delivery requirements. Rules override the stale listing description. Root main.ts runs as `node main.ts` under Node.js 22, standard library only, plain JavaScript allowed, no install or network. Each process reads the sole /input/<id>.in and writes /output/<id>.out. ASCII lowercase a-z runs are words; space, tab, LF and CR may repeat or occur at either edge, and final whitespace is optional. Return at most ten `<word> <count>` lines, count descending then full byte lexicographic ascending, shorter prefix first. Resolve ties across tenth place lexicographically. Return all words if fewer than ten, empty output for empty input.

Words reach 3,000 letters and share 2,999-letter prefixes; counts reach 131,074. Handle constructor, and distinct same-length/same-first-and-last words colliding under FNV1a, FNV1, mul31, djb2+, djb2xor, sdbm, mul131 and Murmur3 seed 0. Full-word equality is mandatory; no hash-only keys, plain-object counters or 16-bit counts. Each whole process has 1.5 seconds wall time including Node startup, 1 CPU, 1024 MB, 64 processes; repository at most 1 MiB. Read complete files to avoid boundary truncation. Local environment overrides and stdin fallback are conveniences, not the grading interface.

## 2. Rank and field

Coordinator-verified field count: 9 rivals. Rival contents and performance scores are BLIND/withheld; no measured rank or winning implementation is known. The leaderboard declares metrics_withheld and timing.contenders=9; its entries array includes more records, so the coordinator count is the stated competitive field, not an independently inferred count from that array. Titles saturate the byte-scan/hash-kernel cluster (Byte Scan; Byte-Scan Hash Kernel Exact-Compare; open-addressing/byte-table titles) alongside generic solver titles. Titles cannot establish algorithms or performance.

Rules' laptop reference CPU per hidden case, excluding startup: latin1 scan + Map + best ten 0.02–0.04 s; regex split + Map + sort up to 0.07 s; regex match or 64 KiB streaming up to 0.08 s; own byte hash table up to 0.07 s; null-prototype object up to 0.12 s; sort all occurrences up to 0.13 s. Inferred winner pattern: native exact string Map plus bounded selection; this is a hypothesis to benchmark, not an observed rival result. Three-word angle: **Native Map Threshold**, distinct from the saturated **byte scan hash** wording; correctness and measured CPU determine the implementation.

## 3. Rules and hidden families

Pass ALL ten hidden cases. Least CPU over repeated timed runs net of a null control wins; overtaking an earlier entry requires 95% confidence. Force_Last/latest entry applies, at most 5 submissions per UTC day. Run twice with identical output bytes; close CPU results receive a three-round playoff. Free entry (entryFeeUsd null), $2 prize, opened 2026-12-14T02:45:56Z, closes 2026-12-18T02:00Z. No submission is part of this build.

Hidden families (rules describe them; actual files are sealed):

- 0.76 MB: 254,393 occurrences, all 702 one/two-letter words; answer counts 65,537, 65,536, 65,535, 10,000, 9,999, 1,000, 999, 999, 100, 99.
- 0.76 MB: 38,400 distinct words, each three times; all tied, lex winners in last 5%.
- 0.77 MB: 91,050 occurrences, 88,000 distinct, mostly once; two occur five times and thirty four times.
- 1.35 MB: 233,402 occurrences, 25,000 distinct; one line, no trailing whitespace; first and last words in answer.
- 1.37 MB: 236,850 occurrences, 8,036 distinct; six counts above 3,000, thirty at 2,600, prefix ties ab/aba/abaa/abab at places 7–10.
- 1.42 MB: seven distinct, counts 131,074, 98,304, 65,536, 65,535, 65,535, 4,097, 1; mixed spaces/tabs/LFs.
- 1.51 MB: prose, 227,381 occurrences, 30,001 distinct; constructor fifth.
- 1.52 MB: prose, 222,238 occurrences, 20,016 distinct; eight full-word hash collision pairs, five affecting the answer directly.
- 1.56 MB: 215,699 occurrences, 15,000 distinct; whitespace runs, CRLF, lone CR, leading whitespace; final unterminated word tenth, tied with eleventh.
- 3.95 MB: 45,688 occurrences, 4,418 distinct; lengths to 3,000, shared prefixes 256–2,999, middle differences, prefix and repeated-string relations, answer ties.

## 4. Make Fun judging

Metric: fastest. Criteria 1–2 operationally mean exact output on every hidden case (exact full-word counts and full lexicographic ordering including boundary ties), then minimum CPU among qualifying entries. A fast wrong answer cannot qualify. Local synthetic benchmarks provide candidate evidence, not hidden-test results, platform CPU predictions or 95% confidence of beating a rival.

## 5. Candidates and experiment

| Candidate | Correctness and selection | CPU/allocation risks |
| --- | --- | --- |
| A: latin1 string scan + Map + bounded threshold top ten | Native full-string equality, numeric counts; after counting keep sorted best ten and reject below current boundary, including lex tie comparison | Substring allocation per occurrence and native string hashing; long common-prefix comparisons; bounded ten avoids sorting 88k distinct |
| B: Buffer scan + open-addressing table + interned offsets | Store full hash, length, offset and 32-bit count; full bytes compared on hash/length matches, grow table before saturation; bounded exact top ten | JS hashing/probing cost, adversarial collisions, long-word byte comparison; custom-table complexity, resize allocation |
| C: regex match + Map + sort distinct | Native exact counts and explicit numeric/byte comparator; straightforward correctness baseline | Match array plus substring allocations, sort-all cost for 88k distinct, long-prefix comparisons |

All candidates must handle constructor, unsigned counts beyond 65,535, full words and tenth-place ties. Benchmark A/B/C on identical deterministic prose (~1.4 MB), long-prefix (~4 MB), and 88k-distinct inputs, with fresh processes and output equality checks. Pick by measured CPU with wall time reported; startup is included. Record results here before finalizing the repository implementation. No custom hash is accepted without full equality even when test hashes collide.

Selected A after measurement on Node 22.24.0, Linux, pinned to one available CPU. Nine fresh processes per candidate per fixture, interleaved A/B/C; Python resource.getrusage(RUSAGE_CHILDREN) measures user+system CPU and perf_counter measures whole Node process wall time. File read/write and Node startup are included. Every output matches an independent regex/Map/full-sort oracle. Synthetic files are 1,413,887 bytes / 20,000 distinct (prose), 4,007,507 bytes / 4,418 distinct (long prefixes), and 720,527 bytes / 88,000 distinct (mostly once). These are generated approximations, not hidden tests. No platform null-control adjustment is applied locally.

| Candidate | Prose median wall / CPU ms | Long median wall / CPU ms | Sparse median wall / CPU ms | Sum median CPU ms |
| --- | --- | --- | --- | --- |
| A Map | 226.24 / 225.81 | 191.29 / 190.79 | 238.94 / 235.69 | 652.29 |
| B exact hash | 219.94 / 219.53 | 240.32 / 239.90 | 217.51 / 216.93 | 676.36 |
| C regex/sort | 257.41 / 256.85 | 186.98 / 186.40 | 239.85 / 236.06 | 679.31 |

A has the lowest sum of per-fixture median CPU (3.6% below B, 4.0% below C), with strong long-word behavior and simpler correctness. B wins short/sparse inputs but its long-word hashing/full comparisons cost more. C wins the long case but loses prose and allocates/sorts globally. This modest synthetic aggregate advantage does not establish statistical dominance on hidden tests. Final design counts first, then scans distinct entries with a sorted list of at most ten; its count/lex boundary rejects noncontenders and only shifts ten elements. It never sorts all distinct words. Tests and per-run timings remain in the work directory, keeping the entry repository small.
