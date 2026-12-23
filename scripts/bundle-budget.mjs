// Bundle budget: fail if built JS/CSS gzip sizes grow past the budget.
// Run after `npm run build`. Budgets warn at 85% and fail at 100%.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const BUDGETS = { ".js": 170 * 1024, ".css": 35 * 1024 };
const assetsDir = join(process.cwd(), "dist", "assets");
let failed = false;

for (const name of readdirSync(assetsDir)) {
  const ext = name.endsWith(".js") ? ".js" : name.endsWith(".css") ? ".css" : null;
  if (!ext) continue;
  const file = join(assetsDir, name);
  const gz = gzipSync(readFileSync(file)).length;
  const budget = BUDGETS[ext];
  const pct = Math.round((gz / budget) * 100);
  console.log(`${name}: ${(gz / 1024).toFixed(1)} kB gzip (${pct}% of budget)`);
  if (gz > budget) failed = true;
  else if (pct >= 85)
    console.warn(`  warning: near budget (${statSync(file).size} bytes raw)`);
}
if (failed) {
  console.error("Bundle budget exceeded.");
  process.exit(1);
}
console.log("Bundle budget OK.");
