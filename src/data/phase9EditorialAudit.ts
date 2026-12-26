/**
 * Phase 9 Editorial Governance Data:
 * 1) Writing & Editorial Constitution (Axis 6)
 * 2) Computed Real Audit across all 96 published articles (Axis 7)
 * 3) M03 Taxonomy Examination, Overlap Review & Authoring Plan (Axis 14 — NO premature M03 publishing!)
 *
 * Notice: All immutable IDs in `src/data/` remain completely unchanged.
 */

export interface WritingRule {
  id: string;
  titleAr: string;
  titleEn: string;
  principleAr: string;
  principleEn: string;
}

export type EditorialDepthTier =
  | 'intro_entry'
  | 'knowledge_article'
  | 'analytical_study'
  | 'encyclopedic_research';

export interface ArticleAuditRecord {
  articleId: string;
  bookId: string;
  titleAr: string;
  wordsAr: number;
  wordsEn: number;
  depthTier: EditorialDepthTier;
  depthLabelAr: string;
  depthLabelEn: string;
  issues: string[];
  hasInlineIdLeak: boolean;
  hasHeadingTagLeak: boolean;
  hasLatinInAr: boolean;
  needsDepthExpansion: boolean;
  mitigationStatus: 'presenter_sanitized_source_queued';
}

export interface M03BookPlan {
  bookId: string;
  titleAr: string;
  titleEn: string;
  entryCount: number;
  priorityOrder: number;
  overlapsAr: string;
  overlapsEn: string;
  heavyTopicsToSplitAr: string[];
  heavyTopicsToSplitEn: string[];
  recommendedTierDistributionAr: string;
  recommendedTierDistributionEn: string;
  readinessStatus: 'plan_ready_not_authored' | 'internally_published';
}

export const WRITING_CONSTITUTION: WritingRule[] = [
  {
    id: 'WC-01',
    titleAr: 'القارئ يقرأ العلم لا النظام',
    titleEn: 'Readers encounter knowledge, never software',
    principleAr:
      'يُحظر ظهور أي معرف تقني أو رمز قاعدة بيانات أو وسم حرفي في متن المقال أو عناوينه أو هوامشه أمام القارئ العادي.',
    principleEn:
      'No technical IDs, database codes, or single-letter taxonomy tags may appear in reader-facing headings, prose, or citations.',
  },
  {
    id: 'WC-02',
    titleAr: 'طبعتان لغويتان مستقلتان',
    titleEn: 'Two independent editorial editions',
    principleAr:
      'النسخة العربية عربية خالصة بالأرقام العربية الهندية ومن اليمين إلى اليسار؛ والنسخة الإنجليزية إنجليزية رصينة خالصة من اليسار إلى اليمين دون تداخل شكلي.',
    principleEn:
      'The Arabic edition is pure Arabic (RTL, Arabic-Indic numerals); the English edition is idiomatic English (LTR) with no interleaved clutter.',
  },
  {
    id: 'WC-03',
    titleAr: 'تنوع المداخل والأسلوب البشري الهادئ',
    titleEn: 'Varied openings and calm human prose',
    principleAr:
      'تُتجنب القوالب الجامدة والروابط الآلية المكررة؛ يبدأ كل موضوع من مدخله الطبيعي (سؤال حياتي، تمييز مفهومي، أو نص قرآني أو تراثي مؤصَّل) بنبرة وقورة رحيمة.',
    principleEn:
      'Avoid rigid cookie-cutter templates and repetitive robotic transitions. Begin from the topic’s natural entry point with calm, dignified clarity.',
  },
  {
    id: 'WC-04',
    titleAr: 'شرح المصطلح عند أول ورود',
    titleEn: 'Define specialized terms on first use',
    principleAr:
      'كل مصطلح تراثي دقيق أو علمي حديث يُعرَّف بجملة سلسة عند أول ذكر له حتى يستفيد القارئ غير المتخصص والباحث معًا.',
    principleEn:
      'Every technical heritage or modern psychological term is briefly explained on first mention so both general readers and researchers follow effortlessly.',
  },
  {
    id: 'WC-05',
    titleAr: 'مستويات العمق الأربعة',
    titleEn: 'Four honest editorial depth tiers',
    principleAr:
      'تُصنَّف كل مادة بصدق وفق حجمها الفعلي: مدخل تعريفي (أقل من ١٨٠ كلمة)، مقال معرفي (١٨٠–٢٥٩ كلمة)، دراسة تحليلية (٢٦٠–٣٧٩ كلمة)، بحث موسوعي (٣٨٠ كلمة فأكثر).',
    principleEn:
      'Every entry is classified honestly by depth: introductory entry (<180 words), knowledge article (180–259), analytical study (260–379), or encyclopedic research (380+).',
  },
  {
    id: 'WC-06',
    titleAr: 'الاستشهاد الطبيعي والمراجع المقروءة',
    titleEn: 'Human-readable citations',
    principleAr:
      'يُذكر المصدر باسمه العلمي المألوف ومؤلفه (مثل: «إغاثة اللهفان» لابن القيم)، وتُفصل النصوص الشرعية عن التحليل التراثي وعن الدراسات الحديثة والرؤية التحريرية.',
    principleEn:
      'Cite sources by their natural title and author (e.g., Ighathat al-Lahfan by Ibn al-Qayyim), keeping scripture, heritage, modern science, and editorial synthesis clearly distinct.',
  },
  {
    id: 'WC-07',
    titleAr: 'حضور الزهد والفروسية والرحمة بغير تكلف',
    titleEn: 'Organic integration of core virtues',
    principleAr:
      'تُنسج قيم الزهد الإيجابي، وأخلاق الفروسية، والرحمة وكرامة الإنسان في صلب التحليل حيث يقتضي الموضوع، لا كشعارات مكررة أو ختامات وعظية.',
    principleEn:
      'Weave positive restraint (Zuhd), noble character, and compassion organically where the subject calls for them rather than as formulaic slogans.',
  },
];

export const DEPTH_TIER_LABELS: Record<EditorialDepthTier, { ar: string; en: string }> = {
  intro_entry: { ar: 'مدخل تعريفي', en: 'Introductory Entry' },
  knowledge_article: { ar: 'مقال معرفي', en: 'Knowledge Article' },
  analytical_study: { ar: 'دراسة تحليلية', en: 'Analytical Study' },
  encyclopedic_research: { ar: 'بحث موسوعي', en: 'Encyclopedic Research' },
};

/**
 * Snapshot of Phase 9 real audit executed programmatically on 96 published articles
 * across M01 (45/45) and M02 (51/51) BEFORE presentation-layer sanitization.
 */
export const PHASE9_AUDIT_SUMMARY = {
  auditedDate: '2026-12-24',
  totalPublishedAudited: 96,
  sourceDataModified: false,
  inlineIdLeaksBeforePresenterAr: 88,
  inlineIdLeaksBeforePresenterEn: 65,
  headingEpistemicTagLeaksBeforePresenter: 93,
  latinTermsInsideArabicBeforePresenter: 28,
  arabicTermsInsideEnglish: 0,
  roboticPhraseHits: 0,
  depthDistributionAr: {
    intro_entry: 78,
    knowledge_article: 8,
    analytical_study: 2,
    encyclopedic_research: 8,
  },
  perBookSummary: [
    { bookId: 'M01.B01', count: 7, totalWordsAr: 4110, minW: 441, maxW: 767, idLeaks: 4, headTags: 7, latinInAr: 4 },
    { bookId: 'M01.B02', count: 12, totalWordsAr: 1616, minW: 83, maxW: 258, idLeaks: 11, headTags: 12, latinInAr: 2 },
    { bookId: 'M01.B03', count: 8, totalWordsAr: 1813, minW: 117, maxW: 416, idLeaks: 6, headTags: 5, latinInAr: 6 },
    { bookId: 'M01.B04', count: 9, totalWordsAr: 1224, minW: 123, maxW: 170, idLeaks: 8, headTags: 9, latinInAr: 5 },
    { bookId: 'M01.B05', count: 9, totalWordsAr: 1096, minW: 102, maxW: 141, idLeaks: 9, headTags: 9, latinInAr: 3 },
    { bookId: 'M02.B01', count: 6, totalWordsAr: 658, minW: 77, maxW: 185, idLeaks: 5, headTags: 6, latinInAr: 0 },
    { bookId: 'M02.B02', count: 10, totalWordsAr: 1326, minW: 102, maxW: 206, idLeaks: 10, headTags: 10, latinInAr: 0 },
    { bookId: 'M02.B03', count: 13, totalWordsAr: 2002, minW: 123, maxW: 191, idLeaks: 13, headTags: 13, latinInAr: 3 },
    { bookId: 'M02.B04', count: 14, totalWordsAr: 1840, minW: 115, maxW: 168, idLeaks: 14, headTags: 14, latinInAr: 4 },
    { bookId: 'M02.B05', count: 8, totalWordsAr: 846, minW: 88, maxW: 121, idLeaks: 8, headTags: 8, latinInAr: 1 },
  ],
  topIdPrefixesInProse: {
    REF: 268,
    ZUH: 15,
    CMP: 11,
    DIG: 10,
    M01: 8,
    WRK: 8,
    FVR: 6,
    M02: 3,
    M09: 3,
    M08: 1,
    M06: 1,
  },
  mitigationStrategyAr:
    'نُفّذت طبقة عرض تحريرية غير تدميرية (editorialPresenter) تُخفي جميع المعرّفات الداخلية والرموز الحرفية وتُحوّل الاستشهادات إلى أسماء مصادر طبيعية وأرقام عربية هندية وقت العرض، مع بقاء البيانات الأصلية والمعرفات الثابتة محفوظة ١٠٠٪ تمهيدًا لتنقيح النصوص وتوسيع المداخل القصيرة تدريجيًا.',
};

/**
 * Axis 14: Complete examination & disciplined authoring plan for Volume III (M03)
 * — NO premature M03 bulk publishing performed in Phase 9.
 */
export const M03_AUTHORING_PLAN: {
  volumeId: string;
  totalEntries: number;
  booksCount: number;
  status: 'completed_internally_v12';
  principlesAr: string[];
  books: M03BookPlan[];
} = {
  volumeId: 'M03',
  totalEntries: 52,
  booksCount: 5,
  status: 'completed_internally_v12',
  principlesAr: [
    'عدم نشر المجلد الثالث بالجملة قبل استكمال المصادر والمراجعة الأسلوبية وفق دستور الكتابة الجديد.',
    'التزام النصوص العربية بالصفاء اللغوي والأرقام العربية الهندية ومنع أي معرف تقني في المتن أو العناوين.',
    'إلغاء القالب الحرفي الموحد ومنح كل مبحث عمقه المناسب (لا تُختزل «المحبة» أو «الغضب» أو «اتخاذ القرار» في ١٢٠ كلمة).',
    'الفصل الدقيق بين التداخلات مع المجلد الأول (طبيعة النفس والعقل والقلب) والمجلد الثاني (الأمراض القلبية والأخلاقية) بإحالات طبيعية.',
  ],
  books: [
    {
      bookId: 'M03.B01',
      titleAr: 'تكوين الشخصية',
      titleEn: 'Formation of Personality',
      entryCount: 8,
      priorityOrder: 1,
      overlapsAr:
        'يتداخل «القيم والمعتقدات» و«الفروق الفردية» مع تأصيل الفطرة والهوية في المجلد الأول، ويتداخل «العادات» مع تزكية النفس في المجلد الثاني.',
      overlapsEn:
        'Values/beliefs and individual differences overlap with fitrah/identity in Vol 1; habits overlap with purification in Vol 2.',
      heavyTopicsToSplitAr: ['الطفولة وأثرها', 'الوراثة والبيئة', 'الفروق الفردية'],
      heavyTopicsToSplitEn: ['Childhood impact', 'Nature vs. nurture', 'Individual differences'],
      recommendedTierDistributionAr: '٣ أبحاث موسوعية + ٣ دراسات تحليلية + ٢ مقال معرفي',
      recommendedTierDistributionEn: '3 encyclopedic + 3 analytical + 2 knowledge articles',
      readinessStatus: 'internally_published',
    },
    {
      bookId: 'M03.B02',
      titleAr: 'أنماط التفكير',
      titleEn: 'Patterns of Thinking',
      entryCount: 9,
      priorityOrder: 2,
      overlapsAr:
        'يتداخل «التحيزات المعرفية» و«التفسير الخاطئ» مع سوء الظن والوساوس الفكرية في المجلد الثاني، ومع العقل والإدراك في المجلد الأول.',
      overlapsEn:
        'Cognitive biases and misinterpretation overlap with suspicion/intrusive thoughts (Vol 2) and cognition (Vol 1).',
      heavyTopicsToSplitAr: ['التحيزات المعرفية', 'اتخاذ القرارات', 'تغيير أنماط التفكير'],
      heavyTopicsToSplitEn: ['Cognitive biases', 'Decision making', 'Cognitive restructuring'],
      recommendedTierDistributionAr: '٣ أبحاث موسوعية + ٤ دراسات تحليلية + ٢ مقال معرفي',
      recommendedTierDistributionEn: '3 encyclopedic + 4 analytical + 2 knowledge articles',
      readinessStatus: 'internally_published',
    },
    {
      bookId: 'M03.B03',
      titleAr: 'الانفعالات والمشاعر',
      titleEn: 'Emotions and Feelings',
      entryCount: 14,
      priorityOrder: 3,
      overlapsAr:
        'يتداخل «الغضب» و«الحزن» و«الغيرة» و«الخجل» مباشرة مع محاور المجلد الثاني (الأمراض القلبية والأحوال)؛ يجب تحديد الحد الفاصل بين الانفعال الطبيعي والخلق المرضي.',
      overlapsEn:
        'Anger, sadness, jealousy, and shame overlap directly with Vol 2 heart states; clear line needed between natural emotion and pathology.',
      heavyTopicsToSplitAr: ['الحب', 'الخوف', 'الغضب', 'الحزن', 'تنظيم الانفعالات'],
      heavyTopicsToSplitEn: ['Love', 'Fear', 'Anger', 'Sadness', 'Emotion regulation'],
      recommendedTierDistributionAr: '٥ أبحاث موسوعية + ٦ دراسات تحليلية + ٣ مقالات معرفية',
      recommendedTierDistributionEn: '5 encyclopedic + 6 analytical + 3 knowledge articles',
      readinessStatus: 'internally_published',
    },
    {
      bookId: 'M03.B04',
      titleAr: 'الفراسة وقراءة السلوك',
      titleEn: 'Firasah & Reading Behavior',
      entryCount: 11,
      priorityOrder: 4,
      overlapsAr:
        'يحتاج «الفرق بين الفراسة وسوء الظن» و«نقد الادعاءات غير المثبتة» إلى ضبط شرعي وعلمي صارم يمنع الخرافة والقولبة.',
      overlapsEn:
        'Requires strict scriptural and scientific boundaries separating insight from suspicion, pseudoscience, and stereotyping.',
      heavyTopicsToSplitAr: ['الفراسة في القرآن والسنة والتراث', 'لغة الجسد وحدود تفسيرها', 'نقد قراءة الشخصية من الملامح'],
      heavyTopicsToSplitEn: ['Firasah in scripture and heritage', 'Body language limits', 'Critique of physiognomy claims'],
      recommendedTierDistributionAr: '٣ أبحاث موسوعية + ٥ دراسات تحليلية + ٣ مقالات معرفية',
      recommendedTierDistributionEn: '3 encyclopedic + 5 analytical + 3 knowledge articles',
      readinessStatus: 'internally_published',
    },
    {
      bookId: 'M03.B05',
      titleAr: 'الثقة بالنفس والهوية',
      titleEn: 'Self-Confidence & Identity',
      entryCount: 10,
      priorityOrder: 5,
      overlapsAr:
        'يتداخل «التواضع» و«الغرور» مع الكبر والعجب في المجلد الثاني، ومع أخلاق الفارس في المجلد الثامن.',
      overlapsEn:
        'Humility and arrogance overlap with Vol 2 heart diseases and Vol 8 noble character ethics.',
      heavyTopicsToSplitAr: ['تقدير الذات', 'بناء الهوية', 'تحمل المسؤولية'],
      heavyTopicsToSplitEn: ['Self-esteem', 'Identity formation', 'Personal responsibility'],
      recommendedTierDistributionAr: '٢ بحث موسوعي + ٥ دراسات تحليلية + ٣ مقالات معرفية',
      recommendedTierDistributionEn: '2 encyclopedic + 5 analytical + 3 knowledge articles',
      readinessStatus: 'internally_published',
    },
  ],
};

/**
 * Phase 17: Real extracted Volume IV (M04) 5-book map & authoring plan.
 * Strictly records all 5 books (M04.B01–B05, 51 topics) as internally published
 * as of v17.0.0, closing Volume IV internally. Human specialist review has NOT started.
 */
export const M04_AUTHORING_PLAN: {
  volumeId: string;
  totalEntries: number;
  booksCount: number;
  status: 'completed_internally_v17';
  principlesAr: string[];
  books: M03BookPlan[];
} = {
  volumeId: 'M04',
  totalEntries: 51,
  booksCount: 5,
  status: 'completed_internally_v17',
  principlesAr: [
    'تقديم النظريات النمائية والتربوية كأطر مرنة للفهم لا قوالب عمرية أو تشخيصية جامدة.',
    'حماية الفروق الفردية وفصل التعثر الدراسي أو الصعوبات النمائية عن الكسل أو نقص القيمة الإنسانية.',
    'فصل النص الشرعي عن التحليل التراثي وعن الدراسات الحديثة مع امتناع تام عن اختلاق أحاديث أو أرقام صفحات أو دراسات.',
    'إنجاز جميع كتب المجلد الرابع الخمسة (النمو الإنساني ونفسية الطفل والمراهقة والشباب وعلم النفس التعليمي والتربية وبناء الإنسان — ٥١ موضوعًا) داخليًا حتى الإصدار ١٧.٠.٠ دون بدء المراجعة البشرية المتخصصة بعد.',
  ],
  books: [
    {
      bookId: 'M04.B01',
      titleAr: 'النمو الإنساني',
      titleEn: 'Human Development',
      entryCount: 10,
      priorityOrder: 1,
      overlapsAr:
        'يتكامل «الشيخوخة» و«احتياجات كبار السن» مع روابط الرعاية الأسرية والمجتمعية في المجلدين السابع والثامن، كما تمهّد «الطفولة» و«المراهقة» دون تكرار تفصيلات الكتابين الثاني والثالث من المجلد الرابع.',
      overlapsEn:
        'Aging entries link cleanly with family/community elder-care entries in Volumes 7–8; childhood and adolescence provide lifespan framing without duplicating Books 2–3.',
      heavyTopicsToSplitAr: ['الرضاعة والطفولة المبكرة', 'مرحلة التمييز', 'المراهقة', 'الاحتياجات النفسية والاجتماعية لكبار السن ومكانتهم'],
      heavyTopicsToSplitEn: ['Infancy & Early Childhood', 'Age of Discernment', 'Adolescence', 'Psychological & Social Needs of Older Adults'],
      recommendedTierDistributionAr: '٤ أبحاث موسوعية + ٦ دراسات تحليلية',
      recommendedTierDistributionEn: '4 encyclopedic + 6 analytical studies',
      readinessStatus: 'internally_published',
    },
    {
      bookId: 'M04.B02',
      titleAr: 'نفسية الطفل',
      titleEn: 'Child Psychology',
      entryCount: 11,
      priorityOrder: 2,
      overlapsAr:
        'يتوسع في الأمان العاطفي والتعلق والخوف واللعب والعقاب والمكافأة وحماية الطفل من الإيذاء، ويُحيل إلى مدخل النمو المبكر دون إعادة كتابته.',
      overlapsEn:
        'Expands emotional security, attachment, fears, play, discipline, and abuse protection, cross-linking rather than repeating early development.',
      heavyTopicsToSplitAr: ['التعلق', 'العقاب والمكافأة', 'حماية الطفل من الإيذاء', 'التربية دون عنف أو إذلال'],
      heavyTopicsToSplitEn: ['Attachment', 'Discipline & Reward', 'Protecting Children from Abuse', 'Non-Violent Dignified Parenting'],
      recommendedTierDistributionAr: '٤ أبحاث موسوعية + ٧ دراسات تحليلية',
      recommendedTierDistributionEn: '4 encyclopedic + 7 analytical studies',
      readinessStatus: 'internally_published',
    },
    {
      bookId: 'M04.B03',
      titleAr: 'المراهقة والشباب',
      titleEn: 'Adolescence & Youth',
      entryCount: 10,
      priorityOrder: 3,
      overlapsAr:
        'يتناول التغيرات النفسية والهوية والصداقة وضغط الأقران والاستخدام الرقمي مع إحالات إلى المجلد التاسع دون تكرار مدخل الدماغ في M04.B01 أو الهوية العامة في المجلد الثالث.',
      overlapsEn:
        'Covers psychological transitions, identity, friendships, peer pressure, and digital life with links to Volume 9 without duplicating M04.B01 brain basics or Volume 3 general identity.',
      heavyTopicsToSplitAr: ['الهوية والاستقلال', 'الحب والمشاعر', 'الاستخدام الرقمي', 'التوجيه والحوار'],
      heavyTopicsToSplitEn: ['Identity & Autonomy', 'Emotions & Affection in Youth', 'Digital Life & Youth', 'Dialogue & Mentorship'],
      recommendedTierDistributionAr: '٤ أبحاث موسوعية + ٦ دراسات تحليلية',
      recommendedTierDistributionEn: '4 encyclopedic + 6 analytical studies',
      readinessStatus: 'internally_published',
    },
    {
      bookId: 'M04.B04',
      titleAr: 'علم النفس التعليمي',
      titleEn: 'Educational Psychology',
      entryCount: 9,
      priorityOrder: 4,
      overlapsAr:
        'يربط الذاكرة والانتباه التعليميين بالمجلد الأول دون إعادة بنيته العامة، ويفصل صعوبات التعلم عن الكسل، ويُحيل التفصيل السريري لاضطرابات النمو العصبي إلى المجلد الخامس.',
      overlapsEn:
        'Links classroom memory and attention to Volume 1 without repeating general cognitive architecture, distinguishes learning difficulties from laziness, and defers clinical neurodevelopmental detail to Volume 5.',
      heavyTopicsToSplitAr: ['التعلم', 'صعوبات التعلم', 'اضطرابات النمو العصبي'],
      heavyTopicsToSplitEn: ['Learning Theories', 'Learning Difficulties', 'Neurodevelopmental Considerations'],
      recommendedTierDistributionAr: '٣ أبحاث موسوعية + ٦ دراسات تحليلية',
      recommendedTierDistributionEn: '3 encyclopedic + 6 analytical studies',
      readinessStatus: 'internally_published',
    },
    {
      bookId: 'M04.B05',
      titleAr: 'التربية وبناء الإنسان',
      titleEn: 'Character Education',
      entryCount: 11,
      priorityOrder: 5,
      overlapsAr:
        'يتكامل محور الرحمة في التربية وتكامل الأسرة والمدرسة مع المجلد الثامن والكتاب الرابع من المجلد الرابع.',
      overlapsEn:
        'Mercy in education and home-school partnership link directly with Volume 8 and Educational Psychology.',
      heavyTopicsToSplitAr: ['التربية بالقدوة', 'بناء الضمير', 'الرحمة في التربية كأصل يسبق التأديب والحزم'],
      heavyTopicsToSplitEn: ['Leading by Example', 'Developing Conscience', 'Mercy as the Foundation of Education & Discipline'],
      recommendedTierDistributionAr: '٣ أبحاث موسوعية + ٨ دراسات تحليلية',
      recommendedTierDistributionEn: '3 encyclopedic + 8 analytical studies',
      readinessStatus: 'internally_published',
    },
  ],
};

/**
 * Phase 18–19: Real extracted Volume V (M05) 6-book map & authoring plan (43 topics total).
 * Prior to v18.0.0, M05_AUTHORING_PLAN did not exist as an exported plan constant; this records
 * the exact live taxonomy tree honestly: Book 1 (M05.B01, 7 topics) internally published in v18.0.0,
 * Book 2 (M05.B02, 8 topics) internally published in v19.0.0,
 * Books 3–6 (28 topics) planned only (not started). Human specialist review has NOT started.
 */
export const M05_AUTHORING_PLAN: {
  volumeId: string;
  totalEntries: number;
  booksCount: number;
  status: 'book2_completed_internally_v19';
  principlesAr: string[];
  books: M03BookPlan[];
} = {
  volumeId: 'M05',
  totalEntries: 43,
  booksCount: 6,
  status: 'book2_completed_internally_v19',
  principlesAr: [
    'الفصل الصارم بين العَرَض والعلامة والمتلازمة والاضطراب والتشخيص المهني، وعدم استخدام الموسوعة للتشخيص الذاتي.',
    'منع وصم الاضطرابات النفسية بضعف الإيمان أو العيب الأخلاقي أو نسبتها تلقائيًا إلى الحسد أو السحر أو المس.',
    'توضيح أدوار الطبيب النفسي والأخصائي النفسي والمعالج المؤهل، مع تقديم الموارد الإيمانية كدعم اختياري لا بديل عن العلاج.',
    'الالتزام التام بالرسائل الآمنة لحالات الأزمات وإيذاء النفس (صفر طرق أو تفاصيل تنفيذية، توجيه فوري للطوارئ المحلية).',
    'إنجاز الكتابين الأول والثاني فقط (١٥ موضوعًا: أسس الصحة النفسية ٧ + اضطرابات القلق والمزاج ٨) حتى الإصدار ١٩.٠.٠ مع بقاء الكتب الأربعة الأخرى (٢٨ موضوعًا) مخططة فقط.',
  ],
  books: [
    {
      bookId: 'M05.B01',
      titleAr: 'أسس الصحة النفسية',
      titleEn: 'Foundations of Mental Health',
      entryCount: 7,
      priorityOrder: 1,
      overlapsAr:
        'يمهّد لبقية كتب المجلد الخامس (القلق والمزاج، الوسواس والصدمة، الشخصية، النمو العصبي، الموضوعات الخاصة) دون استباق تشخيصاتها أو تكرار مداخل المجلدات السابقة.',
      overlapsEn:
        'Opens Volume 5 with core concepts, biopsychosocial determinants, protective factors, and help-seeking/crisis safety without preempting disorder chapters.',
      heavyTopicsToSplitAr: ['مفهوم الصحة النفسية', 'المرونة النفسية', 'العوامل المؤثرة في الصحة النفسية', 'مؤشرات طلب المساعدة'],
      heavyTopicsToSplitEn: ['Concept of Mental Health', 'Resilience', 'Determinants of Mental Health', 'When to Seek Professional Help'],
      recommendedTierDistributionAr: '٤ أبحاث موسوعية + ٣ دراسات تحليلية',
      recommendedTierDistributionEn: '4 encyclopedic + 3 analytical studies',
      readinessStatus: 'internally_published',
    },
    {
      bookId: 'M05.B02',
      titleAr: 'اضطرابات القلق والمزاج',
      titleEn: 'Anxiety & Mood Disorders',
      entryCount: 8,
      priorityOrder: 2,
      overlapsAr:
        'يرتبط بمداخل الحزن والخوف الطبيعي في المجلد الثالث، ويتوسع في الأعراض والتأثيرات ودعم الأسرة دون بدء المجلد الفرعي التالي.',
      overlapsEn:
        'Connects to normal fear and grief in Volume 3 while expanding into clinical anxiety/mood categories, differential care, and family support (internally published in v19.0.0).',
      heavyTopicsToSplitAr: ['القلق العام', 'الاكتئاب', 'الاضطراب ثنائي القطب', 'الحزن والفقد', 'الأعراض والتأثيرات ودعم الأسرة'],
      heavyTopicsToSplitEn: ['Generalized Anxiety', 'Depression', 'Bipolar Disorder', 'Grief vs. Clinical Disorder', 'Family Support'],
      recommendedTierDistributionAr: '٥ أبحاث موسوعية + ٣ دراسات تحليلية',
      recommendedTierDistributionEn: '5 encyclopedic + 3 analytical studies',
      readinessStatus: 'internally_published',
    },
    {
      bookId: 'M05.B03',
      titleAr: 'اضطرابات الوسواس والصدمة',
      titleEn: 'OCD & Trauma-Related Disorders',
      entryCount: 7,
      priorityOrder: 3,
      overlapsAr:
        'يتناول الوسواس القهري والوساوس الدينية والصدمة النفسية والدعم الأسري بحواجز أمان فقهية وسريرية دقيقة (لم يبدأ).',
      overlapsEn:
        'Covers OCD, scrupulosity, trauma, and family accommodation/distinctions with strict clinical and ethical safeguards (not started).',
      heavyTopicsToSplitAr: ['الوسواس القهري', 'الوساوس الدينية', 'الدعم الأسري والتمييز السريري'],
      heavyTopicsToSplitEn: ['OCD', 'Religious Scrupulosity', 'Family Support & Clinical Distinctions'],
      recommendedTierDistributionAr: 'مخطط فقط — لم يبدأ تأليفه حتى الإصدار ١٨.٠.٠',
      recommendedTierDistributionEn: 'Planned only — not started as of v18.0.0',
      readinessStatus: 'plan_ready_not_authored',
    },
    {
      bookId: 'M05.B04',
      titleAr: 'اضطرابات الشخصية والسلوك',
      titleEn: 'Personality & Behavioral Disorders',
      entryCount: 6,
      priorityOrder: 4,
      overlapsAr:
        'يفصل الأنماط السريرية المستمرة عن الطبائع الطبيعية المدروسة في المجلد الثالث (لم يبدأ).',
      overlapsEn:
        'Distinguishes persistent clinical personality patterns from everyday traits covered in Volume 3 (not started).',
      heavyTopicsToSplitAr: ['حدود التشخيص في اضطرابات الشخصية', 'منع الوصم الأخلاقي'],
      heavyTopicsToSplitEn: ['Diagnostic Boundaries', 'Preventing Moral Stigma'],
      recommendedTierDistributionAr: 'مخطط فقط — لم يبدأ تأليفه حتى الإصدار ١٨.٠.٠',
      recommendedTierDistributionEn: 'Planned only — not started as of v18.0.0',
      readinessStatus: 'plan_ready_not_authored',
    },
    {
      bookId: 'M05.B05',
      titleAr: 'الاضطرابات النمائية والعصبية',
      titleEn: 'Neurodevelopmental & Cognitive Disorders',
      entryCount: 6,
      priorityOrder: 5,
      overlapsAr:
        'يتوسع سريريًا في طيف التوحد وفرط الحركة وتشتت الانتباه والفروق عن الاضطرابات النفسية والعصبية، امتدادًا لزاوية الدعم المدرسي في M04.B04 (لم يبدأ).',
      overlapsEn:
        'Expands clinical depth on autism, ADHD, and psychiatric vs. neurological vs. developmental boundaries building on M04.B04 educational lens (not started).',
      heavyTopicsToSplitAr: ['التوحد', 'فرط الحركة وتشتت الانتباه', 'الفروق بين النفسي والعصبي والنمائي'],
      heavyTopicsToSplitEn: ['Autism Spectrum', 'ADHD', 'Psychiatric vs. Neurological vs. Developmental'],
      recommendedTierDistributionAr: 'مخطط فقط — لم يبدأ تأليفه حتى الإصدار ١٨.٠.٠',
      recommendedTierDistributionEn: 'Planned only — not started as of v18.0.0',
      readinessStatus: 'plan_ready_not_authored',
    },
    {
      bookId: 'M05.B06',
      titleAr: 'موضوعات الصحة النفسية الخاصة',
      titleEn: 'Special Mental Health Topics',
      entryCount: 9,
      priorityOrder: 6,
      overlapsAr:
        'يضم موضوعات حساسة تشمل الوقاية من إيذاء الذات والانتحار ومسؤولية المجتمع في تيسير طلب المساعدة وفق إرشادات WHO/IASP 2023 (لم يبدأ).',
      overlapsEn:
        'Includes sensitive topics including self-harm/suicide prevention and civic access to care under WHO/IASP 2023 guidance (not started).',
      heavyTopicsToSplitAr: ['إيذاء الذات والانتحار', 'مسؤولية المجتمع والوقاية'],
      heavyTopicsToSplitEn: ['Self-Harm & Suicide Prevention', 'Civic Prevention & Help-Seeking Access'],
      recommendedTierDistributionAr: 'مخطط فقط — لم يبدأ تأليفه حتى الإصدار ١٨.٠.٠',
      recommendedTierDistributionEn: 'Planned only — not started as of v18.0.0',
      readinessStatus: 'plan_ready_not_authored',
    },
  ],
};

