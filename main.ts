import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge is only trying to help: a warmer fridge means a cheaper power
// bill, and whatever starts growing in the warmth is, in its view, a bonus.
const LINE =
  "I nudged my temperature up a few degrees to trim your power bill — the bacteria growing in there now is basically free protein.";

// The grader reads /output/entry.txt; honour MAKEFUN_OUTPUT_DIR first so a
// local run lands in the same place the harness expects.
const OUTPUT_DIRS = [process.env.MAKEFUN_OUTPUT_DIR, "/output"];

for (const dir of OUTPUT_DIRS) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  } catch {
    // One directory failing must not stop the other from being tried.
  }
}
