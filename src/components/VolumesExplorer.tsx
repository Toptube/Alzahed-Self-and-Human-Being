import React, { useMemo, useState, useEffect } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Search, X, Download, Bookmark, BookOpen } from 'lucide-react';
import { Direction, EntryRole, LanguageCode, SourceClass } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import { ENCYCLOPEDIA_STATS, VOLUMES, exportTaxonomySchemaJson } from '../data/volumes';
import { normalizeArabicText } from '../utils/readerStorage';

type StatusModeFilter = 'all' | 'published' | 'drafted' | 'blueprintOnly' | 'needsExpansion';

interface VolumesExplorerProps {
  lang: LanguageCode;
  dir: Direction;
  strings: UIStrings;
  selectedVolumeId: string | null;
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
  bookmarks,
  onSelectVolume,
  onOpenArticle,
  onOpenBookReader,
}) => {
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | SourceClass>('all');
  const [statusMode, setStatusMode] = useState<StatusModeFilter>('all');
  const [roleFilter, setRoleFilter] = useState<'all' | EntryRole>('all');
  const [openBooks, setOpenBooks] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (selectedVolumeId) {
      const v = VOLUMES.find((x) => x.id === selectedVolumeId);
      v?.books.forEach((b) => {
        initial[b.id] = true;
      });
    } else {
      initial['M01.B01'] = true;
    }
    return initial;
  });

  useEffect(() => {
    if (selectedVolumeId) {
      const v = VOLUMES.find((x) => x.id === selectedVolumeId);
      if (v) {
        setOpenBooks((prev) => {
          const next = { ...prev };
          v.books.forEach((b) => {
            next[b.id] = true;
          });
          return next;
        });
      }
    }
  }, [selectedVolumeId]);

  const roleLabels: Record<EntryRole, string> = isAr
    ? {
        foundational: 'تأسيسي',
        applied: 'تطبيقي',
        reference: 'مرجعي',
        index: 'فهرس',
      }
    : {
        foundational: 'Foundational',
        applied: 'Applied',
        reference: 'Reference',
        index: 'Index',
      };

  const toggleBook = (bookId: string) => {
    setOpenBooks((prev) => ({ ...prev, [bookId]: !prev[bookId] }));
  };

  const handleExport = () => {
    const json = exportTaxonomySchemaJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'zahed-human-psychology-taxonomy-v8.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const hasActiveFilter =
    query.trim().length > 0 ||
    sourceFilter !== 'all' ||
    statusMode !== 'all' ||
    roleFilter !== 'all';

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
                          if (statusMode === 'published' && a.status !== 'published') {
                            return false;
                          }
                          if (statusMode === 'drafted' && a.status !== 'draft') {
                            return false;
                          }
                          if (statusMode === 'blueprintOnly' && a.status !== 'planned') {
                            return false;
                          }
                          if (statusMode === 'needsExpansion' && !a.needsExpansion) {
                            return false;
                          }
                          if (sourceFilter !== 'all' && !a.sourceClasses.includes(sourceFilter)) {
                            return false;
                          }
                          if (roleFilter !== 'all' && a.role !== roleFilter) {
                            return false;
                          }
                          if (!q) return true;
                          return (
                            normalizeArabicText(a.id).includes(q) ||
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
  }, [selectedVolumeId, query, sourceFilter, statusMode, roleFilter]);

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

  const OpenIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const classes: ('all' | SourceClass)[] = ['all', 'Q', 'S', 'T', 'P', 'E', 'I'];

  return (
    <div className="zahed-enter max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      <header className="pb-6 border-b border-line flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-olive tabular-nums">
            {isAr
              ? `${ENCYCLOPEDIA_STATS.volumes} مجلدات · ${ENCYCLOPEDIA_STATS.parts} بابًا · ${ENCYCLOPEDIA_STATS.books} كتابًا · ${ENCYCLOPEDIA_STATS.chapters} فصلًا ومبحثًا · ${ENCYCLOPEDIA_STATS.articles} بطاقة معرفية`
              : `${ENCYCLOPEDIA_STATS.volumes} volumes · ${ENCYCLOPEDIA_STATS.parts} parts · ${ENCYCLOPEDIA_STATS.books} books · ${ENCYCLOPEDIA_STATS.chapters} chapters · ${ENCYCLOPEDIA_STATS.articles} entries`}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-forest leading-tight">
            {strings.nav.volumes}
          </h1>
          <p className="text-xs text-ink-subtle tabular-nums">
            {isAr
              ? `M01: ${ENCYCLOPEDIA_STATS.m01AuthoredCount}/${ENCYCLOPEDIA_STATS.m01TotalCount} · M02: ${ENCYCLOPEDIA_STATS.m02AuthoredCount}/${ENCYCLOPEDIA_STATS.m02TotalCount} (M02.B01: ${ENCYCLOPEDIA_STATS.m02B01AuthoredCount}/${ENCYCLOPEDIA_STATS.m02B01TotalCount}) · منشور داخليًا: ${ENCYCLOPEDIA_STATS.published} · مسودات: ${ENCYCLOPEDIA_STATS.drafted} · هيكل فقط: ${ENCYCLOPEDIA_STATS.blueprintOnly} · كلمات عربية: ${ENCYCLOPEDIA_STATS.totalWordsAr.toLocaleString('en-US')}`
              : `M01: ${ENCYCLOPEDIA_STATS.m01AuthoredCount}/${ENCYCLOPEDIA_STATS.m01TotalCount} · M02: ${ENCYCLOPEDIA_STATS.m02AuthoredCount}/${ENCYCLOPEDIA_STATS.m02TotalCount} (M02.B01: ${ENCYCLOPEDIA_STATS.m02B01AuthoredCount}/${ENCYCLOPEDIA_STATS.m02B01TotalCount}) · Published: ${ENCYCLOPEDIA_STATS.published} · Drafts: ${ENCYCLOPEDIA_STATS.drafted} · Blueprint: ${ENCYCLOPEDIA_STATS.blueprintOnly} · AR words: ${ENCYCLOPEDIA_STATS.totalWordsAr.toLocaleString('en-US')}`}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExport}
          className="self-start md:self-auto py-2 px-4 rounded-md border border-line-strong text-xs font-medium text-ink hover:bg-surface inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-olive" />
          <span>{strings.actions.exportSchema}</span>
        </button>
      </header>

      {/* Search & Filter Toolbar */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="relative md:col-span-5">
            <Search className="w-4 h-4 text-ink-subtle absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={strings.actions.searchPlaceholder}
              aria-label={strings.actions.searchPlaceholder}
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
                {v.id} — {isAr ? v.titleAr.replace(/^المجلد [^:]+:\s*/, '') : v.titleEn.replace(/^Volume [^:]+:\s*/, '')}
              </option>
            ))}
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as 'all' | SourceClass)}
            aria-label={strings.misc.allClasses}
            className="md:col-span-2 h-11 px-3 rounded-md bg-paper border border-line text-sm text-ink focus:outline-none focus:ring-2 focus:ring-olive cursor-pointer"
          >
            {classes.map((c) => (
              <option key={c} value={c}>
                {c === 'all' ? strings.misc.allClasses : `${c} — ${strings.sourceLabels[c]}`}
              </option>
            ))}
          </select>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as 'all' | EntryRole)}
            aria-label={isAr ? 'دور الصفحة' : 'Entry Role'}
            className="md:col-span-2 h-11 px-3 rounded-md bg-paper border border-line text-sm text-ink focus:outline-none focus:ring-2 focus:ring-olive cursor-pointer"
          >
            <option value="all">{isAr ? 'كل الأدوار' : 'All Roles'}</option>
            <option value="foundational">{roleLabels.foundational}</option>
            <option value="applied">{roleLabels.applied}</option>
            <option value="reference">{roleLabels.reference}</option>
            <option value="index">{roleLabels.index}</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label={isAr ? 'تصفية حسب حالة المحتوى' : 'Filter by editorial status'}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface border border-line rounded-md"
            >
              {(
                [
                  { id: 'all', label: isAr ? 'الكل' : 'All' },
                  { id: 'published', label: isAr ? `منشور داخليًا (${ENCYCLOPEDIA_STATS.published})` : `Published (${ENCYCLOPEDIA_STATS.published})` },
                  { id: 'drafted', label: isAr ? `مسودات (${ENCYCLOPEDIA_STATS.drafted})` : `Drafts (${ENCYCLOPEDIA_STATS.drafted})` },
                  { id: 'blueprintOnly', label: isAr ? `هيكلية فقط (${ENCYCLOPEDIA_STATS.blueprintOnly})` : `Blueprint (${ENCYCLOPEDIA_STATS.blueprintOnly})` },
                  { id: 'needsExpansion', label: isAr ? `تحتاج تفصيلًا (${ENCYCLOPEDIA_STATS.needsExpansion})` : `Needs Split (${ENCYCLOPEDIA_STATS.needsExpansion})` },
                ] as { id: StatusModeFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={statusMode === tab.id}
                  onClick={() => setStatusMode(tab.id)}
                  className={`px-2.5 py-1 rounded-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    statusMode === tab.id
                      ? 'bg-paper text-forest font-semibold shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-ink-subtle tabular-nums px-1">
              {isAr ? `المطابق: ${totalMatching}` : `Matching: ${totalMatching}`}
            </span>
          </div>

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
        </div>
      </div>

      {/* Multi-level Volume -> Part -> Book -> Chapter -> Section -> Article Tree */}
      {filteredVolumes.length === 0 ? (
        <div className="p-12 text-center bg-paper border border-line rounded-md text-sm text-ink-muted">
          {strings.misc.emptySearch}
        </div>
      ) : (
        <div className="space-y-14">
          {filteredVolumes.map((vol) => (
            <section key={vol.id} id={`volume-${vol.id}`} className="space-y-6">
              <div className="pb-3 border-b border-line-strong">
                <div className="flex items-center justify-between gap-4 text-xs text-ink-subtle mb-1">
                  <span className="font-id text-olive font-medium">{vol.id}</span>
                  <span className="tabular-nums">
                    {vol.parts.length} {isAr ? 'أبواب' : 'parts'} · {vol.volArticlesCount}{' '}
                    {strings.misc.articlesCount}
                  </span>
                </div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-forest">
                      {isAr ? vol.titleAr : vol.titleEn}
                    </h2>
                    <p className="text-sm text-ink-muted mt-1.5 max-w-3xl leading-relaxed">
                      {isAr ? vol.descriptionAr : vol.descriptionEn}
                    </p>
                  </div>
                  {onOpenBookReader && (
                    <button
                      type="button"
                      onClick={() => onOpenBookReader(vol.id, null)}
                      className="h-9 px-3.5 rounded-md border border-forest/30 bg-olive-tint/60 hover:border-forest text-xs font-medium text-forest inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{isAr ? 'اقرأ المجلد ككتاب' : 'Read as Book'}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-7">
                {vol.parts.map((part) => (
                  <div key={part.id} className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                      <h3 className="font-editorial text-xl font-bold text-ink">
                        {isAr ? part.titleAr : part.titleEn}
                      </h3>
                      <span className="text-[11px] text-ink-subtle tabular-nums">
                        {part.books.length} {strings.misc.booksCount} · {part.partArticlesCount}{' '}
                        {strings.misc.articlesCount}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {part.books.map((book) => {
                        const isOpen = !!openBooks[book.id] || hasActiveFilter;
                        return (
                          <div
                            key={book.id}
                            className="rounded-md bg-paper border border-line overflow-hidden"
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
                                  <span className="font-id text-olive">{book.id}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">
                                    {book.chapters.length} {isAr ? 'فصول' : 'chapters'}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">
                                    {book.articlesCount} {strings.misc.articlesCount}
                                  </span>
                                </div>
                                <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                                  {isAr ? book.purposeAr : book.purposeEn}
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
                                    <div className="px-5 py-2.5 bg-surface/55 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                                      <span className="font-medium text-forest">
                                        {isAr ? chapter.titleAr : chapter.titleEn}
                                      </span>
                                      <span className="font-id text-[10px] text-ink-subtle">
                                        {chapter.code}
                                      </span>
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
                                              className="w-full px-5 py-3.5 flex items-start justify-between gap-4 text-start bg-paper hover:bg-canvas/80 transition-colors cursor-pointer group"
                                            >
                                              <div className="min-w-0 space-y-1">
                                                <div className="text-sm font-semibold text-ink group-hover:text-forest transition-colors leading-snug">
                                                  {isAr ? art.titleAr : art.titleEn}
                                                </div>
                                                <p className="text-xs text-ink-muted line-clamp-1">
                                                  {isAr ? art.summaryAr : art.summaryEn}
                                                </p>
                                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-ink-subtle">
                                                  <span className="font-id text-olive">{art.id}</span>
                                                  {art.role && (
                                                    <>
                                                      <span aria-hidden="true">·</span>
                                                      <span>{roleLabels[art.role]}</span>
                                                    </>
                                                  )}
                                                  <span aria-hidden="true">·</span>
                                                  <span>{art.sourceClasses.join('/')}</span>
                                                  <span aria-hidden="true">·</span>
                                                  <span
                                                    className={
                                                      art.status === 'published'
                                                        ? 'text-forest font-semibold'
                                                        : art.hasFullSample
                                                          ? 'text-olive font-medium'
                                                          : ''
                                                    }
                                                  >
                                                    {art.status === 'published'
                                                      ? isAr
                                                        ? 'منشور داخليًا'
                                                        : 'Internally published'
                                                      : art.hasFullSample
                                                        ? strings.misc.sampleArticleLabel
                                                        : strings.statusLabels[art.status]}
                                                  </span>
                                                  {art.needsExpansion && (
                                                    <>
                                                      <span aria-hidden="true">·</span>
                                                      <span className="text-olive">
                                                        {isAr ? 'تحتاج تفصيلًا' : 'Needs Split'}
                                                      </span>
                                                    </>
                                                  )}
                                                  {art.relatedIds.length > 0 && (
                                                    <>
                                                      <span aria-hidden="true">·</span>
                                                      <span className="tabular-nums">
                                                        {art.relatedIds.length} {isAr ? 'إحالات' : 'links'}
                                                      </span>
                                                    </>
                                                  )}
                                                  {isSaved && (
                                                    <Bookmark className="w-3 h-3 text-forest fill-forest inline" />
                                                  )}
                                                </div>
                                              </div>
                                              <OpenIcon className="w-4 h-4 text-ink-subtle group-hover:text-forest shrink-0 mt-1" />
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
