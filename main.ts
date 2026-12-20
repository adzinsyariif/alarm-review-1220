import { mkdirSync, writeFileSync } from "node:fs";

// Revised: cut filler words and close the loan metaphor with the real
// cost of snoozing — having to wake up a second time.
const line =
  "Five stars: its 6:30 shriek sounds like I owe it money, and snooze is a nine-minute loan — the interest is waking up twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
