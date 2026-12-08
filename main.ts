// The One-Sentence Office Joke-Off — v2
// Writes a single original office-life joke (one sentence, under 200 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt with no trailing newline. Deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Finance denied my $2 stapler, then approved a $4,000 offsite to brainstorm saving money.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
