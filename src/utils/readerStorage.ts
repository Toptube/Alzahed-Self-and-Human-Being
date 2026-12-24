import { ReadingNote, TextHighlight } from '../types/encyclopedia';

/**
 * Unified browser-local persistence (`localStorage`) for ALL reading experiences:
 * - ZahedBookReader (volume e-book reader)
 * - InternalBookReader (Scholar Library reader)
 * - ArticleReader (single article view)
 *
 * Honest disclosure:
 * - Strictly private, client-side `localStorage` only. NO backend, cloud sync, or multi-user auth exists.
 * - Designed with immutable IDs (`articleId` / `workId`), independent note/highlight IDs, internal
 *   location metadata, and schema-safe parsing so future cloud sync can be layered on top non-destructively.
 */

export const READER_STORAGE_SCHEMA_VERSION = 2;

const KEYS = {
  bookmarks: 'zahed_bookmarks',
  notes: 'zahed_notes',
  highlights: 'zahed_highlights',
  zahedBookPos: 'zahed_zahedbook_pos',
  libraryBookPos: 'zahed_book_positions',
  lastRead: 'zahed_last_book_read',
  legacyLastArticle: 'zahed_last_read',
  fontSize: 'zahed_reader_font_size',
} as const;

export type ReaderFontSize = 'sm' | 'base' | 'lg' | 'xl';

export interface ZahedBookPosition {
  volumeId: string;
  pageNumber: number; // 0 = cover, 1..N = sequential display page
  articleId?: string;
  updatedAt: string;
}

export interface LibraryBookPosition {
  workId: string;
  chapterIdx: number;
  pageIdx: number;
  digitalLocation?: number;
  updatedAt: string;
}

export interface LastReadRecord {
  type: 'zahed_book' | 'library_work' | 'article';
  volumeId?: string;
  articleId?: string;
  workId?: string;
  pageNumber?: number;
  chapterIdx?: number;
  pageIdx?: number;
  digitalLocation?: number;
  updatedAt: string;
}

/** Storage adapter interface (defaults to window.localStorage; injectable in tests). */
export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

let customStorage: StorageLike | null = null;

export function setReaderStorageAdapter(adapter: StorageLike | null): void {
  customStorage = adapter;
}

function getStorage(): StorageLike | null {
  if (customStorage) return customStorage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

/** Lightweight cross-component notification event (no backend; same browser tab). */
export const READER_STORAGE_EVENT = 'zahed-reader-storage-updated';

function emitChange(): void {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new Event(READER_STORAGE_EVENT));
  }
}

function readJson<T>(key: string, fallback: T): T {
  const store = getStorage();
  if (!store) return fallback;
  try {
    const raw = store.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  const store = getStorage();
  if (!store) return;
  try {
    store.setItem(key, JSON.stringify(value));
    emitChange();
  } catch {
    // Ignore storage quota or private-browsing write errors gracefully
  }
}

/** Shared Arabic/English normalization for in-book and global search. */
export function normalizeArabicText(str: string): string {
  return str
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

// --- Safe Legacy Validators / Normalizers ---

function isValidNote(raw: unknown): raw is ReadingNote {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    (obj.targetType === 'article' || obj.targetType === 'work') &&
    typeof obj.targetId === 'string' &&
    typeof obj.body === 'string'
  );
}

function normalizeNote(raw: ReadingNote): ReadingNote {
  const now = new Date().toISOString();
  return {
    id: raw.id,
    targetType: raw.targetType,
    targetId: raw.targetId,
    volumeId: typeof raw.volumeId === 'string' ? raw.volumeId : undefined,
    locationLabel: typeof raw.locationLabel === 'string' ? raw.locationLabel : undefined,
    title: typeof raw.title === 'string' ? raw.title : '',
    body: raw.body,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : now,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : now,
  };
}

function isValidHighlight(raw: unknown): raw is TextHighlight {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;
  return (
    typeof obj.id === 'string' &&
    (obj.targetType === 'article' || obj.targetType === 'work') &&
    typeof obj.targetId === 'string' &&
    typeof obj.excerpt === 'string'
  );
}

function normalizeHighlight(raw: TextHighlight): TextHighlight {
  const color =
    raw.color === 'emerald' || raw.color === 'sky' ? raw.color : 'amber';
  return {
    id: raw.id,
    targetType: raw.targetType,
    targetId: raw.targetId,
    volumeId: typeof raw.volumeId === 'string' ? raw.volumeId : undefined,
    locationLabel: typeof raw.locationLabel === 'string' ? raw.locationLabel : undefined,
    excerpt: raw.excerpt,
    color,
    note: typeof raw.note === 'string' ? raw.note : undefined,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
  };
}

// --- Bookmarks (articleId OR `work:WRK-xxx`) ---

export function formatWorkBookmarkId(workId: string): string {
  return workId.startsWith('work:') ? workId : `work:${workId}`;
}

export function isWorkBookmarkId(bookmarkId: string): boolean {
  return bookmarkId.startsWith('work:');
}

export function extractWorkIdFromBookmark(bookmarkId: string): string {
  return bookmarkId.startsWith('work:') ? bookmarkId.slice(5) : bookmarkId;
}

export function getBookmarks(): string[] {
  const raw = readJson<unknown>(KEYS.bookmarks, []);
  if (!Array.isArray(raw)) return [];
  return Array.from(new Set(raw.filter((x): x is string => typeof x === 'string' && x.length > 0)));
}

export function toggleBookmark(id: string): string[] {
  const current = getBookmarks();
  const next = current.includes(id)
    ? current.filter((x) => x !== id)
    : [id, ...current];
  writeJson(KEYS.bookmarks, next);
  return next;
}

// --- Personal Notes (shared across ALL readers) ---

export function getNotes(): ReadingNote[] {
  const raw = readJson<unknown>(KEYS.notes, []);
  if (!Array.isArray(raw)) return [];
  return raw.filter(isValidNote).map(normalizeNote);
}

export function getNotesForTarget(targetType: 'article' | 'work', targetId: string): ReadingNote[] {
  return getNotes().filter((n) => n.targetType === targetType && n.targetId === targetId);
}

export function saveNote(input: {
  id?: string;
  targetType: 'article' | 'work';
  targetId: string;
  volumeId?: string;
  locationLabel?: string;
  title: string;
  body: string;
}): ReadingNote[] {
  const notes = getNotes();
  const now = new Date().toISOString();
  let next: ReadingNote[];
  const trimmedBody = input.body.trim();
  if (!trimmedBody) return notes;

  if (input.id && notes.some((n) => n.id === input.id)) {
    next = notes.map((n) =>
      n.id === input.id
        ? {
            ...n,
            title: input.title.trim() || n.title,
            body: trimmedBody,
            locationLabel: input.locationLabel || n.locationLabel,
            updatedAt: now,
          }
        : n
    );
  } else {
    const created: ReadingNote = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      targetType: input.targetType,
      targetId: input.targetId,
      volumeId: input.volumeId,
      locationLabel: input.locationLabel,
      title: input.title.trim(),
      body: trimmedBody,
      createdAt: now,
      updatedAt: now,
    };
    next = [created, ...notes];
  }
  writeJson(KEYS.notes, next);
  return next;
}

export function deleteNote(noteId: string): ReadingNote[] {
  const next = getNotes().filter((n) => n.id !== noteId);
  writeJson(KEYS.notes, next);
  return next;
}

// --- Highlights (shared across ALL readers) ---

export function getHighlights(): TextHighlight[] {
  const raw = readJson<unknown>(KEYS.highlights, []);
  if (!Array.isArray(raw)) return [];
  return raw.filter(isValidHighlight).map(normalizeHighlight);
}

export function getHighlightsForTarget(targetType: 'article' | 'work', targetId: string): TextHighlight[] {
  return getHighlights().filter((h) => h.targetType === targetType && h.targetId === targetId);
}

export function addHighlight(input: {
  targetType: 'article' | 'work';
  targetId: string;
  volumeId?: string;
  locationLabel?: string;
  excerpt: string;
  color: 'amber' | 'emerald' | 'sky';
  note?: string;
}): TextHighlight[] {
  const excerpt = input.excerpt.trim();
  if (!excerpt) return getHighlights();
  const list = getHighlights();
  const created: TextHighlight = {
    id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    targetType: input.targetType,
    targetId: input.targetId,
    volumeId: input.volumeId,
    locationLabel: input.locationLabel,
    excerpt,
    color: input.color,
    note: input.note?.trim() || undefined,
    createdAt: new Date().toISOString(),
  };
  const next = [created, ...list];
  writeJson(KEYS.highlights, next);
  return next;
}

export function deleteHighlight(highlightId: string): TextHighlight[] {
  const next = getHighlights().filter((h) => h.id !== highlightId);
  writeJson(KEYS.highlights, next);
  return next;
}

// --- Reading Positions (safe parsing + legacy compatibility) ---

export function getZahedBookPosition(volumeId: string): ZahedBookPosition | null {
  const map = readJson<Record<string, unknown>>(KEYS.zahedBookPos, {});
  if (!map || typeof map !== 'object') return null;
  const entry = map[volumeId];
  if (!entry || typeof entry !== 'object') return null;
  const obj = entry as Record<string, unknown>;
  if (typeof obj.pageNumber !== 'number' || Number.isNaN(obj.pageNumber)) return null;
  return {
    volumeId,
    pageNumber: Math.max(0, Math.floor(obj.pageNumber)),
    articleId: typeof obj.articleId === 'string' ? obj.articleId : undefined,
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : new Date().toISOString(),
  };
}

export function saveZahedBookPosition(pos: Omit<ZahedBookPosition, 'updatedAt'>): void {
  const raw = readJson<Record<string, unknown>>(KEYS.zahedBookPos, {});
  const map = raw && typeof raw === 'object' ? { ...raw } : {};
  const updatedAt = new Date().toISOString();
  const record: ZahedBookPosition = {
    volumeId: pos.volumeId,
    pageNumber: Math.max(0, Math.floor(pos.pageNumber)),
    articleId: pos.articleId,
    updatedAt,
  };
  map[pos.volumeId] = record;
  writeJson(KEYS.zahedBookPos, map);

  // Also update unified last-read pointer when on an actual content page
  if (record.pageNumber > 0 || record.articleId) {
    const lastRead: LastReadRecord = {
      type: 'zahed_book',
      volumeId: record.volumeId,
      articleId: record.articleId,
      pageNumber: record.pageNumber,
      updatedAt,
    };
    writeJson(KEYS.lastRead, lastRead);
  }
}

/**
 * Safely reads Scholar Library book position.
 * Handles BOTH legacy Phase 6 object format `{ chapterIdx, pageIdx, updatedAt }`
 * AND any numeric fallback written by earlier helpers without ever crashing.
 */
export function getLibraryBookPositionRecord(workId: string): LibraryBookPosition | null {
  const map = readJson<Record<string, unknown>>(KEYS.libraryBookPos, {});
  if (!map || typeof map !== 'object') return null;
  const raw = map[workId];
  if (typeof raw === 'number' && !Number.isNaN(raw)) {
    return {
      workId,
      chapterIdx: 0,
      pageIdx: Math.max(0, Math.floor(raw)),
      updatedAt: new Date().toISOString(),
    };
  }
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const chapterIdx = typeof obj.chapterIdx === 'number' && !Number.isNaN(obj.chapterIdx) ? Math.max(0, Math.floor(obj.chapterIdx)) : 0;
  const pageIdx = typeof obj.pageIdx === 'number' && !Number.isNaN(obj.pageIdx) ? Math.max(0, Math.floor(obj.pageIdx)) : 0;
  return {
    workId,
    chapterIdx,
    pageIdx,
    digitalLocation: typeof obj.digitalLocation === 'number' ? obj.digitalLocation : undefined,
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : new Date().toISOString(),
  };
}

export function saveLibraryBookPositionRecord(pos: {
  workId: string;
  chapterIdx: number;
  pageIdx: number;
  digitalLocation?: number;
}): void {
  const raw = readJson<Record<string, unknown>>(KEYS.libraryBookPos, {});
  const map = raw && typeof raw === 'object' ? { ...raw } : {};
  const updatedAt = new Date().toISOString();
  const record: LibraryBookPosition = {
    workId: pos.workId,
    chapterIdx: Math.max(0, Math.floor(pos.chapterIdx)),
    pageIdx: Math.max(0, Math.floor(pos.pageIdx)),
    digitalLocation: pos.digitalLocation,
    updatedAt,
  };
  map[pos.workId] = record;
  writeJson(KEYS.libraryBookPos, map);

  const lastRead: LastReadRecord = {
    type: 'library_work',
    workId: record.workId,
    chapterIdx: record.chapterIdx,
    pageIdx: record.pageIdx,
    digitalLocation: record.digitalLocation,
    updatedAt,
  };
  writeJson(KEYS.lastRead, lastRead);
}

/** Kept for backward compatibility with older callers. */
export function getLibraryBookPosition(workId: string): number {
  const rec = getLibraryBookPositionRecord(workId);
  return rec ? rec.pageIdx : 0;
}

export function saveLibraryBookPosition(workId: string, pageIndex: number): void {
  const existing = getLibraryBookPositionRecord(workId);
  saveLibraryBookPositionRecord({
    workId,
    chapterIdx: existing?.chapterIdx ?? 0,
    pageIdx: pageIndex,
    digitalLocation: existing?.digitalLocation,
  });
}

export function getLastRead(): LastReadRecord | null {
  const raw = readJson<unknown>(KEYS.lastRead, null);
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    if (obj.type === 'zahed_book' || obj.type === 'library_work' || obj.type === 'article') {
      return {
        type: obj.type,
        volumeId: typeof obj.volumeId === 'string' ? obj.volumeId : undefined,
        articleId: typeof obj.articleId === 'string' ? obj.articleId : undefined,
        workId: typeof obj.workId === 'string' ? obj.workId : undefined,
        pageNumber: typeof obj.pageNumber === 'number' ? obj.pageNumber : undefined,
        chapterIdx: typeof obj.chapterIdx === 'number' ? obj.chapterIdx : undefined,
        pageIdx: typeof obj.pageIdx === 'number' ? obj.pageIdx : undefined,
        digitalLocation: typeof obj.digitalLocation === 'number' ? obj.digitalLocation : undefined,
        updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : new Date().toISOString(),
      };
    }
  }
  return null;
}

export function recordLastArticleRead(articleId: string, volumeId?: string): void {
  const store = getStorage();
  if (store) {
    try {
      store.setItem(KEYS.legacyLastArticle, articleId);
    } catch {
      // ignore
    }
  }
  const updatedAt = new Date().toISOString();
  writeJson<LastReadRecord>(KEYS.lastRead, {
    type: 'article',
    articleId,
    volumeId,
    updatedAt,
  });
}

// --- Unified Reader Font Size (safe migration between legacy `md` and `base`) ---

export function getReaderFontSize(): ReaderFontSize {
  const store = getStorage();
  if (!store) return 'base';
  try {
    const raw = store.getItem(KEYS.fontSize);
    if (!raw) return 'base';
    // Accept both plain strings (written by old InternalBookReader) and JSON-encoded strings
    let value = raw;
    try {
      const parsed = JSON.parse(raw);
      if (typeof parsed === 'string') value = parsed;
    } catch {
      // raw was plain string, e.g. "md"
    }
    if (value === 'sm' || value === 'lg' || value === 'xl') return value;
    if (value === 'md' || value === 'base') return 'base';
    return 'base';
  } catch {
    return 'base';
  }
}

export function saveReaderFontSize(size: ReaderFontSize): void {
  writeJson(KEYS.fontSize, size);
}

/** Portable export snapshot (ready for future backup/sync without backend). */
export function exportReaderUserData() {
  return {
    schemaVersion: READER_STORAGE_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    bookmarks: getBookmarks(),
    notes: getNotes(),
    highlights: getHighlights(),
    lastRead: getLastRead(),
    fontSize: getReaderFontSize(),
  };
}
