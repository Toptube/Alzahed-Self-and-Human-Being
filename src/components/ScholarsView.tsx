import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  Quote,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Direction, LanguageCode, ScholarCategory } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import {
  SCHOLARS_DB,
  SCHOLAR_BY_ID,
  SCHOLAR_WORKS_DB,
  WORKS_BY_SCHOLAR_ID,
  WORK_BY_ID,
} from '../data/scholars';
import { INTERNAL_BOOKS_DB, INTERNAL_BOOK_BY_WORK_ID } from '../data/internalBooks';
import {
  GUIDED_READING_PATH,
  HERITAGE_SELECTED_TEXTS,
  HeritageTextKind,
} from '../data/scholarLibraryTracks';
import { ALL_ARTICLES, ARTICLE_BY_ID } from '../data/volumes';
import { SAMPLE_ARTICLES } from '../data/articles';
import { InternalBookReader } from './InternalBookReader';
import {
  formatWorkBookmarkId,
  getLibraryBookPositionRecord,
  normalizeArabicText,
} from '../utils/readerStorage';
import {
  formatAvailabilityLabel,
  formatContentKindLabel,
  formatCopyrightLabel,
  formatNumber,
  formatPaginationText,
  formatScholarCategoryLabel,
  formatSourceClassLabel,
  formatVolumeLabel,
  sanitizeEditorialHeading,
  sanitizeProseForReader,
} from '../utils/editorialPresenter';

type CategoryFilter = 'all' | ScholarCategory;
type LibraryTrackMode = 'scholars' | 'heritage_texts' | 'reading_path';

const formatHeritageKindLabel = (kind: HeritageTextKind, isAr: boolean): string => {
  if (kind === 'verified_primary_source') {
    return isAr ? 'نص نبوي موثّق' : 'Verified Primary Source';
  }
  if (kind === 'analytical_paraphrase') {
    return isAr ? 'إعادة صياغة تحليلية' : 'Analytical Paraphrase';
  }
  return isAr ? 'تحتاج إلى تحقق' : 'Needs Verification';
};

const heritageKindClasses = (kind: HeritageTextKind): string => {
  if (kind === 'verified_primary_source') {
    return 'bg-olive-tint text-forest border-forest/25';
  }
  if (kind === 'analytical_paraphrase') {
    return 'bg-surface text-ink-muted border-line-strong';
  }
  return 'bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border-amber-300/60 dark:border-amber-700/50';
};

export interface ReadingWorkRequest {
  workId: string;
  chapterIdx?: number;
  pageIdx?: number;
  resume?: boolean;
}

interface ScholarsViewProps {
  lang: LanguageCode;
  dir: Direction;
  strings: UIStrings;
  bookmarks: string[];
  selectedScholarId: string | null;
  selectedWorkId: string | null;
  readingWorkState: ReadingWorkRequest | null;
  onToggleBookmark: (bookmarkId: string) => void;
  onBackToLibrary: () => void;
  onOpenScholar: (scholarId: string) => void;
  onOpenWork: (workId: string) => void;
  onReadWork: (workId: string, opts?: { chapterIdx?: number; pageIdx?: number; resume?: boolean }) => void;
  onJumpToVolume: (volumeId: string) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenReferences: (refId?: string) => void;
}

const countWords = (text: string): number =>
  text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

const getBookStats = (
  book: (typeof INTERNAL_BOOKS_DB)[number] | undefined,
  isAr: boolean
): { chapters: number; pages: number; words: number; minutes: number } => {
  if (!book) return { chapters: 0, pages: 0, words: 0, minutes: 0 };
  let pages = 0;
  let words = 0;
  for (const ch of book.chapters) {
    pages += ch.pages.length;
    for (const p of ch.pages) {
      words += countWords(isAr ? p.bodyAr : p.bodyEn);
    }
  }
  const minutes = Math.max(1, Math.round(words / (isAr ? 165 : 200)));
  return { chapters: book.chapters.length, pages, words, minutes };
};

export const ScholarsView: React.FC<ScholarsViewProps> = ({
  lang,
  dir,
  strings,
  bookmarks,
  selectedScholarId,
  selectedWorkId,
  readingWorkState,
  onToggleBookmark,
  onBackToLibrary,
  onOpenScholar,
  onOpenWork,
  onReadWork,
  onJumpToVolume,
  onOpenArticle,
  onOpenReferences,
}) => {
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [libraryMode, setLibraryMode] = useState<LibraryTrackMode>('scholars');
  const [selectedHeritageId, setSelectedHeritageId] = useState<string | null>(null);
  const [heritageFilter, setHeritageFilter] = useState<'all' | HeritageTextKind>('all');

  const scrollTopSafe = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const OpenChevron = dir === 'rtl' ? ChevronLeft : ChevronRight;

  const categoryCounts = useMemo(
    () => ({
      all: SCHOLARS_DB.length,
      classical_islamic: SCHOLARS_DB.filter((s) => s.category === 'classical_islamic').length,
      modern_psychology: SCHOLARS_DB.filter((s) => s.category === 'modern_psychology').length,
      contemporary_research: SCHOLARS_DB.filter((s) => s.category === 'contemporary_research').length,
      institutional: SCHOLARS_DB.filter((s) => s.category === 'institutional').length,
    }),
    []
  );

  const libraryTotals = useMemo(() => {
    let chapters = 0;
    let pages = 0;
    let words = 0;
    for (const book of INTERNAL_BOOKS_DB) {
      const s = getBookStats(book, isAr);
      chapters += s.chapters;
      pages += s.pages;
      words += s.words;
    }
    return { chapters, pages, words };
  }, [isAr]);

  const articlesByScholarId = useMemo(() => {
    const map: Record<string, { readable: typeof ALL_ARTICLES; planned: typeof ALL_ARTICLES }> = {};
    for (const s of SCHOLARS_DB) {
      const refSet = new Set([...s.primaryRefIds, ...(s.legacyRefIds || [])]);
      const matched = ALL_ARTICLES.filter((art) => {
        const sampleRefs = SAMPLE_ARTICLES[art.id]?.refIds || [];
        return (
          sampleRefs.some((r) => refSet.has(r)) ||
          (art.referenceIds || []).some((r) => refSet.has(r))
        );
      });
      map[s.id] = {
        readable: matched.filter((a) => Boolean(SAMPLE_ARTICLES[a.id])),
        planned: matched.filter((a) => !SAMPLE_ARTICLES[a.id]),
      };
    }
    return map;
  }, []);

  const internalBookMatches = useMemo(() => {
    const q = normalizeArabicText(query);
    if (!q) return [];
    const hits: {
      workId: string;
      title: string;
      scholarName: string;
      matchDetail: string;
    }[] = [];

    for (const book of INTERNAL_BOOKS_DB) {
      const work = WORK_BY_ID[book.workId];
      if (!work) continue;
      const sch = SCHOLAR_BY_ID[book.scholarId];
      if (selectedCategory !== 'all' && sch && sch.category !== selectedCategory) continue;

      const kwMatch =
        book.keywordsAr.some((k) => normalizeArabicText(k).includes(q)) ||
        book.keywordsEn.some((k) => normalizeArabicText(k).includes(q));
      const titleMatch =
        normalizeArabicText(work.titleAr).includes(q) || normalizeArabicText(work.titleEn).includes(q);
      const chapterHit = book.chapters.find(
        (ch) =>
          normalizeArabicText(ch.titleAr).includes(q) ||
          normalizeArabicText(ch.titleEn).includes(q) ||
          normalizeArabicText(ch.summaryAr).includes(q) ||
          normalizeArabicText(ch.summaryEn).includes(q) ||
          ch.pages.some(
            (p) =>
              normalizeArabicText(p.headingAr).includes(q) ||
              normalizeArabicText(p.headingEn).includes(q) ||
              normalizeArabicText(p.bodyAr).includes(q) ||
              normalizeArabicText(p.bodyEn).includes(q)
          )
      );

      if (kwMatch || titleMatch || chapterHit) {
        hits.push({
          workId: book.workId,
          title: isAr ? work.titleAr : work.titleEn,
          scholarName: sch ? (isAr ? sch.nameAr : sch.nameEn) : '',
          matchDetail: chapterHit
            ? isAr
              ? `ضمن فصل: ${chapterHit.titleAr}`
              : `In chapter: ${chapterHit.titleEn}`
            : isAr
              ? 'مطابقة في العنوان أو الموضوع'
              : 'Matches title or topic',
        });
      }
    }
    return hits;
  }, [query, selectedCategory, isAr]);

  const filteredScholars = useMemo(() => {
    const q = normalizeArabicText(query);
    return SCHOLARS_DB.filter((s) => {
      if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
      const works = WORKS_BY_SCHOLAR_ID[s.id] || [];
      if (!q) return true;

      const internalHit = works.some((w) => {
        const b = INTERNAL_BOOK_BY_WORK_ID[w.id];
        if (!b) return false;
        return (
          b.keywordsAr.some((k) => normalizeArabicText(k).includes(q)) ||
          b.keywordsEn.some((k) => normalizeArabicText(k).includes(q)) ||
          b.chapters.some(
            (ch) =>
              normalizeArabicText(ch.titleAr).includes(q) ||
              normalizeArabicText(ch.titleEn).includes(q) ||
              ch.pages.some(
                (p) =>
                  normalizeArabicText(p.headingAr).includes(q) ||
                  normalizeArabicText(p.headingEn).includes(q) ||
                  normalizeArabicText(p.bodyAr).includes(q) ||
                  normalizeArabicText(p.bodyEn).includes(q)
              )
          )
        );
      });

      return (
        internalHit ||
        normalizeArabicText(s.nameAr).includes(q) ||
        normalizeArabicText(s.nameEn).includes(q) ||
        normalizeArabicText(s.fullNameAr).includes(q) ||
        normalizeArabicText(s.fullNameEn).includes(q) ||
        normalizeArabicText(s.regionAr).includes(q) ||
        normalizeArabicText(s.regionEn).includes(q) ||
        s.disciplinesAr.some((d) => normalizeArabicText(d).includes(q)) ||
        s.disciplinesEn.some((d) => normalizeArabicText(d).includes(q)) ||
        works.some(
          (w) =>
            normalizeArabicText(w.titleAr).includes(q) ||
            normalizeArabicText(w.titleEn).includes(q)
        )
      );
    });
  }, [query, selectedCategory]);

  // ---------------------------------------------------------------------------
  // LEVEL 4 — Independent Reading Screen (InternalBookReader)
  // ---------------------------------------------------------------------------
  if (readingWorkState) {
    const activeBook = INTERNAL_BOOK_BY_WORK_ID[readingWorkState.workId];
    const activeBookWork = WORK_BY_ID[readingWorkState.workId];
    const activeBookScholar = activeBookWork ? SCHOLAR_BY_ID[activeBookWork.scholarId] : undefined;

    if (activeBook && activeBookWork) {
      return (
        <InternalBookReader
          book={activeBook}
          work={activeBookWork}
          scholar={activeBookScholar}
          lang={lang}
          dir={dir}
          bookmarks={bookmarks}
          initialChapterIdx={readingWorkState.chapterIdx}
          initialPageIdx={readingWorkState.pageIdx}
          resumeSaved={readingWorkState.resume}
          onToggleBookmark={onToggleBookmark}
          onBack={onBackToLibrary}
          onBackToWork={() => onOpenWork(activeBookWork.id)}
          onOpenScholar={onOpenScholar}
          onOpenArticle={onOpenArticle}
          onOpenWork={(wid) => onOpenWork(wid)}
          onOpenReferences={onOpenReferences}
        />
      );
    }
  }

  // ---------------------------------------------------------------------------
  // LEVEL 3 — Independent Work / Book Page (TOC only, NO prose dumped)
  // ---------------------------------------------------------------------------
  if (selectedWorkId) {
    const work = WORK_BY_ID[selectedWorkId];
    if (work) {
      const scholar = SCHOLAR_BY_ID[work.scholarId];
      const book = INTERNAL_BOOK_BY_WORK_ID[work.id];
      const workBookmarkId = formatWorkBookmarkId(work.id);
      const isSaved = bookmarks.includes(workBookmarkId);

      const bookStats = getBookStats(book, isAr);
      const totalPages = bookStats.pages;
      const savedPos = book ? getLibraryBookPositionRecord(work.id) : null;
      let savedFlatNumber = 0;
      let hasResumablePos = false;
      if (book && savedPos && book.chapters[savedPos.chapterIdx]?.pages[savedPos.pageIdx]) {
        let counter = 0;
        for (let ci = 0; ci < book.chapters.length; ci += 1) {
          for (let pi = 0; pi < book.chapters[ci].pages.length; pi += 1) {
            counter += 1;
            if (ci === savedPos.chapterIdx && pi === savedPos.pageIdx) {
              savedFlatNumber = counter;
            }
          }
        }
        hasResumablePos = savedFlatNumber > 1;
      }

      const linkedArticles = book
        ? book.linkedArticleIds
            .map((id) => ARTICLE_BY_ID[id])
            .filter((a): a is NonNullable<typeof a> => Boolean(a))
        : [];

      const tocGroups: {
        label: string;
        chapters: { chapterIdx: number; ch: NonNullable<typeof book>['chapters'][number] }[];
      }[] = [];
      if (book) {
        book.chapters.forEach((ch, cIdx) => {
          const label =
            (isAr ? ch.partLabelAr : ch.partLabelEn) || (isAr ? 'الفصول' : 'Chapters');
          const existing = tocGroups.find((g) => g.label === label);
          if (existing) existing.chapters.push({ chapterIdx: cIdx, ch });
          else tocGroups.push({ label, chapters: [{ chapterIdx: cIdx, ch }] });
        });
      }

      return (
        <div className="zahed-enter max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
          {/* Clean Human Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted min-w-0">
              <button
                type="button"
                onClick={scholar ? () => onOpenScholar(scholar.id) : onBackToLibrary}
                className="inline-flex items-center gap-1.5 text-forest font-medium hover:underline underline-offset-4 cursor-pointer shrink-0"
              >
                <BackArrow className="w-3.5 h-3.5" />
                <span>
                  {scholar
                    ? isAr
                      ? `العودة إلى ${scholar.nameAr}`
                      : `Back to ${scholar.nameEn}`
                    : isAr
                      ? 'العودة إلى المكتبة'
                      : 'Back to Library'}
                </span>
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={onBackToLibrary}
                className="hover:text-forest cursor-pointer shrink-0"
              >
                {isAr ? 'مكتبة كبار العلماء' : 'Scholar Library'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => onToggleBookmark(workBookmarkId)}
              className={`h-9 px-3 rounded-md border text-xs inline-flex items-center gap-1.5 cursor-pointer ${
                isSaved
                  ? 'border-forest bg-olive-tint text-forest font-medium'
                  : 'border-line bg-paper text-ink-muted hover:text-ink'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? (isAr ? 'محفوظ' : 'Saved') : isAr ? 'حفظ إشارة' : 'Bookmark'}</span>
            </button>
          </div>

          {/* Book Overview Card */}
          <header className="p-6 sm:p-9 rounded-md bg-paper border border-line space-y-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-olive font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    {book
                      ? formatContentKindLabel(book.contentKind, lang)
                      : formatSourceClassLabel(work.sourceClass, lang)}
                  </span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-ink-subtle font-normal">
                  {formatSourceClassLabel(work.sourceClass, lang)}
                </span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-forest leading-tight">
                {isAr ? work.titleAr : work.titleEn}
              </h1>

              {scholar && (
                <p className="text-sm text-ink-muted">
                  <button
                    type="button"
                    onClick={() => onOpenScholar(scholar.id)}
                    className="text-forest font-medium hover:underline underline-offset-4 cursor-pointer"
                  >
                    {isAr ? scholar.fullNameAr : scholar.fullNameEn}
                  </button>
                  {work.publicationYear ? ` · ${formatNumber(work.publicationYear, lang)}` : ''}
                </p>
              )}
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-4 border-t border-line">
              <div>
                <dt className="text-ink-subtle mb-0.5">{isAr ? 'حالة الحقوق والإتاحة' : 'Rights & Availability'}</dt>
                <dd className="text-ink">
                  {formatCopyrightLabel(work.copyrightStatus, lang)} ·{' '}
                  {formatAvailabilityLabel(work.textAvailability, lang)}
                </dd>
              </div>
              {work.publisher && (
                <div>
                  <dt className="text-ink-subtle mb-0.5">{isAr ? 'الناشر' : 'Publisher'}</dt>
                  <dd className="text-ink">{work.publisher}</dd>
                </div>
              )}
              {book && (
                <div>
                  <dt className="text-ink-subtle mb-0.5">{isAr ? 'حجم الدراسة المتاحة' : 'Study Depth'}</dt>
                  <dd className="text-ink">
                    {isAr
                      ? `${formatNumber(bookStats.chapters, 'ar')} فصول · ${formatNumber(bookStats.pages, 'ar')} صفحات · نحو ${formatNumber(bookStats.words, 'ar')} كلمة (${formatNumber(bookStats.minutes, 'ar')} د)`
                      : `${bookStats.chapters} chapters · ${bookStats.pages} pages · ~${formatNumber(bookStats.words, 'en')} words (${bookStats.minutes} min)`}
                  </dd>
                </div>
              )}
            </dl>

            <p className="text-xs text-ink-muted leading-relaxed pt-3 border-t border-line">
              {book
                ? isAr
                  ? book.coverageNoticeAr
                  : book.coverageNoticeEn
                : isAr
                  ? 'بيانات تعريفية فقط؛ لم تُدرَج فصول دراسية بعد.'
                  : 'Bibliographic profile only; study chapters have not yet been added.'}
            </p>

            {/* Primary Reading Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {book ? (
                <>
                  <button
                    type="button"
                    onClick={() => onReadWork(work.id, { chapterIdx: 0, pageIdx: 0, resume: false })}
                    className="h-10 px-5 rounded-md bg-forest text-white text-sm font-medium inline-flex items-center gap-2 hover:opacity-95 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{isAr ? 'ابدأ القراءة' : 'Start Reading'}</span>
                  </button>

                  {hasResumablePos && (
                    <button
                      type="button"
                      onClick={() => onReadWork(work.id, { resume: true })}
                      className="h-10 px-4 rounded-md border border-line-strong bg-surface text-sm text-forest font-medium hover:border-forest cursor-pointer"
                    >
                      {isAr
                        ? `متابعة القراءة (${formatPaginationText(savedFlatNumber, totalPages, 'ar')})`
                        : `Resume (${formatPaginationText(savedFlatNumber, totalPages, 'en')})`}
                    </button>
                  )}
                </>
              ) : (
                <p className="text-xs text-ink-subtle">
                  {isAr ? 'بيانات تعريفية فقط؛ لم يُضف نص مقروء بعد.' : 'Bibliographic profile only; no readable study yet.'}
                </p>
              )}

              <button
                type="button"
                onClick={() => onOpenReferences(work.refId)}
                className="h-10 px-3.5 rounded-md border border-line text-xs text-ink-muted hover:text-forest hover:border-forest inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{isAr ? 'بطاقة المرجع' : 'Reference Entry'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </header>

          {/* Clickable Table of Contents ONLY (Zero Body Prose Dumped) */}
          {book && (
            <section className="space-y-5">
              <h2 className="font-editorial text-2xl font-bold text-forest">
                {isAr ? 'فهرس الكتاب والفصول' : 'Table of Contents'}
              </h2>

              <div className="space-y-4">
                {tocGroups.map((group) => (
                  <div key={group.label} className="space-y-3">
                    {tocGroups.length > 1 && (
                      <div className="text-xs font-semibold text-olive px-1">{group.label}</div>
                    )}
                    <div className="space-y-3">
                      {group.chapters.map(({ chapterIdx: cIdx, ch }) => {
                        const chWords = ch.pages.reduce(
                          (sum, p) => sum + countWords(isAr ? p.bodyAr : p.bodyEn),
                          0
                        );
                        return (
                          <div
                            key={ch.id}
                            className="rounded-md bg-paper border border-line overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={() => onReadWork(work.id, { chapterIdx: cIdx, pageIdx: 0, resume: false })}
                              className="w-full px-5 py-4 bg-surface/60 border-b border-line flex items-start justify-between gap-4 text-start hover:bg-olive-tint/50 transition-colors cursor-pointer"
                            >
                              <div className="min-w-0 space-y-1">
                                <div className="text-sm font-bold text-ink">
                                  {formatNumber(ch.chapterNum, lang)}. {isAr ? ch.titleAr : ch.titleEn}
                                </div>
                                {(isAr ? ch.summaryAr : ch.summaryEn) && (
                                  <p className="text-xs text-ink-muted leading-relaxed">
                                    {isAr ? ch.summaryAr : ch.summaryEn}
                                  </p>
                                )}
                              </div>
                              <span className="text-[11px] text-olive shrink-0 pt-0.5">
                                {isAr
                                  ? `${formatNumber(ch.pages.length, 'ar')} ص · ${formatNumber(chWords, 'ar')} ك`
                                  : `${ch.pages.length} pp · ${chWords} w`}
                              </span>
                            </button>

                          <ul className="divide-y divide-line/80">
                            {ch.pages.map((p, pIdx) => (
                              <li key={p.id}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onReadWork(work.id, { chapterIdx: cIdx, pageIdx: pIdx, resume: false })
                                  }
                                  className="w-full px-5 py-3 flex items-center justify-between gap-4 text-start hover:bg-canvas/70 transition-colors cursor-pointer group"
                                >
                                  <span className="text-sm text-ink-muted group-hover:text-forest transition-colors line-clamp-1">
                                    {sanitizeEditorialHeading(isAr ? p.headingAr : p.headingEn, lang)}
                                  </span>
                                  <div className="flex items-center gap-2 shrink-0 text-xs text-ink-subtle">
                                    <span>{formatNumber(p.digitalLocation, lang)}</span>
                                    <OpenChevron className="w-3.5 h-3.5 group-hover:text-forest" />
                                  </div>
                                </button>
                              </li>
                            ))}
                          </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Linked Encyclopedia Articles */}
          {linkedArticles.length > 0 && (
            <section className="pt-4 border-t border-line space-y-3">
              <h2 className="font-editorial text-xl font-bold text-ink flex items-center gap-2">
                <FileText className="w-4 h-4 text-olive" />
                <span>{isAr ? 'موضوعات مرتبطة في الموسوعة' : 'Related Encyclopedia Topics'}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {linkedArticles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => onOpenArticle(art.id)}
                    className="p-3.5 rounded-md bg-paper border border-line hover:border-forest text-start transition-colors cursor-pointer"
                  >
                    <div className="text-sm font-medium text-ink line-clamp-1">
                      {isAr ? art.titleAr : art.titleEn}
                    </div>
                    <div className="text-[11px] text-olive mt-0.5">
                      {formatVolumeLabel(art.volumeId, lang)}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      );
    }
  }

  // ---------------------------------------------------------------------------
  // LEVEL 2 — Independent Scholar Profile Screen
  // ---------------------------------------------------------------------------
  if (selectedScholarId) {
    const activeScholar = SCHOLAR_BY_ID[selectedScholarId];
    if (activeScholar) {
      const activeWorks = WORKS_BY_SCHOLAR_ID[activeScholar.id] || [];
      const activeArticles = articlesByScholarId[activeScholar.id];

      return (
        <div className="zahed-enter max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
          {/* Clean Human Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
            <button
              type="button"
              onClick={onBackToLibrary}
              className="inline-flex items-center gap-1.5 text-xs text-forest font-medium hover:underline underline-offset-4 cursor-pointer"
            >
              <BackArrow className="w-3.5 h-3.5" />
              <span>{isAr ? 'العودة إلى مكتبة كبار العلماء' : 'Back to Scholar Library'}</span>
            </button>
            <span className="text-xs text-ink-subtle">
              {formatScholarCategoryLabel(activeScholar.category, lang)}
            </span>
          </div>

          <article className="p-6 sm:p-9 rounded-md bg-paper border border-line space-y-8">
            <header className="space-y-2 pb-6 border-b border-line">
              <p className="text-xs text-forest font-medium">
                {formatScholarCategoryLabel(activeScholar.category, lang)}
              </p>
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-forest leading-tight">
                {isAr ? activeScholar.nameAr : activeScholar.nameEn}
              </h1>
              <p className="text-sm text-ink-muted">
                {isAr ? activeScholar.fullNameAr : activeScholar.fullNameEn}
              </p>
              {(activeScholar.eraLabelAr || activeScholar.eraLabelEn) && (
                <p className="text-xs text-olive">
                  {isAr ? activeScholar.eraLabelAr : activeScholar.eraLabelEn}
                </p>
              )}
            </header>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pb-6 border-b border-line">
              <div>
                <dt className="text-ink-subtle mb-1">{isAr ? 'الولادة / التأسيس' : 'Birth / Founded'}</dt>
                <dd className="text-ink font-medium">
                  {sanitizeProseForReader(isAr ? activeScholar.birthAr : activeScholar.birthEn, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-ink-subtle mb-1">{isAr ? 'الوفاة / الحالة' : 'Death / Status'}</dt>
                <dd className="text-ink font-medium">
                  {sanitizeProseForReader(isAr ? activeScholar.deathAr : activeScholar.deathEn, lang)}
                </dd>
              </div>
              <div>
                <dt className="text-ink-subtle mb-1">{isAr ? 'الموطن العلمي' : 'Region'}</dt>
                <dd className="text-ink">{isAr ? activeScholar.regionAr : activeScholar.regionEn}</dd>
              </div>
              <div>
                <dt className="text-ink-subtle mb-1">{isAr ? 'مجالات التخصص' : 'Disciplines'}</dt>
                <dd className="text-ink">
                  {(isAr ? activeScholar.disciplinesAr : activeScholar.disciplinesEn).join(' · ')}
                </dd>
              </div>
            </dl>

            <div className="space-y-4">
              <h2 className="font-editorial text-xl font-bold text-ink">
                {isAr ? 'نبذة ودوره في الموسوعة' : 'Biography & Role'}
              </h2>
              <p className="text-[0.98rem] text-ink-muted leading-[1.95]">
                {sanitizeProseForReader(isAr ? activeScholar.bioAr : activeScholar.bioEn, lang)}
              </p>
              {(activeScholar.agreementDivergenceAr || activeScholar.agreementDivergenceEn) && (
                <div className="p-4 rounded-md bg-olive-tint/60 border border-line space-y-1.5">
                  <div className="text-[11px] font-semibold text-forest flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-olive" />
                    <span>{isAr ? 'قراءة نقدية متزنة:' : 'Balanced Critical Note:'}</span>
                  </div>
                  <p className="text-xs text-ink leading-relaxed">
                    {sanitizeProseForReader(
                      (isAr ? activeScholar.agreementDivergenceAr : activeScholar.agreementDivergenceEn) || '',
                      lang
                    )}
                  </p>
                </div>
              )}
            </div>

            {/* Available Works — Each opens Level 3 Independent Book Page */}
            <section className="space-y-3 pt-5 border-t border-line">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-xl font-bold text-ink flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-olive" />
                  <span>{isAr ? 'المؤلفات والدراسات المتاحة' : 'Available Works & Studies'}</span>
                </h2>
                <button
                  type="button"
                  onClick={() => onOpenReferences(activeScholar.primaryRefIds[0])}
                  className="text-xs text-forest hover:underline underline-offset-4 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{isAr ? 'فهرس المراجع' : 'References'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {activeWorks.length === 0 ? (
                <p className="text-xs text-ink-subtle leading-relaxed">
                  {isAr ? 'لا يوجد كتاب مستقل مفهرس هنا بعد.' : 'No standalone work indexed yet.'}
                </p>
              ) : (
                <div className="space-y-3">
                  {activeWorks.map((w) => {
                    const book = INTERNAL_BOOK_BY_WORK_ID[w.id];
                    const canRead = Boolean(w.hasInternalReaderContent && book);
                    const stats = getBookStats(book, isAr);
                    const savedPos = book ? getLibraryBookPositionRecord(w.id) : null;
                    let hasSavedLaterPage = false;
                    if (book && savedPos && book.chapters[savedPos.chapterIdx]?.pages[savedPos.pageIdx]) {
                      hasSavedLaterPage = savedPos.chapterIdx > 0 || savedPos.pageIdx > 0;
                    }
                    const previewSummary =
                      book?.chapters[0] && (isAr ? book.chapters[0].summaryAr : book.chapters[0].summaryEn);

                    return (
                      <div
                        key={w.id}
                        className="p-5 rounded-md bg-surface/60 border border-line space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-subtle">
                          <span>
                            {book
                              ? formatContentKindLabel(book.contentKind, lang)
                              : formatSourceClassLabel(w.sourceClass, lang)}
                          </span>
                          <span>
                            {formatCopyrightLabel(w.copyrightStatus, lang)} ·{' '}
                            {formatAvailabilityLabel(w.textAvailability, lang)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            canRead
                              ? onReadWork(w.id, { chapterIdx: 0, pageIdx: 0, resume: false })
                              : onOpenWork(w.id)
                          }
                          className="text-start font-editorial font-bold text-lg text-forest hover:underline underline-offset-4 cursor-pointer block leading-snug"
                        >
                          {isAr ? w.titleAr : w.titleEn}
                        </button>

                        {previewSummary && (
                          <p className="text-xs text-ink-muted leading-relaxed">{previewSummary}</p>
                        )}

                        {book && (
                          <div className="text-[11px] text-olive font-medium">
                            {isAr
                              ? `${formatNumber(stats.chapters, 'ar')} فصول · ${formatNumber(stats.pages, 'ar')} صفحات · نحو ${formatNumber(stats.words, 'ar')} كلمة (${formatNumber(stats.minutes, 'ar')} د قراءة)`
                              : `${stats.chapters} chapters · ${stats.pages} pages · ~${formatNumber(stats.words, 'en')} words (${stats.minutes} min read)`}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {canRead ? (
                            <>
                              <button
                                type="button"
                                onClick={() => onReadWork(w.id, { chapterIdx: 0, pageIdx: 0, resume: false })}
                                className="h-9 px-4 rounded-md bg-forest text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer"
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>{isAr ? 'اقرأ الكتاب مباشرة' : 'Read Directly'}</span>
                              </button>
                              {hasSavedLaterPage && (
                                <button
                                  type="button"
                                  onClick={() => onReadWork(w.id, { resume: true })}
                                  className="h-9 px-3.5 rounded-md border border-forest/40 bg-olive-tint/60 text-xs text-forest font-medium hover:border-forest cursor-pointer"
                                >
                                  {isAr ? 'متابعة القراءة' : 'Resume'}
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => onOpenWork(w.id)}
                                className="h-9 px-3.5 rounded-md border border-line-strong bg-paper text-xs text-ink hover:border-forest cursor-pointer"
                              >
                                {isAr ? 'فهرس الفصول' : 'Table of Contents'}
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onOpenWork(w.id)}
                              className="h-9 px-4 rounded-md bg-forest text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>{isAr ? 'عرض بيانات الكتاب' : 'View Book Details'}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Linked Encyclopedia Topics */}
            {activeArticles && activeArticles.readable.length > 0 && (
              <section className="space-y-3 pt-5 border-t border-line">
                <h2 className="font-editorial text-xl font-bold text-ink flex items-center gap-2">
                  <FileText className="w-4 h-4 text-olive" />
                  <span>{isAr ? 'موضوعات مستفيدة منه في الموسوعة' : 'Related Encyclopedia Articles'}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeArticles.readable.slice(0, 12).map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => onOpenArticle(art.id)}
                      className="p-3 rounded-md bg-olive-tint/60 border border-forest/20 hover:border-forest text-start transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-medium text-ink line-clamp-1">
                        {isAr ? art.titleAr : art.titleEn}
                      </div>
                      <div className="text-[10px] text-olive mt-0.5">
                        {formatVolumeLabel(art.volumeId, lang)}
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Related Volumes */}
            <div className="pt-5 border-t border-line flex flex-wrap items-center gap-3 text-xs">
              <span className="text-ink-subtle">{isAr ? 'المجلدات المرتبطة:' : 'Related volumes:'}</span>
              {activeScholar.relatedVolumeIds.map((vid) => (
                <button
                  key={vid}
                  type="button"
                  onClick={() => onJumpToVolume(vid)}
                  className="text-olive hover:text-forest hover:underline underline-offset-4 cursor-pointer"
                >
                  {formatVolumeLabel(vid, lang)}
                </button>
              ))}
            </div>
          </article>
        </div>
      );
    }
  }

  // ---------------------------------------------------------------------------
  // LEVEL 2B — Standalone Selected Heritage Text Reading Page
  // ---------------------------------------------------------------------------
  if (selectedHeritageId) {
    const entry = HERITAGE_SELECTED_TEXTS.find((h) => h.id === selectedHeritageId);
    if (entry) {
      const scholar = SCHOLAR_BY_ID[entry.scholarId];
      const work = WORK_BY_ID[entry.workId];
      const book = INTERNAL_BOOK_BY_WORK_ID[entry.workId];
      const isVerifiedQuote =
        entry.kind === 'verified_primary_source' && Boolean(entry.verbatimTextAr);

      return (
        <div className="zahed-enter max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
            <button
              type="button"
              onClick={() => {
                setSelectedHeritageId(null);
                scrollTopSafe();
              }}
              className="inline-flex items-center gap-1.5 text-xs text-forest font-medium hover:underline underline-offset-4 cursor-pointer"
            >
              <BackArrow className="w-3.5 h-3.5" />
              <span>{isAr ? 'العودة إلى نصوص تراثية مختارة' : 'Back to Selected Heritage Texts'}</span>
            </button>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border text-[11px] font-medium ${heritageKindClasses(
                entry.kind
              )}`}
            >
              {entry.kind === 'verified_primary_source' ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : entry.kind === 'needs_verification' ? (
                <AlertCircle className="w-3.5 h-3.5" />
              ) : (
                <Quote className="w-3.5 h-3.5" />
              )}
              <span>{formatHeritageKindLabel(entry.kind, isAr)}</span>
            </span>
          </div>

          <article className="p-6 sm:p-10 rounded-md bg-paper border border-line space-y-8">
            <header className="space-y-3 pb-6 border-b border-line">
              <div className="flex flex-wrap items-center gap-2 text-xs text-olive font-medium">
                <span>{scholar ? (isAr ? scholar.nameAr : scholar.nameEn) : ''}</span>
                {work && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{isAr ? work.titleAr : work.titleEn}</span>
                  </>
                )}
              </div>
              <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-forest leading-tight">
                {isAr ? entry.titleAr : entry.titleEn}
              </h1>
            </header>

            {isVerifiedQuote && (
              <section className="p-6 rounded-md bg-olive-tint/70 border border-forest/20 space-y-2">
                <div className="text-[11px] font-semibold text-forest flex items-center gap-1.5">
                  <Quote className="w-3.5 h-3.5 text-olive" />
                  <span>{isAr ? 'النص الأصلي الموثّق' : 'Verified Primary Text'}</span>
                </div>
                <blockquote className="font-editorial text-xl sm:text-2xl text-ink leading-[1.9]">
                  {isAr ? entry.verbatimTextAr : entry.verbatimTextEn}
                </blockquote>
              </section>
            )}

            <section className="space-y-3">
              <h2 className="font-editorial text-xl font-bold text-ink">
                {isVerifiedQuote
                  ? isAr
                    ? 'الشرح والتحليل الموسوعي'
                    : 'Analytical Explanation'
                  : isAr
                    ? 'عرض المعنى والتحليل (ليس اقتباسًا حرفيًا)'
                    : 'Meaning & Analytical Paraphrase (Not Verbatim)'}
              </h2>
              <p className="text-[1.03rem] text-ink-muted leading-[2]">
                {isAr ? entry.explanationAr : entry.explanationEn}
              </p>
            </section>

            <section className="p-4 sm:p-5 rounded-md bg-surface/80 border border-line space-y-3 text-xs leading-relaxed">
              <div>
                <div className="font-semibold text-ink mb-0.5">
                  {isAr ? 'حالة التوثيق والمصدر' : 'Source Verification Status'}
                </div>
                <p className="text-ink-muted">
                  {isAr ? entry.sourceVerificationAr : entry.sourceVerificationEn}
                </p>
              </div>
              <div className="pt-2 border-t border-line/70">
                <div className="font-semibold text-ink mb-0.5">
                  {isAr ? 'ملاحظة الطبعة والحقوق' : 'Edition & Rights Note'}
                </div>
                <p className="text-ink-muted">
                  {isAr ? entry.editionNoteAr : entry.editionNoteEn}
                </p>
              </div>
            </section>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-line">
              {book && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedHeritageId(null);
                    onReadWork(entry.workId, { chapterIdx: 0, pageIdx: 0, resume: false });
                  }}
                  className="h-10 px-5 rounded-md bg-forest text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{isAr ? 'افتح دراسة الكتاب' : 'Open Book Study'}</span>
                </button>
              )}
              {scholar && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedHeritageId(null);
                    onOpenScholar(scholar.id);
                  }}
                  className="h-10 px-4 rounded-md border border-line-strong bg-surface text-xs text-ink hover:border-forest cursor-pointer"
                >
                  {isAr ? `صفحة ${scholar.nameAr}` : scholar.nameEn}
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenReferences(entry.refId)}
                className="h-10 px-4 rounded-md border border-line text-xs text-ink-muted hover:text-forest hover:border-forest inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{isAr ? 'بطاقة المرجع' : 'Reference Entry'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        </div>
      );
    }
  }

  // ---------------------------------------------------------------------------
  // LEVEL 1 — Library Directory Screen (Clean Mode Switcher: Directory / Texts / Path)
  // ---------------------------------------------------------------------------
  const filteredHeritageTexts = HERITAGE_SELECTED_TEXTS.filter(
    (h) => heritageFilter === 'all' || h.kind === heritageFilter
  );

  return (
    <div className="zahed-enter max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      <header className="pb-8 border-b border-line space-y-4">
        <p className="text-xs font-medium text-olive">
          {isAr ? 'مكتبة مستقلة داخل الموسوعة' : 'Standalone Library Within the Encyclopedia'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-forest leading-tight">
          {isAr ? 'مكتبة كبار العلماء والمؤلفات' : 'Library of Scholars & Works'}
        </h1>
        <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
          {isAr
            ? 'تضم أعلام التراث الإسلامي، ورواد علم النفس الحديث، والباحثين المعاصرين، والهيئات المرجعية. اختر عالمًا لفتح صفحته المستقلة واستعراض مؤلفاته وفصولها دون ازدحام.'
            : 'Bring together classical Islamic scholars, modern psychology pioneers, contemporary researchers, and institutional references. Choose any scholar to open their dedicated profile and works.'}
        </p>
        <div className="pt-1 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-subtle">
          <span className="text-ink font-medium">
            {isAr
              ? `${formatNumber(SCHOLARS_DB.length, 'ar')} عالمًا وهيئة`
              : `${SCHOLARS_DB.length} scholars & bodies`}
          </span>
          <span className="text-forest font-medium">
            {isAr
              ? `${formatNumber(SCHOLAR_WORKS_DB.length, 'ar')} دراسة ومؤلفًا مقروءًا`
              : `${SCHOLAR_WORKS_DB.length} readable studies & summaries`}
          </span>
          <span className="text-olive font-medium">
            {isAr
              ? `${formatNumber(libraryTotals.chapters, 'ar')} فصلًا · ${formatNumber(libraryTotals.pages, 'ar')} صفحة · نحو ${formatNumber(libraryTotals.words, 'ar')} كلمة`
              : `${libraryTotals.chapters} chapters · ${libraryTotals.pages} pages · ~${formatNumber(libraryTotals.words, 'en')} words`}
          </span>
        </div>

        {/* Library Track Switcher */}
        <div
          role="tablist"
          aria-label={isAr ? 'أقسام مكتبة العلماء' : 'Scholar Library sections'}
          className="pt-3 flex flex-wrap gap-2"
        >
          {(
            [
              {
                id: 'scholars' as const,
                labelAr: 'دليل العلماء والمؤلفات',
                labelEn: 'Scholars & Works',
                icon: BookOpen,
              },
              {
                id: 'heritage_texts' as const,
                labelAr: `نصوص تراثية مختارة (${formatNumber(HERITAGE_SELECTED_TEXTS.length, 'ar')})`,
                labelEn: `Selected Heritage Texts (${HERITAGE_SELECTED_TEXTS.length})`,
                icon: Quote,
              },
              {
                id: 'reading_path' as const,
                labelAr: 'من أين أبدأ القراءة؟',
                labelEn: 'Where Do I Start?',
                icon: Compass,
              },
            ] as const
          ).map(({ id, labelAr, labelEn, icon: Icon }) => {
            const active = libraryMode === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setLibraryMode(id);
                  setSelectedHeritageId(null);
                  scrollTopSafe();
                }}
                className={`h-10 px-4 rounded-md border text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-forest text-white border-forest'
                    : 'bg-paper text-ink-muted border-line hover:border-forest hover:text-forest'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{isAr ? labelAr : labelEn}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* TRACK 2 — Selected Heritage Texts */}
      {libraryMode === 'heritage_texts' && (
        <section className="space-y-6">
          <div className="p-4 sm:p-5 rounded-md bg-olive-tint/60 border border-line space-y-1.5">
            <h2 className="font-editorial text-xl font-bold text-forest">
              {isAr ? 'نصوص تراثية مختارة بمنهجية توثيق أمينة' : 'Selected Heritage Texts With Transparent Verification'}
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed max-w-3xl">
              {isAr
                ? 'نفصل بوضوح بين النص الأصلي الموثّق الذي يُدرَج بحرفه، وبين إعادة الصياغة التحليلية لمعنى الفكرة، وبين المواد التي لا تزال تنتظر تحققًا بشريًا من الطبعة المعتمدة. لا نختلق اقتباسًا ولا رقم صفحة.'
                : 'We clearly separate verbatim verified primary texts, original analytical paraphrases, and items pending human edition checks. No quotes or print page numbers are fabricated.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-surface border border-line rounded-md w-fit">
            {(
              [
                ['all', isAr ? `الكل (${formatNumber(HERITAGE_SELECTED_TEXTS.length, 'ar')})` : `All (${HERITAGE_SELECTED_TEXTS.length})`],
                ['verified_primary_source', formatHeritageKindLabel('verified_primary_source', isAr)],
                ['analytical_paraphrase', formatHeritageKindLabel('analytical_paraphrase', isAr)],
                ['needs_verification', formatHeritageKindLabel('needs_verification', isAr)],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setHeritageFilter(key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                  heritageFilter === key
                    ? 'bg-paper text-forest font-semibold shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredHeritageTexts.map((item) => {
              const sch = SCHOLAR_BY_ID[item.scholarId];
              const work = WORK_BY_ID[item.workId];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedHeritageId(item.id);
                    scrollTopSafe();
                  }}
                  className="p-5 rounded-md bg-paper border border-line hover:border-forest text-start transition-colors cursor-pointer flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-olive font-medium">
                        {sch ? (isAr ? sch.nameAr : sch.nameEn) : ''}
                        {work ? ` · ${isAr ? work.titleAr : work.titleEn}` : ''}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-sm border text-[10px] font-medium ${heritageKindClasses(
                          item.kind
                        )}`}
                      >
                        {formatHeritageKindLabel(item.kind, isAr)}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-ink group-hover:text-forest leading-snug">
                      {isAr ? item.titleAr : item.titleEn}
                    </h3>
                    {item.kind === 'verified_primary_source' && item.verbatimTextAr && (
                      <p className="font-editorial text-base text-forest/90 line-clamp-2 leading-relaxed">
                        {isAr ? item.verbatimTextAr : item.verbatimTextEn}
                      </p>
                    )}
                    <p className="text-xs text-ink-muted leading-relaxed line-clamp-3">
                      {isAr ? item.explanationAr : item.explanationEn}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-line/70 flex items-center justify-between text-[11px] text-forest font-medium">
                    <span>{isAr ? 'قراءة البطاقة كاملة' : 'Read full entry'}</span>
                    <OpenChevron className="w-3.5 h-3.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* TRACK 3 — Guided Progressive Reading Path */}
      {libraryMode === 'reading_path' && (
        <section className="space-y-6">
          <div className="p-4 sm:p-5 rounded-md bg-olive-tint/60 border border-line space-y-1.5">
            <h2 className="font-editorial text-xl font-bold text-forest">
              {isAr ? 'من أين أبدأ القراءة في مكتبة العلماء؟' : 'Where Should I Start Reading?'}
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed max-w-3xl">
              {isAr
                ? 'مسار قراءة تدريجي من ثماني خطوات ينتقل بك بهدوء من ضبط المصطلح والأصل النبوي إلى التراث النفسي والاجتماعي ثم الحوار مع العلم الحديث وأدوات التطبيق اليومية.'
                : 'An eight-step progressive path moving calmly from vocabulary and Prophetic grounding through classical psychology and society to modern dialogue and everyday reflection tools.'}
            </p>
          </div>

          <ol className="space-y-4">
            {GUIDED_READING_PATH.map((step) => {
              const sch = SCHOLAR_BY_ID[step.scholarId];
              const work = WORK_BY_ID[step.workId];
              const book = INTERNAL_BOOK_BY_WORK_ID[step.workId];
              const stats = getBookStats(book, isAr);

              return (
                <li
                  key={step.stepNum}
                  className="p-5 sm:p-6 rounded-md bg-paper border border-line space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="text-xs font-semibold text-olive">
                        {isAr ? step.stageLabelAr : step.stageLabelEn}
                      </div>
                      <h3 className="font-editorial text-2xl font-bold text-forest leading-snug">
                        {work ? (isAr ? work.titleAr : work.titleEn) : ''}
                      </h3>
                      <p className="text-xs text-ink-muted">
                        {sch ? (isAr ? sch.fullNameAr : sch.fullNameEn) : ''}
                        {book && (
                          <span>
                            {' · '}
                            {isAr
                              ? `${formatNumber(stats.chapters, 'ar')} فصول · ${formatNumber(stats.pages, 'ar')} ص`
                              : `${stats.chapters} ch · ${stats.pages} pp`}
                          </span>
                        )}
                      </p>
                    </div>
                    <span className="h-9 w-9 rounded-full bg-olive-tint border border-forest/20 text-forest font-editorial font-bold text-base inline-flex items-center justify-center shrink-0">
                      {formatNumber(step.stepNum, lang)}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed pt-3 border-t border-line/70">
                    <div>
                      <div className="font-semibold text-ink mb-1">
                        {isAr ? 'لماذا تقرؤه في هذه المرحلة؟' : 'Why read it now?'}
                      </div>
                      <p className="text-ink-muted">{isAr ? step.whyReadAr : step.whyReadEn}</p>
                    </div>
                    <div>
                      <div className="font-semibold text-ink mb-1">
                        {isAr ? 'ماذا ستكتسب منه؟' : 'What you will gain'}
                      </div>
                      <p className="text-ink-muted">{isAr ? step.whatYouGainAr : step.whatYouGainEn}</p>
                    </div>
                    <div>
                      <div className="font-semibold text-ink mb-1">
                        {isAr ? 'المتطلب السابق' : 'Prerequisite'}
                      </div>
                      <p className="text-ink-muted">{isAr ? step.prerequisiteAr : step.prerequisiteEn}</p>
                    </div>
                    <div>
                      <div className="font-semibold text-ink mb-1">
                        {isAr ? 'الخطوة التالية' : 'Next step'}
                      </div>
                      <p className="text-ink-muted">{isAr ? step.nextStepAr : step.nextStepEn}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    {book && (
                      <button
                        type="button"
                        onClick={() =>
                          onReadWork(step.workId, { chapterIdx: 0, pageIdx: 0, resume: false })
                        }
                        className="h-9 px-4 rounded-md bg-forest text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{isAr ? 'اقرأ الكتاب مباشرة' : 'Read Book'}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenWork(step.workId)}
                      className="h-9 px-3.5 rounded-md border border-line-strong bg-surface text-xs text-ink hover:border-forest cursor-pointer"
                    >
                      {isAr ? 'فهرس الفصول' : 'Table of Contents'}
                    </button>
                    {sch && (
                      <button
                        type="button"
                        onClick={() => onOpenScholar(sch.id)}
                        className="h-9 px-3.5 rounded-md border border-line text-xs text-ink-muted hover:text-forest hover:border-forest cursor-pointer"
                      >
                        {isAr ? `سيرة ${sch.nameAr}` : sch.nameEn}
                      </button>
                    )}
                    {!step.nextWorkId && (
                      <button
                        type="button"
                        onClick={() => onOpenArticle('M03.B01.C01.S01.A01')}
                        className="h-9 px-4 rounded-md border border-forest/40 bg-olive-tint text-xs text-forest font-medium inline-flex items-center gap-1 hover:border-forest cursor-pointer"
                      >
                        <span>{isAr ? 'انتقل إلى «تكوين الشخصية»' : 'Open Formation of Personality'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {/* TRACK 1 — Category Tabs, Search & Scholars Directory */}
      {libraryMode === 'scholars' && (
        <>
          <div className="space-y-4">
            <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-surface border border-line rounded-md">
            {(
              ['all', 'classical_islamic', 'modern_psychology', 'contemporary_research', 'institutional'] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-paper text-forest font-semibold shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {cat === 'all'
                  ? isAr
                    ? `الكل (${formatNumber(categoryCounts.all, 'ar')})`
                    : `All (${categoryCounts.all})`
                  : `${formatScholarCategoryLabel(cat, lang)} (${formatNumber(categoryCounts[cat], lang)})`}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-ink-subtle absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAr ? 'ابحث باسم عالم أو كتاب...' : 'Search scholar or book...'}
              aria-label={isAr ? 'البحث في مكتبة العلماء' : 'Search scholar library'}
              className="w-full h-10 ps-9 pe-9 rounded-md bg-paper border border-line text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-olive"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={strings.actions.clearSearch}
                className="absolute top-1/2 -translate-y-1/2 end-2.5 text-ink-subtle hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Direct Book Matches → Open Level 3 Independent Book Page */}
        {query.trim() && internalBookMatches.length > 0 && (
          <div className="p-4 rounded-md bg-olive-tint/50 border border-line space-y-2.5">
            <div className="text-xs font-semibold text-forest">
              {isAr
                ? `كتب ومصنفات مطابقة (${formatNumber(internalBookMatches.length, 'ar')})`
                : `Matching works (${internalBookMatches.length})`}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {internalBookMatches.map((hit) => (
                <button
                  key={hit.workId}
                  type="button"
                  onClick={() => onOpenWork(hit.workId)}
                  className="p-3 rounded bg-paper border border-line hover:border-forest text-start transition-colors cursor-pointer space-y-1"
                >
                  <div className="text-xs font-semibold text-ink line-clamp-1">{hit.title}</div>
                  <div className="text-[11px] text-ink-subtle line-clamp-1">
                    {hit.scholarName} · {hit.matchDetail}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Scholars Directory Grid */}
      {filteredScholars.length === 0 ? (
        <div className="p-10 text-center bg-paper border border-line rounded-md text-sm text-ink-muted">
          {strings.misc.emptySearch}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-xs text-ink-subtle">
            {isAr
              ? `عرض ${formatNumber(filteredScholars.length, 'ar')} من ${formatNumber(SCHOLARS_DB.length, 'ar')}`
              : `Showing ${filteredScholars.length} of ${SCHOLARS_DB.length}`}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredScholars.map((s) => {
              const works = WORKS_BY_SCHOLAR_ID[s.id] || [];
              let sChapters = 0;
              let sPages = 0;
              for (const w of works) {
                const b = INTERNAL_BOOK_BY_WORK_ID[w.id];
                if (b) {
                  sChapters += b.chapters.length;
                  sPages += b.chapters.reduce((sum, ch) => sum + ch.pages.length, 0);
                }
              }
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onOpenScholar(s.id)}
                  className="p-5 rounded-md bg-paper border border-line hover:border-forest text-start transition-colors cursor-pointer flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-1.5">
                    <div className="text-[11px] text-olive font-medium">
                      {formatScholarCategoryLabel(s.category, lang)}
                    </div>
                    <h2 className="font-editorial text-xl font-bold text-ink group-hover:text-forest transition-colors leading-snug">
                      {isAr ? s.nameAr : s.nameEn}
                    </h2>
                    <p className="text-xs text-ink-muted line-clamp-1">
                      {isAr ? s.fullNameAr : s.fullNameEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-line/70 flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-ink-subtle truncate">
                      {(isAr ? s.eraLabelAr : s.eraLabelEn) || (isAr ? s.regionAr : s.regionEn)}
                    </span>
                    <span className="text-forest font-medium inline-flex items-center gap-1 shrink-0">
                      {sPages > 0
                        ? isAr
                          ? `${formatNumber(sChapters, 'ar')} فصول · ${formatNumber(sPages, 'ar')} ص`
                          : `${sChapters} ch · ${sPages} pp`
                        : works.length > 0
                          ? isAr
                            ? `${formatNumber(works.length, 'ar')} مصنف`
                            : `${works.length} work${works.length > 1 ? 's' : ''}`
                          : isAr
                            ? 'عرض'
                            : 'View'}
                      <OpenChevron className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};
