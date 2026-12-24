import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  List,
  NotebookPen,
  Search,
  Type,
  X,
} from 'lucide-react';
import {
  Direction,
  LanguageCode,
  LibraryBookContent,
  ScholarEntry,
  ScholarWorkEntry,
} from '../types/encyclopedia';
import { ARTICLE_BY_ID } from '../data/volumes';
import { REFERENCES_DB } from '../data/references';
import {
  formatWorkBookmarkId,
  getHighlightsForTarget,
  getLibraryBookPositionRecord,
  getNotesForTarget,
  getReaderFontSize,
  normalizeArabicText,
  READER_STORAGE_EVENT,
  ReaderFontSize,
  saveLibraryBookPositionRecord,
  saveReaderFontSize,
} from '../utils/readerStorage';
import {
  formatAvailabilityLabel,
  formatContentKindLabel,
  formatCopyrightLabel,
  formatNumber,
  formatPaginationText,
  formatReferenceShortTitle,
  sanitizeEditorialHeading,
  sanitizeProseForReader,
} from '../utils/editorialPresenter';
import { UnifiedNotesDrawer } from './UnifiedNotesDrawer';
import { forceScrollTop, useBodyScrollLock } from '../utils/scrollHelpers';

const FONT_SIZE_CLASS: Record<ReaderFontSize, string> = {
  sm: 'text-[0.94rem] leading-[1.88]',
  base: 'text-[1.04rem] leading-[1.98]',
  lg: 'text-[1.16rem] leading-[2.05]',
  xl: 'text-[1.28rem] leading-[2.1]',
};

const FONT_SIZE_LABELS: Record<ReaderFontSize, { ar: string; en: string }> = {
  sm: { ar: 'أ-', en: 'S' },
  base: { ar: 'أ', en: 'M' },
  lg: { ar: 'أ+', en: 'L' },
  xl: { ar: 'أ++', en: 'XL' },
};

interface InternalBookReaderProps {
  book: LibraryBookContent;
  work: ScholarWorkEntry;
  scholar: ScholarEntry | undefined;
  lang: LanguageCode;
  dir: Direction;
  bookmarks: string[];
  initialChapterIdx?: number;
  initialPageIdx?: number;
  resumeSaved?: boolean;
  onToggleBookmark: (bookmarkId: string) => void;
  onBack: () => void;
  onBackToWork?: () => void;
  onOpenScholar?: (scholarId: string) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenWork?: (workId: string) => void;
  onOpenReferences: (refId?: string) => void;
}

interface FlattenedPage {
  chapterIdx: number;
  pageIdx: number;
  chapterTitleAr: string;
  chapterTitleEn: string;
  partLabelAr?: string;
  partLabelEn?: string;
  digitalLocation: number;
  headingAr: string;
  headingEn: string;
  bodyAr: string;
  bodyEn: string;
  contentType: string;
  textLang: 'ar' | 'en';
  quoteOriginalAr?: string;
  quoteNoteAr?: string;
  quoteNoteEn?: string;
  relatedArticleIds?: string[];
  citationRefIds?: string[];
}

export const InternalBookReader: React.FC<InternalBookReaderProps> = ({
  book,
  work,
  scholar,
  lang,
  dir,
  bookmarks,
  initialChapterIdx,
  initialPageIdx,
  resumeSaved = false,
  onToggleBookmark,
  onBack,
  onBackToWork,
  onOpenScholar,
  onOpenArticle,
  onOpenWork,
  onOpenReferences,
}) => {
  const isAr = lang === 'ar';

  const flattenedPages = useMemo<FlattenedPage[]>(() => {
    const items: FlattenedPage[] = [];
    book.chapters.forEach((ch, chapterIdx) => {
      ch.pages.forEach((p, pageIdx) => {
        items.push({
          chapterIdx,
          pageIdx,
          chapterTitleAr: ch.titleAr,
          chapterTitleEn: ch.titleEn,
          partLabelAr: ch.partLabelAr,
          partLabelEn: ch.partLabelEn,
          digitalLocation: p.digitalLocation,
          headingAr: p.headingAr,
          headingEn: p.headingEn,
          bodyAr: p.bodyAr,
          bodyEn: p.bodyEn,
          contentType: p.contentType,
          textLang: p.textLang,
          quoteOriginalAr: p.quoteOriginalAr,
          quoteNoteAr: p.quoteNoteAr,
          quoteNoteEn: p.quoteNoteEn,
          relatedArticleIds: p.relatedArticleIds,
          citationRefIds: p.citationRefIds,
        });
      });
    });
    return items;
  }, [book]);

  const resolveStartPosition = (
    targetBook: LibraryBookContent,
    cIdx?: number,
    pIdx?: number,
    shouldResume?: boolean
  ) => {
    if (
      typeof cIdx === 'number' &&
      typeof pIdx === 'number' &&
      targetBook.chapters[cIdx]?.pages[pIdx]
    ) {
      return { chapterIdx: cIdx, pageIdx: pIdx, restored: false };
    }
    if (shouldResume) {
      const stored = getLibraryBookPositionRecord(targetBook.workId);
      if (stored && targetBook.chapters[stored.chapterIdx]?.pages[stored.pageIdx]) {
        return {
          chapterIdx: stored.chapterIdx,
          pageIdx: stored.pageIdx,
          restored: stored.chapterIdx > 0 || stored.pageIdx > 0,
        };
      }
    }
    return { chapterIdx: 0, pageIdx: 0, restored: false };
  };

  const initialPos = useMemo(
    () => resolveStartPosition(book, initialChapterIdx, initialPageIdx, resumeSaved),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [book.workId, initialChapterIdx, initialPageIdx, resumeSaved]
  );

  const [chapterIdx, setChapterIdx] = useState(initialPos.chapterIdx);
  const [pageIdx, setPageIdx] = useState(initialPos.pageIdx);
  const [resumedBanner, setResumedBanner] = useState(initialPos.restored);
  const [fontSize, setFontSize] = useState<ReaderFontSize>(getReaderFontSize);
  // Mobile-friendly default: collapsed on narrow phones, open on desktop
  const [tocOpen, setTocOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [notesOpen, setNotesOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [noteBadgeCount, setNoteBadgeCount] = useState(
    () => getNotesForTarget('work', book.workId).length + getHighlightsForTarget('work', book.workId).length
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!notesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotesOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [notesOpen]);

  useBodyScrollLock(notesOpen);

  useEffect(() => {
    const refreshCounts = () => {
      setNoteBadgeCount(
        getNotesForTarget('work', book.workId).length + getHighlightsForTarget('work', book.workId).length
      );
    };
    refreshCounts();
    window.addEventListener(READER_STORAGE_EVENT, refreshCounts);
    window.addEventListener('storage', refreshCounts);
    return () => {
      window.removeEventListener(READER_STORAGE_EVENT, refreshCounts);
      window.removeEventListener('storage', refreshCounts);
    };
  }, [book.workId]);

  useEffect(() => {
    const resolved = resolveStartPosition(book, initialChapterIdx, initialPageIdx, resumeSaved);
    setChapterIdx(resolved.chapterIdx);
    setPageIdx(resolved.pageIdx);
    setResumedBanner(resolved.restored);
    setSearchQuery('');
    forceScrollTop();
  }, [book.workId, book.chapters, initialChapterIdx, initialPageIdx, resumeSaved]);

  const handleFontSize = (next: ReaderFontSize) => {
    setFontSize(next);
    saveReaderFontSize(next);
  };

  const workBookmarkId = formatWorkBookmarkId(book.workId);
  const isWorkBookmarked = bookmarks.includes(workBookmarkId);

  const currentChapter = book.chapters[chapterIdx] || book.chapters[0];
  const currentPage = currentChapter?.pages[pageIdx] || currentChapter?.pages[0];

  const flatIdx = useMemo(() => {
    const idx = flattenedPages.findIndex(
      (fp) => fp.chapterIdx === chapterIdx && fp.pageIdx === pageIdx
    );
    return idx >= 0 ? idx : 0;
  }, [flattenedPages, chapterIdx, pageIdx]);

  const totalPages = flattenedPages.length;
  const progressPct = totalPages > 0 ? Math.round(((flatIdx + 1) / totalPages) * 100) : 0;

  const bookWordCount = useMemo(
    () =>
      flattenedPages.reduce((sum, fp) => {
        const text = isAr ? fp.bodyAr : fp.bodyEn;
        return sum + text.trim().split(/\s+/).filter(Boolean).length;
      }, 0),
    [flattenedPages, isAr]
  );

  const activePageText = currentPage ? (isAr ? currentPage.bodyAr : currentPage.bodyEn) : '';
  const activePageWords = activePageText.trim().split(/\s+/).filter(Boolean).length;
  const activePageMinutes = Math.max(1, Math.round(activePageWords / (isAr ? 165 : 200)));
  const bookMinutes = Math.max(1, Math.round(bookWordCount / (isAr ? 165 : 200)));
  const nextFlatPage = flatIdx < totalPages - 1 ? flattenedPages[flatIdx + 1] : null;
  const nextEntersNewChapter = Boolean(nextFlatPage && nextFlatPage.chapterIdx !== chapterIdx);

  const jumpToFlatIndex = (idx: number) => {
    const target = flattenedPages[idx];
    if (!target) return;
    setChapterIdx(target.chapterIdx);
    setPageIdx(target.pageIdx);
    setResumedBanner(false);
    forceScrollTop();
  };

  const jumpToChapterPage = (cIdx: number, pIdx: number) => {
    setChapterIdx(cIdx);
    setPageIdx(pIdx);
    setResumedBanner(false);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) setTocOpen(false);
    forceScrollTop();
  };

  useEffect(() => {
    saveLibraryBookPositionRecord({
      workId: book.workId,
      chapterIdx,
      pageIdx,
      digitalLocation: currentPage?.digitalLocation,
    });
  }, [book.workId, chapterIdx, pageIdx, currentPage?.digitalLocation]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') {
        return;
      }
      if (e.key === 'ArrowRight') {
        if (dir === 'rtl' && flatIdx > 0) jumpToFlatIndex(flatIdx - 1);
        else if (dir === 'ltr' && flatIdx < totalPages - 1) jumpToFlatIndex(flatIdx + 1);
      }
      if (e.key === 'ArrowLeft') {
        if (dir === 'rtl' && flatIdx < totalPages - 1) jumpToFlatIndex(flatIdx + 1);
        else if (dir === 'ltr' && flatIdx > 0) jumpToFlatIndex(flatIdx - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dir, flatIdx, totalPages]);

  const searchResults = useMemo(() => {
    const q = normalizeArabicText(searchQuery);
    if (!q) return [];
    const results: {
      chapterIdx: number;
      pageIdx: number;
      digitalLocation: number;
      title: string;
      snippet: string;
    }[] = [];

    book.chapters.forEach((ch, cIdx) => {
      const chMatch =
        normalizeArabicText(ch.titleAr).includes(q) ||
        normalizeArabicText(ch.titleEn).includes(q) ||
        normalizeArabicText(ch.summaryAr).includes(q) ||
        normalizeArabicText(ch.summaryEn).includes(q);

      ch.pages.forEach((p, pIdx) => {
        const haystacks = [p.headingAr, p.headingEn, p.bodyAr, p.bodyEn, p.quoteOriginalAr || ''];
        const hitText = haystacks.find((h) => normalizeArabicText(h).includes(q));
        if (hitText || (chMatch && pIdx === 0)) {
          const sourceText =
            hitText || (isAr ? `${ch.summaryAr} — ${p.bodyAr}` : `${ch.summaryEn} — ${p.bodyEn}`);
          const pos = normalizeArabicText(sourceText).indexOf(q);
          const start = Math.max(0, pos - 40);
          const end = Math.min(sourceText.length, (pos >= 0 ? pos : 0) + q.length + 75);
          const snippet =
            (start > 0 ? '…' : '') + sourceText.slice(start, end) + (end < sourceText.length ? '…' : '');
          results.push({
            chapterIdx: cIdx,
            pageIdx: pIdx,
            digitalLocation: p.digitalLocation,
            title: sanitizeEditorialHeading(isAr ? p.headingAr : p.headingEn, lang),
            snippet: sanitizeProseForReader(snippet, lang),
          });
        }
      });
    });
    return results;
  }, [searchQuery, book, isAr, lang]);

  const contentTypeLabel = (ct: string) => {
    if (isAr) {
      if (ct === 'public_domain_excerpt') return 'مقتطف تراثي موثق';
      if (ct === 'bibliographic_note') return 'تعريف وسياق';
      if (ct === 'conceptual_analysis') return 'تحليل مفاهيمي';
      return 'دراسة تحليلية';
    }
    if (ct === 'public_domain_excerpt') return 'Curated Excerpt';
    if (ct === 'bibliographic_note') return 'Context & Overview';
    if (ct === 'conceptual_analysis') return 'Conceptual Analysis';
    return 'Analytical Study';
  };

  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const textDir: Direction = isAr ? 'rtl' : 'ltr';

  const pageRefObjects = useMemo(() => {
    const ids = currentPage?.citationRefIds || [book.refId];
    return ids
      .map((id) => REFERENCES_DB.find((r) => r.id === id))
      .filter((r): r is NonNullable<typeof r> => Boolean(r));
  }, [currentPage, book.refId]);

  const linkedBookArticles = useMemo(
    () =>
      book.linkedArticleIds
        .map((id) => ARTICLE_BY_ID[id])
        .filter((a): a is NonNullable<typeof a> => Boolean(a)),
    [book.linkedArticleIds]
  );

  const tocParts = useMemo(() => {
    const groups: {
      label: string;
      chapters: { chapterIdx: number; ch: (typeof book.chapters)[number] }[];
    }[] = [];
    book.chapters.forEach((ch, cIdx) => {
      const label =
        (isAr ? ch.partLabelAr : ch.partLabelEn) ||
        (isAr ? 'الفصول' : 'Chapters');
      const existing = groups.find((g) => g.label === label);
      if (existing) {
        existing.chapters.push({ chapterIdx: cIdx, ch });
      } else {
        groups.push({ label, chapters: [{ chapterIdx: cIdx, ch }] });
      }
    });
    return groups;
  }, [book.chapters, isAr]);

  return (
    <div className="zahed-enter max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-6">
      {/* Top Reader Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted min-w-0">
          <button
            type="button"
            onClick={onBackToWork || onBack}
            className="inline-flex items-center gap-1.5 text-forest font-medium hover:underline underline-offset-4 cursor-pointer shrink-0"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>
              {onBackToWork
                ? isAr ? 'العودة إلى صفحة الكتاب' : 'Back to Book'
                : isAr ? 'العودة إلى مكتبة كبار العلماء' : 'Back to Library'}
            </span>
          </button>
          {scholar && onOpenScholar && (
            <>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onOpenScholar(scholar.id)}
                className="hover:text-forest cursor-pointer truncate max-w-[160px]"
              >
                {isAr ? scholar.nameAr : scholar.nameEn}
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleBookmark(workBookmarkId)}
            title={isAr ? 'حفظ إشارة مرجعية' : 'Bookmark this work'}
            className={`h-9 px-3 rounded-md border text-xs inline-flex items-center gap-1.5 cursor-pointer ${
              isWorkBookmarked
                ? 'border-forest bg-olive-tint text-forest font-medium'
                : 'border-line bg-paper text-ink-muted hover:text-ink'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isWorkBookmarked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">
              {isWorkBookmarked ? (isAr ? 'محفوظ' : 'Saved') : (isAr ? 'إشارة' : 'Bookmark')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setNotesOpen((v) => !v)}
            className={`h-9 px-3 rounded-md border text-xs inline-flex items-center gap-1.5 cursor-pointer ${
              notesOpen
                ? 'border-forest bg-olive-tint text-forest font-medium'
                : 'border-line bg-paper text-ink-muted hover:text-ink'
            }`}
          >
            <NotebookPen className="w-3.5 h-3.5 text-olive" />
            <span className="hidden sm:inline">{isAr ? 'ملاحظاتي' : 'Notes'}</span>
            {noteBadgeCount > 0 && <span className="text-[11px]">{formatNumber(noteBadgeCount, lang)}</span>}
          </button>

          <button
            type="button"
            onClick={() => setTocOpen((v) => !v)}
            className="h-9 px-3 rounded-md border border-line bg-paper hover:bg-surface text-xs text-ink inline-flex items-center gap-1.5 cursor-pointer"
          >
            <List className="w-3.5 h-3.5 text-olive" />
            <span>{isAr ? (tocOpen ? 'إخفاء الفهرس' : 'فهرس الكتاب') : tocOpen ? 'Hide Contents' : 'Contents'}</span>
          </button>

          <div
            className="hidden sm:inline-flex items-center gap-0.5 p-0.5 rounded-md border border-line bg-surface"
            role="group"
            aria-label={isAr ? 'حجم خط القراءة' : 'Reading font size'}
          >
            <Type className="w-3.5 h-3.5 text-ink-subtle mx-1.5" />
            {(['sm', 'base', 'lg', 'xl'] as ReaderFontSize[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleFontSize(key)}
                className={`px-2 py-1 text-[11px] rounded-sm transition-colors cursor-pointer ${
                  fontSize === key
                    ? 'bg-paper text-forest font-semibold shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {isAr ? FONT_SIZE_LABELS[key].ar : FONT_SIZE_LABELS[key].en}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Calm Book Header & Transparent Nature Notice */}
      <header className="p-6 sm:p-8 rounded-md bg-paper border border-line space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs text-olive font-medium">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{formatContentKindLabel(book.contentKind, lang)}</span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-forest leading-tight">
              {isAr ? work.titleAr : work.titleEn}
            </h1>
            <p className="text-sm text-ink-muted">
              {scholar ? (isAr ? scholar.fullNameAr : scholar.fullNameEn) : ''}
              {work.publicationYear ? ` · ${formatNumber(work.publicationYear, lang)}` : ''}
            </p>
          </div>

          <div className="text-xs text-ink-subtle space-y-1.5 md:text-end shrink-0">
            <div dir={dir} className="text-forest font-medium">
              <bdi>{formatPaginationText(flatIdx + 1, totalPages, lang)}</bdi>
            </div>
            <div className="text-[11px] text-ink-subtle">
              {isAr
                ? `${formatNumber(book.chapters.length, 'ar')} فصول · نحو ${formatNumber(bookWordCount, 'ar')} كلمة (${formatNumber(bookMinutes, 'ar')} د)`
                : `${book.chapters.length} chapters · ~${formatNumber(bookWordCount, 'en')} words (${bookMinutes} min)`}
            </div>
            <div className="w-40 h-1 rounded-full bg-surface border border-line overflow-hidden md:ms-auto">
              <div
                className="h-full bg-forest transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        <p className="text-xs text-ink-muted leading-relaxed pt-3 border-t border-line">
          {formatAvailabilityLabel(book.textAvailability, lang)} · {formatCopyrightLabel(book.copyrightStatus, lang)}
          {' — '}
          {isAr ? book.coverageNoticeAr : book.coverageNoticeEn}
        </p>

        {resumedBanner && (
          <div className="text-[11px] text-forest bg-olive-tint/60 border border-line rounded px-3 py-1.5 inline-flex items-center gap-2">
            <span>
              {isAr
                ? `متابعة القراءة من ${formatPaginationText(flatIdx + 1, totalPages, 'ar')}`
                : `Resumed at ${formatPaginationText(flatIdx + 1, totalPages, 'en')}`}
            </span>
            <button
              type="button"
              onClick={() => jumpToChapterPage(0, 0)}
              className="underline underline-offset-2 font-medium cursor-pointer"
            >
              {isAr ? 'البدء من الأول' : 'Start over'}
            </button>
          </div>
        )}
      </header>

      {/* Main Reader Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {tocOpen && (
          <aside className="lg:col-span-4 space-y-5 p-5 rounded-md bg-paper border border-line">
            {/* In-Book Search */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-ink block" htmlFor="inbook-search">
                {isAr ? 'بحث داخل هذا الكتاب' : 'Search inside this book'}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-ink-subtle absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
                <input
                  id="inbook-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isAr ? 'ابحث في الفصول...' : 'Search chapters...'}
                  className="w-full h-9 ps-9 pe-8 rounded-md bg-surface border border-line text-xs text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-olive"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={isAr ? 'مسح البحث' : 'Clear search'}
                    className="absolute top-1/2 -translate-y-1/2 end-2 text-ink-subtle hover:text-ink cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {searchQuery.trim() && (
                <div className="pt-1 space-y-2 max-h-64 overflow-y-auto">
                  {searchResults.length === 0 ? (
                    <p className="text-xs text-ink-subtle py-2">
                      {isAr ? 'لا توجد نتائج مطابقة.' : 'No matches found.'}
                    </p>
                  ) : (
                    searchResults.map((res, idx) => (
                      <button
                        key={`${res.chapterIdx}-${res.pageIdx}-${idx}`}
                        type="button"
                        onClick={() => jumpToChapterPage(res.chapterIdx, res.pageIdx)}
                        className="w-full p-2.5 rounded bg-olive-tint/50 border border-line hover:border-forest text-start transition-colors cursor-pointer space-y-1"
                      >
                        <div className="text-xs font-semibold text-forest truncate">{res.title}</div>
                        <p className="text-[11px] text-ink-muted line-clamp-2 leading-relaxed">
                          {res.snippet}
                        </p>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Table of Contents */}
            <nav className="space-y-4 pt-3 border-t border-line" aria-label={isAr ? 'فهرس الكتاب' : 'Table of contents'}>
              <h2 className="font-editorial text-lg font-bold text-forest">
                {isAr ? 'فهرس المحتويات' : 'Table of Contents'}
              </h2>
              {tocParts.map((part) => (
                <div key={part.label} className="space-y-2.5">
                  <div className="text-[11px] font-medium text-olive border-b border-line pb-1">
                    {part.label}
                  </div>
                  {part.chapters.map(({ chapterIdx: cIdx, ch }) => (
                    <div key={ch.id} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => jumpToChapterPage(cIdx, 0)}
                        className={`w-full text-start text-xs font-semibold leading-snug cursor-pointer ${
                          cIdx === chapterIdx ? 'text-forest' : 'text-ink hover:text-forest'
                        }`}
                      >
                        {formatNumber(ch.chapterNum, lang)}. {isAr ? ch.titleAr : ch.titleEn}
                      </button>
                      <ul className="space-y-0.5 ps-4 border-s border-line">
                        {ch.pages.map((p, pIdx) => {
                          const active = cIdx === chapterIdx && pIdx === pageIdx;
                          return (
                            <li key={p.id}>
                              <button
                                type="button"
                                onClick={() => jumpToChapterPage(cIdx, pIdx)}
                                className={`w-full py-1 px-2 rounded text-start text-[11px] transition-colors flex items-baseline justify-between gap-2 cursor-pointer ${
                                  active
                                    ? 'bg-olive-tint text-forest font-medium'
                                    : 'text-ink-muted hover:text-ink hover:bg-surface'
                                }`}
                              >
                                <span className="line-clamp-1">
                                  {sanitizeEditorialHeading(isAr ? p.headingAr : p.headingEn, lang)}
                                </span>
                                <span className="text-[10px] text-ink-subtle shrink-0">
                                  {formatNumber(p.digitalLocation, lang)}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </nav>

            {/* Linked Encyclopedia Topics — Human Titles Only */}
            {linkedBookArticles.length > 0 && (
              <div className="space-y-2 pt-3 border-t border-line">
                <h3 className="text-xs font-semibold text-ink flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-olive" />
                  <span>{isAr ? 'موضوعات مرتبطة في الموسوعة' : 'Related Encyclopedia Topics'}</span>
                </h3>
                <div className="space-y-1.5">
                  {linkedBookArticles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => onOpenArticle(art.id)}
                      className="w-full px-2.5 py-2 rounded bg-surface/60 border border-line hover:border-forest text-start text-xs text-ink font-medium line-clamp-1 transition-colors cursor-pointer"
                    >
                      {isAr ? art.titleAr : art.titleEn}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        )}

        {/* Active Page Reading Surface */}
        <article
          dir={textDir}
          className={`${
            tocOpen ? 'lg:col-span-8' : 'lg:col-span-12 max-w-[780px] mx-auto w-full'
          } p-6 sm:p-10 rounded-md bg-paper border border-line space-y-8`}
        >
          {currentChapter && currentPage && (
            <>
              <div className="pb-5 border-b border-line space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-subtle">
                  <span>
                    {(isAr ? currentChapter.partLabelAr : currentChapter.partLabelEn) || ''}
                    {(isAr ? currentChapter.partLabelAr : currentChapter.partLabelEn) ? ' · ' : ''}
                    {isAr
                      ? `الفصل ${formatNumber(currentChapter.chapterNum, 'ar')}: ${currentChapter.titleAr}`
                      : `Chapter ${currentChapter.chapterNum}: ${currentChapter.titleEn}`}
                  </span>
                  <span dir={dir} className="text-olive font-medium">
                    <bdi>{formatPaginationText(flatIdx + 1, totalPages, lang)}</bdi>
                  </span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-forest leading-snug">
                  {sanitizeEditorialHeading(isAr ? currentPage.headingAr : currentPage.headingEn, lang)}
                </h2>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-subtle">
                  <span>{contentTypeLabel(currentPage.contentType)}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isAr
                      ? `${formatNumber(activePageWords, 'ar')} كلمة · قراءة ~${formatNumber(activePageMinutes, 'ar')} د`
                      : `${activePageWords} words · ~${activePageMinutes} min read`}
                  </span>
                </div>
                {pageIdx === 0 && (isAr ? currentChapter.summaryAr : currentChapter.summaryEn) && (
                  <p className="text-xs text-ink-muted leading-relaxed pt-1 max-w-[66ch]">
                    {isAr ? currentChapter.summaryAr : currentChapter.summaryEn}
                  </p>
                )}
              </div>

              {/* Body — clean multi-paragraph book typesetting */}
              <div className="space-y-6">
                <div className="space-y-4 max-w-[66ch]">
                  {activePageText
                    .split(/\n{2,}/)
                    .map((para) => sanitizeProseForReader(para.trim(), lang))
                    .filter(Boolean)
                    .map((para, i) => (
                      <p key={i} className={`text-ink ${FONT_SIZE_CLASS[fontSize]}`}>
                        {para}
                      </p>
                    ))}
                </div>

                {currentPage.quoteOriginalAr && isAr && (
                  <blockquote
                    dir="rtl"
                    className="p-5 rounded-md bg-olive-tint/50 border-s-2 border-forest space-y-2 max-w-[66ch]"
                  >
                    <p className={`font-editorial text-forest ${FONT_SIZE_CLASS[fontSize]}`}>
                      «{currentPage.quoteOriginalAr}»
                    </p>
                    {currentPage.quoteNoteAr && (
                      <footer className="text-xs text-ink-muted">
                        {sanitizeProseForReader(currentPage.quoteNoteAr, 'ar')}
                      </footer>
                    )}
                  </blockquote>
                )}
              </div>

              {/* Sources & Related Topics — Zero Raw IDs */}
              <div className="pt-6 border-t border-line space-y-4">
                {pageRefObjects.length > 0 && (
                  <div className="space-y-1.5 text-xs">
                    <div className="font-medium text-ink-muted">
                      {isAr ? 'المرجع المعتمد:' : 'Source Reference:'}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      {pageRefObjects.map((ref) => (
                        <button
                          key={ref.id}
                          type="button"
                          onClick={() => onOpenReferences(ref.id)}
                          className="text-start hover:underline underline-offset-4 cursor-pointer text-forest"
                        >
                          {formatReferenceShortTitle(ref.id, lang)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentPage.relatedArticleIds && currentPage.relatedArticleIds.length > 0 && (
                  <div className="space-y-1.5 text-xs">
                    <div className="font-medium text-ink-muted">
                      {isAr ? 'موضوعات مرتبطة في الموسوعة:' : 'Related Topics:'}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {currentPage.relatedArticleIds.map((aid) => {
                        const art = ARTICLE_BY_ID[aid];
                        if (!art) return null;
                        return (
                          <button
                            key={aid}
                            type="button"
                            onClick={() => onOpenArticle(aid)}
                            className="px-3 py-1.5 rounded bg-surface border border-line hover:border-forest text-xs text-ink transition-colors cursor-pointer"
                          >
                            {isAr ? art.titleAr : art.titleEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Prev / Next Navigation */}
              <nav
                aria-label={isAr ? 'التنقل داخل الكتاب' : 'Book pagination'}
                className="pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4"
              >
                <button
                  type="button"
                  disabled={flatIdx <= 0}
                  onClick={() => jumpToFlatIndex(flatIdx - 1)}
                  className="h-10 px-4 rounded-md border border-line text-xs font-medium inline-flex items-center gap-1.5 text-ink hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <PrevIcon className="w-4 h-4" />
                  <span>{isAr ? 'السابقة' : 'Previous'}</span>
                </button>

                <span dir={dir} className="text-xs text-ink-subtle">
                  <bdi>{formatPaginationText(flatIdx + 1, totalPages, lang)}</bdi>
                </span>

                <button
                  type="button"
                  disabled={flatIdx >= totalPages - 1}
                  onClick={() => jumpToFlatIndex(flatIdx + 1)}
                  className="h-10 px-4 rounded-md border border-line bg-forest text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>
                    {nextEntersNewChapter
                      ? isAr
                        ? 'الفصل التالي'
                        : 'Next Chapter'
                      : isAr
                        ? 'التالية'
                        : 'Next'}
                  </span>
                  <NextIcon className="w-4 h-4" />
                </button>
              </nav>
            </>
          )}
        </article>
      </div>

      {/* Unified Notes & Highlights Drawer — Portaled & Viewport-Locked */}
      {notesOpen &&
        mounted &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={dir}
            className="fixed inset-0 h-[100dvh] z-[75] flex justify-end bg-black/35 backdrop-blur-[1px]"
            onClick={() => setNotesOpen(false)}
          >
            <div onClick={(e) => e.stopPropagation()} className="h-[100dvh] flex">
              <UnifiedNotesDrawer
                open={notesOpen}
                lang={lang}
                targetType="work"
                targetId={book.workId}
                targetTitle={isAr ? work.titleAr : work.titleEn}
                locationLabel={formatPaginationText(flatIdx + 1, totalPages, lang)}
                bookmarks={bookmarks}
                onClose={() => setNotesOpen(false)}
                onJumpToArticle={(aid) => {
                  setNotesOpen(false);
                  onOpenArticle(aid);
                }}
                onJumpToWork={(wid) => {
                  setNotesOpen(false);
                  if (wid !== book.workId) onOpenWork?.(wid);
                }}
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
