import { describe, expect, it } from "vitest";
import { STAND_INS, decomposeWord, getAllKnownKanji, getRadicals } from "@/data/kanji-radicals";

describe("radical breakdown", () => {
  it("shows the real component, not the KRADFILE stand-in", () => {
    expect(getRadicals("海")).toContainEqual({ char: "氵", name: "water" });
    expect(getRadicals("何")).toContainEqual({ char: "亻", name: "person" });
    expect(getRadicals("持")).toContainEqual({ char: "扌", name: "hand" });
    expect(getRadicals("花")).toContainEqual({ char: "艹", name: "grass" });
  });

  it("the answer screen's breakdown uses the same mapping", () => {
    const [swim] = decomposeWord("泳ぐ");
    expect(swim.radicals).toContainEqual({ char: "氵", name: "water" });
    expect(swim.radicals.map((r) => r.char)).not.toContain("汁");
  });

  it("never lists a stand-in kanji as a component", () => {
    const standIns = new Set(Object.keys(STAND_INS));
    for (const k of getAllKnownKanji()) {
      for (const r of getRadicals(k)) {
        // A mapped glyph can equal a stand-in only if it maps to itself.
        if (standIns.has(r.char)) expect(STAND_INS[r.char]?.char, k).toBe(r.char);
      }
    }
  });

  it("lists each component once", () => {
    for (const k of getAllKnownKanji()) {
      const chars = getRadicals(k).map((r) => r.char);
      expect(new Set(chars).size, k).toBe(chars.length);
    }
  });
});
