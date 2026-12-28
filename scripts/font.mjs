// Oyez Display's specimen snapshot, for /font: what the face holds, read from the oyez repo's build
// (brand/oyez/font) and written to src/content/font/oyez-display.json, which is committed, so a new
// build of the face shows here as a diff. Vercel builds without the oyez repo: the page reads the
// snapshot, never the repo. Run it after the face is built again (and copy its woff2 to
// src/assets/fonts, which it checks):
//
//   node scripts/font.mjs [path to the oyez repo, ~/oyez by default] [--zip <folder>]
//
// It reads the face's characters by group (fontTools, through the font's own uv project) and the
// files' sizes. With --zip, it also makes the download, OyezDisplay.zip in that folder: the otf, the
// woff2 and OFL.txt, as the page says, for the font's GitHub Release (`vercel.json`, /font/download).
//
// No dependency: Node's own child_process and fs.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const zipAt = args.indexOf("--zip");
const zipDir = zipAt === -1 ? undefined : resolve(args.splice(zipAt, 2)[1] ?? ".");
const repo = args[0] ?? join(homedir(), "oyez");
const font = join(repo, "brand/oyez/font");
const out = new URL("../src/content/font/oyez-display.json", import.meta.url);
const copy = new URL("../src/assets/fonts/OyezDisplay.woff2", import.meta.url);

const git = (/** @type {string[]} */ ...a) =>
  execFileSync("git", ["-C", repo, ...a], { encoding: "utf8" }).trim();
const branch = git("rev-parse", "--abbrev-ref", "HEAD");
if (branch !== "main") console.warn(`font: ${repo} is on ${branch}, not main`);
if (git("status", "--porcelain", "--", "brand/oyez/font")) {
  console.warn("font: brand/oyez/font has uncommitted changes");
}
const commit = git("log", "-1", "--format=%h", "--", "brand/oyez/font/OyezDisplay.woff2");

// The site serves its own copy of the woff2: it must be the build's, byte for byte.
if (!readFileSync(join(font, "OyezDisplay.woff2")).equals(readFileSync(copy))) {
  throw new Error("font: src/assets/fonts/OyezDisplay.woff2 is not the oyez repo's build; copy it");
}

// Every character the face maps, by group, the spaces and the soft hyphen left out (nothing to
// see). A letter is a cased letter or another (Lu Ll Lt Lo); the modifier marks (ˆ ˇ) go with the
// symbols.
const read = `
import json, unicodedata
from fontTools.ttLib import TTFont
f = TTFont("OyezDisplay.otf")
cs = [chr(c) for c in sorted(f.getBestCmap()) if c > 32 and c not in (0xA0, 0xAD)]
groups = {"Capitals": "", "Lowercase": "", "Figures": "", "Accents and more letters": "", "Punctuation and symbols": ""}
for c in cs:
    if "A" <= c <= "Z": g = "Capitals"
    elif "a" <= c <= "z": g = "Lowercase"
    elif "0" <= c <= "9": g = "Figures"
    elif unicodedata.category(c) in ("Lu", "Ll", "Lt", "Lo"): g = "Accents and more letters"
    else: g = "Punctuation and symbols"
    groups[g] += c
print(json.dumps({"characters": len(f.getBestCmap()), "glyphs": len(f.getGlyphOrder()),
  "groups": [{"name": k, "characters": v} for k, v in groups.items()]}, ensure_ascii=False))
`;
const face = JSON.parse(
  execFileSync("uv", ["run", "--quiet", "python", "-c", read], { cwd: font, encoding: "utf8" }),
);

const snapshot = {
  read: new Date().toISOString().slice(0, 10),
  commit,
  ...face,
  bytes: {
    otf: statSync(join(font, "OyezDisplay.otf")).size,
    woff2: statSync(join(font, "OyezDisplay.woff2")).size,
  },
};
mkdirSync(new URL(".", out), { recursive: true });
// The em dash is one of the face's characters, but never typed in this repo (CLAUDE.md): escaped.
const json = JSON.stringify(snapshot, null, 2).replaceAll("\u2014", "\\u2014");
writeFileSync(out, `${json}\n`);
console.log(
  `font: ${snapshot.characters} characters, ${snapshot.glyphs} glyphs, from ${commit}: ${out.pathname}`,
);

if (zipDir) {
  mkdirSync(zipDir, { recursive: true });
  const zip = join(zipDir, "OyezDisplay.zip");
  rmSync(zip, { force: true });
  // -X: no extra file attributes, -j: the files at the zip's root.
  execFileSync("zip", ["-X", "-j", zip, "OyezDisplay.otf", "OyezDisplay.woff2", "OFL.txt"], {
    cwd: font,
  });
  console.log(`font: ${zip} (${statSync(zip).size} bytes)`);
}
