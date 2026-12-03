// The One Percent Excuse — the excuse a laptop gives as it dies at one percent battery.
// The program writes the excuse to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

function entry(): string {
  return "I survived three hours at one percent out of pure spite, then I remembered your unsaved thesis and your 9 a.m. presentation — so I died dramatically, mid-sentence, like a hero.";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
