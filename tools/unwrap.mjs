// Puts an attachment downloaded from the office page into a job folder under its real name.
// Files the page had to pack (Word, PowerPoint, Excel, ZIP, HEIC, MOV…) arrive as JSON
// {loaf_wrapped:1, name, type, size, data(base64)} and are decoded back to the original file.
// Usage: node tools/unwrap.mjs <downloaded-file> <dest-dir> [name]
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { basename, join, resolve, extname } from "node:path";

const [src, destDir, nameArg] = process.argv.slice(2);
if (!src || !destDir) {
  console.error("Usage: node tools/unwrap.mjs <downloaded-file> <dest-dir> [name]");
  process.exit(1);
}
mkdirSync(destDir, { recursive: true });

// Keep only a plain file name: no folders, no path tricks.
const safe = n => basename(String(n || "")).replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").trim() || "attachment";
function freePath(dir, name) {
  let p = join(dir, name), i = 2;
  const ext = extname(name), stem = name.slice(0, name.length - ext.length);
  while (existsSync(p)) p = join(dir, `${stem} (${i++})${ext}`);
  return p;
}

let wrapped = null;
if (/\.json$/i.test(src)) {
  try {
    const j = JSON.parse(readFileSync(src, "utf8"));
    if (j && j.loaf_wrapped === 1 && typeof j.data === "string") wrapped = j;
  } catch { /* a real JSON file someone attached; copy it as is */ }
}

if (wrapped) {
  const out = freePath(destDir, safe(nameArg || wrapped.name));
  const bytes = Buffer.from(wrapped.data, "base64");
  if (wrapped.size && bytes.length !== wrapped.size) console.error(`Warning: expected ${wrapped.size} bytes, got ${bytes.length}`);
  writeFileSync(out, bytes);
  console.log(resolve(out));
} else {
  const out = freePath(destDir, safe(nameArg || basename(src)));
  copyFileSync(src, out);
  console.log(resolve(out));
}
