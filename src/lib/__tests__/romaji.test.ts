import { describe, it, expect } from "vitest";
import { finishRomaji, romajiToHiragana } from "../romaji";

function conv(s: string): string {
  const { converted, pending } = romajiToHiragana(s);
  return converted + pending;
}

describe("romajiToHiragana", () => {
  it("basic vowels and kana", () => {
    expect(conv("aiueo")).toBe("あいうえお");
    expect(conv("kakikukeko")).toBe("かきくけこ");
  });

  it("digraphs", () => {
    expect(conv("kyoto")).toBe("きょと");
    expect(conv("sha")).toBe("しゃ");
  });

  it("hepburn variants", () => {
    expect(conv("shi")).toBe("し");
    expect(conv("chi")).toBe("ち");
    expect(conv("tsu")).toBe("つ");
    expect(conv("fu")).toBe("ふ");
    expect(conv("ji")).toBe("じ");
  });

  it("sokuon (small tsu)", () => {
    expect(conv("kitte")).toBe("きって");
    expect(conv("matta")).toBe("まった");
  });

  it("n handling", () => {
    expect(conv("honda")).toBe("ほんだ");
    expect(conv("nihon")).toBe("にほn"); // trailing n stays pending until next char
    expect(finishRomaji(conv("nihonn"))).toBe("にほん");
    expect(finishRomaji("nn")).toBe("ん");
    expect(conv("kanji")).toBe("かんじ");
    expect(conv("nya")).toBe("にゃ");
  });

  it("verb forms", () => {
    expect(conv("tabeta")).toBe("たべた");
    expect(conv("itta")).toBe("いった");
    expect(conv("benkyoushita")).toBe("べんきょうした");
    expect(conv("konakatta")).toBe("こなかった");
  });

  it("leaves pending romaji at the tail", () => {
    expect(romajiToHiragana("tab")).toEqual({ converted: "た", pending: "b" });
    expect(romajiToHiragana("ky")).toEqual({ converted: "", pending: "ky" });
  });

  it("gives the same result typed one key at a time as converted at once", () => {
    for (const word of ["minna", "annai", "konnichiwa", "shinnyuu", "konban", "kin'en", "tabemasen", "honnninn"]) {
      expect(finishRomaji(typeLive(word))).toBe(finishRomaji(conv(word)));
    }
    expect(finishRomaji(typeLive("minna"))).toBe("みんな");
    expect(finishRomaji(typeLive("annai"))).toBe("あんない");
    expect(finishRomaji(typeLive("konnichiwa"))).toBe("こんにちわ");
    expect(finishRomaji(typeLive("kin'en"))).toBe("きんえん");
  });

  it("finishes a trailing n as ん on submit", () => {
    expect(finishRomaji(typeLive("tabemasen"))).toBe("たべません");
    expect(finishRomaji("ほn")).toBe("ほん");
    expect(finishRomaji("たべb")).toBe("たべb");
  });

  it("handles common Hepburn spellings", () => {
    expect(conv("matcha")).toBe("まっちゃ");
    expect(conv("shimbun")).toBe("しんぶん".slice(0, 3) + "n");
    expect(finishRomaji(conv("shimbun"))).toBe("しんぶん");
    expect(conv("shee")).toBe("しぇえ");
    expect(conv("chekku")).toBe("ちぇっく");
    expect(conv("jetto")).toBe("じぇっと");
    expect(conv("vaiorin")).toBe("ゔぁいおりn");
    expect(conv("tii")).toBe("ちい");
    expect(conv("thi")).toBe("てぃ");
  });
});

function typeLive(word: string): string {
  let value = "";
  for (const ch of word) value = conv(value + ch);
  return value;
}
