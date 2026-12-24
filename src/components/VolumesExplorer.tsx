import React, { useMemo, useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import { Direction, LanguageCode, SourceClass } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import { ENCYCLOPEDIA_STATS, VOLUMES } from '../data/volumes';
import { normalizeArabicText } from '../utils/readerStorage';
import {
  cleanVolumeTitle,
  formatCompactFraction,
  formatFullVolumeDisplay,
  formatNumber,
  formatSourceClassLabel,
  formatVolumeLabel,
  sanitizeEditorialHeading,
  sanitizeProseForReader,
} from '../utils/editorialPresenter';

type ReaderAvailabilityFilter = 'all' | 'readable' | 'planned';

interface VolumesExplorerProps {
  lang: LanguageCode;
  dir: Direction;
  strings: UIStrings;
  selectedVolumeId: string | null;
  selectedBookId?: string | null;
  bookmarks: string[];
  onSelectVolume: (volumeId: string | null) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenBookReader?: (volumeId: string, articleId?: string | null) => void;
}

export const VolumesExplorer: React.FC<VolumesExplorerProps> = ({
  lang,
  dir,
  strings,
  selectedVolumeId,
  selectedBookId,
  bookmarks,
  onSelectVolume,
  onOpenArticle,
  onOpenBookReader,
}) => {
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | SourceClass>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<ReaderAvailabilityFilter>('all');
  const [openBooks, setOpenBooks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (selectedVolumeId) {
      const v = VOLUMES.find((x) => x.id === selectedVolumeId);
      if (v) {
        const next: Record<string, boolean> = {};
        if (selectedBookId) {
          next[selectedBookId] = true;
        } else if (v.books[0]) {
          v.books.forEach((b) => {
            next[b.id] = true;
          });
        }
        setOpenBooks(next);
      }
    }
    if (selectedBookId && typeof document !== 'undefined') {
      const timer = window.setTimeout(() => {
        document.getElementById(`book-${selectedBookId}`)?.scrollIntoView({
          behavior: 'auto',
          block: 'start',
        });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [selectedVolumeId, selectedBookId]);

  const toggleBook = (bookId: string) => {
    setOpenBooks((prev) => ({ ...prev, [bookId]: !prev[bookId] }));
  };

  const hasActiveFilter =
    query.trim().length > 0 || sourceFilter !== 'all' || availabilityFilter !== 'all';

  const isDirectoryMode = !selectedVolumeId && !hasActiveFilter;

  const filteredVolumes = useMemo(() => {
    const q = normalizeArabicText(query);
    return VOLUMES.filter((v) => !selectedVolumeId || v.id === selectedVolumeId)
      .map((v) => {
        const parts = (v.parts || [])
          .map((part) => {
            const books = part.books
              .map((b) => {
                const chapters = (b.chapters || [])
                  .map((ch) => {
                    const sections = ch.sections
                      .map((sec) => {
                        const articles = sec.articles.filter((a) => {
                          if (availabilityFilter === 'readable' && !a.hasFullSample) return false;
                          if (availabilityFilter === 'planned' && a.hasFullSample) return false;
                          if (sourceFilter !== 'all' && !a.sourceClasses.includes(sourceFilter)) return false;
                          if (!q) return true;
                          return (
                            normalizeArabicText(a.titleAr).includes(q) ||
                            normalizeArabicText(a.titleEn).includes(q) ||
                            normalizeArabicText(a.summaryAr).includes(q) ||
                            normalizeArabicText(a.summaryEn).includes(q) ||
                            (a.keywordsAr || []).some((k) => normalizeArabicText(k).includes(q)) ||
                            (a.keywordsEn || []).some((k) => normalizeArabicText(k).includes(q))
                          );
                        });
                        return { ...sec, articles };
                      })
                      .filter((sec) => sec.articles.length > 0);
                    return { ...ch, sections };
                  })
                  .filter((ch) => ch.sections.length > 0);

                const articlesCount = chapters.reduce(
                  (sum, ch) => sum + ch.sections.reduce((s2, sec) => s2 + sec.articles.length, 0),
                  0
                );
                return { ...b, chapters, articlesCount };
              })
              .filter((b) => b.chapters.length > 0);

            const partArticlesCount = books.reduce((s, b) => s + b.articlesCount, 0);
            return { ...part, books, partArticlesCount };
          })
          .filter((p) => p.books.length > 0);

        const volArticlesCount = parts.reduce((s, p) => s + p.partArticlesCount, 0);
        return { ...v, parts, volArticlesCount };
      })
      .filter((v) => v.parts.length > 0);
  }, [selectedVolumeId, query, sourceFilter, availabilityFilter]);

  const totalMatching = useMemo(
    () => filteredVolumes.reduce((acc, v) => acc + v.volArticlesCount, 0),
    [filteredVolumes]
  );

  const handleExpandAll = () => {
    const next: Record<string, boolean> = {};
    filteredVolumes.forEach((v) =>
      v.parts.forEach((p) => p.books.forEach((b) => (next[b.id] = true)))
    );
    setOpenBooks(next);
  };

  const handleCollapseAll = () => setOpenBooks({});

  const BackArrow = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const OpenIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const classes: ('all' | SourceClass)[] = ['all', 'Q', 'S', 'T', 'P', 'E', 'I'];
  const readableTotal = ENCYCLOPEDIA_STATS.published + ENCYCLOPEDIA_STATS.drafted;

  return (
    <div className="zahed-enter max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      {/* Header / Back to Directory */}
      <header className="pb-6 border-b border-line space-y-3">
        {selectedVolumeId ? (
          <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSourceFilter('all');
                setAvailabilityFilter('all');
                onSelectVolume(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs text-forest font-medium hover:underline underline-offset-4 cursor-pointer"
            >
              <BackArrow className="w-3.5 h-3.5" />
              <span>{isAr ? 'العودة إلى جميع المجلدات' : 'Back to All Volumes'}</span>
            </button>
            <span className="text-xs text-olive font-medium">
              {formatVolumeLabel(selectedVolumeId, lang)}
            </span>
          </div>
        ) : (
          <p className="text-xs font-medium text-olive">
            {isAr
              ? `${formatNumber(ENCYCLOPEDIA_STATS.volumes, 'ar')} مجلدات · ${formatNumber(ENCYCLOPEDIA_STATS.books, 'ar')} كتابًا · ${formatNumber(ENCYCLOPEDIA_STATS.articles, 'ar')} موضوعًا`
              : `${ENCYCLOPEDIA_STATS.volumes} volumes · ${ENCYCLOPEDIA_STATS.books} books · ${ENCYCLOPEDIA_STATS.articles} topics`}
          </p>
        )}

        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-forest leading-tight">
          {selectedVolumeId
            ? formatFullVolumeDisplay(selectedVolumeId, lang)
            : strings.nav.volumes}
        </h1>

        <p className="text-sm text-ink-muted leading-relaxed max-w-2xl">
          {selectedVolumeId
            ? sanitizeProseForReader(
                isAr
                  ? VOLUMES.find((v) => v.id === selectedVolumeId)?.descriptionAr || ''
                  : VOLUMES.find((v) => v.id === selectedVolumeId)?.descriptionEn || '',
                lang
              )
            : isAr
              ? `اختر مجلدًا لاستعراض أبوابه وكتبه وموضوعاته في صفحة مستقلة، أو ابحث مباشرة داخل الفهرس الكامل. المتاح للقراءة حاليًا ${formatNumber(readableTotal, 'ar')} مقالًا.`
              : `Select any volume to explore its parts, books, and topics on a dedicated page, or search the full index directly. ${readableTotal} articles are currently available to read.`}
        </p>

        {selectedVolumeId && onOpenBookReader && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenBookReader(selectedVolumeId, null)}
              className="h-10 px-4 rounded-md bg-forest text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isAr ? 'اقرأ المجلد ككتاب' : 'Read Volume as Book'}</span>
            </button>
          </div>
        )}
      </header>

      {/* Search & Filter Toolbar */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="relative md:col-span-6">
            <Search className="w-4 h-4 text-ink-subtle absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                selectedVolumeId
                  ? isAr
                    ? 'ابحث داخل هذا المجلد...'
                    : 'Search inside this volume...'
                  : isAr
                    ? 'ابحث بعنوان كتاب أو موضوع...'
                    : 'Search book or topic title...'
              }
              aria-label={isAr ? 'البحث في الفهرس' : 'Search index'}
              className="w-full h-11 ps-10 pe-10 rounded-md bg-paper border border-line text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-olive"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={strings.actions.clearSearch}
                className="absolute top-1/2 -translate-y-1/2 end-3 text-ink-subtle hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={selectedVolumeId || ''}
            onChange={(e) => onSelectVolume(e.target.value || null)}
            aria-label={strings.misc.allVolumes}
            className="md:col-span-3 h-11 px-3 rounded-md bg-paper border border-line text-sm text-ink focus:outline-none focus:ring-2 focus:ring-olive cursor-pointer"
          >
            <option value="">{strings.misc.allVolumes}</option>
            {VOLUMES.map((v) => (
              <option key={v.id} value={v.id}>
                {formatVolumeLabel(v.id, lang)} — {cleanVolumeTitle(isAr ? v.titleAr : v.titleEn, v.id, lang)}
              </option>
            ))}
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as 'all' | SourceClass)}
            aria-label={strings.misc.allClasses}
            className="md:col-span-3 h-11 px-3 rounded-md bg-paper border border-line text-sm text-ink focus:outline-none focus:ring-2 focus:ring-olive cursor-pointer"
          >
            {classes.map((c) => (
              <option key={c} value={c}>
                {c === 'all' ? strings.misc.allClasses : formatSourceClassLabel(c, lang)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label={isAr ? 'تصفية حسب الإتاحة' : 'Filter by availability'}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface border border-line rounded-md"
            >
              {(
                [
                  { id: 'all', label: isAr ? 'الكل' : 'All' },
                  {
                    id: 'readable',
                    label: isAr
                      ? `متاح للقراءة (${formatNumber(readableTotal, 'ar')})`
                      : `Readable (${readableTotal})`,
                  },
                  {
                    id: 'planned',
                    label: isAr
                      ? `قيد الإعداد (${formatNumber(ENCYCLOPEDIA_STATS.blueprintOnly, 'ar')})`
                      : `Planned (${ENCYCLOPEDIA_STATS.blueprintOnly})`,
                  },
                ] as { id: ReaderAvailabilityFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={availabilityFilter === tab.id}
                  onClick={() => setAvailabilityFilter(tab.id)}
                  className={`px-3 py-1 rounded-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    availabilityFilter === tab.id
                      ? 'bg-paper text-forest font-semibold shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {!isDirectoryMode && (
              <span className="text-ink-subtle px-1">
                {isAr
                  ? `المطابق: ${formatNumber(totalMatching, 'ar')}`
                  : `Matching: ${totalMatching}`}
              </span>
            )}
          </div>

          {!isDirectoryMode && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleExpandAll}
                className="text-olive hover:text-forest font-medium cursor-pointer"
              >
                {strings.actions.expandAll}
              </button>
              <span className="text-line-strong" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="text-ink-muted hover:text-ink cursor-pointer"
              >
                {strings.actions.collapseAll}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* DIRECTORY MODE: Clean 10-Volume Cards (No Sprawling Lists Stacked Together) */}
      {isDirectoryMode ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VOLUMES.map((vol) => {
            const totalTopics = vol.books.reduce((s, b) => s + b.articles.length, 0);
            const authoredTopics = vol.books.reduce(
              (s, b) => s + b.articles.filter((a) => a.hasFullSample).length,
              0
            );
            const volLabel = formatVolumeLabel(vol.id, lang);
            const volTitle = cleanVolumeTitle(isAr ? vol.titleAr : vol.titleEn, vol.id, lang);

            return (
              <article
                key={vol.id}
                className="p-6 rounded-md bg-paper border border-line hover:border-forest transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-olive font-medium">{volLabel}</span>
                    {authoredTopics > 0 ? (
                      <span className="text-forest font-medium">
                        {isAr
                          ? `${formatCompactFraction(authoredTopics, totalTopics, 'ar')} متاح`
                          : `${authoredTopics}/${totalTopics} readable`}
                      </span>
                    ) : (
                      <span className="text-ink-subtle">
                        {isAr ? 'مخطط' : 'Planned'}
                      </span>
                    )}
                  </div>
                  <h2 className="font-editorial text-2xl font-bold text-forest leading-snug">
                    {volTitle}
                  </h2>
                  <p className="text-xs text-ink-muted leading-relaxed line-clamp-2">
                    {sanitizeProseForReader(isAr ? vol.descriptionAr : vol.descriptionEn, lang)}
                  </p>
                  <div className="text-[11px] text-ink-subtle pt-1">
                    {isAr
                      ? `${formatNumber((vol.parts || []).length, 'ar')} أبواب · ${formatNumber(vol.books.length, 'ar')} كتب · ${formatNumber(totalTopics, 'ar')} موضوعًا`
                      : `${(vol.parts || []).length} parts · ${vol.books.length} books · ${totalTopics} topics`}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-line/70">
                  <button
                    type="button"
                    onClick={() => onSelectVolume(vol.id)}
                    className="h-9 px-4 rounded-md bg-forest text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer"
                  >
                    <span>{isAr ? 'تصفّح الفهرس' : 'Browse Contents'}</span>
                    <OpenIcon className="w-3.5 h-3.5" />
                  </button>
                  {onOpenBookReader && (
                    <button
                      type="button"
                      onClick={() => onOpenBookReader(vol.id, null)}
                      className="h-9 px-3.5 rounded-md border border-line bg-surface text-xs text-ink hover:border-forest inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-olive" />
                      <span>{isAr ? 'اقرأ ككتاب' : 'Read Book'}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : filteredVolumes.length === 0 ? (
        <div className="p-12 text-center bg-paper border border-line rounded-md text-sm text-ink-muted">
          {strings.misc.emptySearch}
        </div>
      ) : (
        /* FOCUSED VOLUME / SEARCH RESULTS — Clean Hierarchy, Zero Body Prose Dumped */
        <div className="space-y-12">
          {filteredVolumes.map((vol) => (
            <section key={vol.id} id={`volume-${vol.id}`} className="space-y-6">
              {!selectedVolumeId && (
                <div className="pb-3 border-b border-line-strong flex flex-wrap items-baseline justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectVolume(vol.id)}
                    className="font-editorial text-2xl font-bold text-forest hover:underline underline-offset-4 cursor-pointer text-start"
                  >
                    {formatFullVolumeDisplay(vol.id, lang)}
                  </button>
                  <span className="text-xs text-ink-subtle">
                    {formatNumber(vol.volArticlesCount, lang)} {isAr ? 'موضوعًا' : 'topics'}
                  </span>
                </div>
              )}

              <div className="space-y-7">
                {vol.parts.map((part) => (
                  <div key={part.id} className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                      <h2 className="font-editorial text-xl font-bold text-ink">
                        {sanitizeEditorialHeading(isAr ? part.titleAr : part.titleEn, lang)}
                      </h2>
                      <span className="text-[11px] text-ink-subtle">
                        {formatNumber(part.books.length, lang)} {strings.misc.booksCount}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {part.books.map((book) => {
                        const isOpen = !!openBooks[book.id] || hasActiveFilter;
                        return (
                          <div
                            key={book.id}
                            id={`book-${book.id}`}
                            className="rounded-md bg-paper border border-line overflow-hidden scroll-mt-20"
                          >
                            <button
                              type="button"
                              onClick={() => toggleBook(book.id)}
                              aria-expanded={isOpen}
                              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-start hover:bg-surface/60 transition-colors cursor-pointer"
                            >
                              <div className="min-w-0">
                                <div className="text-base sm:text-lg font-editorial font-bold text-ink leading-snug">
                                  {isAr ? book.titleAr : book.titleEn}
                                </div>
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-ink-subtle mt-1">
                                  <span>
                                    {formatNumber(book.chapters.length, lang)} {isAr ? 'فصول' : 'chapters'}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>
                                    {formatNumber(book.articlesCount, lang)} {isAr ? 'موضوعًا' : 'topics'}
                                  </span>
                                </div>
                                <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                                  {sanitizeProseForReader(isAr ? book.purposeAr : book.purposeEn, lang)}
                                </p>
                              </div>
                              <ChevronDown
                                className={`w-4 h-4 text-ink-subtle shrink-0 transition-transform duration-200 ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            {isOpen && (
                              <div className="border-t border-line divide-y divide-line">
                                {book.chapters.map((chapter) => (
                                  <div key={chapter.id} className="bg-canvas/35">
                                    <div className="px-5 py-2.5 bg-surface/55 text-xs font-medium text-forest">
                                      {sanitizeEditorialHeading(
                                        isAr ? chapter.titleAr : chapter.titleEn,
                                        lang
                                      )}
                                    </div>

                                    {chapter.sections.map((section) => (
                                      <div key={section.id} className="divide-y divide-line/80">
                                        {section.articles.map((art) => {
                                          const isSaved = bookmarks.includes(art.id);
                                          return (
                                            <button
                                              key={art.id}
                                              type="button"
                                              onClick={() => onOpenArticle(art.id)}
                                              className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-start bg-paper hover:bg-canvas/80 transition-colors cursor-pointer group"
                                            >
                                              <div className="min-w-0 space-y-1">
                                                <div className="text-sm font-semibold text-ink group-hover:text-forest transition-colors leading-snug">
                                                  {isAr ? art.titleAr : art.titleEn}
                                                </div>
                                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-ink-subtle">
                                                  <span className={art.hasFullSample ? 'text-forest font-medium' : ''}>
                                                    {art.hasFullSample
                                                      ? isAr ? 'متاح للقراءة' : 'Available to read'
                                                      : isAr ? 'قيد الإعداد' : 'Planned topic'}
                                                  </span>
                                                  {isSaved && (
                                                    <Bookmark className="w-3 h-3 text-forest fill-forest inline" />
                                                  )}
                                                </div>
                                              </div>
                                              <OpenIcon className="w-4 h-4 text-ink-subtle group-hover:text-forest shrink-0" />
                                            </button>
                                          );
                                        })}
                                      </div>
                                    ))}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
