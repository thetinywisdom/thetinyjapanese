import { describe, expect, it } from "vitest";
import { checkAnswer, type QuestionType } from "@/lib/conjugation";
import { WORDS, type WordEntry } from "@/data/words";
import { conjRows, extendedForms, godanNegativeSwaps, godanLookalikes } from "@/content/learner-copy";

/**
 * Every Japanese example on /learn must be an answer practice accepts, so a
 * learner who follows the lesson is never marked wrong.
 */
function word(dict: string): WordEntry {
  const w = WORDS.find((x) => x.dictionary === dict || (x as { kanjiForm?: string }).kanjiForm === dict);
  if (!w) throw new Error(`no word ${dict}`);
  return w;
}

function accepted(dict: string, q: QuestionType, answer: string) {
  const res = checkAnswer(answer, word(dict), q);
  return { ok: res.correct, expected: res.expected };
}

const BASIC: Record<string, QuestionType> = {
  "Non-past affirmative": "non-past-affirmative",
  "Non-past negative": "non-past-negative",
  "Past affirmative": "past-affirmative",
  "Past negative": "past-negative",
};

const EXTENDED: Record<string, QuestionType> = {
  "Te-form": "te-form",
  Potential: "potential",
  Volitional: "volitional",
  Imperative: "imperative",
  "Conditional たら": "conditional-tara",
  "Provisional ば": "provisional-eba",
  Passive: "passive",
  Causative: "causative",
  "Causative-passive": "causative-passive",
};

/** "来られる(こられる)" → ["来られる", "こられる"]; "しろ (written: せよ)" → ["しろ", "せよ"]. */
function forms(cell: string): string[] {
  const out: string[] = [];
  const reading = cell.match(/[(（]([ぁ-ゖー]+)[)）]/);
  const base = cell.replace(/\s*[(（].*?[)）]/g, "").trim();
  if (base) out.push(base);
  if (reading) out.push(reading[1]);
  const written = cell.match(/written[^:]*:\s*([ぁ-ゖ一-龯]+)/);
  if (written) out.push(written[1]);
  return out;
}

describe("conjugation lesson examples are accepted by practice", () => {
  it.each(conjRows.flatMap((r) => [
    ["飲む", BASIC[r.form], r.g1],
    ["食べる", BASIC[r.form], r.g2],
    ["する", BASIC[r.form], r.g3],
  ] as const))("%s · %s → %s", (dict, q, answer) => {
    expect(accepted(dict, q, answer)).toMatchObject({ ok: true });
  });

  it.each(godanNegativeSwaps.map((r) => r.example.split(" → ")))("%s → %s", (dict, answer) => {
    expect(accepted(dict, "non-past-negative", answer)).toMatchObject({ ok: true });
  });

  for (const r of extendedForms) {
    const q = EXTENDED[r.form];
    it(`${r.form}: Group 1 and 2 examples`, () => {
      for (const ex of [r.g1Ex, r.g2Ex]) {
        const [from, to] = ex.split(" → ");
        // たら examples start from the past form (飲んだ → 飲んだら).
        const dict = q === "conditional-tara" ? (from.startsWith("飲") ? "飲む" : "食べる") : from;
        expect(accepted(dict, q, to), ex).toMatchObject({ ok: true });
      }
    });
    it(`${r.form}: する and 来る examples`, () => {
      const [suru, kuru] = r.g3Ex.split(" · ");
      for (const f of forms(suru)) expect(accepted("する", q, f), suru).toMatchObject({ ok: true });
      for (const f of forms(kuru)) expect(accepted("来る", q, f), kuru).toMatchObject({ ok: true });
    });
  }
});

describe("exceptions the lessons call out match practice", () => {
  it.each([
    ["ある", "non-past-negative", "ない"],
    ["ある", "past-negative", "なかった"],
    ["行く", "te-form", "行って"],
    ["愛する", "potential", "愛せる"],
    ["罰する", "potential", "罰せられる"],
    ["愛する", "imperative", "愛せよ"],
    ["くれる", "imperative", "くれ"],
    ["飲む", "causative-passive", "飲まされる"],
    ["話す", "causative-passive", "話させられる"],
    ["食べる", "potential", "食べれる"],
  ] as const)("%s · %s → %s", (dict, q, answer) => {
    expect(accepted(dict, q, answer)).toMatchObject({ ok: true });
  });

  it("does not accept the forms the lessons warn against", () => {
    expect(accepted("ある", "non-past-negative", "あらない").ok).toBe(false);
    expect(accepted("話す", "causative-passive", "話さされる").ok).toBe(false);
  });

  it("lists only real Godan look-alikes", () => {
    for (const g of godanLookalikes) expect(word(g.word).verbClass, g.word).toBe("godan-r");
  });
});
