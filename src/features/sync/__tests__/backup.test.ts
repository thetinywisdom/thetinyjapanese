import { beforeEach, describe, expect, it } from "vitest";
import { createBackup, parseBackup, restoreBackup } from "../backup";
import { recordAnswer, getItemStats } from "@/lib/progress";
import { createEntry, loadEntries, saveEntry } from "@/features/diary/storage";

beforeEach(() => localStorage.clear());

async function backupText(): Promise<string> {
  return createBackup(new Date(2026, 11, 5)).text;
}

describe("backup and restore", () => {
  it("round-trips progress and diary into a fresh browser", async () => {
    recordAnswer("verb", "v1::te-form", "食べる · te-form", true);
    saveEntry({ ...createEntry(), id: "d1", text: "今日は晴れ" });
    const text = await backupText();
    expect(createBackup(new Date(2026, 11, 5)).filename).toBe("tiny-japanese-backup-2026-12-05.json");

    localStorage.clear();
    const res = restoreBackup(text);
    expect(res).toEqual({ ok: true, items: 1, diaryEntries: 1 });
    expect(getItemStats("verb")[0]).toMatchObject({ id: "v1::te-form", seen: 1, correct: 1 });
    expect(loadEntries()[0]).toMatchObject({ id: "d1", text: "今日は晴れ" });
  });

  it("keeps this browser's data when restoring", async () => {
    saveEntry({ ...createEntry(), id: "old" });
    const text = await backupText();
    localStorage.clear();
    saveEntry({ ...createEntry(), id: "local" });
    restoreBackup(text);
    expect(loadEntries().map((e) => e.id).sort()).toEqual(["local", "old"]);
  });

  it("rejects files that are not backups", () => {
    expect(restoreBackup("hello")).toEqual({ ok: false, reason: "not-a-backup" });
    expect(restoreBackup(JSON.stringify({ state: {} }))).toEqual({ ok: false, reason: "not-a-backup" });
    expect(parseBackup(JSON.stringify({ format: "tiny-japanese-backup", state: { sessions: "x" }, diary: [1] })))
      .toMatchObject({ state: { sessions: [] }, diary: [] });
  });
});
