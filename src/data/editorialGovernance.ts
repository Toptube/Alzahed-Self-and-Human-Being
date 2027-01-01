import {
  ArticleBlueprint,
  ArticleLanguageStatusRecord,
  ArticleReviewGovernanceRecord,
  DraftRemediationRecord,
  GovernanceReviewDomain,
  GovernanceReviewState,
  LanguageCode,
  LanguageRegistrySummary,
  PublicationStage,
  SensitivityLevel,
} from '../types/encyclopedia';
import { SAMPLE_ARTICLES } from './articles';
import { INTERNAL_AUDIT_BY_ARTICLE_ID } from './internalPublicationLog';
import { LANGUAGES } from './i18n';

/**
 * Phase 24 — Editorial, Scientific Integrity & Publication Governance Registry.
 *
 * Non-destructive governance layer mapped cleanly over ALL 467 entries, preserving
 * every immutable ID, reference, audit log, and prior export untouched.
 *
 * Honesty guarantees:
 * - `humanSpecialistReviewCompleted` is strictly `false` for all 467 entries.
 * - `institutionalEndorsement` is strictly `'none'` (no Al-Azhar / medical endorsement claimed).
 * - Only `ar` and `en` carry authored full prose; the 7 other languages carry UI translations only.
 * - No article prose was rewritten in Phase 24.
 */

const HIGH_SENSITIVITY_IDS = new Set<string>([
  // Self-harm & suicide prevention (WHO/IASP 2023 mandatory safety review)
  'M05.B06.C01.S01.A05',
  // Addiction & withdrawal risk
  'M05.B06.C01.S01.A03',
  // Eating disorders (trigger-language safety)
  'M05.B06.C01.S01.A02',
  // Psychological abuse
  'M05.B06.C01.S01.A04',
  // OCD & religious scrupulosity & trauma / PTSD / complex trauma
  'M05.B03.C01.S01.A01',
  'M05.B03.C01.S01.A02',
  'M05.B03.C01.S01.A03',
  'M05.B03.C01.S01.A05',
  'M05.B03.C01.S01.A06',
  'M05.B03.C02.S01.A01',
  // Severe mood disorders (depression, bipolar)
  'M05.B02.C01.S01.A02',
  'M05.B02.C01.S01.A03',
  'M05.B02.C01.S01.A04',
  'M05.B02.C02.S01.A01',
  // Personality & aggression / behavioral disorders & emotion dysregulation
  'M05.B04.C01.S01.A01',
  'M05.B04.C01.S01.A02',
  'M05.B04.C01.S01.A04',
  'M05.B04.C01.S01.A05',
  'M05.B04.C01.S01.A06',
  // Cognitive / acute delirium / age-related neurological decline
  'M05.B05.C01.S01.A04',
  'M05.B05.C01.S01.A05',
  'M05.B05.C02.S01.A01',
  // Planned sensitive family/domestic safety entries
  'M07.B05.C01.S01.A03',
  // Child abuse protection (M04.B02)
  'M04.B02.C01.S01.A10',
  // Phase 26 — Fiqh of Healing high-sensitivity safeguards (M06.B01)
  'M06.B01.C01.S01.A04', // حدود الرقية
  'M06.B01.C01.S01.A06', // العلاج المشروع مقابل الشعوذة
  'M06.B01.C02.S01.A02', // حقوق المريض النفسي
  // Phase 28 — Practical Coping Pathways high-sensitivity safeguards (M06.B03)
  'M06.B03.C01.S01.A06', // التعامل مع الصدمات
  'M06.B03.C01.S01.A08', // التعافي من الإدمان
  // Phase 29 — Faith & Clinical Care Integration high-sensitivity safeguards (M06.B04)
  'M06.B04.C01.S01.A06', // الدواء والمتابعة الطبية
  'M06.B04.C01.S01.A08', // حدود التدخل غير المتخصص والوقاية من الاستغلال
  'M06.B04.C02.S01.A01', // مؤشرات الإحالة العاجلة للرعاية الطبية والوقاية من الخطر
  // Phase 32 — Marriage high-sensitivity safeguards (M07.B02)
  'M07.B02.C01.S01.A09', // الثقة والغيرة (التجسس، الشك القهري، السيطرة القسرية)
  'M07.B02.C01.S01.A11', // الانفصال والتعافي (الخروج الآمن، الفقد، الإحالة)
  // Phase 33 — Family & Parents high-sensitivity safeguards (M07.B03)
  'M07.B03.C01.S01.A07', // التعامل مع الخلافات (النزاع المزمن، الإساءة، الوساطة غير الآمنة، حماية الأبناء)
  'M07.B03.C01.S01.A08', // الوالدان المسنان (التدهور المعرفي، الاحتراق، الوقاية من إهمال المسنين)
  // Phase 34 — Children Within the Family high-sensitivity safeguards (M07.B04)
  'M07.B04.C01.S01.A02', // الأمان (حماية الطفل من الإهمال والعنف والخصوصية والانفصال)
  'M07.B04.C01.S01.A07', // العقاب (مخاطر الضرب والإذلال وضوابط الانضباط غير العنيف)
  // Phase 35 — Family Crises high-sensitivity safeguards (M07.B05; A03 already listed above)
  'M07.B05.C01.S01.A05', // الإهمال العاطفي (الإهمال النفسي المزمن وحماية الطفل والمسن)
  'M07.B05.C01.S01.A07', // حماية الأطفال أثناء النزاعات (التثليث والتعرض للعنف والصدمة)
  'M07.B05.C02.S01.A01', // الوساطة والإصلاح الأسري العادل (موانع الوساطة القاطعة في العنف والتهديد)
]);

function classifySensitivity(articleId: string, volumeId: string): SensitivityLevel {
  if (HIGH_SENSITIVITY_IDS.has(articleId)) return 'high_sensitivity';
  if (volumeId === 'M05') return 'elevated';
  if (volumeId === 'M04' && (articleId.startsWith('M04.B02') || articleId.startsWith('M04.B03'))) {
    return 'elevated';
  }
  if (
    articleId === 'M06.B01.C01.S01.A05' ||
    articleId === 'M06.B01.C01.S01.A07' ||
    articleId === 'M06.B01.C02.S01.A01' ||
    articleId === 'M06.B02.C01.S01.A02' || // Behavioral/exposure safety
    articleId === 'M06.B02.C01.S01.A04' || // Family therapy domestic-abuse exclusion
    articleId === 'M06.B02.C01.S01.A07' || // Evidence review & unproven therapies
    articleId === 'M06.B03.C01.S01.A03' || // Anger regulation & domestic safety
    articleId === 'M06.B03.C01.S01.A04' || // OCD & compulsive reassurance / exposure safety
    articleId === 'M06.B03.C01.S01.A05' || // Fear & graded exposure limits
    articleId === 'M06.B03.C01.S01.A09' || // Relapse prevention & lapse handling
    articleId === 'M06.B04.C01.S01.A05' || // Psychiatry medical evaluation scope
    articleId === 'M06.B04.C01.S01.A07' || // Five-role referral coordination standards
    articleId === 'M07.B01.C01.S01.A05' || // Rights & responsibilities (normative/legal sensitivity)
    articleId === 'M07.B01.C01.S01.A06' || // Common myths about gender (social stereotyping sensitivity)
    articleId === 'M07.B02.C01.S01.A02' || // Choosing a spouse (coercion/deception safeguards)
    articleId === 'M07.B02.C01.S01.A08' || // Conflict resolution (unsafe mediation exclusion)
    articleId === 'M07.B02.C01.S01.A10' || // Personal boundaries (obedience misuse safeguards)
    articleId === 'M07.B02.C02.S01.A01' || // Balanced marital perspectives & unilateral burden risk
    articleId === 'M07.B03.C01.S01.A03' || // Rights of parents (obedience limits & anti-coercion safeguards)
    articleId === 'M07.B04.C01.S01.A04' || // Fairness among children (fiqh gift-equality nuance & favoritism harm)
    articleId === 'M07.B05.C01.S01.A01' || // Divorce (distress, legal/fiqh distinction, unsafe-exit exception)
    articleId === 'M07.B05.C01.S01.A02' || // Bereavement in the family (prolonged grief threshold & referral)
    articleId === 'M07.B05.C01.S01.A04' || // Chronic conflicts (escalation & abuse red flags)
    articleId === 'M07.B05.C01.S01.A06' || // Rebuilding relationships (no forced reconciliation after harm)
    articleId === 'M08.B01.C01.S01.A05' || // Kinship ties (anti-abuse / healthy boundary nuances)
    articleId === 'M08.B01.C01.S01.A08' || // Forgiveness (distinguishing internal release from justice/safety)
    articleId === 'M08.B01.C01.S01.A10' || // Reconciliation (safety exclusions & no forced truce under harm)
    articleId === 'M08.B02.C01.S01.A08' || // Guarding speech (defamation, privacy, lawful reporting exception)
    articleId === 'M08.B02.C01.S01.A09' || // Non-treachery (abuse of trust, safe transparent exit rules)
    articleId === 'M08.B02.C01.S01.A10' || // Non-aggression (verbal/digital/physical harm & lawful self-defense limits)
    articleId === 'M08.B02.C01.S01.A11' || // Restoring rights (non-waiver of third-party rights & safe restorative conditions)
    articleId === 'M08.B02.C01.S01.A12' || // Defending the oppressed (vigilantism, defamation, informed consent safeguards)
    articleId === 'M08.B03.C01.S01.A01' || // Relations with non-Muslims (religious freedom, anti-coercion, non-generalization safeguards)
    articleId === 'M08.B03.C01.S01.A02' || // Rights of those who differ (legal/civic rights, non-discrimination safeguards)
    articleId === 'M08.B03.C01.S01.A05' || // Justice in conflict (anti-defamation, fair verification, safe dispute limits)
    articleId === 'M08.B03.C01.S01.A08' || // Wisdom in outreach (anti-coercion, power-imbalance & manipulation safeguards)
    articleId === 'M08.B03.C01.S01.A09' || // Rejecting hatred & aggression (dehumanization, incitement & lawful reporting safeguards)
    articleId === 'M08.B04.C01.S01.A01' || // Bullying (dignity, power imbalance, digital safety & safe reporting safeguards)
    articleId === 'M08.B04.C01.S01.A04' || // Violence (immediate safety, no unsafe mediation & lawful protection safeguards)
    articleId === 'M08.B04.C01.S01.A05' || // Discrimination (equal rights, anti-bias & grievance channel safeguards)
    articleId === 'M08.B04.C01.S01.A06' || // Fanaticism & bias (extremism, polarization & anti-dehumanization safeguards)
    articleId === 'M08.B05.C01.S01.A07' // Peacemaking & mediation (active violence/coercion exclusion & no forced truce safeguards)
  ) {
    return 'elevated';
  }
  return 'standard';
}

function getMandatoryExpertReviews(
  volumeId: string,
  sensitivity: SensitivityLevel
): GovernanceReviewDomain[] {
  const required = new Set<GovernanceReviewDomain>(['editorial', 'source', 'linguistic', 'owner']);
  if (sensitivity === 'high_sensitivity' || volumeId === 'M05') {
    required.add('medical');
    required.add('psychology');
    required.add('sharia');
  } else if (volumeId === 'M01' || volumeId === 'M02' || volumeId === 'M08') {
    required.add('sharia');
    required.add('psychology');
  } else if (volumeId === 'M03' || volumeId === 'M04' || volumeId === 'M06') {
    required.add('psychology');
    required.add('sharia');
  } else if (volumeId === 'M07' || volumeId === 'M09') {
    required.add('social');
    required.add('psychology');
    required.add('sharia');
  } else {
    required.add('social');
  }
  return Array.from(required);
}

function makeReviewsMap(
  internalPassed: boolean,
  hasDraft: boolean,
  mandatory: GovernanceReviewDomain[]
): Record<GovernanceReviewDomain, GovernanceReviewState> {
  const base: Record<GovernanceReviewDomain, GovernanceReviewState> = {
    editorial: internalPassed ? 'passed' : hasDraft ? 'in_progress' : 'not_started',
    source: internalPassed ? 'passed' : hasDraft ? 'needs_revision' : 'not_started',
    psychology: 'not_started',
    medical: mandatory.includes('medical') ? 'not_started' : 'not_applicable',
    sharia: mandatory.includes('sharia') ? 'not_started' : 'not_applicable',
    linguistic: 'not_started',
    social: mandatory.includes('social') ? 'not_started' : 'not_applicable',
    owner: 'not_started',
  };
  return base;
}

function computePublicationStage(
  status: ArticleReviewGovernanceRecord['currentStatus'],
  internalPassed: boolean
): PublicationStage {
  if (internalPassed && status === 'published') return 'published_internal';
  if (status === 'draft') return 'authored';
  return 'planned';
}

export const DRAFT_REMEDIATION_AUDIT: DraftRemediationRecord = (() => {
  const id = 'M08.B02.C01.S01.A01';
  const art = SAMPLE_ARTICLES[id];
  const cw = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
  let arWords = 0;
  let enWords = 0;
  const cited = new Set<string>();
  if (art) {
    for (const s of art.sections) {
      arWords += cw(s.headingAr) + cw(s.bodyAr) + (s.bulletsAr || []).reduce((a, b) => a + cw(b), 0);
      enWords += cw(s.headingEn) + cw(s.bodyEn) + (s.bulletsEn || []).reduce((a, b) => a + cw(b), 0);
      for (const c of s.citationIds || []) cited.add(c);
    }
    arWords += art.faqsAr.reduce((a, f) => a + cw(f.q) + cw(f.a), 0) + art.misconceptionsAr.reduce((a, m) => a + cw(m), 0);
    enWords += art.faqsEn.reduce((a, f) => a + cw(f.q) + cw(f.a), 0) + art.misconceptionsEn.reduce((a, m) => a + cw(m), 0);
  }
  const uncitedExtraRefIds = art ? art.refIds.filter((r) => !cited.has(r)) : [];

  return {
    articleId: id,
    titleAr: 'الصدق',
    volumeId: 'M08',
    bookId: 'M08.B02',
    currentStatus: art?.publicationStatus === 'published' ? 'published' : 'draft',
    decision: 'resolved_in_v39_internal_published',
    whyRemainedDraftAr:
      'أُغلقت حالة المسودة في المرحلة التاسعة والثلاثين (2026-12-28) بعد إتمام دورة التأليف الـ 16 خطوة والمراجعة الداخلية الثانية وإضافة مرجع محكم موثق برقم معرف رقمي (REF-P-080) ومرجع أخلاقي محكم (REF-P-047) وتوسيع المتن فوق حد المدخل التأسيسي المرن (≥900 كلمة متن صافٍ لكل لغة)، مع الإبقاء الصادق على البنود الورقية والمراجعة البشرية المتخصصة غير مبدوءة.',
    isIncomplete: false,
    defectsAr: [
      '[تمت معالجته في v25] عدم تطابق العنوان مع المتن — أُعيد بناء المقال ليتمركز حول «الصدق» مع حفظ سياق الأخلاق الثمانية عشر.',
      '[تمت معالجته في v25] إسناد حديث «إنما بعثت لأتمم صالح الأخلاق» الخاطئ إلى REF-S-001 — استُبدل بالحديث المتفق عليه للصدق (البخاري 6094، مسلم 2607) مع تنبيه صريح بأن حديث مكارم/صالح الأخلاق في مسند أحمد (8952) والأدب المفرد (273).',
      '[تمت معالجته في v25 وv39] ربط جميع المراجع الثمانية في refIds باستشهادات فعلية داخل الأقسام (0 مراجع غير مستشهد بها).',
      '[تمت معالجته في v39] إتمام دورة الـ 16 خطوة الداخلية وإضافة مرجعين محكمين موثقين (REF-P-080 وREF-P-047) واستيفاء معيار المدخل التأسيسي المرن (≥900 كلمة متن صافٍ لكل لغة) دون بدء بقية مقالات M08.B02 المخططة.',
      '[متبقٍّ] مطابقة أرقام الصفحات الورقية لـ REF-T-003 وREF-T-004، وإضافة سجل مستقل لمسند أحمد/الأدب المفرد عند تأليف بقية M08.B02 مستقبلًا، والمراجعة البشرية المتخصصة.',
    ],
    requiredActionsAr: [
      'مطابقة أرقام الصفحات الورقية لطبعتي REF-T-003 (تهذيب الأخلاق) وREF-T-004 (الأخلاق والسير).',
      'التحقق الحديثي البشري وإضافة مسند أحمد/الأدب المفرد إلى REFERENCES_DB عند تأليف بقية M08.B02 مستقبلًا.',
      'المراجعة الشرعية والنفسية واللغوية البشرية ثم قرار المالك التحريري قبل أي نشر عام.',
    ],
    wordCountAr: arWords,
    wordCountEn: enWords,
    uncitedExtraRefIds,
  };
})();

export function buildArticleGovernanceRegistry(
  articles: ArticleBlueprint[]
): ArticleReviewGovernanceRecord[] {
  return articles.map((art) => {
    const audit = INTERNAL_AUDIT_BY_ARTICLE_ID[art.id];
    const sample = SAMPLE_ARTICLES[art.id];
    const internalPassed = Boolean(audit?.secondReviewPassed);
    const hasDraft = Boolean(sample) && !internalPassed;
    const sensitivityLevel = classifySensitivity(art.id, art.volumeId);
    const mandatoryExpertReviews = getMandatoryExpertReviews(art.volumeId, sensitivityLevel);
    const reviews = makeReviewsMap(internalPassed, hasDraft, mandatoryExpertReviews);
    const publicationStage = computePublicationStage(art.status, internalPassed);

    const revisionHistory: ArticleReviewGovernanceRecord['revisionHistory'] = [
      {
        version: internalPassed
          ? art.bookId === 'M08.B05'
            ? '50.0.0'
            : art.bookId === 'M08.B04'
              ? '49.0.0'
            : art.bookId === 'M08.B03'
              ? '48.0.0'
              : art.bookId === 'M08.B02'
              ? art.id === 'M08.B02.C01.S01.A01'
                ? '39.0.0'
                : '47.0.0'
              : art.bookId === 'M08.B01'
                ? '36.0.0'
            : art.bookId === 'M07.B05'
            ? '35.0.0'
            : art.bookId === 'M07.B04'
              ? '34.0.0'
              : art.bookId === 'M07.B03'
                ? '33.0.0'
                : art.bookId === 'M07.B02'
                  ? '32.0.0'
                  : art.bookId === 'M07.B01'
                    ? '31.0.0'
                    : art.bookId === 'M06.B04'
                      ? '29.0.0'
                      : art.bookId === 'M06.B03'
                        ? '28.0.0'
                        : art.bookId === 'M06.B02'
                          ? '27.0.0'
                          : art.bookId === 'M06.B01'
                            ? '26.0.0'
                            : '23.0.0'
          : hasDraft
            ? '1.0.0-draft'
            : 'blueprint',
        date: audit?.cycleCompletedAt || sample?.lastRevisedAt || art.createdAt || '2026-12-23',
        reasonAr: internalPassed
          ? art.bookId === 'M08.B05'
            ? 'المرحلة الخمسون: تأليف ونشر تحريري داخلي للكتاب الخامس من المجلد الثامن (المجتمع المتصالح — 9/9) بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية.'
            : art.bookId === 'M08.B04'
              ? 'المرحلة التاسعة والأربعون: تأليف ونشر تحريري داخلي للكتاب الرابع من المجلد الثامن (السلوك الاجتماعي — 10/10) بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية.'
            : art.bookId === 'M08.B03'
              ? 'المرحلة الثامنة والأربعون: تأليف ونشر تحريري داخلي للكتاب الثالث من المجلد الثامن (السماحة والتعايش — 10/10) بعد إتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية.'
              : art.bookId === 'M08.B02'
              ? art.id === 'M08.B02.C01.S01.A01'
                ? 'المرحلة التاسعة والثلاثون: إغلاق المسودة الوحيدة «الصدق» وإتمام دورة الـ 16 خطوة والمراجعة الداخلية الثانية دون بدء بقية مقالات الكتاب.'
                : 'المرحلة السابعة والأربعون: تأليف ونشر تحريري داخلي ضمن الكتاب الثاني من المجلد الثامن (أخلاق الفارس — 13 مقالة جديدة).'
              : art.bookId === 'M08.B01'
                ? 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المرحلة السادسة والثلاثين (M08.B01).'
              : art.bookId === 'M07.B05'
            ? 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المرحلة الخامسة والثلاثين (M07.B05) وإغلاق المجلد السابع داخليًا (45/45).'
            : art.bookId === 'M07.B04'
              ? 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المرحلة الرابعة والثلاثين (M07.B04).'
            : art.bookId === 'M07.B03'
              ? 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المرحلة الثالثة والثلاثين (M07.B03).'
            : art.bookId === 'M07.B02'
              ? 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المرحلة الثانية والثلاثين (M07.B02).'
            : art.bookId === 'M07.B01'
              ? 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المرحلة الحادية والثلاثين (M07.B01).'
              : art.bookId === 'M06.B04'
                ? 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المرحلة التاسعة والعشرين (M06.B04) وإغلاق المجلد السادس داخليًا.'
                : art.bookId === 'M06.B03'
                  ? 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المرحلة الثامنة والعشرين (M06.B03).'
                  : art.bookId === 'M06.B02'
                    ? 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المرحلة السابعة والعشرين (M06.B02).'
                    : art.bookId === 'M06.B01'
                      ? 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المرحلة السادسة والعشرين (M06.B01).'
                      : 'إتمام دورة التأليف والمراجعة الداخلية الثانية ضمن المراحل 6–23.'
          : hasDraft
            ? 'مسودة نموذجية مبكرة — لم تخضع لدورة النشر الداخلي بعد.'
            : 'بطاقة هيكلية مخططة ضمن خريطة الموسوعة.',
        sourceBasisAr: internalPassed
          ? 'INTERNAL_PUBLICATION_AUDIT_LOG + REFERENCES_DB'
          : hasDraft
            ? 'SAMPLE_ARTICLES (مسودة أولية قيد الاستكمال)'
            : 'خريطة التصنيف الهيكلية',
        reviewers: [],
        reviewType: 'governance_enrollment',
        changesAr: 'تسجيل الحالة المرجعية عند بدء حوكمة المرحلة الرابعة والعشرين دون تعديل متن المقال.',
        statusBefore: art.status,
        statusAfter: art.status,
      },
      ...(art.id === 'M08.B02.C01.S01.A01'
        ? [
            {
              version: '25.0.0-draft',
              date: '2026-12-26',
              reasonAr:
                'معالجة المرحلة الخامسة والعشرين: مطابقة العنوان «الصدق» مع المتن، تصحيح خطأ إسناد الحديث، حفظ سياق الأخلاق الثمانية عشر، وربط جميع المراجع الستة داخل الأقسام.',
              sourceBasisAr: 'REF-Q-001 + REF-S-001 (6094) + REF-S-002 (2607) + REF-T-003 + REF-T-004 + REF-I-001',
              reviewers: [],
              reviewType: 'editorial' as const,
              changesAr: 'إعادة هيكلة وتوسيع المسودة العربية والإنجليزية وإضافة editorialNote وreviewNote دون ترقية قسرية إلى منشور داخلي.',
              statusBefore: 'draft' as const,
              statusAfter: 'draft' as const,
            },
            {
              version: '39.0.0',
              date: '2026-12-28',
              reasonAr:
                'المرحلة التاسعة والثلاثون: إغلاق المسودة الوحيدة بعد استيفاء دورة الـ 16 خطوة ومعيار المدخل التأسيسي المرن (≥900 كلمة متن صافٍ لكل لغة) وإضافة مرجعين محكمين موثقين رقميًا.',
              sourceBasisAr: 'REF-Q-001 + REF-S-001 + REF-S-002 + REF-T-003 + REF-T-004 + REF-P-047 + REF-P-080 + REF-I-001',
              reviewers: [],
              reviewType: 'editorial' as const,
              changesAr: 'ترقية داخلية إلى internal_editorial_published مع بقاء المراجعة البشرية المتخصصة not_started وتوثيق البنود الورقية المفتوحة.',
              statusBefore: 'draft' as const,
              statusAfter: 'published' as const,
            },
          ]
        : []),
    ];

    return {
      articleId: art.id,
      volumeId: art.volumeId,
      bookId: art.bookId,
      currentStatus: art.status,
      publicationStage,
      sensitivityLevel,
      mandatoryExpertReviews,
      reviews,
      internalCyclePassed: internalPassed,
      humanSpecialistReviewCompleted: false,
      ownerFinalDecision: 'not_started',
      institutionalEndorsement: 'none',
      publicDisplayNoteAr: internalPassed
        ? 'منشور داخليًا داخل التطبيق فقط (متاح للمطالعة الداخلية ضمن حزمة SPA)؛ لم تبدأ بعد المراجعة البشرية المتخصصة أو الاعتماد المؤسسي.'
        : hasDraft
          ? 'مسودة مبكرة ناقصة محفوظة بوضوح لحين استكمال المجلد الثامن (لا تُعد منشورة داخليًا).'
          : 'بطاقة هيكلية مخططة لم تُؤلَّف بعد.',
      revisionHistory,
    };
  });
}

export function buildArticleGovernanceMap(
  articles: ArticleBlueprint[]
): Record<string, ArticleReviewGovernanceRecord> {
  return Object.fromEntries(
    buildArticleGovernanceRegistry(articles).map((r) => [r.articleId, r])
  );
}

export function getArticleLanguageStatuses(articleId: string): ArticleLanguageStatusRecord[] {
  const sample = SAMPLE_ARTICLES[articleId];
  const hasAr = Boolean(sample && sample.sections.length > 0 && sample.sections.every((s) => s.bodyAr.trim().length > 0));
  const hasEn = Boolean(sample && sample.sections.length > 0 && sample.sections.every((s) => s.bodyEn.trim().length > 0));
  const isInternalPub = sample?.publicationStatus === 'published';

  return LANGUAGES.map((lang) => {
    const code: LanguageCode = lang.code;
    if (code === 'ar') {
      return {
        lang: code,
        hasOriginal: hasAr,
        hasTranslation: false,
        translationComplete: false,
        linguisticallyReviewed: false,
        terminologyAligned: isInternalPub,
        referencesVerified: false, // 36/64 refs remain partially_verified
        availableForPublication: isInternalPub && hasAr,
        noteAr: hasAr
          ? isInternalPub
            ? 'نص عربي أصلي منشور داخليًا — بانتظار المراجعة اللغوية والبشرية المتخصصة.'
            : 'مسودة عربية أولية غير مكتملة.'
          : 'موضوع مخطط لم يُؤلَّف بعد.',
      };
    }
    if (code === 'en') {
      return {
        lang: code,
        hasOriginal: hasEn,
        hasTranslation: false,
        translationComplete: false,
        linguisticallyReviewed: false,
        terminologyAligned: isInternalPub,
        referencesVerified: false,
        availableForPublication: isInternalPub && hasEn,
        noteAr: hasEn
          ? isInternalPub
            ? 'صياغة إنجليزية مستقلة منشورة داخليًا — بانتظار المراجعة اللغوية والبشرية المتخصصة.'
            : 'مسودة إنجليزية أولية غير مكتملة.'
          : 'موضوع مخطط لم يُؤلَّف بعد.',
      };
    }
    return {
      lang: code,
      hasOriginal: false,
      hasTranslation: false,
      translationComplete: false,
      linguisticallyReviewed: false,
      terminologyAligned: false,
      referencesVerified: false,
      availableForPublication: false,
      noteAr: 'واجهة الاستخدام مترجمة فقط؛ لا توجد ترجمة لمحتوى المقال بعد.',
    };
  });
}

export function computeLanguageRegistrySummary(
  articles: ArticleBlueprint[]
): LanguageRegistrySummary[] {
  const counts: Record<
    LanguageCode,
    { orig: number; completeTrans: number; lingRev: number; availPub: number }
  > = {
    ar: { orig: 0, completeTrans: 0, lingRev: 0, availPub: 0 },
    en: { orig: 0, completeTrans: 0, lingRev: 0, availPub: 0 },
    fr: { orig: 0, completeTrans: 0, lingRev: 0, availPub: 0 },
    tr: { orig: 0, completeTrans: 0, lingRev: 0, availPub: 0 },
    de: { orig: 0, completeTrans: 0, lingRev: 0, availPub: 0 },
    nl: { orig: 0, completeTrans: 0, lingRev: 0, availPub: 0 },
    id: { orig: 0, completeTrans: 0, lingRev: 0, availPub: 0 },
    it: { orig: 0, completeTrans: 0, lingRev: 0, availPub: 0 },
    es: { orig: 0, completeTrans: 0, lingRev: 0, availPub: 0 },
  };

  for (const art of articles) {
    const statuses = getArticleLanguageStatuses(art.id);
    for (const s of statuses) {
      if (s.hasOriginal) counts[s.lang].orig++;
      if (s.translationComplete) counts[s.lang].completeTrans++;
      if (s.linguisticallyReviewed) counts[s.lang].lingRev++;
      if (s.availableForPublication) counts[s.lang].availPub++;
    }
  }

  const openDraftCount = articles.filter((a) => a.status === 'draft').length;
  return LANGUAGES.map((l) => {
    const c = counts[l.code];
    const isContentLang = l.code === 'ar' || l.code === 'en';
    return {
      code: l.code,
      nativeName: l.nativeName,
      englishName: l.englishName,
      dir: l.dir,
      uiTranslated: true,
      articlesWithOriginal: c.orig,
      articlesWithCompleteTranslation: c.completeTrans,
      articlesLinguisticallyReviewed: c.lingRev,
      articlesAvailableForPublication: c.availPub,
      statusLabelAr: isContentLang
        ? `محتوى مؤلَّف (${c.availPub} منشور داخليًا${openDraftCount > 0 ? ` + ${openDraftCount} مسودة` : ' · 0 مسودات مفتوحة'}) · المراجعة البشرية اللغوية: 0`
        : 'الواجهة مترجمة فقط · المقالات المترجمة: 0 (غير متاحة للنشر بهذه اللغة بعد)',
    };
  });
}

export function computeGovernanceStats(articles: ArticleBlueprint[]) {
  const registry = buildArticleGovernanceRegistry(articles);
  const total = registry.length;
  const internalPublished = registry.filter((r) => r.internalCyclePassed).length;
  const drafts = registry.filter((r) => r.currentStatus === 'draft').length;
  const planned = registry.filter((r) => r.currentStatus === 'planned').length;
  const highSensitivity = registry.filter((r) => r.sensitivityLevel === 'high_sensitivity').length;
  const highSensitivityPublished = registry.filter(
    (r) => r.sensitivityLevel === 'high_sensitivity' && r.internalCyclePassed
  ).length;
  const elevated = registry.filter((r) => r.sensitivityLevel === 'elevated').length;
  const humanCompleted = registry.filter((r) => r.humanSpecialistReviewCompleted).length;
  const ownerApproved = registry.filter((r) => r.ownerFinalDecision === 'passed').length;

  return {
    governanceVersion: '50.0.0',
    totalTrackedEntries: total,
    internalPublished,
    drafts,
    planned,
    highSensitivity,
    highSensitivityPublished,
    elevated,
    standard: total - highSensitivity - elevated,
    humanSpecialistReviewsCompleted: humanCompleted,
    ownerFinalDecisionsPassed: ownerApproved,
    institutionalEndorsements: 0,
    languageSummary: computeLanguageRegistrySummary(articles),
    draftRemediationAudit: DRAFT_REMEDIATION_AUDIT,
  };
}
