// One Word for Monday — make.fun entry.
//
// The word is "Launchday": a single word offered as the new name for
// Monday. It reads as a name (a weekday-shaped compound, like Sunday),
// it is easy to say out loud and to remember after hearing it once,
// it feels brisk rather than gloomy — a launch, the start of something —
// and it slides into ordinary sentences wherever Monday would go:
// "See you on Launchday", "Launchday morning", "next Launchday".
//
// The program writes exactly that one word to entry.txt in the output
// directory ($MAKEFUN_OUTPUT_DIR, default /output), nothing else.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Launchday";

const MIN_CHARS = 1;
const MAX_CHARS = 20;
const OUTPUT_NAME = "entry.txt";

function validateWord(word: string): void {
  if (word.length < MIN_CHARS || word.length > MAX_CHARS) {
    throw new Error(`word must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${word.length}`);
  }
  if (/\s/.test(word)) {
    throw new Error(`word must be a single word with no spaces, got ${JSON.stringify(word)}`);
  }
  if (!word.trim()) {
    throw new Error("word must not be only whitespace");
  }
}

function writeEntry(word: string, outDir: string): string {
  validateWord(word);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_NAME);
  writeFileSync(outPath, word, "utf8");
  // The grader collects outputs as another user: leave it world-readable.
  chmodSync(outPath, 0o644);
  return outPath;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = writeEntry(WORD, outDir);
  console.log(`Wrote ${WORD.length} characters to ${outPath}`);
}

main();
