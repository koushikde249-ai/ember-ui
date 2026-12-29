import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else if (entry.name.endsWith(".d.ts")) files.push(path);
  }
  return files;
}

const root = join(import.meta.dirname, "..", "dist");
const files = await walk(root);

for (const file of files) {
  const source = await readFile(file, "utf8");
  const next = source.replace(/(["'])@\/([^"']+)\1/g, (_match, quote, spec) => {
    let rel = relative(dirname(file), join(root, spec)).replaceAll("\\", "/");
    if (!rel.startsWith(".")) rel = `./${rel}`;
    return `${quote}${rel}.js${quote}`;
  });
  if (next !== source) await writeFile(file, next);
}
