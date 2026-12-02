// Name the Final Boss (u-shino-name-the-final-boss-bba81f6d)
// Entry program: writes exactly one boss name to /output/entry.txt.
// The name is "The Hanging Judge" — 17 chars, 3 words, no punctuation.
import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "The Hanging Judge";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-60 chars,
// not only whitespace, and the judge brief requires 1-3 words.
// Fail loudly instead of writing an invalid entry.
const words = NAME.trim().split(/\s+/);
if (NAME.length < 1 || NAME.length > 60 || NAME.trim().length === 0 || words.length < 1 || words.length > 3) {
  throw new Error(`Invalid boss name: ${JSON.stringify(NAME)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
