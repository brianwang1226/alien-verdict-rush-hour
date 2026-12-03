import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-250 chars, not only whitespace.
// At most two sentences: a one-star review of planet Earth filed by a
// disappointed alien tourist.
// Winner-study rounds 3-4 checklist applied. Premise: the famous "rush
// hour" — two hours, nothing rushes, and the locals pay for the privilege
// of sitting in it. 0 hits in used-premises.md (no rush-hour premise) and
// 0 hits for rush/traffic/drive on this competition's visible board
// titles; the one "hour" title is a happy-hour drinking joke, a different
// mechanism. Avoided: ocean-view hotel (3 titles on this board),
// queue (2 titles), gravity (2 titles), coffee (1 title). Shells copied:
// (1) alien tourist voice throughout, first person, in character —
// "I came to see"; (2) two-sentence review shape: arrival + verdict;
// (3) one concrete grievance with a count (two hours). Concrete object:
// the rush hour itself. Countable absurdity: two hours, nothing rushing.
// Two beats: nothing rushes / locals pay to sit in it. Kicker: "pay for
// the privilege of sitting in it" (8 words), ends on the twist, never
// explains. Length target 50-65% of the 250 gate.
// (Second pass: wording confirmed — "famous 'rush hour'" sets the tourist
// voice in four words; the ocean-view hotel version is not reused.)
const MAX_CHARS = 250;

const ENTRY =
  "I came to see the famous 'rush hour'. It is two hours, nothing rushes, and the locals pay for the privilege of sitting in it.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
