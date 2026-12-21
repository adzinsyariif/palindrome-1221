// Longest palindromic substring length, one answer per input line.
//
// Grader layout: exactly one file /input/<id>.in, answers go to
// /output/<id>.out. Each input line is printable ASCII and LF-terminated;
// the empty piece after the final LF is not a line, but empty lines inside
// the file are real lines and answer 0. Comparison is exact and
// case-sensitive: spaces and punctuation count like any other character.

const fs = require("node:fs");
const path = require("node:path");

// Manacher's algorithm: linear time even on the worst case (a line of
// 5,000 identical characters), where naive center expansion is quadratic
// with a large constant. Two radius arrays are computed:
//
//   odd[i]  = radius count of the longest odd palindrome centered at i,
//             i.e. it spans line[i - odd[i] + 1 .. i + odd[i] - 1] and
//             has length 2 * odd[i] - 1.
//   even[i] = radius of the longest even palindrome centered between
//             i - 1 and i, spanning line[i - even[i] .. i + even[i] - 1]
//             with length 2 * even[i].
//
// Each array reuses radii already computed inside the rightmost-reaching
// palindrome found so far, so every character is compared O(1) times.
function longestPalindromeLength(line) {
  const n = line.length;
  if (n === 0) {
    return 0;
  }

  let best = 1;

  // Odd-length palindromes.
  const odd = new Array(n).fill(0);
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let radius = i > right ? 1 : Math.min(odd[left + right - i], right - i + 1);
    while (
      i - radius >= 0 &&
      i + radius < n &&
      line[i - radius] === line[i + radius]
    ) {
      radius++;
    }
    odd[i] = radius;
    if (2 * radius - 1 > best) {
      best = 2 * radius - 1;
    }
    if (i + radius - 1 > right) {
      left = i - radius + 1;
      right = i + radius - 1;
    }
  }

  // Even-length palindromes.
  const even = new Array(n).fill(0);
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let radius = i > right ? 0 : Math.min(even[left + right - i + 1], right - i + 1);
    while (
      i - radius - 1 >= 0 &&
      i + radius < n &&
      line[i - radius - 1] === line[i + radius]
    ) {
      radius++;
    }
    even[i] = radius;
    if (2 * radius > best) {
      best = 2 * radius;
    }
    if (i + radius - 1 > right) {
      left = i - radius;
      right = i + radius - 1;
    }
  }

  return best;
}

function main() {
  const inputDir = "/input";
  const outputDir = "/output";

  // The spec guarantees exactly one file, named <id>.in. Pick the first
  // regular .in file in sorted order so stray entries can never change
  // which case is solved, and derive the output id by stripping only the
  // final ".in" suffix (ids may themselves contain dots).
  const entries = fs
    .readdirSync(inputDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort();
  const inputName = entries.find((name) => name.endsWith(".in")) || entries[0];
  const id = inputName.endsWith(".in")
    ? inputName.slice(0, -".in".length)
    : inputName;

  // latin1 keeps a one-to-one byte-to-character mapping, so lengths and
  // comparisons stay exact for the printable-ASCII input.
  const raw = fs.readFileSync(path.join(inputDir, inputName), "latin1");

  // Split on LF only: nothing is trimmed, so leading/trailing spaces in a
  // line still count. The empty piece after the file's final LF is not a
  // line and is dropped, while empty lines inside the file are kept.
  let lines;
  if (raw.length === 0) {
    lines = [];
  } else {
    lines = raw.split("\n");
    if (raw.endsWith("\n")) {
      lines.pop();
    }
  }

  const answers = lines.map((line) => String(longestPalindromeLength(line)));

  fs.mkdirSync(outputDir, { recursive: true });
  const outputText = answers.length === 0 ? "" : answers.join("\n") + "\n";
  fs.writeFileSync(path.join(outputDir, id + ".out"), outputText);
}

main();
