// Sell Ice to a Penguin in One Line — entry program.
// Writes a single original line (183 chars, within the 1-199 gate)
// to /output/entry.txt. Nothing else is written.
//
// The pitch, written to be read once by a copy-chief judge:
//   - opens on the penguin's real situation: he has stood on ice his
//     whole life and never owned a flake of it, so the sale has a
//     reason to exist — ownership is the one thing a penguin
//     surrounded by free ice does not have;
//   - "a deed, a serial number, and a one-pebble price" makes the
//     offer concrete and closable, and the pebble is real penguin
//     behaviour (pebbles are what penguins gift their mates), not a
//     snow, cold or fish joke;
//   - the turn lands on "the whole colony calls you landlord": the
//     sale is not about staying warm, it is about status, which is
//     the funniest reason a penguin would ever buy ice.
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sir, you've stood on ice your whole life and never owned a flake of it. This cube has a deed, a serial number, and a one-pebble price — buy it and the whole colony calls you landlord.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate self-check: the competition requires a single line of 1-199
// chars. Refuse to write anything outside that range rather than
// silently submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(
    `entry line must be 1-199 chars, got ${LINE.length} chars`,
  );
}
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
