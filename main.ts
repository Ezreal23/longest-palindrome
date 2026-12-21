// Longest palindromic substring length, one answer per input line.
//
// Reads the only file in the input directory (MAKEFUN_INPUT_DIR, else
// /input) and writes the matching .out file to the output directory
// (MAKEFUN_OUTPUT_DIR, else /output). Characters are compared exactly
// as written: case matters, spaces and punctuation are ordinary
// characters, and an empty line answers 0.
//
// Algorithm: Manacher's algorithm, O(n) per line. Two radius arrays
// cover odd- and even-length palindromes; each reuses the mirror image
// of a palindrome inside the rightmost-reaching one found so far, so
// every character is compared only a constant number of times. That
// keeps a 5,000-character line (or 20,000 shorter ones) far inside the
// time limit where checking substrings one by one would not be.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One radius buffer reused for every line and for both passes (the
// even pass overwrites the odd pass's radii once they are no longer
// needed), so a 20,000-line test allocates nothing per line. Lines are
// at most 5,000 characters; the buffer still grows if one is longer.
let radii = new Int32Array(5000);

/** Length of the longest palindromic substring of `s` (0 if empty). */
function longestPalindrome(s: string): number {
  const n = s.length;
  if (n === 0) return 0;
  if (n > radii.length) radii = new Int32Array(n);
  let best = 1;

  // Odd lengths: d1[i] = radius count, palindrome s[i-d1[i]+1 .. i+d1[i]-1]
  // has length 2*d1[i]-1.
  const d1 = radii;
  let left = 0;
  let right = -1; // current rightmost palindrome spans [left, right]
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(d1[left + right - i], right - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }

  if (best === n) return best; // whole line is a palindrome; cannot beat it

  // Even lengths: d2[i] = radius, palindrome s[i-d2[i] .. i+d2[i]-1]
  // has length 2*d2[i].
  const d2 = radii;
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(d2[left + right - i + 1], right - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }

  return best;
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const [name] = readdirSync(inputDir);
  const text = readFileSync(join(inputDir, name), "utf8");

  // Every line ends in LF, the last one too; nothing after the final
  // LF is a line. An empty line is a real line and answers 0.
  const lines = text.split("\n");
  if (text.endsWith("\n")) lines.pop();

  const answers = lines.map((line) => String(longestPalindrome(line)));
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), answers.join("\n") + "\n");
}

main();
