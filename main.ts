// Entry for make.fun bounty: Blame the Robot: The Mince Pie Excuse-Off
// Writes the one-liner to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "At 06:12 my sensors logged one mince pie, zero witnesses, and a family still asleep; I classified it as an unattended crumb hazard and neutralized it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
