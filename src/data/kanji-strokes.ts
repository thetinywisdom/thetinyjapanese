// Stroke data, lazy-loaded in small shards (see scripts/kanji-stroke-shards.mjs):
// a session downloads only the shards of the kanji it shows.
import type { JlptLevel } from "@/data/verbs";

export interface KanjiStrokes {
  strokes: string[]; // SVG path `d` strings, in stroke order, on a 109×109 canvas
}

export const STROKE_VIEWBOX = 109;
const STROKE_SHARDS = 64;

/** Must match shardOf() in scripts/kanji-stroke-shards.mjs. */
function shardOf(char: string): number {
  return (char.codePointAt(0) ?? 0) % STROKE_SHARDS;
}

const shardLoaders = import.meta.glob<{ default: Record<string, KanjiStrokes> }>("./kanji-strokes/[0-9][0-9].json");

/** Cache a load; forget a failed one so the next call retries. */
function memo<T>(load: () => Promise<T>): () => Promise<T> {
  let pending: Promise<T> | null = null;
  return () => {
    pending ??= load().catch((err) => {
      pending = null;
      throw err;
    });
    return pending;
  };
}

/** Every kanji that has stroke data. Small; used to build session pools. */
export const loadStrokeIndex = memo(async () => {
  const m = await import("./kanji-strokes/index.json");
  return new Set(Array.from(m.default as string));
});

const shardCache = new Map<number, () => Promise<Record<string, KanjiStrokes>>>();

export async function getStrokes(char: string): Promise<KanjiStrokes | null> {
  const n = shardOf(char);
  let load = shardCache.get(n);
  if (!load) {
    const loader = shardLoaders[`./kanji-strokes/${String(n).padStart(2, "0")}.json`];
    if (!loader) return null;
    load = memo(async () => (await loader()).default);
    shardCache.set(n, load);
  }
  return (await load())[char] ?? null;
}

export type { JlptLevel };
