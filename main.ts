// The One-Line Laugh-Off — entry program.
// Writes a single original one-liner to /output/entry.txt.
// Deterministic: no clock, no network, no randomness. The line is a
// fixed string chosen by an internal head-to-head tournament over a
// 12-candidate pool judged on the competition's own rubric
// (laugh first, then twist, tightness, freshness, clarity).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The Wi-Fi went down during my date, so we had to talk to each other. It was awful. We're married now.";

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

const dir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and verify: the file must hold exactly the chosen line,
// byte for byte, so a partial or altered write can never slip through.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error(`verification failed: ${outPath} does not match the entry line`);
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
