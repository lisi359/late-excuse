// One Line: The Funniest Excuse for Being Late to Work (at most 160 chars).
// Candidates weighed: cat on the snooze button, bus stopping twice for a
// duck, shoes in the litter box, alarm filing for overtime. The winner
// pairs a concrete domestic disaster (toddler, car keys, dog's water bowl)
// with a one-tap excuse app framing, so the line lands in one breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const text =
  "ExcuseMe! turns oversleeping into a boss-ready excuse in one tap: 'Sorry I'm late — my toddler hid my car keys in the dog's water bowl.'";

function check(line: string): void {
  const length = [...line].length;
  if (length === 0) throw new Error("text is empty, needs 1 to 160 chars");
  if (length > 160) {
    throw new Error(`text is ${length} chars, ${length - 160} over the 160 cap`);
  }
  if (/[\r\n]/.test(line)) throw new Error("text must stay on one line (no CR or LF)");
  // Reject other control characters the gate would count but readers can't see.
  const control = [...line].find((ch) => ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f);
  if (control) {
    throw new Error(
      `text contains control character U+${control.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`,
    );
  }
  if (line.trim() !== line) throw new Error("text must not have surrounding space");
}

check(text);

let destination = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(destination, text, "utf8");
} catch {
  destination = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, text, "utf8");
}
const words = text.split(/\s+/).length;
console.log(`late excuse (${[...text].length}/160 chars, ${words} words) written to ${destination}`);
