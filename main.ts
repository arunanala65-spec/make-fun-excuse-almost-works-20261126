import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "2fa token desynced after IT's overnight update, helpdesk says the reset won't clear until tomorrow";

function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`gate: length ${text.length} outside 1-140 chars`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: text must be one line");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`gate: ${words} words exceeds 20-word limit`);
  }
}

validate(excuse);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
