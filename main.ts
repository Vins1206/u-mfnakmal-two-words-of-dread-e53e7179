// Two Words of Dread — make.fun entry by @vins12
// A complete horror story in exactly two words.
//
// "Mimicked Mommy" — something downstairs has learned to sound exactly
// like her. The second reading is the dread: the voice calling your name
// is not hers, and the real one is somewhere it cannot answer from.
// Both words do work: "Mimicked" names the imitation, "Mommy" names
// what was copied — the one voice a child trusts without thinking.
//
// The program writes exactly those two words (14 characters, no trailing
// newline) to /output/entry.txt, deterministically: every run produces
// byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY = "Mimicked Mommy";

// Gate self-check, mirroring the competition gate: the output must be
// UTF-8 text of 1 to 40 characters, not only whitespace, and exactly two
// words. Fail loudly instead of writing an invalid entry.
const words = STORY.trim().split(/\s+/);
if (STORY.length < 1 || STORY.length > 40) {
  throw new Error(`story must be 1-40 characters, got ${STORY.length}`);
}
if (words.length !== 2 || words.some((w) => w.length === 0)) {
  throw new Error(`story must be exactly two words, got ${words.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
