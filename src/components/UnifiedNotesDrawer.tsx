import React, { useEffect, useState } from 'react';
import { Bookmark, BookOpen, Highlighter, NotebookPen, Trash2, X } from 'lucide-react';
import { LanguageCode, ReadingNote, TextHighlight } from '../types/encyclopedia';
import { ARTICLE_BY_ID } from '../data/volumes';
import { WORK_BY_ID } from '../data/scholars';
import {
  addHighlight,
  deleteHighlight,
  deleteNote,
  extractWorkIdFromBookmark,
  getHighlights,
  getHighlightsForTarget,
  getNotes,
  getNotesForTarget,
  isWorkBookmarkId,
  READER_STORAGE_EVENT,
  saveNote,
} from '../utils/readerStorage';

interface UnifiedNotesDrawerProps {
  open: boolean;
  lang: LanguageCode;
  targetType: 'article' | 'work';
  targetId: string;
  targetTitle: string;
  volumeId?: string;
  locationLabel?: string;
  bookmarks: string[];
  onClose: () => void;
  onJumpToArticle?: (articleId: string) => void;
  onJumpToWork?: (workId: string) => void;
}

/**
 * Shared Notes, Highlights & Bookmarks drawer used identically across:
 * - ZahedBookReader
 * - InternalBookReader
 * - ArticleReader
 *
 * Syncs instantaneously via browser `localStorage` + custom event so notes created
 * in one reader appear immediately in the other. Honest disclosure: NO cloud sync exists.
 */
export const UnifiedNotesDrawer: React.FC<UnifiedNotesDrawerProps> = ({
  open,
  lang,
  targetType,
  targetId,
  targetTitle,
  volumeId,
  locationLabel,
  bookmarks,
  onClose,
  onJumpToArticle,
  onJumpToWork,
}) => {
  const isAr = lang === 'ar';
  const [tab, setTab] = useState<'current' | 'all'>('current');
  const [notes, setNotes] = useState<ReadingNote[]>([]);
  const [allNotes, setAllNotes] = useState<ReadingNote[]>([]);
  const [highlights, setHighlights] = useState<TextHighlight[]>([]);
  const [allHighlights, setAllHighlights] = useState<TextHighlight[]>([]);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingTarget, setEditingTarget] = useState<{ type: 'article' | 'work'; id: string; volumeId?: string; locationLabel?: string } | null>(null);
  const [highlightText, setHighlightText] = useState('');
  const [highlightColor, setHighlightColor] = useState<'amber' | 'emerald' | 'sky'>('amber');

  const reload = () => {
    setNotes(getNotesForTarget(targetType, targetId));
    setHighlights(getHighlightsForTarget(targetType, targetId));
    setAllNotes(getNotes());
    setAllHighlights(getHighlights());
  };

  useEffect(() => {
    reload();
    const onSync = () => reload();
    window.addEventListener(READER_STORAGE_EVENT, onSync);
    window.addEventListener('storage', onSync);
    return () => {
      window.removeEventListener(READER_STORAGE_EVENT, onSync);
      window.removeEventListener('storage', onSync);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetType, targetId, open]);

  if (!open) return null;

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteBody.trim()) return;
    const tType = editingTarget ? editingTarget.type : targetType;
    const tId = editingTarget ? editingTarget.id : targetId;
    saveNote({
      id: editingNoteId || undefined,
      targetType: tType,
      targetId: tId,
      volumeId: editingTarget ? editingTarget.volumeId : volumeId,
      locationLabel: editingTarget ? editingTarget.locationLabel : locationLabel,
      title: noteTitle.trim() || targetTitle,
      body: noteBody.trim(),
    });
    setNoteTitle('');
    setNoteBody('');
    setEditingNoteId(null);
    setEditingTarget(null);
    reload();
  };

  const handleAddHighlight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!highlightText.trim()) return;
    addHighlight({
      targetType,
      targetId,
      volumeId,
      locationLabel,
      excerpt: highlightText.trim(),
      color: highlightColor,
    });
    setHighlightText('');
    reload();
  };

  const startEdit = (n: ReadingNote) => {
    setEditingNoteId(n.id);
    setEditingTarget({
      type: n.targetType,
      id: n.targetId,
      volumeId: n.volumeId,
      locationLabel: n.locationLabel,
    });
    setNoteTitle(n.title);
    setNoteBody(n.body);
    setTab('current');
  };

  const resolveLabel = (type: 'article' | 'work', id: string) => {
    if (type === 'work') {
      const w = WORK_BY_ID[id];
      return w ? (isAr ? w.titleAr : w.titleEn) : id;
    }
    const a = ARTICLE_BY_ID[id];
    return a ? (isAr ? a.titleAr : a.titleEn) : id;
  };

  const jumpToTarget = (type: 'article' | 'work', id: string) => {
    if (type === 'work') onJumpToWork?.(id);
    else onJumpToArticle?.(id);
  };

  const displayedNotes = tab === 'current' ? notes : allNotes;
  const displayedHighlights = tab === 'current' ? highlights : allHighlights;

  return (
    <aside
      aria-label={isAr ? 'لوحة الملاحظات والتظليلات الموحدة' : 'Unified Notes & Highlights Drawer'}
      className="fixed md:relative inset-y-0 end-0 z-50 md:z-30 w-80 max-w-[92vw] bg-surface border-s border-line flex flex-col shrink-0 shadow-xl md:shadow-none h-full"
    >
      <div className="p-3.5 border-b border-line flex items-center justify-between gap-2 bg-paper/60">
        <div>
          <h3 className="text-xs font-bold text-forest">
            {isAr ? 'ملاحظاتي وتظليلاتي (موحد · محلي فقط)' : 'Notes & Highlights (Unified · Local)'}
          </h3>
          <p className="text-[10px] text-ink-subtle">
            {isAr
              ? 'مشتركة بين قارئ الكتاب والمكتبة والمقالات (دون مزامنة سحابية)'
              : 'Shared across Book Reader, Library & Articles (browser-local only)'}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={isAr ? 'إغلاق اللوحة' : 'Close drawer'}
          className="p-1 text-ink-muted hover:text-ink cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Current vs All Switcher */}
      <div className="px-3.5 py-2 border-b border-line bg-surface flex items-center gap-1.5 text-[11px]">
        <button
          type="button"
          onClick={() => setTab('current')}
          className={`flex-1 py-1.5 rounded font-medium cursor-pointer transition-colors ${
            tab === 'current' ? 'bg-forest text-accent-fg' : 'bg-paper text-ink-muted hover:text-ink'
          }`}
        >
          {isAr
            ? `هذه المادة (${notes.length + highlights.length})`
            : `This item (${notes.length + highlights.length})`}
        </button>
        <button
          type="button"
          onClick={() => setTab('all')}
          className={`flex-1 py-1.5 rounded font-medium cursor-pointer transition-colors ${
            tab === 'all' ? 'bg-forest text-accent-fg' : 'bg-paper text-ink-muted hover:text-ink'
          }`}
        >
          {isAr
            ? `كل ملاحظاتي (${allNotes.length + allHighlights.length})`
            : `All (${allNotes.length + allHighlights.length})`}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-5">
        {/* Add / Edit Note Form */}
        {tab === 'current' && (
          <form onSubmit={handleSaveNote} className="space-y-2 p-3 rounded-lg bg-paper border border-line">
            <div className="text-xs font-semibold text-ink flex items-center gap-1.5">
              <NotebookPen className="w-3.5 h-3.5 text-forest" />
              <span>
                {editingNoteId
                  ? isAr ? 'تعديل الملاحظة' : 'Edit Note'
                  : isAr ? 'إضافة ملاحظة شخصية' : 'Add Note'}
              </span>
            </div>
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder={isAr ? 'عنوان مختصر (اختياري)' : 'Short title (optional)'}
              className="w-full px-2.5 py-1.5 rounded border border-line bg-canvas text-xs text-ink focus:outline-none focus:border-olive"
            />
            <textarea
              rows={3}
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              placeholder={isAr ? 'دوّن فكرتك أو سؤالك حول هذا الموضع...' : 'Write your personal note...'}
              className="w-full px-2.5 py-1.5 rounded border border-line bg-canvas text-xs text-ink resize-none focus:outline-none focus:border-olive"
            />
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="flex-1 py-1.5 rounded bg-forest text-accent-fg text-xs font-medium cursor-pointer hover:opacity-95"
              >
                {editingNoteId ? (isAr ? 'حفظ التعديل' : 'Save') : isAr ? 'حفظ الملاحظة' : 'Save Note'}
              </button>
              {editingNoteId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingNoteId(null);
                    setEditingTarget(null);
                    setNoteTitle('');
                    setNoteBody('');
                  }}
                  className="px-2.5 py-1.5 rounded border border-line text-xs text-ink-muted cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              )}
            </div>
          </form>
        )}

        {/* Saved Notes List */}
        <div className="space-y-2">
          {displayedNotes.length > 0 && (
            <div className="text-[11px] font-semibold text-ink-muted">
              {isAr ? `الملاحظات (${displayedNotes.length})` : `Notes (${displayedNotes.length})`}
            </div>
          )}
          {displayedNotes.map((n) => (
            <div key={n.id} className="p-2.5 rounded-md bg-paper border border-line space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs font-semibold text-forest">{n.title || resolveLabel(n.targetType, n.targetId)}</div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(n)}
                    className="text-[10px] text-olive hover:underline cursor-pointer"
                  >
                    {isAr ? 'تعديل' : 'Edit'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteNote(n.id);
                      reload();
                    }}
                    aria-label={isAr ? 'حذف الملاحظة' : 'Delete note'}
                    className="text-ink-subtle hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-ink-muted whitespace-pre-wrap leading-relaxed">{n.body}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-ink-subtle pt-1 border-t border-line/60">
                <span className="truncate">
                  {tab === 'all' ? (
                    <button
                      type="button"
                      onClick={() => jumpToTarget(n.targetType, n.targetId)}
                      className="text-olive hover:text-forest hover:underline cursor-pointer inline-flex items-center gap-1"
                    >
                      <BookOpen className="w-2.5 h-2.5" />
                      <span className="font-id">{n.targetId}</span>
                      <span>· {resolveLabel(n.targetType, n.targetId)}</span>
                    </button>
                  ) : (
                    <span>{n.locationLabel || n.targetId}</span>
                  )}
                </span>
                {tab === 'all' && n.locationLabel && <span>{n.locationLabel}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Add Highlight Form (on current item) */}
        {tab === 'current' && (
          <form onSubmit={handleAddHighlight} className="space-y-2 p-3 rounded-lg bg-paper border border-line">
            <div className="text-xs font-semibold text-ink flex items-center gap-1.5">
              <Highlighter className="w-3.5 h-3.5 text-amber-600" />
              <span>{isAr ? 'حفظ مقطع مظلَّل' : 'Save Highlight'}</span>
            </div>
            <textarea
              rows={2}
              value={highlightText}
              onChange={(e) => setHighlightText(e.target.value)}
              placeholder={isAr ? 'انسخ جملة أو فقرة مهمة لحفظها...' : 'Paste an excerpt to save...'}
              className="w-full px-2.5 py-1.5 rounded border border-line bg-canvas text-xs text-ink resize-none focus:outline-none focus:border-olive"
            />
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {(['amber', 'emerald', 'sky'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={c}
                    onClick={() => setHighlightColor(c)}
                    className={`w-5 h-5 rounded-full border-2 cursor-pointer ${
                      c === 'amber' ? 'bg-amber-200' : c === 'emerald' ? 'bg-emerald-200' : 'bg-sky-200'
                    } ${highlightColor === c ? 'border-forest' : 'border-transparent'}`}
                  />
                ))}
              </div>
              <button
                type="submit"
                className="px-3 py-1 rounded bg-forest text-accent-fg text-xs font-medium cursor-pointer"
              >
                {isAr ? 'تظليل' : 'Highlight'}
              </button>
            </div>
          </form>
        )}

        {/* Highlights List */}
        {displayedHighlights.length > 0 && (
          <div className="space-y-2">
            <div className="text-[11px] font-semibold text-ink-muted">
              {isAr ? `التظليلات (${displayedHighlights.length})` : `Highlights (${displayedHighlights.length})`}
            </div>
            {displayedHighlights.map((h) => (
              <div
                key={h.id}
                className={`p-2.5 rounded-md border text-xs space-y-1 ${
                  h.color === 'amber'
                    ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
                    : h.color === 'emerald'
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                      : 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-ink leading-relaxed">{h.excerpt}</p>
                  <button
                    type="button"
                    onClick={() => {
                      deleteHighlight(h.id);
                      reload();
                    }}
                    aria-label={isAr ? 'حذف التظليل' : 'Delete highlight'}
                    className="text-ink-subtle hover:text-red-600 shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
                {tab === 'all' && (
                  <button
                    type="button"
                    onClick={() => jumpToTarget(h.targetType, h.targetId)}
                    className="text-[10px] text-olive hover:text-forest hover:underline cursor-pointer block"
                  >
                    {h.targetId} · {resolveLabel(h.targetType, h.targetId)}
                    {h.locationLabel ? ` (${h.locationLabel})` : ''}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Quick Bookmarks Overview in "All" Tab */}
        {tab === 'all' && bookmarks.length > 0 && (
          <div className="space-y-2 pt-3 border-t border-line">
            <div className="text-[11px] font-semibold text-ink-muted flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-forest" />
              <span>{isAr ? `الإشارات المرجعية (${bookmarks.length})` : `Bookmarks (${bookmarks.length})`}</span>
            </div>
            <div className="space-y-1.5">
              {bookmarks.map((bid) => {
                const isWork = isWorkBookmarkId(bid);
                const cleanId = isWork ? extractWorkIdFromBookmark(bid) : bid;
                const label = resolveLabel(isWork ? 'work' : 'article', cleanId);
                return (
                  <button
                    key={bid}
                    type="button"
                    onClick={() => jumpToTarget(isWork ? 'work' : 'article', cleanId)}
                    className="w-full p-2 rounded bg-paper border border-line hover:border-forest text-start text-[11px] cursor-pointer"
                  >
                    <div className="font-id text-[10px] text-olive">
                      {isWork ? (isAr ? `مكتبة العلماء · ${cleanId}` : `Library · ${cleanId}`) : cleanId}
                    </div>
                    <div className="text-ink line-clamp-1">{label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'all' && allNotes.length === 0 && allHighlights.length === 0 && bookmarks.length === 0 && (
          <p className="text-xs text-ink-subtle text-center py-6 leading-relaxed">
            {isAr
              ? 'لا توجد ملاحظات أو تظليلات أو إشارات مرجعية محفوظة بعد.'
              : 'No saved notes, highlights, or bookmarks yet.'}
          </p>
        )}
      </div>
    </aside>
  );
};
