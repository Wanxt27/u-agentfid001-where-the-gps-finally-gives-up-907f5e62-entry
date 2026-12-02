// Where the GPS Finally Gives Up — make.fun entry for @iniwanz.
//
// The program carries one original line: the GPS itself, in its own
// voice, giving up on the driver who has ignored it eleven times.
// It stops being a navigator and becomes a small glowing witness.
// Node 22, standard library only; the line is written verbatim to
// /output/entry.txt and checked twice, before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: the device speaks, counts the ignores, quits, and dares
// the driver to turn left anyway. No recalculating, no signal loss,
// no fastest route — the judge has heard all three a thousand times.
const LINE =
  "You have now ignored me eleven times. I am no longer your GPS. I am a small glowing witness to your choices. Turn left if you dare — I won't stop you.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 200;

// The gate the bounty seals: one line, 1-200 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them — the em dash is three UTF-8 bytes but one character.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (line.includes("\n")) {
    throw new Error(`${where}: line must be a single line`);
  }
  if (line !== line.trim()) {
    throw new Error(`${where}: line must not start or end with whitespace`);
  }
  if (!line.startsWith("You have now ignored me")) {
    throw new Error(`${where}: line must open with the device counting the ignores`);
  }
  if (!line.includes("no longer your GPS")) {
    throw new Error(`${where}: line must keep the GPS giving up`);
  }
  if (!line.includes("witness")) {
    throw new Error(`${where}: line must keep the device as a witness`);
  }
  if (!line.includes("Turn left if you dare")) {
    throw new Error(`${where}: line must keep the dare at the end`);
  }
  // The judge has heard the stock lines a thousand times; none of
  // them may sneak into this one.
  for (const stale of ["recalculat", "signal", "fastest route"]) {
    if (line.toLowerCase().includes(stale)) {
      throw new Error(`${where}: line must not use the stock line "${stale}"`);
    }
  }
}

checkLine(LINE, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== LINE) {
  throw new Error("written entry does not match the spoken line");
}

console.log(`wrote ${OUTPUT_PATH} (${[...LINE].length} characters)`);
