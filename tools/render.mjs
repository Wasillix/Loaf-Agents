// Renders an HTML file to a PNG at an exact size, using local headless Chrome (or Edge).
// Usage: node tools/render.mjs <file.html> <width> <height> [out.png]
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [html, w, h, outArg] = process.argv.slice(2);
if (!html || !w || !h) {
  console.error("Usage: node tools/render.mjs <file.html> <width> <height> [out.png]");
  process.exit(1);
}
const input = resolve(html);
if (!existsSync(input)) { console.error(`Not found: ${input}`); process.exit(1); }
const out = resolve(outArg ?? input.replace(/\.html?$/i, ".png"));

const browsers = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
];
const browser = browsers.find(existsSync);
if (!browser) { console.error("No Chrome or Edge found."); process.exit(1); }

const r = spawnSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  `--window-size=${w},${h}`,
  "--virtual-time-budget=6000", // lets web fonts load before the shot
  `--screenshot=${out}`,
  pathToFileURL(input).href,
], { encoding: "utf8", timeout: 60000 });

if (!existsSync(out)) {
  console.error("Render failed.", r.stderr || r.error);
  process.exit(1);
}
console.log(out);
