import { ArticleBlueprint } from '../types/encyclopedia';

/**
 * Phase 7 Non-Destructive Structural Expansion for Volume I (Book M01.B02)
 *
 * Adds 3 genuinely missing core axes in "حقيقة الإنسان في الإسلام" without touching
 * or deleting any existing immutable ID in `volumesPart1.ts` or `taxonomyExpansion.ts`:
 * - M01.B02.C02.S01.A03: الاستخلاف وعمارة الأرض
 * - M01.B02.C02.S01.A04: معنى الفلاح والنجاح والسعادة بين الزهد والعمل
 * - M01.B02.C02.S01.A05: أثر البيئة والتربية والخبرة في تشكيل الإنسان
 */

export const PHASE7_EXPANSION_ARTICLES: ArticleBlueprint[] = [
  {
    id: 'M01.B02.C02.S01.A03',
    volumeId: 'M01',
    bookId: 'M01.B02',
    partCode: 'P01',
    chapterCode: 'C02',
    sectionCode: 'S01',
    order: 3,
    titleAr: 'الاستخلاف وعمارة الأرض',
    titleEn: 'Stewardship (Istikhlaf) & Constructing the Earth',
    summaryAr:
      'تحليل دور الإنسان المستخلَف في إعمار الأرض ورعاية الخلق (الإنسان والحيوان والبيئة) دون إفساد أو غرور مادي أو انعزال عن العمل.',
    summaryEn:
      'Examining human stewardship in building the earth and caring for people, animals, and environment without corruption or withdrawal from work.',
    sourceClasses: ['Q', 'S', 'T', 'I'],
    status: 'planned',
    role: 'foundational',
    referenceIds: ['REF-Q-001', 'REF-S-001', 'REF-Q-002', 'REF-T-010', 'REF-I-001'],
    relatedIds: ['M01.B02.C01.S01.A01', 'M01.B02.C01.S01.A04', 'M01.B02.C02.S01.A02'],
    tagsAr: ['الاستخلاف', 'عمارة الأرض', 'الرحمة', 'الزهد العملي', 'المسؤولية'],
    tagsEn: ['stewardship', 'istikhlaf', 'earth', 'mercy', 'responsibility'],
    keywordsAr: ['الاستخلاف', 'عمارة الأرض', 'الأمانة البيئية', 'إصلاح'],
    keywordsEn: ['khilafah', 'earth stewardship', 'environmental ethics'],
    createdAt: '2026-12-23',
    version: '7.0.0',
    updatedAt: '2026-12-23',
  },
  {
    id: 'M01.B02.C02.S01.A04',
    volumeId: 'M01',
    bookId: 'M01.B02',
    partCode: 'P01',
    chapterCode: 'C02',
    sectionCode: 'S01',
    order: 4,
    titleAr: 'معنى الفلاح والنجاح والسعادة بين الزهد والعمل',
    titleEn: 'Falah, Success & Happiness Between Zuhd and Action',
    summaryAr:
      'ضبط الفارق بين النجاح المادي السطحي والفلاح الشامل، وبيان أن الزهد تحرير للقلب من عبودية الدنيا لا تعطيل للسعي أو الإتقان.',
    summaryEn:
      'Distinguishing superficial material metrics from comprehensive falah, framing zuhd as inner freedom rather than passivity.',
    sourceClasses: ['Q', 'S', 'T', 'P', 'I'],
    status: 'planned',
    role: 'foundational',
    referenceIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-T-010', 'REF-P-015', 'REF-I-001'],
    relatedIds: ['M01.B02.C01.S01.A03', 'M01.B02.C01.S01.A07', 'M01.B02.C02.S01.A03'],
    tagsAr: ['الفلاح', 'السعادة', 'الزهد', 'العمل والإتقان', 'الرضا'],
    tagsEn: ['falah', 'happiness', 'zuhd', 'purpose', 'mastery'],
    keywordsAr: ['الفلاح', 'السعادة الحقيقية', 'الزهد', 'الطمأنينة'],
    keywordsEn: ['falah', 'wellbeing', 'zuhd', 'contentment'],
    createdAt: '2026-12-23',
    version: '7.0.0',
    updatedAt: '2026-12-23',
  },
  {
    id: 'M01.B02.C02.S01.A05',
    volumeId: 'M01',
    bookId: 'M01.B02',
    partCode: 'P01',
    chapterCode: 'C02',
    sectionCode: 'S01',
    order: 5,
    titleAr: 'أثر البيئة والتربية والخبرة في تشكيل الإنسان',
    titleEn: 'Environment, Upbringing & Experience in Shaping the Person',
    summaryAr:
      'تفاعل الاستعداد الفطري مع الأسرة والتعليم والثقافة والخبرات المبكرة دون انزلاق إلى الجبرية البيئية أو لوم الضحايا.',
    summaryEn:
      'Exploring interplay among innate fitrah, family care, culture, and life experience without environmental fatalism.',
    sourceClasses: ['Q', 'S', 'T', 'P', 'E', 'I'],
    status: 'planned',
    role: 'foundational',
    referenceIds: ['REF-Q-001', 'REF-S-001', 'REF-T-003', 'REF-T-014', 'REF-P-013', 'REF-P-014', 'REF-P-017', 'REF-E-001', 'REF-I-001'],
    relatedIds: ['M01.B02.C01.S01.A02', 'M01.B02.C01.S01.A04', 'M01.B05.C01.S01.A05'],
    tagsAr: ['البيئة', 'التربية', 'الخبرة', 'النمو', 'الفطرة'],
    tagsEn: ['environment', 'upbringing', 'experience', 'development', 'fitrah'],
    keywordsAr: ['البيئة والتربية', 'تشكيل الشخصية', 'التعلم الاجتماعي', 'التعلق'],
    keywordsEn: ['nurture', 'socialization', 'attachment', 'social learning'],
    createdAt: '2026-12-23',
    version: '7.0.0',
    updatedAt: '2026-12-23',
  },
];
