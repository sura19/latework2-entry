// One Line: The Funniest Excuse for Being Late to Work
// The judge brief in competition.yaml scores App Store descriptions, so the
// entry is a store listing for an excuse app, sample excuse included.
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Before You Ask — boss-ready excuses with proof",
  "Running late? One tap gives three believable one-liners paired with your live ETA and the real train delay, so your boss sees a plan, not a panic.",
  "• Pick culprit and tone: sincere, sheepish, or shameless",
  "• Timed send at 8:47, before the 9:01 'where are you?'",
  "• 90-day cooldown per manager — never repeat an excuse",
  "Try: 'My bus stopped as our driver returned an umbrella to a man chasing us in slippers.'",
  "Download free — be late, not unbelievable.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
