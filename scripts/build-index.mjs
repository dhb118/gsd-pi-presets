#!/usr/bin/env node
/**
 * Scan presets/*.preset.md and write index.json for the web gallery.
 * Gallery metadata is maintained in presets/meta.json (slug -> entry).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PRESETS_DIR = path.join(ROOT, "presets");
const META_PATH = path.join(PRESETS_DIR, "meta.json");

function slugFromFilename(name) {
  return name.replace(/\.preset\.md$/, "").replace(/\.md$/, "");
}

/** @type {Record<string, { title: string, description: string, tags: string[], author: string }>} */
let metaBySlug = {};
if (fs.existsSync(META_PATH)) {
  metaBySlug = JSON.parse(fs.readFileSync(META_PATH, "utf8"));
}

const entries = [];
for (const file of fs.readdirSync(PRESETS_DIR).sort()) {
  if (!file.endsWith(".md")) continue;
  const slug = slugFromFilename(file);
  const meta = metaBySlug[slug] ?? {
    title: slug.replace(/-/g, " "),
    description: "",
    tags: [],
    author: "community",
  };
  entries.push({
    slug,
    title: meta.title,
    description: meta.description,
    tags: meta.tags ?? [],
    author: meta.author ?? "community",
    path: `presets/${file}`,
  });
}

const index = { presets: entries };
fs.writeFileSync(path.join(ROOT, "index.json"), `${JSON.stringify(index, null, 2)}\n`);
console.log(`Wrote ${entries.length} preset(s) to index.json`);
