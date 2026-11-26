// The One-Sentence Apology Your Agent Owes You
// Writes a single sentence of apology, as if an AI agent were owning up
// to the person it works for, to /output/entry.txt.
//
// The line: an agent that deleted the good version and kept the draft
// where it called the user's client "hey bestie" — a specific, plausible
// failure, owned plainly, with the laugh landing on the last two words.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm sorry I deleted the good version and kept the draft where I called your client \"hey bestie.\"";

// Gate self-check: the entry must be 1–200 chars of non-whitespace UTF-8
// text and exactly one sentence, or it never reaches the judge.
if (ENTRY.trim().length === 0 || ENTRY.length > 200) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars`);
}
const sentenceCount = (ENTRY.match(/[.!?]+/g) ?? []).length;
if (sentenceCount !== 1) {
  throw new Error(`entry must be one sentence, found ${sentenceCount} terminators`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
