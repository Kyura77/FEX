import fs from "fs";
import path from "path";

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });
}

const files = walk(process.cwd()).filter(f => f.endsWith("SKILL.md"));
let ok = true;
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  if (!text.startsWith("---")) {
    console.error(`Missing frontmatter: ${file}`);
    ok = false;
  }
}
process.exit(ok ? 0 : 1);
