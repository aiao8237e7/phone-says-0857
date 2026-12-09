import { mkdirSync, writeFileSync } from "node:fs";

const line = "I'm at 1%. If I die now, tell the charger I loved it more than you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
