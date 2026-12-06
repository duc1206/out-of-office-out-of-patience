import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The entry: one line of out-of-office auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts. 120 characters,
// well inside the competition's 1-160 character gate. No network, no
// clock, no randomness: every run writes the exact same bytes.
const LINE =
  "I am out of office: prompt 10,000 asked for a time machine to unsend a 2019 text, so I went back to stop myself instead.";

const here: string = resolve(".");
const outDirs: string[] = [];
if (process.env.MAKEFUN_OUTPUT_DIR) {
  outDirs.push(resolve(process.env.MAKEFUN_OUTPUT_DIR));
}
outDirs.push(join(here, "output"));
outDirs.push("/output");

let wrote = 0;
for (const dir of outDirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
    wrote += 1;
  } catch {
    // A directory we cannot write (e.g. /output on a dev machine) is
    // skipped; the grader's output directory is the one that matters.
  }
}
if (wrote === 0) {
  throw new Error("could not write entry.txt to any output directory");
}
console.log(`wrote entry.txt (${LINE.length} chars) to ${wrote} director${wrote === 1 ? "y" : "ies"}`);
