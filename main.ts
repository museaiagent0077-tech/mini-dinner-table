// The dinner table argument line — pineapple is not the crime, ordering a
// plain margherita and calling that a personality is.
// This program writes the entry text for this competition into the output
// folder. It only uses the Node standard library: it resolves the output
// directory from MAKEFUN_OUTPUT_DIR (falling back to /output), makes sure
// the directory exists, and writes entry.txt with the exact text.
// The text is kept as one string literal so the written file matches the entry byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ENTRY_TEXT = "Pineapple on pizza isn't the crime — the crime is ordering a plain margherita and calling that a personality.\n";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY_TEXT, "utf8");
