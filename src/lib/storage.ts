/**
 * Safe localStorage access shared by progress, diary and preferences.
 *
 * - Reads never throw and never trust the stored shape: a value that does not
 *   parse, or does not pass the caller's check, falls back to a default. The
 *   unreadable raw value is copied to `<key>.corrupt` first, so a later write
 *   cannot destroy the only copy.
 * - Writes return false on failure (quota full, storage blocked) and tell any
 *   listener, so the UI can say that progress is not being saved.
 */

type FailureListener = (key: string) => void;
const failureListeners = new Set<FailureListener>();

/** Called when a write fails, e.g. because storage is full. */
export function onStorageFailure(fn: FailureListener): () => void {
  failureListeners.add(fn);
  return () => {
    failureListeners.delete(fn);
  };
}

function reportFailure(key: string) {
  failureListeners.forEach((fn) => fn(key));
}

function backUpCorrupt(key: string, raw: string) {
  try {
    const backupKey = `${key}.corrupt`;
    if (localStorage.getItem(backupKey) == null) localStorage.setItem(backupKey, raw);
  } catch {
    /* nothing more we can do */
  }
}

/**
 * Read and check a JSON value. `coerce` returns the cleaned value, or null when
 * the data is unusable.
 */
export function readJSON<T>(key: string, coerce: (value: unknown) => T | null, fallback: T): T {
  let raw: string | null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    return fallback;
  }
  if (raw == null) return fallback;
  try {
    const value = coerce(JSON.parse(raw));
    if (value !== null) return value;
  } catch {
    /* fall through */
  }
  backUpCorrupt(key, raw);
  return fallback;
}

export function writeJSON(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    reportFailure(key);
    return false;
  }
}

export function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function isFiniteNumber(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v);
}

/** An array of strings; other entries are dropped. */
export function coerceStringArray(v: unknown): string[] | null {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : null;
}

/** A string → number map; non-numeric values are dropped. */
export function coerceNumberRecord(v: unknown): Record<string, number> | null {
  if (!isRecord(v)) return null;
  const out: Record<string, number> = {};
  for (const [k, n] of Object.entries(v)) if (isFiniteNumber(n)) out[k] = n;
  return out;
}
