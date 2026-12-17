// Houseplant's One-Line Complaint: the plant watched its owner
// water the fake plant on Tuesday, then waited a dry week with
// brittle dignity. Chosen from 320 screened concepts, 50 checks;
// crowded thirsty/cactus/pun angles were killed for this scene.
// Gate: /output/entry.txt, UTF-8, 1-160 characters (74 with newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const complaint =
  "You watered the fake plant on Tuesday. I have had a week to process that.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), complaint + "\n", "utf8");
console.log(complaint);
