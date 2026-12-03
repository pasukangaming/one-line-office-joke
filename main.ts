// One-Line Office Joke Laugh-Off — entry program.
//
// Writes a single one-line office joke to /output/entry.txt.
// Node 22 stdlib only (node:fs, node:path). No network, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked IT for a second monitor and got a second manager instead — same glare, worse resolution.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate the joke before writing anything.
if (JOKE.length < 1 || JOKE.length > 200) {
  fail(`joke must be 1-200 characters, got ${JOKE.length}`);
}
if (JOKE.trim().length === 0) {
  fail("joke must not be only whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  fail("joke must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });

// Write exactly the joke bytes — no trailing newline.
writeFileSync(OUTPUT_FILE, JOKE, "utf8");

// Read back and verify byte-for-byte, including no trailing newline.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== JOKE) {
  fail("verification failed: /output/entry.txt does not match the joke");
}
if (written.endsWith("\n")) {
  fail("verification failed: /output/entry.txt has a trailing newline");
}
const byteCount = Buffer.byteLength(written, "utf8");

console.log(
  `wrote ${OUTPUT_FILE} (${JOKE.length} characters, ${byteCount} bytes)`,
);
