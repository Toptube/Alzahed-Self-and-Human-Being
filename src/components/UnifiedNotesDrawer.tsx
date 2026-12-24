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
import { formatNumber } from '../utils/editorialPresenter';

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
  const [editingTarget, setEditingTarget] = useState<{
    type: 'article' | 'work';
    id: string;
    volumeId?: string;
    locationLabel?: string;
  } | null>(null);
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
      return w ? (isAr ? w.titleAr : w.titleEn) : isAr ? 'مصنف من المكتبة' : 'Library work';
    }
    const a = ARTICLE_BY_ID[id];
    return a ? (isAr ? a.titleAr : a.titleEn) : isAr ? 'موضوع في الموسوعة' : 'Encyclopedia entry';
  };

  const jumpToTarget = (type: 'article' | 'work', id: string) => {
    if (type === 'work') onJumpToWork?.(id);
    else onJumpToArticle?.(id);
  };

  const displayedNotes = tab === 'current' ? notes : allNotes;
  const displayedHighlights = tab === 'current' ? highlights : allHighlights;

  return (
    <aside
      aria-label={isAr ? 'ملاحظاتي وتظليلاتي' : 'Notes & Highlights'}
      className="fixed md:relative inset-y-0 end-0 z-50 md:z-30 w-80 max-w-[92vw] bg-surface border-s border-line flex flex-col shrink-0 shadow-xl md:shadow-none h-[100dvh] md:h-full"
    >
      <div className="p-3.5 border-b border-line flex items-center justify-between gap-2 bg-paper/60 shrink-0">
        <div>
          <h3 className="text-xs font-bold text-forest">
            {isAr ? 'ملاحظاتي وتظليلاتي' : 'Notes & Highlights'}
          </h3>
          <p className="text-[10px] text-ink-subtle">
            {isAr ? 'تُحفظ تلقائيًا على هذا الجهاز' : 'Saved locally on this device'}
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

      <div className="px-3.5 py-2 border-b border-line bg-surface flex items-center gap-1.5 text-[11px] shrink-0">
        <button
          type="button"
          onClick={() => setTab('current')}
          className={`flex-1 py-1.5 rounded font-medium cursor-pointer transition-colors ${
            tab === 'current' ? 'bg-forest text-accent-fg' : 'bg-paper text-ink-muted hover:text-ink'
          }`}
        >
          {isAr
            ? `هذه الصفحة (${formatNumber(notes.length + highlights.length, 'ar')})`
            : `This page (${notes.length + highlights.length})`}
        </button>
        <button
          type="button"
          onClick={() => setTab('all')}
          className={`flex-1 py-1.5 rounded font-medium cursor-pointer transition-colors ${
            tab === 'all' ? 'bg-forest text-accent-fg' : 'bg-paper text-ink-muted hover:text-ink'
          }`}
        >
          {isAr
            ? `كل ملاحظاتي (${formatNumber(allNotes.length + allHighlights.length, 'ar')})`
            : `All (${allNotes.length + allHighlights.length})`}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain p-3.5 space-y-5">
        {tab === 'current' && (
          <form onSubmit={handleSaveNote} className="space-y-2 p-3 rounded-lg bg-paper border border-line">
            <div className="text-xs font-semibold text-ink flex items-center gap-1.5">
              <NotebookPen className="w-3.5 h-3.5 text-forest" />
              <span>
                {editingNoteId
                  ? isAr ? 'تعديل الملاحظة' : 'Edit Note'
                  : isAr ? 'إضافة ملاحظة' : 'Add Note'}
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
              placeholder={isAr ? 'دوّن فكرتك أو سؤالك هنا...' : 'Write your note here...'}
              className="w-full px-2.5 py-1.5 rounded border border-line bg-canvas text-xs text-ink resize-none focus:outline-none focus:border-olive"
            />
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="flex-1 py-1.5 rounded bg-forest text-accent-fg text-xs font-medium cursor-pointer hover:opacity-95"
              >
                {editingNoteId ? (isAr ? 'حفظ التعديل' : 'Save') : isAr ? 'حفظ' : 'Save'}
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

        <div className="space-y-2">
          {displayedNotes.length > 0 && (
            <div className="text-[11px] font-semibold text-ink-muted">
              {isAr
                ? `الملاحظات (${formatNumber(displayedNotes.length, 'ar')})`
                : `Notes (${displayedNotes.length})`}
            </div>
          )}
          {displayedNotes.map((n) => (
            <div key={n.id} className="p-2.5 rounded-md bg-paper border border-line space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs font-semibold text-forest">
                  {n.title || resolveLabel(n.targetType, n.targetId)}
                </div>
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
              {tab === 'all' && (
                <div className="pt-1 border-t border-line/60">
                  <button
                    type="button"
                    onClick={() => jumpToTarget(n.targetType, n.targetId)}
                    className="text-[10px] text-olive hover:text-forest hover:underline cursor-pointer inline-flex items-center gap-1"
                  >
                    <BookOpen className="w-2.5 h-2.5" />
                    <span>{resolveLabel(n.targetType, n.targetId)}</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {tab === 'current' && (
          <form onSubmit={handleAddHighlight} className="space-y-2 p-3 rounded-lg bg-paper border border-line">
            <div className="text-xs font-semibold text-ink flex items-center gap-1.5">
              <Highlighter className="w-3.5 h-3.5 text-amber-600" />
              <span>{isAr ? 'حفظ مقطع مميّز' : 'Save Excerpt'}</span>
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
                    aria-label={
                      isAr
                        ? c === 'amber' ? 'لون عنبري' : c === 'emerald' ? 'لون أخضر' : 'لون أزرق'
                        : c
                    }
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
                {isAr ? 'حفظ' : 'Save'}
              </button>
            </div>
          </form>
        )}

        {displayedHighlights.length > 0 && (
          <div className="space-y-2">
            <div className="text-[11px] font-semibold text-ink-muted">
              {isAr
                ? `المقاطع المحفوظة (${formatNumber(displayedHighlights.length, 'ar')})`
                : `Highlights (${displayedHighlights.length})`}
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
                    aria-label={isAr ? 'حذف المقطع' : 'Delete highlight'}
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
                    {resolveLabel(h.targetType, h.targetId)}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === 'all' && bookmarks.length > 0 && (
          <div className="space-y-2 pt-3 border-t border-line">
            <div className="text-[11px] font-semibold text-ink-muted flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-forest" />
              <span>
                {isAr
                  ? `الإشارات المرجعية (${formatNumber(bookmarks.length, 'ar')})`
                  : `Bookmarks (${bookmarks.length})`}
              </span>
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
                    className="w-full p-2.5 rounded bg-paper border border-line hover:border-forest text-start text-xs cursor-pointer"
                  >
                    <div className="text-[10px] text-olive">
                      {isWork ? (isAr ? 'مكتبة العلماء' : 'Scholar Library') : isAr ? 'مقال موسوعي' : 'Article'}
                    </div>
                    <div className="text-ink line-clamp-1 mt-0.5">{label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'all' && allNotes.length === 0 && allHighlights.length === 0 && bookmarks.length === 0 && (
          <p className="text-xs text-ink-subtle text-center py-6 leading-relaxed">
            {isAr
              ? 'لا توجد ملاحظات أو إشارات مرجعية محفوظة بعد.'
              : 'No saved notes or bookmarks yet.'}
          </p>
        )}
      </div>
    </aside>
  );
};
