import {
  ArticleBlueprint,
  BookNode,
  ChapterNode,
  EncyclopediaStats,
  EntryRole,
  PartNode,
  SectionNode,
  VolumeNode,
  VolumeStatsSummary,
} from '../types/encyclopedia';
import { VOLUMES_PART_1 } from './volumesPart1';
import { VOLUMES_PART_2 } from './volumesPart2';
import {
  ADDITIONAL_CHAPTER_ARTICLES,
  ARTICLE_REF_MAP,
  CHAPTER_SECTION_LABELS,
  COMPASSION_AXIS_LINKS,
  CROSS_LINK_ADDITIONS,
  EXTRA_BOOKS,
  KNIGHT_ETHICS_STUDY_FRAME,
  NEEDS_EXPANSION_IDS,
  OVERLAP_MATRIX,
  VOLUME_PARTS_MAP,
} from './taxonomyExpansion';
import { PHASE7_EXPANSION_ARTICLES } from './phase7Expansion';
import { REFERENCES_DB } from './references';
import {
  COMPASSION_PRINCIPLES,
  ETHICAL_BINDING_BY_ARTICLE,
  HUMAN_DIGNITY_RULES,
  KNIGHT_VIRTUES_FRAME,
  ZUHD_PRINCIPLES,
} from './ethicalCompass';
import { ZAHED_QUALITY_STANDARD_V37 } from './qualityStandardV37';
import { ZAHED_QUALITY_STANDARD_V39, MULTILINGUAL_READINESS_V39, EDITORIAL_LIFECYCLE_POLICY_V39 } from './qualityStandardV39';
import {
  A01_DRAFT_EVALUATION,
  HEAVY_ENTRIES_AUDIT_14,
  M01_B01_AUTHORING_PLAN,
  M01_B01_REVIEW_LOG,
  M01_SOURCE_MAP_ENTRIES,
  OVERLAP_GOVERNANCE_AUDIT,
} from './phase3Audits';
import { SAMPLE_ARTICLES } from './articles';
import { SCHOLARS_DB, SCHOLAR_WORKS_DB } from './scholars';
import { INTERNAL_BOOKS_DB } from './internalBooks';
import { GUIDED_READING_PATH, HERITAGE_SELECTED_TEXTS } from './scholarLibraryTracks';
import {
  INTERNAL_16_STEP_CYCLE_LABELS_AR,
  INTERNAL_PUBLICATION_AUDIT_LOG,
} from './internalPublicationLog';
import { M04_AUTHORING_PLAN, M05_AUTHORING_PLAN, M06_AUTHORING_PLAN } from './phase9EditorialAudit';
import {
  buildArticleGovernanceRegistry,
  computeGovernanceStats,
} from './editorialGovernance';

function inferRole(volumeId: string, article: ArticleBlueprint): EntryRole {
  if (article.role) return article.role;
  if (volumeId === 'M10') {
    return article.bookId === 'M10.B05' ? 'index' : 'reference';
  }
  if (volumeId === 'M01' || article.bookId === 'M02.B01' || article.bookId === 'M05.B01' || article.bookId === 'M06.B01') {
    return 'foundational';
  }
  return 'applied';
}

function getChapterLabels(book: BookNode, chapterCode: string): { ar: string; en: string } {
  const key = `${book.id}.${chapterCode}`;
  if (CHAPTER_SECTION_LABELS[key]) {
    return CHAPTER_SECTION_LABELS[key];
  }
  return {
    ar: `المحور الأساسي: ${book.titleAr}`,
    en: `Core Chapter: ${book.titleEn}`,
  };
}

function getSectionLabels(sectionCode: string, chapterLabel: { ar: string; en: string }): { ar: string; en: string } {
  if (sectionCode === 'S01') {
    return {
      ar: `مباحث ${chapterLabel.ar.replace(/^المحور الأساسي:\s*/, '')}`,
      en: `${chapterLabel.en.replace(/^Core Chapter:\s*/, '')} Entries`,
    };
  }
  return {
    ar: `مبحث فرعي (${sectionCode})`,
    en: `Subsection (${sectionCode})`,
  };
}

function buildEnrichedVolumes(): VolumeNode[] {
  const baseVolumes = [...VOLUMES_PART_1, ...VOLUMES_PART_2];

  return baseVolumes.map((vol) => {
    const partDefs = VOLUME_PARTS_MAP[vol.id] || [];
    const partLookupByBook: Record<string, { code: string; titleAr: string; titleEn: string }> = {};
    partDefs.forEach((p) => {
      p.bookIds.forEach((bid) => {
        partLookupByBook[bid] = { code: p.partCode, titleAr: p.titleAr, titleEn: p.titleEn };
      });
    });

    const extraBooksForVol = EXTRA_BOOKS.filter((b) => b.volumeId === vol.id);
    const mergedBooksRaw = [...vol.books, ...extraBooksForVol];

    const enrichedBooks: BookNode[] = mergedBooksRaw.map((book) => {
      const partMeta = partLookupByBook[book.id];
      const extraArticles = ADDITIONAL_CHAPTER_ARTICLES.filter((a) => a.bookId === book.id);
      const phase7Articles = PHASE7_EXPANSION_ARTICLES.filter((a) => a.bookId === book.id);
      const rawArticles = [...book.articles, ...extraArticles, ...phase7Articles];

      const enrichedArticles: ArticleBlueprint[] = rawArticles.map((art) => {
        const chLabels = getChapterLabels(book, art.chapterCode);
        const secLabels = getSectionLabels(art.sectionCode, chLabels);
        const mergedRelated = Array.from(
          new Set([...(art.relatedIds || []), ...(CROSS_LINK_ADDITIONS[art.id] || [])])
        );
        const sampleEntry = SAMPLE_ARTICLES[art.id];
        const mergedRefs = Array.from(
          new Set([
            ...(art.referenceIds || []),
            ...(ARTICLE_REF_MAP[art.id] || []),
            ...(sampleEntry?.refIds || []),
          ])
        );
        const wasBaseDraft = art.status === 'draft' || Boolean(art.hasFullSample);
        const hasSample = Boolean(sampleEntry) || Boolean(art.hasFullSample);
        const isInternallyPublished = sampleEntry?.publicationStatus === 'published';
        const isDraft = wasBaseDraft || Boolean(sampleEntry);
        const effectiveStatus = isInternallyPublished
          ? 'published'
          : isDraft && (art.status === 'planned' || art.status === 'blueprint')
            ? 'draft'
            : art.status;
        const ethical = ETHICAL_BINDING_BY_ARTICLE[art.id];
        const baseHistory = art.statusHistory || [
          {
            status: wasBaseDraft ? 'draft' : 'planned',
            date: art.createdAt || '2026-12-23',
            noteAr: wasBaseDraft
              ? 'مسودة نموذجية تأسيسية — بانتظار المراجعة البشرية المتخصصة.'
              : 'إدراج هيكلي ضمن الخريطة الموسوعية (ليس مقالًا مكتملًا).',
            noteEn: wasBaseDraft
              ? 'Initial sample draft — awaiting human specialist review.'
              : 'Structural blueprint entry (not a completed article).',
          },
        ];
        let statusHistory =
          !wasBaseDraft && sampleEntry
            ? [
                ...baseHistory,
                {
                  status: 'draft' as const,
                  date: sampleEntry.lastRevisedAt || '2026-12-23',
                  noteAr: 'تأليف مسودة موسوعية موثّقة الاستشهادات — لم تبدأ المراجعة البشرية المتخصصة بعد.',
                  noteEn: 'Authored draft with synced citations — human specialist review not started yet.',
                },
              ]
            : art.id === 'M01.B01.C01.S01.A01' && sampleEntry?.lastRevisedAt
              ? [
                  ...baseHistory,
                  {
                    status: 'draft' as const,
                    date: sampleEntry.lastRevisedAt,
                    noteAr: 'المرحلة الخامسة: إصلاح فجوات الاستشهاد وإضافة قسم السنة الصحيحة وضبط REF-T-007/008 — المراجعة البشرية لم تبدأ بعد.',
                    noteEn: 'Phase 5: citation fixes, Prophetic Sunnah section, and REF-T-007/008 split applied — human review not started yet.',
                  },
                ]
              : baseHistory;

        if (isInternallyPublished && sampleEntry) {
          const pubDate = sampleEntry.internalPublishedAt || sampleEntry.lastRevisedAt || '2026-12-23';
          const isPhase50 = book.id === 'M08.B05';
          const isPhase49 = book.id === 'M08.B04';
          const isPhase48 = book.id === 'M08.B03';
          const isPhase47 = book.id === 'M08.B02' && art.id !== 'M08.B02.C01.S01.A01';
          const isPhase39DraftResolved = art.id === 'M08.B02.C01.S01.A01';
          const isPhase36 = book.id === 'M08.B01';
          const isPhase35 = book.id === 'M07.B05';
          const isPhase34 = book.id === 'M07.B04';
          const isPhase33 = book.id === 'M07.B03';
          const isPhase32 = book.id === 'M07.B02';
          const isPhase31 = book.id === 'M07.B01';
          const isPhase29 = book.id === 'M06.B04';
          const isPhase28 = book.id === 'M06.B03';
          const isPhase27 = book.id === 'M06.B02';
          const isPhase26 = book.id === 'M06.B01';
          const isPhase23 = book.id === 'M05.B06';
          const isPhase22 = book.id === 'M05.B05';
          const isPhase21 = book.id === 'M05.B04';
          const isPhase20 = book.id === 'M05.B03';
          const isPhase19 = book.id === 'M05.B02';
          const isPhase18 = book.id === 'M05.B01';
          const isPhase17 = book.id === 'M04.B05';
          const isPhase16 = book.id === 'M04.B04';
          const isPhase15 = book.id === 'M04.B03';
          const isPhase14 = book.id === 'M04.B02';
          const isPhase13 = book.id === 'M04.B01';
          const isPhase12 = book.id === 'M03.B04' || book.id === 'M03.B05';
          const isPhase11 = book.id === 'M03.B02' || book.id === 'M03.B03';
          const isPhase10 = book.id === 'M03.B01';
          const isPhase8 = !isPhase50 && !isPhase49 && !isPhase48 && !isPhase47 && !isPhase39DraftResolved && !isPhase36 && !isPhase35 && !isPhase34 && !isPhase33 && !isPhase32 && !isPhase31 && !isPhase29 && !isPhase28 && !isPhase27 && !isPhase26 && !isPhase23 && !isPhase22 && !isPhase21 && !isPhase20 && !isPhase19 && !isPhase18 && !isPhase17 && !isPhase16 && !isPhase15 && !isPhase14 && !isPhase13 && !isPhase12 && !isPhase11 && !isPhase10 && pubDate >= '2026-12-24';
          statusHistory = [
            ...statusHistory,
            {
              status: 'published' as const,
              date: pubDate,
              noteAr: isPhase50
                ? 'المرحلة الخمسون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الخامس فقط من المجلد الثامن (المجتمع المتصالح — 9/9). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase49
                ? 'المرحلة التاسعة والأربعون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الرابع فقط من المجلد الثامن (السلوك الاجتماعي — 10/10). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase48
                ? 'المرحلة الثامنة والأربعون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الثالث فقط من المجلد الثامن (السماحة والتعايش — 10/10). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase47
                ? 'المرحلة السابعة والأربعون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الثاني فقط من المجلد الثامن (أخلاق الفارس — 13 مقالة جديدة + الصدق السابق = 14/14). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase39DraftResolved
                ? 'المرحلة التاسعة والثلاثون: إغلاق المسودة الوحيدة «الصدق» وترقيتها إلى نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة واستيفاء معيار المدخل التأسيسي المرن وإضافة مرجع محكم موثق رقميًا (دون بدء بقية مقالات M08.B02 المخططة). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase36
                ? 'المرحلة السادسة والثلاثون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، افتتاحًا للمجلد الثامن (الكتاب الأول فقط: العلاقات الإنسانية — 10/10). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase35
                ? 'المرحلة الخامسة والثلاثون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الخامس والأخير من المجلد السابع (الأزمات الأسرية — 8/8) وإغلاق المجلد السابع تأليفيًا داخليًا (45/45). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase34
                ? 'المرحلة الرابعة والثلاثون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الرابع فقط من المجلد السابع (الأطفال داخل الأسرة — 9/9). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase33
                ? 'المرحلة الثالثة والثلاثون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الثالث فقط من المجلد السابع (الأسرة والوالدان — 9/9). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase32
                ? 'المرحلة الثانية والثلاثون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الثاني فقط من المجلد السابع (الزواج — 12/12). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase31
                ? 'المرحلة الحادية والثلاثون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، افتتاحًا للمجلد السابع (الكتاب الأول فقط: الرجل والمرأة — 7/7). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase29
                ? 'المرحلة التاسعة والعشرون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الرابع والأخير من المجلد السادس (التكامل بين الإيمان والعلاج — 9/9) وإغلاق المجلد السادس كاملًا داخليًا (34/34). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase28
                ? 'المرحلة الثامنة والعشرون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الثالث فقط من المجلد السادس (مسارات التعامل مع المشكلات النفسية — 9/9). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase27
                ? 'المرحلة السابعة والعشرون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الثاني فقط من المجلد السادس (المدارس العلاجية — 7/7). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase26
                ? 'المرحلة السادسة والعشرون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، افتتاحًا للمجلد السادس (الكتاب الأول فقط: فقه التداوي — 9/9). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase23
                ? 'المرحلة الثالثة والعشرون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب السادس والأخير من المجلد الخامس (موضوعات الصحة النفسية الخاصة) وإغلاق المجلد الخامس كاملًا داخليًا (43/43). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase22
                ? 'المرحلة الثانية والعشرون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الخامس من المجلد الخامس فقط (الاضطرابات النمائية والعصبية). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase21
                ? 'المرحلة الحادية والعشرون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الرابع من المجلد الخامس فقط (اضطرابات الشخصية والسلوك). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase20
                ? 'المرحلة العشرون: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الثالث من المجلد الخامس فقط (اضطرابات الوسواس والصدمة). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                : isPhase19
                  ? 'المرحلة التاسعة عشرة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الثاني من المجلد الخامس فقط (اضطرابات القلق والمزاج). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                  : isPhase18
                    ? 'المرحلة الثامنة عشرة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، افتتاحًا للمجلد الخامس (الكتاب الأول فقط: أسس الصحة النفسية). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                    : isPhase17
                      ? 'المرحلة السابعة عشرة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الخامس والأخير من المجلد الرابع (التربية وبناء الإنسان) وإغلاق المجلد الرابع كاملًا داخليًا. المراجعة البشرية المتخصصة لم تبدأ بعد.'
                      : isPhase16
                        ? 'المرحلة السادسة عشرة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الرابع من المجلد الرابع (علم النفس التعليمي). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                        : isPhase15
                          ? 'المرحلة الخامسة عشرة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الثالث من المجلد الرابع (المراهقة والشباب). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                          : isPhase14
                            ? 'المرحلة الرابعة عشرة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، استكمالًا للكتاب الثاني من المجلد الرابع (نفسية الطفل). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                            : isPhase13
                              ? 'المرحلة الثالثة عشرة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية، افتتاحًا للمجلد الرابع (الكتاب الأول فقط). المراجعة البشرية المتخصصة لم تبدأ بعد.'
                              : isPhase12
                                ? 'المرحلة الثانية عشرة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية واستكمال المجلد الثالث كاملًا. المراجعة البشرية المتخصصة لم تبدأ بعد.'
                                : isPhase11
                                  ? 'المرحلة الحادية عشرة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية. المراجعة البشرية المتخصصة لم تبدأ بعد.'
                                  : isPhase10
                                    ? 'المرحلة العاشرة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية. المراجعة البشرية المتخصصة لم تبدأ بعد.'
                                    : isPhase8
                                      ? 'المرحلة الثامنة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية. المراجعة البشرية المتخصصة لم تبدأ بعد.'
                                      : 'المرحلة السادسة: نشر تحريري داخلي بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية. المراجعة البشرية المتخصصة لم تبدأ بعد.',
              noteEn: isPhase50
                ? 'Phase 50: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 8 Book 5 only (The Reconciled Society — 9/9). Human specialist review has not started yet.'
                : isPhase49
                ? 'Phase 49: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 8 Book 4 only (Social Behavior — 10/10). Human specialist review has not started yet.'
                : isPhase48
                ? 'Phase 48: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 8 Book 3 only (Tolerance & Coexistence — 10/10). Human specialist review has not started yet.'
                : isPhase47
                ? 'Phase 47: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 8 Book 2 only (Ethics of the Knight — 13 newly authored entries + prior Truthfulness = 14/14). Human specialist review has not started yet.'
                : isPhase39DraftResolved
                ? 'Phase 39: sole draft Truthfulness resolved and promoted to internal editorial publication after the 16-step cycle and peer-reviewed verification. Human specialist review has not started yet.'
                : isPhase36
                ? 'Phase 36: internal editorial publication after 16-step cycle and 2nd internal review, opening Volume 8 (Book 1 only: Human Relationships — 10/10). Human specialist review has not started yet.'
                : isPhase35
                ? 'Phase 35: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 7 Book 5 (Family Crises — 8/8) and closing Volume 7 internally (45/45). Human specialist review has not started yet.'
                : isPhase34
                ? 'Phase 34: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 7 Book 4 only (Children Within the Family — 9/9). Human specialist review has not started yet.'
                : isPhase33
                ? 'Phase 33: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 7 Book 3 only (Family & Parents — 9/9). Human specialist review has not started yet.'
                : isPhase32
                ? 'Phase 32: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 7 Book 2 only (Marriage — 12/12). Human specialist review has not started yet.'
                : isPhase31
                ? 'Phase 31: internal editorial publication after 16-step cycle and 2nd internal review, opening Volume 7 (Book 1 only: Men & Women — 7/7). Human specialist review has not started yet.'
                : isPhase29
                ? 'Phase 29: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 6 Book 4 (Integrating Faith & Clinical Care — 9/9) and closing Volume 6 internally (34/34). Human specialist review has not started yet.'
                : isPhase28
                ? 'Phase 28: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 6 Book 3 only (Practical Coping Pathways — 9/9). Human specialist review has not started yet.'
                : isPhase27
                ? 'Phase 27: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 6 Book 2 only (Therapeutic Schools — 7/7). Human specialist review has not started yet.'
                : isPhase26
                ? 'Phase 26: internal editorial publication after 16-step cycle and 2nd internal review, opening Volume 6 (Book 1 only: Fiqh & Ethics of Healing — 9/9). Human specialist review has not started yet.'
                : isPhase23
                ? 'Phase 23: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 5 Book 6 (Special Mental Health Topics) and closing Volume 5 internally (43/43). Human specialist review has not started yet.'
                : isPhase22
                ? 'Phase 22: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 5 Book 5 only (Neurodevelopmental & Cognitive Disorders). Human specialist review has not started yet.'
                : isPhase21
                ? 'Phase 21: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 5 Book 4 only (Personality & Behavioral Disorders). Human specialist review has not started yet.'
                : isPhase20
                ? 'Phase 20: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 5 Book 3 only (OCD & Trauma-Related Disorders). Human specialist review has not started yet.'
                : isPhase19
                  ? 'Phase 19: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 5 Book 2 only (Anxiety & Mood Disorders). Human specialist review has not started yet.'
                  : isPhase18
                    ? 'Phase 18: internal editorial publication after 16-step cycle and 2nd internal review, opening Volume 5 (Book 1 only: Foundations of Mental Health). Human specialist review has not started yet.'
                    : isPhase17
                      ? 'Phase 17: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 4 Book 5 (Character Education) and closing Volume 4 internally. Human specialist review has not started yet.'
                  : isPhase16
                    ? 'Phase 16: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 4 Book 4 (Educational Psychology). Human specialist review has not started yet.'
                    : isPhase15
                      ? 'Phase 15: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 4 Book 3 (Adolescence & Youth). Human specialist review has not started yet.'
                      : isPhase14
                        ? 'Phase 14: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 4 Book 2 (Child Psychology). Human specialist review has not started yet.'
                        : isPhase13
                          ? 'Phase 13: internal editorial publication after 16-step cycle and 2nd internal review, opening Volume 4 (Book 1 only). Human specialist review has not started yet.'
                          : isPhase12
                            ? 'Phase 12: internal editorial publication after 16-step cycle and 2nd internal review, completing Volume 3. Human specialist review has not started yet.'
                            : isPhase11
                              ? 'Phase 11: internal editorial publication after 16-step cycle and 2nd internal review. Human specialist review has not started yet.'
                              : isPhase10
                                ? 'Phase 10: internal editorial publication after 16-step cycle and 2nd internal review. Human specialist review has not started yet.'
                                : isPhase8
                                  ? 'Phase 8: internal editorial publication after 16-step cycle and 2nd internal review. Human specialist review has not started yet.'
                                  : 'Phase 6: internal editorial publication after 16-step cycle and 2nd internal review. Human specialist review has not started yet.',
            },
          ];
        }

        return {
          ...art,
          status: effectiveStatus,
          hasFullSample: hasSample,
          parentId: art.parentId || `${book.id}.${art.chapterCode}.${art.sectionCode}`,
          partCode: partMeta?.code,
          partTitleAr: partMeta?.titleAr,
          partTitleEn: partMeta?.titleEn,
          chapterTitleAr: chLabels.ar,
          chapterTitleEn: chLabels.en,
          sectionTitleAr: secLabels.ar,
          sectionTitleEn: secLabels.en,
          relatedIds: mergedRelated,
          referenceIds: mergedRefs,
          role: inferRole(vol.id, art),
          reviewStatus: art.reviewStatus || (wasBaseDraft ? 'pending_sharia' : 'not_started'),
          verificationStatus:
            art.verificationStatus ||
            (isDraft ? 'partially_verified' : mergedRefs.length > 0 ? 'source_pending' : 'structural_only'),
          needsExpansion: art.needsExpansion ?? NEEDS_EXPANSION_IDS.has(art.id),
          keywordsAr: art.keywordsAr?.length ? art.keywordsAr : [book.titleAr, art.titleAr],
          keywordsEn: art.keywordsEn?.length ? art.keywordsEn : [book.titleEn, art.titleEn],
          ethicalDimensions: ethical?.ethicalDimensions,
          zuhdPrinciples: ethical?.zuhdPrinciples,
          compassionPrinciples: ethical?.compassionPrinciples,
          humanDignityLinks: ethical?.humanDignityLinks,
          ethicalApplications: ethical?.ethicalApplications,
          statusHistory,
          createdAt: art.createdAt || '2026-12-23',
          updatedAt: sampleEntry?.lastRevisedAt || art.updatedAt || '2026-12-23',
        };
      });

      // Build Chapters -> Sections -> Articles tree dynamically from articles
      const chaptersMap = new Map<string, ChapterNode>();
      for (const art of enrichedArticles) {
        const chId = `${book.id}.${art.chapterCode}`;
        if (!chaptersMap.has(chId)) {
          chaptersMap.set(chId, {
            id: chId,
            bookId: book.id,
            code: art.chapterCode,
            titleAr: art.chapterTitleAr || art.chapterCode,
            titleEn: art.chapterTitleEn || art.chapterCode,
            sections: [],
          });
        }
        const chapter = chaptersMap.get(chId)!;
        const secId = `${chId}.${art.sectionCode}`;
        let section = chapter.sections.find((s) => s.id === secId);
        if (!section) {
          section = {
            id: secId,
            chapterId: chId,
            code: art.sectionCode,
            titleAr: art.sectionTitleAr || art.sectionCode,
            titleEn: art.sectionTitleEn || art.sectionCode,
            articles: [],
          } satisfies SectionNode;
          chapter.sections.push(section);
        }
        section.articles.push(art);
      }

      const chapters = Array.from(chaptersMap.values()).sort((a, b) => a.code.localeCompare(b.code));

      return {
        ...book,
        partCode: partMeta?.code,
        partTitleAr: partMeta?.titleAr,
        partTitleEn: partMeta?.titleEn,
        articles: enrichedArticles,
        chapters,
      };
    });

    // Build PartNode grouping preserving strict volume book order
    const parts: PartNode[] = partDefs.map((p) => ({
      id: `${vol.id}.${p.partCode}`,
      volumeId: vol.id,
      code: p.partCode,
      titleAr: p.titleAr,
      titleEn: p.titleEn,
      books: enrichedBooks.filter((b) => p.bookIds.includes(b.id)),
    }));

    return {
      ...vol,
      books: enrichedBooks,
      parts,
    };
  });
}

export const VOLUMES: VolumeNode[] = buildEnrichedVolumes();

export const ALL_PARTS: PartNode[] = VOLUMES.flatMap((v) => v.parts || []);

export const ALL_BOOKS: BookNode[] = VOLUMES.flatMap((v) => v.books);

export const ALL_CHAPTERS: ChapterNode[] = ALL_BOOKS.flatMap((b) => b.chapters || []);

export const ALL_SECTIONS: SectionNode[] = ALL_CHAPTERS.flatMap((c) => c.sections);

export const ALL_ARTICLES: ArticleBlueprint[] = ALL_BOOKS.flatMap((b) => b.articles);

export const ARTICLE_BY_ID: Record<string, ArticleBlueprint> = Object.fromEntries(
  ALL_ARTICLES.map((a) => [a.id, a])
);

export const VOLUME_BY_ID: Record<string, VolumeNode> = Object.fromEntries(
  VOLUMES.map((v) => [v.id, v])
);

export const BOOK_BY_ID: Record<string, BookNode> = Object.fromEntries(
  ALL_BOOKS.map((b) => [b.id, b])
);

/**
 * Single source of truth for ALL displayed statistics — strictly computed from live data.
 */
export function computeEncyclopediaStats(): EncyclopediaStats {
  const perVolume: VolumeStatsSummary[] = VOLUMES.map((v) => {
    const vChapters = v.books.flatMap((b) => b.chapters || []);
    const vSections = vChapters.flatMap((c) => c.sections);
    const vArticles = v.books.flatMap((b) => b.articles);
    return {
      id: v.id,
      parts: (v.parts || []).length,
      books: v.books.length,
      chapters: vChapters.length,
      sections: vSections.length,
      articles: vArticles.length,
      blueprintOnly: vArticles.filter((a) => a.status === 'planned').length,
      drafted: vArticles.filter((a) => a.status === 'draft' || a.status === 'research').length,
      inReview: vArticles.filter(
        (a) => a.status === 'sharia_review' || a.status === 'scientific_review'
      ).length,
      approved: vArticles.filter((a) => a.status === 'approved').length,
      published: vArticles.filter((a) => a.status === 'published').length,
      needsExpansion: vArticles.filter((a) => a.needsExpansion).length,
      crossLinks: vArticles.reduce((acc, a) => acc + a.relatedIds.length, 0),
    };
  });

  const ethicalCompassLinks = ALL_ARTICLES.reduce(
    (acc, a) =>
      acc +
      (a.ethicalDimensions?.length || 0) +
      (a.zuhdPrinciples?.length || 0) +
      (a.compassionPrinciples?.length || 0) +
      (a.humanDignityLinks?.length || 0),
    0
  );

  const externalReferences = REFERENCES_DB.filter((r) => !r.isInternalDocument).length;
  const internalReferences = REFERENCES_DB.filter((r) => r.isInternalDocument).length;
  const misclassifiedFixedReferences = REFERENCES_DB.filter(
    (r) => r.effectiveSourceClass && r.effectiveSourceClass !== r.sourceClass
  ).length;
  const m01Readiness = {
    source_ready: M01_SOURCE_MAP_ENTRIES.filter((m) => m.readinessStatus === 'source_ready').length,
    source_partial: M01_SOURCE_MAP_ENTRIES.filter((m) => m.readinessStatus === 'source_partial').length,
    source_blocked: M01_SOURCE_MAP_ENTRIES.filter((m) => m.readinessStatus === 'source_blocked').length,
    research_required: M01_SOURCE_MAP_ENTRIES.filter((m) => m.readinessStatus === 'research_required').length,
  };

  const classicalScholarsCount = SCHOLARS_DB.filter((s) => s.category === 'classical_islamic').length;
  const modernPsychologyScholarsCount = SCHOLARS_DB.filter((s) => s.category === 'modern_psychology').length;
  const contemporaryResearchersCount = SCHOLARS_DB.filter((s) => s.category === 'contemporary_research').length;
  const institutionsCount = SCHOLARS_DB.filter((s) => s.category === 'institutional').length;

  const internalFullTextBooksCount = INTERNAL_BOOKS_DB.filter(
    (b) => b.textAvailability === 'full_text_available'
  ).length;
  const curatedPublicDomainBooksCount = INTERNAL_BOOKS_DB.filter(
    (b) => b.textAvailability === 'curated_public_domain_text'
  ).length;
  const editorialStudyBooksCount = INTERNAL_BOOKS_DB.filter(
    (b) => b.textAvailability === 'editorial_study_only'
  ).length;
  const metadataOnlyBooksCount = SCHOLAR_WORKS_DB.filter(
    (w) => !w.hasInternalReaderContent || w.textAvailability === 'metadata_only'
  ).length;

  const internalPublishedArticles = ALL_ARTICLES.filter((a) => a.status === 'published').length;
  const m01B01PublishedCount = ALL_ARTICLES.filter(
    (a) => a.bookId === 'M01.B01' && a.status === 'published'
  ).length;
  const m01B03AuthoredCount = ALL_ARTICLES.filter(
    (a) => a.bookId === 'M01.B03' && a.hasFullSample
  ).length;
  const m01B03PublishedCount = ALL_ARTICLES.filter(
    (a) => a.bookId === 'M01.B03' && a.status === 'published'
  ).length;
  const m01Articles = ALL_ARTICLES.filter((a) => a.volumeId === 'M01');
  const m02Articles = ALL_ARTICLES.filter((a) => a.volumeId === 'M02');
  const m02B01Articles = ALL_ARTICLES.filter((a) => a.bookId === 'M02.B01');

  const countWords = (text: string) =>
    text
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  let totalWordsAr = 0;
  let totalWordsEn = 0;
  for (const art of Object.values(SAMPLE_ARTICLES)) {
    for (const sec of art.sections) {
      totalWordsAr += countWords(sec.headingAr) + countWords(sec.bodyAr) + (sec.bulletsAr || []).reduce((acc, b) => acc + countWords(b), 0);
      totalWordsEn += countWords(sec.headingEn) + countWords(sec.bodyEn) + (sec.bulletsEn || []).reduce((acc, b) => acc + countWords(b), 0);
    }
    totalWordsAr += art.faqsAr.reduce((acc, f) => acc + countWords(f.q) + countWords(f.a), 0);
    totalWordsEn += art.faqsEn.reduce((acc, f) => acc + countWords(f.q) + countWords(f.a), 0);
    totalWordsAr += art.misconceptionsAr.reduce((acc, m) => acc + countWords(m), 0);
    totalWordsEn += art.misconceptionsEn.reduce((acc, m) => acc + countWords(m), 0);
  }

  const legalFullTextBooksCount = INTERNAL_BOOKS_DB.filter((b) => b.contentKind === 'legal_full_text').length;
  const originalSummaryBooksCount = INTERNAL_BOOKS_DB.filter((b) => b.contentKind === 'original_summary').length;
  const zahedStudyBooksCount = INTERNAL_BOOKS_DB.filter((b) => b.contentKind === 'zahed_study').length;

  return {
    volumes: VOLUMES.length,
    books: ALL_BOOKS.length,
    parts: ALL_PARTS.length,
    chapters: ALL_CHAPTERS.length,
    sections: ALL_SECTIONS.length,
    articles: ALL_ARTICLES.length,
    blueprintOnly: ALL_ARTICLES.filter((a) => a.status === 'planned' || a.status === 'blueprint').length,
    drafted: ALL_ARTICLES.filter((a) => a.status === 'draft').length,
    researchingOrEditing: ALL_ARTICLES.filter(
      (a) => a.status === 'research' || a.status === 'researching' || a.status === 'editing'
    ).length,
    editing: ALL_ARTICLES.filter((a) => a.status === 'editing').length,
    inReview: ALL_ARTICLES.filter(
      (a) => a.status === 'sharia_review' || a.status === 'scientific_review' || a.status === 'language_review'
    ).length,
    approved: ALL_ARTICLES.filter((a) => a.status === 'approved').length,
    published: internalPublishedArticles,
    needsExpansion: ALL_ARTICLES.filter((a) => a.needsExpansion).length,
    references: REFERENCES_DB.length,
    externalReferences,
    internalReferences,
    scholarsCount: SCHOLARS_DB.length,
    classicalScholarsCount,
    modernPsychologyScholarsCount,
    contemporaryResearchersCount,
    institutionsCount,
    scholarWorksCount: SCHOLAR_WORKS_DB.length,
    internalFullTextBooksCount,
    curatedPublicDomainBooksCount,
    editorialStudyBooksCount,
    metadataOnlyBooksCount,
    internalPublishedArticles,
    m01B01PublishedCount,
    m01B03AuthoredCount,
    m01B03PublishedCount,
    m01TotalCount: m01Articles.length,
    m01AuthoredCount: m01Articles.filter((a) => a.hasFullSample).length,
    m01PublishedCount: m01Articles.filter((a) => a.status === 'published').length,
    m02TotalCount: m02Articles.length,
    m02AuthoredCount: m02Articles.filter((a) => a.hasFullSample).length,
    m02B01AuthoredCount: m02B01Articles.filter((a) => a.hasFullSample).length,
    m02B01TotalCount: m02B01Articles.length,
    totalWordsAr,
    totalWordsEn,
    legalFullTextBooksCount,
    originalSummaryBooksCount,
    zahedStudyBooksCount,
    verifiedReferences: REFERENCES_DB.filter((r) => r.verificationStatus === 'verified').length,
    partiallyVerifiedReferences: REFERENCES_DB.filter((r) => r.verificationStatus === 'partially_verified').length,
    needsVerificationReferences: REFERENCES_DB.filter(
      (r) => r.verificationStatus === 'needs_verification' || r.verificationStatus === 'edition_pending'
    ).length,
    invalidReferences: REFERENCES_DB.filter((r) => r.verificationStatus === 'invalid').length,
    misclassifiedFixedReferences,
    m01Readiness,
    ethicalCompassLinks,
    crossLinks: ALL_ARTICLES.reduce((acc, a) => acc + a.relatedIds.length, 0),
    overlaps: OVERLAP_MATRIX.length,
    sampleDrafts: ALL_ARTICLES.filter((a) => a.hasFullSample).length,
    perVolume,
  };
}

export const ENCYCLOPEDIA_STATS: EncyclopediaStats = computeEncyclopediaStats();

export const ARTICLE_GOVERNANCE_REGISTRY = buildArticleGovernanceRegistry(ALL_ARTICLES);
export const ARTICLE_GOVERNANCE_BY_ID = Object.fromEntries(
  ARTICLE_GOVERNANCE_REGISTRY.map((r) => [r.articleId, r])
);

export function exportTaxonomySchemaJson(): string {
  return JSON.stringify(
    {
      schemaVersion: '50.0.0',
      project: 'ZAHED – Human & Psychology Encyclopedia in Islam',
      parentProject: 'Zahed Comprehensive Islamic Encyclopedia',
      exportedAt: new Date().toISOString(),
      qualityStandardV37: ZAHED_QUALITY_STANDARD_V37,
      qualityStandardV39: ZAHED_QUALITY_STANDARD_V39,
      multilingualReadinessV39: MULTILINGUAL_READINESS_V39,
      editorialLifecyclePolicyV39: EDITORIAL_LIFECYCLE_POLICY_V39,
      stats: computeEncyclopediaStats(),
      governance: computeGovernanceStats(ALL_ARTICLES),
      articleGovernanceRegistry: ARTICLE_GOVERNANCE_REGISTRY,
      ethicalCompass: {
        zuhdPrinciples: ZUHD_PRINCIPLES,
        knightVirtues: KNIGHT_VIRTUES_FRAME,
        compassionPrinciples: COMPASSION_PRINCIPLES,
        humanDignityRules: HUMAN_DIGNITY_RULES,
      },
      overlapMatrix: OVERLAP_MATRIX,
      overlapAudit: OVERLAP_GOVERNANCE_AUDIT,
      compassionAxis: COMPASSION_AXIS_LINKS,
      knightEthicsStudyFrame: KNIGHT_ETHICS_STUDY_FRAME,
      heavyEntriesAudit14: HEAVY_ENTRIES_AUDIT_14,
      a01DraftEvaluation: A01_DRAFT_EVALUATION,
      m01SourceMap: M01_SOURCE_MAP_ENTRIES,
      m01B01AuthoringPlan: M01_B01_AUTHORING_PLAN,
      m01B01ReviewLog: M01_B01_REVIEW_LOG,
      m04AuthoringPlan: M04_AUTHORING_PLAN,
      m05AuthoringPlan: M05_AUTHORING_PLAN,
      m06AuthoringPlan: M06_AUTHORING_PLAN,
      internal16StepCycle: INTERNAL_16_STEP_CYCLE_LABELS_AR,
      internalPublicationLog: INTERNAL_PUBLICATION_AUDIT_LOG,
      scholars: SCHOLARS_DB,
      scholarWorks: SCHOLAR_WORKS_DB,
      internalBooks: INTERNAL_BOOKS_DB,
      selectedHeritageTexts: HERITAGE_SELECTED_TEXTS,
      guidedReadingPath: GUIDED_READING_PATH,
      references: REFERENCES_DB,
      authoredArticles: SAMPLE_ARTICLES,
      volumes: VOLUMES,
    },
    null,
    2
  );
}
