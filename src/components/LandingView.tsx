import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { AppView, Direction, LanguageCode } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import { ENCYCLOPEDIA_STATS, VOLUMES } from '../data/volumes';
import {
  KNIGHT_ETHICS,
  OFFICIAL_INTRO_AR,
  OFFICIAL_INTRO_EN,
  RELATION_MODEL,
  ZAHED_PILLARS,
} from '../data/foundation';
import { REFERENCES_DB } from '../data/references';
import { EditorialImage } from './EditorialImage';

interface LandingViewProps {
  lang: LanguageCode;
  dir: Direction;
  strings: UIStrings;
  onSelectView: (view: AppView) => void;
  onJumpToVolume: (volumeId: string) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenBookReader?: (volumeId: string, articleId?: string | null) => void;
}

const HERO_IMG = '/src/assets/images/hero_zahed_courtyard_1798069553864.jpg';
const DESK_IMG = '/src/assets/images/zahed_study_desk_1798069554034.jpg';
const ARCH_IMG = '/src/assets/images/zahed_olive_arch_1798069555862.jpg';

export const LandingView: React.FC<LandingViewProps> = ({
  lang,
  dir,
  strings,
  onSelectView,
  onJumpToVolume,
  onOpenArticle,
  onOpenBookReader,
}) => {
  const isAr = lang === 'ar';
  const [sphereFilter, setSphereFilter] = useState<'all' | 'self' | 'family' | 'society'>('all');
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const introExcerpt = isAr ? OFFICIAL_INTRO_AR.slice(1, 5) : OFFICIAL_INTRO_EN.slice(1, 5);
  const filteredRelations =
    sphereFilter === 'all'
      ? RELATION_MODEL
      : RELATION_MODEL.filter((r) => r.sphere === sphereFilter);

  const sphereTabs: { id: 'all' | 'self' | 'family' | 'society'; label: string }[] = isAr
    ? [
        { id: 'all', label: 'الدوائر الأربع عشرة' },
        { id: 'self', label: 'الفرد والرب' },
        { id: 'family', label: 'الأسرة' },
        { id: 'society', label: 'المجتمع والآخر' },
      ]
    : [
        { id: 'all', label: 'All 14 Spheres' },
        { id: 'self', label: 'Self & God' },
        { id: 'family', label: 'Family' },
        { id: 'society', label: 'Society & Others' },
      ];

  return (
    <div className="zahed-enter">
      {/* 1. Institutional Hero Split */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-olive tracking-wide mb-4">
              {strings.landing.heroKicker}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-forest leading-[1.18] mb-5">
              {strings.landing.heroTitle}
            </h1>
            <p className="text-base sm:text-[1.06rem] text-ink-muted leading-[1.85] max-w-prose mb-8">
              {strings.landing.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {onOpenBookReader && (
                <button
                  type="button"
                  onClick={() => onOpenBookReader('M01', null)}
                  className="py-3 px-6 rounded-md bg-forest text-accent-fg text-sm font-medium inline-flex items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{isAr ? 'اقرأ المجلد الأول ككتاب' : 'Read Volume I as a Book'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelectView('volumes')}
                className="py-3 px-6 rounded-md border border-line-strong text-ink text-sm font-medium inline-flex items-center gap-2 hover:bg-surface transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
              >
                <span>{strings.actions.exploreVolumes}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectView('foundation')}
                className="py-3 px-5 rounded-md border border-line text-ink-muted text-sm font-medium hover:text-ink hover:bg-surface transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
              >
                {strings.actions.readCharter}
              </button>
            </div>

            <p className="text-xs text-ink-subtle mt-6 leading-relaxed">
              {strings.landing.openNote}
            </p>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="relative rounded-md overflow-hidden border border-line aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px] bg-surface">
                <EditorialImage
                  src={HERO_IMG}
                  alt={
                    isAr
                      ? 'فناء مكتبة إسلامية هادئة من الحجر الرملي وأشجار الزيتون'
                      : 'Serene sunlit Islamic library courtyard with sandy limestone arches and olive trees'
                  }
                  className="w-full h-full"
                />
              </div>
              <figcaption className="text-[11px] text-ink-subtle mt-2.5">
                {isAr
                  ? 'رؤية جمالية مستلهمة من الحجر الرملي الدافئ وأغصان الزيتون — الهدوء والرصانة العلمية.'
                  : 'Visual aesthetic rooted in warm sandy limestone and olive foliage—quiet scholarly composure.'}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width Live Computed Architectural Metrics Ribbon */}
        <div className="mt-10 pt-8 border-t border-line space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            <div>
              <div className="font-editorial text-3xl sm:text-4xl font-bold text-forest tabular-nums">
                {ENCYCLOPEDIA_STATS.volumes}
              </div>
              <div className="text-xs text-ink-muted mt-1">{strings.landing.statsVolumes}</div>
            </div>
            <div>
              <div className="font-editorial text-3xl sm:text-4xl font-bold text-forest tabular-nums">
                {ENCYCLOPEDIA_STATS.parts}
              </div>
              <div className="text-xs text-ink-muted mt-1">
                {isAr ? 'أبواب علمية' : 'Scholarly Parts'}
              </div>
            </div>
            <div>
              <div className="font-editorial text-3xl sm:text-4xl font-bold text-forest tabular-nums">
                {ENCYCLOPEDIA_STATS.books}
              </div>
              <div className="text-xs text-ink-muted mt-1">{strings.landing.statsBooks}</div>
            </div>
            <div>
              <div className="font-editorial text-3xl sm:text-4xl font-bold text-forest tabular-nums">
                {ENCYCLOPEDIA_STATS.chapters}
              </div>
              <div className="text-xs text-ink-muted mt-1">
                {isAr ? 'فصول ومباحث' : 'Chapters & Sections'}
              </div>
            </div>
            <div>
              <div className="font-editorial text-3xl sm:text-4xl font-bold text-forest tabular-nums">
                {ENCYCLOPEDIA_STATS.articles}
              </div>
              <div className="text-xs text-ink-muted mt-1">
                {isAr ? 'إجمالي البطاقات الهيكلية' : 'Total Blueprint Entries'}
              </div>
            </div>
            <div>
              <div className="font-editorial text-3xl sm:text-4xl font-bold text-forest tabular-nums">
                {ENCYCLOPEDIA_STATS.crossLinks}
              </div>
              <div className="text-xs text-ink-muted mt-1">
                {isAr ? 'روابط إحالة موثقة' : 'Verified Cross-Links'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-subtle pt-2 border-t border-line/70 tabular-nums">
            <span className="text-forest font-semibold">
              {isAr
                ? `المجلد الأول (M01): ${ENCYCLOPEDIA_STATS.m01AuthoredCount}/${ENCYCLOPEDIA_STATS.m01TotalCount}`
                : `Volume I (M01): ${ENCYCLOPEDIA_STATS.m01AuthoredCount}/${ENCYCLOPEDIA_STATS.m01TotalCount}`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-forest font-medium">
              {isAr
                ? `مراتب النفس (M02.B01): ${ENCYCLOPEDIA_STATS.m02B01AuthoredCount}/${ENCYCLOPEDIA_STATS.m02B01TotalCount}`
                : `Stages of the Nafs (M02.B01): ${ENCYCLOPEDIA_STATS.m02B01AuthoredCount}/${ENCYCLOPEDIA_STATS.m02B01TotalCount}`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-forest font-semibold">
              {isAr
                ? `منشور داخليًا: ${ENCYCLOPEDIA_STATS.published}`
                : `Internally published: ${ENCYCLOPEDIA_STATS.published}`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-olive font-medium">
              {isAr
                ? `مسودات أولية: ${ENCYCLOPEDIA_STATS.drafted}`
                : `Initial drafts: ${ENCYCLOPEDIA_STATS.drafted}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isAr
                ? `مخطط هيكلي فقط: ${ENCYCLOPEDIA_STATS.blueprintOnly}`
                : `Blueprint only: ${ENCYCLOPEDIA_STATS.blueprintOnly}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isAr
                ? `الكلمات المؤلفة (عربي): ${ENCYCLOPEDIA_STATS.totalWordsAr.toLocaleString('en-US')}`
                : `Authored words (AR): ${ENCYCLOPEDIA_STATS.totalWordsAr.toLocaleString('en-US')}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isAr
                ? `مكتبة العلماء المقروءة داخليًا: ${ENCYCLOPEDIA_STATS.editorialStudyBooksCount + ENCYCLOPEDIA_STATS.internalFullTextBooksCount}/${ENCYCLOPEDIA_STATS.scholarWorksCount}`
                : `Library readable in-app: ${ENCYCLOPEDIA_STATS.editorialStudyBooksCount + ENCYCLOPEDIA_STATS.internalFullTextBooksCount}/${ENCYCLOPEDIA_STATS.scholarWorksCount}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isAr
                ? `نص قانوني كامل: ${ENCYCLOPEDIA_STATS.legalFullTextBooksCount}`
                : `Legal full text: ${ENCYCLOPEDIA_STATS.legalFullTextBooksCount}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isAr
                ? `مراجع: ${REFERENCES_DB.length}`
                : `References: ${REFERENCES_DB.length}`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isAr
                ? `مراجعة بشرية متخصصة: 0 (لم تبدأ)`
                : `Human specialist reviews: 0 (not started)`}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Official Founding Introduction Feature */}
      <section className="bg-surface/65 border-y border-line">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium text-olive">
                {isAr ? 'القسم الثاني من الوثيقة التأسيسية' : 'Section II · Official Manifesto'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-forest leading-tight">
                {strings.landing.introHeading}
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                {strings.landing.introLead}
              </p>
              <div className="rounded-md overflow-hidden border border-line aspect-[4/3] bg-paper">
                <EditorialImage
                  src={DESK_IMG}
                  alt={
                    isAr
                      ? 'مكتب دراسة هادئ وكتب علمية مع غصن زيتون'
                      : 'Scholarly study desk with linen-bound volumes and an olive branch'
                  }
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 lg:pt-8">
              <p className="font-editorial text-xl text-forest font-semibold">
                {isAr ? OFFICIAL_INTRO_AR[0] : OFFICIAL_INTRO_EN[0]}
              </p>
              {introExcerpt.map((para, i) => (
                <p
                  key={i}
                  className="text-[1.02rem] text-ink leading-[1.95] max-w-prose"
                >
                  {para}
                </p>
              ))}
              <div className="pt-4 border-t border-line flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onSelectView('foundation')}
                  className="text-sm font-medium text-forest inline-flex items-center gap-2 hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>{strings.actions.readFullIntro}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenArticle('M01.B01.C01.S01.A01')}
                  className="text-sm font-medium text-ink-muted hover:text-forest inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>
                    {isAr
                      ? 'اقرأ النموذج الأول: مفهوم علم النفس الإسلامي'
                      : 'Read Sample: Concept of Islamic Psychology'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Zahed Philosophy Pillars */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="max-w-2xl mb-12">
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-forest">
            {strings.landing.pillarsHeading}
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
            {strings.landing.pillarsLead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {ZAHED_PILLARS.map((pillar) => (
            <div key={pillar.id} className="pt-6 border-t border-line">
              <div className="font-id text-xs text-olive mb-2">{pillar.num}</div>
              <h3 className="font-editorial text-2xl font-bold text-ink mb-2.5">
                {isAr ? pillar.titleAr : pillar.titleEn}
              </h3>
              <p className="text-sm text-ink-muted leading-[1.85]">
                {isAr ? pillar.bodyAr : pillar.bodyEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Ten Volumes Architectural Index */}
      <section className="bg-paper border-y border-line">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-forest">
                {strings.landing.volumesHeading}
              </h2>
              <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
                {strings.landing.volumesLead}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectView('volumes')}
              className="text-sm font-medium text-forest inline-flex items-center gap-1.5 hover:underline underline-offset-4 whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>{strings.actions.exploreVolumes}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {VOLUMES.map((vol) => {
              const articleCount = vol.books.reduce((acc, b) => acc + b.articles.length, 0);
              return (
                <button
                  key={vol.id}
                  type="button"
                  onClick={() => onJumpToVolume(vol.id)}
                  className="group p-6 rounded-md bg-canvas border border-line hover:border-olive text-start transition-colors flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-ink-subtle mb-2.5">
                      <span className="font-id text-olive font-medium">{vol.id}</span>
                      <span className="tabular-nums">
                        {vol.books.length} {strings.misc.booksCount} · {articleCount}{' '}
                        {strings.misc.articlesCount}
                      </span>
                    </div>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-forest group-hover:underline underline-offset-4 decoration-olive/60 mb-2">
                      {isAr ? vol.titleAr : vol.titleEn}
                    </h3>
                    <p className="text-xs text-olive mb-3">
                      {isAr ? vol.subtitleAr : vol.subtitleEn}
                    </p>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {isAr ? vol.descriptionAr : vol.descriptionEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 14-Link Human & Society Relational Model */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-forest">
              {strings.landing.relationsHeading}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
              {strings.landing.relationsLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter relationship spheres"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface border border-line rounded-md self-start"
          >
            {sphereTabs.map((tab) => {
              const active = sphereFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSphereFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-paper text-forest font-semibold shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {filteredRelations.map((rel) => (
            <div
              key={rel.id}
              className="py-4 border-t border-line flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-ink-subtle mb-1">
                  <span className="font-id text-olive">
                    {String(rel.order).padStart(2, '0')}
                  </span>
                  <span className="font-id">
                    {rel.linkedVolumes.join(' · ')}
                  </span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-ink">
                  {isAr ? rel.titleAr : rel.titleEn}
                </h3>
                <p className="text-xs text-ink-muted leading-relaxed mt-1">
                  {isAr ? rel.focusAr : rel.focusEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onJumpToVolume(rel.linkedVolumes[0])}
                className="text-xs text-olive hover:text-forest font-medium self-start mt-1 hover:underline underline-offset-4 cursor-pointer"
              >
                {isAr
                  ? `الانتقال إلى ${rel.linkedVolumes[0]}`
                  : `Explore ${rel.linkedVolumes[0]}`}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. 18 Knight's Ethics Feature */}
      <section className="bg-surface/65 border-t border-line">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-4">
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-forest leading-tight">
                {strings.landing.knightEthicsHeading}
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                {strings.landing.knightEthicsLead}
              </p>
              <div className="rounded-md overflow-hidden border border-line aspect-[4/3] bg-paper mt-4">
                <EditorialImage
                  src={ARCH_IMG}
                  alt={
                    isAr
                      ? 'زخرفة معمارية من الحجر الرملي مع أوراق الزيتون الخضراء'
                      : 'Carved sandy sandstone latticework beside deep green olive leaves'
                  }
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-5">
              {KNIGHT_ETHICS.map((item) => (
                <div key={item.num} className="pt-3 border-t border-line">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-id text-[11px] text-olive">
                      {String(item.num).padStart(2, '0')}
                    </span>
                    <h3 className="font-editorial text-lg font-bold text-ink">
                      {isAr ? item.ar : item.en}
                    </h3>
                  </div>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {isAr ? item.practiceAr : item.practiceEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
