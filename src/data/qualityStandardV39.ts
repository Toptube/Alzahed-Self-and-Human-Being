/**
 * ZAHED Flexible Encyclopedic Quality Standard, Multilingual Readiness,
 * Editorial Governance Lifecycle & Parent Integration Schema — v39.0.0
 *
 * Extends v37.0.0 without replacing or breaking historical checks.
 * Key principle: Encyclopedic quality is NOT measured by hitting one uniform
 * word count. Each article receives an explicit encyclopedic type, importance,
 * epistemic scope, flexible target range (pure bodyNoBullets prose per language),
 * and rationale for its target size.
 */

import { LanguageCode } from '../types/encyclopedia';

export type EncyclopedicArticleType =
  | 'foundational'
  | 'major'
  | 'subtopic'
  | 'focused'
  | 'intro_definition';

export interface QualityTierSpecV39 {
  type: EncyclopedicArticleType;
  labelAr: string;
  labelEn: string;
  minPureWords: number;
  maxGuidanceWords: number | null; // null = open-ended ("or more as needed")
  descriptionAr: string;
  descriptionEn: string;
}

export const FLEXIBLE_QUALITY_TIERS_V39: Record<EncyclopedicArticleType, QualityTierSpecV39> = {
  foundational: {
    type: 'foundational',
    labelAr: 'موضوع محوري وتأسيسي',
    labelEn: 'Foundational / Core Topic',
    minPureWords: 900,
    maxGuidanceWords: 1200,
    descriptionAr: 'موضوعات يرتكز عليها البناء المفاهيمي للموسوعة؛ نطاقها الاسترشادي 900 إلى 1200 كلمة فأكثر عند الحاجة.',
    descriptionEn: 'Core concepts anchoring the encyclopedia framework; guidance range 900–1200+ pure body words.',
  },
  major: {
    type: 'major',
    labelAr: 'موضوع رئيسي',
    labelEn: 'Major Topic',
    minPureWords: 800,
    maxGuidanceWords: 1200,
    descriptionAr: 'موضوعات رئيسية في أبوابها تحتاج بسطًا علميًا وتأصيلًا وتطبيقًا متكاملًا؛ نطاقها الاسترشادي 800 إلى 1200 كلمة.',
    descriptionEn: 'Major chapter topics warranting thorough grounding, analysis, and application; guidance 800–1200 pure body words.',
  },
  subtopic: {
    type: 'subtopic',
    labelAr: 'موضوع فرعي',
    labelEn: 'Subtopic',
    minPureWords: 600,
    maxGuidanceWords: 900,
    descriptionAr: 'موضوعات فرعية محددة النطاق؛ نطاقها الاسترشادي 600 إلى 900 كلمة دون حشو أو تكرار.',
    descriptionEn: 'Focused subtopics within a broader chapter; guidance 600–900 pure body words without filler.',
  },
  focused: {
    type: 'focused',
    labelAr: 'موضوع صغير ومحدد',
    labelEn: 'Focused / Specific Topic',
    minPureWords: 600,
    maxGuidanceWords: 750,
    descriptionAr: 'موضوعات صغيرة ومحددة الوظيفة؛ نطاقها الاسترشادي 600 إلى 750 كلمة مركّزة وموثقة.',
    descriptionEn: 'Specific, tightly scoped entries; guidance 600–750 focused, cited pure body words.',
  },
  intro_definition: {
    type: 'intro_definition',
    labelAr: 'مقدمة أو تعريف موسوعي',
    labelEn: 'Introduction / Encyclopedic Definition',
    minPureWords: 600,
    maxGuidanceWords: 900,
    descriptionAr: 'تُحدَّد مساحتها حسب وظيفتها العلمية، والمقالة المستقلة لا تقل عن 600 كلمة خالصة.',
    descriptionEn: 'Sized by scholarly function; standalone encyclopedic entries remain >=600 pure body words.',
  },
};

export const ZAHED_QUALITY_STANDARD_V39 = {
  standardVersion: '39.0.0',
  effectiveDate: '2026-12-28',
  parentStandardVersion: '37.0.0',
  measurementBasis: 'bodyNoBullets' as const,
  absoluteFloorStandaloneWords: 600,
  flexibleTiers: FLEXIBLE_QUALITY_TIERS_V39,
  structuralPolicy: {
    enforceIdenticalFourSections: false,
    guidanceAr:
      'لا يُفرض قالب واحد من أربعة أقسام متطابقة على كل المقالات؛ بل تُبنى الأقسام وفق طبيعة الموضوع مع مقدمة واضحة، وتأصيل شرعي عند ملاءمته، وتحليل علمي محكّم، وآثار عملية عند اقتضائها.',
    guidanceEn:
      'No rigid identical four-section template is forced on every entry; sections adapt to topic nature while preserving clear framing, scriptural grounding where relevant, scientific analysis, and practical guidance where warranted.',
  },
  prohibitions: [
    'no_padding_or_filler',
    'no_rephrased_repetition',
    'no_rhetorical_inflation_for_word_count',
    'no_reducing_foundational_topics_to_minimum',
    'no_treating_600_words_alone_as_proof_of_quality',
    'no_fabricated_doi_pmid_or_consensus',
    'no_promoting_partial_refs_without_evidence',
  ] as const,
  coreValues: ['الزهد', 'الفروسية', 'الرحمة', 'العلم', 'الأمانة'] as const,
} as const;

export interface ArticleQualityProfileV39 {
  articleId: string;
  encyclopedicType: EncyclopedicArticleType;
  importanceAr: string;
  importanceEn: string;
  scopeAr: string;
  scopeEn: string;
  targetMinWords: number;
  targetMaxWords: number | null;
  sizeRationaleAr: string;
  sizeRationaleEn: string;
}

export function buildArticleQualityProfileV39(
  articleId: string,
  encyclopedicType: EncyclopedicArticleType,
  importanceAr: string,
  importanceEn: string,
  scopeAr: string,
  scopeEn: string,
  sizeRationaleAr: string,
  sizeRationaleEn: string
): ArticleQualityProfileV39 {
  const tier = FLEXIBLE_QUALITY_TIERS_V39[encyclopedicType];
  return {
    articleId,
    encyclopedicType,
    importanceAr,
    importanceEn,
    scopeAr,
    scopeEn,
    targetMinWords: tier.minPureWords,
    targetMaxWords: tier.maxGuidanceWords,
    sizeRationaleAr,
    sizeRationaleEn,
  };
}

export interface MultilingualReadinessEntryV39 {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: 'rtl' | 'ltr';
  uiTranslated: boolean;
  contentStatus: 'original_reference_authored' | 'independent_content_authored' | 'ui_only_not_authored';
  contentPath: string;
  translationSourcePolicy: string;
  humanReviewedArticles: number;
  roadmapWave: number;
  readinessNoteAr: string;
  readinessNoteEn: string;
}

export const MULTILINGUAL_READINESS_V39: MultilingualReadinessEntryV39[] = [
  {
    code: 'ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    dir: 'rtl',
    uiTranslated: true,
    contentStatus: 'original_reference_authored',
    contentPath: 'contentByLang.ar (currently sections[].bodyAr)',
    translationSourcePolicy: 'Canonical primary reference text authored directly in Arabic; never machine-derived.',
    humanReviewedArticles: 0,
    roadmapWave: 0,
    readinessNoteAr: 'النص المرجعي الأصلي؛ جميع المقالات المنشورة داخليًا مؤلفة بالعربية، والمراجعة البشرية المتخصصة: 0.',
    readinessNoteEn: 'Canonical primary reference text; all internally published entries authored in Arabic, human specialist review: 0.',
  },
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    dir: 'ltr',
    uiTranslated: true,
    contentStatus: 'independent_content_authored',
    contentPath: 'contentByLang.en (currently sections[].bodyEn)',
    translationSourcePolicy: 'Independent authored bilingual counterpart paired with Arabic source; never claimed as human-reviewed yet.',
    humanReviewedArticles: 0,
    roadmapWave: 0,
    readinessNoteAr: 'نسخة محتوى مستقلة وموازية للعربية؛ ليست ترجمة آلية معتمدة بشريًا، والمراجعة البشرية المتخصصة: 0.',
    readinessNoteEn: 'Independent authored counterpart aligned with Arabic; human specialist review: 0.',
  },
  {
    code: 'tr',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    dir: 'ltr',
    uiTranslated: true,
    contentStatus: 'ui_only_not_authored',
    contentPath: 'contentByLang.tr (reserved; 0 authored files)',
    translationSourcePolicy: 'Translate directly from verified Arabic reference with parallel English terminology check; no auto-publish.',
    humanReviewedArticles: 0,
    roadmapWave: 1,
    readinessNoteAr: 'الواجهة مترجمة فقط (0 مقالات). المخطط: الدفعة الأولى من التوسع اللغوي مع مراجع تركي متخصص.',
    readinessNoteEn: 'UI translated only (0 articles). Planned Wave 1 with qualified Arabic-Turkish scholarly review.',
  },
  {
    code: 'id',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    dir: 'ltr',
    uiTranslated: true,
    contentStatus: 'ui_only_not_authored',
    contentPath: 'contentByLang.id (reserved; 0 authored files)',
    translationSourcePolicy: 'Translate directly from verified Arabic reference with standardized Islamic-psychology glossary.',
    humanReviewedArticles: 0,
    roadmapWave: 1,
    readinessNoteAr: 'الواجهة مترجمة فقط (0 مقالات). المخطط: الدفعة الأولى مع توحيد مصطلحات علم النفس الإسلامي.',
    readinessNoteEn: 'UI translated only (0 articles). Planned Wave 1 with standardized Islamic-psychology glossary.',
  },
  {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    dir: 'ltr',
    uiTranslated: true,
    contentStatus: 'ui_only_not_authored',
    contentPath: 'contentByLang.fr (reserved; 0 authored files)',
    translationSourcePolicy: 'Direct Arabic-anchored scholarly translation with cross-check against English clinical terminology.',
    humanReviewedArticles: 0,
    roadmapWave: 2,
    readinessNoteAr: 'الواجهة مترجمة فقط (0 مقالات). المخطط: الدفعة الثانية بعد اعتماد المسرد المرجعي الموحد.',
    readinessNoteEn: 'UI translated only (0 articles). Planned Wave 2 after unified terminology glossary sign-off.',
  },
  {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    dir: 'ltr',
    uiTranslated: true,
    contentStatus: 'ui_only_not_authored',
    contentPath: 'contentByLang.es (reserved; 0 authored files)',
    translationSourcePolicy: 'Direct Arabic-anchored scholarly translation with independent Spanish clinical/linguistic review.',
    humanReviewedArticles: 0,
    roadmapWave: 2,
    readinessNoteAr: 'الواجهة مترجمة فقط (0 مقالات). المخطط: الدفعة الثانية بمسار مراجعة مستقل.',
    readinessNoteEn: 'UI translated only (0 articles). Planned Wave 2 with independent Spanish review track.',
  },
  {
    code: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    dir: 'ltr',
    uiTranslated: true,
    contentStatus: 'ui_only_not_authored',
    contentPath: 'contentByLang.de (reserved; 0 authored files)',
    translationSourcePolicy: 'Direct Arabic-anchored scholarly translation respecting German academic/clinical nomenclature.',
    humanReviewedArticles: 0,
    roadmapWave: 3,
    readinessNoteAr: 'الواجهة مترجمة فقط (0 مقالات). المخطط: الدفعة الثالثة بمسار مراجعة أكاديمي مستقل.',
    readinessNoteEn: 'UI translated only (0 articles). Planned Wave 3 with independent academic review.',
  },
  {
    code: 'nl',
    nativeName: 'Nederlands',
    englishName: 'Dutch',
    dir: 'ltr',
    uiTranslated: true,
    contentStatus: 'ui_only_not_authored',
    contentPath: 'contentByLang.nl (reserved; 0 authored files)',
    translationSourcePolicy: 'Direct Arabic-anchored scholarly translation with Dutch linguistic/clinical review.',
    humanReviewedArticles: 0,
    roadmapWave: 3,
    readinessNoteAr: 'الواجهة مترجمة فقط (0 مقالات). المخطط: الدفعة الثالثة بمراجعة لغوية وسريرية مستقلة.',
    readinessNoteEn: 'UI translated only (0 articles). Planned Wave 3 with independent Dutch linguistic/clinical review.',
  },
  {
    code: 'it',
    nativeName: 'Italiano',
    englishName: 'Italian',
    dir: 'ltr',
    uiTranslated: true,
    contentStatus: 'ui_only_not_authored',
    contentPath: 'contentByLang.it (reserved; 0 authored files)',
    translationSourcePolicy: 'Direct Arabic-anchored scholarly translation with Italian linguistic/clinical review.',
    humanReviewedArticles: 0,
    roadmapWave: 3,
    readinessNoteAr: 'الواجهة مترجمة فقط (0 مقالات). المخطط: الدفعة الثالثة بمراجعة لغوية وسريرية مستقلة.',
    readinessNoteEn: 'UI translated only (0 articles). Planned Wave 3 with independent Italian linguistic/clinical review.',
  },
];

export const EDITORIAL_LIFECYCLE_POLICY_V39 = {
  version: '39.0.0',
  states: {
    planned: {
      labelAr: 'مخطَّط (planned)',
      meaningAr: 'موضوع محجوز في خريطة التصنيف ولم يبدأ تأليفه بعد.',
      publicLaunchImplied: false,
    },
    draft: {
      labelAr: 'مسودة (draft)',
      meaningAr: 'موضوع قيد التأليف أو يحتاج استكمالًا علميًا أو توثيقيًا محددًا ولا يجوز تركه بلا خطة معالجة.',
      publicLaunchImplied: false,
    },
    internal_editorial_published: {
      labelAr: 'منشور تحريريًا داخليًا (internal_editorial_published)',
      meaningAr: 'موضوع اجتاز دورة التأليف والفحص التحريري الداخلي (16 خطوة) ومعيار الجودة المرن؛ لا يعني إطلاقًا عامًا ولا اعتمادًا مؤسسيًا ولا مراجعة بشرية خارجية.',
      publicLaunchImplied: false,
    },
  },
  separateIndicators: [
    'internal_editorial_authoring_status',
    'encyclopedic_quality_compliance',
    'multilingual_content_completion',
    'human_specialist_review_status',
    'institutional_endorsement_status',
    'public_launch_readiness',
  ] as const,
  externalHumanReviewBlocksAppRuntime: false,
  externalHumanReviewRequiredBeforePublicLaunch: true,
  institutionalEndorsementClaimed: 'none' as const,
} as const;

export const PARENT_INTEGRATION_SCHEMA_V39 = {
  subEncyclopediaCode: 'ZAHED-PSY',
  parentProjectNameAr: 'موسوعة الزاهد الإسلامية الشاملة',
  parentProjectNameEn: 'Zahed Comprehensive Islamic Encyclopedia',
  schemaVersion: '39.0.0',
  namespacePrefixRecommended: 'PSY::',
  preserveImmutableKeys: [
    'article.id',
    'volume.id',
    'book.id',
    'reference.id',
    'crossLink.sourceId',
    'crossLink.targetId',
    'governance.sensitivityLevel',
    'governance.institutionalEndorsement',
    'audit.cycleCompletedAt',
  ] as const,
  verifiedExportFormat: 'zahed-human-psychology-taxonomy-v39.json',
  parentDbOrApiVerifiedInRepo: false,
} as const;
