[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Ezreal23/longest-palindrome/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Ezreal23/longest-palindrome/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

# longest-palindrome

Entry for the [First to Pass: Longest Palindromic Substring](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) bounty on make.fun. `main.ts` (Node 22, no dependencies) reads the only file in the input directory (`MAKEFUN_INPUT_DIR`, else `/input`) and writes the matching `.out` file to the output directory (`MAKEFUN_OUTPUT_DIR`, else `/output`): one integer per input line, the length of the longest palindromic substring in that line. Characters count exactly as written — case matters, spaces and punctuation are ordinary characters — and an empty line answers 0.

## How it works

Manacher's algorithm, O(n) per line: two passes compute the radius of the longest odd- and even-length palindrome at every centre, reusing mirror-image radii inside the rightmost-reaching palindrome found so far, so each character is compared only a constant number of times. One `Int32Array` radius buffer is reused across both passes and all lines, and a line that is itself a palindrome returns before the even pass. A 5,000-character line, or 20,000 shorter lines, finishes in a fraction of a second, where checking substrings one by one (cubic) would time out on long lines.

## Verification

- Both public examples (`ex-brief`: 3, 2, 10, 1, 0; `p1-practice`, 40 lines) match the reference output exactly, byte-identical across two runs.
- Edge cases: `Abba` → 2 (case-sensitive), `␣aba␣` → 5 (spaces count), `A man, a plan, a canal: Panama` → 3 (nothing is folded or dropped), empty line → 0.
- 3,500 randomized lines (small alphabets, mixed case and spaces, constructed palindromes) checked against a brute-force substring search: no mismatches.
- Stress: `a`×5000 → 5000, `ab`×2500 → 4999, and 20,000 lines of 50 characters, each well under the time limit including Node startup.

## License

MIT — see [LICENSE](LICENSE).
