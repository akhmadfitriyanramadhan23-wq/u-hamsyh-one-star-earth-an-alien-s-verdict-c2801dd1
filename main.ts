import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The front desk charged me 40 credits for a room overlooking a car park, then the buffet turned out to be one lukewarm bean guarded by a man in a paper hat. One star: the planet shows promise, but I would not rebook it, and neither should you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
