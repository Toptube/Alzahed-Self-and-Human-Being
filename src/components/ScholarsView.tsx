import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, X, ArrowUpRight, FileText, ShieldCheck } from 'lucide-react';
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
import { ALL_ARTICLES } from '../data/volumes';
import { SAMPLE_ARTICLES } from '../data/articles';
import { InternalBookReader } from './InternalBookReader';
import { normalizeArabicText } from '../utils/readerStorage';

type CategoryFilter = 'all' | ScholarCategory;

interface ScholarsViewProps {
  lang: LanguageCode;
  dir: Direction;
  strings: UIStrings;
  bookmarks: string[];
  onToggleBookmark: (bookmarkId: string) => void;
  initialScholarId?: string | null;
  initialWorkId?: string | null;
  onClearInitialWork?: () => void;
  onJumpToVolume: (volumeId: string) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenReferences: (refId?: string) => void;
}

export const ScholarsView: React.FC<ScholarsViewProps> = ({
  lang,
  dir,
  strings,
  bookmarks,
  onToggleBookmark,
  initialScholarId,
  initialWorkId,
  onClearInitialWork,
  onJumpToVolume,
  onOpenArticle,
  onOpenReferences,
}) => {
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [onlyReadable, setOnlyReadable] = useState(false);
  const [activeScholarId, setActiveScholarId] = useState<string | null>(
    initialScholarId || SCHOLARS_DB[0]?.id || null
  );
  const [activeReaderWorkId, setActiveReaderWorkId] = useState<string | null>(
    initialWorkId && INTERNAL_BOOK_BY_WORK_ID[initialWorkId] ? initialWorkId : null
  );

  useEffect(() => {
    if (initialWorkId && INTERNAL_BOOK_BY_WORK_ID[initialWorkId]) {
      setActiveReaderWorkId(initialWorkId);
      const work = WORK_BY_ID[initialWorkId];
      if (work) {
        setActiveScholarId(work.scholarId);
      }
      onClearInitialWork?.();
    } else if (initialScholarId) {
      setActiveReaderWorkId(null);
      setActiveScholarId(initialScholarId);
      setQuery('');
      setSelectedCategory('all');
      setOnlyReadable(false);
    }
  }, [initialScholarId, initialWorkId, onClearInitialWork]);

  const categoryCounts = useMemo(() => {
    return {
      all: SCHOLARS_DB.length,
      classical_islamic: SCHOLARS_DB.filter((s) => s.category === 'classical_islamic').length,
      modern_psychology: SCHOLARS_DB.filter((s) => s.category === 'modern_psychology').length,
      contemporary_research: SCHOLARS_DB.filter((s) => s.category === 'contemporary_research').length,
      institutional: SCHOLARS_DB.filter((s) => s.category === 'institutional').length,
    };
  }, []);

  const readerStats = useMemo(() => {
    const fullText = INTERNAL_BOOKS_DB.filter((b) => b.textAvailability === 'full_text_available').length;
    const editorialStudy = INTERNAL_BOOKS_DB.filter((b) => b.textAvailability === 'editorial_study_only').length;
    const metadataOnly = SCHOLAR_WORKS_DB.filter((w) => !w.hasInternalReaderContent).length;
    return { fullText, editorialStudy, metadataOnly };
  }, []);

  const articlesByScholarId = useMemo(() => {
    const map: Record<string, { published: typeof ALL_ARTICLES; drafted: typeof ALL_ARTICLES; blueprint: typeof ALL_ARTICLES }> = {};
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
        published: matched.filter((a) => SAMPLE_ARTICLES[a.id]?.publicationStatus === 'published'),
        drafted: matched.filter((a) => Boolean(SAMPLE_ARTICLES[a.id]) && SAMPLE_ARTICLES[a.id]?.publicationStatus !== 'published'),
        blueprint: matched.filter((a) => !SAMPLE_ARTICLES[a.id]),
      };
    }
    return map;
  }, []);

  // Unified search across internal book dossiers (normalized Arabic + English)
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
              ? `مطابقة داخل الفصل: ${chapterHit.titleAr}`
              : `Match in chapter: ${chapterHit.titleEn}`
            : isAr
              ? 'مطابقة في العنوان أو الكلمات المفتاحية'
              : 'Match in title or keywords',
        });
      }
    }
    return hits;
  }, [query, selectedCategory, isAr]);

  const filtered = useMemo(() => {
    const q = normalizeArabicText(query);
    return SCHOLARS_DB.filter((s) => {
      if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
      const works = WORKS_BY_SCHOLAR_ID[s.id] || [];
      if (onlyReadable && !works.some((w) => w.hasInternalReaderContent)) return false;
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
        normalizeArabicText(s.id).includes(q) ||
        normalizeArabicText(s.nameAr).includes(q) ||
        normalizeArabicText(s.nameEn).includes(q) ||
        normalizeArabicText(s.fullNameAr).includes(q) ||
        normalizeArabicText(s.fullNameEn).includes(q) ||
        normalizeArabicText(s.regionAr).includes(q) ||
        normalizeArabicText(s.regionEn).includes(q) ||
        s.disciplinesAr.some((d) => normalizeArabicText(d).includes(q)) ||
        s.disciplinesEn.some((d) => normalizeArabicText(d).includes(q)) ||
        s.primaryRefIds.some((r) => normalizeArabicText(r).includes(q)) ||
        works.some(
          (w) =>
            normalizeArabicText(w.id).includes(q) ||
            normalizeArabicText(w.titleAr).includes(q) ||
            normalizeArabicText(w.titleEn).includes(q)
        )
      );
    });
  }, [query, selectedCategory, onlyReadable]);

  const activeBook = activeReaderWorkId ? INTERNAL_BOOK_BY_WORK_ID[activeReaderWorkId] : null;
  const activeBookWork = activeReaderWorkId ? WORK_BY_ID[activeReaderWorkId] : null;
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
        onToggleBookmark={onToggleBookmark}
        onBack={() => setActiveReaderWorkId(null)}
        onOpenArticle={onOpenArticle}
        onOpenWork={(wid) => {
          if (INTERNAL_BOOK_BY_WORK_ID[wid]) {
            setActiveReaderWorkId(wid);
            const w = WORK_BY_ID[wid];
            if (w) setActiveScholarId(w.scholarId);
          }
        }}
        onOpenReferences={onOpenReferences}
      />
    );
  }

  const activeScholar =
    filtered.find((s) => s.id === activeScholarId) ||
    filtered[0] ||
    SCHOLARS_DB.find((s) => s.id === activeScholarId) ||
    null;

  const activeWorks = activeScholar ? WORKS_BY_SCHOLAR_ID[activeScholar.id] || [] : [];
  const activeArticles = activeScholar ? articlesByScholarId[activeScholar.id] : null;

  const categoryLabels: Record<CategoryFilter, { ar: string; en: string }> = {
    all: { ar: `الكل (${categoryCounts.all})`, en: `All (${categoryCounts.all})` },
    classical_islamic: {
      ar: `علماء التراث الإسلامي (${categoryCounts.classical_islamic})`,
      en: `Classical Islamic (${categoryCounts.classical_islamic})`,
    },
    modern_psychology: {
      ar: `رواد علم النفس الحديث (${categoryCounts.modern_psychology})`,
      en: `Modern Psychology (${categoryCounts.modern_psychology})`,
    },
    contemporary_research: {
      ar: `الباحثون المعاصرون (${categoryCounts.contemporary_research})`,
      en: `Contemporary Research (${categoryCounts.contemporary_research})`,
    },
    modern_academic: { ar: 'أكاديميون', en: 'Academic' },
    institutional: {
      ar: `هيئات ومؤسسات مرجعية (${categoryCounts.institutional})`,
      en: `Institutions (${categoryCounts.institutional})`,
    },
  };

  const singleCategoryLabel = (cat: ScholarCategory) => {
    if (cat === 'classical_islamic') return isAr ? 'التراث الإسلامي' : 'Classical Islamic';
    if (cat === 'modern_psychology') return isAr ? 'علم النفس الحديث (فصل منهجي)' : 'Modern Psychology';
    if (cat === 'contemporary_research') return isAr ? 'بحث أكاديمي معاصر' : 'Contemporary Research';
    if (cat === 'institutional') return isAr ? 'جهة مؤسسية مرجعية' : 'Institutional Reference';
    return isAr ? 'أكاديمي' : 'Academic';
  };

  const copyrightBadge = (status?: string) => {
    if (status === 'public_domain') return isAr ? 'ملكية عامة (الأصل)' : 'Public Domain';
    if (status === 'open_license') return isAr ? 'ترخيص مفتوح' : 'Open License';
    if (status === 'authorized_permission') return isAr ? 'إذن موثق' : 'Authorized';
    return isAr ? 'محمي بحقوق النشر' : 'Copyright Protected';
  };

  const availabilityBadge = (status?: string) => {
    if (status === 'full_text_available') return isAr ? 'نص كامل مرقمن' : 'Full Text';
    if (status === 'curated_public_domain_text') return isAr ? 'مقتطفات ملكية عامة' : 'Curated PD Text';
    if (status === 'editorial_study_only') return isAr ? 'دراسة داخلية للقراءة' : 'In-App Study';
    return isAr ? 'بيانات مرجعية فقط' : 'Metadata Only';
  };

  return (
    <div className="zahed-enter max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
      <header className="pb-8 border-b border-line space-y-4">
        <p className="text-xs font-medium text-olive">
          {isAr
            ? 'المرحلة الثامنة · مكتبة كبار العلماء والقارئ الداخلي الموحّد (41/41 مصنفًا مقروءًا)'
            : 'Phase 8 · Complete Scholar Library & Unified Internal Reader (41/41 readable)'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-forest leading-tight">
          {strings.nav.scholars}
        </h1>
        <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
          {isAr
            ? 'تصنيف منهجي يفصل علماء التراث الإسلامي عن رواد علم النفس الحديث والباحثين المعاصرين والهيئات المؤسسية. مع التزام كامل بأمانة حقوق النشر: لا تُنسخ كتب محمية ولا تُعرض دراسات تحليلية على أنها نصوص كاملة.'
            : 'Strictly separates classical Islamic scholars, modern psychology founders, contemporary researchers, and institutional bodies—with full copyright transparency and an in-app analytical reader.'}
        </p>
        <div className="pt-1 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-subtle tabular-nums">
          <span className="text-ink font-medium">
            {isAr ? `الأعلام والهيئات: ${SCHOLARS_DB.length}` : `Scholars & Bodies: ${SCHOLARS_DB.length}`}
          </span>
          <span className="text-forest font-medium">
            {isAr ? `المؤلفات المرتبطة: ${SCHOLAR_WORKS_DB.length}` : `Linked Works: ${SCHOLAR_WORKS_DB.length}`}
          </span>
          <span className="text-olive font-medium">
            {isAr
              ? `دراسات داخلية قابلة للقراءة: ${readerStats.editorialStudy}`
              : `In-App Study Dossiers: ${readerStats.editorialStudy}`}
          </span>
          <span>
            {isAr
              ? `كتب نص كامل مرقمن: ${readerStats.fullText} (بصدق: لم تبدأ رقمنة المتون الكاملة بعد)`
              : `Full Digitized Books: ${readerStats.fullText}`}
          </span>
        </div>
      </header>

      {/* Category Tabs, Readable Filter & Unified Search */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-surface border border-line rounded-md">
            {(
              ['all', 'classical_islamic', 'modern_psychology', 'contemporary_research', 'institutional'] as CategoryFilter[]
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
                {isAr ? categoryLabels[cat].ar : categoryLabels[cat].en}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-ink-muted cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyReadable}
                onChange={(e) => setOnlyReadable(e.target.checked)}
                className="accent-forest"
              />
              <span>{isAr ? 'القابل للقراءة داخل الموسوعة فقط' : 'Readable in-app only'}</span>
            </label>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-ink-subtle absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isAr
                    ? 'ابحث في العلماء، الكتب، الفصول، والنصوص الداخلية...'
                    : 'Search scholars, works, chapters & texts...'
                }
                aria-label={isAr ? 'بحث موحد في المكتبة' : 'Unified library search'}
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
        </div>

        {/* Direct Internal Book Search Jump Matches */}
        {query.trim() && internalBookMatches.length > 0 && (
          <div className="p-4 rounded-md bg-olive-tint/50 border border-line space-y-2.5">
            <div className="text-xs font-semibold text-forest">
              {isAr
                ? `مطابقات مباشرة داخل القارئ الداخلي (${internalBookMatches.length})`
                : `Direct matches inside the internal reader (${internalBookMatches.length})`}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {internalBookMatches.map((hit) => (
                <button
                  key={hit.workId}
                  type="button"
                  onClick={() => setActiveReaderWorkId(hit.workId)}
                  className="p-3 rounded bg-paper border border-line hover:border-forest text-start transition-colors cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-id text-olive">{hit.workId}</span>
                    <span className="text-forest font-medium">
                      {isAr ? 'اقرأ داخل الموسوعة' : 'Read in-app'}
                    </span>
                  </div>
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

      {filtered.length === 0 ? (
        <div className="p-10 text-center bg-paper border border-line rounded-md text-sm text-ink-muted">
          {strings.misc.emptySearch}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Scholar List */}
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs text-ink-subtle tabular-nums pb-1">
              {isAr
                ? `عرض ${filtered.length} من ${SCHOLARS_DB.length} مدخلًا`
                : `Showing ${filtered.length} of ${SCHOLARS_DB.length} entries`}
            </div>
            <div className="border-t border-line divide-y divide-line max-h-[760px] overflow-y-auto">
              {filtered.map((s) => {
                const selected = activeScholar?.id === s.id;
                const works = WORKS_BY_SCHOLAR_ID[s.id] || [];
                const readableCount = works.filter((w) => w.hasInternalReaderContent).length;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveScholarId(s.id)}
                    className={`w-full py-3.5 px-3 text-start transition-colors cursor-pointer ${
                      selected
                        ? 'bg-olive-tint border-s-2 border-forest'
                        : 'hover:bg-paper border-s-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="font-id text-[11px] text-olive">{s.id}</span>
                      <span className="text-[10px] text-ink-subtle truncate">
                        {singleCategoryLabel(s.category)}
                      </span>
                    </div>
                    <div className={`text-sm font-semibold ${selected ? 'text-forest' : 'text-ink'}`}>
                      {isAr ? s.nameAr : s.nameEn}
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5 text-[11px] text-ink-subtle">
                      <span className="truncate">{isAr ? s.deathAr : s.deathEn}</span>
                      {readableCount > 0 && (
                        <span className="text-forest font-medium shrink-0">
                          {isAr ? `${readableCount} للقراءة` : `${readableCount} study`}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Scholar Detail Card */}
          {activeScholar && (
            <article className="lg:col-span-8 p-6 sm:p-8 rounded-md bg-paper border border-line space-y-7">
              <div className="space-y-2 pb-6 border-b border-line">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-subtle">
                  <span className="font-id text-olive font-medium">{activeScholar.id}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-forest font-medium">
                    {singleCategoryLabel(activeScholar.category)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-id text-[11px]">{activeScholar.parentMergeKey}</span>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-forest leading-tight">
                  {isAr ? activeScholar.nameAr : activeScholar.nameEn}
                </h2>
                <p className="text-sm text-ink-muted">
                  {isAr ? activeScholar.fullNameAr : activeScholar.fullNameEn}
                </p>
                {(activeScholar.eraLabelAr || activeScholar.eraLabelEn) && (
                  <p className="text-xs text-olive">
                    {isAr ? activeScholar.eraLabelAr : activeScholar.eraLabelEn}
                  </p>
                )}
              </div>

              {/* Biographical Metadata */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pb-6 border-b border-line">
                <div>
                  <dt className="text-ink-subtle mb-1">{isAr ? 'الولادة / التأسيس' : 'Birth / Founded'}</dt>
                  <dd className="text-ink font-medium">{isAr ? activeScholar.birthAr : activeScholar.birthEn}</dd>
                </div>
                <div>
                  <dt className="text-ink-subtle mb-1">{isAr ? 'الوفاة / الحالة' : 'Death / Status'}</dt>
                  <dd className="text-ink font-medium">{isAr ? activeScholar.deathAr : activeScholar.deathEn}</dd>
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

              {/* Biography & Balance Note */}
              <div className="space-y-3">
                <h3 className="font-editorial text-xl font-bold text-ink">
                  {isAr ? 'التعريف ودوره في الموسوعة' : 'Profile & Role in the Encyclopedia'}
                </h3>
                <p className="text-sm text-ink-muted leading-[1.9]">
                  {isAr ? activeScholar.bioAr : activeScholar.bioEn}
                </p>
                {(activeScholar.agreementDivergenceAr || activeScholar.agreementDivergenceEn) && (
                  <div className="p-4 rounded-md bg-olive-tint/60 border border-line space-y-1">
                    <div className="text-[11px] font-semibold text-forest flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-olive" />
                      <span>
                        {isAr ? 'موقف الموسوعة (الالتقاء والاختلاف):' : 'Zahed Critical Evaluation (Alignment & Divergence):'}
                      </span>
                    </div>
                    <p className="text-xs text-ink leading-relaxed">
                      {isAr ? activeScholar.agreementDivergenceAr : activeScholar.agreementDivergenceEn}
                    </p>
                  </div>
                )}
                {(activeScholar.editorialNoteAr || activeScholar.editorialNoteEn) && (
                  <p className="text-xs text-forest bg-surface border border-line rounded px-3.5 py-2.5 leading-relaxed">
                    {isAr ? activeScholar.editorialNoteAr : activeScholar.editorialNoteEn}
                  </p>
                )}
              </div>

              {/* Linked Works + Direct Internal Book Reader Buttons */}
              <div className="space-y-3 pt-4 border-t border-line">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-xl font-bold text-ink flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-olive" />
                    <span>{isAr ? 'المؤلفات المعتمدة المرتبطة' : 'Linked Reference Works'}</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => onOpenReferences(activeScholar.primaryRefIds[0])}
                    className="text-xs text-forest hover:underline underline-offset-4 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isAr ? 'فتح قاعدة المراجع' : 'Open Bibliography'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {activeWorks.length === 0 ? (
                  <p className="text-xs text-ink-subtle leading-relaxed">
                    {isAr
                      ? `لا يوجد كتاب مستقل مفهرس هنا بعد؛ يُغطّى تاريخيًا عبر المرجع: ${activeScholar.primaryRefIds.join(', ')}.`
                      : `No standalone work indexed yet; covered historically via ${activeScholar.primaryRefIds.join(', ')}.`}
                  </p>
                ) : (
                  <div className="space-y-3">
                    {activeWorks.map((w) => {
                      const canRead = Boolean(w.hasInternalReaderContent && INTERNAL_BOOK_BY_WORK_ID[w.id]);
                      return (
                        <div key={w.id} className="p-4 rounded-md bg-surface/60 border border-line space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span className="font-id text-[11px] text-olive">{w.id}</span>
                              <span className="font-id text-[11px] text-forest">{w.refId}</span>
                              <span className="text-[11px] text-ink-subtle">
                                · {w.sourceClass} ({strings.sourceLabels[w.sourceClass]})
                              </span>
                            </div>
                            <span className="text-[11px] text-ink-muted">
                              {copyrightBadge(w.copyrightStatus)} · {availabilityBadge(w.textAvailability)}
                            </span>
                          </div>

                          <h4 className="font-semibold text-sm text-ink">
                            {isAr ? w.titleAr : w.titleEn}
                          </h4>

                          <div className="text-xs text-ink-muted space-y-1">
                            {w.editorOrInvestigator && (
                              <div>
                                <strong className="text-ink">{isAr ? 'المحقق / العناية: ' : 'Editor: '}</strong>
                                {w.editorOrInvestigator}
                              </div>
                            )}
                            {w.publisher && (
                              <div>
                                <strong className="text-ink">{isAr ? 'الناشر: ' : 'Publisher: '}</strong>
                                {w.publisher}
                              </div>
                            )}
                            {w.editionNote && (
                              <div className="text-ink-subtle">{w.editionNote}</div>
                            )}
                          </div>

                          <div className="pt-1 flex flex-wrap items-center gap-3">
                            {canRead ? (
                              <button
                                type="button"
                                onClick={() => setActiveReaderWorkId(w.id)}
                                className="h-9 px-3.5 rounded-md bg-forest text-white text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer"
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>
                                  {isAr ? 'اقرأ داخل الموسوعة' : 'Read Inside Encyclopedia'}
                                </span>
                              </button>
                            ) : (
                              <span className="text-[11px] text-ink-subtle">
                                {isAr
                                  ? 'بطاقة بيانات مرجعية فقط — المتن غير مدرج داخل القارئ بعد.'
                                  : 'Bibliographic metadata only — text not yet digitized in-app.'}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeScholar.legacyRefIds && activeScholar.legacyRefIds.length > 0 && (
                  <p className="text-xs text-ink-subtle">
                    {isAr
                      ? `سجل مظلة تاريخي محفوظ (لا يُستخدم للاستشهاد الجديد): ${activeScholar.legacyRefIds.join(', ')}`
                      : `Preserved legacy umbrella ID(s) (not for new citations): ${activeScholar.legacyRefIds.join(', ')}`}
                  </p>
                )}
              </div>

              {/* Linked Articles */}
              {activeArticles &&
                (activeArticles.published.length > 0 ||
                  activeArticles.drafted.length > 0 ||
                  activeArticles.blueprint.length > 0) && (
                  <div className="space-y-4 pt-4 border-t border-line">
                    <h3 className="font-editorial text-xl font-bold text-ink flex items-center gap-2">
                      <FileText className="w-4 h-4 text-olive" />
                      <span>{isAr ? 'الصفحات المرتبطة في الموسوعة' : 'Linked Encyclopedia Entries'}</span>
                    </h3>

                    {activeArticles.published.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-xs font-medium text-forest">
                          {isAr
                            ? `منشور داخليًا (${activeArticles.published.length})`
                            : `Internally Published (${activeArticles.published.length})`}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {activeArticles.published.map((art) => (
                            <button
                              key={art.id}
                              type="button"
                              onClick={() => onOpenArticle(art.id)}
                              className="p-3 rounded-md bg-olive-tint/70 border border-forest/30 hover:border-forest text-start transition-colors cursor-pointer"
                            >
                              <div className="font-id text-[10px] text-forest mb-0.5">{art.id}</div>
                              <div className="text-xs font-medium text-ink line-clamp-1">
                                {isAr ? art.titleAr : art.titleEn}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeArticles.drafted.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-xs font-medium text-olive">
                          {isAr
                            ? `مسودات أولية (${activeArticles.drafted.length})`
                            : `Drafts (${activeArticles.drafted.length})`}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {activeArticles.drafted.map((art) => (
                            <button
                              key={art.id}
                              type="button"
                              onClick={() => onOpenArticle(art.id)}
                              className="p-3 rounded-md bg-surface/60 border border-line hover:border-olive text-start transition-colors cursor-pointer"
                            >
                              <div className="font-id text-[10px] text-olive mb-0.5">{art.id}</div>
                              <div className="text-xs font-medium text-ink line-clamp-1">
                                {isAr ? art.titleAr : art.titleEn}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeArticles.blueprint.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-xs text-ink-subtle">
                          {isAr
                            ? `بطاقات هيكلية مرتبطة مرجعيًا (${activeArticles.blueprint.length})`
                            : `Linked Structural Blueprints (${activeArticles.blueprint.length})`}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {activeArticles.blueprint.slice(0, 12).map((art) => (
                            <button
                              key={art.id}
                              type="button"
                              onClick={() => onOpenArticle(art.id)}
                              className="px-2.5 py-1.5 rounded bg-surface border border-line hover:border-olive text-[11px] text-ink-muted hover:text-ink transition-colors cursor-pointer"
                            >
                              <span className="font-id text-olive me-1.5">{art.id}</span>
                              <span>{isAr ? art.titleAr : art.titleEn}</span>
                            </button>
                          ))}
                          {activeArticles.blueprint.length > 12 && (
                            <span className="px-2 py-1.5 text-[11px] text-ink-subtle">
                              {isAr
                                ? `+ ${activeArticles.blueprint.length - 12} صفحة أخرى`
                                : `+ ${activeArticles.blueprint.length - 12} more`}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

              {/* Related Volumes */}
              <div className="pt-4 border-t border-line flex flex-wrap items-center gap-3 text-xs">
                <span className="text-ink-subtle">{isAr ? 'المجلدات المرتبطة:' : 'Related volumes:'}</span>
                {activeScholar.relatedVolumeIds.map((vid) => (
                  <button
                    key={vid}
                    type="button"
                    onClick={() => onJumpToVolume(vid)}
                    className="font-id text-olive hover:text-forest hover:underline underline-offset-4 cursor-pointer"
                  >
                    {vid}
                  </button>
                ))}
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
};
