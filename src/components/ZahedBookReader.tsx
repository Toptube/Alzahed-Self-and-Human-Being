import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  List,
  NotebookPen,
  Search,
  X,
  ArrowLeft,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { ArticleBlueprint, Direction, LanguageCode } from '../types/encyclopedia';
import { ARTICLE_BY_ID, VOLUME_BY_ID, VOLUMES } from '../data/volumes';
import { SAMPLE_ARTICLES } from '../data/articles';
import { REFERENCES_DB } from '../data/references';
import { WORK_BY_ID } from '../data/scholars';
import {
  getHighlightsForTarget,
  getNotesForTarget,
  getReaderFontSize,
  getZahedBookPosition,
  normalizeArabicText,
  READER_STORAGE_EVENT,
  ReaderFontSize,
  saveReaderFontSize,
  saveZahedBookPosition,
} from '../utils/readerStorage';
import {
  cleanVolumeTitle,
  formatCompactFraction,
  formatFullVolumeDisplay,
  formatInteger,
  formatNumber,
  formatPaginationText,
  formatPercent,
  formatReaderEntryStatus,
  formatReferenceShortTitle,
  formatShortPage,
  formatSourceClassLabel,
  formatVolumeLabel,
  sanitizeEditorialHeading,
  sanitizeProseForReader,
} from '../utils/editorialPresenter';
import { UnifiedNotesDrawer } from './UnifiedNotesDrawer';
import { useBodyScrollLock } from '../utils/scrollHelpers';
import { UI_STRINGS } from '../data/i18n';
import { shouldShowClinicalSafetyBanner } from '../utils/safetyPolicy';

interface ZahedBookReaderProps {
  volumeId: string;
  initialArticleId?: string | null;
  lang: LanguageCode;
  dir: Direction;
  bookmarks: string[];
  onToggleBookmark: (articleId: string) => void;
  onClose: () => void;
  onChangeVolume: (volumeId: string, articleId?: string | null) => void;
  onOpenScholar: (scholarId: string) => void;
  onOpenWork: (workId: string) => void;
  onOpenReference: (refId: string) => void;
  /** Optional inline rendering flag used exclusively by automated SSR verification tests. */
  renderInline?: boolean;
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
  onOpenScholar: _onOpenScholar,
  onOpenWork,
  onOpenReference,
  renderInline = false,
}) => {
  const isAr = lang === 'ar';
  const volume = VOLUME_BY_ID[volumeId] || VOLUMES[0];
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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
  const [fontSize, setFontSize] = useState<ReaderFontSize>(() => getReaderFontSize());
  const [noteBadgeCount, setNoteBadgeCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useBodyScrollLock(true);

  const activePage = pageNumber > 0 ? flatPages[pageNumber - 1] : null;
  const activeArticle = activePage?.article || null;
  const activeFull = activeArticle ? SAMPLE_ARTICLES[activeArticle.id] : null;
  const showClinicalSafety = activeArticle
    ? shouldShowClinicalSafetyBanner(activeArticle.id, Boolean(activeFull))
    : false;
  const safetyStrings = UI_STRINGS[lang].misc;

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
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    if (pageNumber > 0 && activeArticle) {
      saveZahedBookPosition({
        volumeId: volume.id,
        pageNumber,
        articleId: activeArticle.id,
      });
      setExpandedBookId(activeArticle.bookId);
    }
    setJumpInput(pageNumber === 0 ? '' : String(pageNumber));
  }, [volume.id, pageNumber, activeArticle]);

  useEffect(() => {
    const refreshCounts = () => {
      if (activeArticle) {
        setNoteBadgeCount(
          getNotesForTarget('article', activeArticle.id).length +
            getHighlightsForTarget('article', activeArticle.id).length
        );
      } else {
        setNoteBadgeCount(0);
      }
    };
    refreshCounts();
    window.addEventListener(READER_STORAGE_EVENT, refreshCounts);
    window.addEventListener('storage', refreshCounts);
    return () => {
      window.removeEventListener(READER_STORAGE_EVENT, refreshCounts);
      window.removeEventListener('storage', refreshCounts);
    };
  }, [activeArticle]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (notesOpen) {
          setNotesOpen(false);
        } else if (tocOpen && typeof window !== 'undefined' && window.innerWidth < 768) {
          setTocOpen(false);
        } else {
          onClose();
        }
        return;
      }
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') {
        return;
      }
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
  }, [dir, totalPages, onClose, notesOpen, tocOpen]);

  const progressPct = totalPages === 0 ? 0 : Math.round((pageNumber / totalPages) * 100);

  const fontClass =
    fontSize === 'sm'
      ? 'text-[15px] leading-[1.85]'
      : fontSize === 'lg'
        ? 'text-[19px] leading-[2.05]'
        : fontSize === 'xl'
          ? 'text-[21px] leading-[2.1]'
          : 'text-[17px] leading-[1.95]';

  const handleSetFont = (next: ReaderFontSize) => {
    setFontSize(next);
    saveReaderFontSize(next);
  };

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = jumpInput
      .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
      .trim();
    const num = parseInt(normalized, 10);
    if (!Number.isNaN(num) && num >= 0 && num <= totalPages) {
      setPageNumber(num);
    }
  };

  const inBookMatches = useMemo(() => {
    const q = normalizeArabicText(inBookSearch);
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return flatPages
      .filter((p) => {
        const full = SAMPLE_ARTICLES[p.article.id];
        const hay = normalizeArabicText(
          [
            p.article.titleAr,
            p.article.titleEn,
            p.article.summaryAr,
            p.article.summaryEn,
            ...(full ? full.sections.map((s) => `${s.headingAr} ${s.bodyAr} ${s.headingEn} ${s.bodyEn}`) : []),
          ].join(' ')
        );
        return tokens.every((tok) => hay.includes(tok));
      })
      .slice(0, 16);
  }, [flatPages, inBookSearch]);

  const savedPosition = getZahedBookPosition(volume.id);
  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  const isBookmarked = activeArticle ? bookmarks.includes(activeArticle.id) : false;
  const volumeLabel = formatVolumeLabel(volume.id, lang);
  const cleanVolTitle = cleanVolumeTitle(isAr ? volume.titleAr : volume.titleEn, volume.id, lang);

  const readerNode = (
    <div
      dir={dir}
      className="fixed inset-0 h-[100dvh] z-[70] bg-canvas text-ink flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? `قارئ الكتاب — ${formatFullVolumeDisplay(volume.id, 'ar')}` : `Book Reader — ${formatFullVolumeDisplay(volume.id, 'en')}`}
    >
      {/* Top Calm Reader Toolbar */}
      <div className="h-14 px-3 sm:px-5 border-b border-line bg-paper flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-2.5 rounded-md border border-line hover:bg-surface flex items-center gap-1.5 text-xs font-medium text-ink shrink-0 cursor-pointer"
          >
            <BackIcon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isAr ? 'العودة للفهرس' : 'Return'}</span>
          </button>

          <button
            type="button"
            onClick={() => setTocOpen((o) => !o)}
            className={`h-9 px-2.5 rounded-md border flex items-center gap-1.5 text-xs font-medium shrink-0 cursor-pointer ${
              tocOpen ? 'border-forest bg-olive-tint text-forest' : 'border-line text-ink hover:bg-surface'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{isAr ? 'فهرس الكتاب' : 'Contents'}</span>
          </button>

          <select
            value={volume.id}
            onChange={(e) => onChangeVolume(e.target.value)}
            aria-label={isAr ? 'اختيار المجلد' : 'Select volume'}
            className="h-9 px-2.5 rounded-md border border-line bg-paper text-xs font-medium text-forest max-w-[175px] sm:max-w-[270px] truncate cursor-pointer"
          >
            {VOLUMES.map((v) => (
              <option key={v.id} value={v.id}>
                {formatVolumeLabel(v.id, lang)} — {cleanVolumeTitle(isAr ? v.titleAr : v.titleEn, v.id, lang)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Localized Font Size Controls */}
          <div className="hidden sm:flex items-center rounded-md border border-line overflow-hidden text-[11px]">
            {(['sm', 'base', 'lg', 'xl'] as ReaderFontSize[]).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => handleSetFont(sz)}
                aria-label={
                  isAr
                    ? sz === 'sm' ? 'خط صغير' : sz === 'base' ? 'خط عادي' : sz === 'lg' ? 'خط كبير' : 'خط أكبر'
                    : `Font size ${sz}`
                }
                className={`px-2 py-1.5 cursor-pointer ${
                  fontSize === sz ? 'bg-olive-tint text-forest font-semibold' : 'text-ink-muted hover:bg-surface'
                }`}
              >
                {isAr
                  ? sz === 'sm' ? 'أ-' : sz === 'base' ? 'أ' : sz === 'lg' ? 'أ+' : 'أ++'
                  : sz === 'sm' ? 'A-' : sz === 'base' ? 'A' : sz === 'lg' ? 'A+' : 'XL'}
              </button>
            ))}
          </div>

          {activeArticle && (
            <button
              type="button"
              onClick={() => onToggleBookmark(activeArticle.id)}
              title={isAr ? 'حفظ إشارة مرجعية' : 'Save bookmark'}
              className={`w-9 h-9 rounded-md border flex items-center justify-center cursor-pointer ${
                isBookmarked ? 'border-forest bg-olive-tint text-forest' : 'border-line text-ink-muted hover:text-ink'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
          )}

          <button
            type="button"
            onClick={() => setNotesOpen((o) => !o)}
            title={isAr ? 'ملاحظاتي وتظليلاتي' : 'Notes & Highlights'}
            className={`h-9 px-2.5 rounded-md border flex items-center gap-1.5 text-xs cursor-pointer ${
              notesOpen ? 'border-forest bg-olive-tint text-forest font-medium' : 'border-line text-ink-muted hover:text-ink'
            }`}
          >
            <NotebookPen className="w-3.5 h-3.5" />
            {noteBadgeCount > 0 && (
              <span className="hidden sm:inline">{formatNumber(noteBadgeCount, lang)}</span>
            )}
          </button>
        </div>
      </div>

      {/* Subtle Progress Line */}
      <div className="h-0.5 bg-line shrink-0">
        <div
          className="h-full bg-forest transition-[width] duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main Body */}
      <div className="flex-1 min-h-0 flex relative overflow-hidden">
        {/* Backdrop on small screens when TOC open */}
        {tocOpen && (
          <div
            className="absolute inset-0 z-20 bg-black/25 md:hidden"
            onClick={() => setTocOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Collapsible Book Table of Contents */}
        {tocOpen && (
          <aside className="absolute md:relative inset-y-0 start-0 z-30 w-80 max-w-[88vw] bg-surface border-e border-line flex flex-col shrink-0 shadow-lg md:shadow-none">
            <div className="p-3.5 border-b border-line space-y-2.5 shrink-0">
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold text-forest">
                  {isAr ? 'فهرس المجلد' : 'Volume Contents'}
                </div>
                <button
                  type="button"
                  onClick={() => setTocOpen(false)}
                  aria-label={isAr ? 'إغلاق الفهرس' : 'Close contents'}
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

            <div className="flex-1 overflow-y-auto overscroll-contain p-3 space-y-1.5">
              {inBookSearch.trim() ? (
                inBookMatches.length === 0 ? (
                  <p className="text-xs text-ink-subtle p-2">
                    {isAr ? 'لا توجد نتائج مطابقة داخل هذا المجلد.' : 'No matches in this volume.'}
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
                      className="w-full p-2.5 rounded-md text-start hover:bg-paper border border-transparent hover:border-line cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] text-olive">
                        <span className="truncate">{isAr ? m.bookTitleAr : m.bookTitleEn}</span>
                        <span className="shrink-0">{formatShortPage(m.pageNumber, lang)}</span>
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
                    <span>{isAr ? 'غلاف المجلد' : 'Volume Cover'}</span>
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
                          aria-expanded={isOpen}
                          className="w-full px-3 py-2.5 text-start flex items-start justify-between gap-2 hover:bg-paper cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-ink leading-snug">
                              {isAr ? book.titleAr : book.titleEn}
                            </div>
                            <div className="text-[10px] text-ink-subtle mt-0.5">
                              {bookAuthored > 0
                                ? isAr
                                  ? `${formatCompactFraction(bookAuthored, bookPages.length, 'ar')} موضوعًا متاحًا`
                                  : `${bookAuthored} of ${bookPages.length} available`
                                : isAr
                                  ? `${formatNumber(bookPages.length, 'ar')} موضوعًا مخططًا`
                                  : `${bookPages.length} planned topics`}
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
                                      : authored
                                        ? 'text-ink-muted hover:text-ink hover:bg-surface'
                                        : 'text-ink-subtle hover:text-ink hover:bg-surface'
                                  }`}
                                >
                                  <span className="line-clamp-1">
                                    {isAr ? bp.article.titleAr : bp.article.titleEn}
                                  </span>
                                  <span className="text-[10px] text-ink-subtle shrink-0">
                                    {formatNumber(bp.pageNumber, lang)}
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
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto overscroll-contain px-3 sm:px-8 py-5 sm:py-10">
          <div className="max-w-[760px] mx-auto bg-paper border border-line rounded-xl shadow-sm p-6 sm:p-10 md:p-12 min-h-[70vh] flex flex-col justify-between">
            {pageNumber === 0 ? (
              /* --- DIGNIFIED BOOK COVER PAGE --- */
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8 sm:py-12 space-y-6">
                <div className="text-xs font-medium text-olive">
                  {isAr ? 'موسوعة النفس والإنسان في الإسلام — الزاهد' : 'Human & Psychology Encyclopedia in Islam'}
                </div>
                <div className="font-editorial text-2xl sm:text-3xl font-bold text-olive">
                  {volumeLabel}
                </div>
                <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-forest max-w-xl leading-snug">
                  {cleanVolTitle}
                </h1>
                <p className="text-sm sm:text-base text-ink-muted max-w-lg leading-[1.95]">
                  {sanitizeProseForReader(isAr ? volume.descriptionAr : volume.descriptionEn, lang)}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl pt-5 border-t border-line">
                  <div className="p-3 rounded-lg bg-surface">
                    <div className="text-lg font-bold text-forest">{formatNumber(volume.books.length, lang)}</div>
                    <div className="text-[11px] text-ink-subtle">{isAr ? 'كتب' : 'Books'}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-surface">
                    <div className="text-lg font-bold text-forest">{formatNumber(totalPages, lang)}</div>
                    <div className="text-[11px] text-ink-subtle">{isAr ? 'موضوعًا' : 'Topics'}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-surface">
                    <div className="text-lg font-bold text-forest">
                      {formatNumber(authoredCount, lang)}
                    </div>
                    <div className="text-[11px] text-ink-subtle">{isAr ? 'متاح للقراءة' : 'Readable'}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-surface">
                    <div className="text-lg font-bold text-forest">
                      {formatInteger(volumeWordCountAr, lang)}
                    </div>
                    <div className="text-[11px] text-ink-subtle">{isAr ? 'كلمة' : 'Arabic words'}</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setPageNumber(1)}
                    className="px-6 py-2.5 rounded-md bg-forest text-accent-fg text-sm font-medium flex items-center gap-2 hover:opacity-90 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{isAr ? 'ابدأ القراءة' : 'Start Reading'}</span>
                  </button>
                  {savedPosition && savedPosition.pageNumber > 1 && (
                    <button
                      type="button"
                      onClick={() => setPageNumber(savedPosition.pageNumber)}
                      className="px-5 py-2.5 rounded-md border border-line-strong text-sm text-ink hover:bg-surface cursor-pointer"
                    >
                      {isAr
                        ? `متابعة من الصفحة ${formatNumber(savedPosition.pageNumber, 'ar')}`
                        : `Resume at Page ${savedPosition.pageNumber}`}
                    </button>
                  )}
                </div>

                <p className="text-[11px] text-ink-subtle max-w-md pt-4 leading-relaxed">
                  {isAr
                    ? 'النصوص المعروضة أُعدّت تحريريًا بعناية، وتُراجَع علميًا وشرعيًا باستمرار قبل الاعتماد الطباعي النهائي.'
                    : 'Texts presented here are carefully edited and remain subject to ongoing specialist review prior to final print certification.'}
                </p>
              </div>
            ) : activeArticle ? (
              /* --- CALM BOOK CONTENT PAGE --- */
              <article className="space-y-7">
                <header className="border-b border-line pb-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
                    <span>
                      {volumeLabel} · {isAr ? activePage?.bookTitleAr : activePage?.bookTitleEn}
                    </span>
                    <span dir={dir} className="text-olive font-medium">
                      <bdi>{formatPaginationText(pageNumber, totalPages, lang)}</bdi>
                    </span>
                  </div>
                  <h1 className="font-editorial text-2xl sm:text-3xl md:text-[2.1rem] font-bold text-forest leading-snug">
                    {isAr ? activeArticle.titleAr : activeArticle.titleEn}
                  </h1>
                  {activeArticle.chapterTitleAr && (
                    <p className="text-xs text-ink-subtle">
                      {sanitizeEditorialHeading(
                        isAr ? activeArticle.chapterTitleAr : activeArticle.chapterTitleEn || '',
                        lang
                      )}
                    </p>
                  )}
                </header>

                {showClinicalSafety && (
                  <aside
                    role="note"
                    aria-label={safetyStrings.clinicalSafetyTitle}
                    data-clinical-safety-banner="high_sensitivity"
                    dir={dir}
                    className="p-4 sm:p-5 rounded-md bg-olive-tint border border-forest/20 border-s-4 border-s-forest text-start"
                  >
                    <div className="flex items-start gap-3">
                      <ShieldAlert
                        className="w-5 h-5 text-forest shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1 min-w-0">
                        <p className="text-sm font-semibold text-forest leading-snug">
                          {safetyStrings.clinicalSafetyTitle}
                        </p>
                        <p className="text-[0.92rem] text-ink-muted leading-[1.85]">
                          {safetyStrings.clinicalSafetyBody}
                        </p>
                      </div>
                    </div>
                  </aside>
                )}

                {activeFull ? (
                  <div className={`space-y-7 text-ink ${fontClass}`}>
                    {activeFull.sections.map((sec) => {
                      const cleanHeading = sanitizeEditorialHeading(
                        isAr ? sec.headingAr : sec.headingEn,
                        lang
                      );
                      const cleanBody = sanitizeProseForReader(
                        isAr ? sec.bodyAr : sec.bodyEn,
                        lang
                      );
                      const rawBullets = isAr ? sec.bulletsAr : sec.bulletsEn;
                      const cleanBullets = rawBullets
                        ? rawBullets.map((b) => sanitizeProseForReader(b, lang))
                        : null;

                      return (
                        <section key={sec.key} className="space-y-3">
                          <h2 className="font-editorial text-xl sm:text-[1.4rem] font-bold text-ink leading-snug">
                            {cleanHeading}
                          </h2>
                          {sec.epistemicTag && (
                            <p className="text-[11px] text-olive">
                              {formatSourceClassLabel(sec.epistemicTag, lang)}
                            </p>
                          )}
                          <p className="text-ink-muted leading-inherit max-w-[68ch]">
                            {cleanBody}
                          </p>
                          {cleanBullets && cleanBullets.length > 0 && (
                            <ul className="list-disc ps-6 space-y-2 text-ink-muted max-w-[68ch]">
                              {cleanBullets.map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                          )}
                          {sec.citationIds && sec.citationIds.length > 0 && (
                            <div className="pt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-subtle">
                              <span className="font-medium">{isAr ? 'المصادر:' : 'Sources:'}</span>
                              {sec.citationIds.map((rid) => {
                                const refObj = REFERENCES_DB.find((r) => r.id === rid);
                                if (!refObj) return null;
                                return (
                                  <button
                                    key={rid}
                                    type="button"
                                    onClick={() => onOpenReference(rid)}
                                    className="text-olive hover:text-forest hover:underline underline-offset-4 cursor-pointer text-start"
                                  >
                                    {formatReferenceShortTitle(rid, lang)}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </section>
                      );
                    })}

                    {/* Linked Scholar Library Works */}
                    {activeFull.linkedWorkIds?.length ? (
                      <div className="pt-5 border-t border-line space-y-2.5">
                        <h3 className="text-xs font-semibold text-forest">
                          {isAr ? 'من مكتبة كبار العلماء ذات الصلة' : 'From the Scholar Library'}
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
                                className="px-3 py-1.5 rounded-md border border-line bg-surface hover:border-forest text-xs text-ink flex items-center gap-1.5 cursor-pointer"
                              >
                                <BookOpen className="w-3.5 h-3.5 text-forest shrink-0" />
                                <span>{isAr ? w.titleAr : w.titleEn}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}

                    {/* Misconceptions */}
                    {(isAr ? activeFull.misconceptionsAr : activeFull.misconceptionsEn).length > 0 && (
                      <div className="p-5 rounded-lg bg-surface border border-line space-y-2.5">
                        <h3 className="text-sm font-bold text-ink">
                          {isAr ? 'مفاهيم خاطئة ينبغي تصحيحها' : 'Common Misconceptions'}
                        </h3>
                        <ul className="list-disc ps-5 space-y-1.5 text-sm text-ink-muted leading-relaxed">
                          {(isAr ? activeFull.misconceptionsAr : activeFull.misconceptionsEn).map((m, i) => (
                            <li key={i}>{sanitizeProseForReader(m, lang)}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* FAQs */}
                    {(isAr ? activeFull.faqsAr : activeFull.faqsEn).length > 0 && (
                      <div className="space-y-3 pt-2">
                        <h3 className="text-sm font-bold text-ink">
                          {isAr ? 'تساؤلات شائعة' : 'Frequently Asked Questions'}
                        </h3>
                        {(isAr ? activeFull.faqsAr : activeFull.faqsEn).map((f, i) => (
                          <div key={i} className="p-4 rounded-md border border-line bg-surface/40 space-y-1.5">
                            <div className="text-sm font-semibold text-forest">
                              {sanitizeProseForReader(f.q, lang)}
                            </div>
                            <div className="text-sm text-ink-muted leading-relaxed">
                              {sanitizeProseForReader(f.a, lang)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Related Entries — Human Titles Only */}
                    {activeArticle.relatedIds.length > 0 && (
                      <div className="pt-5 border-t border-line space-y-2.5">
                        <h3 className="text-xs font-semibold text-ink-subtle">
                          {isAr ? 'موضوعات مرتبطة' : 'Related Topics'}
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
                                  else onChangeVolume(rel.volumeId, rel.id);
                                }}
                                className="px-3 py-1.5 rounded border border-line text-xs text-ink-muted hover:text-forest hover:border-forest cursor-pointer"
                              >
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
                    <p className="text-base text-ink-muted leading-[1.95]">
                      {sanitizeProseForReader(isAr ? activeArticle.summaryAr : activeArticle.summaryEn, lang)}
                    </p>
                    <div className="p-4 rounded-lg bg-surface border border-line text-xs text-ink-muted leading-relaxed">
                      {formatReaderEntryStatus(activeArticle.status, false, lang)} —{' '}
                      {isAr
                        ? 'هذا العنوان مدرج ضمن خطة الموسوعة ولم يُكتَب متنه الكامل بعد.'
                        : 'This topic is scheduled in the encyclopedia outline and its full essay has not been written yet.'}
                    </div>
                  </div>
                )}

                {/* Running Book Footer */}
                <div className="pt-6 mt-6 border-t border-line flex items-center justify-between gap-2 text-[11px] text-ink-subtle">
                  <span className="truncate">{formatFullVolumeDisplay(volume.id, lang)}</span>
                  <span dir={dir} className="font-medium text-forest shrink-0">
                    <bdi>{formatPaginationText(pageNumber, totalPages, lang)}</bdi>
                  </span>
                </div>
              </article>
            ) : null}
          </div>
        </div>

        {/* Unified Notes & Highlights Drawer */}
        {notesOpen && (
          <>
            <div
              className="absolute inset-0 z-40 bg-black/30 md:hidden"
              onClick={() => setNotesOpen(false)}
              aria-hidden="true"
            />
            <UnifiedNotesDrawer
              open={notesOpen}
              lang={lang}
              targetType="article"
              targetId={activeArticle?.id || `${volume.id}.COVER`}
              targetTitle={
                activeArticle
                  ? isAr ? activeArticle.titleAr : activeArticle.titleEn
                  : formatFullVolumeDisplay(volume.id, lang)
              }
              volumeId={volume.id}
              locationLabel={
                activeArticle
                  ? formatShortPage(pageNumber, lang)
                  : isAr ? 'غلاف المجلد' : 'Cover'
              }
              bookmarks={bookmarks}
              onClose={() => setNotesOpen(false)}
              onJumpToArticle={(aid) => {
                const targetInVol = flatPages.find((p) => p.article.id === aid);
                if (targetInVol) {
                  setPageNumber(targetInVol.pageNumber);
                } else {
                  const rel = ARTICLE_BY_ID[aid];
                  if (rel) onChangeVolume(rel.volumeId, rel.id);
                }
              }}
              onJumpToWork={(wid) => onOpenWork(wid)}
            />
          </>
        )}
      </div>

      {/* Bottom Book Navigation Bar — Consistent Bidi-Safe Pagination */}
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
          <span className="hidden sm:inline">{isAr ? 'صفحة' : 'Page'}</span>
          <input
            type="text"
            inputMode="numeric"
            value={isAr ? formatNumber(jumpInput, 'ar') : jumpInput}
            onChange={(e) => setJumpInput(e.target.value)}
            placeholder={isAr ? '٠' : '0'}
            aria-label={isAr ? 'رقم الصفحة' : 'Page number'}
            className="w-12 h-8 px-2 rounded border border-line bg-canvas text-center text-xs text-ink"
          />
          <span dir={dir}>
            <bdi>{isAr ? `من ${formatNumber(totalPages, 'ar')}` : `of ${totalPages}`}</bdi>
          </span>
          <span className="hidden md:inline text-[11px] text-ink-subtle">
            (<bdi>{formatPercent(progressPct, lang)}</bdi>)
          </span>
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

  if (renderInline) return readerNode;
  if (!mounted || typeof document === 'undefined') return null;
  return createPortal(readerNode, document.body);
};
