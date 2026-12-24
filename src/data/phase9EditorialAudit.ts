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
  readinessStatus: 'plan_ready_not_authored';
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
  status: 'examined_and_planned_only';
  principlesAr: string[];
  books: M03BookPlan[];
} = {
  volumeId: 'M03',
  totalEntries: 52,
  booksCount: 5,
  status: 'examined_and_planned_only',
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
      readinessStatus: 'plan_ready_not_authored',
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
      readinessStatus: 'plan_ready_not_authored',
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
      readinessStatus: 'plan_ready_not_authored',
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
      readinessStatus: 'plan_ready_not_authored',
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
      readinessStatus: 'plan_ready_not_authored',
    },
  ],
};
