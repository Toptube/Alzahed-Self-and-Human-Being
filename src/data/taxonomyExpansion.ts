import {
  ArticleBlueprint,
  BookNode,
  EntryRole,
  OverlapMatrixEntry,
  SourceClass,
  StewardshipAxisItem,
} from '../types/encyclopedia';

export interface PartMappingEntry {
  partCode: string;
  titleAr: string;
  titleEn: string;
  bookIds: string[];
}

/**
 * Non-destructive Part (الباب) groupings across all 10 volumes and 51 books (49 existing + 2 new).
 * Keeps every existing Book ID and Article ID strictly unchanged.
 */
export const VOLUME_PARTS_MAP: Record<string, PartMappingEntry[]> = {
  M01: [
    { partCode: 'P01', titleAr: 'الباب الأول: المنهج وحقيقة الإنسان', titleEn: 'Part 1: Method & Human Reality', bookIds: ['M01.B01', 'M01.B02'] },
    { partCode: 'P02', titleAr: 'الباب الثاني: البنية الداخلية والوعي والتاريخ', titleEn: 'Part 2: Inner Faculties, Cognition & History', bookIds: ['M01.B03', 'M01.B04', 'M01.B05'] },
  ],
  M02: [
    { partCode: 'P01', titleAr: 'الباب الأول: النفس ودوافعها وعللها', titleEn: 'Part 1: Soul States, Drives & Ailments', bookIds: ['M02.B01', 'M02.B02', 'M02.B03'] },
    { partCode: 'P02', titleAr: 'الباب الثاني: منهج التزكية وأثر العبادة', titleEn: 'Part 2: Purification Method & Worship Impact', bookIds: ['M02.B04', 'M02.B05'] },
  ],
  M03: [
    { partCode: 'P01', titleAr: 'الباب الأول: الشخصية والتفكير والانفعال', titleEn: 'Part 1: Personality, Cognition & Emotion', bookIds: ['M03.B01', 'M03.B02', 'M03.B03'] },
    { partCode: 'P02', titleAr: 'الباب الثاني: الفراسة المنضبطة والهوية', titleEn: 'Part 2: Disciplined Insight & Identity', bookIds: ['M03.B04', 'M03.B05'] },
  ],
  M04: [
    { partCode: 'P01', titleAr: 'الباب الأول: مراحل النمو عبر العمر', titleEn: 'Part 1: Lifespan Development', bookIds: ['M04.B01', 'M04.B02', 'M04.B03'] },
    { partCode: 'P02', titleAr: 'الباب الثاني: التعلم وبناء الإنسان', titleEn: 'Part 2: Learning & Character Formation', bookIds: ['M04.B04', 'M04.B05'] },
  ],
  M05: [
    { partCode: 'P01', titleAr: 'الباب الأول: الوقاية واضطرابات القلق والمزاج والوسواس', titleEn: 'Part 1: Prevention, Anxiety, Mood & OCD', bookIds: ['M05.B01', 'M05.B02', 'M05.B03'] },
    { partCode: 'P02', titleAr: 'الباب الثاني: اضطرابات الشخصية والنماء والموضوعات الخاصة', titleEn: 'Part 2: Personality, Neurodevelopment & Special Topics', bookIds: ['M05.B04', 'M05.B05', 'M05.B06'] },
  ],
  M06: [
    { partCode: 'P01', titleAr: 'الباب الأول: التأصيل الفقهي والمدارس العلاجية', titleEn: 'Part 1: Ethics of Healing & Therapy Schools', bookIds: ['M06.B01', 'M06.B02'] },
    { partCode: 'P02', titleAr: 'الباب الثاني: مسارات التعامل والتكامل الطبي', titleEn: 'Part 2: Coping Paths & Clinical Integration', bookIds: ['M06.B03', 'M06.B04'] },
  ],
  M07: [
    { partCode: 'P01', titleAr: 'الباب الأول: الشراكة الزوجية وبناء العلاقة', titleEn: 'Part 1: Gender Respect & Marital Partnership', bookIds: ['M07.B01', 'M07.B02'] },
    { partCode: 'P02', titleAr: 'الباب الثاني: الوالدان والأبناء والأزمات الأسرية', titleEn: 'Part 2: Parents, Children & Family Crises', bookIds: ['M07.B03', 'M07.B04', 'M07.B05'] },
  ],
  M08: [
    { partCode: 'P01', titleAr: 'الباب الأول: العلاقات وأخلاق الفارس والتعايش', titleEn: 'Part 1: Relations, Knight Ethics & Coexistence', bookIds: ['M08.B01', 'M08.B02', 'M08.B03'] },
    { partCode: 'P02', titleAr: 'الباب الثاني: المجتمع المتصالح والرحمة بالخلق والبيئة', titleEn: 'Part 2: Reconciled Society, Mercy & Environment', bookIds: ['M08.B04', 'M08.B05', 'M08.B06'] },
  ],
  M09: [
    { partCode: 'P01', titleAr: 'الباب الأول: العمل والمال والاستهلاك', titleEn: 'Part 1: Work, Money & Responsible Consumption', bookIds: ['M09.B01', 'M09.B02'] },
    { partCode: 'P02', titleAr: 'الباب الثاني: التكنولوجيا والأزمات والاستدامة المعاصرة', titleEn: 'Part 2: Technology, Crises & Sustainability', bookIds: ['M09.B03', 'M09.B04', 'M09.B05'] },
  ],
  M10: [
    { partCode: 'P01', titleAr: 'الباب الأول: المعاجم والأعلام والمدارس', titleEn: 'Part 1: Lexicon, Heritage Figures & Schools', bookIds: ['M10.B01', 'M10.B02', 'M10.B03'] },
    { partCode: 'P02', titleAr: 'الباب الثاني: دليل المراجع والفهارس الموسوعية', titleEn: 'Part 2: Bibliography & Master Indices', bookIds: ['M10.B04', 'M10.B05'] },
  ],
};

/**
 * Default Chapter (C01) & Section (S01) labels for every existing book + extra chapters added below.
 */
export const CHAPTER_SECTION_LABELS: Record<string, { ar: string; en: string }> = {
  // Default C01 / S01 titles assigned per book if not overridden below
  'M01.B01.C01': { ar: 'الأصول المنهجية والمصادر', en: 'Methodological Foundations & Sources' },
  'M01.B02.C02': { ar: 'الجسد والكرامة وحقوق الإنسان الأصيلة', en: 'Body, Dignity & Inherent Human Rights' },
  'M01.B03.C02': { ar: 'تطبيقات الفروق الوظيفية ومنع الخلط', en: 'Functional Distinctions & Anti-Conflation' },
  'M02.B03.C02': { ar: 'التوازن بين الدنيا والآخرة وحماية القلب', en: 'Worldly Balance & Guarding the Heart' },
  'M02.B04.C02': { ar: 'التزكية مقابل المفاهيم النفسية الحديثة', en: 'Purification vs. Modern Psychological Terms' },
  'M03.B04.C02': { ar: 'نقد الادعاءات غير المثبتة في قراءة الشخصية', en: 'Critiquing Unproven Personality Claims' },
  'M04.B01.C02': { ar: 'علم نفس كبار السن والشيخوخة الكريمة', en: 'Psychology of Aging & Dignified Elder Life' },
  'M04.B05.C02': { ar: 'الرحمة في التربية وتكامل الأسرة والمدرسة', en: 'Mercy in Education & Home-School Partnership' },
  'M05.B02.C02': { ar: 'الأعراض والتأثيرات ودعم الأسرة في القلق والاكتئاب', en: 'Symptoms, Impacts & Family Support' },
  'M05.B03.C02': { ar: 'الدعم الأسري والتمييز السريري في الوسواس والصدمة', en: 'Family Support & Clinical Distinctions' },
  'M05.B05.C02': { ar: 'الفروق بين الاضطرابات النفسية والعصبية والنمائية', en: 'Psychiatric vs. Neurological vs. Developmental' },
  'M05.B06.C02': { ar: 'مسؤولية المجتمع والوقاية وتيسير طلب المساعدة', en: 'Civic Prevention & Help-Seeking Access' },
  'M06.B01.C02': { ar: 'التمييز الرباعي بين الدوائر العلاجية وحقوق المريض', en: 'Four Care Domains & Patient Rights' },
  'M06.B04.C02': { ar: 'حوكمة الإحالة وحدود التدخل غير المتخصص', en: 'Referral Governance & Scope Limits' },
  'M07.B02.C02': { ar: 'الاحتياجات المتبادلة والرحمة داخل الزواج', en: 'Reciprocal Needs & Mercy in Marriage' },
  'M07.B05.C02': { ar: 'الإصلاح الآمن وحماية الكبار والصغار', en: 'Safe Mediation & Protecting Vulnerable Members' },
  'M08.B02.C02': { ar: 'المنهج التساعي لدراسة أخلاق الفارس وتطبيقاتها', en: 'Nine-Dimension Study of Knightly Ethics' },
  'M08.B03.C02': { ar: 'الرحمة بالمخالف وحماية الفضاء المشترك', en: 'Mercy Toward Dissenters & Shared Civic Space' },
  'M08.B06.C01': { ar: 'الرفق بالحيوان وحقوق المخلوقات', en: 'Kindness to Animals & Creature Rights' },
  'M08.B06.C02': { ar: 'البيئة والاستخلاف والأمانة تجاه الحياة', en: 'Environment, Stewardship & Responsibility' },
  'M08.B06.C03': { ar: 'الرحمة بالضعيف وجبر الخاطر وأثر القسوة', en: 'Mercy to the Vulnerable & Cost of Cruelty' },
  'M09.B02.C02': { ar: 'الاستهلاك الواعي والديون وضغوط الأمان المالي', en: 'Mindful Consumption, Debt & Security' },
  'M09.B05.C01': { ar: 'العمل الرقمي المعاصر والأمانة المهنية', en: 'Remote Digital Work & Integrity' },
  'M09.B05.C02': { ar: 'أخلاقيات الذكاء الاصطناعي والاستدامة', en: 'AI Ethics & Ecological Sustainability' },
};

function makeExpandedArticle(
  volumeId: string,
  bookId: string,
  chapterCode: string,
  sectionCode: string,
  order: number,
  titleAr: string,
  titleEn: string,
  summaryAr: string,
  summaryEn: string,
  sourceClasses: SourceClass[],
  role: EntryRole,
  keywordsAr: string[],
  keywordsEn: string[],
  relatedIds: string[] = [],
  referenceIds: string[] = [],
  needsExpansion = false
): ArticleBlueprint {
  const id = `${bookId}.${chapterCode}.${sectionCode}.A${String(order).padStart(2, '0')}`;
  return {
    id,
    volumeId,
    bookId,
    parentId: `${bookId}.${chapterCode}.${sectionCode}`,
    chapterCode,
    sectionCode,
    order,
    titleAr,
    titleEn,
    summaryAr,
    summaryEn,
    sourceClasses,
    status: 'planned',
    reviewStatus: 'not_started',
    verificationStatus: 'structural_only',
    role,
    needsExpansion,
    referenceIds,
    relatedIds,
    hasFullSample: false,
    tagsAr: keywordsAr.slice(0, 2),
    tagsEn: keywordsEn.slice(0, 2),
    keywordsAr,
    keywordsEn,
    createdAt: '2026-12-23',
    version: '0.2.0',
    updatedAt: '2026-12-23',
  };
}

/**
 * Brand-new Books added non-destructively (new IDs M08.B06 and M09.B05).
 */
export const EXTRA_BOOKS: BookNode[] = [
  {
    id: 'M08.B06',
    volumeId: 'M08',
    order: 6,
    titleAr: 'الرحمة بالخلق والحيوان والبيئة والاستخلاف',
    titleEn: 'Mercy Toward Creation, Animals, Environment & Stewardship',
    purposeAr:
      'تأصيل محور الإنسان والرحمة والمسؤولية تجاه الحياة: الرفق بالحيوان وحماية البيئة والاستخلاف وجبر الخواطر وحقوق الضعفاء وأثر القسوة على العمران.',
    purposeEn:
      'Anchors the core axis of mercy and stewardship: animal welfare, environmental ethics, trustee accountability, consolation, and the civic cost of cruelty.',
    articles: [
      makeExpandedArticle(
        'M08', 'M08.B06', 'C01', 'S01', 1,
        'الرحمة بالحيوان وأصلها الشرعي والأخلاقي',
        'Mercy Toward Animals: Scriptural & Ethical Basis',
        'تأصيل حرمة إيذاء الحيوان وواجب الإطعام والرعاية بوصفه اختبارًا للرحمة الإنسانية.',
        'Grounds prohibition of animal cruelty and duty of care as a measure of human mercy.',
        ['Q', 'S', 'I'], 'foundational',
        ['الرحمة', 'الرفق بالحيوان', 'المخلوقات'], ['mercy', 'animal welfare', 'ethics'],
        ['M08.B02.C01.S01.A06', 'M01.B02.C01.S01.A01'], ['REF-Q-001', 'REF-S-001', 'REF-S-002']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C01', 'S01', 2,
        'حقوق الحيوان ومسؤولية الإنسان في الرعاية المعاصرة',
        'Animal Rights & Human Duty in Modern Life',
        'تطبيق الرفق في تربية الحيوانات الأليفة والمزارع والبحث العلمي ومنع القسوة أو الإهمال.',
        'Applies humane standards in pet care, agriculture, and research while preventing neglect.',
        ['S', 'E', 'I'], 'applied',
        ['حقوق الحيوان', 'الإهمال', 'الرعاية'], ['animal rights', 'care', 'responsibility'],
        ['M08.B06.C01.S01.A01'], ['REF-S-001', 'REF-S-002']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C01', 'S01', 3,
        'الأثر النفسي والاجتماعي للقسوة على الحيوان والضعيف',
        'Psychological & Social Impact of Cruelty',
        'قراءة الأدلة السلوكية على ارتباط التبلّد والقسوة تجاه المخلوقات الضعيفة بالعنف المجتمعي.',
        'Examines behavioral evidence linking cruelty toward vulnerable creatures with social aggression.',
        ['P', 'E', 'I'], 'applied',
        ['القسوة', 'العنف', 'التعاطف'], ['cruelty', 'empathy', 'violence'],
        ['M02.B03.C01.S01.A11', 'M08.B04.C01.S01.A04'], ['REF-I-001']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C01', 'S01', 4,
        'تربية الأبناء على الرفق بالمخلوقات وتنمية التعاطف',
        'Teaching Children Compassion Toward Living Beings',
        'برامج تربوية أسرية ومدرسية لغرس الرحمة العملية بالحيوان والنبات والإنسان.',
        'Practical family and school guidance cultivating active empathy in childhood.',
        ['E', 'S', 'I'], 'applied',
        ['التربية', 'الرحمة', 'الأطفال'], ['parenting', 'compassion', 'children'],
        ['M04.B05.C01.S01.A03', 'M08.B06.C01.S01.A01'], ['REF-S-001']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C02', 'S01', 1,
        'الاستخلاف والأمانة والمسؤولية تجاه الحياة',
        'Stewardship (Istikhlaf) & Accountability for Life',
        'الإنسان مؤتمن على الأرض لا مالك مطلق يفسد مواردها باسم المنفعة العاجلة.',
        'Frames humanity as accountable trustee rather than unconstrained exploiter of earth.',
        ['Q', 'S', 'I'], 'foundational',
        ['الاستخلاف', 'الأمانة', 'البيئة'], ['stewardship', 'trust', 'creation'],
        ['M01.B02.C01.S01.A01', 'M09.B02.C01.S01.A05'], ['REF-Q-001', 'REF-I-001']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C02', 'S01', 2,
        'حماية الماء والهواء والغطاء النباتي من منظور أخلاقي',
        'Ethics of Protecting Water, Air & Flora',
        'مسؤولية منع التلوث والإسراف والفساد في الأرض وربط ذلك بقيمة الأمانة.',
        'Ethical duty against pollution, water waste, and ecological degradation.',
        ['Q', 'S', 'E'], 'applied',
        ['البيئة', 'الماء', 'التلوث'], ['environment', 'water', 'ecology'],
        ['M08.B06.C02.S01.A01', 'M09.B02.C01.S01.A06'], ['REF-Q-001', 'REF-S-001']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C02', 'S01', 3,
        'الاستهلاك المسؤول وأثر التبذير في البيئة والنفس',
        'Responsible Consumption & Ecological Psychology',
        'ربط القناعة والزهد الإيجابي بتقليل الهدر الغذائي والاستنزاف الاستهلاكي.',
        'Connects positive Zuhd and contentment to reduced waste and sustainable habits.',
        ['Q', 'P', 'E'], 'applied',
        ['الاستهلاك', 'التبذير', 'الزهد'], ['consumption', 'waste', 'zuhd'],
        ['M09.B02.C01.S01.A05', 'M09.B02.C01.S01.A06'], ['REF-Q-001']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C02', 'S01', 4,
        'علاقة الإنسان بالطبيعة وأثرها في الصحة النفسية',
        'Nature Contact & Psychological Well-Being',
        'الأدلة العلمية حول دور الطبيعة والهدوء والتأمل في خفض التوتر وتحسين المزاج.',
        'Evidence on natural environments supporting stress reduction and emotional balance.',
        ['P', 'Q'], 'applied',
        ['الطبيعة', 'السكينة', 'الصحة النفسية'], ['nature', 'restoration', 'mental health'],
        ['M05.B01.C01.S01.A05'], ['REF-Q-001']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C03', 'S01', 1,
        'كرامة الإنسان والرفق بالضعيف والمحتاج',
        'Human Dignity & Care for the Vulnerable',
        'مسؤولية حماية الأيتام والفقراء وذوي الإعاقة والمهمشين وصون كرامتهم دون منّة.',
        'Protecting orphans, the poor, and persons with disabilities with dignity.',
        ['Q', 'S', 'E'], 'applied',
        ['الضعيف', 'الكرامة', 'التكافل'], ['vulnerable', 'dignity', 'care'],
        ['M01.B02.C01.S01.A01', 'M08.B05.C01.S01.A01'], ['REF-Q-001', 'REF-S-001']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C03', 'S01', 2,
        'جبر الخاطر ومراعاة المشاعر كقيمة اجتماعية فاعلة',
        'Emotional Consolation & Thoughtfulness in Public Life',
        'تفصيل التطبيقات النفسية والاجتماعية للكلمة الطيبة ومراعاة مواضع الكسر الإنساني.',
        'Social and psychological fruits of considerate speech and gentle presence.',
        ['S', 'P', 'I'], 'applied',
        ['جبر الخاطر', 'المشاعر', 'الرحمة'], ['consolation', 'empathy', 'mercy'],
        ['M08.B05.C01.S01.A03'], ['REF-S-001']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C03', 'S01', 3,
        'حقوق الأطفال وكبار السن في الفضاء العام',
        'Rights of Children & Elders in Public Spaces',
        'بيئة عمرانية واجتماعية آمنة تحفظ ضعف الصغير وشيبة الكبير وتمنع الإقصاء.',
        'Designing inclusive civic environments honoring both children and elders.',
        ['Q', 'S', 'E'], 'applied',
        ['الأطفال', 'كبار السن', 'الحقوق'], ['children', 'elders', 'public rights'],
        ['M04.B01.C01.S01.A09', 'M07.B03.C01.S01.A08'], ['REF-S-001']
      ),
      makeExpandedArticle(
        'M08', 'M08.B06', 'C03', 'S01', 4,
        'أثر القسوة والظلم والإهمال والاستغلال على الفرد والمجتمع',
        'Individual & Societal Toll of Cruelty, Injustice & Neglect',
        'تحليل نفسي واجتماعي شامل لتكلفة الظلم اليومي على الثقة العامة والصحة النفسية.',
        'Comprehensive review of how chronic injustice and neglect fracture trust and health.',
        ['Q', 'P', 'E', 'I'], 'applied',
        ['الظلم', 'القسوة', 'الاستغلال'], ['injustice', 'cruelty', 'neglect'],
        ['M08.B04.C01.S01.A04', 'M08.B05.C01.S01.A04'], ['REF-Q-001', 'REF-I-001']
      ),
    ],
  },
  {
    id: 'M09.B05',
    volumeId: 'M09',
    order: 5,
    titleAr: 'العمل الرقمي المعاصر والأمانة والاستدامة',
    titleEn: 'Contemporary Digital Work, AI Ethics & Sustainability',
    purposeAr:
      'تغطية التحولات السريعة في العمل عن بعد، والاقتصاد الرقمي، وأخلاقيات الذكاء الاصطناعي، وضغوط الديون، وأثر الإنتاج والاستهلاك على البيئة.',
    purposeEn:
      'Covers remote work, digital economics, AI ethics, debt stress, and ecological accountability in production and work.',
    articles: [
      makeExpandedArticle(
        'M09', 'M09.B05', 'C01', 'S01', 1,
        'العمل عن بعد وتوازن الحدود بين البيت والوظيفة',
        'Remote Work & Home-Office Boundaries',
        'آليات منع تآكل الحياة الأسرية والاستنزاف النفسي عند غياب الفصل المكاني والزمني.',
        'Preventing burnout and family erosion when work and home share one space.',
        ['P', 'E'], 'applied',
        ['العمل عن بعد', 'الحدود', 'الاحتراق'], ['remote work', 'boundaries', 'burnout'],
        ['M09.B01.C01.S01.A05', 'M09.B01.C01.S01.A06'], ['REF-I-001']
      ),
      makeExpandedArticle(
        'M09', 'M09.B05', 'C01', 'S01', 2,
        'التحول المهني وتعلم المهارات والتكيف مع التغيير',
        'Career Transitions & Lifelong Learning',
        'بناء مرونة نفسية ومهنية عند تبدل متطلبات السوق واندثار بعض الوظائف.',
        'Building psychological and skill adaptability amid shifting labor markets.',
        ['P', 'E'], 'applied',
        ['التحول المهني', 'المرونة', 'التعلم'], ['career', 'adaptability', 'learning'],
        ['M09.B04.C01.S01.A02'], ['REF-I-001']
      ),
      makeExpandedArticle(
        'M09', 'M09.B05', 'C01', 'S01', 3,
        'الأمانة والصدق في الاقتصاد الرقمي والعمل الحر',
        'Honesty & Trust in the Digital & Gig Economy',
        'ضوابط العقود والشفافية وحقوق الملكية الفكرية وعدم التضليل في الإعلانات والتقييمات.',
        'Fair contracts, intellectual property, and honest marketing in digital commerce.',
        ['Q', 'S', 'I'], 'applied',
        ['الاقتصاد الرقمي', 'الأمانة', 'الملكية'], ['digital economy', 'honesty', 'trust'],
        ['M08.B02.C01.S01.A02', 'M09.B01.C01.S01.A08'], ['REF-Q-001', 'REF-S-001']
      ),
      makeExpandedArticle(
        'M09', 'M09.B05', 'C01', 'S01', 4,
        'اقتصاد الانتباه وأثر الخوارزميات في الإرادة والقرار',
        'Attention Economy & Algorithmic Influence on Choice',
        'كيف تؤثر التوصيات الآلية والإشعارات في القلق والشراء والانقسام الاجتماعي.',
        'How recommendation loops steer anxiety, spending, and polarization.',
        ['P', 'E', 'I'], 'applied',
        ['اقتصاد الانتباه', 'الخوارزميات', 'الانتباه'], ['attention', 'algorithms', 'decision'],
        ['M09.B03.C01.S01.A08', 'M01.B04.C01.S01.A03'], ['REF-I-001']
      ),
      makeExpandedArticle(
        'M09', 'M09.B05', 'C02', 'S01', 1,
        'المسؤولية الأخلاقية في تصميم واستخدام الذكاء الاصطناعي',
        'Ethical Accountability in AI Design & Use',
        'عدم إلقاء المسؤولية البشرية على الآلة وصيانة الكرامة والصدق والخصوصية.',
        'Keeping human moral accountability central while upholding truth and privacy.',
        ['Q', 'P', 'I'], 'applied',
        ['الذكاء الاصطناعي', 'الأخلاق', 'المسؤولية'], ['AI ethics', 'accountability', 'privacy'],
        ['M09.B03.C01.S01.A04', 'M09.B03.C01.S01.A07'], ['REF-I-001']
      ),
      makeExpandedArticle(
        'M09', 'M09.B05', 'C02', 'S01', 2,
        'الاعتماد الذهني المفرط على التقنية وأثره في التفكير والذاكرة',
        'Cognitive Offloading & Deep Thinking Risks',
        'الموازنة بين الاستعانة الذكية بالأدوات الرقمية وحماية ملكة النقد والتدبر الشخصي.',
        'Balancing helpful tools with maintaining personal critical thought and memory.',
        ['P', 'E'], 'applied',
        ['التفكير النقدي', 'الذاكرة', 'التقنية'], ['cognitive offloading', 'memory', 'AI'],
        ['M01.B04.C01.S01.A04', 'M03.B02.C01.S01.A02'], ['REF-I-001']
      ),
      makeExpandedArticle(
        'M09', 'M09.B05', 'C02', 'S01', 3,
        'الأمان المالي والتخطيط الواقعي والوقاية من ضغوط الديون',
        'Financial Literacy & Managing Debt Stress',
        'الأثر النفسي والأسري للديون الاستهلاكية واستراتيجيات التعافي المالي المنضبط.',
        'Emotional toll of consumer debt and disciplined paths to stability.',
        ['P', 'Q', 'I'], 'applied',
        ['الديون', 'الأمان المالي', 'القناعة'], ['debt', 'financial stress', 'planning'],
        ['M09.B02.C01.S01.A02', 'M09.B04.C01.S01.A03'], ['REF-Q-001']
      ),
      makeExpandedArticle(
        'M09', 'M09.B05', 'C02', 'S01', 4,
        'أخلاق الإنتاج والمسؤولية البيئية للمؤسسات والأفراد',
        'Production Ethics & Institutional Stewardship',
        'رفض الاستغلال وتلويث الموارد باسم الربح، ودور العدالة التنظيمية والاستدامة.',
        'Rejecting labor exploitation and pollution for short-term profit.',
        ['Q', 'E', 'I'], 'applied',
        ['الاستدامة', 'الإنتاج', 'العدالة'], ['sustainability', 'production', 'ethics'],
        ['M08.B06.C02.S01.A01', 'M09.B01.C01.S01.A07'], ['REF-Q-001']
      ),
    ],
  },
];

/**
 * Additional multi-chapter entries appended NON-DESTRUCTIVELY inside existing Books
 * using NEW chapter codes (C02) so ZERO existing C01.S01.Axx IDs are touched or renumbered!
 */
export const ADDITIONAL_CHAPTER_ARTICLES: ArticleBlueprint[] = [
  // M01.B02.C02 — Body, Dignity & Inherent Human Rights
  makeExpandedArticle(
    'M01', 'M01.B02', 'C02', 'S01', 1,
    'الجسد الإنساني وعلاقته المتكاملة بالنفس والعقل',
    'The Human Body in Relation to Soul & Mind',
    'توضيح أثر الصحة الجسدية والنوم والغذاء والحركة في الوعي والمزاج والتكليف.',
    'Shows how sleep, nutrition, and somatic health interact with mood and awareness.',
    ['Q', 'P', 'T'], 'foundational',
    ['الجسد', 'النفس', 'العقل'], ['body', 'mind-body', 'health'],
    ['M01.B03.C01.S01.A01', 'M05.B01.C01.S01.A05'], ['REF-Q-001', 'REF-T-002']
  ),
  makeExpandedArticle(
    'M01', 'M01.B02', 'C02', 'S01', 2,
    'كرامة الإنسان وحقوقه الأصيلة في الفكر الإسلامي',
    'Inherent Human Dignity & Core Rights',
    'تأصيل الحقوق الخمسة وكرامة كل إنسان دون تمييز ديني أو عرقي أو طبقي.',
    'Grounds universal rights and dignity regardless of faith, race, or class.',
    ['Q', 'S', 'I'], 'foundational',
    ['الكرامة', 'الحقوق', 'الإنسان'], ['dignity', 'human rights', 'equality'],
    ['M08.B06.C03.S01.A01', 'M08.B03.C01.S01.A02'], ['REF-Q-001', 'REF-S-001']
  ),

  // M01.B03.C02 — Anti-Conflation
  makeExpandedArticle(
    'M01', 'M01.B03', 'C02', 'S01', 1,
    'خريطة الأخطاء الشائعة في إسقاط المصطلحات الحديثة على التراث',
    'Common Errors When Projecting Modern Terms onto Heritage',
    'قائمة تطبيقية تمنع المماثلة الحرفية المتعسفة بين النصوص الشرعية ونماذج فرويد أو علم الأعصاب.',
    'Prevents forced 1-to-1 equations between scripture and psychoanalysis or neuroscience.',
    ['T', 'P', 'I'], 'reference',
    ['المقارنة', 'المصطلحات', 'النقد'], ['methodology', 'comparison', 'terms'],
    ['M01.B03.C01.S01.A06', 'M10.B01.C01.S01.A07'], ['REF-I-001']
  ),

  // M02.B03.C02 — Balance of Dunya & Akhira
  makeExpandedArticle(
    'M02', 'M02.B03', 'C02', 'S01', 1,
    'التوازن بين متطلبات الدنيا والآخرة في صحة القلب',
    'Balancing Worldly & Spiritual Life for Heart Health',
    'تصحيح الانحرافين: التعلق المفرط المرهق أو الرهبنة المنعزلة، وتأسيس الزهد الفاعل.',
    'Corrects both anxious materialism and passive withdrawal via active Zuhd.',
    ['Q', 'S', 'I'], 'foundational',
    ['الدنيا', 'الآخرة', 'التوازن'], ['balance', 'zuhd', 'heart'],
    ['M02.B03.C01.S01.A12', 'M09.B02.C01.S01.A01'], ['REF-Q-001', 'REF-S-001']
  ),

  // M02.B04.C02 — Purification vs Modern Terms
  makeExpandedArticle(
    'M02', 'M02.B04', 'C02', 'S01', 1,
    'الفروق الدقيقة بين المحاسبة والرضا وبين المصطلحات النفسية الحديثة',
    'Self-Accountability & Contentment vs. Modern Constructs',
    'مقارنة منهجية بين التزكية الشرعية ومفاهيم مثل اليقظة الذهنية وتنظيم الذات وتقدير الذات.',
    'Compares classical purification carefully against mindfulness and self-regulation.',
    ['T', 'P', 'I'], 'reference',
    ['التزكية', 'اليقظة الذهنية', 'تنظيم الذات'], ['purification', 'mindfulness', 'self-regulation'],
    ['M02.B04.C01.S01.A04', 'M06.B02.C01.S01.A05'], ['REF-I-001']
  ),

  // M03.B04.C02 — Critiquing Pseudoscience
  makeExpandedArticle(
    'M03', 'M03.B04', 'C02', 'S01', 1,
    'نقد الادعاءات غير المثبتة حول قراءة الشخصية من الملامح والأسماء',
    'Critiquing Unproven Claims of Reading Character from Faces or Names',
    'رفض التنجيم والأبراج وقراءة الكف والوجوه بوصفها ادعاءات بلا دليل علمي ولا شرعي.',
    'Refutes astrology, physiognomy, and name-reading as lacking evidence and validity.',
    ['Q', 'P', 'I'], 'reference',
    ['الخرافة', 'الأبراج', 'الفراسة'], ['pseudoscience', 'astrology', 'firasah'],
    ['M03.B04.C01.S01.A02', 'M03.B04.C01.S01.A06'], ['REF-Q-001', 'REF-I-001']
  ),
  makeExpandedArticle(
    'M03', 'M03.B04', 'C02', 'S01', 2,
    'حدود اختبارات الشخصية الشائعة ومخاطر القولبة',
    'Limits of Popular Personality Tests & Labeling Risks',
    'تمييز الأدوات العلمية المعتبرة عن الاختبارات التجارية الرائجة ورفض حصر الإنسان في نمط جامد.',
    'Separates validated psychometrics from viral quizzes and resists rigid labeling.',
    ['P', 'I'], 'reference',
    ['اختبارات الشخصية', 'القولبة', 'القياس'], ['personality tests', 'labeling', 'validity'],
    ['M03.B01.C01.S01.A01', 'M03.B04.C01.S01.A08'], ['REF-I-001']
  ),

  // M04.B01.C02 — Psychology of Aging
  makeExpandedArticle(
    'M04', 'M04.B01', 'C02', 'S01', 1,
    'الاحتياجات النفسية والاجتماعية لكبار السن ومكانتهم',
    'Psychological & Social Needs of Older Adults',
    'معالجة الشعور بالوحدة وفقد الدور والاستقلال وصيانة كرامة المسن في الأسرة والمجتمع.',
    'Addresses loneliness, loss of role, autonomy, and dignity in later life.',
    ['Q', 'S', 'P'], 'applied',
    ['كبار السن', 'الشيخوخة', 'الكرامة'], ['elders', 'aging', 'loneliness'],
    ['M04.B01.C01.S01.A09', 'M07.B03.C01.S01.A08'], ['REF-Q-001', 'REF-S-001']
  ),

  // M04.B05.C02 — Mercy in Education & School-Home
  makeExpandedArticle(
    'M04', 'M04.B05', 'C02', 'S01', 1,
    'الرحمة في التربية كأصل يسبق التأديب والحزم',
    'Mercy as the Foundation of Education & Discipline',
    'تطبيق عملي للرحمة في البيت والمدرسة يمنع القسوة المولدة للخوف أو التمرد.',
    'Practical application of compassion in home and classroom before discipline.',
    ['S', 'E', 'P'], 'applied',
    ['الرحمة', 'التربية', 'التأديب'], ['mercy', 'education', 'discipline'],
    ['M04.B05.C01.S01.A09', 'M08.B02.C01.S01.A06'], ['REF-S-001']
  ),
  makeExpandedArticle(
    'M04', 'M04.B05', 'C02', 'S01', 2,
    'التكامل بين الأسرة والمدرسة والمجتمع في بناء الناشئ',
    'Home, School & Community Partnership',
    'بناء جسر تواصل يحمي الطالب من تضارب القيم ويدعم الفروق الفردية.',
    'Aligning home, school, and community support around healthy child growth.',
    ['E', 'I'], 'applied',
    ['الأسرة', 'المدرسة', 'الشراكة'], ['home-school', 'education', 'partnership'],
    ['M04.B04.C01.S01.A06'], ['REF-I-001']
  ),

  // M05.B02.C02 — Family Support & Symptoms (Anxiety/Mood)
  makeExpandedArticle(
    'M05', 'M05.B02', 'C02', 'S01', 1,
    'احتياجات المصاب بالاكتئاب والقلق ودور الأسرة الداعم',
    'Needs of Patients & Family Support in Anxiety & Depression',
    'كيف تتحدث الأسرة برحمة ووعي وتساعد المريض على الالتزام بالعلاج دون لوم أو تبسيط سطحي.',
    'Guides families toward supportive dialogue without blame or dismissive platitudes.',
    ['P', 'E', 'I'], 'applied',
    ['الدعم الأسري', 'الاكتئاب', 'القلق'], ['family support', 'depression', 'anxiety'],
    ['M05.B02.C01.S01.A04', 'M06.B04.C01.S01.A03'], ['REF-P-001', 'REF-P-002'], true
  ),

  // M05.B03.C02 — OCD & Trauma Clinical Distinctions
  makeExpandedArticle(
    'M05', 'M05.B03', 'C02', 'S01', 1,
    'الأخطاء الأسرية الشائعة في التعامل مع الوسواس القهري والصدمة',
    'Common Family Pitfalls in OCD & Trauma Support',
    'لماذا تزيد الطمأنة القهرية أو إجبار المصاب على تذكر الصدمة من معاناته.',
    'Explains why reassurance loops and forced recounting can worsen distress.',
    ['P', 'I'], 'applied',
    ['الوسواس', 'الصدمة', 'الأسرة'], ['OCD', 'trauma', 'caregiving'],
    ['M05.B03.C01.S01.A01', 'M06.B03.C01.S01.A04'], ['REF-P-001', 'REF-P-002'], true
  ),

  // M05.B05.C02 — Psychiatric vs Neurological vs Developmental
  makeExpandedArticle(
    'M05', 'M05.B05', 'C02', 'S01', 1,
    'الفروق بين الاضطرابات النفسية والعصبية والنمائية',
    'Distinguishing Psychiatric, Neurological & Neurodevelopmental Conditions',
    'دليل توعوي مبسط يمنع الخلط التشخيصي ويوجه الأسرة إلى التخصص الطبي الصحيح.',
    'Accessible map preventing diagnostic confusion and guiding timely referrals.',
    ['P', 'I'], 'reference',
    ['عصبي', 'نمائي', 'نفسي'], ['neurological', 'developmental', 'psychiatric'],
    ['M05.B05.C01.S01.A01', 'M05.B05.C01.S01.A02'], ['REF-P-001', 'REF-P-002']
  ),

  // M05.B06.C02 — Civic Prevention & Help-Seeking Access
  makeExpandedArticle(
    'M05', 'M05.B06', 'C02', 'S01', 1,
    'مناهضة وصمة المرض النفسي ومسؤولية المجتمع في تيسير العلاج',
    'Reducing Stigma & Enabling Access to Mental Health Care',
    'أثر اللغة المحترمة والخطاب المتوازن في تشجيع الناس على طلب المساعدة مبكرًا.',
    'How dignified language and community awareness encourage early care.',
    ['P', 'E', 'I'], 'applied',
    ['الوصمة', 'التوعية', 'طلب المساعدة'], ['stigma', 'awareness', 'access'],
    ['M05.B01.C01.S01.A07', 'M06.B04.C01.S01.A04'], ['REF-P-002', 'REF-I-001']
  ),

  // M06.B01.C02 — Four Domains & Patient Rights
  makeExpandedArticle(
    'M06', 'M06.B01', 'C02', 'S01', 1,
    'المصفوفة العملية للفصل بين التزكية والإرشاد والعلاج والطب',
    'Matrix Separating Spiritual Care, Counseling, Therapy & Medicine',
    'دليل مرجعي يحدد نطاق كل دائرة وتخصصها ومتى تتكامل الدوائر الأربع دون تداخل.',
    'Reference guide mapping scope, competence, and healthy overlap across four care tiers.',
    ['I', 'P', 'T'], 'reference',
    ['التزكية', 'الإرشاد', 'العلاج النفسي', 'الطب'], ['care domains', 'boundaries', 'ethics'],
    ['M06.B04.C01.S01.A08', 'M06.B01.C01.S01.A04'], ['REF-I-001', 'REF-P-001']
  ),
  makeExpandedArticle(
    'M06', 'M06.B01', 'C02', 'S01', 2,
    'حقوق المريض النفسي في الكرامة والسرية والموافقة المستنيرة',
    'Patient Rights: Dignity, Confidentiality & Informed Consent',
    'حماية خصوصية المريض وملفه الطبي ومنع التشهير أو الإكراه غير المشروع.',
    'Protects privacy, medical records, and informed consent against exploitation.',
    ['P', 'I'], 'reference',
    ['حقوق المريض', 'السرية', 'الخصوصية'], ['patient rights', 'privacy', 'consent'],
    ['M06.B01.C01.S01.A07', 'M08.B02.C01.S01.A08'], ['REF-I-001']
  ),

  // M06.B04.C02 — Referral Governance
  makeExpandedArticle(
    'M06', 'M06.B04', 'C02', 'S01', 1,
    'مؤشرات الإحالة العاجلة للرعاية الطبية والوقاية من الخطر',
    'Urgent Referral Thresholds & Safety Protocols',
    'علامات الخطر الحاد التي توجب التحويل الفوري للطبيب أو الطوارئ لا الاكتفاء بالنصح.',
    'Red-flag indicators requiring immediate clinical or emergency care.',
    ['P', 'I'], 'reference',
    ['إحالة عاجلة', 'السلامة', 'الطوارئ'], ['urgent referral', 'safety', 'crisis'],
    ['M05.B06.C01.S01.A05', 'M06.B04.C01.S01.A07'], ['REF-P-002', 'REF-I-001']
  ),

  // M07.B02.C02 — Reciprocal Needs & Mercy in Marriage
  makeExpandedArticle(
    'M07', 'M07.B02', 'C02', 'S01', 1,
    'الرحمة بين الزوجين وتوازن المنظورين في الحياة اليومية',
    'Mercy in Marriage: Balanced Perspectives of Both Spouses',
    'قراءة عادلة لاحتياجات الزوج والزوجة ومخاطر التحميل أحادي الطرف للمسؤولية.',
    'Examines reciprocal duties fairly rather than framing marriage from one side only.',
    ['Q', 'S', 'P'], 'applied',
    ['الرحمة', 'الزواج', 'الإنصاف'], ['marriage', 'mercy', 'reciprocity'],
    ['M07.B02.C01.S01.A04', 'M08.B02.C01.S01.A06'], ['REF-Q-001', 'REF-S-001']
  ),

  // M07.B05.C02 — Safe Mediation & Protecting Vulnerable Members
  makeExpandedArticle(
    'M07', 'M07.B05', 'C02', 'S01', 1,
    'الوساطة والإصلاح الأسري العادل ومتى تكون غير مناسبة',
    'Fair Family Mediation & When It Is Unsafe',
    'قواعد التحكيم المنصف وموانعه القاطعة في حالات العنف أو التهديد أو الإيذاء.',
    'Standards for equitable mediation and clear exclusions in abuse scenarios.',
    ['Q', 'P', 'I'], 'applied',
    ['الإصلاح', 'الوساطة', 'العنف الأسري'], ['mediation', 'safety', 'abuse'],
    ['M07.B05.C01.S01.A03', 'M08.B05.C01.S01.A07'], ['REF-Q-001', 'REF-I-001']
  ),

  // M08.B02.C02 — Nine-Dimension Study Frame for Knight Ethics
  makeExpandedArticle(
    'M08', 'M08.B02', 'C02', 'S01', 1,
    'منهج دراسة كل صفة من أخلاق الفارس وتطبيقاتها التسعة',
    'Nine-Dimension Framework for Studying Knightly Ethics',
    'قالب تحليلي موحد يدرس المعنى والأصل الشرعي والأثر النفسي والسلوكي والأسري والمهني والمجتمعي وأثر الغياب والتنمية.',
    'Unified template covering meaning, scripture, psychology, behavior, family, work, society, absence toll, and training.',
    ['I', 'Q', 'S', 'P'], 'reference',
    ['أخلاق الفارس', 'المنهج', 'التطبيق'], ['knight ethics', 'framework', 'practice'],
    ['M08.B02.C01.S01.A01'], ['REF-I-001']
  ),

  // M08.B03.C02 — Mercy Toward Dissenters & Shared Civic Space
  makeExpandedArticle(
    'M08', 'M08.B03', 'C02', 'S01', 1,
    'الرحمة بالمخالف في الدين والرأي والثقافة وضوابطها',
    'Mercy Toward Those Differing in Faith, View or Culture',
    'تحويل التسامح إلى سلوك يومي واضح في التعامل والعمل والجوار وحماية الحقوق.',
    'Translates coexistence into daily fair conduct across religious and cultural difference.',
    ['Q', 'S', 'I'], 'applied',
    ['المخالف', 'الرحمة', 'التعايش'], ['coexistence', 'dissent', 'mercy'],
    ['M08.B03.C01.S01.A01', 'M08.B02.C01.S01.A06'], ['REF-Q-001', 'REF-S-001']
  ),

  // M09.B02.C02 — Mindful Consumption & Financial Security
  makeExpandedArticle(
    'M09', 'M09.B02', 'C02', 'S01', 1,
    'ثقافة الإهدار المعاصر وأثرها النفسي والاجتماعي والبيئي',
    'Modern Waste Culture & Its Psychological-Social Toll',
    'معالجة سلوك الشراء التعويضي والتباهي وربط ذلك بقيمة الاستخلاف والقناعة.',
    'Addresses compensatory buying and status waste via stewardship and contentment.',
    ['Q', 'P', 'E'], 'applied',
    ['الإهدار', 'الاستهلاك', 'القناعة'], ['waste', 'spending', 'zuhd'],
    ['M09.B02.C01.S01.A05', 'M08.B06.C02.S01.A03'], ['REF-Q-001']
  ),
];

/**
 * Rich cross-volume links appended safely onto existing article IDs without changing IDs.
 */
export const CROSS_LINK_ADDITIONS: Record<string, string[]> = {
  'M01.B02.C01.S01.A01': ['M01.B02.C02.S01.A02', 'M08.B06.C03.S01.A01'],
  'M03.B03.C01.S01.A03': ['M02.B02.C01.S01.A07', 'M06.B03.C01.S01.A03'],
  'M03.B03.C01.S01.A04': ['M05.B02.C01.S01.A07', 'M06.B03.C01.S01.A02'],
  'M04.B01.C01.S01.A09': ['M04.B01.C02.S01.A01', 'M07.B03.C01.S01.A08'],
  'M05.B02.C01.S01.A04': ['M05.B02.C02.S01.A01', 'M05.B02.C01.S01.A07'],
  'M05.B03.C01.S01.A01': ['M05.B03.C02.S01.A01', 'M06.B03.C01.S01.A04'],
  'M06.B01.C01.S01.A04': ['M06.B01.C02.S01.A01'],
  'M07.B02.C01.S01.A04': ['M07.B02.C02.S01.A01', 'M08.B02.C01.S01.A06'],
  'M08.B02.C01.S01.A06': ['M04.B05.C02.S01.A01', 'M07.B02.C02.S01.A01', 'M08.B06.C01.S01.A01', 'M08.B03.C02.S01.A01', 'M08.B01.C01.S01.A06', 'M07.B01.C01.S01.A04'],
  'M08.B03.C01.S01.A01': ['M08.B03.C02.S01.A01', 'M08.B01.C01.S01.A01', 'M08.B02.C01.S01.A05'],
  'M08.B05.C01.S01.A03': ['M08.B06.C03.S01.A02', 'M08.B02.C01.S01.A06', 'M08.B03.C02.S01.A01'],
  'M09.B02.C01.S01.A05': ['M08.B06.C02.S01.A03', 'M09.B02.C02.S01.A01'],
  'M09.B03.C01.S01.A04': ['M09.B05.C02.S01.A01', 'M09.B05.C02.S01.A02'],
  'M09.B03.C01.S01.A07': ['M06.B01.C02.S01.A02', 'M08.B02.C01.S01.A02', 'M08.B02.C01.S01.A08'],
  // Phase 25 Overlap Matrix remediation (OVL-04, OVL-05, OVL-07, OVL-10)
  'M05.B02.C01.S01.A07': ['M05.B02.C01.S01.A04'],
  'M02.B04.C02.S01.A01': ['M06.B01.C02.S01.A01'],
  'M06.B01.C02.S01.A01': ['M02.B04.C02.S01.A01'],
  'M08.B02.C01.S01.A08': ['M09.B03.C01.S01.A07', 'M08.B01.C01.S01.A06', 'M06.B03.C01.S01.A03'],
  'M03.B04.C01.S01.A01': ['M03.B04.C02.S01.A01'],
  'M03.B04.C02.S01.A01': ['M03.B04.C01.S01.A01'],
  // Phase 27 — M06.B02 Therapeutic Schools justified non-redundant cross-links
  'M06.B02.C01.S01.A01': ['M06.B01.C02.S01.A01', 'M02.B04.C01.S01.A04'],
  'M06.B02.C01.S01.A02': ['M05.B03.C01.S01.A01', 'M05.B02.C01.S01.A01'],
  'M06.B02.C01.S01.A03': ['M06.B01.C02.S01.A02', 'M05.B02.C02.S01.A01'],
  'M06.B02.C01.S01.A04': ['M07.B05.C02.S01.A01', 'M05.B02.C02.S01.A01'],
  'M06.B02.C01.S01.A05': ['M02.B04.C02.S01.A01', 'M02.B04.C01.S01.A08'],
  'M06.B02.C01.S01.A06': ['M06.B01.C02.S01.A02', 'M03.B05.C01.S01.A09'],
  'M06.B02.C01.S01.A07': ['M06.B01.C01.S01.A06', 'M01.B01.C01.S01.A03'],
  // Phase 28 — M06.B03 Practical Coping Pathways justified non-redundant cross-links
  'M06.B03.C01.S01.A01': ['M05.B02.C01.S01.A01', 'M06.B02.C01.S01.A01'],
  'M06.B03.C01.S01.A02': ['M05.B02.C01.S01.A07', 'M03.B03.C01.S01.A04'],
  'M06.B03.C01.S01.A03': ['M03.B03.C01.S01.A03', 'M06.B01.C02.S01.A01'],
  'M06.B03.C01.S01.A04': ['M05.B03.C01.S01.A01', 'M06.B02.C01.S01.A02'],
  'M06.B03.C01.S01.A05': ['M05.B02.C01.S01.A03', 'M06.B02.C01.S01.A02'],
  'M06.B03.C01.S01.A06': ['M05.B03.C02.S01.A01', 'M06.B01.C02.S01.A02'],
  'M06.B03.C01.S01.A07': ['M05.B02.C01.S01.A07', 'M06.B02.C01.S01.A03'],
  'M06.B03.C01.S01.A08': ['M05.B06.C01.S01.A03', 'M06.B01.C01.S01.A03'],
  'M06.B03.C01.S01.A09': ['M05.B06.C01.S01.A03', 'M06.B02.C01.S01.A01'],
  // Phase 29 — M06.B04 Integrating Faith & Clinical Care justified non-redundant cross-links
  'M06.B04.C01.S01.A01': ['M06.B01.C01.S01.A02', 'M06.B01.C01.S01.A03'],
  'M06.B04.C01.S01.A02': ['M06.B03.C01.S01.A02', 'M06.B03.C01.S01.A07'],
  'M06.B04.C01.S01.A03': ['M05.B06.C02.S01.A01', 'M06.B01.C02.S01.A02'],
  'M06.B04.C01.S01.A04': ['M06.B02.C01.S01.A07', 'M06.B01.C01.S01.A07'],
  'M06.B04.C01.S01.A05': ['M06.B01.C02.S01.A01', 'M06.B04.C01.S01.A06'],
  'M06.B04.C01.S01.A06': ['M06.B01.C01.S01.A03', 'M06.B04.C01.S01.A05'],
  'M06.B04.C01.S01.A07': ['M06.B04.C02.S01.A01', 'M06.B01.C02.S01.A01', 'M06.B04.C01.S01.A08'],
  'M06.B04.C01.S01.A08': ['M06.B01.C01.S01.A04', 'M06.B01.C01.S01.A06'],
  'M06.B04.C02.S01.A01': ['M06.B01.C02.S01.A02', 'M06.B03.C01.S01.A06'],
  // Phase 31 — M07.B01 Men & Women justified non-redundant cross-links
  'M07.B01.C01.S01.A01': ['M07.B02.C01.S01.A05', 'M07.B01.C01.S01.A02'],
  'M07.B01.C01.S01.A02': ['M07.B01.C01.S01.A06', 'M03.B05.C01.S01.A09'],
  'M07.B01.C01.S01.A03': ['M07.B02.C01.S01.A06', 'M07.B01.C01.S01.A07'],
  'M07.B01.C01.S01.A04': ['M08.B02.C01.S01.A06', 'M07.B02.C01.S01.A04'],
  'M07.B01.C01.S01.A05': ['M08.B02.C01.S01.A05', 'M07.B02.C02.S01.A01'],
  'M07.B01.C01.S01.A06': ['M07.B01.C01.S01.A02', 'M03.B04.C02.S01.A01'],
  'M07.B01.C01.S01.A07': ['M07.B02.C01.S01.A07', 'M07.B02.C01.S01.A08'],
  // Phase 32 — M07.B02 Marriage justified non-redundant cross-links (A04 & C02.A01 already linked)
  'M07.B02.C01.S01.A01': ['M07.B01.C01.S01.A01', 'M07.B02.C01.S01.A02'],
  'M07.B02.C01.S01.A02': ['M08.B02.C01.S01.A01', 'M07.B02.C01.S01.A03'],
  'M07.B02.C01.S01.A03': ['M07.B02.C01.S01.A06', 'M07.B02.C01.S01.A10'],
  'M07.B02.C01.S01.A05': ['M07.B01.C01.S01.A01', 'M07.B02.C01.S01.A04'],
  'M07.B02.C01.S01.A06': ['M07.B01.C01.S01.A03', 'M07.B02.C01.S01.A08'],
  'M07.B02.C01.S01.A07': ['M07.B01.C01.S01.A07', 'M07.B02.C01.S01.A08'],
  'M07.B02.C01.S01.A08': ['M07.B05.C02.S01.A01', 'M06.B03.C01.S01.A03'],
  'M07.B02.C01.S01.A09': ['M05.B06.C01.S01.A04', 'M08.B02.C01.S01.A02'],
  'M07.B02.C01.S01.A10': ['M07.B03.C01.S01.A01', 'M07.B01.C01.S01.A05'],
  'M07.B02.C01.S01.A11': ['M07.B05.C01.S01.A01', 'M06.B03.C01.S01.A07'],
  'M07.B02.C02.S01.A01': ['M07.B01.C01.S01.A04', 'M07.B01.C01.S01.A05'],
  // Phase 33 — M07.B03 Family & Parents justified non-redundant cross-links (+18)
  'M07.B03.C01.S01.A01': ['M04.B02.C01.S01.A03', 'M07.B04.C01.S01.A01'],
  'M07.B03.C01.S01.A02': ['M07.B03.C01.S01.A03', 'M07.B03.C01.S01.A08'],
  'M07.B03.C01.S01.A03': ['M07.B02.C01.S01.A10', 'M07.B01.C01.S01.A05'],
  'M07.B03.C01.S01.A04': ['M04.B05.C01.S01.A01', 'M07.B03.C01.S01.A06'],
  'M07.B03.C01.S01.A05': ['M07.B03.C01.S01.A06', 'M07.B04.C01.S01.A01'],
  'M07.B03.C01.S01.A06': ['M07.B02.C01.S01.A11', 'M07.B05.C01.S01.A01'],
  'M07.B03.C01.S01.A07': ['M07.B05.C02.S01.A01', 'M06.B03.C01.S01.A03'],
  'M07.B03.C01.S01.A08': ['M07.B03.C01.S01.A02', 'M06.B03.C01.S01.A06'],
  'M07.B03.C01.S01.A09': ['M07.B03.C01.S01.A01', 'M07.B01.C01.S01.A04'],
  // Phase 34 — M07.B04 Children Within the Family justified non-redundant cross-links (+18, published-only targets)
  'M07.B04.C01.S01.A01': ['M04.B02.C01.S01.A02', 'M07.B03.C01.S01.A01'],
  'M07.B04.C01.S01.A02': ['M04.B02.C01.S01.A10', 'M07.B03.C01.S01.A07'],
  'M07.B04.C01.S01.A03': ['M04.B02.C01.S01.A09', 'M07.B04.C01.S01.A01'],
  'M07.B04.C01.S01.A04': ['M07.B03.C01.S01.A09', 'M07.B04.C01.S01.A05'],
  'M07.B04.C01.S01.A05': ['M07.B03.C01.S01.A09', 'M07.B04.C01.S01.A04'],
  'M07.B04.C01.S01.A06': ['M04.B05.C01.S01.A02', 'M07.B03.C01.S01.A01'],
  'M07.B04.C01.S01.A07': ['M04.B02.C01.S01.A11', 'M04.B05.C01.S01.A09'],
  'M07.B04.C01.S01.A08': ['M04.B05.C01.S01.A01', 'M04.B05.C01.S01.A03'],
  'M07.B04.C01.S01.A09': ['M04.B05.C01.S01.A05', 'M04.B05.C01.S01.A06'],
  // Phase 35 — M07.B05 Family Crises justified non-redundant cross-links (+16, published-only targets)
  'M07.B05.C01.S01.A01': ['M07.B02.C01.S01.A11', 'M07.B03.C01.S01.A06'],
  'M07.B05.C01.S01.A02': ['M06.B03.C01.S01.A07', 'M07.B03.C01.S01.A08'],
  'M07.B05.C01.S01.A03': ['M05.B06.C01.S01.A04', 'M06.B04.C02.S01.A01'],
  'M07.B05.C01.S01.A04': ['M07.B02.C01.S01.A08', 'M06.B02.C01.S01.A04'],
  'M07.B05.C01.S01.A05': ['M07.B04.C01.S01.A01', 'M07.B04.C01.S01.A02'],
  'M07.B05.C01.S01.A06': ['M07.B02.C01.S01.A06', 'M06.B03.C01.S01.A03'],
  'M07.B05.C01.S01.A07': ['M04.B02.C01.S01.A10', 'M07.B04.C01.S01.A06'],
  'M07.B05.C02.S01.A01': ['M07.B03.C01.S01.A07', 'M06.B04.C02.S01.A01'],
  // Phase 36 — M08.B01 Human Relationships justified non-redundant cross-links (+20, published-only targets)
  'M08.B01.C01.S01.A01': ['M01.B02.C01.S01.A01', 'M03.B04.C01.S01.A09'],
  'M08.B01.C01.S01.A02': ['M04.B03.C01.S01.A04', 'M03.B03.C01.S01.A12'],
  'M08.B01.C01.S01.A03': ['M04.B05.C01.S01.A01', 'M04.B03.C01.S01.A06'],
  'M08.B01.C01.S01.A04': ['M01.B02.C01.S01.A01', 'M07.B02.C01.S01.A10'],
  'M08.B01.C01.S01.A05': ['M07.B03.C01.S01.A03', 'M07.B03.C01.S01.A09'],
  'M08.B01.C01.S01.A06': ['M03.B05.C01.S01.A01', 'M03.B05.C01.S01.A03'],
  'M08.B01.C01.S01.A07': ['M07.B02.C01.S01.A09', 'M03.B03.C01.S01.A10'],
  'M08.B01.C01.S01.A08': ['M07.B05.C01.S01.A06', 'M03.B03.C01.S01.A10'],
  'M08.B01.C01.S01.A09': ['M04.B05.C01.S01.A08', 'M07.B05.C01.S01.A06'],
  'M08.B01.C01.S01.A10': ['M07.B05.C02.S01.A01', 'M07.B05.C01.S01.A04'],
  // Phase 47 — M08.B02 Ethics of the Knight justified non-redundant cross-links (+26 total with A06/A08 above, published-only targets)
  'M08.B02.C01.S01.A02': ['M08.B01.C01.S01.A07', 'M07.B02.C01.S01.A09'],
  'M08.B02.C01.S01.A03': ['M04.B05.C01.S01.A05', 'M04.B05.C01.S01.A06'],
  'M08.B02.C01.S01.A04': ['M08.B01.C01.S01.A07', 'M03.B03.C01.S01.A10'],
  'M08.B02.C01.S01.A05': ['M07.B01.C01.S01.A05', 'M07.B05.C02.S01.A01'],
  'M08.B02.C01.S01.A07': ['M08.B01.C01.S01.A07', 'M08.B02.C01.S01.A01'],
  'M08.B02.C01.S01.A09': ['M03.B03.C01.S01.A10', 'M08.B01.C01.S01.A07'],
  'M08.B02.C01.S01.A10': ['M06.B03.C01.S01.A03', 'M08.B01.C01.S01.A04'],
  'M08.B02.C01.S01.A11': ['M08.B01.C01.S01.A09', 'M07.B01.C01.S01.A05'],
  'M08.B02.C01.S01.A12': ['M01.B02.C01.S01.A01', 'M07.B05.C02.S01.A01'],
  'M08.B02.C01.S01.A13': ['M08.B01.C01.S01.A10', 'M07.B05.C01.S01.A06'],
  'M08.B02.C02.S01.A01': ['M04.B05.C01.S01.A03', 'M04.B05.C01.S01.A04'],
  // Phase 48 — M08.B03 Tolerance & Coexistence justified non-redundant cross-links (+20 total with A01 above, published-only targets)
  'M08.B03.C01.S01.A02': ['M01.B02.C01.S01.A01', 'M08.B02.C01.S01.A05'],
  'M08.B03.C01.S01.A03': ['M04.B05.C01.S01.A02', 'M08.B01.C01.S01.A06'],
  'M08.B03.C01.S01.A04': ['M08.B01.C01.S01.A01', 'M08.B01.C01.S01.A06'],
  'M08.B03.C01.S01.A05': ['M08.B02.C01.S01.A05', 'M08.B02.C01.S01.A08'],
  'M08.B03.C01.S01.A06': ['M08.B01.C01.S01.A04', 'M08.B01.C01.S01.A01'],
  'M08.B03.C01.S01.A07': ['M08.B02.C01.S01.A06', 'M08.B01.C01.S01.A04'],
  'M08.B03.C01.S01.A08': ['M08.B02.C01.S01.A08', 'M04.B05.C01.S01.A02'],
  'M08.B03.C01.S01.A09': ['M08.B02.C01.S01.A10', 'M08.B02.C01.S01.A12'],
  'M08.B03.C02.S01.A01': ['M08.B01.C01.S01.A08', 'M08.B01.C01.S01.A10'],
  // Phase 49 — M08.B04 Social Behavior justified non-redundant cross-links (+20 total, published-only targets)
  'M08.B04.C01.S01.A01': ['M08.B02.C01.S01.A10', 'M08.B02.C01.S01.A12'],
  'M08.B04.C01.S01.A02': ['M08.B02.C01.S01.A08', 'M08.B01.C01.S01.A07'],
  'M08.B04.C01.S01.A03': ['M08.B02.C01.S01.A01', 'M08.B02.C01.S01.A08'],
  'M08.B04.C01.S01.A04': ['M08.B02.C01.S01.A10', 'M08.B03.C01.S01.A09'],
  'M08.B04.C01.S01.A05': ['M08.B02.C01.S01.A05', 'M08.B03.C01.S01.A02'],
  'M08.B04.C01.S01.A06': ['M08.B03.C01.S01.A04', 'M08.B03.C01.S01.A05'],
  'M08.B04.C01.S01.A07': ['M08.B01.C01.S01.A02', 'M08.B01.C01.S01.A03'],
  'M08.B04.C01.S01.A08': ['M08.B02.C01.S01.A03', 'M08.B02.C01.S01.A05'],
  'M08.B04.C01.S01.A09': ['M08.B01.C01.S01.A01', 'M08.B01.C01.S01.A04'],
  'M08.B04.C01.S01.A10': ['M08.B03.C01.S01.A06', 'M08.B03.C01.S01.A07'],
  // Phase 50 — M08.B05 The Reconciled Society justified non-redundant cross-links (+18 total, published-only targets; preserves A03 -> M08.B06.C03.S01.A02)
  'M08.B05.C01.S01.A01': ['M08.B03.C01.S01.A07', 'M08.B04.C01.S01.A09'],
  'M08.B05.C01.S01.A02': ['M08.B04.C01.S01.A10', 'M08.B01.C01.S01.A01'],
  'M08.B05.C01.S01.A04': ['M08.B02.C01.S01.A05', 'M08.B04.C01.S01.A05'],
  'M08.B05.C01.S01.A05': ['M08.B02.C01.S01.A11', 'M08.B03.C01.S01.A02'],
  'M08.B05.C01.S01.A06': ['M08.B03.C01.S01.A05', 'M08.B04.C01.S01.A06'],
  'M08.B05.C01.S01.A07': ['M08.B01.C01.S01.A10', 'M07.B05.C02.S01.A01'],
  'M08.B05.C01.S01.A08': ['M08.B04.C01.S01.A10', 'M08.B03.C01.S01.A06'],
  'M08.B05.C01.S01.A09': ['M08.B02.C01.S01.A01', 'M08.B02.C01.S01.A02'],
};

/**
 * Deduplication & Overlap Governance Matrix (10 key cross-cutting themes).
 */
export const OVERLAP_MATRIX: OverlapMatrixEntry[] = [
  {
    id: 'OVL-01',
    topicAAr: 'الرحمة (كمفهوم وأصل)',
    topicAEn: 'Mercy (Foundational Concept)',
    topicBAr: 'الرحمة في التربية والزواج والمجتمع والحيوان',
    topicBEn: 'Mercy in Parenting, Marriage, Society & Animals',
    similarityAr: 'اشتراك القيمة الأخلاقية والمرجعية الشرعية.',
    similarityEn: 'Shared moral root and scriptural basis.',
    differenceAr: 'الأصل يؤسس المفهوم وجذوره، بينما تدرس الصفحات التطبيقية ممارسته وأدواته في كل مجال مستقل.',
    differenceEn: 'Primary entry establishes principle; applied entries cover domain-specific practice.',
    primaryArticleId: 'M08.B02.C01.S01.A06',
    appliedArticleId: 'M08.B06.C01.S01.A01',
    linkingRuleAr: 'إحالة من كل تطبيق إلى المفهوم الأساسي دون إعادة سرد التعريف.',
    linkingRuleEn: 'Cross-link each applied entry to the primary concept without repeating definitions.',
  },
  {
    id: 'OVL-02',
    topicAAr: 'كرامة الإنسان في الخلق',
    topicAEn: 'Human Dignity in Creation',
    topicBAr: 'حفظ الكرامة في الفضاء العام والرعاية',
    topicBEn: 'Dignity in Public & Clinical Care',
    similarityAr: 'رفض الإذلال والانتقاص.',
    similarityEn: 'Shared rejection of humiliation.',
    differenceAr: 'الأولى تأصيلية قرآنية، والثانية تطبيقية في حقوق الضعيف والمسن والمريض.',
    differenceEn: 'Foundational ontology versus applied civic and clinical protection.',
    primaryArticleId: 'M01.B02.C01.S01.A01',
    appliedArticleId: 'M08.B06.C03.S01.A01',
    linkingRuleAr: 'الربط بين M01.B02 وM08.B06 وM06.B01.C02.',
    linkingRuleEn: 'Link M01.B02 with M08.B06 and M06.B01.C02.',
  },
  {
    id: 'OVL-03',
    topicAAr: 'الغضب كدافع نفسي',
    topicAEn: 'Anger as a Drive',
    topicBAr: 'تنظيم الغضب ومهارات التعامل معه',
    topicBEn: 'Anger Regulation & Coping',
    similarityAr: 'يتناولان الانفعال ذاته ومثيراته.',
    similarityEn: 'Same emotional construct and triggers.',
    differenceAr: 'الأول يشرح طبيعة الغضب كطاقة فطرية، والثاني يدرس مهارات التهدئة وتعديل السلوك.',
    differenceEn: 'Drive dynamics vs. practical emotion regulation and de-escalation.',
    primaryArticleId: 'M02.B02.C01.S01.A07',
    appliedArticleId: 'M06.B03.C01.S01.A03',
    linkingRuleAr: 'جعل M03.B03 حلقة الوصل الانفعالية بين الدافع والعلاج.',
    linkingRuleEn: 'Use M03.B03 as the emotional bridge between drive and coping.',
  },
  {
    id: 'OVL-04',
    topicAAr: 'الحزن الطبيعي والفقد',
    topicAEn: 'Natural Sadness & Grief',
    topicBAr: 'الاكتئاب السريري والفارق الطبي',
    topicBEn: 'Clinical Depression & Distinction',
    similarityAr: 'تشابه بعض الأعراض الظاهرة كالأسى وقلة النشاط.',
    similarityEn: 'Overlapping outward feelings of sorrow.',
    differenceAr: 'الحزن استجابة فطرية مشروعة؛ الاكتئاب حالة طبية تستدعي تقييم مختص.',
    differenceEn: 'Healthy mourning vs. clinical disorder warranting care.',
    primaryArticleId: 'M05.B02.C01.S01.A07',
    appliedArticleId: 'M05.B02.C01.S01.A04',
    linkingRuleAr: 'إلزام الإحالة المتبادلة ومنع الخلط بين الموضعين.',
    linkingRuleEn: 'Mutual mandatory links preventing diagnostic confusion.',
  },
  {
    id: 'OVL-05',
    topicAAr: 'التزكية والمحاسبة',
    topicAEn: 'Purification & Reflection',
    topicBAr: 'العلاج النفسي والتشخيص الطبي',
    topicBEn: 'Psychotherapy & Medical Care',
    similarityAr: 'كلاهما يهدف لتحسين حال الإنسان وسكينته.',
    similarityEn: 'Both support human well-being.',
    differenceAr: 'اختلاف الأدوات والتخصص والمسؤولية القانونية والسريرية.',
    differenceEn: 'Distinct methods, training, and clinical authority.',
    primaryArticleId: 'M06.B01.C02.S01.A01',
    appliedArticleId: 'M02.B04.C02.S01.A01',
    linkingRuleAr: 'وضع إحالة واضحة إلى مصفوفة الفروق الرباعية.',
    linkingRuleEn: 'Link clearly to the four-domain care matrix.',
  },
  {
    id: 'OVL-06',
    topicAAr: 'التعلق المفرط بالدنيا',
    topicAEn: 'Excessive Worldly Attachment',
    topicBAr: 'الاستهلاك المسؤول والبيئة',
    topicBEn: 'Responsible Consumption & Ecology',
    similarityAr: 'الصلة بجذور الرغبة والطموح والمال.',
    similarityEn: 'Shared root in desire and wealth.',
    differenceAr: 'الأول يعالج مرض القلب داخليًا، والثاني يطبقه في الاقتصاد والاستهلاك والبيئة.',
    differenceEn: 'Internal heart orientation vs. external spending and stewardship.',
    primaryArticleId: 'M02.B03.C01.S01.A12',
    appliedArticleId: 'M09.B02.C01.S01.A05',
    linkingRuleAr: 'ربط الزهد الإيجابي بالمال والبيئة عبر M08.B06.C02.',
    linkingRuleEn: 'Bridge inner Zuhd to economics and ecology via M08.B06.C02.',
  },
  {
    id: 'OVL-07',
    topicAAr: 'حفظ الخصوصية في الأخلاق',
    topicAEn: 'Privacy as Moral Virtue',
    topicBAr: 'الخصوصية الرقمية وسرية المريض',
    topicBEn: 'Digital Privacy & Patient Confidentiality',
    similarityAr: 'صيانة أسرار الإنسان وحرماته.',
    similarityEn: 'Protecting human confidentiality.',
    differenceAr: 'تطبيقات قانونية وتقنية وسريرية متخصصة تختلف عن القيمة العامة.',
    differenceEn: 'Specialized legal, digital, and clinical standards.',
    primaryArticleId: 'M08.B02.C01.S01.A08',
    appliedArticleId: 'M09.B03.C01.S01.A07',
    linkingRuleAr: 'إحالة تطبيقية إلى M06.B01.C02.S01.A02 في المجال الطبي.',
    linkingRuleEn: 'Cross-link clinical privacy to M06.B01.C02.S01.A02.',
  },
  {
    id: 'OVL-08',
    topicAAr: 'الاحتراق النفسي العام',
    topicAEn: 'General Burnout',
    topicBAr: 'الاحتراق المهني والعمل عن بعد',
    topicBEn: 'Workplace Burnout & Remote Work',
    similarityAr: 'أعراض الاستنزاف وتراجع الطاقة والدافعية.',
    similarityEn: 'Exhaustion and eroded motivation.',
    differenceAr: 'الأول يركز على الصحة النفسية والفرد، والثاني على بيئة العمل والعدالة التنظيمية.',
    differenceEn: 'Personal health presentation vs. workplace design and fairness.',
    primaryArticleId: 'M05.B06.C01.S01.A06',
    appliedArticleId: 'M09.B01.C01.S01.A06',
    linkingRuleAr: 'ربط مباشر بين السبب التنظيمي والأثر الصحي.',
    linkingRuleEn: 'Direct link between organizational cause and health impact.',
  },
  {
    id: 'OVL-09',
    topicAAr: 'الشيخوخة كمرحلة نمائية',
    topicAEn: 'Aging as Life Stage',
    topicBAr: 'رعاية الوالدين المسنين وحقوق الكبار',
    topicBEn: 'Caregiving & Elder Rights',
    similarityAr: 'الاهتمام بمرحلة ما بعد الستين.',
    similarityEn: 'Focus on later-life years.',
    differenceAr: 'الأول يصف التغيرات النفسية، والثاني يتناول البر والرعاية وحقوق الفضاء العام.',
    differenceEn: 'Developmental changes vs. family care and civic inclusion.',
    primaryArticleId: 'M04.B01.C01.S01.A09',
    appliedArticleId: 'M07.B03.C01.S01.A08',
    linkingRuleAr: 'إحالة ثلاثية تشمل M04.B01.C02.S01.A01 وM08.B06.C03.S01.A03.',
    linkingRuleEn: 'Three-way link including M04.B01.C02.S01.A01 and M08.B06.C03.S01.A03.',
  },
  {
    id: 'OVL-10',
    topicAAr: 'الفراسة المنضبطة',
    topicAEn: 'Disciplined Firasah',
    topicBAr: 'نقد قراءة الوجوه واختبارات الشخصية',
    topicBEn: 'Critiquing Physiognomy & Tests',
    similarityAr: 'كلاهما يتعامل مع فهم الإنسان وسلوكه.',
    similarityEn: 'Both address understanding people.',
    differenceAr: 'الأول يؤسس للملاحظة الأخلاقية المتأنية، والثاني يرفض الادعاءات الخرافية والتجارية.',
    differenceEn: 'Ethical observation vs. debunking unproven claims.',
    primaryArticleId: 'M03.B04.C01.S01.A01',
    appliedArticleId: 'M03.B04.C02.S01.A01',
    linkingRuleAr: 'الربط مع ضابط عدم سوء الظن في M03.B04.C01.S01.A04.',
    linkingRuleEn: 'Anchor with non-suspicion ethics in M03.B04.C01.S01.A04.',
  },
];

/**
 * Cross-volume index for Axis (ط): Human, Mercy & Responsibility Toward Life.
 */
export const COMPASSION_AXIS_LINKS: StewardshipAxisItem[] = [
  {
    id: 'AX-01',
    titleAr: 'كرامة الإنسان وحرمة الإيذاء والاستغلال',
    titleEn: 'Human Dignity & Non-Harm',
    scopeAr: 'حفظ القيمة الإنسانية للجميع ورفض الظلم والإذلال.',
    scopeEn: 'Universal dignity and rejection of humiliation or harm.',
    articleIds: ['M01.B02.C01.S01.A01', 'M01.B02.C02.S01.A02', 'M08.B06.C03.S01.A04'],
  },
  {
    id: 'AX-02',
    titleAr: 'الرفق بالحيوان وحقوق المخلوقات',
    titleEn: 'Animal Welfare & Creature Rights',
    scopeAr: 'تأصيل الرحمة بالحيوان والنهي عن القسوة وأثرها النفسي والتربوي.',
    scopeEn: 'Ethical care for animals and educating children in mercy.',
    articleIds: ['M08.B06.C01.S01.A01', 'M08.B06.C01.S01.A02', 'M08.B06.C01.S01.A03', 'M08.B06.C01.S01.A04'],
  },
  {
    id: 'AX-03',
    titleAr: 'البيئة والاستخلاف والأمانة تجاه الحياة',
    titleEn: 'Environment & Stewardship',
    scopeAr: 'حماية الموارد الطبيعية والاستهلاك المسؤول وأخلاقيات الإنتاج.',
    scopeEn: 'Protecting nature, mindful consumption, and production ethics.',
    articleIds: ['M08.B06.C02.S01.A01', 'M08.B06.C02.S01.A02', 'M08.B06.C02.S01.A03', 'M09.B05.C02.S01.A04'],
  },
  {
    id: 'AX-04',
    titleAr: 'الرحمة في الأسرة والتربية وحقوق الأطفال وكبار السن',
    titleEn: 'Mercy in Family, Parenting & Aging',
    scopeAr: 'الرحمة بين الزوجين، التربية بلا عنف، وحقوق الصغار والمسنين.',
    scopeEn: 'Reciprocal mercy, non-violent parenting, and child/elder protection.',
    articleIds: ['M04.B05.C02.S01.A01', 'M07.B02.C02.S01.A01', 'M04.B01.C02.S01.A01', 'M08.B06.C03.S01.A03'],
  },
  {
    id: 'AX-05',
    titleAr: 'الرحمة بالمخالف وجبر الخواطر والرفق بالضعيف',
    titleEn: 'Mercy to Dissenters, Consolation & Care',
    scopeAr: 'الإنصاف مع المخالف في الدين والثقافة ومراعاة مشاعر الناس.',
    scopeEn: 'Fairness across difference and lifting vulnerable hearts.',
    articleIds: ['M08.B03.C02.S01.A01', 'M08.B06.C03.S01.A01', 'M08.B06.C03.S01.A02'],
  },
];

/**
 * Axis (ي): Nine-dimension study frame required for every virtue in Ethics of the Knight.
 */
export const KNIGHT_ETHICS_STUDY_FRAME: { num: number; ar: string; en: string }[] = [
  { num: 1, ar: 'معناها الدقيق وحدودها', en: 'Exact meaning & scope' },
  { num: 2, ar: 'أصلها الشرعي الموثق', en: 'Verified scriptural basis' },
  { num: 3, ar: 'أثرها النفسي الداخلي', en: 'Inner psychological effect' },
  { num: 4, ar: 'أثرها السلوكي القابل للملاحظة', en: 'Observable behavioral impact' },
  { num: 5, ar: 'تطبيقها داخل الأسرة', en: 'Application within the family' },
  { num: 6, ar: 'تطبيقها في العمل والمهنة', en: 'Application at work' },
  { num: 7, ar: 'تطبيقها في المجتمع والتعايش', en: 'Application in public life' },
  { num: 8, ar: 'أثر غيابها على الفرد والمجتمع', en: 'Cost of its absence' },
  { num: 9, ar: 'كيفية تنميتها واكتسابها بالتدريج', en: 'Practical steps to cultivate it' },
];

/**
 * Verified foundational reference IDs assigned to key existing blueprint entries.
 */
export const ARTICLE_REF_MAP: Record<string, string[]> = {
  'M01.B01.C01.S01.A01': ['REF-Q-001', 'REF-T-001', 'REF-T-002', 'REF-T-005', 'REF-P-001', 'REF-P-002', 'REF-I-001'],
  'M01.B03.C01.S01.A01': ['REF-Q-001', 'REF-T-005', 'REF-I-001'],
  'M02.B01.C01.S01.A04': ['REF-Q-001', 'REF-T-006', 'REF-P-001', 'REF-I-001'],
  'M08.B02.C01.S01.A01': ['REF-Q-001', 'REF-S-001', 'REF-T-003', 'REF-T-004', 'REF-I-001'],
  'M01.B05.C01.S01.A01': ['REF-T-001'],
  'M01.B05.C01.S01.A02': ['REF-T-002'],
  'M01.B05.C01.S01.A03': ['REF-T-005'],
  'M01.B05.C01.S01.A04': ['REF-T-004'],
  'M01.B05.C01.S01.A05': ['REF-T-003'],
  'M01.B05.C01.S01.A06': ['REF-T-006'],
  'M04.B02.C01.S01.A03': ['REF-E-001'],
  'M05.B02.C01.S01.A04': ['REF-P-001', 'REF-P-002'],
  'M05.B03.C01.S01.A01': ['REF-P-001', 'REF-P-002'],
  'M06.B02.C01.S01.A01': ['REF-P-003'],
};

/**
 * Entries honestly flagged as heavy enough to merit future sub-article splitting in Phase 3.
 */
export const NEEDS_EXPANSION_IDS = new Set<string>([
  'M05.B02.C01.S01.A01', // القلق العام
  'M05.B02.C01.S01.A04', // الاكتئاب
  'M05.B03.C01.S01.A01', // الوسواس القهري
  'M05.B03.C01.S01.A02', // الوساوس الدينية
  'M05.B05.C01.S01.A01', // التوحد
  'M05.B05.C01.S01.A02', // فرط الحركة وتشتت الانتباه
  'M05.B06.C01.S01.A05', // إيذاء الذات والانتحار
  'M07.B02.C01.S01.A06', // التواصل الزوجي
  'M07.B05.C01.S01.A03', // العنف الأسري
  'M08.B03.C01.S01.A01', // التعامل مع غير المسلمين
  'M09.B03.C01.S01.A04', // الذكاء الاصطناعي
  'M10.B01.C01.S01.A01', // المصطلحات الشرعية المرتبطة بالنفس
]);
