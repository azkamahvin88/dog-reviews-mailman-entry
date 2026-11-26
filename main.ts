// The Dog Reviews the Mailman — make.fun entry (program/v1, Node 22+).
// Writes one dog's review of the mailman to /output/entry.txt.
// Deterministic: a fixed string, no clock, no network, no model
// calls, so every run writes the same bytes.
//
// The line was picked after scoring 14 candidates against the judge
// brief (dog's review at the centre, dog's side of the visit, dog's
// voice, one tight line with a turn, laugh from this dog and this
// mailman). See STUDY.md for the full list and why this one won.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: zero stars — the mailman delivers bills, and the dog did
// not order bills, it ordered treats. This is a scam, and the dog is
// the watchdog. The review escalates from complaint to accusation.
const ENTRY =
  "Zero stars. He delivers bills. Bills. I did not order bills. I ordered treats. This is a scam and I am the watchdog.";

// Gate guard: the sealed scorer only accepts 1-200 characters.
// Fail loudly here rather than writing an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 200) {
  throw new Error(`ENTRY is ${[...ENTRY].length} characters; must be 1-200.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY + "\n", "utf8");

// Read-back verification: the file on disk must be exactly the entry
// plus one trailing newline (117 bytes: 116 entry chars + "\n"), and
// the entry itself must stay one line of 116 characters.
function verify(path: string): void {
  if ([...ENTRY].length !== 116) {
    throw new Error(`ENTRY must be 116 characters, got ${[...ENTRY].length}`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("ENTRY must be a single line");
  }
  const data = readFileSync(path);
  const expected = Buffer.from(ENTRY + "\n", "utf8");
  if (data.length !== 117 || !data.equals(expected)) {
    throw new Error(
      `entry.txt must be 117 bytes (ENTRY + one newline), got ${data.length}`,
    );
  }
}

verify(outFile);
