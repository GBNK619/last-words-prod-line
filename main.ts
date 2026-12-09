import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const ENTRY =
  "It worked on my machine, so I pushed it straight to prod on a Friday. What could possibly go wrong?";

if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be empty or whitespace-only.");
}
if (ENTRY.length > 140) {
  throw new Error(
    `Entry is ${ENTRY.length} characters, exceeding the 140-character limit.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

const written = readFileSync(entryPath, "utf8");
if (written !== ENTRY) {
  throw new Error("Written entry does not exactly match the entry string.");
}
