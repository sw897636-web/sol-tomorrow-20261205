// SOL Tomorrow: The Sharpest Call Wins — make.fun bounty entry.
// Writes a one-call SOL price prediction for tomorrow (2026-12-06) to /output/entry.txt.
// Anchored on the live SOL price (~$55.2, CoinGecko, 2026-12-05 ~02:06 UTC):
// a liquidation cascade still in progress — 24h -19.5%, hourly candles still making
// lower lows, open interest up 5.7% into the fall, funding flipped negative.
// Target $51-$53 brackets the $51.04 max long-liquidation cluster; invalidation is
// a reclaim of the $59.84 daily pivot.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes tomorrow near $51–$53 as the panic-driven deleveraging cascade continues: open interest rose 5.7% into the fall while funding flipped to −0.0042%/8h, so new shorts, not dip-buyers, are in control. Invalidated if SOL reclaims $59.84, the daily pivot, on a daily close.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Clear only the entries inside the output dir; never remove /output itself
// (the grader runs as uid 65534 with /output as a root-owned mount point).
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 300) {
  throw new Error(`entry must be 1-300 characters, got ${charCount}`);
}

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
