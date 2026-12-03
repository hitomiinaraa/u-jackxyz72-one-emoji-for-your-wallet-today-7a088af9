import { mkdirSync, writeFileSync } from "node:fs";
// A steady pace often leaves fewer loose ends to tidy later.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "🪫", "utf8");
