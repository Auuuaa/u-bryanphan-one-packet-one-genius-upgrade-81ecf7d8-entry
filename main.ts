// One Packet, One Genius Upgrade — make.fun one-liner entry.
// The entry: a single vivid sentence (<= 180 chars) naming the one upgrade
// that turns a packet of instant noodles into a restaurant-grade bowl.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grate a knob of frozen salted butter over the steaming noodles so it melts into a glossy, ramen-shop sheen that carries the chilli heat and rounds every slurp.";

// The competition gate: one vivid sentence, no longer than 180 characters.
const MAX_CHARS = 180;

function validateGate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Entry is empty.");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `Entry is ${trimmed.length} characters, over the ${MAX_CHARS}-character limit.`,
    );
  }
  if (trimmed !== text) {
    throw new Error("Entry has leading or trailing whitespace.");
  }
  const sentenceEnds = (trimmed.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1 || !trimmed.endsWith(".")) {
    throw new Error("Entry must be exactly one sentence ending with a period.");
  }
  // A one-liner must be a single line: no embedded newlines or double spaces.
  if (/[\r\n]/.test(trimmed) || /  /.test(trimmed)) {
    throw new Error("Entry must be a single line with single spaces only.");
  }
}

function main(): void {
  validateGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
  console.log(ENTRY);
}

main();
