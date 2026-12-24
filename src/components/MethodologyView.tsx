import React from 'react';
import { LanguageCode } from '../types/encyclopedia';
import { UIStrings } from '../data/i18n';
import {
  ARTICLE_TEMPLATE_15,
  BINDING_RULES_20,
  BOUNDARY_COMPARISONS,
  IMPLEMENTATION_PHASES,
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
  HEAVY_ENTRIES_AUDIT_14,
  M01_B01_AUTHORING_PLAN,
  M01_SOURCE_MAP_ENTRIES,
  OVERLAP_GOVERNANCE_AUDIT,
} from '../data/phase3Audits';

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

  return (
    <div className="zahed-enter max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-16">
      <header className="pb-8 border-b border-line">
        <p className="text-xs font-medium text-olive mb-3">
          {isAr
            ? 'نظام التأليف والجودة والحدود الفاصلة وخطة التنفيذ'
            : 'Editorial System, Quality Assurance & Roadmap'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-bold text-forest leading-tight mb-4">
          {strings.nav.methodology}
        </h1>
        <p className="text-base text-ink-muted leading-relaxed max-w-2xl">
          {isAr
            ? 'الضوابط التي تضمن اتساق المجلدات العشرة، ومنع التكرار، والتمييز بين التزكية والعلاج النفسي والطب، وشفافية حالة الإنجاز.'
            : 'Standards guaranteeing consistency across all ten volumes, preventing duplication, separating spiritual care from clinical medicine, and tracking completion honestly.'}
        </p>
      </header>

      {/* Boundary Matrix */}
      <section>
        <p className="font-id text-xs text-olive mb-1">01</p>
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
                  {isAr ? b.distinctionAr : b.distinctionEn}
                </p>
              </div>
              <div className="pt-3 border-t border-line flex flex-wrap items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenArticle(b.primaryArticleId)}
                  className="font-id text-forest font-medium hover:underline underline-offset-4 cursor-pointer"
                >
                  {b.primaryArticleId}
                </button>
                {b.crossRefIds.map((cid) => (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => onOpenArticle(cid)}
                    className="font-id text-ink-subtle hover:text-olive cursor-pointer"
                  >
                    {cid}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Live Per-Volume Status Breakdown */}
      <section className="pt-8 border-t border-line">
        <p className="font-id text-xs text-olive mb-1">02</p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-3">
          {isAr
            ? 'إحصائيات الإنجاز الحية حسب المجلد'
            : 'Live Structural & Editorial Status by Volume'}
        </h2>
        <p className="text-sm text-ink-muted mb-6 max-w-3xl leading-relaxed">
          {isAr
            ? `تُحسب جميع الأرقام آليًا من شجرة البيانات الفعلية دون أي أرقام ثابتة، مع الفصل الصريح بين الصفحات الهيكلية (${ENCYCLOPEDIA_STATS.blueprintOnly}) والمسودات (${ENCYCLOPEDIA_STATS.drafted}) وقيد المراجعة (${ENCYCLOPEDIA_STATS.inReview}) والمعتمد (${ENCYCLOPEDIA_STATS.approved}) والمنشور (${ENCYCLOPEDIA_STATS.published}).`
            : `All counts are computed directly from live taxonomy data, explicitly separating structural blueprints (${ENCYCLOPEDIA_STATS.blueprintOnly}), drafts (${ENCYCLOPEDIA_STATS.drafted}), in-review (${ENCYCLOPEDIA_STATS.inReview}), approved (${ENCYCLOPEDIA_STATS.approved}), and published entries (${ENCYCLOPEDIA_STATS.published}).`}
        </p>

        <div className="overflow-x-auto border border-line rounded-md bg-paper">
          <table className="w-full text-xs sm:text-sm border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-line bg-surface/70 text-ink-subtle font-medium text-start">
                <th className="py-3 px-3 text-start">{isAr ? 'المجلد' : 'Volume'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'أبواب' : 'Parts'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'كتب' : 'Books'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'فصول' : 'Ch.'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'صفحات' : 'Entries'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'هيكل فقط' : 'Blueprint'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'مسودة' : 'Draft'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'مراجعة' : 'Review'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'معتمد' : 'Appr.'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'منشور' : 'Pub.'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'يحتاج توسعة' : 'Split'}</th>
                <th className="py-3 px-2 text-center">{isAr ? 'روابط' : 'Links'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line tabular-nums">
              {ENCYCLOPEDIA_STATS.perVolume.map((row) => {
                const vol = VOLUME_BY_ID[row.id];
                const shortTitle = vol
                  ? (isAr ? vol.titleAr : vol.titleEn).replace(/^(المجلد [^:]+|Volume [^:]+):\s*/, '')
                  : row.id;
                return (
                  <tr key={row.id} className="hover:bg-surface/40 transition-colors">
                    <td className="py-2.5 px-3 text-start">
                      <div className="flex items-baseline gap-2">
                        <span className="font-id text-xs text-olive shrink-0">{row.id}</span>
                        <span className="text-ink truncate max-w-[200px]">{shortTitle}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-center text-ink-muted">{row.parts}</td>
                    <td className="py-2.5 px-2 text-center text-ink-muted">{row.books}</td>
                    <td className="py-2.5 px-2 text-center text-ink-muted">{row.chapters}</td>
                    <td className="py-2.5 px-2 text-center font-medium text-forest">{row.articles}</td>
                    <td className="py-2.5 px-2 text-center text-ink-subtle">{row.blueprintOnly}</td>
                    <td className="py-2.5 px-2 text-center text-olive font-medium">{row.drafted}</td>
                    <td className="py-2.5 px-2 text-center text-ink-subtle">{row.inReview}</td>
                    <td className="py-2.5 px-2 text-center text-ink-subtle">{row.approved}</td>
                    <td className="py-2.5 px-2 text-center text-ink-subtle">{row.published}</td>
                    <td className="py-2.5 px-2 text-center text-ink-muted">{row.needsExpansion}</td>
                    <td className="py-2.5 px-2 text-center text-ink-muted">{row.crossLinks}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-line bg-surface/80 font-semibold text-forest tabular-nums">
                <td className="py-3 px-3 text-start">
                  {isAr ? `الإجمالي (${ENCYCLOPEDIA_STATS.volumes} مجلدات)` : `Total (${ENCYCLOPEDIA_STATS.volumes} volumes)`}
                </td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.parts}</td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.books}</td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.chapters}</td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.articles}</td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.blueprintOnly}</td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.drafted}</td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.inReview}</td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.approved}</td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.published}</td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.needsExpansion}</td>
                <td className="py-3 px-2 text-center">{ENCYCLOPEDIA_STATS.crossLinks}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div className="text-xs text-ink-subtle mt-3 leading-relaxed tabular-nums space-y-1">
          <p>
            {isAr
              ? `المراجع الكلية: ${ENCYCLOPEDIA_STATS.references} (خارجية: ${ENCYCLOPEDIA_STATS.externalReferences} · داخلية تحريرية: ${ENCYCLOPEDIA_STATS.internalReferences} · موثق: ${ENCYCLOPEDIA_STATS.verifiedReferences} · تحقق جزئي: ${ENCYCLOPEDIA_STATS.partiallyVerifiedReferences} · يحتاج تحققًا: ${ENCYCLOPEDIA_STATS.needsVerificationReferences} · غير صالح: ${ENCYCLOPEDIA_STATS.invalidReferences} · تصنيف مصحَّح: ${ENCYCLOPEDIA_STATS.misclassifiedFixedReferences})`
              : `Total references: ${ENCYCLOPEDIA_STATS.references} (external: ${ENCYCLOPEDIA_STATS.externalReferences} · internal: ${ENCYCLOPEDIA_STATS.internalReferences} · verified: ${ENCYCLOPEDIA_STATS.verifiedReferences} · partial: ${ENCYCLOPEDIA_STATS.partiallyVerifiedReferences} · needs verification: ${ENCYCLOPEDIA_STATS.needsVerificationReferences} · invalid: ${ENCYCLOPEDIA_STATS.invalidReferences} · corrected class: ${ENCYCLOPEDIA_STATS.misclassifiedFixedReferences})`}
          </p>
          <p>
            {isAr
              ? `المرحلة السابعة — التأليف ومكتبة العلماء والقارئ الداخلي: المجلد الأول ${ENCYCLOPEDIA_STATS.m01AuthoredCount}/${ENCYCLOPEDIA_STATS.m01TotalCount} · مراتب النفس (M02.B01) ${ENCYCLOPEDIA_STATS.m02B01AuthoredCount}/${ENCYCLOPEDIA_STATS.m02B01TotalCount} · الكلمات المؤلفة: ${ENCYCLOPEDIA_STATS.totalWordsAr.toLocaleString('en-US')} عربي / ${ENCYCLOPEDIA_STATS.totalWordsEn.toLocaleString('en-US')} إنجليزي · مكتبة العلماء: ${ENCYCLOPEDIA_STATS.scholarsCount} مدخلًا و${ENCYCLOPEDIA_STATS.scholarWorksCount} عملًا (${ENCYCLOPEDIA_STATS.editorialStudyBooksCount + ENCYCLOPEDIA_STATS.internalFullTextBooksCount}/${ENCYCLOPEDIA_STATS.scholarWorksCount} مقروءة داخليًا؛ تلخيص تحليلي أصلي: ${ENCYCLOPEDIA_STATS.originalSummaryBooksCount} · دراسة تحليلية: ${ENCYCLOPEDIA_STATS.zahedStudyBooksCount} · بيانات مرجعية فقط: ${ENCYCLOPEDIA_STATS.metadataOnlyBooksCount} · نص قانوني كامل: ${ENCYCLOPEDIA_STATS.legalFullTextBooksCount}).`
              : `Phase 7 — Authorship, Scholar Library & Reader: M01 ${ENCYCLOPEDIA_STATS.m01AuthoredCount}/${ENCYCLOPEDIA_STATS.m01TotalCount} · M02.B01 ${ENCYCLOPEDIA_STATS.m02B01AuthoredCount}/${ENCYCLOPEDIA_STATS.m02B01TotalCount} · Words: ${ENCYCLOPEDIA_STATS.totalWordsAr.toLocaleString('en-US')} AR / ${ENCYCLOPEDIA_STATS.totalWordsEn.toLocaleString('en-US')} EN · Library: ${ENCYCLOPEDIA_STATS.scholarsCount} profiles, ${ENCYCLOPEDIA_STATS.scholarWorksCount} works (${ENCYCLOPEDIA_STATS.editorialStudyBooksCount + ENCYCLOPEDIA_STATS.internalFullTextBooksCount}/${ENCYCLOPEDIA_STATS.scholarWorksCount} readable in-app; original_summary: ${ENCYCLOPEDIA_STATS.originalSummaryBooksCount} · zahed_study: ${ENCYCLOPEDIA_STATS.zahedStudyBooksCount} · metadata_only: ${ENCYCLOPEDIA_STATS.metadataOnlyBooksCount} · legal_full_text: ${ENCYCLOPEDIA_STATS.legalFullTextBooksCount}).`}
          </p>
          <p className="text-forest font-medium">
            {isAr
              ? `ملاحظة شفافية: حالة «منشور» (${ENCYCLOPEDIA_STATS.published}) تعني نشرًا تحريريًا داخليًا بعد دورة الـ 16 خطوة والمراجعة الداخلية الثانية فقط؛ المراجعة البشرية المتخصصة (شرعية/نفسية/طبية/تاريخية/لغوية) لم تبدأ بعد.`
              : `Transparency note: "published" (${ENCYCLOPEDIA_STATS.published}) means internal editorial publication after the 16-step cycle + 2nd internal review only. Human specialist review has not started yet.`}
          </p>
          <p>
            {isAr
              ? `جاهزية مصادر M01 (${M01_SOURCE_MAP_ENTRIES.length} صفحة): جاهز مصدريًا ${ENCYCLOPEDIA_STATS.m01Readiness.source_ready} · جزئي ${ENCYCLOPEDIA_STATS.m01Readiness.source_partial} · محجوب ${ENCYCLOPEDIA_STATS.m01Readiness.source_blocked} · يحتاج بحثًا ${ENCYCLOPEDIA_STATS.m01Readiness.research_required} · روابط البوصلة الأخلاقية: ${ENCYCLOPEDIA_STATS.ethicalCompassLinks} · قيود التداخل: ${ENCYCLOPEDIA_STATS.overlaps}`
              : `M01 Source Readiness (${M01_SOURCE_MAP_ENTRIES.length}): source_ready ${ENCYCLOPEDIA_STATS.m01Readiness.source_ready} · source_partial ${ENCYCLOPEDIA_STATS.m01Readiness.source_partial} · source_blocked ${ENCYCLOPEDIA_STATS.m01Readiness.source_blocked} · research_required ${ENCYCLOPEDIA_STATS.m01Readiness.research_required} · Ethical compass links: ${ENCYCLOPEDIA_STATS.ethicalCompassLinks} · Overlap rules: ${ENCYCLOPEDIA_STATS.overlaps}`}
          </p>
        </div>
      </section>

      {/* Ethical & Human Compass (Phase 3 Governing Reference) */}
      <section className="pt-8 border-t border-line space-y-8">
        <div>
          <p className="font-id text-xs text-olive mb-1">02B</p>
          <h2 className="font-editorial text-3xl font-bold text-forest mb-3">
            {isAr
              ? 'البوصلة الإنسانية والأخلاقية الحاكمة (المرحلة الثالثة)'
              : 'Governing Ethical & Human Compass (Phase 3)'}
          </h2>
          <p className="text-sm text-ink-muted max-w-3xl leading-relaxed">
            {isAr
              ? `مرتبطة هيكليًا بـ ${ETHICAL_COMPASS_BINDINGS.length} صفحة محورية عبر ${ENCYCLOPEDIA_STATS.ethicalCompassLinks} رابطًا مفهرسًا. جميع القواعد والصياغات التالية تمثل رؤية تحريرية خاصة بموسوعة الزاهد (تصنيف I) وليست نصوصًا شرعية منسوبة للقرآن أو السنة.`
              : `Structurally bound to ${ETHICAL_COMPASS_BINDINGS.length} key entries via ${ENCYCLOPEDIA_STATS.ethicalCompassLinks} indexed links. These statements represent Zahed editorial framing (Class I), not scriptural quotations.`}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-md bg-paper border border-line space-y-3">
            <h3 className="font-editorial text-xl font-bold text-forest">
              {isAr ? 'فلسفة الزهد الإيجابي (11 مجالًا)' : 'Positive Zuhd Philosophy (11 Domains)'}
            </h3>
            <blockquote className="text-sm text-ink leading-relaxed border-s-2 border-olive ps-3">
              {isAr ? ZUHD_EDITORIAL_MAXIM.ar : ZUHD_EDITORIAL_MAXIM.en}
            </blockquote>
            <p className="text-[11px] text-olive">
              {isAr ? ZUHD_EDITORIAL_MAXIM.natureAr : ZUHD_EDITORIAL_MAXIM.natureEn}
            </p>
            <ul className="space-y-1.5 text-xs text-ink-muted pt-2 border-t border-line">
              {ZUHD_PRINCIPLES.map((z) => (
                <li key={z.id} className="flex items-baseline gap-2">
                  <span className="font-id text-[10px] text-olive shrink-0">{z.id}</span>
                  <span>{isAr ? z.titleAr : z.titleEn}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-md bg-paper border border-line space-y-3">
            <h3 className="font-editorial text-xl font-bold text-forest">
              {isAr ? 'الرحمة وكرامة الإنسان (8 مبادئ)' : 'Mercy & Human Dignity (8 Principles)'}
            </h3>
            <blockquote className="text-sm text-ink leading-relaxed border-s-2 border-olive ps-3">
              {isAr ? COMPASSION_EDITORIAL_MAXIM.ar : COMPASSION_EDITORIAL_MAXIM.en}
            </blockquote>
            <p className="text-[11px] text-olive">
              {isAr ? COMPASSION_EDITORIAL_MAXIM.natureAr : COMPASSION_EDITORIAL_MAXIM.natureEn}
            </p>
            <ul className="space-y-1.5 text-xs text-ink-muted pt-2 border-t border-line">
              {COMPASSION_PRINCIPLES.map((c) => (
                <li key={c.id} className="flex items-baseline gap-2">
                  <span className="font-id text-[10px] text-olive shrink-0">{c.id}</span>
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
                ? 'أخلاق الفارس — المواءمة التحريرية (18 بُعدًا)'
                : 'Ethics of the Noble Character — 18 Harmonized Dimensions'}
            </h3>
            <p className="text-xs text-ink-subtle leading-relaxed">
              {isAr
                ? 'مقارنة ومواءمة غير تدميرية مع قائمة foundation.ts (مع إضافة أبعاد صريحة جديدة مثل الإصلاح FVR-15 والإتقان FVR-18).'
                : 'Non-destructive alignment with foundation.ts (highlighting explicit Phase 3 additions such as Peacemaking FVR-15 and Excellence FVR-18).'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {KNIGHT_VIRTUES_FRAME.map((v) => (
              <div key={v.id} className="p-3 rounded border border-line bg-surface/40 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium text-ink">{isAr ? v.titleAr : v.titleEn}</span>
                  <span className="font-id text-[10px] text-olive shrink-0">{v.id}</span>
                </div>
                <p className="text-ink-subtle leading-relaxed">{isAr ? v.definitionAr : v.definitionEn}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-md bg-surface/60 border border-line grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-ink-muted">
          <div>
            <div className="font-medium text-forest mb-1">
              {isAr ? `تدقيق الصفحات الثقيلة (${HEAVY_ENTRIES_AUDIT_14.length})` : `Heavy Entries Audit (${HEAVY_ENTRIES_AUDIT_14.length})`}
            </div>
            <p className="leading-relaxed">
              {isAr
                ? 'تم توثيق خطط تفكيك علمية مقترحة لجميع الصفحات الأربع عشرة مع حفظ المعرفات الأصلية دون حذف أو إضافة صفحات فارغة.'
                : 'All 14 heavy entries carry documented splitting proposals while keeping original parent IDs intact.'}
            </p>
          </div>
          <div>
            <div className="font-medium text-forest mb-1">
              {isAr ? `خريطة مصادر M01 (${M01_SOURCE_MAP_ENTRIES.length} صفحة)` : `M01 Source Map (${M01_SOURCE_MAP_ENTRIES.length} Entries)`}
            </div>
            <p className="leading-relaxed">
              {isAr
                ? `خريطة كاملة لكل صفحات المجلد الأول + تجهيز خطة التأليف للكتاب الأول M01.B01 (${M01_B01_AUTHORING_PLAN.length} صفحات).`
                : `Complete source matrix for Volume I plus authoring readiness plan for M01.B01 (${M01_B01_AUTHORING_PLAN.length} entries).`}
            </p>
          </div>
          <div>
            <div className="font-medium text-forest mb-1">
              {isAr ? 'تدقيق التداخل والروابط' : 'Overlap & Link Audit'}
            </div>
            <p className="leading-relaxed tabular-nums">
              {isAr
                ? `${OVERLAP_GOVERNANCE_AUDIT.overlapRulesChecked} قواعد · ${OVERLAP_GOVERNANCE_AUDIT.mutualPairsDetected} زوجًا متبادلًا مقصودًا · ${OVERLAP_GOVERNANCE_AUDIT.brokenLinksFound} مكسور.`
                : `${OVERLAP_GOVERNANCE_AUDIT.overlapRulesChecked} rules · ${OVERLAP_GOVERNANCE_AUDIT.mutualPairsDetected} intentional mutual pairs · ${OVERLAP_GOVERNANCE_AUDIT.brokenLinksFound} broken.`}
            </p>
          </div>
        </div>
      </section>

      {/* Overlap & Deduplication Matrix */}
      <section className="pt-8 border-t border-line">
        <p className="font-id text-xs text-olive mb-1">03</p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-3">
          {isAr
            ? `مصفوفة التداخل ومنع التكرار (${OVERLAP_MATRIX.length} محاور)`
            : `Overlap & Deduplication Matrix (${OVERLAP_MATRIX.length} Rules)`}
        </h2>
        <p className="text-sm text-ink-muted mb-6 max-w-2xl">
          {isAr
            ? 'قواعد حوكمة الربط بين المجلدات عند تشابه المفهوم التأصيلي مع تطبيقه الأسري أو الطبي أو الاجتماعي أو البيئي، بحيث يُعرَّف الأصل في موضع واحد ويُحال إليه من التطبيقات.'
            : 'Governance rules connecting foundational concepts with their applied family, clinical, civic, or ecological counterparts without repeating definitions.'}
        </p>

        <div className="divide-y divide-line border border-line rounded-md bg-paper">
          {OVERLAP_MATRIX.map((ov) => (
            <article key={ov.id} className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                <span className="font-id text-xs text-olive">{ov.id}</span>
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
                  {isAr ? ov.similarityAr : ov.similarityEn}
                </p>
                <p>
                  <span className="font-medium text-ink">{isAr ? 'الفرق الفاصل: ' : 'Distinction: '}</span>
                  {isAr ? ov.differenceAr : ov.differenceEn}
                </p>
                <p className="text-xs text-ink-subtle">
                  {isAr ? ov.linkingRuleAr : ov.linkingRuleEn}
                </p>
              </div>
              <div className="lg:col-span-3 flex flex-col gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenArticle(ov.primaryArticleId)}
                  className="text-start p-2 rounded border border-line bg-surface/50 hover:border-olive transition-colors cursor-pointer"
                >
                  <div className="text-[11px] text-ink-subtle">
                    {isAr ? 'المرجع الأساسي' : 'Primary Entry'}
                  </div>
                  <div className="font-id text-forest font-medium mt-0.5">{ov.primaryArticleId}</div>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenArticle(ov.appliedArticleId)}
                  className="text-start p-2 rounded border border-line bg-surface/50 hover:border-olive transition-colors cursor-pointer"
                >
                  <div className="text-[11px] text-ink-subtle">
                    {isAr ? 'المدخل التطبيقي' : 'Applied Entry'}
                  </div>
                  <div className="font-id text-olive font-medium mt-0.5">{ov.appliedArticleId}</div>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Axis (ط) Compassion & Stewardship + Axis (ي) Knight Ethics Study Frame */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-line">
        <div className="lg:col-span-7">
          <p className="font-id text-xs text-olive mb-1">04</p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-forest mb-3">
            {isAr
              ? 'محور (ط): الإنسان والرحمة والمسؤولية تجاه الحياة'
              : 'Axis (ط): Humanity, Mercy & Stewardship of Life'}
          </h2>
          <p className="text-sm text-ink-muted mb-6 leading-relaxed">
            {isAr
              ? 'شبكة إحالات عابرة للمجلدات تجمع كرامة الإنسان، والرفق بالحيوان، وحماية البيئة، والاستخلاف، وجبر الخواطر، والرحمة في الأسرة والتعايش.'
              : 'Cross-volume links uniting human dignity, animal welfare, environmental care, stewardship, consolation, and mercy in family and civic life.'}
          </p>
          <div className="space-y-4">
            {COMPASSION_AXIS_LINKS.map((item) => (
              <article key={item.id} className="p-5 rounded-md bg-paper border border-line space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-editorial text-lg font-bold text-forest">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                  <span className="font-id text-xs text-olive shrink-0">{item.id}</span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {isAr ? item.scopeAr : item.scopeEn}
                </p>
                <div className="pt-2 border-t border-line flex flex-wrap gap-2">
                  {item.articleIds.map((aid) => {
                    const art = ARTICLE_BY_ID[aid];
                    return (
                      <button
                        key={aid}
                        type="button"
                        onClick={() => onOpenArticle(aid)}
                        className="px-2.5 py-1.5 rounded border border-line bg-surface/60 hover:border-olive text-start transition-colors cursor-pointer"
                      >
                        <div className="text-xs text-ink font-medium leading-snug">
                          {art ? (isAr ? art.titleAr : art.titleEn) : aid}
                        </div>
                        <div className="font-id text-[10px] text-ink-subtle mt-0.5">{aid}</div>
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="font-id text-xs text-olive mb-1">05</p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-forest mb-3">
            {isAr
              ? 'محور (ي): المنهج التساعي لدراسة أخلاق الفارس'
              : 'Axis (ي): Nine-Dimension Frame for Knightly Ethics'}
          </h2>
          <p className="text-sm text-ink-muted mb-6 leading-relaxed">
            {isAr
              ? 'الإطار الإلزامي الذي تُدرَس به كل فضيلة في كتاب أخلاق الفارس (M08.B02) لضمان انتقالها من التنظير إلى التطبيق العملي.'
              : 'Required analytical grid applied to every virtue in Ethics of the Knight (M08.B02) to move from definition to daily practice.'}
          </p>
          <ol className="divide-y divide-line border border-line rounded-md bg-paper">
            {KNIGHT_ETHICS_STUDY_FRAME.map((dim) => (
              <li key={dim.num} className="px-4 py-3 flex items-baseline gap-4 text-sm">
                <span className="font-id text-xs text-olive w-6 shrink-0">
                  {String(dim.num).padStart(2, '0')}
                </span>
                <span className="text-ink leading-relaxed">{isAr ? dim.ar : dim.en}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8 Stages & 15-Element Template */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8 border-t border-line">
        <div>
          <p className="font-id text-xs text-olive mb-1">06</p>
          <h2 className="font-editorial text-2xl font-bold text-forest mb-5">
            {isAr ? 'منهج بناء المعرفة (8 مراحل)' : 'Knowledge Building Process (8 Stages)'}
          </h2>
          <ol className="divide-y divide-line border-t border-b border-line">
            {KNOWLEDGE_STAGES_8.map((st) => (
              <li key={st.num} className="py-3 flex items-baseline gap-4 text-sm">
                <span className="font-id text-xs text-olive w-6 shrink-0">
                  {String(st.num).padStart(2, '0')}
                </span>
                <span className="text-ink">{isAr ? st.ar : st.en}</span>
              </li>
            ))}
          </ol>

          <p className="font-id text-xs text-olive mt-10 mb-1">07</p>
          <h2 className="font-editorial text-2xl font-bold text-forest mb-5">
            {isAr ? 'نظام المراجعة وضمان الجودة (7 مستويات)' : 'Quality Review Levels (7 Tiers)'}
          </h2>
          <ol className="divide-y divide-line border-t border-b border-line">
            {REVIEW_LEVELS_7.map((rv) => (
              <li key={rv.num} className="py-3 flex items-baseline gap-4 text-sm">
                <span className="font-id text-xs text-olive w-6 shrink-0">
                  {String(rv.num).padStart(2, '0')}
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
          <p className="font-id text-xs text-olive mb-1">08</p>
          <h2 className="font-editorial text-2xl font-bold text-forest mb-5">
            {strings.misc.templateHeading}
          </h2>
          <ol className="divide-y divide-line border border-line rounded-md bg-paper">
            {ARTICLE_TEMPLATE_15.map((el) => (
              <li key={el.num} className="px-4 py-2.5 flex items-baseline gap-4 text-sm">
                <span className="font-id text-xs text-olive w-6 shrink-0">
                  {String(el.num).padStart(2, '0')}
                </span>
                <span className="text-ink">{isAr ? el.ar : el.en}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Continuity Report & Phases */}
      <section className="pt-8 border-t border-line">
        <p className="font-id text-xs text-olive mb-1">09</p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-6">
          {strings.misc.continuityHeading}
        </h2>

        <div className="divide-y divide-line border-y border-line">
          {IMPLEMENTATION_PHASES.map((ph) => (
            <div key={ph.phase} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline">
              <div className="md:col-span-4">
                <h3 className="font-editorial text-lg font-bold text-ink">
                  {isAr ? ph.titleAr : ph.titleEn}
                </h3>
                <p
                  className={`text-xs mt-1 ${
                    ph.status === 'completed'
                      ? 'text-forest font-medium'
                      : ph.status === 'in_progress'
                        ? 'text-olive font-medium'
                        : 'text-ink-subtle'
                  }`}
                >
                  {isAr ? ph.statusAr : ph.statusEn}
                </p>
              </div>
              <p className="md:col-span-8 text-sm text-ink-muted leading-relaxed">
                {isAr ? ph.summaryAr : ph.summaryEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 20 Binding Rules */}
      <section className="pt-8 border-t border-line">
        <p className="font-id text-xs text-olive mb-1">10</p>
        <h2 className="font-editorial text-3xl font-bold text-forest mb-6">
          {isAr
            ? 'القواعد الحاسمة العشرون للتحرير والنشر'
            : 'The Twenty Binding Editorial Principles'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
          {BINDING_RULES_20.map((r) => (
            <div key={r.num} className="py-2.5 border-b border-line flex items-baseline gap-3 text-sm">
              <span className="font-id text-xs text-olive w-6 shrink-0">
                {String(r.num).padStart(2, '0')}
              </span>
              <span className="text-ink-muted leading-relaxed">{isAr ? r.ar : r.en}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
