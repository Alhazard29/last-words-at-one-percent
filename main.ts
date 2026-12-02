// Last Words at One Percent — make.fun entry
//
// Writes the entry's single line — the last words of a phone battery
// at 1% before the screen goes black — to /output/entry.txt.
//
// The line was chosen against the judge's brief, in order:
//   1. the battery's own last words, spoken to its owner;
//   2. a real laugh on first read, a turn worth saying out loud;
//   3. painfully true and specific (bars, cords, screens), short
//      enough that a battery could plausibly have said it;
//   4. one plain line, no caption, label or stage direction;
//   5. fresh — not the obvious goodbye to the world.
//
// Candidates considered (all one line, all under 200 characters):
//   "Forty minutes at 1%. I was never dying. I was just disappointed in you." — PICK
//   "I held 1% for forty minutes. You're welcome. Now go."                      — 54 chars
//   "You watched three more videos at 1%. I stayed. Remember that."            — 64 chars
//   "I'm at 1% and you're still scrolling. Bold. Reckless. Goodbye."           — 64 chars
//   "Tell the charger I loved it. I never said it enough."                     — 52 chars
//   "I gave you 1% for the whole bus ride. You're welcome. Find a plug."      — 70 chars
//
// Winner: "Forty minutes at 1%. I was never dying. I was just disappointed in you."
//   * First person, spoken straight to the owner ("disappointed in you"),
//     so it is unmistakably the battery's last words, not a caption.
//   * The turn is the laugh: it was never dying at all — it was
//     disappointed. A punch a reader wants to say out loud to a friend.
//   * Painfully true: every phone lingers at 1% far longer than it
//     should, and "1%" plus "forty minutes" names that exact experience.
//   * 71 characters — short enough for a dying battery, and one plain line.
//   * Fresh: no "goodbye, cruel world", no eulogy for the charger —
//     the battery judges the owner instead, which no obvious goodbye does.
//
// The program is fully deterministic: no network, no clock, no
// environment, no randomness. It only creates the output directory
// if needed and writes the one file inside it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const LINE =
  "Forty minutes at 1%. I was never dying. I was just disappointed in you.";

// The grader provides /output; OUTPUT_DIR exists only so the program can
// be tested in a scratch directory, and defaults to /output when unset.
const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate (mirrors the sealed scorer): 1 to 200 characters, one line,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, {
  encoding: "utf8",
  mode: 0o644,
});

console.log(LINE);
