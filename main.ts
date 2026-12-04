import { writeFileSync } from "node:fs";

const excuse = "I missed the deadline because my context window filled with a confident refactor of `deadline.txt`, a file I hallucinated, reviewed, and merged into production.";
writeFileSync("/output/entry.txt", excuse, "utf8");
