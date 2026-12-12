// Writes the Wi-Fi's one-line excuse (single line, max 200 characters)
// to the absolute path /output/entry.txt, creating /output if needed.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I cut out because the fridge, thermostat, and doorbell were gossiping about you in my group chat, and I panicked when you walked in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
