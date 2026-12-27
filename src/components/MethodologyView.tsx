import React from 'react';
import { LanguageCode } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import {
  ARTICLE_TEMPLATE_15,
  BINDING_RULES_20,
  BOUNDARY_COMPARISONS,
  KNOWLEDGE_STAGES_8,
  REVIEW_LEVELS_7,
} from '../data/foundation';
import { ARTICLE_BY_ID, ENCYCLOPEDIA_STATS, VOLUME_BY_ID } from '../data/volumes';
import {
  COMPASSION_AXIS_LINKS,
  KNIGHT_ETHICS_STUDY_FRAME,
  OVERLAP_MATRIX,
} from '../data/taxonomyExpansion';
import {
  COMPASSION_EDITORIAL_MAXIM,
  COMPASSION_PRINCIPLES,
  ETHICAL_COMPASS_BINDINGS,
  KNIGHT_VIRTUES_FRAME,
  ZUHD_EDITORIAL_MAXIM,
  ZUHD_PRINCIPLES,
} from '../data/ethicalCompass';
import {
  M03_AUTHORING_PLAN,
  M04_AUTHORING_PLAN,
  M05_AUTHORING_PLAN,
  M06_AUTHORING_PLAN,
  WRITING_CONSTITUTION,
} from '../data/phase9EditorialAudit';
import {
  cleanVolumeTitle,
  formatArticleTitle,
  formatInteger,
  formatNumber,
  formatVolumeLabel,
  sanitizeProseForReader,
} from '../utils/editorialPresenter';

interface MethodologyViewProps {
  lang: LanguageCode;
  strings: UIStrings;
  onOpenArticle: (articleId: string) => void;
}

export const MethodologyView: React.FC<MethodologyViewProps> = ({
  lang,
  strings,
  onOpenArticle,
}) => {
  const isAr = lang === 'ar';
  const totalReadableLibrary =
    ENCYCLOPEDIA_STATS.editorialStudyBooksCount + ENCYCLOPEDIA_STATS.internalFullTextBooksCount;

  return (
    <div className="zahed-enter max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-16">
      <header className="pb-8 border-b border-line">
        <p className="text-xs font-medium text-olive mb-3">
          {isAr
            ? 'دستور الكتابة وضوابط التحرير وجودة التأليف'
            : 'Writing Constitution, Editorial Standards & Quality Review'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-forest leading-tight mb-4">
          {strings.nav.methodology}
        </h1>
        <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
          {isAr
            ? 'الضوابط العلمية واللغوية التي تحكم تأليف المجلدات العشرة، وتمنع التكرار، وتفصل بين التزكية والعلاج النفسي والطب، مع عرض صادق لما تم إنجازه وما لا يزال قيد الإعداد.'
            : 'The scholarly and editorial standards governing all ten volumes, preventing duplication, separating spiritual care from clinical medicine, and transparently showing what is ready versus planned.'}
        </p>
      </header>

      {/* 1. Writing Constitution */}
      <section>
        <p className="text-xs font-medium text-olive mb-1 tabular-nums">
          {formatNumber(1, lang)}
        </p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-3">
          {isAr ? 'دستور الكتابة والتحرير الموسوعي' : 'Encyclopedic Writing Constitution'}
        </h2>
        <p className="text-sm text-ink-muted mb-8 max-w-3xl leading-relaxed">
          {isAr
            ? 'المبادئ السبعة الحاكمة لصياغة كل مقال وعنوان وهامش، ليقرأ الزائر علمًا صافيًا سلسًا لا تظهر فيه آلية بناء النظام.'
            : 'Seven binding principles guiding every article, heading, and citation so readers encounter clear scholarship rather than software mechanics.'}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {WRITING_CONSTITUTION.map((rule, idx) => (
            <article
              key={rule.id}
              className="p-5 rounded-md bg-paper border border-line space-y-2"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-medium text-olive tabular-nums">
                  {formatNumber(idx + 1, lang)}
                </span>
                <h3 className="font-editorial text-lg font-bold text-forest">
                  {isAr ? rule.titleAr : rule.titleEn}
                </h3>
              </div>
              <p className="text-sm text-ink-muted leading-[1.85]">
                {sanitizeProseForReader(isAr ? rule.principleAr : rule.principleEn, lang)}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Boundary Matrix */}
      <section className="pt-8 border-t border-line">
        <p className="text-xs font-medium text-olive mb-1 tabular-nums">
          {formatNumber(2, lang)}
        </p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-3">
          {strings.misc.boundariesHeading}
        </h2>
        <p className="text-sm text-ink-muted mb-8 max-w-2xl">
          {isAr
            ? 'عند تداخل موضوعين متشابهين تُحدد صفحة أساسية واحدة وتُنشأ إحالات منظمة بدلًا من التكرار أو الخلط المفاهيمي.'
            : 'Where similar topics overlap, one primary entry is designated and cross-references prevent duplication or conceptual confusion.'}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BOUNDARY_COMPARISONS.map((b) => (
            <article
              key={b.id}
              className="p-6 rounded-md bg-paper border border-line flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <h3 className="font-editorial text-xl font-bold text-forest">
                  {isAr ? b.titleAr : b.titleEn}
                </h3>
                <div className="text-xs text-olive">
                  <span>{isAr ? b.conceptAAr : b.conceptAEn}</span>
                  <span className="mx-2 text-ink-subtle" aria-hidden="true">↔</span>
                  <span>{isAr ? b.conceptBAr : b.conceptBEn}</span>
                </div>
                <p className="text-sm text-ink-muted leading-[1.8]">
                  {sanitizeProseForReader(isAr ? b.distinctionAr : b.distinctionEn, lang)}
                </p>
              </div>
              <div className="pt-3 border-t border-line flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenArticle(b.primaryArticleId)}
                  className="text-forest font-medium hover:underline underline-offset-4 cursor-pointer"
                >
                  {formatArticleTitle(b.primaryArticleId, lang)}
                </button>
                {b.crossRefIds.map((cid) => (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => onOpenArticle(cid)}
                    className="text-ink-subtle hover:text-olive hover:underline underline-offset-4 cursor-pointer"
                  >
                    {formatArticleTitle(cid, lang)}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Live Per-Volume Status Breakdown */}
      <section className="pt-8 border-t border-line">
        <p className="text-xs font-medium text-olive mb-1 tabular-nums">
          {formatNumber(3, lang)}
        </p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-3">
          {isAr
            ? 'حالة التحرير والإنجاز حسب المجلد'
            : 'Editorial Progress by Volume'}
        </h2>
        <p className="text-sm text-ink-muted mb-6 max-w-3xl leading-relaxed">
          {isAr
            ? `تُحسب هذه الأرقام مباشرةً من محتوى الموسوعة الحالي، مع الفصل الصريح بين المقالات المتاحة للقراءة (${formatNumber(ENCYCLOPEDIA_STATS.published, lang)})، والموضوعات قيد الإعداد (${formatNumber(ENCYCLOPEDIA_STATS.drafted, lang)})، والموضوعات المخطط لها (${formatNumber(ENCYCLOPEDIA_STATS.blueprintOnly, lang)}).`
            : `All counts reflect the live contents of the encyclopedia, separating readable entries (${ENCYCLOPEDIA_STATS.published}), entries in preparation (${ENCYCLOPEDIA_STATS.drafted}), and planned topics (${ENCYCLOPEDIA_STATS.blueprintOnly}).`}
        </p>

        <div className="overflow-x-auto border border-line rounded-md bg-paper">
          <table className="w-full text-xs sm:text-sm border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-line bg-surface/70 text-ink-subtle font-medium text-start">
                <th className="py-3 px-4 text-start">{isAr ? 'المجلد' : 'Volume'}</th>
                <th className="py-3 px-2.5 text-center">{isAr ? 'الأبواب' : 'Parts'}</th>
                <th className="py-3 px-2.5 text-center">{isAr ? 'الكتب' : 'Books'}</th>
                <th className="py-3 px-2.5 text-center">{isAr ? 'إجمالي الموضوعات' : 'Total Topics'}</th>
                <th className="py-3 px-2.5 text-center">{isAr ? 'متاح للقراءة' : 'Readable'}</th>
                <th className="py-3 px-2.5 text-center">{isAr ? 'قيد الإعداد' : 'In Prep.'}</th>
                <th className="py-3 px-2.5 text-center">{isAr ? 'مخطط' : 'Planned'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line tabular-nums">
              {ENCYCLOPEDIA_STATS.perVolume.map((row) => {
                const vol = VOLUME_BY_ID[row.id];
                const volLabel = formatVolumeLabel(row.id, lang);
                const shortTitle = vol
                  ? cleanVolumeTitle(isAr ? vol.titleAr : vol.titleEn, vol.id, lang)
                  : volLabel;
                return (
                  <tr key={row.id} className="hover:bg-surface/40 transition-colors">
                    <td className="py-3 px-4 text-start">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-xs font-medium text-olive shrink-0">{volLabel}</span>
                        <span className="text-ink">{shortTitle}</span>
                      </div>
                    </td>
                    <td className="py-3 px-2.5 text-center text-ink-muted">
                      {formatNumber(row.parts, lang)}
                    </td>
                    <td className="py-3 px-2.5 text-center text-ink-muted">
                      {formatNumber(row.books, lang)}
                    </td>
                    <td className="py-3 px-2.5 text-center font-medium text-forest">
                      {formatNumber(row.articles, lang)}
                    </td>
                    <td className="py-3 px-2.5 text-center font-medium text-forest">
                      {formatNumber(row.published, lang)}
                    </td>
                    <td className="py-3 px-2.5 text-center text-olive">
                      {formatNumber(row.drafted, lang)}
                    </td>
                    <td className="py-3 px-2.5 text-center text-ink-subtle">
                      {formatNumber(row.blueprintOnly, lang)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-line bg-surface/80 font-semibold text-forest tabular-nums">
                <td className="py-3 px-4 text-start">
                  {isAr
                    ? `الإجمالي (${formatNumber(ENCYCLOPEDIA_STATS.volumes, lang)} مجلدات)`
                    : `Total (${ENCYCLOPEDIA_STATS.volumes} volumes)`}
                </td>
                <td className="py-3 px-2.5 text-center">
                  {formatNumber(ENCYCLOPEDIA_STATS.parts, lang)}
                </td>
                <td className="py-3 px-2.5 text-center">
                  {formatNumber(ENCYCLOPEDIA_STATS.books, lang)}
                </td>
                <td className="py-3 px-2.5 text-center">
                  {formatNumber(ENCYCLOPEDIA_STATS.articles, lang)}
                </td>
                <td className="py-3 px-2.5 text-center">
                  {formatNumber(ENCYCLOPEDIA_STATS.published, lang)}
                </td>
                <td className="py-3 px-2.5 text-center">
                  {formatNumber(ENCYCLOPEDIA_STATS.drafted, lang)}
                </td>
                <td className="py-3 px-2.5 text-center">
                  {formatNumber(ENCYCLOPEDIA_STATS.blueprintOnly, lang)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="text-xs text-ink-subtle mt-4 leading-relaxed tabular-nums space-y-1.5">
          <p>
            {isAr
              ? `إجمالي الكلمات المحررة: ${formatInteger(ENCYCLOPEDIA_STATS.totalWordsAr, lang)} كلمة عربية و${formatInteger(ENCYCLOPEDIA_STATS.totalWordsEn, lang)} كلمة إنجليزية · المراجع الموثقة: ${formatNumber(ENCYCLOPEDIA_STATS.references, lang)} · مكتبة العلماء: ${formatNumber(ENCYCLOPEDIA_STATS.scholarsCount, lang)} عالمًا و${formatNumber(totalReadableLibrary, lang)} دراسة وتلخيصًا مقروءًا داخل المنصة.`
              : `Total authored words: ${formatInteger(ENCYCLOPEDIA_STATS.totalWordsAr, lang)} Arabic / ${formatInteger(ENCYCLOPEDIA_STATS.totalWordsEn, lang)} English · References: ${ENCYCLOPEDIA_STATS.references} · Scholar Library: ${ENCYCLOPEDIA_STATS.scholarsCount} scholars and ${totalReadableLibrary} readable analytical studies/summaries.`}
          </p>
          <p className="text-forest font-medium">
            {isAr
              ? 'بيان شفافية: إتاحة المقالات للقراءة تعني أنها خضعت للمراجعة التحريرية الداخلية فقط، ولم تبدأ بعد المراجعة البشرية المتخصصة (الشرعية والنفسية والطبية والتاريخية واللغوية).'
              : 'Transparency notice: readable articles have completed internal editorial review only. Human specialist review (scriptural, psychological, medical, historical, and linguistic) has not started yet.'}
          </p>
        </div>
      </section>

      {/* 4. Volume III Disciplined Authoring Plan (No premature publishing) */}
      <section className="pt-8 border-t border-line space-y-6">
        <div>
          <p className="text-xs font-medium text-olive mb-1 tabular-nums">
            {formatNumber(4, lang)}
          </p>
          <h2 className="font-editorial text-3xl font-bold text-forest mb-3">
            {isAr
              ? 'حالة المجلد الثالث وخطة التأليف'
              : 'Volume 3 Status & Authoring Plan'}
          </h2>
          <p className="text-sm text-ink-muted max-w-3xl leading-relaxed">
            {isAr
              ? `اكتمل تأليف جميع كتب المجلد الثالث الخمسة (${formatNumber(M03_AUTHORING_PLAN.booksCount, lang)} كتب و${formatNumber(M03_AUTHORING_PLAN.totalEntries, lang)} موضوعًا) ونُشرت تحريريًا داخليًا، مع بقاء المراجعة البشرية المتخصصة قيد الانتظار.`
              : `All five books of Volume 3 (${M03_AUTHORING_PLAN.booksCount} books and ${M03_AUTHORING_PLAN.totalEntries} topics) are authored and internally published, while independent human specialist reviews remain not started.`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {M03_AUTHORING_PLAN.books.map((bk) => (
            <article key={bk.bookId} className="p-5 rounded-md bg-paper border border-line space-y-2.5">
              <div className="flex items-center justify-between text-xs text-olive">
                <span>
                  {isAr
                    ? `الأولوية ${formatNumber(bk.priorityOrder, lang)}`
                    : `Priority ${bk.priorityOrder}`}
                </span>
                <span className="tabular-nums">
                  {formatNumber(bk.entryCount, lang)} {isAr ? 'موضوعًا' : 'topics'}
                </span>
              </div>
              <h3 className="font-editorial text-lg font-bold text-forest">
                {isAr ? bk.titleAr : bk.titleEn}
              </h3>
              <p className="text-[11px] font-medium text-forest/90">
                {bk.readinessStatus === 'internally_published'
                  ? isAr
                    ? 'الحالة: منشور داخليًا (المراجعة البشرية لم تبدأ بعد)'
                    : 'Status: Internally published (human review not started)'
                  : isAr
                    ? 'الحالة: مخطط فقط — لم يبدأ تأليفه'
                    : 'Status: Planned only — not yet authored'}
              </p>
              <p className="text-xs text-ink-muted leading-relaxed">
                {sanitizeProseForReader(isAr ? bk.overlapsAr : bk.overlapsEn, lang)}
              </p>
              <div className="pt-2 border-t border-line/70 text-[11px] text-ink-subtle leading-relaxed">
                <span className="font-medium text-ink">
                  {isAr ? 'المستهدف التحريري: ' : 'Target depth: '}
                </span>
                {isAr ? bk.recommendedTierDistributionAr : bk.recommendedTierDistributionEn}
              </div>
            </article>
          ))}
        </div>

        <div className="pt-6 border-t border-line/60 space-y-5">
          <div>
            <h3 className="font-editorial text-2xl font-bold text-forest mb-2">
              {isAr
                ? 'حالة المجلد الرابع: علم النفس التربوي والنمو الإنساني'
                : 'Volume 4 Status: Developmental & Educational Psychology'}
            </h3>
            <p className="text-sm text-ink-muted max-w-3xl leading-relaxed">
              {isAr
                ? `اكتمل تأليف جميع كتب المجلد الرابع الخمسة (${formatNumber(M04_AUTHORING_PLAN.booksCount, lang)} كتب و${formatNumber(M04_AUTHORING_PLAN.totalEntries, lang)} موضوعًا — النمو الإنساني ${formatNumber(10, lang)} ونفسية الطفل ${formatNumber(11, lang)} والمراهقة والشباب ${formatNumber(10, lang)} وعلم النفس التعليمي ${formatNumber(9, lang)} والتربية وبناء الإنسان ${formatNumber(11, lang)} — بواقع ${formatNumber(0, lang)} موضوع مخطط متبقٍ) ونُشرت تحريريًا داخليًا، مع بقاء المراجعة البشرية المتخصصة قيد الانتظار.`
                : `All five books of Volume 4 (${M04_AUTHORING_PLAN.booksCount} books and ${M04_AUTHORING_PLAN.totalEntries} topics — Human Development 10, Child Psychology 11, Adolescence & Youth 10, Educational Psychology 9, and Character Education 11 — with 0 planned topics remaining) are authored and internally published, while independent human specialist reviews remain not started.`}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {M04_AUTHORING_PLAN.books.map((bk) => (
              <article key={bk.bookId} className="p-5 rounded-md bg-paper border border-line space-y-2.5">
                <div className="flex items-center justify-between text-xs text-olive">
                  <span>
                    {isAr
                      ? `الأولوية ${formatNumber(bk.priorityOrder, lang)}`
                      : `Priority ${bk.priorityOrder}`}
                  </span>
                  <span className="tabular-nums">
                    {formatNumber(bk.entryCount, lang)} {isAr ? 'موضوعًا' : 'topics'}
                  </span>
                </div>
                <h4 className="font-editorial text-lg font-bold text-forest">
                  {isAr ? bk.titleAr : bk.titleEn}
                </h4>
                <p className="text-[11px] font-medium text-forest/90">
                  {bk.readinessStatus === 'internally_published'
                    ? isAr
                      ? 'الحالة: منشور داخليًا (المراجعة البشرية لم تبدأ بعد)'
                      : 'Status: Internally published (human review not started)'
                    : isAr
                      ? 'الحالة: مخطط فقط — لم يبدأ تأليفه'
                      : 'Status: Planned only — not yet authored'}
                </p>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {sanitizeProseForReader(isAr ? bk.overlapsAr : bk.overlapsEn, lang)}
                </p>
                <div className="pt-2 border-t border-line/70 text-[11px] text-ink-subtle leading-relaxed">
                  <span className="font-medium text-ink">
                    {isAr ? 'المستهدف التحريري: ' : 'Target depth: '}
                  </span>
                  {isAr ? bk.recommendedTierDistributionAr : bk.recommendedTierDistributionEn}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-line/60 space-y-5">
          <div>
            <h3 className="font-editorial text-2xl font-bold text-forest mb-2">
              {isAr
                ? 'حالة المجلد الخامس: الصحة النفسية والاضطرابات النفسية'
                : 'Volume 5 Status: Mental Health & Psychological Disorders'}
            </h3>
            <p className="text-sm text-ink-muted max-w-3xl leading-relaxed">
              {isAr
                ? `اكتمل تأليف جميع كتب المجلد الخامس الستة (${formatNumber(M05_AUTHORING_PLAN.booksCount, lang)} كتب و${formatNumber(M05_AUTHORING_PLAN.totalEntries, lang)} موضوعًا — أسس الصحة النفسية ${formatNumber(7, lang)} واضطرابات القلق والمزاج ${formatNumber(8, lang)} واضطرابات الوسواس والصدمة ${formatNumber(7, lang)} واضطرابات الشخصية والسلوك ${formatNumber(6, lang)} والاضطرابات النمائية والعصبية ${formatNumber(6, lang)} وموضوعات الصحة النفسية الخاصة ${formatNumber(9, lang)} — بواقع ${formatNumber(0, lang)} موضوع مخطط متبقٍ) ونُشرت تحريريًا داخليًا فقط، مع بقاء المراجعة البشرية المتخصصة المستقلة قيد الانتظار.`
                : `All six books of Volume 5 (${M05_AUTHORING_PLAN.booksCount} books and ${M05_AUTHORING_PLAN.totalEntries} topics — Foundations of Mental Health 7, Anxiety & Mood Disorders 8, OCD & Trauma-Related Disorders 7, Personality & Behavioral Disorders 6, Neurodevelopmental & Cognitive Disorders 6, and Special Mental Health Topics 9 — with 0 planned topics remaining) are authored and internally published only, while independent human specialist reviews remain not started.`}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {M05_AUTHORING_PLAN.books.map((bk) => (
              <article key={bk.bookId} className="p-5 rounded-md bg-paper border border-line space-y-2.5">
                <div className="flex items-center justify-between text-xs text-olive">
                  <span>
                    {isAr
                      ? `الأولوية ${formatNumber(bk.priorityOrder, lang)}`
                      : `Priority ${bk.priorityOrder}`}
                  </span>
                  <span className="tabular-nums">
                    {formatNumber(bk.entryCount, lang)} {isAr ? 'موضوعًا' : 'topics'}
                  </span>
                </div>
                <h4 className="font-editorial text-lg font-bold text-forest">
                  {isAr ? bk.titleAr : bk.titleEn}
                </h4>
                <p className="text-[11px] font-medium text-forest/90">
                  {bk.readinessStatus === 'internally_published'
                    ? isAr
                      ? 'الحالة: منشور داخليًا (المراجعة البشرية لم تبدأ بعد)'
                      : 'Status: Internally published (human review not started)'
                    : isAr
                      ? 'الحالة: مخطط فقط — لم يبدأ تأليفه'
                      : 'Status: Planned only — not yet authored'}
                </p>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {sanitizeProseForReader(isAr ? bk.overlapsAr : bk.overlapsEn, lang)}
                </p>
                <div className="pt-2 border-t border-line/70 text-[11px] text-ink-subtle leading-relaxed">
                  <span className="font-medium text-ink">
                    {isAr ? 'المستهدف التحريري: ' : 'Target depth: '}
                  </span>
                  {isAr ? bk.recommendedTierDistributionAr : bk.recommendedTierDistributionEn}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-line/60 space-y-5">
          <div>
            <h3 className="font-editorial text-2xl font-bold text-forest mb-2">
              {isAr
                ? 'حالة المجلد السادس: العلاج النفسي والتعافي في ضوء الإسلام'
                : 'Volume 6 Status: Psychotherapy & Recovery in Islamic Perspective'}
            </h3>
            <p className="text-sm text-ink-muted max-w-3xl leading-relaxed">
              {isAr
                ? `اكتمل تأليف جميع كتب المجلد السادس الأربعة (${formatNumber(34, lang)} من ${formatNumber(M06_AUTHORING_PLAN.totalEntries, lang)} موضوعًا: فقه التداوي، والمدارس العلاجية، ومسارات التعامل مع المشكلات النفسية، والتكامل بين الإيمان والعلاج) ونُشرت تحريريًا داخليًا فقط في الإصدار ٢٩.٠.٠ مع بقاء المراجعة البشرية المتخصصة والاعتماد المؤسسي قيد الانتظار.`
                : `All four books of Volume 6 (34 of ${M06_AUTHORING_PLAN.totalEntries} topics: Fiqh & Ethics of Healing, Therapeutic Schools, Practical Coping Pathways, and Integrating Faith & Clinical Care) are authored and internally published in v29.0.0; independent human specialist reviews and institutional endorsement have not started.`}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {M06_AUTHORING_PLAN.books.map((bk) => (
              <article key={bk.bookId} className="p-5 rounded-md bg-paper border border-line space-y-2.5">
                <div className="flex items-center justify-between text-xs text-olive">
                  <span>
                    {isAr
                      ? `الأولوية ${formatNumber(bk.priorityOrder, lang)}`
                      : `Priority ${bk.priorityOrder}`}
                  </span>
                  <span className="tabular-nums">
                    {formatNumber(bk.entryCount, lang)} {isAr ? 'موضوعًا' : 'topics'}
                  </span>
                </div>
                <h4 className="font-editorial text-lg font-bold text-forest">
                  {isAr ? bk.titleAr : bk.titleEn}
                </h4>
                <p className="text-[11px] font-medium text-forest/90">
                  {bk.readinessStatus === 'internally_published'
                    ? isAr
                      ? 'الحالة: منشور داخليًا (المراجعة البشرية لم تبدأ بعد)'
                      : 'Status: Internally published (human review not started)'
                    : isAr
                      ? 'الحالة: مخطط فقط — لم يبدأ تأليفه'
                      : 'Status: Planned only — not yet authored'}
                </p>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {sanitizeProseForReader(isAr ? bk.overlapsAr : bk.overlapsEn, lang)}
                </p>
                <div className="pt-2 border-t border-line/70 text-[11px] text-ink-subtle leading-relaxed">
                  <span className="font-medium text-ink">
                    {isAr ? 'المستهدف التحريري: ' : 'Target depth: '}
                  </span>
                  {isAr ? bk.recommendedTierDistributionAr : bk.recommendedTierDistributionEn}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ethical & Human Compass */}
      <section className="pt-8 border-t border-line space-y-8">
        <div>
          <p className="text-xs font-medium text-olive mb-1 tabular-nums">
            {formatNumber(5, lang)}
          </p>
          <h2 className="font-editorial text-3xl font-bold text-forest mb-3">
            {isAr ? 'البوصلة الإنسانية والأخلاقية الحاكمة' : 'Governing Ethical & Human Compass'}
          </h2>
          <p className="text-sm text-ink-muted max-w-3xl leading-relaxed">
            {isAr
              ? `ترتبط المداخل المحورية في الموسوعة بشبكة أخلاقية واضحة تشمل ${formatNumber(ETHICAL_COMPASS_BINDINGS.length, lang)} محورًا رئيسيًا. وتمثل الصياغات التالية رؤية تحريرية خاصة بموسوعة الزاهد، وليست نصوصًا شرعية منسوبة للقرآن أو السنة.`
              : `Core entries connect to a guiding ethical framework across ${ETHICAL_COMPASS_BINDINGS.length} key themes. These statements represent Zahed editorial framing rather than scriptural quotations.`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-md bg-paper border border-line space-y-3">
            <h3 className="font-editorial text-xl font-bold text-forest">
              {isAr ? 'فلسفة الزهد الإيجابي' : 'Positive Zuhd Philosophy'}
            </h3>
            <blockquote className="text-sm text-ink leading-relaxed border-s-2 border-olive ps-3">
              {isAr ? ZUHD_EDITORIAL_MAXIM.ar : ZUHD_EDITORIAL_MAXIM.en}
            </blockquote>
            <p className="text-[11px] text-olive">
              {isAr ? ZUHD_EDITORIAL_MAXIM.natureAr : ZUHD_EDITORIAL_MAXIM.natureEn}
            </p>
            <ul className="space-y-1.5 text-xs text-ink-muted pt-2 border-t border-line">
              {ZUHD_PRINCIPLES.map((z, idx) => (
                <li key={z.id} className="flex items-baseline gap-2.5">
                  <span className="text-[11px] font-medium text-olive shrink-0 tabular-nums">
                    {formatNumber(idx + 1, lang)}
                  </span>
                  <span>{isAr ? z.titleAr : z.titleEn}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-md bg-paper border border-line space-y-3">
            <h3 className="font-editorial text-xl font-bold text-forest">
              {isAr ? 'الرحمة وكرامة الإنسان' : 'Mercy & Human Dignity'}
            </h3>
            <blockquote className="text-sm text-ink leading-relaxed border-s-2 border-olive ps-3">
              {isAr ? COMPASSION_EDITORIAL_MAXIM.ar : COMPASSION_EDITORIAL_MAXIM.en}
            </blockquote>
            <p className="text-[11px] text-olive">
              {isAr ? COMPASSION_EDITORIAL_MAXIM.natureAr : COMPASSION_EDITORIAL_MAXIM.natureEn}
            </p>
            <ul className="space-y-1.5 text-xs text-ink-muted pt-2 border-t border-line">
              {COMPASSION_PRINCIPLES.map((c, idx) => (
                <li key={c.id} className="flex items-baseline gap-2.5">
                  <span className="text-[11px] font-medium text-olive shrink-0 tabular-nums">
                    {formatNumber(idx + 1, lang)}
                  </span>
                  <span>{isAr ? c.titleAr : c.titleEn}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-6 rounded-md bg-paper border border-line space-y-4">
          <div className="space-y-1">
            <h3 className="font-editorial text-xl font-bold text-forest">
              {isAr
                ? 'أخلاق الفارس — المواءمة التحريرية (ثمانية عشر بُعدًا)'
                : 'Ethics of Noble Character — Eighteen Harmonized Dimensions'}
            </h3>
            <p className="text-xs text-ink-subtle leading-relaxed">
              {isAr
                ? 'مواءمة تحريرية شاملة تجمع الأبعاد الخلقية والعملية من الصدق والحلم إلى الإصلاح والإتقان.'
                : 'A comprehensive editorial alignment bringing together virtues from truthfulness and forbearance to peacemaking and excellence.'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {KNIGHT_VIRTUES_FRAME.map((v, idx) => (
              <div key={v.id} className="p-3 rounded border border-line bg-surface/40 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium text-ink">{isAr ? v.titleAr : v.titleEn}</span>
                  <span className="text-[10px] font-medium text-olive shrink-0 tabular-nums">
                    {formatNumber(idx + 1, lang)}
                  </span>
                </div>
                <p className="text-ink-subtle leading-relaxed">
                  {sanitizeProseForReader(isAr ? v.definitionAr : v.definitionEn, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Overlap & Deduplication Matrix */}
      <section className="pt-8 border-t border-line">
        <p className="text-xs font-medium text-olive mb-1 tabular-nums">
          {formatNumber(6, lang)}
        </p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-3">
          {isAr
            ? `قواعد التداخل ومنع التكرار (${formatNumber(OVERLAP_MATRIX.length, lang)} محاور)`
            : `Overlap & Deduplication Rules (${OVERLAP_MATRIX.length})`}
        </h2>
        <p className="text-sm text-ink-muted mb-6 max-w-2xl">
          {isAr
            ? 'عند تشابه المفهوم التأصيلي مع تطبيقه الأسري أو الطبي أو الاجتماعي يُعرَّف الأصل في موضع واحد ويُحال إليه من التطبيقات.'
            : 'When foundational concepts meet family, clinical, or civic applications, the core definition lives in one primary entry with structured cross-references.'}
        </p>

        <div className="divide-y divide-line border border-line rounded-md bg-paper">
          {OVERLAP_MATRIX.map((ov, idx) => (
            <article key={ov.id} className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <span className="text-xs font-medium text-olive tabular-nums">
                  {isAr ? `قاعدة ${formatNumber(idx + 1, lang)}` : `Rule ${idx + 1}`}
                </span>
                <h3 className="font-editorial text-lg font-bold text-forest leading-snug">
                  {isAr ? ov.topicAAr : ov.topicAEn}
                </h3>
                <p className="text-xs text-ink-subtle leading-relaxed">
                  {isAr ? 'مقابل: ' : 'vs. '}
                  <span className="text-ink-muted">{isAr ? ov.topicBAr : ov.topicBEn}</span>
                </p>
              </div>
              <div className="lg:col-span-5 space-y-2 text-sm text-ink-muted leading-relaxed">
                <p>
                  <span className="font-medium text-ink">{isAr ? 'وجه الاشتراك: ' : 'Overlap: '}</span>
                  {sanitizeProseForReader(isAr ? ov.similarityAr : ov.similarityEn, lang)}
                </p>
                <p>
                  <span className="font-medium text-ink">{isAr ? 'الفرق الفاصل: ' : 'Distinction: '}</span>
                  {sanitizeProseForReader(isAr ? ov.differenceAr : ov.differenceEn, lang)}
                </p>
                <p className="text-xs text-ink-subtle">
                  {sanitizeProseForReader(isAr ? ov.linkingRuleAr : ov.linkingRuleEn, lang)}
                </p>
              </div>
              <div className="lg:col-span-3 flex flex-col gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenArticle(ov.primaryArticleId)}
                  className="text-start p-2.5 rounded border border-line bg-surface/50 hover:border-olive transition-colors cursor-pointer"
                >
                  <div className="text-[11px] text-ink-subtle">
                    {isAr ? 'المدخل الأساسي' : 'Primary Entry'}
                  </div>
                  <div className="text-forest font-medium mt-0.5 leading-snug">
                    {formatArticleTitle(ov.primaryArticleId, lang)}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenArticle(ov.appliedArticleId)}
                  className="text-start p-2.5 rounded border border-line bg-surface/50 hover:border-olive transition-colors cursor-pointer"
                >
                  <div className="text-[11px] text-ink-subtle">
                    {isAr ? 'المدخل التطبيقي' : 'Applied Entry'}
                  </div>
                  <div className="text-olive font-medium mt-0.5 leading-snug">
                    {formatArticleTitle(ov.appliedArticleId, lang)}
                  </div>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Compassion Axis & Nine-Dimension Study Frame */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-line">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium text-olive mb-1 tabular-nums">
            {formatNumber(7, lang)}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-forest mb-3">
            {isAr
              ? 'محور الإنسان والرحمة والمسؤولية تجاه الحياة'
              : 'Humanity, Mercy & Stewardship of Life'}
          </h2>
          <p className="text-sm text-ink-muted mb-6 leading-relaxed">
            {isAr
              ? 'شبكة إحالات عابرة للمجلدات تجمع كرامة الإنسان، والرفق بالحيوان، وحماية البيئة، والاستخلاف، وجبر الخواطر، والرحمة في الأسرة والتعايش.'
              : 'Cross-volume links uniting human dignity, animal welfare, environmental care, stewardship, consolation, and mercy in family and civic life.'}
          </p>
          <div className="space-y-4">
            {COMPASSION_AXIS_LINKS.map((item, idx) => (
              <article key={item.id} className="p-5 rounded-md bg-paper border border-line space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-editorial text-lg font-bold text-forest">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                  <span className="text-xs font-medium text-olive shrink-0 tabular-nums">
                    {formatNumber(idx + 1, lang)}
                  </span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {sanitizeProseForReader(isAr ? item.scopeAr : item.scopeEn, lang)}
                </p>
                <div className="pt-2 border-t border-line flex flex-wrap gap-2">
                  {item.articleIds.map((aid) => {
                    const art = ARTICLE_BY_ID[aid];
                    const artTitle = art ? (isAr ? art.titleAr : art.titleEn) : formatArticleTitle(aid, lang);
                    return (
                      <button
                        key={aid}
                        type="button"
                        onClick={() => onOpenArticle(aid)}
                        className="px-3 py-1.5 rounded border border-line bg-surface/60 hover:border-olive text-start transition-colors cursor-pointer"
                      >
                        <div className="text-xs text-ink font-medium leading-snug">{artTitle}</div>
                        {art && (
                          <div className="text-[10px] text-ink-subtle mt-0.5">
                            {formatVolumeLabel(art.volumeId, lang)}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-olive mb-1 tabular-nums">
            {formatNumber(8, lang)}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-forest mb-3">
            {isAr
              ? 'المنهج التساعي لدراسة أخلاق الفارس'
              : 'Nine-Dimension Frame for Knightly Ethics'}
          </h2>
          <p className="text-sm text-ink-muted mb-6 leading-relaxed">
            {isAr
              ? 'الإطار الذي تُدرَس به كل فضيلة في كتاب أخلاق الفارس لضمان انتقالها من التنظير إلى التطبيق العملي.'
              : 'The analytical frame applied to every virtue in Ethics of the Knight to connect definition with daily practice.'}
          </p>
          <ol className="divide-y divide-line border border-line rounded-md bg-paper">
            {KNIGHT_ETHICS_STUDY_FRAME.map((dim) => (
              <li key={dim.num} className="px-4 py-3 flex items-baseline gap-4 text-sm">
                <span className="text-xs font-medium text-olive w-6 shrink-0 tabular-nums">
                  {formatNumber(dim.num, lang)}
                </span>
                <span className="text-ink leading-relaxed">{isAr ? dim.ar : dim.en}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. Stages, Review Tiers & Article Template */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8 border-t border-line">
        <div>
          <p className="text-xs font-medium text-olive mb-1 tabular-nums">
            {formatNumber(9, lang)}
          </p>
          <h2 className="font-editorial text-2xl font-bold text-forest mb-5">
            {isAr ? 'منهج بناء المعرفة (ثماني مراحل)' : 'Knowledge Building Process (8 Stages)'}
          </h2>
          <ol className="divide-y divide-line border-t border-b border-line">
            {KNOWLEDGE_STAGES_8.map((st) => (
              <li key={st.num} className="py-3 flex items-baseline gap-4 text-sm">
                <span className="text-xs font-medium text-olive w-6 shrink-0 tabular-nums">
                  {formatNumber(st.num, lang)}
                </span>
                <span className="text-ink">{isAr ? st.ar : st.en}</span>
              </li>
            ))}
          </ol>

          <p className="text-xs font-medium text-olive mt-10 mb-1 tabular-nums">
            {formatNumber(10, lang)}
          </p>
          <h2 className="font-editorial text-2xl font-bold text-forest mb-5">
            {isAr ? 'نظام المراجعة وضمان الجودة (سبعة مستويات)' : 'Quality Review Levels (7 Tiers)'}
          </h2>
          <ol className="divide-y divide-line border-t border-b border-line">
            {REVIEW_LEVELS_7.map((rv) => (
              <li key={rv.num} className="py-3 flex items-baseline gap-4 text-sm">
                <span className="text-xs font-medium text-olive w-6 shrink-0 tabular-nums">
                  {formatNumber(rv.num, lang)}
                </span>
                <span className="text-ink">{isAr ? rv.ar : rv.en}</span>
              </li>
            ))}
          </ol>
          <p className="text-xs text-ink-subtle leading-relaxed mt-4">
            {strings.misc.aiDisclaimer}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium text-olive mb-1 tabular-nums">
            {formatNumber(11, lang)}
          </p>
          <h2 className="font-editorial text-2xl font-bold text-forest mb-5">
            {strings.misc.templateHeading}
          </h2>
          <ol className="divide-y divide-line border border-line rounded-md bg-paper">
            {ARTICLE_TEMPLATE_15.map((el) => (
              <li key={el.num} className="px-4 py-2.5 flex items-baseline gap-4 text-sm">
                <span className="text-xs font-medium text-olive w-6 shrink-0 tabular-nums">
                  {formatNumber(el.num, lang)}
                </span>
                <span className="text-ink">{isAr ? el.ar : el.en}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. 20 Binding Principles */}
      <section className="pt-8 border-t border-line">
        <p className="text-xs font-medium text-olive mb-1 tabular-nums">
          {formatNumber(12, lang)}
        </p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-6">
          {isAr
            ? 'القواعد الحاسمة العشرون للتحرير والنشر'
            : 'The Twenty Binding Editorial Principles'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
          {BINDING_RULES_20.map((r) => (
            <div key={r.num} className="py-2.5 border-b border-line flex items-baseline gap-3 text-sm">
              <span className="text-xs font-medium text-olive w-6 shrink-0 tabular-nums">
                {formatNumber(r.num, lang)}
              </span>
              <span className="text-ink-muted leading-relaxed">
                {sanitizeProseForReader(isAr ? r.ar : r.en, lang)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
