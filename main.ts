import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Yelp-style line (<=199 chars) in the voice of a single pack of
// instant noodles rating the person who keeps boiling it at 2am.
const entry =
  "★★☆☆☆ Fourth pack this week, boiled at 2:07 a.m. and eaten standing over the sink so no bowl gets dirty. He calls me emergency food; by now I'm just his meal plan with worse PR.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
