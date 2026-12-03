#!/usr/bin/env node
// Brand guard: fails the build if a banned value appears in source.
import { readdir, readFile } from "node:fs/promises";
import { join, extname } from "node:path";

const roots = ["src"];
const exts = new Set([".css", ".njk", ".md", ".json", ".html", ".ts", ".yml"]);
const bans = [
  { re: /#4b1f7a/i, why: "off-brand purple (use #43225E)" },
  { re: /linear-gradient|radial-gradient|conic-gradient/i, why: "gradients are banned" },
  { re: /box-shadow\s*:/i, why: "box-shadow is banned" },
  { re: /text-shadow\s*:/i, why: "text-shadow is banned" },
  { re: /backdrop-filter\s*:/i, why: "glassmorphism is banned" },
  { re: /—/, why: "em dashes are banned; use a comma, colon or full stop" }
];

let failures = 0;
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === "_site") continue;
      await walk(p);
    } else if (exts.has(extname(entry.name))) {
      const text = await readFile(p, "utf8");
      for (const ban of bans) {
        if (ban.re.test(text)) {
          console.error(`✗ ${p}: ${ban.why}`);
          failures++;
        }
      }
      if (/#4B1F7A/i.exec(text)) console.error(`✗ ${p}: forbidden hex #4B1F7A`);
    }
  }
}

for (const r of roots) await walk(r);
if (failures) {
  console.error(`\nBrand check failed: ${failures} issue(s).`);
  process.exit(1);
}
console.log("Brand check passed: no banned values.");
