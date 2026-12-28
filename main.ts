import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Simmer wings and ginger 35 min; whisk an egg yolk with 2 tbsp soy tare in a warm bowl, temper with broth, add noodles boiled 90 sec, top with pulled chicken and scallions, and finish with lemon oil.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(entry);
