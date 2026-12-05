import { isFiniteNumber, isRecord, writeJSON } from "@/lib/storage";

export type WritingDirection = "horizontal" | "vertical";

/** An image or text object placed on top of the drawing. */
export interface DiaryItem {
  id: string;
  kind: "image" | "text";
  /** Position/size as a percentage of the canvas box. */
  x: number;
  y: number;
  /** Width in % of canvas width. */
  w: number;
  /** Height in % of canvas height (images only). */
  h: number;
  /** Data URL (images only). */
  src?: string;
  /** Text content (text only). */
  text?: string;
  /** Font size in % of canvas width (text only). */
  fontSize?: number;
  color?: string;
}

/** One freehand pen/eraser stroke in canvas units (1200x900). */
export interface DiaryStroke {
  color: string;
  size: number;
  erase: boolean;
  points: { x: number; y: number }[];
}

export interface DiaryEntry {
  id: string;
  /** ISO date (yyyy-mm-dd) shown in the Japanese header line. */
  dateISO: string;
  /** PNG data URL of the drawing (empty string when nothing drawn yet). */
  drawing: string;
  text: string;
  direction: WritingDirection;
  items?: DiaryItem[];
  /** Editable pen strokes (newer entries). */
  strokes?: DiaryStroke[];
  /** Flattened drawing captured before strokes became editable. */
  drawingBase?: string;
  updatedAt: number;
}


const KEY = "lovable.diary.entries";

type DiaryListener = () => void;
const diaryListeners = new Set<DiaryListener>();

/** Subscribe to any local diary change (save / delete / bulk replace). */
export function subscribeDiary(fn: DiaryListener): () => void {
  diaryListeners.add(fn);
  return () => {
    diaryListeners.delete(fn);
  };
}

function notifyDiary() {
  diaryListeners.forEach((fn) => fn());
}

const byDateDesc = (a: DiaryEntry, b: DiaryEntry) =>
  b.dateISO.localeCompare(a.dateISO) || b.updatedAt - a.updatedAt;

/** Clean one stored entry. Returns null for something that is not an entry at all. */
export function coerceEntry(v: unknown): DiaryEntry | null {
  if (!isRecord(v) || typeof v.id !== "string" || !v.id) return null;
  const updatedAt = isFiniteNumber(v.updatedAt) ? v.updatedAt : 0;
  const dateISO =
    typeof v.dateISO === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.dateISO)
      ? v.dateISO
      : toISODate(new Date(updatedAt || Date.now()));
  return {
    ...(v as Partial<DiaryEntry>),
    id: v.id,
    dateISO,
    drawing: typeof v.drawing === "string" ? v.drawing : "",
    text: typeof v.text === "string" ? v.text : "",
    direction: v.direction === "horizontal" ? "horizontal" : "vertical",
    items: Array.isArray(v.items) ? (v.items as DiaryItem[]) : undefined,
    strokes: Array.isArray(v.strokes) ? (v.strokes as DiaryStroke[]) : undefined,
    updatedAt,
  };
}

/**
 * Entries as stored, or null when the stored value cannot be read. Writers use
 * this so an unreadable diary is never replaced by a one-entry list.
 */
function readEntries(): DiaryEntry[] | null {
  if (typeof window === "undefined") return [];
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map(coerceEntry).filter((e): e is DiaryEntry => e !== null).sort(byDateDesc);
    }
  } catch {
    /* fall through */
  }
  return null;
}

export function loadEntries(): DiaryEntry[] {
  return readEntries() ?? [];
}

function persist(entries: DiaryEntry[]): boolean {
  const ok = writeJSON(KEY, entries);
  if (ok) notifyDiary();
  return ok;
}

/** Overwrite the whole local diary. */
export function replaceAllEntries(entries: DiaryEntry[]): boolean {
  return persist([...entries].sort(byDateDesc));
}

export function getEntry(id: string): DiaryEntry | undefined {
  return loadEntries().find((e) => e.id === id);
}

/**
 * Entries to write on top of. When the stored diary cannot be read, its raw
 * text is first copied to `<key>.corrupt`; only once that copy exists does
 * writing start again from an empty list. Returns null when even that failed.
 */
function entriesForWrite(): DiaryEntry[] | null {
  const current = readEntries();
  if (current !== null) return current;
  try {
    const raw = window.localStorage.getItem(KEY);
    const backupKey = `${KEY}.corrupt`;
    if (raw && window.localStorage.getItem(backupKey) == null) {
      window.localStorage.setItem(backupKey, raw);
    }
    return window.localStorage.getItem(backupKey) != null ? [] : null;
  } catch {
    return null;
  }
}

/** Save one entry. Returns false (and changes nothing) if storage is unreadable or full. */
export function saveEntry(entry: DiaryEntry): boolean {
  const current = entriesForWrite();
  if (current === null) return false;
  return persist([entry, ...current.filter((e) => e.id !== entry.id)]);
}

export function deleteEntry(id: string): boolean {
  const current = entriesForWrite();
  if (current === null) return false;
  return persist(current.filter((e) => e.id !== id));
}

// Another tab saved or deleted an entry.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === null || e.key === KEY) notifyDiary();
  });
}

export function createEntry(): DiaryEntry {
  const now = new Date();
  return {
    id: `${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    dateISO: toISODate(now),
    drawing: "",
    text: "",
    direction: "vertical",
    updatedAt: now.getTime(),
  };
}

export function toISODate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

/** 2026年9月4日(金) */
export function formatJapaneseDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const wd = WEEKDAYS[new Date(y, m - 1, d).getDay()];
  return `${y}年 ${m}月 ${d}日（${wd}）`;
}
