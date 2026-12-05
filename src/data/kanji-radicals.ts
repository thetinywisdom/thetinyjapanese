import data from "@/data/kanji-radicals.json";
import type { JlptLevel } from "@/data/verbs";

/**
 * Japanese school grade from kanjidic2.
 *   1–6 = elementary school grades 1–6 (kyōiku kanji)
 *   8   = remaining jōyō (junior high / high school)
 *   9–10 = jinmeiyō (name-use)
 *
 * The Kanji Kentei (漢検) maps these grades to its own 10→1 scale:
 *   Kanken 10 = grade 1, 9 = grade 2, 8 = grade 3,
 *   7 = grade 4, 6 = grade 5, 5 = grade 6,
 *   4 = secondary common (subset of jōyō), 3 = secondary harder (jōyō),
 *   2 = full jōyō / jinmeiyō, pre-1 / 1 = beyond.
 * We expose the raw kanjidic grade and let the UI label it.
 */
export type SchoolGrade = 1 | 2 | 3 | 4 | 5 | 6 | 8 | 9 | 10;

interface RadicalsFile {
  version: number;
  generatedAt: string;
  kanji: Record<
    string,
    {
      radicals: string[];
      on?: string[];
      kun?: string[];
      meaning?: string;
      jlpt?: JlptLevel;
      grade?: number;
    }
  >;
  radicalNames: Record<string, string>;
}

const FILE = data as RadicalsFile;

export interface Radical {
  char: string;
  name?: string;
}

export interface KanjiBreakdown {
  char: string;
  radicals: Radical[];
  meaning?: string;
  on?: string[];
  kun?: string[];
}

function isKanji(ch: string): boolean {
  const c = ch.charCodeAt(0);
  return c >= 0x4e00 && c <= 0x9fff;
}

/**
 * KRADFILE writes some components as a whole kanji that contains them: 汁 for
 * 氵, 化 for 亻, 扎 for 扌. Shown as-is, 海 would list "汁 soup". Each stand-in
 * maps to the component it stands for. `null` hides a stroke group that has
 * no name of its own (乞 stands for 𠂉, which most fonts lack).
 */
export const STAND_INS: Record<string, Radical | null> = {
  化: { char: "亻", name: "person" },
  个: { char: "人", name: "person (roof)" },
  并: { char: "丷", name: "eight (horns)" },
  刈: { char: "刂", name: "sword" },
  乞: null,
  込: { char: "辶", name: "movement" },
  尚: { char: "小", name: "small (top)" },
  忙: { char: "忄", name: "heart" },
  扎: { char: "扌", name: "hand" },
  汁: { char: "氵", name: "water" },
  犯: { char: "犭", name: "animal" },
  艾: { char: "艹", name: "grass" },
  邦: { char: "阝", name: "village (right side)" },
  阡: { char: "阝", name: "hill (left side)" },
  老: { char: "耂", name: "old" },
  杰: { char: "灬", name: "fire" },
  礼: { char: "礻", name: "altar" },
  疔: { char: "疒", name: "sickness" },
  禹: { char: "禸", name: "track" },
  初: { char: "衤", name: "clothing" },
  買: { char: "罒", name: "net" },
  滴: { char: "啇", name: undefined },
};

export function getRadicals(kanji: string): Radical[] {
  const entry = FILE.kanji[kanji];
  if (!entry) return [];
  const out: Radical[] = [];
  for (const r of entry.radicals) {
    const mapped = r in STAND_INS ? STAND_INS[r] : { char: r, name: FILE.radicalNames[r] };
    if (mapped && !out.some((x) => x.char === mapped.char)) out.push(mapped);
  }
  return out;
}

export function getKanjiMeaning(kanji: string): string | undefined {
  return FILE.kanji[kanji]?.meaning;
}

export function getKanjiJlpt(kanji: string): JlptLevel | undefined {
  return FILE.kanji[kanji]?.jlpt;
}

export function getKanjiGrade(kanji: string): SchoolGrade | undefined {
  const g = FILE.kanji[kanji]?.grade;
  return g as SchoolGrade | undefined;
}

export function getAllKnownKanji(): string[] {
  return Object.keys(FILE.kanji);
}

/** Decompose a word into its kanji characters with each one's radicals + meaning + readings. */
export function decomposeWord(word: string): KanjiBreakdown[] {
  const out: KanjiBreakdown[] = [];
  const seen = new Set<string>();
  for (const ch of word) {
    if (!isKanji(ch) || seen.has(ch)) continue;
    seen.add(ch);
    const entry = FILE.kanji[ch];
    if (!entry) continue;
    const radicals = getRadicals(ch);
    if (!radicals.length && !entry.meaning && !entry.on?.length && !entry.kun?.length) continue;
    out.push({
      char: ch,
      radicals,
      meaning: entry.meaning,
      on: entry.on,
      kun: entry.kun,
    });
  }
  return out;
}
