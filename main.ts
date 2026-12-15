// The fridge texts at 3am — one-liner entry (1-160 chars).
// Deterministic, no dependencies: writes the entry text to /output/entry.txt.

import { mkdir, writeFile } from "node:fs/promises";

const entry =
  "3:07 AM: We need to talk. You opened me 3 times tonight, ate cold shredded cheese from the bag like a raccoon, then whispered 'tomorrow I'll be healthy.' Sure.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
