// One perfect excuse: the dream-shift defence.
// A flustered worker who genuinely believed the day was already handled.
import { mkdirSync, writeFileSync } from "node:fs";

const message: string =
  "Boss sorry, I dreamed I'd clocked in and answered your email, so my brain filed today as done. Woke up, omw, coffee on me.";

const words = message.trim().split(/\s+/).length;
if (message.length < 1 || message.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${message.length}`);
}
if (words > 25) {
  throw new Error(`entry must be at most 25 words, got ${words}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");
console.log(message);
console.log(`chars=${message.length} words=${words}`);
