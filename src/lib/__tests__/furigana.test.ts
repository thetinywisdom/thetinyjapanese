import { describe, it, expect } from "vitest";
import { pairFurigana } from "../furigana";

describe("pairFurigana", () => {
  it("pairs ichidan verb with okurigana", () => {
    expect(pairFurigana("食べる", "たべる")).toEqual([
      { base: "食", ruby: "た" },
      { base: "べる" },
    ]);
  });

  it("pairs suru-compound", () => {
    expect(pairFurigana("勉強する", "べんきょうする")).toEqual([
      { base: "勉強", ruby: "べんきょう" },
      { base: "する" },
    ]);
  });

  it("pairs 来た", () => {
    expect(pairFurigana("来た", "きた")).toEqual([
      { base: "来", ruby: "き" },
      { base: "た" },
    ]);
  });

  it("pairs godan past", () => {
    expect(pairFurigana("会った", "あった")).toEqual([
      { base: "会", ruby: "あ" },
      { base: "った" },
    ]);
  });

  it("pairs trailing-only kanji", () => {
    expect(pairFurigana("行く", "いく")).toEqual([
      { base: "行", ruby: "い" },
      { base: "く" },
    ]);
  });
});

describe("pairFurigana alignment", () => {
  const join = (k: string, r: string) =>
    pairFurigana(k, r).map((s) => (s.ruby ? `${s.base}[${s.ruby}]` : s.base)).join("");

  it("does not end a kanji reading at kana that belongs to it", () => {
    expect(join("可愛い", "かわいい")).toBe("可愛[かわい]い");
    expect(join("黄色い", "きいろい")).toBe("黄色[きいろ]い");
    expect(join("茶色い", "ちゃいろい")).toBe("茶色[ちゃいろ]い");
    expect(join("五つ", "いつつ")).toBe("五[いつ]つ");
    expect(join("心得ろ", "こころえろ")).toBe("心得[こころえ]ろ");
  });

  it("treats 々 as part of the kanji block", () => {
    expect(join("時々", "ときどき")).toBe("時々[ときどき]");
    expect(join("騒々しい", "そうぞうしい")).toBe("騒々[そうぞう]しい");
    expect(join("先々月", "せんせんげつ")).toBe("先々月[せんせんげつ]");
  });

  it("aligns several kanji blocks", () => {
    expect(join("引き出し", "ひきだし")).toBe("引[ひ]き出[だ]し");
    expect(join("取り扱い", "とりあつかい")).toBe("取[と]り扱[あつか]い");
  });

  it("falls back to one ruby over the whole word when kana do not line up", () => {
    expect(join("食べる", "のむ")).toBe("食べる[のむ]");
  });

  it("rebuilds every reading in the word list", async () => {
    const { entries } = (await import("@/data/words.json")).default as {
      entries: { dictionary: string; reading: string }[];
    };
    const bad = entries.filter((w) => {
      const segs = pairFurigana(w.dictionary, w.reading);
      const rebuilt = segs.map((s) => s.ruby ?? s.base).join("");
      return rebuilt !== w.reading || segs.some((s) => s.ruby === "");
    });
    expect(bad.map((w) => `${w.dictionary}/${w.reading}`)).toEqual([]);
  });
});
