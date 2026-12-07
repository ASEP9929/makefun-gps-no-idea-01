import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 200 metres, turn left. Then in 200 more, turn around — neither of us knows where we are, and I'm the one with the map.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
