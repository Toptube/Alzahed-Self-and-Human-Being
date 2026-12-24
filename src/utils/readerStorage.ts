import { ReadingNote, TextHighlight } from '../types/encyclopedia';

/**
 * Private browser-local persistence (`localStorage`) for personal reading experience.
 * Honest disclosure: NO cloud sync or multi-user backend exists; all notes, highlights,
 * bookmarks, and reading positions stay strictly private inside the current browser.
 */

const KEYS = {
  bookmarks: 'zahed_bookmarks',
  notes: 'zahed_notes',
  highlights: 'zahed_highlights',
  zahedBookPos: 'zahed_zahedbook_pos',
  libraryBookPos: 'zahed_book_positions',
  lastRead: 'zahed_last_book_read',
  fontSize: 'zahed_reader_font_size',
} as const;

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing write errors gracefully
  }
}

// --- Bookmarks (articleId or `work:WRK-xxx`) ---
export function getBookmarks(): string[] {
  return readJson<string[]>(KEYS.bookmarks, []);
}

export function toggleBookmark(id: string): string[] {
  const current = getBookmarks();
  const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
  writeJson(KEYS.bookmarks, next);
  return next;
}

// --- Personal Notes ---
export function getNotes(): ReadingNote[] {
  return readJson<ReadingNote[]>(KEYS.notes, []);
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
  if (input.id) {
    next = notes.map((n) =>
      n.id === input.id
        ? {
            ...n,
            title: input.title,
            body: input.body,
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
      title: input.title,
      body: input.body,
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

// --- Highlights ---
export function getHighlights(): TextHighlight[] {
  return readJson<TextHighlight[]>(KEYS.highlights, []);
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
  const list = getHighlights();
  const created: TextHighlight = {
    id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ...input,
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

// --- Reading Positions ---
export interface ZahedBookPosition {
  volumeId: string;
  pageNumber: number; // 0 = cover, 1..N = sequential display page
  articleId?: string;
  updatedAt: string;
}

export function getZahedBookPosition(volumeId: string): ZahedBookPosition | null {
  const map = readJson<Record<string, ZahedBookPosition>>(KEYS.zahedBookPos, {});
  return map[volumeId] || null;
}

export function saveZahedBookPosition(pos: Omit<ZahedBookPosition, 'updatedAt'>): void {
  const map = readJson<Record<string, ZahedBookPosition>>(KEYS.zahedBookPos, {});
  map[pos.volumeId] = { ...pos, updatedAt: new Date().toISOString() };
  writeJson(KEYS.zahedBookPos, map);
  writeJson(KEYS.lastRead, {
    type: 'zahed_book',
    volumeId: pos.volumeId,
    articleId: pos.articleId,
    pageNumber: pos.pageNumber,
    updatedAt: map[pos.volumeId].updatedAt,
  });
}

export function getLibraryBookPosition(workId: string): number {
  const map = readJson<Record<string, number>>(KEYS.libraryBookPos, {});
  return map[workId] ?? 0;
}

export function saveLibraryBookPosition(workId: string, pageIndex: number): void {
  const map = readJson<Record<string, number>>(KEYS.libraryBookPos, {});
  map[workId] = pageIndex;
  writeJson(KEYS.libraryBookPos, map);
}

export function getLastRead(): {
  type: 'zahed_book' | 'article';
  volumeId?: string;
  articleId?: string;
  pageNumber?: number;
  updatedAt?: string;
} | null {
  return readJson(KEYS.lastRead, null);
}

export function getReaderFontSize(): 'sm' | 'base' | 'lg' {
  const raw = readJson<string>(KEYS.fontSize, 'base');
  return raw === 'sm' || raw === 'lg' ? raw : 'base';
}

export function saveReaderFontSize(size: 'sm' | 'base' | 'lg'): void {
  writeJson(KEYS.fontSize, size);
}
