import React from 'react';
import { LanguageCode } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import {
  CONSTITUTION_SECTIONS,
  KNIGHT_ETHICS,
  OFFICIAL_INTRO_AR,
  OFFICIAL_INTRO_EN,
  VISION_ITEMS,
  ZAHED_PILLARS,
} from '../data/foundation';
import { formatNumber, sanitizeProseForReader } from '../utils/editorialPresenter';

interface FoundationViewProps {
  lang: LanguageCode;
  strings: UIStrings;
  onOpenArticle: (articleId: string) => void;
}

const AUDIENCE_LIST = {
  ar: [
    'القارئ العادي الذي يريد فهم نفسه وحياته.',
    'الشباب والفتيات في مراحل بناء الهوية والقرار.',
    'الآباء والأمهات.',
    'المقبلون على الزواج والمتزوجون.',
    'المربون والمعلمون.',
    'الباحثون والدارسون.',
    'المتخصصون في المجالات النفسية والتربوية والاجتماعية.',
    'كل إنسان يريد تطوير سلوكه وبناء علاقاته وتحسين حياته.',
  ],
  en: [
    'General readers seeking deeper self-understanding.',
    'Young adults building identity and life direction.',
    'Fathers and mothers.',
    'Couples preparing for marriage and married partners.',
    'Educators and teachers.',
    'Researchers and university students.',
    'Specialists in psychological, educational, and social fields.',
    'Anyone seeking ethical growth and healthier relationships.',
  ],
};

export const FoundationView: React.FC<FoundationViewProps> = ({
  lang,
  strings,
  onOpenArticle,
}) => {
  const isAr = lang === 'ar';
  const introParagraphs = isAr ? OFFICIAL_INTRO_AR : OFFICIAL_INTRO_EN;
  const visionList = isAr ? VISION_ITEMS.ar : VISION_ITEMS.en;
  const audiences = isAr ? AUDIENCE_LIST.ar : AUDIENCE_LIST.en;

  return (
    <div className="zahed-enter max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-16">
      {/* Page Title */}
      <header className="pb-8 border-b border-line">
        <p className="text-xs font-medium text-olive mb-3">
          {isAr ? 'الوثيقة التأسيسية الرسمية' : 'Official Foundation Charter'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-forest leading-tight mb-4">
          {isAr
            ? 'الدستور التأسيسي ومقدمة الموسوعة'
            : 'Founding Charter & Editorial Constitution'}
        </h1>
        <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
          {isAr
            ? 'النص الكامل للمقدمة التأسيسية، والرؤية والرسالة، والدستور العلمي والشرعي، وفلسفة الزاهد التي تحكم كل مجلد وصفحة.'
            : 'The official founding introduction, vision, scientific and scriptural constitution, and philosophical pillars governing every volume.'}
        </p>
      </header>

      {/* Official Founding Introduction */}
      <section aria-labelledby="intro-title">
        <div className="mb-8">
          <p className="text-xs font-medium text-olive mb-1 tabular-nums">
            {formatNumber(1, lang)}
          </p>
          <h2 id="intro-title" className="font-editorial text-3xl font-bold text-forest">
            {strings.landing.introHeading}
          </h2>
        </div>

        <article className="bg-paper border border-line rounded-md p-6 sm:p-10 space-y-5">
          {introParagraphs.map((p, idx) => (
            <p
              key={idx}
              className={`${
                idx === 0
                  ? 'font-editorial text-2xl font-bold text-forest text-center pb-2'
                  : 'text-[1.03rem] text-ink leading-[2]'
              }`}
            >
              {p}
            </p>
          ))}
        </article>
      </section>

      {/* Vision & Audience */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-8 border-t border-line">
        <div>
          <p className="text-xs font-medium text-olive mb-1 tabular-nums">
            {formatNumber(2, lang)}
          </p>
          <h2 className="font-editorial text-2xl font-bold text-forest mb-5">
            {isAr ? 'الرؤية الأساسية' : 'Core Vision'}
          </h2>
          <ol className="space-y-3">
            {visionList.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed">
                <span className="text-xs font-medium text-olive pt-1 shrink-0 tabular-nums">
                  {formatNumber(idx + 1, lang)}
                </span>
                <span>{sanitizeProseForReader(item, lang)}</span>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <p className="text-xs font-medium text-olive mb-1 tabular-nums">
            {formatNumber(3, lang)}
          </p>
          <h2 className="font-editorial text-2xl font-bold text-forest mb-5">
            {isAr ? 'الجمهور المستهدف' : 'Target Readership'}
          </h2>
          <ol className="space-y-3">
            {audiences.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-ink-muted leading-relaxed">
                <span className="text-xs font-medium text-olive pt-1 shrink-0 tabular-nums">
                  {formatNumber(idx + 1, lang)}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Scientific & Editorial Constitution */}
      <section className="pt-8 border-t border-line">
        <p className="text-xs font-medium text-olive mb-1 tabular-nums">
          {formatNumber(4, lang)}
        </p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-8">
          {isAr
            ? 'دستور الموسوعة ومنهجها العلمي'
            : 'Scientific & Editorial Constitution'}
        </h2>

        <div className="space-y-8">
          {CONSTITUTION_SECTIONS.map((sec, sIdx) => (
            <div key={sec.id} className="pb-8 border-b border-line last:border-b-0">
              <div className="flex items-baseline gap-3 mb-3">
                <span className="text-xs font-medium text-olive tabular-nums">
                  {formatNumber(sIdx + 1, lang)}
                </span>
                <h3 className="font-editorial text-2xl font-bold text-ink">
                  {isAr ? sec.titleAr : sec.titleEn}
                </h3>
              </div>
              <ul className="space-y-2.5 ps-7 list-disc marker:text-olive/70">
                {(isAr ? sec.pointsAr : sec.pointsEn).map((pt, i) => (
                  <li key={i} className="text-sm text-ink-muted leading-[1.85]">
                    {sanitizeProseForReader(pt, lang)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy & 18 Knightly Ethics */}
      <section className="pt-8 border-t border-line">
        <p className="text-xs font-medium text-olive mb-1 tabular-nums">
          {formatNumber(5, lang)}
        </p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-6">
          {strings.landing.pillarsHeading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {ZAHED_PILLARS.map((p, pIdx) => (
            <div key={p.id} className="p-6 rounded-md bg-paper border border-line">
              <div className="text-xs font-medium text-olive mb-1.5 tabular-nums">
                {formatNumber(pIdx + 1, lang)}
              </div>
              <h3 className="font-editorial text-xl font-bold text-forest mb-2">
                {isAr ? p.titleAr : p.titleEn}
              </h3>
              <p className="text-sm text-ink-muted leading-[1.8]">
                {sanitizeProseForReader(isAr ? p.bodyAr : p.bodyEn, lang)}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-baseline justify-between gap-4 mb-5">
          <h3 className="font-editorial text-2xl font-bold text-forest">
            {strings.landing.knightEthicsHeading}
          </h3>
          <button
            type="button"
            onClick={() => onOpenArticle('M08.B02.C01.S01.A01')}
            className="text-xs font-medium text-olive hover:text-forest underline underline-offset-4 cursor-pointer"
          >
            {isAr ? 'فتح صفحة المجلد الثامن' : 'Open Volume VIII Entry'}
          </button>
        </div>

        <div className="overflow-x-auto border border-line rounded-md bg-paper">
          <table className="w-full text-start text-sm border-collapse">
            <thead>
              <tr className="border-b border-line bg-surface/70 text-xs text-ink-muted">
                <th className="py-3 px-4 text-start font-medium w-14">
                  {isAr ? 'م' : '#'}
                </th>
                <th className="py-3 px-4 text-start font-medium">
                  {isAr ? 'الخلق' : 'Virtue'}
                </th>
                <th className="py-3 px-4 text-start font-medium">
                  {isAr ? 'التطبيق السلوكي' : 'Behavioral Practice'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {KNIGHT_ETHICS.map((item) => (
                <tr key={item.num} className="hover:bg-canvas/70 transition-colors">
                  <td className="py-3 px-4 text-xs font-medium text-olive tabular-nums">
                    {formatNumber(item.num, lang)}
                  </td>
                  <td className="py-3 px-4 font-medium text-ink whitespace-nowrap">
                    {isAr ? item.ar : item.en}
                  </td>
                  <td className="py-3 px-4 text-ink-muted text-xs leading-relaxed">
                    {isAr ? item.practiceAr : item.practiceEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
