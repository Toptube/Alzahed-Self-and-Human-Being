import React, { useEffect, useMemo, useState } from 'react';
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
  ShieldAlert,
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
import { UnifiedNotesDrawer } from './UnifiedNotesDrawer';

const FONT_SIZE_CLASS: Record<ReaderFontSize, string> = {
  sm: 'text-[0.94rem] leading-[1.85]',
  base: 'text-[1.04rem] leading-[1.95]',
  lg: 'text-[1.16rem] leading-[2.0]',
  xl: 'text-[1.28rem] leading-[2.05]',
};

const FONT_SIZE_LABELS: Record<ReaderFontSize, { ar: string; en: string }> = {
  sm: { ar: 'صغير', en: 'S' },
  base: { ar: 'قياسي', en: 'M' },
  lg: { ar: 'كبير', en: 'L' },
  xl: { ar: 'أكبر', en: 'XL' },
};

interface InternalBookReaderProps {
  book: LibraryBookContent;
  work: ScholarWorkEntry;
  scholar: ScholarEntry | undefined;
  lang: LanguageCode;
  dir: Direction;
  bookmarks: string[];
  onToggleBookmark: (bookmarkId: string) => void;
  onBack: () => void;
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
  onToggleBookmark,
  onBack,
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

  const initialPos = useMemo(() => {
    const stored = getLibraryBookPositionRecord(book.workId);
    if (stored) {
      const ch = book.chapters[stored.chapterIdx];
      if (ch && ch.pages[stored.pageIdx]) {
        return { chapterIdx: stored.chapterIdx, pageIdx: stored.pageIdx, restored: true };
      }
    }
    return { chapterIdx: 0, pageIdx: 0, restored: false };
  }, [book]);

  const [chapterIdx, setChapterIdx] = useState(initialPos.chapterIdx);
  const [pageIdx, setPageIdx] = useState(initialPos.pageIdx);
  const [resumedBanner, setResumedBanner] = useState(initialPos.restored);
  const [fontSize, setFontSize] = useState<ReaderFontSize>(getReaderFontSize);
  const [tocOpen, setTocOpen] = useState(true);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteBadgeCount, setNoteBadgeCount] = useState(
    () => getNotesForTarget('work', book.workId).length + getHighlightsForTarget('work', book.workId).length
  );
  const [searchQuery, setSearchQuery] = useState('');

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
    const stored = getLibraryBookPositionRecord(book.workId);
    if (stored && book.chapters[stored.chapterIdx]?.pages[stored.pageIdx]) {
      setChapterIdx(stored.chapterIdx);
      setPageIdx(stored.pageIdx);
      setResumedBanner(stored.chapterIdx > 0 || stored.pageIdx > 0);
    } else {
      setChapterIdx(0);
      setPageIdx(0);
      setResumedBanner(false);
    }
    setSearchQuery('');
  }, [book.workId, book.chapters]);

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

  const jumpToFlatIndex = (idx: number) => {
    const target = flattenedPages[idx];
    if (!target) return;
    setChapterIdx(target.chapterIdx);
    setPageIdx(target.pageIdx);
    setResumedBanner(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToChapterPage = (cIdx: number, pIdx: number) => {
    setChapterIdx(cIdx);
    setPageIdx(pIdx);
    setResumedBanner(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
        const haystacks = [
          p.headingAr,
          p.headingEn,
          p.bodyAr,
          p.bodyEn,
          p.quoteOriginalAr || '',
        ];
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
            title: isAr ? p.headingAr : p.headingEn,
            snippet,
          });
        }
      });
    });
    return results;
  }, [searchQuery, book, isAr]);

  const copyrightLabel = useMemo(() => {
    const map = {
      public_domain: isAr ? 'ملكية عامة (الأصل التراثي / التاريخي)' : 'Public Domain (original text)',
      open_license: isAr ? 'ترخيص مفتوح' : 'Open License',
      authorized_permission: isAr ? 'إذن موثق' : 'Authorized Permission',
      copyrighted_protected: isAr ? 'محمي بحقوق النشر' : 'Copyright Protected',
    };
    return map[book.copyrightStatus];
  }, [book.copyrightStatus, isAr]);

  const availabilityLabel = useMemo(() => {
    const map = {
      full_text_available: isAr ? 'نص كامل مرقمن' : 'Full Text Digitized',
      curated_public_domain_text: isAr ? 'نصوص ملكية عامة مختارة موثقة' : 'Curated Public Domain Text',
      editorial_study_only: isAr
        ? 'دراسة تحليلية داخلية فقط (ليست النص الكامل للكتاب)'
        : 'Internal Analytical Study Only (Not Full Book Text)',
      metadata_only: isAr ? 'بيانات مرجعية فقط' : 'Metadata Only',
    };
    return map[book.textAvailability];
  }, [book.textAvailability, isAr]);

  const contentTypeLabel = (ct: string) => {
    if (isAr) {
      if (ct === 'public_domain_excerpt') return 'مقتطف تراثي ملكية عامة';
      if (ct === 'bibliographic_note') return 'بطاقة توثيقية وسياقية';
      if (ct === 'conceptual_analysis') return 'تحليل مفاهيمي مقارن';
      return 'دراسة تحريرية موثقة';
    }
    if (ct === 'public_domain_excerpt') return 'Public Domain Excerpt';
    if (ct === 'bibliographic_note') return 'Bibliographic & Context Note';
    if (ct === 'conceptual_analysis') return 'Comparative Conceptual Analysis';
    return 'Editorial Study';
  };

  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  // Determine inner reading direction from the active text language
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

  // Group chapters by part label for clean TOC display
  const tocParts = useMemo(() => {
    const groups: {
      label: string;
      chapters: { chapterIdx: number; ch: (typeof book.chapters)[number] }[];
    }[] = [];
    book.chapters.forEach((ch, cIdx) => {
      const label =
        (isAr ? ch.partLabelAr : ch.partLabelEn) ||
        (isAr ? 'الفصول الدراسية' : 'Study Chapters');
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
    <div className="zahed-enter max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
      {/* Top Reader Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-forest font-medium hover:underline underline-offset-4 cursor-pointer"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{isAr ? 'العودة إلى مكتبة كبار العلماء' : 'Back to Scholar Library'}</span>
          </button>
          <span className="text-line" aria-hidden="true">|</span>
          <span className="font-id text-olive">{work.id}</span>
          <span className="text-ink-subtle">·</span>
          <span className="font-id text-forest">{book.refId}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleBookmark(workBookmarkId)}
            title={isAr ? 'حفظ إشارة مرجعية لهذا الكتاب' : 'Bookmark this library work'}
            className={`h-9 px-3 rounded-md border text-xs inline-flex items-center gap-1.5 cursor-pointer ${
              isWorkBookmarked
                ? 'border-forest bg-olive-tint text-forest font-medium'
                : 'border-line bg-paper text-ink-muted hover:text-ink'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" fill={isWorkBookmarked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{isWorkBookmarked ? (isAr ? 'محفوظ' : 'Saved') : (isAr ? 'إشارة' : 'Bookmark')}</span>
          </button>

          <button
            type="button"
            onClick={() => setNotesOpen((v) => !v)}
            title={isAr ? 'الملاحظات والتظليلات الموحدة' : 'Unified Notes & Highlights'}
            className={`h-9 px-3 rounded-md border text-xs inline-flex items-center gap-1.5 cursor-pointer ${
              notesOpen
                ? 'border-forest bg-olive-tint text-forest font-medium'
                : 'border-line bg-paper text-ink-muted hover:text-ink'
            }`}
          >
            <NotebookPen className="w-3.5 h-3.5 text-olive" />
            <span className="hidden sm:inline">{isAr ? 'ملاحظاتي' : 'Notes'}</span>
            <span className="tabular-nums text-[11px]">{noteBadgeCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setTocOpen((v) => !v)}
            className="h-9 px-3 rounded-md border border-line bg-paper hover:bg-surface text-xs text-ink inline-flex items-center gap-1.5 cursor-pointer"
          >
            <List className="w-3.5 h-3.5 text-olive" />
            <span>{isAr ? (tocOpen ? 'إخفاء الفهرس' : 'إظهار الفهرس') : tocOpen ? 'Hide TOC' : 'Show TOC'}</span>
          </button>

          <div
            className="inline-flex items-center gap-0.5 p-0.5 rounded-md border border-line bg-surface"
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

      {/* Editorial Cover & Copyright Honesty Banner */}
      <header className="p-6 sm:p-8 rounded-md bg-paper border border-line space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-subtle">
              <span className="inline-flex items-center gap-1 text-olive font-medium">
                <BookOpen className="w-3.5 h-3.5" />
                {isAr ? 'القارئ الداخلي لموسوعة الزاهد' : 'Zahed Internal Book Reader'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{isAr ? 'داخل التطبيق (لا يُحوَّل لروابط خارجية)' : 'In-App Reading'}</span>
            </div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-forest leading-tight">
              {isAr ? work.titleAr : work.titleEn}
            </h1>
            <p className="text-sm text-ink-muted">
              {scholar ? (isAr ? scholar.fullNameAr : scholar.fullNameEn) : ''}
              {work.publicationYear ? ` · ${work.publicationYear}` : ''}
            </p>
          </div>

          <div className="text-xs text-ink-subtle space-y-1 md:text-end shrink-0 tabular-nums">
            <div className="text-ink font-medium">
              {isAr
                ? `الموضع الرقمي: ${currentPage?.digitalLocation || 1} من ${totalPages}`
                : `Digital Location: ${currentPage?.digitalLocation || 1} of ${totalPages}`}
            </div>
            <div className="text-[11px]">
              {isAr
                ? 'ترقيم القارئ الرقمي الداخلي — ليس رقم الصفحة الورقية'
                : 'Internal reader position — not a print page number'}
            </div>
            <div className="w-44 h-1.5 rounded-full bg-surface border border-line overflow-hidden md:ms-auto mt-1.5">
              <div
                className="h-full bg-forest transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Transparent Copyright & Coverage Notice */}
        <div className="p-4 rounded-md bg-surface/75 border border-line flex items-start gap-3 text-xs leading-relaxed">
          <ShieldAlert className="w-4 h-4 text-olive shrink-0 mt-0.5" />
          <div className="space-y-1.5 text-ink-muted">
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span>
                <strong className="text-ink">{isAr ? 'حالة الحقوق: ' : 'Copyright: '}</strong>
                {copyrightLabel}
              </span>
              <span>
                <strong className="text-ink">{isAr ? 'طبيعة المحتوى المتاح: ' : 'Availability: '}</strong>
                <span className="text-forest font-medium">{availabilityLabel}</span>
              </span>
              {book.contentKind && (
                <span>
                  <strong className="text-ink">{isAr ? 'نوع العرض: ' : 'Content Kind: '}</strong>
                  <span className="text-olive font-medium">
                    {isAr
                      ? book.contentKind === 'original_summary'
                        ? 'تلخيص تحليلي أصلي'
                        : book.contentKind === 'zahed_study'
                          ? 'دراسة تحليلية داخلية'
                          : 'ملكية عامة كاملة'
                      : book.contentKind}
                  </span>
                </span>
              )}
            </div>
            {(book.contentKind === 'original_summary' || book.contentKind === 'zahed_study' || book.textAvailability === 'editorial_study_only') && (
              <p className="text-forest font-medium">
                {isAr
                  ? '«هذا عرض تلخيصي وتحليلي أصلي لموضوعات الكتاب، وليس النص الكامل للمؤلف».'
                  : '“This is an original analytical summary and study of the book’s themes, not the author’s full verbatim text.”'}
              </p>
            )}
            <p>{isAr ? book.coverageNoticeAr : book.coverageNoticeEn}</p>
            <p className="text-ink-subtle">
              <strong className="text-ink-muted">{isAr ? 'الطبعة المرجعية: ' : 'Edition Note: '}</strong>
              {isAr ? book.editionDisplayAr : book.editionDisplayEn} ·{' '}
              {isAr ? book.verificationNoteAr : book.verificationNoteEn}
            </p>
            {(isAr ? book.editionRightsNoteAr : book.editionRightsNoteEn) && (
              <p className="text-ink-subtle">
                <strong className="text-ink-muted">{isAr ? 'تمييز حقوق الأصل عن التحقيق الحديث: ' : 'Edition Rights Note: '}</strong>
                {isAr ? book.editionRightsNoteAr : book.editionRightsNoteEn}
              </p>
            )}
          </div>
        </div>

        {resumedBanner && (
          <div className="text-[11px] text-forest bg-olive-tint/60 border border-line rounded px-3 py-1.5 inline-flex items-center gap-2">
            <span>
              {isAr
                ? `تم استئناف القراءة من آخر موضع محفوظ (الموضع الرقمي ${currentPage?.digitalLocation || 1}).`
                : `Resumed from your last saved position (digital location ${currentPage?.digitalLocation || 1}).`}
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

      {/* Main Reader Grid: TOC + Reading Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {tocOpen && (
          <aside className="lg:col-span-4 space-y-5 p-5 rounded-md bg-paper border border-line">
            {/* In-Book Full-Text Search */}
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
                  placeholder={isAr ? 'ابحث في الفصول والنصوص...' : 'Search chapters & passages...'}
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
                      {isAr ? 'لا توجد نتائج مطابقة داخل هذا الكتاب.' : 'No matches found inside this book.'}
                    </p>
                  ) : (
                    searchResults.map((res, idx) => (
                      <button
                        key={`${res.chapterIdx}-${res.pageIdx}-${idx}`}
                        type="button"
                        onClick={() => jumpToChapterPage(res.chapterIdx, res.pageIdx)}
                        className="w-full p-2.5 rounded bg-olive-tint/50 border border-line hover:border-forest text-start transition-colors cursor-pointer space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2 text-[10px]">
                          <span className="font-semibold text-forest truncate">{res.title}</span>
                          <span className="font-id text-olive shrink-0">#{res.digitalLocation}</span>
                        </div>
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
                        <span className="font-id text-olive me-1.5">{ch.chapterNum}.</span>
                        {isAr ? ch.titleAr : ch.titleEn}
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
                                <span className="line-clamp-1">{isAr ? p.headingAr : p.headingEn}</span>
                                <span className="font-id text-[10px] text-ink-subtle shrink-0">
                                  {p.digitalLocation}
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

            {/* Linked Encyclopedia Articles */}
            {linkedBookArticles.length > 0 && (
              <div className="space-y-2 pt-3 border-t border-line">
                <h3 className="text-xs font-semibold text-ink flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-olive" />
                  <span>{isAr ? 'مقالات مرتبطة في الموسوعة' : 'Linked Encyclopedia Articles'}</span>
                </h3>
                <div className="space-y-1.5">
                  {linkedBookArticles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => onOpenArticle(art.id)}
                      className="w-full p-2 rounded bg-surface/60 border border-line hover:border-forest text-start text-[11px] transition-colors cursor-pointer"
                    >
                      <div className="font-id text-[10px] text-olive">{art.id}</div>
                      <div className="text-ink font-medium line-clamp-1">
                        {isAr ? art.titleAr : art.titleEn}
                      </div>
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
            tocOpen ? 'lg:col-span-8' : 'lg:col-span-12 max-w-4xl mx-auto w-full'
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
                      ? `الفصل ${currentChapter.chapterNum}: ${currentChapter.titleAr}`
                      : `Chapter ${currentChapter.chapterNum}: ${currentChapter.titleEn}`}
                  </span>
                  <span className="font-id text-olive">
                    {isAr
                      ? `موضع رقمي ${currentPage.digitalLocation}`
                      : `Location ${currentPage.digitalLocation}`}
                  </span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-forest leading-snug">
                  {isAr ? currentPage.headingAr : currentPage.headingEn}
                </h2>
                <div className="text-[11px] text-ink-subtle">
                  {contentTypeLabel(currentPage.contentType)}
                  {currentPage.printPageRef && (
                    <span>
                      {' '}
                      · {isAr ? `صفحة ورقية: ${currentPage.printPageRef}` : `Print page: ${currentPage.printPageRef}`}
                    </span>
                  )}
                </div>
              </div>

              {/* Page Body */}
              <div className="space-y-6">
                <p className={`text-ink max-w-prose ${FONT_SIZE_CLASS[fontSize]}`}>
                  {isAr ? currentPage.bodyAr : currentPage.bodyEn}
                </p>

                {currentPage.quoteOriginalAr && (
                  <blockquote
                    dir="rtl"
                    className="p-5 rounded-md bg-olive-tint/50 border-s-2 border-forest space-y-2 max-w-prose"
                  >
                    <p className={`font-editorial text-forest ${FONT_SIZE_CLASS[fontSize]}`}>
                      «{currentPage.quoteOriginalAr}»
                    </p>
                    {(isAr ? currentPage.quoteNoteAr : currentPage.quoteNoteEn) && (
                      <footer className="text-xs text-ink-muted">
                        {isAr ? currentPage.quoteNoteAr : currentPage.quoteNoteEn}
                      </footer>
                    )}
                  </blockquote>
                )}
              </div>

              {/* Page Citations & Related Articles */}
              <div className="pt-6 border-t border-line space-y-4">
                {pageRefObjects.length > 0 && (
                  <div className="space-y-1.5 text-xs">
                    <div className="font-medium text-ink-muted">
                      {isAr ? 'المرجع الموثق لهذا الموضع:' : 'Source Reference:'}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      {pageRefObjects.map((ref) => (
                        <button
                          key={ref.id}
                          type="button"
                          onClick={() => onOpenReferences(ref.id)}
                          className="text-start hover:underline underline-offset-4 cursor-pointer text-forest"
                        >
                          <span className="font-id text-olive me-1">{ref.id}</span>
                          <span>{isAr ? ref.titleAr : ref.titleEn}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {currentPage.relatedArticleIds && currentPage.relatedArticleIds.length > 0 && (
                  <div className="space-y-1.5 text-xs">
                    <div className="font-medium text-ink-muted">
                      {isAr ? 'صفحات موسوعية مرتبطة بهذا الموضع:' : 'Related Articles:'}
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
                            className="px-2.5 py-1.5 rounded bg-surface border border-line hover:border-forest text-[11px] text-ink transition-colors cursor-pointer"
                          >
                            <span className="font-id text-olive me-1.5">{aid}</span>
                            <span>{isAr ? art.titleAr : art.titleEn}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Prev / Next Digital Page Navigation */}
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
                  <span>{isAr ? 'الموضع السابق' : 'Previous Location'}</span>
                </button>

                <span className="text-xs text-ink-subtle tabular-nums">
                  {flatIdx + 1} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={flatIdx >= totalPages - 1}
                  onClick={() => jumpToFlatIndex(flatIdx + 1)}
                  className="h-10 px-4 rounded-md border border-line bg-forest text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>{isAr ? 'الموضع التالي' : 'Next Location'}</span>
                  <NextIcon className="w-4 h-4" />
                </button>
              </nav>
            </>
          )}
        </article>
      </div>

      {/* Unified Notes & Highlights Drawer (same localStorage store as ZahedBookReader & ArticleReader) */}
      {notesOpen && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/25" onClick={() => setNotesOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full flex">
            <UnifiedNotesDrawer
              open={notesOpen}
              lang={lang}
              targetType="work"
              targetId={book.workId}
              targetTitle={isAr ? work.titleAr : work.titleEn}
              locationLabel={
                currentPage
                  ? isAr
                    ? `موضع رقمي ${currentPage.digitalLocation}`
                    : `Loc. ${currentPage.digitalLocation}`
                  : undefined
              }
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
        </div>
      )}
    </div>
  );
};
