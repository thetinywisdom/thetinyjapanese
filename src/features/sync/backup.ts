import { mergeDiary, mergeState } from "./merge";
import { readLocalSnapshot, writeLocalSnapshot } from "./snapshot";
import { coerceSnapshot } from "./validate";
import type { FullSnapshot } from "./types";

const FORMAT = "tiny-japanese-backup";

/** Everything this browser holds, as a JSON file the learner can keep. */
export function createBackup(now = new Date()): { text: string; filename: string } {
  const body = { format: FORMAT, version: 1, exportedAt: now.toISOString(), ...readLocalSnapshot() };
  const pad = (n: number) => String(n).padStart(2, "0");
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  return {
    text: JSON.stringify(body),
    filename: `tiny-japanese-backup-${stamp}.json`,
  };
}

export type RestoreResult =
  | { ok: true; items: number; diaryEntries: number }
  | { ok: false; reason: "not-a-backup" | "storage" };

/** Parse a backup file. Returns null when the text is not a backup. */
export function parseBackup(text: string): FullSnapshot | null {
  try {
    const value: unknown = JSON.parse(text);
    if (typeof value !== "object" || value === null || (value as { format?: unknown }).format !== FORMAT) {
      return null;
    }
    return coerceSnapshot(value);
  } catch {
    return null;
  }
}

/**
 * Add a backup to this browser's data. Nothing here is deleted: items and diary
 * entries from both sides are kept, the fuller record winning per item.
 */
export function restoreBackup(text: string): RestoreResult {
  const backup = parseBackup(text);
  if (!backup) return { ok: false, reason: "not-a-backup" };
  const local = readLocalSnapshot();
  const merged: FullSnapshot = {
    state: mergeState(local.state, backup.state),
    diary: mergeDiary(local.diary, backup.diary),
  };
  if (!writeLocalSnapshot(merged)) return { ok: false, reason: "storage" };
  const p = backup.state.progress;
  const items =
    Object.keys(p.verb).length +
    Object.keys(p.kanji).length +
    Object.keys(p["kanji-remember"]).length +
    Object.keys(p["kanji-write"]).length;
  return { ok: true, items, diaryEntries: backup.diary.length };
}
