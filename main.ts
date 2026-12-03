import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// The claw made the decision; I merely kept the minutes.
const line = "I rang at six; your cat sat on me and negotiated silence with one claw.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
