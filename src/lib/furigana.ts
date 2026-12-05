/**
 * Pair a kanji-containing string with its kana reading, producing segments
 * suitable for HTML <ruby> rendering.
 *
 * Designed for single-word verb forms where there is at most one contiguous
 * kanji block (optionally surrounded by kana). Examples:
 *   pair("食べる", "たべる")     → [{base:"食",ruby:"た"},{base:"べる"}]
 *   pair("勉強する", "べんきょうする") → [{base:"勉強",ruby:"べんきょう"},{base:"する"}]
 *   pair("来た", "きた")         → [{base:"来",ruby:"き"},{base:"た"}]
 *   pair("会った", "あった")     → [{base:"会",ruby:"あ"},{base:"った"}]
 */

export interface Segment {
  base: string;     // text to display
  ruby?: string;    // furigana above (omitted for plain kana)
}

/** Kanji, plus marks that behave as kanji in a word: 々 (repeat), 〆, ヶ/ヵ (as in 一ヶ月). */
function isKanji(ch: string): boolean {
  const c = ch.charCodeAt(0);
  return (
    (c >= 0x4e00 && c <= 0x9fff) || // CJK unified
    (c >= 0x3400 && c <= 0x4dbf) || // extension A
    (c >= 0xf900 && c <= 0xfaff) || // compatibility
    c === 0x3005 || c === 0x3006 || c === 0x30f6 || c === 0x30f5
  );
}

function toHiragana(s: string): string {
  return s.replace(/[\u30a1-\u30f4]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

type Run = { type: "kanji" | "kana"; text: string };

function splitRuns(word: string): Run[] {
  const runs: Run[] = [];
  let i = 0;
  while (i < word.length) {
    const kanjiChar = isKanji(word[i]);
    let j = i + 1;
    while (j < word.length && isKanji(word[j]) === kanjiChar) j++;
    runs.push({ type: kanjiChar ? "kanji" : "kana", text: word.slice(i, j) });
    i = j;
  }
  return runs;
}

/**
 * Kana runs in the written form must appear verbatim in the reading; each kanji
 * run takes at least one kana. Search the splits with backtracking, so kana that
 * also occurs inside a kanji's reading (可愛い → かわい + い) does not end it early.
 * Earlier kanji runs take the shortest reading that still lets the rest align.
 */
export function pairFurigana(kanji: string, kana: string): Segment[] {
  const runs = splitRuns(kanji);
  const reading = toHiragana(kana);

  const solve = (r: number, k: number): Segment[] | null => {
    if (r === runs.length) return k === kana.length ? [] : null;
    const run = runs[r];
    if (run.type === "kana") {
      const len = run.text.length;
      if (reading.slice(k, k + len) !== toHiragana(run.text)) return null;
      const rest = solve(r + 1, k + len);
      return rest && [{ base: run.text }, ...rest];
    }
    const last = r === runs.length - 1;
    for (let end = last ? kana.length : k + 1; end <= kana.length; end++) {
      if (end <= k) continue;
      const rest = solve(r + 1, end);
      if (rest) return [{ base: run.text, ruby: kana.slice(k, end) }, ...rest];
    }
    return null;
  };

  if (!runs.some((r) => r.type === "kanji")) return [{ base: kanji }];
  return solve(0, 0) ?? [{ base: kanji, ruby: kana }];
}
