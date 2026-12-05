import { mkdirSync, writeFileSync } from "node:fs";

// The pettiest line a program ever delivered: one line, max 140 characters.
const entry = "My banking app logged me out mid-transfer, then charged me a fee for the transfer it cancelled.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
