import { mkdirSync, writeFileSync } from "node:fs";

const astralBreathLine =
  "For one minute, breathe as if the stars are tuning forks: inhale the constellation you were born under, exhale the old name you no longer answer to";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", astralBreathLine + "\n", "utf8");
console.log(astralBreathLine);
