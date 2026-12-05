// Split stroke data into small files so a writing session downloads only the
// kanji it shows. Used by build-kanji-strokes.ts; run directly to re-shard an
// existing combined file:
//
//   node scripts/kanji-stroke-shards.mjs path/to/kanji-strokes.json
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const STROKE_SHARDS = 64;
const OUT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/data/kanji-strokes");

/** Must match shardOf() in src/data/kanji-strokes.ts. */
export function shardOf(char) {
  return char.codePointAt(0) % STROKE_SHARDS;
}

/** kanji: Record<char, { strokes: string[] }> */
export function writeStrokeShards(kanji) {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const shards = Array.from({ length: STROKE_SHARDS }, () => ({}));
  const chars = Object.keys(kanji).sort();
  for (const ch of chars) shards[shardOf(ch)][ch] = kanji[ch];
  shards.forEach((shard, i) => {
    fs.writeFileSync(path.join(OUT_DIR, `${String(i).padStart(2, "0")}.json`), JSON.stringify(shard));
  });
  fs.writeFileSync(path.join(OUT_DIR, "index.json"), JSON.stringify(chars.join("")));
  return chars.length;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const src = process.argv[2];
  if (!src) throw new Error("usage: node scripts/kanji-stroke-shards.mjs <kanji-strokes.json>");
  const file = JSON.parse(fs.readFileSync(src, "utf8"));
  console.log(`wrote ${writeStrokeShards(file.kanji)} kanji into ${STROKE_SHARDS} shards`);
}
