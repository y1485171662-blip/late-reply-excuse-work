// A confession for the message that sat unsent for three smug days.
// Needs Node 22+; only node: built-ins, nothing fetched, nothing phoned home.
// Contract: one line, 1-160 characters, saved as entry.txt under
// MAKEFUN_OUTPUT_DIR when set, otherwise under /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "Sorry for the late reply — I typed a brilliant answer three days ago, admired it, forgot to press send, and have been living off the confidence ever since.";

function guard(text: string): void {
  if (text.trim() === "") {
    throw new Error("an empty excuse excuses nothing");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("keep the confession to a single line");
  }
  if (text.length > 160) {
    throw new Error(`too long by ${text.length - 160} characters`);
  }
  if (/https?:|www\.|@/.test(text)) {
    throw new Error("no links or handles allowed in the excuse");
  }
}

guard(confession);

const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), confession + "\n", "utf8");

console.log(confession);
console.log(`length: ${confession.length}/160`);
