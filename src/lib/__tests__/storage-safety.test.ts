import { beforeEach, describe, expect, it } from "vitest";
import { getItemStats, getSessions, getStreak, recordAnswer } from "@/lib/progress";
import { createEntry, deleteEntry, loadEntries, saveEntry } from "@/features/diary/storage";

const DIARY_KEY = "lovable.diary.entries";
const VERBS_KEY = "tk.progress.v1.verbs";

beforeEach(() => localStorage.clear());

describe("diary storage", () => {
  it("keeps every entry when one stored entry is malformed", () => {
    const good = { ...createEntry(), id: "good", dateISO: "2026-01-02" };
    localStorage.setItem(DIARY_KEY, JSON.stringify([good, { id: "nodate", text: "hi", updatedAt: 1 }, 42, null]));
    expect(loadEntries().map((e) => e.id).sort()).toEqual(["good", "nodate"]);

    expect(saveEntry({ ...createEntry(), id: "new" })).toBe(true);
    expect(loadEntries().map((e) => e.id).sort()).toEqual(["good", "new", "nodate"]);
  });

  it("backs up an unreadable diary before writing a new one", () => {
    localStorage.setItem(DIARY_KEY, "{not json");
    expect(loadEntries()).toEqual([]);
    expect(saveEntry({ ...createEntry(), id: "new" })).toBe(true);
    expect(localStorage.getItem(`${DIARY_KEY}.corrupt`)).toBe("{not json");
    expect(loadEntries().map((e) => e.id)).toEqual(["new"]);
  });

  it("deletes only the chosen entry", () => {
    saveEntry({ ...createEntry(), id: "a" });
    saveEntry({ ...createEntry(), id: "b" });
    expect(deleteEntry("a")).toBe(true);
    expect(loadEntries().map((e) => e.id)).toEqual(["b"]);
  });
});

describe("progress storage", () => {
  it("survives null and malformed stored values", () => {
    localStorage.setItem(VERBS_KEY, "null");
    localStorage.setItem("tk.progress.v1.sessions", "{}");
    localStorage.setItem("tk.progress.v1.streak", "[]");
    expect(() => recordAnswer("verb", "x::te-form", "x", true)).not.toThrow();
    expect(getItemStats("verb").map((s) => s.id)).toEqual(["x::te-form"]);
    expect(getSessions()).toEqual([]);
    expect(getStreak().current).toBe(1);
  });

  it("drops malformed items but keeps good ones, and backs up unreadable JSON", () => {
    localStorage.setItem(
      VERBS_KEY,
      JSON.stringify({ ok: { id: "ok", label: "ok", seen: 2, correct: 1, lastSeen: 5 }, bad: { seen: "x" } }),
    );
    recordAnswer("kanji", "水", "水", true);
    expect(getItemStats("verb").map((s) => s.id)).toEqual(["ok"]);

    localStorage.setItem(VERBS_KEY, "{oops");
    recordAnswer("verb", "y::te-form", "y", false);
    expect(localStorage.getItem(`${VERBS_KEY}.corrupt`)).toBe("{oops");
  });
});
