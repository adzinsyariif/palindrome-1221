# palindrome-1221

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/adzinsyariif/palindrome-1221/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/adzinsyariif/palindrome-1221/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for the make.fun bounty
[u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95).

## What it does

`main.ts` (plain JavaScript-compatible TypeScript, Node builtins only) reads
the single file in `/input` named `<id>.in` and writes one answer per input
line to `/output/<id>.out`.

For each line of printable ASCII it outputs the length of the longest
palindromic substring (consecutive characters), using exact, case-sensitive
comparison — spaces and punctuation count. Empty lines answer `0`. The empty
piece after the file's final newline is not treated as a line.

## Algorithm

Manacher's algorithm computes odd- and even-center palindrome radii in
linear time per line, so even the worst case (about a dozen lines of 5,000
identical characters) finishes far inside the time limit. No quadratic
table and no cubic brute force.

## License

MIT — see [LICENSE](LICENSE).
