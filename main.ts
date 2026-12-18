// One Line: The Funniest Excuse for Being Late to Work
//
// Why this line works: it opens like a plain apology, then escalates in
// three quick beats — the cat takes the laptop, attends standup muted,
// and nods through the update as if she belongs there. The twist lands
// in the final words: she only gives the seat back when a coworker
// treats her as the employee and asks her a follow-up. Concrete scene,
// specific work detail, no stock traffic/alarm-clock excuse.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late: my cat sat on my laptop, joined standup muted, nodded through my update, and only moved when someone asked her a follow-up.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("excuse line must not be blank");
  }
  if (/[\r\n]/.test(line) || line !== line.trim() || / {2}/.test(line)) {
    throw new Error("excuse must be one clean line: no newline, no edge or double spaces");
  }
  if (!/[.!?]$/.test(line) || /[,;:]$/.test(line)) {
    throw new Error("excuse must end with terminal punctuation, not a dangling comma");
  }
  if (line.length < 1 || line.length > 160) {
    throw new Error(`excuse must be 1-160 characters, got ${line.length}`);
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);

console.log(LINE);
