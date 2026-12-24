import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Highlighter,
  List,
  NotebookPen,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { ArticleBlueprint, Direction, LanguageCode, ReadingNote, TextHighlight } from '../types/encyclopedia';
import { ARTICLE_BY_ID, BOOK_BY_ID, VOLUME_BY_ID, VOLUMES } from '../data/volumes';
import { SAMPLE_ARTICLES } from '../data/articles';
import { REFERENCES_DB } from '../data/references';
import { WORK_BY_ID } from '../data/scholars';
import {
  addHighlight,
  deleteHighlight,
  deleteNote,
  getHighlightsForTarget,
  getNotesForTarget,
  getReaderFontSize,
  getZahedBookPosition,
  saveNote,
  saveReaderFontSize,
  saveZahedBookPosition,
} from '../utils/readerStorage';

interface ZahedBookReaderProps {
  volumeId: string;
  initialArticleId?: string | null;
  lang: LanguageCode;
  dir: Direction;
  bookmarks: string[];
  onToggleBookmark: (articleId: string) => void;
  onClose: () => void;
  onChangeVolume: (volumeId: string) => void;
  onOpenScholar: (scholarId: string) => void;
  onOpenWork: (workId: string) => void;
  onOpenReference: (refId: string) => void;
}

interface FlatBookPage {
  pageNumber: number; // 1-indexed sequential display page
  article: ArticleBlueprint;
  bookTitleAr: string;
  bookTitleEn: string;
}

function countWordsInText(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export const ZahedBookReader: React.FC<ZahedBookReaderProps> = ({
  volumeId,
  initialArticleId,
  lang,
  dir,
  bookmarks,
  onToggleBookmark,
  onClose,
  onChangeVolume,
  onOpenScholar,
  onOpenWork,
  onOpenReference,
}) => {
  const isAr = lang === 'ar';
  const volume = VOLUME_BY_ID[volumeId] || VOLUMES[0];

  const flatPages: FlatBookPage[] = useMemo(() => {
    const out: FlatBookPage[] = [];
    let num = 0;
    for (const book of volume.books) {
      for (const art of book.articles) {
        num += 1;
        out.push({
          pageNumber: num,
          article: art,
          bookTitleAr: book.titleAr,
          bookTitleEn: book.titleEn,
        });
      }
    }
    return out;
  }, [volume]);

  const totalPages = flatPages.length;

  const volumeWordCountAr = useMemo(() => {
    let words = 0;
    for (const p of flatPages) {
      const full = SAMPLE_ARTICLES[p.article.id];
      if (!full) continue;
      for (const s of full.sections) {
        words += countWordsInText(s.headingAr) + countWordsInText(s.bodyAr);
        if (s.bulletsAr) words += s.bulletsAr.reduce((a, b) => a + countWordsInText(b), 0);
      }
      words += full.faqsAr.reduce((a, f) => a + countWordsInText(f.q) + countWordsInText(f.a), 0);
      words += full.misconceptionsAr.reduce((a, m) => a + countWordsInText(m), 0);
    }
    return words;
  }, [flatPages]);

  const authoredCount = useMemo(
    () => flatPages.filter((p) => Boolean(SAMPLE_ARTICLES[p.article.id])).length,
    [flatPages]
  );

  const [pageNumber, setPageNumber] = useState<number>(() => {
    if (initialArticleId) {
      const found = flatPages.find((p) => p.article.id === initialArticleId);
      if (found) return found.pageNumber;
    }
    const saved = getZahedBookPosition(volume.id);
    if (saved && saved.pageNumber >= 0 && saved.pageNumber <= flatPages.length) {
      return saved.pageNumber;
    }
    return 0; // Cover page
  });

  const [tocOpen, setTocOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [expandedBookId, setExpandedBookId] = useState<string | null>(volume.books[0]?.id || null);
  const [jumpInput, setJumpInput] = useState('');
  const [inBookSearch, setInBookSearch] = useState('');
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>(() => getReaderFontSize());

  // Notes & Highlights state for current page
  const activePage = pageNumber > 0 ? flatPages[pageNumber - 1] : null;
  const activeArticle = activePage?.article || null;
  const activeFull = activeArticle ? SAMPLE_ARTICLES[activeArticle.id] : null;

  const [notes, setNotes] = useState<ReadingNote[]>([]);
  const [highlights, setHighlights] = useState<TextHighlight[]>([]);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [highlightText, setHighlightText] = useState('');
  const [highlightColor, setHighlightColor] = useState<'amber' | 'emerald' | 'sky'>('amber');

  useEffect(() => {
    if (initialArticleId) {
      const found = flatPages.find((p) => p.article.id === initialArticleId);
      if (found) setPageNumber(found.pageNumber);
    } else {
      const saved = getZahedBookPosition(volume.id);
      setPageNumber(saved && saved.pageNumber <= flatPages.length ? saved.pageNumber : 0);
    }
    setExpandedBookId(volume.books[0]?.id || null);
    setInBookSearch('');
  }, [volume.id, initialArticleId, flatPages, volume.books]);

  useEffect(() => {
    saveZahedBookPosition({
      volumeId: volume.id,
      pageNumber,
      articleId: activeArticle?.id,
    });
    if (activeArticle) {
      setExpandedBookId(activeArticle.bookId);
      setNotes(getNotesForTarget('article', activeArticle.id));
      setHighlights(getHighlightsForTarget('article', activeArticle.id));
    } else {
      setNotes([]);
      setHighlights([]);
    }
    setJumpInput(pageNumber === 0 ? '' : String(pageNumber));
  }, [volume.id, pageNumber, activeArticle]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') {
        return;
      }
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        if (dir === 'rtl') setPageNumber((p) => Math.max(0, p - 1));
        else setPageNumber((p) => Math.min(totalPages, p + 1));
      }
      if (e.key === 'ArrowLeft') {
        if (dir === 'rtl') setPageNumber((p) => Math.min(totalPages, p + 1));
        else setPageNumber((p) => Math.max(0, p - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dir, totalPages, onClose]);

  const progressPct = totalPages === 0 ? 0 : Math.round((pageNumber / totalPages) * 100);

  const fontClass = fontSize === 'sm' ? 'text-[15px] leading-relaxed' : fontSize === 'lg' ? 'text-[19px] leading-loose' : 'text-[17px] leading-[1.9]';

  const handleSetFont = (next: 'sm' | 'base' | 'lg') => {
    setFontSize(next);
    saveReaderFontSize(next);
  };

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!Number.isNaN(num) && num >= 0 && num <= totalPages) {
      setPageNumber(num);
    }
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeArticle || !noteBody.trim()) return;
    saveNote({
      id: editingNoteId || undefined,
      targetType: 'article',
      targetId: activeArticle.id,
      volumeId: volume.id,
      locationLabel: isAr ? `ص ${pageNumber}` : `p. ${pageNumber}`,
      title: noteTitle.trim() || (isAr ? activeArticle.titleAr : activeArticle.titleEn),
      body: noteBody.trim(),
    });
    setNotes(getNotesForTarget('article', activeArticle.id));
    setNoteTitle('');
    setNoteBody('');
    setEditingNoteId(null);
  };

  const handleAddHighlight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeArticle || !highlightText.trim()) return;
    addHighlight({
      targetType: 'article',
      targetId: activeArticle.id,
      volumeId: volume.id,
      locationLabel: isAr ? `ص ${pageNumber}` : `p. ${pageNumber}`,
      excerpt: highlightText.trim(),
      color: highlightColor,
    });
    setHighlights(getHighlightsForTarget('article', activeArticle.id));
    setHighlightText('');
  };

  const inBookMatches = useMemo(() => {
    const q = inBookSearch.trim().toLowerCase();
    if (!q) return [];
    return flatPages
      .filter((p) => {
        const full = SAMPLE_ARTICLES[p.article.id];
        const hay = [
          p.article.id,
          p.article.titleAr,
          p.article.titleEn,
          p.article.summaryAr,
          p.article.summaryEn,
          ...(full ? full.sections.map((s) => `${s.headingAr} ${s.bodyAr} ${s.bodyEn}`) : []),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 12);
  }, [flatPages, inBookSearch]);

  const savedPosition = getZahedBookPosition(volume.id);
  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  const isBookmarked = activeArticle ? bookmarks.includes(activeArticle.id) : false;

  return (
    <div
      className="fixed inset-0 z-50 bg-canvas text-ink flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? `قارئ الكتاب — ${volume.titleAr}` : `E-Book Reader — ${volume.titleEn}`}
    >
      {/* Top Reader Toolbar */}
      <div className="h-14 px-3 sm:px-5 border-b border-line bg-paper flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-2.5 rounded-md border border-line hover:bg-surface flex items-center gap-1.5 text-xs font-medium text-ink shrink-0 cursor-pointer"
          >
            <BackIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isAr ? 'العودة للموسوعة' : 'Exit Reader'}</span>
          </button>

          <button
            type="button"
            onClick={() => setTocOpen((o) => !o)}
            className={`h-9 px-2.5 rounded-md border flex items-center gap-1.5 text-xs font-medium shrink-0 cursor-pointer ${
              tocOpen ? 'border-forest bg-olive-tint text-forest' : 'border-line text-ink hover:bg-surface'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{isAr ? 'الفهرس' : 'Contents'}</span>
          </button>

          <select
            value={volume.id}
            onChange={(e) => onChangeVolume(e.target.value)}
            aria-label={isAr ? 'اختر المجلد' : 'Select volume'}
            className="h-9 px-2.5 rounded-md border border-line bg-paper text-xs font-medium text-forest max-w-[190px] sm:max-w-[260px] truncate cursor-pointer"
          >
            {VOLUMES.map((v) => (
              <option key={v.id} value={v.id}>
                {v.roman} · {isAr ? v.titleAr.replace(/^المجلد [^:]+:\s*/, '') : v.titleEn.replace(/^Volume [^:]+:\s*/, '')}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Font size switcher */}
          <div className="hidden sm:flex items-center rounded-md border border-line overflow-hidden text-[11px]">
            {(['sm', 'base', 'lg'] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => handleSetFont(sz)}
                className={`px-2 py-1.5 cursor-pointer ${
                  fontSize === sz ? 'bg-olive-tint text-forest font-semibold' : 'text-ink-muted hover:bg-surface'
                }`}
              >
                {sz === 'sm' ? 'A-' : sz === 'base' ? 'A' : 'A+'}
              </button>
            ))}
          </div>

          {activeArticle && (
            <>
              <button
                type="button"
                onClick={() => onToggleBookmark(activeArticle.id)}
                title={isAr ? 'حفظ إشارة مرجعية' : 'Toggle bookmark'}
                className={`w-9 h-9 rounded-md border flex items-center justify-center cursor-pointer ${
                  isBookmarked ? 'border-forest bg-olive-tint text-forest' : 'border-line text-ink-muted hover:text-ink'
                }`}
              >
                <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                onClick={() => setNotesOpen((o) => !o)}
                title={isAr ? 'الملاحظات والتظليلات الشخصية' : 'Notes & highlights'}
                className={`h-9 px-2.5 rounded-md border flex items-center gap-1.5 text-xs cursor-pointer ${
                  notesOpen ? 'border-forest bg-olive-tint text-forest font-medium' : 'border-line text-ink-muted hover:text-ink'
                }`}
              >
                <NotebookPen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline tabular-nums">{notes.length + highlights.length}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Reading Progress Bar */}
      <div className="h-1 bg-line shrink-0">
        <div
          className="h-full bg-forest transition-[width] duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Body Layout: Collapsible TOC + Book Canvas + Optional Notes Drawer */}
      <div className="flex-1 min-h-0 flex relative overflow-hidden">
        {/* Semantic Collapsible TOC Sidebar (Single-Open Book Accordion) */}
        {tocOpen && (
          <aside className="absolute md:relative inset-y-0 start-0 z-30 w-80 max-w-[88vw] bg-surface border-e border-line flex flex-col shrink-0 shadow-lg md:shadow-none">
            <div className="p-3.5 border-b border-line space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold text-forest">
                  {isAr ? 'فهرس المجلد التفاعلي' : 'Volume Table of Contents'}
                </div>
                <button
                  type="button"
                  onClick={() => setTocOpen(false)}
                  className="p-1 text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-ink-subtle absolute top-2.5 start-2.5" />
                <input
                  type="text"
                  value={inBookSearch}
                  onChange={(e) => setInBookSearch(e.target.value)}
                  placeholder={isAr ? 'ابحث داخل هذا المجلد...' : 'Search inside this volume...'}
                  className="w-full ps-8 pe-3 py-1.5 rounded-md border border-line bg-paper text-xs text-ink focus:outline-none focus:border-olive"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
              {inBookSearch.trim() ? (
                inBookMatches.length === 0 ? (
                  <p className="text-xs text-ink-subtle p-2">
                    {isAr ? 'لا توجد نتائج داخل هذا المجلد.' : 'No matches in this volume.'}
                  </p>
                ) : (
                  inBookMatches.map((m) => (
                    <button
                      key={m.article.id}
                      type="button"
                      onClick={() => {
                        setPageNumber(m.pageNumber);
                        if (window.innerWidth < 768) setTocOpen(false);
                      }}
                      className="w-full p-2 rounded-md text-start hover:bg-paper border border-transparent hover:border-line cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] text-olive">
                        <span className="font-id">{m.article.id}</span>
                        <span className="tabular-nums">{isAr ? `ص ${m.pageNumber}` : `p. ${m.pageNumber}`}</span>
                      </div>
                      <div className="text-xs text-ink font-medium mt-0.5 line-clamp-1">
                        {isAr ? m.article.titleAr : m.article.titleEn}
                      </div>
                    </button>
                  ))
                )
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setPageNumber(0);
                      if (window.innerWidth < 768) setTocOpen(false);
                    }}
                    className={`w-full px-3 py-2 rounded-md text-xs text-start flex items-center justify-between cursor-pointer ${
                      pageNumber === 0 ? 'bg-olive-tint text-forest font-semibold' : 'text-ink-muted hover:bg-paper'
                    }`}
                  >
                    <span>{isAr ? 'غلاف المجلد والمدخل' : 'Volume Cover & Overview'}</span>
                    <span className="text-[10px] tabular-nums">0</span>
                  </button>

                  {volume.books.map((book) => {
                    const isOpen = expandedBookId === book.id;
                    const bookPages = flatPages.filter((p) => p.article.bookId === book.id);
                    const bookAuthored = bookPages.filter((p) => Boolean(SAMPLE_ARTICLES[p.article.id])).length;
                    return (
                      <div key={book.id} className="border border-line/70 rounded-md overflow-hidden bg-paper/40">
                        <button
                          type="button"
                          onClick={() => setExpandedBookId((prev) => (prev === book.id ? null : book.id))}
                          className="w-full px-3 py-2 text-start flex items-start justify-between gap-2 hover:bg-paper cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="font-id text-[10px] text-olive">{book.id}</div>
                            <div className="text-xs font-semibold text-ink leading-snug">
                              {isAr ? book.titleAr : book.titleEn}
                            </div>
                            <div className="text-[10px] text-ink-subtle tabular-nums mt-0.5">
                              {bookAuthored}/{bookPages.length} {isAr ? 'مؤلَّفة' : 'authored'}
                            </div>
                          </div>
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-ink-subtle shrink-0 mt-1 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="border-t border-line/60 bg-paper p-1.5 space-y-0.5">
                            {bookPages.map((bp) => {
                              const authored = Boolean(SAMPLE_ARTICLES[bp.article.id]);
                              const active = pageNumber === bp.pageNumber;
                              return (
                                <button
                                  key={bp.article.id}
                                  type="button"
                                  onClick={() => {
                                    setPageNumber(bp.pageNumber);
                                    if (window.innerWidth < 768) setTocOpen(false);
                                  }}
                                  className={`w-full px-2.5 py-1.5 rounded text-start flex items-start justify-between gap-2 text-[11px] cursor-pointer ${
                                    active
                                      ? 'bg-olive-tint text-forest font-semibold'
                                      : 'text-ink-muted hover:text-ink hover:bg-surface'
                                  }`}
                                >
                                  <span className="line-clamp-1">
                                    {authored ? '● ' : '○ '}
                                    {isAr ? bp.article.titleAr : bp.article.titleEn}
                                  </span>
                                  <span className="tabular-nums text-[10px] text-ink-subtle shrink-0">
                                    {bp.pageNumber}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          </aside>
        )}

        {/* Main Book Reading Canvas */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-10">
          <div className="max-w-[780px] mx-auto bg-paper border border-line rounded-xl shadow-sm p-6 sm:p-10 md:p-12 min-h-[70vh] flex flex-col justify-between">
            {pageNumber === 0 ? (
              /* --- COVER PAGE --- */
              <div className="flex-1 flex flex-col items-center justify-center text-center py-10 space-y-6">
                <div className="text-xs font-medium tracking-wider text-olive uppercase">
                  {isAr ? 'موسوعة النفس والإنسان في الإسلام — الزاهد' : 'ZAHED Human & Psychology Encyclopedia'}
                </div>
                <div className="font-editorial text-4xl sm:text-5xl font-bold text-forest">
                  {volume.roman}
                </div>
                <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ink max-w-xl leading-snug">
                  {isAr ? volume.titleAr : volume.titleEn}
                </h1>
                <p className="text-sm sm:text-base text-ink-muted max-w-lg leading-relaxed">
                  {isAr ? volume.descriptionAr : volume.descriptionEn}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl pt-4 border-t border-line">
                  <div className="p-3 rounded-lg bg-surface">
                    <div className="text-lg font-bold text-forest tabular-nums">{volume.books.length}</div>
                    <div className="text-[11px] text-ink-subtle">{isAr ? 'كتب' : 'Books'}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-surface">
                    <div className="text-lg font-bold text-forest tabular-nums">{totalPages}</div>
                    <div className="text-[11px] text-ink-subtle">{isAr ? 'صفحة معرفية' : 'Pages'}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-surface">
                    <div className="text-lg font-bold text-forest tabular-nums">
                      {authoredCount}/{totalPages}
                    </div>
                    <div className="text-[11px] text-ink-subtle">{isAr ? 'مؤلَّفة داخليًا' : 'Authored'}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-surface">
                    <div className="text-lg font-bold text-forest tabular-nums">
                      {volumeWordCountAr.toLocaleString()}
                    </div>
                    <div className="text-[11px] text-ink-subtle">{isAr ? 'كلمة عربية' : 'Arabic words'}</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setPageNumber(1)}
                    className="px-6 py-2.5 rounded-md bg-forest text-accent-fg text-sm font-medium flex items-center gap-2 hover:opacity-90 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{isAr ? 'ابدأ القراءة من الصفحة 1' : 'Start Reading (p. 1)'}</span>
                  </button>
                  {savedPosition && savedPosition.pageNumber > 1 && (
                    <button
                      type="button"
                      onClick={() => setPageNumber(savedPosition.pageNumber)}
                      className="px-5 py-2.5 rounded-md border border-line-strong text-sm text-ink hover:bg-surface cursor-pointer"
                    >
                      {isAr
                        ? `استكمل من الصفحة ${savedPosition.pageNumber}`
                        : `Resume at Page ${savedPosition.pageNumber}`}
                    </button>
                  )}
                </div>

                <p className="text-[11px] text-ink-subtle max-w-md pt-4 leading-relaxed">
                  {isAr
                    ? 'الأرقام التسلسلية لصفحات العرض تتحدث تلقائيًا عند إضافة محتوى جديد، بينما يبقى المعرّف الثابت لكل مدخل (مثل M01.B01.C01.S01.A01) ثابتًا لا يتغير. المراجعة البشرية المتخصصة لم تبدأ بعد.'
                    : 'Display page numbers update automatically when entries are added, while immutable article IDs never change. Human specialist reviews have not started yet.'}
                </p>
              </div>
            ) : activeArticle ? (
              /* --- CONTENT PAGE --- */
              <article className="space-y-6">
                <header className="border-b border-line pb-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-subtle">
                    <span>
                      {volume.roman} · {isAr ? activePage?.bookTitleAr : activePage?.bookTitleEn} ·{' '}
                      {isAr ? activeArticle.chapterTitleAr : activeArticle.chapterTitleEn}
                    </span>
                    <span className="font-id text-olive">{activeArticle.id}</span>
                  </div>
                  <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-forest leading-snug">
                    {isAr ? activeArticle.titleAr : activeArticle.titleEn}
                  </h1>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-ink-subtle">
                    <span>
                      {activeFull
                        ? activeFull.publicationStatus === 'published'
                          ? isAr
                            ? 'منشور تحريريًا داخليًا (المراجعة البشرية لم تبدأ)'
                            : 'Internally published (human review pending)'
                          : isAr
                            ? 'مسودة أولية'
                            : 'Draft'
                        : isAr
                          ? 'صفحة مخططة في الخريطة (لم يُؤلف متنها الكامل بعد)'
                          : 'Planned blueprint entry (full text not authored yet)'}
                    </span>
                    <span className="tabular-nums">
                      {isAr ? `صفحة ${pageNumber} من ${totalPages}` : `Page ${pageNumber} of ${totalPages}`}
                    </span>
                  </div>
                </header>

                {activeFull ? (
                  <div className={`space-y-6 text-ink ${fontClass}`}>
                    {activeFull.sections.map((sec) => (
                      <section key={sec.key} className="space-y-2.5">
                        <h2 className="font-editorial text-xl font-bold text-ink flex items-center gap-2">
                          {sec.epistemicTag && (
                            <span className="font-id text-[10px] px-1.5 py-0.5 rounded bg-olive-tint text-forest">
                              {sec.epistemicTag}
                            </span>
                          )}
                          <span>{isAr ? sec.headingAr : sec.headingEn}</span>
                        </h2>
                        <p className="text-ink-muted leading-inherit">
                          {isAr ? sec.bodyAr : sec.bodyEn}
                        </p>
                        {(isAr ? sec.bulletsAr : sec.bulletsEn)?.length ? (
                          <ul className="list-disc ps-6 space-y-1.5 text-ink-muted">
                            {(isAr ? sec.bulletsAr! : sec.bulletsEn!).map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        ) : null}
                        {sec.citationIds?.length ? (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {sec.citationIds.map((rid) => {
                              const refObj = REFERENCES_DB.find((r) => r.id === rid);
                              return (
                                <button
                                  key={rid}
                                  type="button"
                                  onClick={() => onOpenReference(rid)}
                                  title={refObj ? (isAr ? refObj.titleAr : refObj.titleEn) : rid}
                                  className="font-id text-[10px] px-2 py-0.5 rounded border border-line bg-surface hover:border-forest text-olive hover:text-forest cursor-pointer"
                                >
                                  {rid}
                                </button>
                              );
                            })}
                          </div>
                        ) : null}
                      </section>
                    ))}

                    {/* Linked Internal Scholar Works (ZERO external exits) */}
                    {activeFull.linkedWorkIds?.length ? (
                      <div className="pt-4 border-t border-line space-y-2">
                        <h3 className="text-xs font-semibold text-forest">
                          {isAr ? 'مراجع مقروءة داخل مكتبة كبار العلماء بالمنصة' : 'Readable Inside Scholar Library'}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {activeFull.linkedWorkIds.map((wid) => {
                            const w = WORK_BY_ID[wid];
                            if (!w) return null;
                            return (
                              <button
                                key={wid}
                                type="button"
                                onClick={() => onOpenWork(wid)}
                                className="px-2.5 py-1.5 rounded-md border border-line bg-surface hover:border-forest text-xs text-ink flex items-center gap-1.5 cursor-pointer"
                              >
                                <BookOpen className="w-3 h-3 text-forest" />
                                <span>{isAr ? w.titleAr : w.titleEn}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}

                    {/* Misconceptions & FAQs */}
                    {(isAr ? activeFull.misconceptionsAr : activeFull.misconceptionsEn).length > 0 && (
                      <div className="p-4 rounded-lg bg-surface border border-line space-y-2">
                        <h3 className="text-sm font-bold text-ink">
                          {isAr ? 'مفاهيم خاطئة شائعة' : 'Common Misconceptions'}
                        </h3>
                        <ul className="list-disc ps-5 space-y-1 text-sm text-ink-muted">
                          {(isAr ? activeFull.misconceptionsAr : activeFull.misconceptionsEn).map((m, i) => (
                            <li key={i}>{m}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(isAr ? activeFull.faqsAr : activeFull.faqsEn).length > 0 && (
                      <div className="space-y-2 pt-2">
                        <h3 className="text-sm font-bold text-ink">
                          {isAr ? 'أسئلة شائعة' : 'Frequently Asked Questions'}
                        </h3>
                        {(isAr ? activeFull.faqsAr : activeFull.faqsEn).map((f, i) => (
                          <div key={i} className="p-3 rounded-md border border-line bg-paper space-y-1">
                            <div className="text-sm font-semibold text-forest">{f.q}</div>
                            <div className="text-sm text-ink-muted">{f.a}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Internal Related Article Links */}
                    {activeArticle.relatedIds.length > 0 && (
                      <div className="pt-4 border-t border-line space-y-2">
                        <h3 className="text-xs font-semibold text-ink-subtle">
                          {isAr ? 'صفحات مرتبطة داخل الموسوعة' : 'Related Internal Entries'}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {activeArticle.relatedIds.map((relId) => {
                            const rel = ARTICLE_BY_ID[relId];
                            if (!rel) return null;
                            const targetInVol = flatPages.find((p) => p.article.id === relId);
                            return (
                              <button
                                key={relId}
                                type="button"
                                onClick={() => {
                                  if (targetInVol) setPageNumber(targetInVol.pageNumber);
                                  else {
                                    onChangeVolume(rel.volumeId);
                                    const b = BOOK_BY_ID[rel.bookId];
                                    if (b) setExpandedBookId(b.id);
                                  }
                                }}
                                className="px-2.5 py-1 rounded border border-line text-xs text-ink-muted hover:text-forest hover:border-forest cursor-pointer"
                              >
                                <span className="font-id text-[10px] text-olive me-1">{rel.id}</span>
                                {isAr ? rel.titleAr : rel.titleEn}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-10 space-y-4">
                    <p className="text-base text-ink-muted leading-relaxed">
                      {isAr ? activeArticle.summaryAr : activeArticle.summaryEn}
                    </p>
                    <div className="p-4 rounded-lg bg-surface border border-line text-xs text-ink-muted leading-relaxed">
                      {isAr
                        ? 'هذه الصفحة مدرجة حاليًا كعنوان هيكلي مخطَّط ضمن الخريطة الموسوعية ولم يُؤلف متنها التفصيلي بعد. نعرضها بشفافية كاملة دون احتسابها كصفحة مؤلَّفة.'
                        : 'This entry is currently a planned blueprint item awaiting full authoring. It is transparently excluded from authored page counts.'}
                    </div>
                  </div>
                )}

                {/* Running book footer with stable page number */}
                <div className="pt-6 mt-6 border-t border-line flex items-center justify-between text-[11px] text-ink-subtle">
                  <span>{isAr ? volume.titleAr : volume.titleEn}</span>
                  <span className="tabular-nums font-medium text-forest">
                    {isAr ? `ص ${pageNumber} / ${totalPages}` : `p. ${pageNumber} / ${totalPages}`}
                  </span>
                </div>
              </article>
            ) : null}
          </div>
        </div>

        {/* Personal Notes & Highlights Drawer (localStorage, private) */}
        {notesOpen && activeArticle && (
          <aside className="absolute md:relative inset-y-0 end-0 z-30 w-80 max-w-[90vw] bg-surface border-s border-line flex flex-col shrink-0 shadow-lg md:shadow-none">
            <div className="p-3.5 border-b border-line flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold text-forest">
                  {isAr ? 'ملاحظاتي وتظليلاتي (محلي فقط)' : 'My Notes & Highlights (Local)'}
                </h3>
                <p className="text-[10px] text-ink-subtle">
                  {isAr ? 'محفوظة في هذا المتصفح فقط دون مزامنة سحابية' : 'Saved privately in this browser only'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNotesOpen(false)}
                className="p-1 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-5">
              {/* Add / Edit Note */}
              <form onSubmit={handleSaveNote} className="space-y-2 p-3 rounded-lg bg-paper border border-line">
                <div className="text-xs font-semibold text-ink flex items-center gap-1.5">
                  <NotebookPen className="w-3.5 h-3.5 text-forest" />
                  <span>{editingNoteId ? (isAr ? 'تعديل الملاحظة' : 'Edit Note') : isAr ? 'إضافة ملاحظة شخصية' : 'Add Note'}</span>
                </div>
                <input
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder={isAr ? 'عنوان مختصر (اختياري)' : 'Short title (optional)'}
                  className="w-full px-2.5 py-1.5 rounded border border-line bg-canvas text-xs text-ink"
                />
                <textarea
                  rows={3}
                  value={noteBody}
                  onChange={(e) => setNoteBody(e.target.value)}
                  placeholder={isAr ? 'دوّن فكرتك أو سؤالك حول هذه الصفحة...' : 'Write your personal note...'}
                  className="w-full px-2.5 py-1.5 rounded border border-line bg-canvas text-xs text-ink resize-none"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-1.5 rounded bg-forest text-accent-fg text-xs font-medium cursor-pointer"
                  >
                    {editingNoteId ? (isAr ? 'حفظ التعديل' : 'Save') : isAr ? 'حفظ الملاحظة' : 'Save Note'}
                  </button>
                  {editingNoteId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNoteId(null);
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

              {/* Saved Notes List */}
              <div className="space-y-2">
                {notes.map((n) => (
                  <div key={n.id} className="p-2.5 rounded-md bg-paper border border-line space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs font-semibold text-forest">{n.title}</div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoteId(n.id);
                            setNoteTitle(n.title);
                            setNoteBody(n.body);
                          }}
                          className="text-[10px] text-olive hover:underline cursor-pointer"
                        >
                          {isAr ? 'تعديل' : 'Edit'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteNote(n.id);
                            setNotes(getNotesForTarget('article', activeArticle.id));
                          }}
                          className="text-ink-subtle hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-ink-muted whitespace-pre-wrap">{n.body}</p>
                    {n.locationLabel && <div className="text-[10px] text-ink-subtle">{n.locationLabel}</div>}
                  </div>
                ))}
              </div>

              {/* Add Highlight Excerpt */}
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
                  className="w-full px-2.5 py-1.5 rounded border border-line bg-canvas text-xs text-ink resize-none"
                />
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {(['amber', 'emerald', 'sky'] as const).map((c) => (
                      <button
                        key={c}
                        type="button"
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

              <div className="space-y-2">
                {highlights.map((h) => (
                  <div
                    key={h.id}
                    className={`p-2.5 rounded-md border text-xs flex items-start justify-between gap-2 ${
                      h.color === 'amber'
                        ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
                        : h.color === 'emerald'
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                          : 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-800'
                    }`}
                  >
                    <p className="text-ink leading-relaxed">{h.excerpt}</p>
                    <button
                      type="button"
                      onClick={() => {
                        deleteHighlight(h.id);
                        setHighlights(getHighlightsForTarget('article', activeArticle.id));
                      }}
                      className="text-ink-subtle hover:text-red-600 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Bottom Page Navigation Bar */}
      <div className="h-14 px-3 sm:px-6 border-t border-line bg-paper flex items-center justify-between gap-3 shrink-0">
        <button
          type="button"
          disabled={pageNumber === 0}
          onClick={() => setPageNumber((p) => Math.max(0, p - 1))}
          className="h-9 px-3 rounded-md border border-line text-xs font-medium flex items-center gap-1.5 hover:bg-surface disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <PrevIcon className="w-4 h-4" />
          <span>{isAr ? 'السابقة' : 'Previous'}</span>
        </button>

        <form onSubmit={handleJump} className="flex items-center gap-2 text-xs text-ink-muted">
          <span className="hidden sm:inline">{isAr ? 'انتقل إلى ص' : 'Go to p.'}</span>
          <input
            type="number"
            min={0}
            max={totalPages}
            value={jumpInput}
            onChange={(e) => setJumpInput(e.target.value)}
            placeholder="0"
            className="w-14 h-8 px-2 rounded border border-line bg-canvas text-center text-xs tabular-nums text-ink"
          />
          <span className="tabular-nums">/ {totalPages}</span>
          <span className="hidden md:inline text-[11px] text-ink-subtle tabular-nums">({progressPct}%)</span>
        </form>

        <button
          type="button"
          disabled={pageNumber >= totalPages}
          onClick={() => setPageNumber((p) => Math.min(totalPages, p + 1))}
          className="h-9 px-3 rounded-md bg-forest text-accent-fg text-xs font-medium flex items-center gap-1.5 hover:opacity-90 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <span>{isAr ? 'التالية' : 'Next'}</span>
          <NextIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
