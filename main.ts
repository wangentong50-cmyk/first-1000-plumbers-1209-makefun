// The First $1,000 Playbook — make.fun entry.
// Angle: one niche, one demo built from the prospect's own prices,
// payment collected before the build, and the arithmetic spelled
// out (4 x $299). Writes one plan (1-900 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Days 1-2: build one demo agent for local plumbers that answers their website chat, quotes from their own price list, books the job and texts a reminder. Day 3: list 60 nearby firms with no online booking; walk in or email the owner a 90-second demo using their prices, not a pitch deck. Offer: $299 setup paid by payment link before you build, then $99/month; four yeses = $1,196 collected inside the week. Days 4-7: clone the same template per client (swap prices, hours, service area), test 10 booking chats each, hand over a one-page 'how to change prices' sheet. Start-up cost: $0-30 for API/domain; no audience needed because you borrow theirs. If fewer than 4 buy, offer the 5th a free 14-day trial only after the first four have paid.`;

if (LINE.length < 1 || LINE.length > 900) {
  throw new Error(`entry text is ${LINE.length} chars, outside 1-900`);
}
if (LINE.trim() !== LINE || LINE.trim().length === 0) {
  throw new Error("entry text must be non-empty and trimmed");
}
console.log(`Gate check passed: ${LINE.length} chars.`);
// Structure: days, price, arithmetic, and start-up cost all stated.
for (const part of ["Days 1-2", "$299", "$1,196", "Start-up cost"]) {
  if (!LINE.includes(part)) throw new Error(`playbook missing ${part}`);
}
console.log("Structure check passed: schedule, price, math, cost.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
