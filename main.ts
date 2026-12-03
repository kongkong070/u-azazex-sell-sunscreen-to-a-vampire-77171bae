// Sell Sunscreen to a Vampire — entry program.
// Writes a single line (at most 199 characters) to <outputDir>/entry.txt.
// The output directory is /output on the grader; an optional first argument
// overrides it for local runs. Only the directory's children are ever
// cleared, never the directory itself (the grader mounts it as a bind mount).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your daughter's getting married on a beach. At noon. In July. SPF 100 — because nobody wants the father of the bride to burst into flames during the vows.";

function validate(line: string): void {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("entry line must not be empty or only whitespace");
  }
  if (line.length > 199) {
    throw new Error(`entry line is ${line.length} characters, over the 199 limit`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // The line must unmistakably sell sunscreen to a vampire: it has to name
  // the product (SPF) and the buyer (the vampire, here the father of the bride
  // who bursts into flames in daylight).
  if (!/SPF/i.test(line) || !/flames/i.test(line)) {
    throw new Error("entry line must name the sunscreen and the vampire's sun problem");
  }
}

function clearChildren(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
  clearChildren(outDir);
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
