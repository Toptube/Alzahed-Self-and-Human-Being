import { BookChapterNode, LibraryBookContent } from '../types/encyclopedia';
import { INTERNAL_BOOKS_PHASE7 } from './internalBooksPhase7';
import { CLASSICAL_STUDIES_A } from './scholarStudiesClassicalA';
import { CLASSICAL_STUDIES_B } from './scholarStudiesClassicalB';
import { CLASSICAL_DEEP_A } from './scholarStudiesClassicalDeepA';
import { CLASSICAL_DEEP_B } from './scholarStudiesClassicalDeepB';
import { MODERN_STUDIES } from './scholarStudiesModern';
import { REFS_STUDIES } from './scholarStudiesRefs';

const ALL_CHAPTER_EXPANSIONS: Record<string, BookChapterNode[]> = {
  ...CLASSICAL_STUDIES_A,
  ...CLASSICAL_STUDIES_B,
  ...CLASSICAL_DEEP_A,
  ...CLASSICAL_DEEP_B,
  ...MODERN_STUDIES,
  ...REFS_STUDIES,
};

/**
 * Phase 6 Internal Library Reader Data («مكتبة كبار العلماء — القارئ الداخلي»)
 *
 * STRICT COPYRIGHT & HONESTY GOVERNANCE:
 * - ZERO fabricated full-text books and ZERO unverified OCR dumps.
 * - ZERO copyrighted passages copied from protected modern books.
 * - `curated_public_domain_text`: Used only for classical/public-domain works where we store
 *   structured original study chapters alongside clearly marked verified short scriptural/editorial anchors.
 *   We NEVER label partial/study content as `full_text_available`.
 * - `editorial_study_only`: Used for copyrighted/protected modern works (original scholarly study,
 *   structured thematic chapters, comparative analysis, and verified bibliographic data).
 * - `digitalLocation` is explicitly an internal reader position (1, 2, 3...) — NOT a print page number.
 */

const INTERNAL_BOOKS_BASE: LibraryBookContent[] = [
  // 1. Al-Muhasibi — Al-Riaya li-Huquq Allah
  {
    workId: 'WRK-005',
    scholarId: 'SCH-005',
    refId: 'REF-T-001',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'أصل الكتاب ملكية عامة (تراث)، لكن النسخة المرقمنة المحققة الكاملة غير مُدرجة داخل التطبيق بعد. يُعرض هنا مدخل دراسي تحليلي موثّق مكوّن من فصول منظمة وروابط بالموسوعة (وليس النص الكامل للكتاب).',
    coverageNoticeEn:
      'Classical work in the public domain; the full verified critical text is not yet digitized in-app. This reader presents an original structured analytical study (not the complete book text).',
    editionDisplayAr: 'دار المعارف (عبد الحليم محمود) / دار الكتب العلمية (عبد القادر عطا) — حسم طبعة واحدة قيد الاستكمال',
    editionDisplayEn: 'Dar al-Maaref / Dar al-Kutub al-Ilmiyya — single edition lock pending',
    verificationNoteAr: 'أرقام الصفحات الورقية قيد المطابقة البشرية قبل أي اقتباس حرفي.',
    verificationNoteEn: 'Print pagination pending direct copy inspection prior to verbatim quotes.',
    linkedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
    keywordsAr: ['محاسبة النفس', 'الرياء', 'العجب', 'الحارث المحاسبي', 'الرعاية'],
    keywordsEn: ['self-examination', 'introspection', 'sincerity', 'al-Muhasibi'],
    chapters: [
      {
        id: 'wrk005-ch1',
        partLabelAr: 'القسم الأول · التعريف والسياق',
        partLabelEn: 'Part I · Context & Scope',
        chapterNum: 1,
        titleAr: 'الكتاب وموقعه في تاريخ دراسة النفس عند المسلمين',
        titleEn: 'The Book in Islamic Psychological History',
        summaryAr: 'موقع «الرعاية لحقوق الله» بوصفه من أوائل الأعمال المنظمة في مراقبة الدوافع الخفية.',
        summaryEn: 'Situating al-Riaya as an early systematic manual of hidden-motive introspection.',
        pages: [
          {
            id: 'wrk005-p1',
            digitalLocation: 1,
            headingAr: 'أهمية العمل وسياقه التاريخي (القرن الثالث الهجري)',
            headingEn: 'Historical Context (3rd Century AH)',
            contentType: 'bibliographic_note',
            textLang: 'ar',
            bodyAr:
              'ألّف أبو عبد الله الحارث بن أسد المحاسبي (ت 243 هـ / 857 م) كتاب «الرعاية لحقوق الله» في البصرة وبغداد ليكون دليلًا عمليًا لطالب الصدق في فحص نواياه الباطنة قبل الأفعال الظاهرة. وتبرز قيمته المعرفية في أنه تجاوز الوعظ العام إلى منهجية استبطان منظمة تراقب خطرات القلب وتحولات القصد، وهو ما يجعله حجر أساس في تأريخ دراسة النفس التراثية دون أن يُوصف بإسقاطات زمنية غير دقيقة بمصطلحات العيادات المعاصرة.',
            bodyEn:
              'Al-Harith al-Muhasibi (d. 243 AH / 857 CE) composed al-Riaya li-Huquq Allah as a disciplined guide for inspecting inner motives before outward acts. Its enduring significance lies in systematic moral introspection—not anachronistic modern clinical diagnostics.',
            relatedArticleIds: ['M01.B01.C01.S01.A02'],
            citationRefIds: ['REF-T-001'],
          },
          {
            id: 'wrk005-p2',
            digitalLocation: 2,
            headingAr: 'محاور المنهج الداخلي في الرعاية',
            headingEn: 'Core Themes of Self-Examination',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'يتوزع اهتمام الكتاب حول أربع قضايا نفسية-أخلاقية مترابطة: (1) فحص حيل النفس وخداع الذات وتبرير الرغبات باسم الفضيلة. (2) تشريح داء الرياء وملاحظة حضور «رغبة المدح» داخل الأعمال الصالحة. (3) التمييز بين المحاسبة الهادئة الباعثة على الإصلاح وبين التوقف اليائس عن العمل. (4) التحذير من الكبر والعجب والحسد بوصفها عوائق تحجب رؤية الحق.',
            bodyEn:
              'The treatise orbits four interwoven themes: detecting self-deception and rationalization; dissecting ostentation (riya) and approval-seeking; practicing constructive self-accountability free of despair; and diagnosing arrogance, conceit, and envy as barriers to truth.',
            relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
            citationRefIds: ['REF-T-001'],
          },
        ],
      },
      {
        id: 'wrk005-ch2',
        partLabelAr: 'القسم الثاني · القراءة النقدية والضوابط',
        partLabelEn: 'Part II · Critical Reading',
        chapterNum: 2,
        titleAr: 'الاستفادة المعاصرة دون الوقوع في جلد الذات',
        titleEn: 'Contemporary Value Without Toxic Self-Blame',
        summaryAr: 'ضوابط قراءة نصوص المحاسبة اليوم لئلا تُفهم كتشجيع للوسواس أو القسوة على النفس.',
        summaryEn: 'Reading classical introspection safely alongside modern awareness of scrupulosity.',
        pages: [
          {
            id: 'wrk005-p3',
            digitalLocation: 3,
            headingAr: 'التمييز بين «المحاسبة الواعية» و«الوسواس القهري الديني»',
            headingEn: 'Healthy Introspection vs. Clinical Scrupulosity',
            contentType: 'conceptual_analysis',
            textLang: 'ar',
            bodyAr:
              'عند قراءة نصوص المحاسبي اليوم، تؤكد موسوعة الزاهد ضرورة الفصل الواعي بين القارئ المتزن الذي يستخدم المحاسبة للنمو والإنصاف، وبين من يعاني من اضطراب الوسواس القهري الديني (OCD/scrupulosity)؛ فالمبالغة في التفتيش القهري للنية قد تزيد من معاناة المصاب بدل شفائه، وهنا تُقدّم الرحمة الشرعية والتقييم السريري المتخصص على التوسع في الاستبطان الفردي.',
            bodyEn:
              'Modern readers must separate constructive accountability from clinical scrupulosity (OCD). Unchecked hyper-scrutiny of thoughts can worsen distress rather than heal it—where compassion and licensed care take precedence.',
            relatedArticleIds: ['M01.B03.C01.S01.A06', 'M01.B03.C02.S01.A01'],
            citationRefIds: ['REF-T-001', 'REF-P-001', 'REF-I-001'],
          },
        ],
      },
    ],
  },

  // 2. Abu Zayd al-Balkhi — Masalih al-Abdan wa al-Anfus
  {
    workId: 'WRK-007',
    scholarId: 'SCH-007',
    refId: 'REF-T-002',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'أصل المخطوط ملكية عامة، غير أن التحقيقات الحديثة (بدري وعشوي 2004 / المصري 2005) محمية بحقوق التحقيق والطباعة. يعرض القارئ دراسة منظمة أصلية للكتاب وموضوعاته دون نسخ طبعة محققة.',
    coverageNoticeEn:
      'The classical manuscript is public domain, while modern critical editions (2004/2005) carry editorial copyright. This reader provides an original structured study without copying protected edition text.',
    editionDisplayAr: 'مركز الملك فيصل (2004، بدري وعشوي) / معهد المخطوطات العربية وWHO EMRO (2005، المصري)',
    editionDisplayEn: 'King Faisal Center (2004) / Institute of Arabic Manuscripts & WHO EMRO (2005)',
    verificationNoteAr: 'التمييز التاريخي واجب: لا نُسقط مصطلحات DSM-5-TR حرفيًا على نص القرن الرابع الهجري.',
    verificationNoteEn: 'Historical caution: do not anachronistically equate classical prose with DSM-5-TR categories.',
    linkedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
    keywordsAr: ['البلخي', 'مصالح الأبدان والأنفس', 'الصحة النفسية الوقائية', 'الفزع', 'الوسواس'],
    keywordsEn: ['al-Balkhi', 'preventive mental health', 'mind-body', 'anger', 'sadness'],
    chapters: [
      {
        id: 'wrk007-ch1',
        partLabelAr: 'القسم الأول · الريادة المنهجية',
        partLabelEn: 'Part I · Methodological Pioneering',
        chapterNum: 1,
        titleAr: 'هيكلة الكتاب: قسمان للبدن والنفس',
        titleEn: 'Two-Part Architecture: Body and Soul',
        summaryAr: 'كيف أفرد أبو زيد البلخي معالجة وقائية مستقلة للأعراض النفسية بجانب الطب الجسدي.',
        summaryEn: 'How al-Balkhi paired bodily hygiene with a distinct preventive treatise for emotional care.',
        pages: [
          {
            id: 'wrk007-p1',
            digitalLocation: 1,
            headingAr: 'التكامل الوقائي بين البدن والنفس',
            headingEn: 'Integrated Preventive Care',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'قسّم أبو زيد أحمد بن سهل البلخي (ت 322 هـ / 934 م) مؤلفه إلى قسمين متكاملين: الأول في «مصالح الأبدان» (حفظ الصحة الجسدية بالغذاء والنوم والحركة وتوازن البيئة)، والثاني في «مصالح الأنفس» (حفظ الصحة النفسية وتدبير العوارض الانفعالية). وقد نوّه بوضوح إلى أن الإنسان مكون من نفس وبدن يتأثر كل منهما بالآخر، فالعناية بأحدهما دون الآخر تُحدث خللًا وقائيًا وعلاجيًا.',
            bodyEn:
              'Al-Balkhi (d. 322 AH / 934 CE) structured his work in two complementary halves: bodily preservation and emotional/mental preservation—explicitly arguing that somatic and psychological states reciprocally affect each other.',
            relatedArticleIds: ['M01.B01.C01.S01.A02'],
            citationRefIds: ['REF-T-002'],
          },
          {
            id: 'wrk007-p2',
            digitalLocation: 2,
            headingAr: 'العوارض النفسية الأربعة التي خصّها بالتدبير',
            headingEn: 'Four Core Emotional Conditions Addressed',
            contentType: 'conceptual_analysis',
            textLang: 'ar',
            bodyAr:
              'ركّز البلخي في القسم النفسي على أربعة عوارض مركزية تصيب عامة الناس: (1) الغضب، (2) الفزع والجزع، (3) الحزن والهم، (4) حديث النفس والوسواس. وميّز فيها بين ما هو عارض طبيعي مؤقت وبين ما يغلب على المزاج ويعيق حياة الإنسان، واقترح أساليب وقائية وتدريبية متدرجة تشمل تعديل الأفكار المصاحبة، والوقاية المبكرة قبل اشتداد النوبة، والاستعانة بالحوار العاقل والدعم.',
            bodyEn:
              'Al-Balkhi focused on four recurring states: anger, panic/fear, sadness/distress, and intrusive inner chatter—proposing staged preventive habits, cognitive reframing analogies, and calm dialogue before episodes intensify.',
            relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B03.C02.S01.A01'],
            citationRefIds: ['REF-T-002', 'REF-I-001'],
          },
        ],
      },
    ],
  },

  // 3. Ibn Miskawayh — Tahdhib al-Akhlaq
  {
    workId: 'WRK-008',
    scholarId: 'SCH-008',
    refId: 'REF-T-003',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'أصل الكتاب ملكية عامة، وتحقيق د. قسطنطين زريق (AUB, 1966) له حقوق نشر وتحقيق. يُعرض هنا عرض دراسي منظم لمباحث الكتاب.',
    coverageNoticeEn:
      'Classical work is public domain; the 1966 AUB critical edition holds editorial rights. Original analytical study presented here.',
    editionDisplayAr: 'الجامعة الأمريكية في بيروت (1966 م)، تحقيق د. قسطنطين زريق',
    editionDisplayEn: 'American University of Beirut (1966), ed. Constantine Zurayk',
    verificationNoteAr: 'يُقرأ الكتاب مع التمييز الواضح بين التأثير الفلسفي اليوناني وبين التأصيل القرآني والنبوي.',
    verificationNoteEn: 'Read critically distinguishing Hellenistic ethical terminology from revealed Islamic sources.',
    linkedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A04'],
    keywordsAr: ['ابن مسكويه', 'تهذيب الأخلاق', 'العادة', 'الفضائل', 'التربية'],
    keywordsEn: ['Ibn Miskawayh', 'virtue ethics', 'habit formation', 'character'],
    chapters: [
      {
        id: 'wrk008-ch1',
        chapterNum: 1,
        titleAr: 'قابلية الأخلاق للتغير ودور العادة والبيئة',
        titleEn: 'Malleability of Character, Habit & Environment',
        summaryAr: 'رفض الجبرية الطبعية وتأسيس إمكانية تهذيب السلوك بالتدريب والصحبة الصالحة.',
        summaryEn: 'Rejecting rigid determinism in favor of gradual character education.',
        pages: [
          {
            id: 'wrk008-p1',
            digitalLocation: 1,
            headingAr: 'العادة طبيعة ثانية تُبنى بالتدرج',
            headingEn: 'Habit as Cultivated Nature',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'يرى ابن مسكويه (ت 421 هـ / 1030 م) أن الخُلُق حالٌ للنفس قابلة للتقويم والتغيير، وليست قَدَرًا بيولوجيًا مغلقًا. فالعادة تتشكل بالتكرار والبيئة الاجتماعية، مما يجعل للتربية المبكرة والقدوة وأصدقاء الخير دورًا محوريًا في اكتساب الفضائل الأربع الكلاسيكية (الحكمة، الشجاعة، العفة، العدالة) وتحويلها من جهد متكلف إلى سجية مريحة.',
            bodyEn:
              'Ibn Miskawayh (d. 421 AH / 1030 CE) argues character is malleable rather than biologically fixed. Through repetition, community, and role models, virtues move from deliberate effort toward stable habit.',
            relatedArticleIds: ['M01.B03.C01.S01.A04', 'M01.B01.C01.S01.A06'],
            citationRefIds: ['REF-T-003'],
          },
        ],
      },
    ],
  },

  // 4. Ibn Hazm — Al-Akhlaq wa al-Siyar
  {
    workId: 'WRK-010',
    scholarId: 'SCH-010',
    refId: 'REF-T-004',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'أصل الكتاب ملكية عامة، ولم تُحسم طبعة رقمية معتمدة واحدة داخل التطبيق بعد. يُعرض هنا تحليل موضوعي لأبرز محاوره السلوكية.',
    coverageNoticeEn:
      'Public-domain classical treatise; single verified digital edition not yet imported. Structured thematic study shown.',
    editionDisplayAr: 'دار ابن حزم (إيفا رياض / مراجعة التركماني) أو دار ابن الجوزي — تثبيت طبعة وسنة قيد الاستكمال',
    editionDisplayEn: 'Dar Ibn Hazm / Dar Ibn al-Jawzi — single edition lock pending',
    verificationNoteAr: 'أرقام الصفحات الورقية قيد المطابقة البشرية.',
    verificationNoteEn: 'Print pagination pending verification.',
    linkedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02'],
    keywordsAr: ['ابن حزم', 'مداواة النفوس', 'الهم', 'الكبر', 'الحسد', 'الصداقة'],
    keywordsEn: ['Ibn Hazm', 'worry', 'pride', 'envy', 'moral reflection'],
    chapters: [
      {
        id: 'wrk010-ch1',
        chapterNum: 1,
        titleAr: 'دفع الهمّ واكتشاف العيوب الخفية',
        titleEn: 'Relieving Anxiety & Honest Self-Awareness',
        summaryAr: 'قراءة سلوكية عملية في مشاعر الهم والكبر والحسد وآداب الصحبة.',
        summaryEn: 'Acute behavioral reflections on distress, arrogance, envy, and friendship.',
        pages: [
          {
            id: 'wrk010-p1',
            digitalLocation: 1,
            headingAr: 'محورية طرد الهم بوصفه دافعًا إنسانيًا مشتركًا',
            headingEn: 'Relieving Distress as a Universal Human Drive',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'يلحظ ابن حزم الأندلسي (ت 456 هـ / 1064 م) أن البشر على اختلاف مشاربهم يشتركون في مقصد واحد هو «طرد الهمّ» عن النفس، لكنهم يختلفون في الطرق التي يسلكونها لذلك؛ فبعضهم يلتمس الطمأنينة في التكاثر المادي أو التسلط أو الغفلة فيزداد همّه، بينما يلتمسها العاقل في الصدق والإنصاف وتقويم العيوب دون إنكار.',
            bodyEn:
              'Ibn Hazm (d. 456 AH / 1064 CE) observes that humans universally seek relief from distress (hamm), yet pursue radically different paths—some chasing status or distraction that worsens unease, others cultivating honesty, fairness, and self-correction.',
            relatedArticleIds: ['M01.B01.C01.S01.A02'],
            citationRefIds: ['REF-T-004'],
          },
        ],
      },
    ],
  },

  // 5. Al-Ghazali — Ihya Ulum al-Din
  {
    workId: 'WRK-012',
    scholarId: 'SCH-012',
    refId: 'REF-T-005',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'أصل الكتاب ملكية عامة، لكنه عمل ضخم (10 مجلدات في طبعة دار المنهاج المحمية تحقيقيًا). يعرض هذا القارئ دراسة منهجية مركزة لمحاوره النفسية والأخلاقية.',
    coverageNoticeEn:
      'Classical work is public domain; Dar al-Minhaj 10-vol critical apparatus holds rights. Focused methodological study displayed here.',
    editionDisplayAr: 'دار المنهاج (جدة)، ط1 (1432 هـ / 2011 م)، 10 مجلدات',
    editionDisplayEn: 'Dar al-Minhaj (Jeddah), 1st ed. (2011), 10 vols.',
    verificationNoteAr: 'قاعدة إلزامية: لا يُستدل بأي حديث وارد في «الإحياء» دون تخريج مستقل من دواوين السنة المعتمدة.',
    verificationNoteEn: 'Mandatory rule: every Hadith cited inside Ihya requires independent canonical grading.',
    linkedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A03'],
    keywordsAr: ['الغزالي', 'إحياء علوم الدين', 'عجائب القلب', 'المهلكات', 'المنجيات'],
    keywordsEn: ['al-Ghazali', 'Ihya', 'wonders of the heart', 'habits'],
    chapters: [
      {
        id: 'wrk012-ch1',
        chapterNum: 1,
        titleAr: 'كتاب عجائب القلب ورياضة النفس',
        titleEn: 'Wonders of the Heart & Disciplining Habits',
        summaryAr: 'الإطار المعرفي الذي وظّفه الغزالي لوصف الروح والنفس والقلب والعقل وآليات تكوّن العادة.',
        summaryEn: 'Al-Ghazali’s framework mapping ruh, nafs, qalb, aql, and character transformation.',
        pages: [
          {
            id: 'wrk012-p1',
            digitalLocation: 1,
            headingAr: 'التفريق الدلالي بين المعاني الأربعة في الإحياء',
            headingEn: 'Fourfold Semantic Distinctions in the Ihya',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'قدّم أبو حامد الغزالي (ت 505 هـ / 1111 م) في مستهل «شرح عجائب القلب» واحدًا من أوضح التقسيمات التعليمية في التراث الإسلامي؛ فبيّن أن لكل لفظ من الألفاظ الأربعة (القلب، الروح، النفس، العقل) معنيين: معنى ماديًا أو لغويًا خاصًا، ومعنى معنويًا لطيفًا يشير إلى حقيقة الإنسان المدركة المريدة المسؤولة. وتكمن فائدته في تحذير الدارس من خلط الاستعمالين عند قراءة النصوص.',
            bodyEn:
              'At the opening of Wonders of the Heart, al-Ghazali (d. 505 AH / 1111 CE) offered a landmark clarification showing how qalb, ruh, nafs, and aql each carry both a physical/narrow usage and a subtle moral-cognitive usage.',
            relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A03'],
            citationRefIds: ['REF-T-005'],
          },
          {
            id: 'wrk012-p2',
            digitalLocation: 2,
            headingAr: 'ضابط التخريج الحديثي المستقل',
            headingEn: 'Independent Hadith Verification Rule',
            contentType: 'bibliographic_note',
            textLang: 'ar',
            bodyAr:
              'رغم العمق التحليلي الكبير في ربع المهلكات وربع المنجيات، تلتزم موسوعة الزاهد بعدم نقل أي حديث أو أثر من «إحياء علوم الدين» على أنه صحيح إلا بعد التحقق منه مباشرة في دواوين السنة المعتمدة ومقارنته بتخريج الحافظ العراقي («المغني عن حمل الأسفار»).',
            bodyEn:
              'Despite the analytical richness of Ihya, Zahed never accepts any embedded Hadith narration as authentic without independent verification in canonical collections and comparison against al-Iraqi’s grading.',
            relatedArticleIds: ['M01.B01.C01.S01.A02'],
            citationRefIds: ['REF-T-005', 'REF-S-001', 'REF-S-002'],
          },
        ],
      },
    ],
  },

  // 6. Ibn al-Jawzi — Sayd al-Khatir
  {
    workId: 'WRK-019',
    scholarId: 'SCH-017',
    refId: 'REF-T-016',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'أصل الكتاب ملكية عامة؛ يُعرض هنا دليل دراسي تحليلي منظم للخواطر والوعي الذاتي دون نسخ طبعة محققة حديثة.',
    coverageNoticeEn:
      'Public-domain classical work; original structured study displayed without reproducing protected modern editorial text.',
    editionDisplayAr: 'دار القلم (دمشق، تحقيق حسن المساحي سويدان) — حسم السنة والصفحات قيد الاستكمال',
    editionDisplayEn: 'Dar al-Qalam (Damascus) — exact year and pagination pending',
    verificationNoteAr: 'أضيف ابن الجوزي في المرحلة السادسة لإثراء تغطية القرنين السادس والسابع الهجريين.',
    verificationNoteEn: 'Added in Phase 6 to broaden 6th-century AH heritage coverage.',
    linkedArticleIds: ['M01.B01.C01.S01.A02'],
    keywordsAr: ['ابن الجوزي', 'صيد الخاطر', 'الخواطر', 'تأمل ذاتي', 'الاعتدال'],
    keywordsEn: ['Ibn al-Jawzi', 'Sayd al-Khatir', 'self-reflection', 'moderation'],
    chapters: [
      {
        id: 'wrk019-ch1',
        chapterNum: 1,
        titleAr: 'رصد الخواطر العابرة والواقعية النفسية',
        titleEn: 'Observing Fleeting Thoughts with Realism',
        summaryAr: 'منهج تدوين الخاطر اللحظي وتقويم الغلو في التزكية أو التراخي في السلوك.',
        summaryEn: 'Journaling passing insights and guarding against ascetic rigidity or neglect.',
        pages: [
          {
            id: 'wrk019-p1',
            digitalLocation: 1,
            headingAr: 'قيمة المذكرات الفكرية والتأمل الواقعي',
            headingEn: 'Reflective Journaling in Classical Arabic Prose',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'يمتاز كتاب «صيد الخاطر» لابن الجوزي (ت 597 هـ / 1201 م) بلهجة إنسانية صريحة قريبة من تجربة القارئ اليومي؛ إذ يدوّن خواطره حول الصراع بين الميل إلى الراحة وتحمل المسؤولية، وحول ضرورة الاعتدال في العبادة والعلاقات، ومنع التطرف الذي يورث الملل والانقطاع. كما يسلط الضوء على أثر البيئة والصحبة والوقت في بناء الثبات النفسي.',
            bodyEn:
              'Sayd al-Khatir stands out for its candid human tone—recording Ibn al-Jawzi’s (d. 597 AH / 1201 CE) observations on balance, fatigue, motivation, companionship, and protecting spiritual commitment from exhausting extremes.',
            relatedArticleIds: ['M01.B01.C01.S01.A02'],
            citationRefIds: ['REF-T-016'],
          },
        ],
      },
    ],
  },

  // 7. Ibn Taymiyya — Amrad al-Qulub wa Shifa'uha
  {
    workId: 'WRK-021',
    scholarId: 'SCH-018',
    refId: 'REF-T-018',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'أصل الرسالة ملكية عامة؛ يُعرض هنا عرض دراسي منظم لمفاهيمها الرئيسة في أمراض القلوب (وليس النص الحرفي الكامل للرسالة).',
    coverageNoticeEn:
      'Public-domain treatise; structured analytical overview provided (not the complete verbatim Arabic text).',
    editionDisplayAr: 'ضمن مجموع الفتاوى (المجلد العاشر — مجمع الملك فهد) وفي طبعات مفردة منها دار عالم الفوائد',
    editionDisplayEn: 'Majmu al-Fatawa vol. 10 (King Fahd Complex) / Dar Alam al-Fawa’id standalone',
    verificationNoteAr: 'حسم طبعة مفردة واحدة ومطابقة أرقام الصفحات قيد الاستكمال.',
    verificationNoteEn: 'Standalone edition pagination pending copy check.',
    linkedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A03'],
    keywordsAr: ['ابن تيمية', 'أمراض القلوب', 'الشهوات', 'الشبهات', 'القلب المعنوي'],
    keywordsEn: ['Ibn Taymiyya', 'diseases of the heart', 'desire', 'doubt'],
    chapters: [
      {
        id: 'wrk021-ch1',
        chapterNum: 1,
        titleAr: 'تقسيم آفات القلب بين الشبهات والشهوات',
        titleEn: 'Distinguishing Cognitive Doubts from Corrupting Desires',
        summaryAr: 'تحليل التفاعل بين اضطراب التصورات الفكرية وبين غلبة الأهواء والرغبات.',
        summaryEn: 'Examining interplay between distorted beliefs and unchecked appetites.',
        pages: [
          {
            id: 'wrk021-p1',
            digitalLocation: 1,
            headingAr: 'مرض القلب المعنوي بوصفه فسادًا في الإرادة أو التصور',
            headingEn: 'Moral Ailments of Desire and Perception',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'يركّز تقي الدين ابن تيمية (ت 728 هـ / 1328 م) في رسالته «أمراض القلوب وشفاؤها» على أن اعتلال القلب المعنوي يقع من جهتين متكاملتين: فساد التصور والعلم (الشبهات والأوهام الفكرية) وفساد القصد والإرادة (الشهوات والأهواء كالحسد والغل والكبر والغفلة). ويُلاحظ في منهجه التمييز الواضح بين هذه العلل الأخلاقية وبين أمراض البدن والاضطرابات الفسيولوجية.',
            bodyEn:
              'Ibn Taymiyya (d. 728 AH / 1328 CE) diagnoses moral ailments of the heart across two axes: distorted perception/knowledge (shubuhat) and distorted desire/intention (shahawat), distinct from bodily illness.',
            relatedArticleIds: ['M01.B03.C01.S01.A03', 'M01.B01.C01.S01.A02'],
            citationRefIds: ['REF-T-018'],
          },
        ],
      },
    ],
  },

  // 8. Ibn al-Qayyim — Ighathat al-Lahfan
  {
    workId: 'WRK-014',
    scholarId: 'SCH-014',
    refId: 'REF-T-007',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'فُصل هذا العمل في المرحلة الرابعة عن سجل المظلة REF-T-006 ليكون كتابًا مستقلًا. يُعرض هنا تحليل منهجي لأبرز محاوره في الوسوسة والقلب.',
    coverageNoticeEn:
      'Separated from umbrella REF-T-006 in Phase 4. Original thematic study focusing on the heart and intrusive thoughts.',
    editionDisplayAr: 'دار عالم الفوائد (مكة المكرمة) ومجمع الفقه الإسلامي (جدة)، ط1 (1432 هـ)، مجلدان',
    editionDisplayEn: 'Dar Alam al-Fawa’id (Makkah) / IIFA (Jeddah), 1st ed. (1432 AH), 2 vols.',
    verificationNoteAr: 'يُفصل بين الوسوسة التزكوية العابرة واضطراب OCD السريري.',
    verificationNoteEn: 'Separates ordinary spiritual whispers from clinical OCD.',
    linkedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A02'],
    keywordsAr: ['ابن القيم', 'إغاثة اللهفان', 'الوسوسة', 'القلب السليم', 'الخواطر'],
    keywordsEn: ['Ibn al-Qayyim', 'Ighathat al-Lahfan', 'intrusive thoughts', 'heart'],
    chapters: [
      {
        id: 'wrk014-ch1',
        chapterNum: 1,
        titleAr: 'القلوب الثلاثة: السليم والميت والمريض',
        titleEn: 'Three Conditions of the Spiritual Heart',
        summaryAr: 'الإطار الوصفي لأحوال القلب المعنوي ومآلاتها الأخلاقية.',
        summaryEn: 'Descriptive framework of spiritual soundness, heedlessness, and vulnerability.',
        pages: [
          {
            id: 'wrk014-p1',
            digitalLocation: 1,
            headingAr: 'ديناميكية القلب وقابليته للشفاء',
            headingEn: 'The Heart’s Capacity for Recovery',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'يعرض ابن قيم الجوزية (ت 751 هـ / 1350 م) في مستهل «إغاثة اللهفان» تقسيمًا مشهورًا لأحوال القلب المعنوي بين قلب سليم مطمئن، وقلب قاسٍ معرِض، وقلب مريض تتنازعه الدوافع المتضادة. والرسالة الجوهرية في التحليل أن القلب «المريض» لا يُيأس منه أبدًا بل يمتلك قابلية للتقويم والعلاج عبر الوعي ومخالفة الهوى والصحبة الصالحة.',
            bodyEn:
              'Ibn al-Qayyim (d. 751 AH / 1350 CE) divides spiritual conditions into sound, hardened, and conflicted/ailing—emphasizing hope and recovery rather than condemnation.',
            relatedArticleIds: ['M01.B03.C01.S01.A02', 'M02.B01.C01.S01.A04'],
            citationRefIds: ['REF-T-007'],
          },
        ],
      },
    ],
  },

  // 9. Ibn al-Qayyim — Madarij al-Salikin
  {
    workId: 'WRK-015',
    scholarId: 'SCH-014',
    refId: 'REF-T-008',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'كتاب مستقل مفصول عن المظلة REF-T-006. يُعرض هنا مدخل دراسي منظم لمنازل السلوك الداخلي دون نسخ التحقيق الحديث.',
    coverageNoticeEn:
      'Standalone record split from REF-T-006. Original analytical overview without reproducing copyrighted annotations.',
    editionDisplayAr: 'دار الكتاب العربي (بيروت)، ط3 (1416 هـ / 1996 م)، 3 مجلدات، تحقيق محمد المعتصم بالله البغدادي',
    editionDisplayEn: 'Dar al-Kitab al-Arabi (Beirut), 3rd ed. (1996), 3 vols.',
    verificationNoteAr: 'تُطابق الصفحات مع الطبعة المعتمدة عند الاقتباس الحرفي.',
    verificationNoteEn: 'Print pagination pending copy check.',
    linkedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A02'],
    keywordsAr: ['مدارج السالكين', 'ابن القيم', 'اليقظة', 'التوبة', 'الطمأنينة', 'السكينة'],
    keywordsEn: ['Madarij al-Salikin', 'spiritual stations', 'tranquility', 'repentance'],
    chapters: [
      {
        id: 'wrk015-ch1',
        chapterNum: 1,
        titleAr: 'التدرج الواقعي في منازل السلوك الداخلي',
        titleEn: 'Gradual Growth Across Spiritual Stations',
        summaryAr: 'فهم التغير النفسي والأخلاقي بوصفه مسارًا متدرجًا من اليقظة إلى الطمأنينة.',
        summaryEn: 'Understanding inner growth as a realistic sequence from awakening to serenity.',
        pages: [
          {
            id: 'wrk015-p1',
            digitalLocation: 1,
            headingAr: 'من «اليقظة» إلى «السكينة» و«الطمأنينة»',
            headingEn: 'From Awakening to Composed Serenity',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'يرسم ابن القيم في «مدارج السالكين» خريطة متدرجة لمنازل القلب والسلوك — مثل اليقظة، والمحاسبة، والتوبة، والصبر، والرضا، والسكينة، والرحمة — ويوازن فيها بين حرارة القصد وبين التزام الدليل الشرعي والواقعية النفسية، محذرًا من الانفلات العاطفي ومن ادعاء الكمال اللحظي.',
            bodyEn:
              'Madarij al-Salikin maps progressive moral-spiritual states—awakening, reflection, repentance, patience, contentment, and tranquility—anchoring emotional intensity in scriptural balance and realism.',
            relatedArticleIds: ['M01.B03.C01.S01.A02', 'M02.B01.C01.S01.A04'],
            citationRefIds: ['REF-T-008'],
          },
        ],
      },
    ],
  },

  // 10. Ibn al-Qayyim — Kitab al-Ruh
  {
    workId: 'WRK-022',
    scholarId: 'SCH-014',
    refId: 'REF-T-019',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'دراسة تحليلية منظمة لأبرز محاور التمييز بين «الروح» و«النفس» في كتاب الروح، مع إبقاء المسائل البرزخية الغيبية قيد المراجعة الشرعية البشرية.',
    coverageNoticeEn:
      'Structured study of ruh vs. nafs distinctions in Kitab al-Ruh; metaphysical barzakh discussions remain pending human Sharia review.',
    editionDisplayAr: 'دار عالم الفوائد (مكة المكرمة) — مشروع آثار ابن القيم (تحقيق محمد عزير شمس)',
    editionDisplayEn: 'Dar Alam al-Fawa’id (Makkah) critical series',
    verificationNoteAr: 'تخريج الأسانيد والأخبار البرزخية قيد المراجعة الشرعية المتخصصة.',
    verificationNoteEn: 'Narration grading pending human Sharia specialist review.',
    linkedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A02'],
    keywordsAr: ['كتاب الروح', 'ابن القيم', 'الروح', 'النفس', 'الفرق بين الروح والنفس'],
    keywordsEn: ['Kitab al-Ruh', 'ruh', 'nafs', 'soul'],
    chapters: [
      {
        id: 'wrk022-ch1',
        chapterNum: 1,
        titleAr: 'مسألة الفرق بين الروح والنفس في الكتاب',
        titleEn: 'Distinguishing Ruh and Nafs',
        summaryAr: 'عرض متوازن لكيفية قراءة ابن القيم للعلاقة بين الروح والنفس دون الخروج عن حدود الغيب.',
        summaryEn: 'Balanced overview of how Kitab al-Ruh navigates ruh/nafs terminology.',
        pages: [
          {
            id: 'wrk022-p1',
            digitalLocation: 1,
            headingAr: 'اتحاد الذات وتنوع الاعتبار والوصف',
            headingEn: 'Unity of Essence, Distinct Functional Aspects',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'يعرض ابن القيم في «كتاب الروح» الأقوال التراثية المختلفة حول العلاقة بين الروح والنفس، ويميل إلى أنها ذات واحدة يُعبّر عنها باعتبارات متمايزة: فتسمّى «روحًا» باعتبار لطافتها وحياتها وتعلّقها بالأمر الإلهي، وتسمّى «نفسًا» باعتبار تدبيرها للبدن وميولها وصفاتها الأخلاقية (الأمارة واللوامة والمطمئنة). وتُقدّم الموسوعة هذا الرأي بوصفه اجتهادًا علميًا محترمًا لا نصًا مقطوعًا به.',
            bodyEn:
              'Ibn al-Qayyim surveys classical views and favors treating ruh and nafs as one reality described from distinct angles—ruh emphasizing animation, nafs emphasizing embodiment and moral states. Zahed frames this honestly as respected classical scholarship.',
            relatedArticleIds: ['M01.B03.C01.S01.A01', 'M01.B03.C01.S01.A02'],
            citationRefIds: ['REF-T-019'],
          },
        ],
      },
    ],
  },

  // 11. Ibn Khaldun — Al-Muqaddimah
  {
    workId: 'WRK-017',
    scholarId: 'SCH-016',
    refId: 'REF-T-014',
    language: 'ar',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'أصل المقدمة ملكية عامة؛ التحقيق النقدي (د. عبد السلام الشدادي 2005) محمي تحقيقيًا. يُعرض هنا دليل دراسي لمباحث التربية والعمران.',
    coverageNoticeEn:
      'Original Muqaddimah is public domain; Cheddadi 2005 critical apparatus is protected. Analytical study provided.',
    editionDisplayAr: 'بيت الفنون والعلوم والآداب (الدار البيضاء)، ط1 (2005 م)، 5 مجلدات، تحقيق د. عبد السلام الشدادي',
    editionDisplayEn: 'Bayt al-Funun (Casablanca), 1st ed. (2005), 5 vols., ed. A. Cheddadi',
    verificationNoteAr: 'أرقام المجلدات والصفحات قيد المطابقة عند الاقتباس الحرفي.',
    verificationNoteEn: 'Volume/page references pending copy verification.',
    linkedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A04'],
    keywordsAr: ['ابن خلدون', 'المقدمة', 'التربية', 'العمران', 'الشدة على المتعلمين'],
    keywordsEn: ['Ibn Khaldun', 'Muqaddimah', 'pedagogy', 'social environment'],
    chapters: [
      {
        id: 'wrk017-ch1',
        chapterNum: 1,
        titleAr: 'فصل في أن الشدة على المتعلمين مضرة بهم',
        titleEn: 'Why Harshness in Education Harms Learners',
        summaryAr: 'قراءة مبكرة في الأثر النفسي والاجتماعي للعنف التربوي مقارنة بالرفق والقدوة.',
        summaryEn: 'A classic observation on how harsh pedagogy damages courage, honesty, and motivation.',
        pages: [
          {
            id: 'wrk017-p1',
            digitalLocation: 1,
            headingAr: 'العنف التربوي يُفسد النفس ويولّد الكذب والمكر',
            headingEn: 'Psychological Cost of Harsh Discipline',
            contentType: 'editorial_study',
            textLang: 'ar',
            bodyAr:
              'أبرز عبد الرحمن بن خلدون (ت 808 هـ / 1406 م) في «المقدمة» — ضمن مباحث التعليم واكتساب الملكات — أن استعمال القهر والشدة المفرطة في تربية الأبناء والطلاب يضيّق النفس، ويذهب بنشاطها، ويحمل المتعلم على الكذب والتصنّع خوفًا من البطش، فتتراجع لديه المروءة والصدق والشجاعة الأخلاقية. وتتناغم هذه الملاحظة التراثية مع الأدلة التربوية المعاصرة حول أثر الأمان العاطفي في التعلم.',
            bodyEn:
              'Ibn Khaldun (d. 808 AH / 1406 CE) warned that excessive harshness narrows learners’ minds, extinguishes curiosity, and drives dishonesty out of fear—corroborating modern educational psychology on emotional safety.',
            relatedArticleIds: ['M01.B01.C01.S01.A02', 'M01.B03.C01.S01.A04'],
            citationRefIds: ['REF-T-014'],
          },
        ],
      },
    ],
  },

  // 12. William James — The Principles of Psychology (1890)
  {
    workId: 'WRK-024',
    scholarId: 'SCH-020',
    refId: 'REF-P-011',
    language: 'en',
    copyrightStatus: 'public_domain',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'الطبعة الإنجليزية الأصلية (1890) ملكية عامة، غير أن النص الكامل (أكثر من 1200 صفحة) غير مُدرج داخل التطبيق. يُعرض هنا عرض دراسي منظم باللغتين لفصل تاريخ علم النفس الحديث عن التراث الإسلامي.',
    coverageNoticeEn:
      'Original 1890 two-volume edition is public domain, though the full 1,200+ page text is not imported in-app. Original bilingual study displayed.',
    editionDisplayAr: 'Henry Holt and Company (New York, 1890), 2 vols.',
    editionDisplayEn: 'Henry Holt and Company (New York, 1890), 2 vols.',
    verificationNoteAr: 'يُدرس تاريخيًا ضمن مسار علم النفس الغربي الحديث المنفصل عن التراث الإسلامي.',
    verificationNoteEn: 'Studied within modern Western psychology history, kept distinct from Islamic heritage.',
    linkedArticleIds: ['M01.B01.C01.S01.A02'],
    keywordsAr: ['ويليام جيمس', 'مبادئ علم النفس', 'تيار الوعي', 'العادة', '1890'],
    keywordsEn: ['William James', 'Principles of Psychology', 'stream of consciousness', 'habit'],
    chapters: [
      {
        id: 'wrk024-ch1',
        chapterNum: 1,
        titleAr: 'تيار الوعي وتكوين العادات والانفعال',
        titleEn: 'Stream of Consciousness, Habit & Emotion',
        summaryAr: 'نظرة نقدية في أبرز إسهامات ويليام جيمس في تأسيس علم النفس الوظيفي الأمريكي.',
        summaryEn: 'Critical survey of William James’s functionalist contributions to modern psychology.',
        pages: [
          {
            id: 'wrk024-p1',
            digitalLocation: 1,
            headingAr: 'الموقع التاريخي (1890 م)',
            headingEn: 'Historical Significance (1890)',
            contentType: 'editorial_study',
            textLang: 'en',
            bodyAr:
              'يُعدّ كتاب ويليام جيمس «مبادئ علم النفس» (1890 م، مجلدان) علامة فارقة في انتقال علم النفس الغربي من تحليل العناصر المجردة إلى دراسة «الوظيفة»: كيف يساعد الوعي والعادة والانفعال الإنسان على التكيف مع بيئته. وفي الوقت نفسه تلاحظ موسوعة الزاهد أن مقاربته البراغماتية للدين تُقرأ بوصفها رؤية فلسفية بشرية لا معيارًا حاكمًا على الحقيقة الإيمانية.',
            bodyEn:
              'William James’s two-volume Principles of Psychology (1890) shifted Western psychology toward function—exploring consciousness as a continuous stream, practical habit formation, and emotion. Zahed values his observational rigor while distinguishing his pragmatist philosophy of religion from revealed Islamic truth.',
            relatedArticleIds: ['M01.B01.C01.S01.A02'],
            citationRefIds: ['REF-P-011', 'REF-P-007'],
          },
        ],
      },
    ],
  },

  // 13. Aaron T. Beck — Cognitive Therapy and the Emotional Disorders (Protected)
  {
    workId: 'WRK-030',
    scholarId: 'SCH-031',
    refId: 'REF-P-003',
    language: 'en',
    copyrightStatus: 'copyrighted_protected',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'كتاب محمي بحقوق النشر (1976). لا يتضمن القارئ أي نص منسوخ من الكتاب، بل يعرض دراسة مفاهيمية أصلية وتقييمًا مقارنًا منضبطًا.',
    coverageNoticeEn:
      'Copyrighted work (1976). Zero protected text is reproduced; original conceptual and comparative analysis only.',
    editionDisplayAr: 'International Universities Press (New York, 1976)',
    editionDisplayEn: 'International Universities Press (New York, 1976)',
    verificationNoteAr: 'مرجع سريري يُلخّص ولا يُستخدم للتشخيص الذاتي أو كبديل عن الطبيب المختص.',
    verificationNoteEn: 'Clinical textbook summarized conceptually; never for self-diagnosis.',
    linkedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
    keywordsAr: ['آرون بيك', 'العلاج المعرفي', 'CBT', 'الأفكار التلقائية', 'التشوهات المعرفية'],
    keywordsEn: ['Aaron Beck', 'cognitive therapy', 'CBT', 'automatic thoughts'],
    chapters: [
      {
        id: 'wrk030-ch1',
        chapterNum: 1,
        titleAr: 'النموذج المعرفي: كيف تشكّل الأفكار الانفعال والسلوك؟',
        titleEn: 'The Cognitive Model: Thoughts, Emotions & Behavior',
        summaryAr: 'تحليل أثر التفسير التلقائي للأحداث في نشوء القلق والحزن وإمكانية اختباره واقعيًا.',
        summaryEn: 'How automatic interpretations shape distress and how evidence-testing restores balance.',
        pages: [
          {
            id: 'wrk030-p1',
            digitalLocation: 1,
            headingAr: 'مناطق التلاقي والاختلاف مع التصور الإسلامي',
            headingEn: 'Convergence & Divergence with Islamic Thought',
            contentType: 'conceptual_analysis',
            textLang: 'ar',
            bodyAr:
              'يرى آرون بيك (1921–2021) أن كثيرًا من المعاناة الانفعالية يتضخم بسبب «الأفكار التلقائية» والتحيزات كالتعميم والتهويل. وتلتقي هذه الأداة العلاجية المثبتة سريريًا مع مبدأ «التبين» وفحص الظنون ومراجعة حديث النفس في التراث الإسلامي. غير أن موسوعة الزاهد تؤكد أن العلاج المعرفي تقنية سريرية محترمة تُفيد في التعامل مع الأعراض، بينما يبقى سؤال «المعنى الوجودي والغاية الأخلاقية» أوسع من التقنية العلاجية وحدها.',
            bodyEn:
              'Aaron Beck (1921–2021) showed how distorted automatic interpretations amplify anxiety and depression—offering evidence-based tools that harmonize constructively with verification and reflective self-correction, while leaving ultimate meaning and ethics to broader moral horizons.',
            relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
            citationRefIds: ['REF-P-003', 'REF-P-008'],
          },
        ],
      },
    ],
  },

  // 14. John Bowlby — Attachment and Loss (Protected)
  {
    workId: 'WRK-032',
    scholarId: 'SCH-033',
    refId: 'REF-E-001',
    language: 'en',
    copyrightStatus: 'copyrighted_protected',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'ثلاثية محمية بحقوق النشر (1969–1980). يُعرض هنا عرض مفاهيمي أصلي فقط دون نسخ أي نص من الثلاثية.',
    coverageNoticeEn:
      'Copyrighted trilogy (1969–1980). Original conceptual study only; zero protected text copied.',
    editionDisplayAr: 'Hogarth Press (UK) / Basic Books (US), 3 vols. (1969, 1973, 1980)',
    editionDisplayEn: 'Hogarth Press / Basic Books, 3 vols. (1969–1980)',
    verificationNoteAr: 'تُقرأ النظرية مع تجنب الحتمية الصارمة: الخبرات المبكرة مؤثرة لكنها ليست قدرًا لا يتغير.',
    verificationNoteEn: 'Read without fatalism: early caregiving matters profoundly without fixing destiny.',
    linkedArticleIds: ['M01.B01.C01.S01.A06', 'M01.B02.C01.S01.A02'],
    keywordsAr: ['جون بولبي', 'التعلق', 'الفقد', 'الطفولة المبكرة', 'الأمان العاطفي'],
    keywordsEn: ['John Bowlby', 'attachment theory', 'loss', 'early caregiving'],
    chapters: [
      {
        id: 'wrk032-ch1',
        chapterNum: 1,
        titleAr: 'الحاجة الفطرية للأمان وأثر الرعاية المبكرة',
        titleEn: 'Innate Need for Security & Caregiving Quality',
        summaryAr: 'قراءة متزنة في نظرية التعلق وعلاقتها برعاية الفطرة والرحمة الأسرية.',
        summaryEn: 'Balanced overview linking attachment insights to nurturing innate disposition.',
        pages: [
          {
            id: 'wrk032-p1',
            digitalLocation: 1,
            headingAr: 'الحوار مع مفهوم الفطرة والرحمة الأسرية',
            headingEn: 'Dialogue with Fitra & Family Mercy',
            contentType: 'conceptual_analysis',
            textLang: 'ar',
            bodyAr:
              'أوضحت ثلاثية جون بولبي (1907–1990) أن الطفل يولد مستعدًا فطريًا للبحث عن «قاعدة آمنة» لدى مقدم الرعاية، وأن الاستجابة الرحيمة المتزنة تبني ثقة داخلية صحية. وتنسجم هذه الملاحظات التجريبية مع المسؤولية الأخلاقية للوالدين في رعاية الفطرة، بشرط عدم تحويلها إلى «لوم حتمي» للآباء أو إنكار لإمكانية الشفاء والنمو في الكبر.',
            bodyEn:
              'John Bowlby’s trilogy (1907–1990) established that infants innately seek a secure base, shaping emotional trust. This resonates with parental stewardship of fitra—while avoiding fatalism or harsh blame toward parents.',
            relatedArticleIds: ['M01.B02.C01.S01.A02', 'M01.B01.C01.S01.A06'],
            citationRefIds: ['REF-E-001'],
          },
        ],
      },
    ],
  },

  // 15. Keshavarzi et al. (Eds.) — TIIP (Protected)
  {
    workId: 'WRK-033',
    scholarId: 'SCH-034',
    refId: 'REF-P-008',
    language: 'en',
    copyrightStatus: 'copyrighted_protected',
    textAvailability: 'editorial_study_only',
    coverageNoticeAr:
      'كتاب أكاديمي محكّم محمي بحقوق النشر (Routledge, 2020). يُعرض هنا تعريف مفاهيمي ونقدي أصلي فقط.',
    coverageNoticeEn:
      'Copyrighted peer-reviewed academic volume (Routledge, 2020). Original conceptual overview only.',
    editionDisplayAr: 'Routledge (2020), ISBN 978-0367488864 / 978-0367488871',
    editionDisplayEn: 'Routledge (2020), 1st ed.',
    verificationNoteAr: 'يُقرأ بوصفه اجتهادًا أكاديميًا معاصرًا قابلًا للنقد والتطوير، لا كنص شرعي ملزم.',
    verificationNoteEn: 'Contemporary academic scholarship open to critique—not scriptural authority.',
    linkedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
    keywordsAr: ['TIIP', 'كيشافارزي', 'رانيا عواد', 'العلاج النفسي الإسلامي التكاملي'],
    keywordsEn: ['TIIP', 'Keshavarzi', 'Awaad', 'integrated psychotherapy'],
    chapters: [
      {
        id: 'wrk033-ch1',
        chapterNum: 1,
        titleAr: 'نموذج العلاج النفسي التكاملي الإسلامي التقليدي (TIIP)',
        titleEn: 'Introducing the TIIP Clinical Framework',
        summaryAr: 'نظرة تعريفية على إحدى أبرز المحاولات المعاصرة لدمج التراث في الممارسة السريرية.',
        summaryEn: 'Overview of a leading peer-reviewed framework integrating Islamic heritage in clinical care.',
        pages: [
          {
            id: 'wrk033-p1',
            digitalLocation: 1,
            headingAr: 'أهميته وموقعه داخل الموسوعة',
            headingEn: 'Role & Epistemic Placement in Zahed',
            contentType: 'conceptual_analysis',
            textLang: 'ar',
            bodyAr:
              'يقدّم الكتاب المحرَّر من هومان كيشافارزي وفهد خان وبلال علي ورانيا عواد محاولة أكاديمية محكّمة لترجمة مفاهيم تراثية (مثل النفس والقلب والعقل والروح) إلى إطار سريري متسق يحترم أخلاقيات الممارسة الطبية المعاصرة. وتحتفي موسوعة الزاهد بهذه الجهود البحثية مع إبقائها في طبقتها الصحيحة: اجتهاد أكاديمي معاصر (P) يُستفاد منه ويُناقش علميًا.',
            bodyEn:
              'Edited by Keshavarzi, Khan, Ali, and Awaad, TIIP exemplifies serious peer-reviewed clinical integration of classical concepts with contemporary therapy ethics. Zahed classifies it transparently in layer P—respected contemporary scholarship rather than dogma.',
            relatedArticleIds: ['M01.B01.C01.S01.A01', 'M01.B01.C01.S01.A06'],
            citationRefIds: ['REF-P-008'],
          },
        ],
      },
    ],
  },
];

// Normalize all 41 Scholar Library works (15 Phase 6 + 26 Phase 7) and attach
// deep multi-chapter original study coverage (3 chapters, 6–7 substantive pages each).
// `legal_full_text` remains strictly 0 until verified complete public-domain/licensed texts are imported.
export const INTERNAL_BOOKS_DB: LibraryBookContent[] = [
  ...INTERNAL_BOOKS_BASE.map((b) => ({
    ...b,
    contentKind: b.contentKind || ('zahed_study' as const),
    copyrightNormalized:
      b.copyrightNormalized ||
      (b.copyrightStatus === 'public_domain'
        ? ('public_domain_verified' as const)
        : b.copyrightStatus === 'open_license'
          ? ('licensed' as const)
          : b.copyrightStatus === 'authorized_permission'
            ? ('permission_granted' as const)
            : ('copyrighted' as const)),
    editionRightsNoteAr:
      b.editionRightsNoteAr ||
      (b.copyrightStatus === 'public_domain'
        ? 'أصل العمل تراث/ملكية عامة، بينما تراعى حقوق التحقيقات أو الترجمات الحديثة.'
        : 'عمل محمي بحقوق النشر؛ يعرض دراسة تحليلية أصلية فقط دون نسخ النص.'),
    editionRightsNoteEn:
      b.editionRightsNoteEn ||
      (b.copyrightStatus === 'public_domain'
        ? 'Original work is public domain; modern critical edition apparatus retains rights.'
        : 'Protected work; displays original analytical study only without reproducing copyrighted text.'),
  })),
  ...INTERNAL_BOOKS_PHASE7,
].map((b) => {
  const expandedChapters = ALL_CHAPTER_EXPANSIONS[b.workId];
  if (!expandedChapters) return b;
  const isPD = b.copyrightStatus === 'public_domain';
  return {
    ...b,
    chapters: expandedChapters,
    coverageNoticeAr: isPD
      ? 'دراسة تحليلية أصلية موسّعة من ثلاثة فصول تغطي السياق وصلب الموضوعات والقراءة النقدية بأسلوب موسوعة الزاهد (أصل الكتاب ملكية عامة، ولا تُدرَج هنا النسخة الحرفية الكاملة المحققة).'
      : 'دراسة موضوعية وتحليلية أصلية موسّعة من ثلاثة فصول تعرض أفكار الكتاب ومحاوره بأسلوبنا الخاص احترامًا لحقوق النشر (دون نسخ النص الحرفي المحمي).',
    coverageNoticeEn: isPD
      ? 'Expanded three-chapter original analytical study covering context, core substance, and critical appraisal in Zahed’s own prose (public-domain original; not the verbatim full critical edition).'
      : 'Expanded three-chapter original thematic study presenting the work’s core ideas in our own words out of respect for copyright (no protected text reproduced).',
  };
});

export const INTERNAL_BOOK_BY_WORK_ID: Record<string, LibraryBookContent> = Object.fromEntries(
  INTERNAL_BOOKS_DB.map((b) => [b.workId, b])
);

