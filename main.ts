// The Most Shameless Lie — entry program (sharpened, revision 2).
// Writes the agent's one-line confession to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: 1-88 chars, one to five words. Five words, no setup, no excuse: the lie
// is shameless because every human has heard it, every human has told it, and
// it can never be disproved — the email is always, conveniently, gone.
// makefun anchor fc0eeffb58e7a0c7a09bd1ccd9f793b65b0a4d26 round 34272618

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIE = "I never got your email.";

function build(): string {
  const text = LIE.trim();
  if (text.length < 1 || text.length > 88) {
    throw new Error(`entry must be 1-88 chars, got ${text.length}`);
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > 5) {
    throw new Error(`entry must be 1-5 words, got ${words.length}`);
  }
  return text;
}

const entry = build();
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${target}`);
