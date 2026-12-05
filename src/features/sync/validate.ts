import { coerceSessions, coerceStatMap, coerceStreak } from "@/lib/progress";
import { coerceEntry, type DiaryEntry } from "@/features/diary/storage";
import { coerceNumberRecord, coerceStringArray, isFiniteNumber, isRecord } from "@/lib/storage";
import type { FullSnapshot, StateSnapshot } from "./types";
import { PREF_KEYS } from "./snapshot";

/**
 * Check and clean a snapshot from outside this browser (a backup file, an old
 * domain). Bad parts are dropped or defaulted; returns null when the value is
 * not a snapshot at all.
 */
export function coerceSnapshot(v: unknown): FullSnapshot | null {
  if (!isRecord(v) || !isRecord(v.state)) return null;
  const st = v.state;
  const progress = isRecord(st.progress) ? st.progress : {};
  const prefs: Record<string, string> = {};
  if (isRecord(st.prefs)) {
    for (const key of PREF_KEYS) {
      const value = st.prefs[key];
      if (typeof value === "string") prefs[key] = value;
    }
  }
  const state: StateSnapshot = {
    version: 1,
    updatedAt: isFiniteNumber(st.updatedAt) ? st.updatedAt : 0,
    progress: {
      verb: coerceStatMap(progress.verb) ?? {},
      kanji: coerceStatMap(progress.kanji) ?? {},
      "kanji-remember": coerceStatMap(progress["kanji-remember"]) ?? {},
      "kanji-write": coerceStatMap(progress["kanji-write"]) ?? {},
    },
    sessions: coerceSessions(st.sessions) ?? [],
    streak: coerceStreak(st.streak) ?? { current: 0, best: 0, lastDay: "" },
    clearedKanji: coerceStringArray(st.clearedKanji) ?? [],
    kanjiStreaks: coerceNumberRecord(st.kanjiStreaks) ?? {},
    prefs,
  };
  const diary = Array.isArray(v.diary)
    ? v.diary.map(coerceEntry).filter((e): e is DiaryEntry => e !== null)
    : [];
  return { state, diary };
}
