import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsText = ["README.md", "OVERVIEW.md", "GETTING-STARTED.md"]
  .map((f) => path.join(repoRoot, f))
  .filter((p) => fs.existsSync(p))
  .map((p) => fs.readFileSync(p, "utf8"))
  .join("\n");

const srcDir = path.join(repoRoot, "src");
const toolNames = new Set();

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".ts") || entry.name.endsWith(".js")) {
      const text = fs.readFileSync(full, "utf8");
      for (const m of text.matchAll(/\.(?:registerTool|tool)\(\s*["'`]([a-zA-Z0-9_-]+)["'`]/g)) {
        toolNames.add(m[1]);
      }
    }
  }
}

if (fs.existsSync(srcDir)) walk(srcDir);

const missing = [...toolNames].sort().filter((name) => !docsText.includes(name));
if (missing.length > 0) {
  console.error(`ERROR: MCP tools missing from README.md/OVERVIEW.md: ${missing.join(", ")}`);
  process.exit(1);
}
console.log(`OK: ${toolNames.size} MCP tool(s) verified against docs`);
