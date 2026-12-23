// Privacy sweep: scan tracked text files for secret-shaped strings.
// A private-terms denylist, if you keep one, must live OUTSIDE this repo;
// pass its path via PRIVATE_TERMS_FILE and it is never committed.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const PATTERNS = [
  /ghp_[A-Za-z0-9]{20,}/,
  /github_pat_[A-Za-z0-9_]{20,}/,
  /sk-[A-Za-z0-9]{20,}/,
  /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /(api[_-]?key|secret|token|password)\s*[:=]\s*["'][^"']{8,}["']/i,
];
const extra = process.env.PRIVATE_TERMS_FILE
  ? readFileSync(process.env.PRIVATE_TERMS_FILE, "utf8").split("\n").filter(Boolean)
  : [];
const files = execSync("git ls-files", { encoding: "utf8" })
  .split("\n")
  .filter(Boolean);
let failed = false;

for (const file of files) {
  if (/\.(png|jpe?g|webp|woff2?|ico)$/.test(file)) continue;
  const text = readFileSync(file, "utf8");
  for (const pattern of PATTERNS) {
    if (pattern.test(text)) {
      console.error(`secret-shaped string in ${file}`);
      failed = true;
    }
  }
  for (const term of extra) {
    if (text.toLowerCase().includes(term.toLowerCase())) {
      console.error(`private term found in ${file}`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log(`Privacy sweep OK (${files.length} tracked files).`);
