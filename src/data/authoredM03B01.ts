import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 10 Authorship — Volume III, Book M03.B01 (تكوين الشخصية — Formation of Personality)
 * ALL 8 immutable topics authored: M03.B01.C01.S01.A01 through A08.
 * Other books of Volume III (M03.B02–M03.B05) remain deliberately `planned`.
 *
 * Editorial & Epistemic Rules Observed:
 * - Natural, humane Zahed Arabic prose with varied openings and non-uniform rhythm.
 * - Zero canned clichés, zero raw IDs/tags in body prose or headings, zero fabricated quotes or page numbers.
 * - Strict separation between revelation (Q/S), heritage (T), empirical psychology (P/E), and Zahed framing (I).
 * - Internal publication ONLY; human specialist reviews remain strictly `not_started`.
 */

export const AUTHORED_M03_B01: Record<string, FullArticleContent> = {
  'M03.B01.C01.S01.A01': {
    articleId: 'M03.B01.C01.S01.A01',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-011', 'WRK-017', 'WRK-024', 'WRK-033'],
    editorialNoteAr:
      'تأليف موسوعي ضمن المرحلة العاشرة: مدخل تأسيسي لكتاب تكوين الشخصية يضع تعريفًا مرنًا يحمي الإنسان من القولبة والتصنيف الجامد.',
    editorialNoteEn:
      'Phase 10 authoring: opening entry of Formation of Personality establishing a flexible, non-labeling definition of personality.',
    reviewNoteAr: 'نشر تحريري داخلي بعد مراجعة داخلية ثانية؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مطابقة طبعة مرجعية موحدة لمدخل «شكل» في لسان العرب والمفردات',
      'مراجعة شرعية ونفسية ولغوية بشرية مستقلة',
    ],
    openVerificationItemsEn: [
      'Single-edition print lock for lexical sources',
      'Independent human Sharia, psychological, and linguistic reviews',
    ],
    sections: [
      {
        key: 'opening_frame',
        headingAr: 'حين يختصر الناس إنسانًا كاملًا في كلمة واحدة',
        headingEn: 'When a Whole Person Gets Reduced to One Label',
        epistemicTag: 'I',
        bodyAr:
          'كم مرةً سمعنا أحدًا يختم حكمه على إنسان بعبارة قاطعة: «هذا عصبي بطبعه»، أو «فلان أناني لا يتغير»، أو «تلك شخصية ضعيفة»؟ في لحظة واحدة تُطوى سنوات من الظروف والآلام والتحولات، ويُعلَّق على المرء ملصق ثابت كأنه قطعة أثاث لا كائن حي.\n\nتبدأ دراسة الشخصية في موسوعة الزاهد من رفض هذه العجلة. فالشخصية ليست تمثالًا صُبَّ في قالب وانتهى أمره، بل نمط حيّ ومتحرك نسبيًا من طرق التفكير والشعور والاستجابة والسلوك، يتشكل بالتدريج عبر تفاعل الاستعداد الفطري، والتنشئة، والخبرات، والقيم المختارة، والعادات اليومية.',
        bodyEn:
          'How often is someone summed up in a single verdict—"hot-tempered," "hopelessly stubborn," or "weak"? In one breath, years of history and circumstance collapse into a permanent sticker.\n\nZahed begins the study of personality by refusing that haste. Personality is not a finished statue cast in iron; it is a relatively enduring yet living pattern of thinking, feeling, and acting shaped through innate temperament, upbringing, lived experience, chosen values, and recurring habits.',
        citationIds: ['REF-I-001', 'REF-T-011'],
      },
      {
        key: 'scriptural_lens',
        headingAr: 'الشاكلة في القرآن: خصوصية المسار مع قابلية التزكية',
        headingEn: 'Distinct Orientation Alongside Moral Agency',
        epistemicTag: 'Q',
        bodyAr:
          'يعبّر القرآن الكريم عن هذا النمط الداخلي بكلمة لافتة في سورة الإسراء (الآية ٨٤): ﴿قُلْ كُلٌّ يَعْمَلُ عَلَىٰ شَاكِلَتِهِ﴾. وقد توسع المفسرون وأهل اللغة في بيان معنى «الشاكلة»، فدارت شروحهم بين الطبيعة والمذهب والطريقة التي اعتادها الإنسان واستقر عليها فعله.\n\nوالتمييز المعرفي هنا واجب: لفظ الآية من طبقة الوحي، أما ربطه بديناميكيات الشخصية الحديثة فهو اجتهاد تفسيري وتحريري لا يُفرض على النص فرضًا. ومع ذلك، يلتقي المعنى العام مع حقيقة واقعية أخرى يقررها الوحي في سورة الشمس (الآيات ٧–٩) من قابلية النفس للتزكية والارتقاء، وفي سورة الرعد (الآية ١١) من أن التغيير الخارجي يبدأ من حركة الإنسان الداخلية.',
        bodyEn:
          'The Quran names a person’s characteristic orientation with a striking term in Surah al-Isra (17:84): each acts according to their manner or disposition (shakilah). Classical exegetes and lexicographers explained it around accustomed way, temperament, and settled path.\n\nEpistemic care matters here: scriptural wording belongs to revelation, while dialogue with modern personality science belongs to interpretive reflection. That insight stands right beside the Quranic assurance that the soul remains open to refinement (91:7–9) and inner renewal (13:11).',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010'],
      },
      {
        key: 'modern_science',
        headingAr: 'كيف يعرّف علم النفس الحديث الشخصية وحدود اختبارات الأنماط؟',
        headingEn: 'Empirical Views & the Limits of Personality Tests',
        epistemicTag: 'P',
        bodyAr:
          'في الأدبيات المعاصرة، لا يوجد تعريف واحد مغلق يتفق عليه جميع الباحثين، لكن معظم المدارس تلتقي على أن الشخصية تشير إلى اتساق نسبي في الميول والانفعالات وأنماط التكيف يميّز فردًا عن غيره، مع استمرار قابليتها للتطور عبر مراحل العمر. وتدرس الأبحاث هذه الأنماط عبر سمات كبرى قابلة للقياس الإحصائي بدرجات متصلة، وليس عبر خانات صلبة يفصل بينها جدار.\n\nأما اختبارات الأنماط الشائعة على الإنترنت التي تصنّف الناس في أربعة أحرف أو صناديق مغلقة، فكثير منها يفتقر إلى ثبات علمي رصين. قد تكون نافعة أحيانًا كأداة خفيفة لبدء حوار عن الذات، لكن تحويلها إلى حكم نهائي على قدرات الإنسان أو زواجه أو مستقبله خطأ منهجي يضيّق الأفق البشري.',
        bodyEn:
          'Contemporary psychology holds no single locked definition of personality, yet broad consensus describes it as relatively consistent tendencies in thought, emotion, and adaptation that evolve across the lifespan. Research favors continuous dimensions rather than airtight boxes.\n\nPopular internet quizzes sorting everyone into rigid letter-codes frequently lack strong empirical reliability. At best they spark light reflection; treated as permanent verdicts on careers or relationships, they narrow human possibility.',
        citationIds: ['REF-P-004', 'REF-P-006', 'REF-P-007'],
      },
      {
        key: 'practice_ethics',
        headingAr: 'التمييز بين الشخصية والاضطراب: عدلٌ ورحمة في الحكم',
        headingEn: 'Separating Personality From Clinical Disorder',
        epistemicTag: 'I',
        bodyAr:
          'حين يتعثر إنسان في تواصله أو يغلب عليه التوتر أو الحذر المفرط، يحتاج إلى فهم طبقته الحقيقية قبل إطلاق الوصف. فالشخصية المتزنة تتسع لميول متنوعة كالهدوء أو الحيوية أو التحفظ أو الانطلاق، ولا تُعد هذه الصفات عيبًا ولا مرضًا. أما الاضطراب النفسي أو اضطراب الشخصية السريري فحالة متخصصة تسبّب ضيقًا مزمنًا أو تعطيلًا واضحًا للوظيفة والعلاقات، ولا يُشخَّص إلا على يد مختص مؤهل وفق معايير طبية معتمدة.\n\nمن هنا تبدأ المروءة والرحمة: أن نصف السلوك المعيّن حين يحتاج تقويمًا، لا أن نهدم قيمة الإنسان كلها في جملة واحدة.',
        bodyEn:
          'Normal personality spans rich variety—quiet or lively, cautious or expressive—none of which equals illness. A clinical personality or mental disorder involves persistent distress or impairment evaluated solely by licensed professionals using established criteria.\n\nFairness and mercy begin right there: addressing a specific behavior when needed without crushing a person’s whole dignity under one harsh word.',
        bulletsAr: [
          'استبدل وصف «أنت فوضوي لا تُصلَح» بعبارة «هذه المهمة تحتاج ترتيبًا أوضح وخطوة أصغر».',
          'فرّق بين الطبع الهادئ أو الانطوائي وبين العزلة الاكتئابية التي تؤلم صاحبها وتحتاج دعمًا.',
          'اجعل نتائج أي اختبار ذاتي سؤالًا للتأمل الهادئ لا سجنًا يمنعك من تعلم مهارة جديدة.',
        ],
        bulletsEn: [
          'Replace "you are hopelessly messy" with "this task needs a clearer step."',
          'Distinguish quiet introversion from painful depressive withdrawal needing support.',
          'Treat any self-assessment as a calm mirror, never a cage blocking new growth.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الشخصية تكتمل نهائيًا في الطفولة أو عند سن الثلاثين ولا تقبل التعديل بعد ذلك.',
      'استخدام اختبارات الأنماط الشعبية لإصدار أحكام مصيرية على الأفراد أو الزواج أو العمل.',
      'الخلط بين اختلاف الطبائع السوي وبين المرض النفسي أو ضعف الإيمان.',
    ],
    misconceptionsEn: [
      'Believing personality locks forever in childhood with zero room for later growth.',
      'Using popular quiz labels to make definitive judgments about careers or marriage.',
      'Confusing normal temperament variety with disorder or weak faith.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن فعلًا أن تتغير شخصية الإنسان بعد أن يكبر؟',
        a: 'الاستعدادات الأساسية لا تنقلب بين ليلة وضحاها، لكن القيم والوعي والعادات والبيئة والخبرات العميقة تُعدّل التعبير السلوكي بدرجة ملموسة ومستمرة طوال الحياة.',
      },
      {
        q: 'ما الفرق بين الطبع والشخصية والخلق؟',
        a: 'الطبع أقرب إلى الميل الفطري المبكر، والخلق يشير إلى القيم المستقرة ذات البُعد الأخلاقي، أما الشخصية فتجمع الإطار الأوسع الذي يلتقي فيه الطبع والتفكير والعادة والسياق.',
      },
    ],
    faqsEn: [
      {
        q: 'Can personality genuinely change in adulthood?',
        a: 'Core tendencies rarely flip overnight, yet conscious values, daily habits, surroundings, and meaningful experiences reshape how traits express across the entire lifespan.',
      },
      {
        q: 'How do temperament, character, and personality differ?',
        a: 'Temperament reflects early innate inclinations; character points to settled moral qualities; personality encompasses the wider living pattern uniting temperament, thought, habit, and context.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010', 'REF-T-011', 'REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-006', 'REF-P-007', 'REF-I-001'],
  },

  'M03.B01.C01.S01.A02': {
    articleId: 'M03.B01.C01.S01.A02',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-024', 'WRK-030'],
    editorialNoteAr:
      'تأليف موسوعي ضمن المرحلة العاشرة يتناول التفاعل بين الوراثة والبيئة بعيدًا عن الجبرية البيولوجية أو المثالية البيئية المطلقة.',
    editorialNoteEn:
      'Phase 10 authoring examining the dynamic interaction of heredity and environment without fatalism on either side.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة علمية متخصصة في علم النفس السلوكي والتنموي البشري'],
    openVerificationItemsEn: ['Independent human developmental and behavioral science review'],
    sections: [
      {
        key: 'beyond_false_debate',
        headingAr: 'سؤال خاطئ طال أمده: هل يغلب الطبع أم التنشئة؟',
        headingEn: 'An Outgrown Question: Nature Against Nurture',
        epistemicTag: 'P',
        bodyAr:
          'لطالما استُهلكت المناقشات في جدل حاد بين معسكرين: فريق يرى أن الإنسان محكوم بجيناته ومزاجه الفطري فلا فائدة من التربية، وفريق آخر يرى أن الطفل صفحة بيضاء تمامًا يمكن تشكيلها كما نشاء لو أحسنّا الظروف. وقد تجاوز البحث العلمي المعاصر هذا التقابل الساذج؛ فالوراثة والبيئة لا تعملان كخصمين يزيح أحدهما الآخر، بل كخيوط نسيج واحد يتداخل في كل مرحلة من مراحل النمو.\n\nيمنحنا الاستعداد الوراثي «نطاقًا» من القابلية والميول—كسرعة الاستثارة أو درجة الهدوء أو سرعة التأقلم—بينما تحدد الأسرة والأمان العاطفي والمدرسة والثقافة والفرص والاختيارات الشخصية أين يستقر الإنسان داخل هذا النطاق وكيف يوظّف طاقاته.',
        bodyEn:
          'Long debates pitted biology against upbringing as rival winners. Contemporary science has largely left that false duel behind: genes and environment never fight as separate boxes—they weave together across every stage of growth.\n\nInnate predisposition outlines a range of sensitivity and tempo, while family safety, schooling, culture, opportunity, and personal choice shape where a person settles within that range and how those tendencies mature.',
        citationIds: ['REF-P-005', 'REF-P-006'],
      },
      {
        key: 'heritage_balance',
        headingAr: 'نظرة التراث: بين أصل الفطرة وأثر العوائد والبيئة',
        headingEn: 'Classical Insight: Fitrah Meets Lived Surroundings',
        epistemicTag: 'T',
        bodyAr:
          'في المرجعية النبوية، يشير الحديث المتفق عليه إلى أن «كل مولود يولد على الفطرة»، وأن التوجيه الأسري والاجتماعي يؤثر بعمق في تشكيل المسار اللاحق للإنسان. وعلى صعيد التحليل الاجتماعي التراثي، أبرز ابن خلدون في «المقدمة» كيف تصنع البيئة المعيشية والمهنة وأسلوب التعليم عوائد الإنسان وطبائعه بالتدريج، حتى إنه قرر أن المرء ابن مألوفه وعوائده بقدر كبير.\n\nهذا التوازن يحمي الوالدين والمربين من وهمين متقابلين: وهم الغطرسة الذي يظن المربي قادرًا على صبّ ابنه في نسخة مطابقة لتمنياته، ووهم الاستسلام الذي يبرر الإهمال بالقول «هكذا خُلق فلا أمل فيه».',
        bodyEn:
          'Prophetic tradition affirms that every child is born upon innate soundness (fitrah), while family and cultural surroundings profoundly influence the direction later taken. Ibn Khaldun similarly emphasized in the Muqaddimah how livelihood, setting, and teaching gradually sculpt enduring habits.\n\nThat balance guards caregivers against two opposite illusions: believing we can manufacture an exact replica of our wishes, or shrugging off responsibility with "that is just how they were born."',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-014'],
      },
      {
        key: 'practical_meaning',
        headingAr: 'ما الذي يتغير حين نفهم هذا التفاعل بواقعية؟',
        headingEn: 'What Shifts When We Accept Real Interaction',
        epistemicTag: 'I',
        bodyAr:
          'حين يدرك الإنسان أن لديه مزاجًا فطريًا لا يختاره بالكامل وبيئةً واختيارات يملك جزءًا واسعًا من إدارتها، يهدأ قلقه وتزداد حكمته. فالأم التي تكتشف أن طفلها سريع الحساسية أمام الضجيج لا تتهمه بالدلال، بل تمنحه مساحة انتقال هادئة وتدرّبه بلطف على التكيف؛ والشاب الذي يدرك أنه ينجرف سريعًا مع الأجواء المشتتة يصمّم مكتبه وهاتفه ورفقته بدل الاعتماد على لوم النفس بعد كل تعثر.\n\nهنا يظهر المعنى العملي للعدل مع الذات: لا ننكر حدود البداية، ولا نُسلِّم للحدود كأنها قدر مغلق، بل نعمل بذكاء ورفق ضمن المساحة المتاحة.',
        bodyEn:
          'Seeing innate tempo beside modifiable surroundings lowers panic and sharpens wisdom. A parent whose child feels overwhelmed by loud rooms stops accusing them of fussiness and builds calmer transitions instead. A student prone to distraction redesigns phone habits and study spaces rather than relying on guilt after losing an evening.\n\nThat is practical justice toward ourselves: honoring starting limits without treating them as locked fate.',
        citationIds: ['REF-P-006', 'REF-T-014', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'إعفاء الإنسان تمامًا من مسؤولية سلوكه المؤذي بحجة «الوراثة» وحدها.',
      'تحميل الوالدين وحدهم مئة بالمئة من مسؤولية طباع أبنائهم رغم تنوع الاستعدادات الفطرية.',
    ],
    misconceptionsEn: [
      'Excusing harmful adult conduct entirely through genetics alone.',
      'Blaming parents completely for every trait despite real innate temperament differences.',
    ],
    faqsAr: [
      {
        q: 'لماذا يختلف إخوة نشؤوا في البيت نفسه اختلافًا واضحًا؟',
        a: 'لأن كل طفل يدخل البيت باستعداد وراثي ومزاجي مختلف، كما أن «البيئة المشتركة» لا تُختبر بالطريقة نفسها؛ فترتيب الميلاد، ووضع الوالدين المادي والنفسي في كل سنة، وتجارب المدرسة والأصدقاء تصنع لكل أخ مسارًا خاصًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Why can siblings raised in the same home turn out so differently?',
        a: 'Each child arrives with distinct temperament and experiences a different version of the family timeline—birth order, shifting parental stress, peers, and teachers all create unique environments.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-014', 'REF-P-005', 'REF-P-006', 'REF-I-001'],
  },

  'M03.B01.C01.S01.A03': {
    articleId: 'M03.B01.C01.S01.A03',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-026', 'WRK-030', 'WRK-033'],
    editorialNoteAr:
      'تأليف موسوعي ضمن المرحلة العاشرة يوضح أثر التنشئة والأمان المبكر دون الوقوع في حتمية تدمّر أمل التعافي والنمو.',
    editorialNoteEn:
      'Phase 10 authoring honoring the weight of early experience while firmly rejecting fatalistic despair.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة سريرية ونمائية بشرية مستقلة حول الصدمة المبكرة والتعلق'],
    openVerificationItemsEn: ['Independent clinical developmental review on early adversity and attachment'],
    sections: [
      {
        key: 'early_imprint',
        headingAr: 'أثر البدايات الأولى: لماذا تبقى كلمات الصغر عالية الصوت؟',
        headingEn: 'Why Early Voices Echo Long Into Adulthood',
        epistemicTag: 'E',
        bodyAr:
          'يتعلم الطفل في سنواته الأولى لغته الأولى عن العالم قبل أن يمتلك مفردات المجردات والفلسفة: هل المكان آمن أم مخيف؟ هل خطئي يُقابَل بتصحيح هادئ أم بإهانة؟ وهل أستحق الحب حين أتعب أم حين أُتقن فقط؟ توضّح أبحاث التعلق والنمو، ومن أبرز أسسها أعمال جون بولبي، أن توفر راعٍ يمكن الاعتماد عليه في لحظات الخوف يبني داخل الطفل إحساسًا مبدئيًا بالأمان والثقة يرافقه في علاقاته اللاحقة.\n\nوقد سبقت الملاحظة التربوية في التراث الإسلامي إلى التقاط هذه الحساسية نفسها؛ إذ حذّر ابن خلدون من أن القسوة والشدة على الصغار تطفئ شجاعتهم وتدفعهم إلى الخوف والكذب اتقاءً للعقاب، وهو تحذير يوضح مدى عمق الربط بين الأمان النفسي المبكر وبين الصدق والمرونة.',
        bodyEn:
          'Long before abstract vocabulary arrives, a child absorbs a first language about safety: is this world trustworthy, are mistakes met with calm repair or humiliation, and am I loved only when performing? Attachment research anchored by John Bowlby illuminates how dependable care fosters an inner sense of security supporting future relationships.\n\nClassical pedagogy echoed that sensitivity sharply: Ibn Khaldun warned that harsh domination drains children’s courage and teaches concealment merely to dodge pain.',
        citationIds: ['REF-E-001', 'REF-T-014'],
      },
      {
        key: 'no_fatalism',
        headingAr: 'الطفولة تترك أثرًا لكنها لا توقّع حكمًا مؤبدًا',
        headingEn: 'Influence Is Not a Life Sentence',
        epistemicTag: 'P',
        bodyAr:
          'أحيانًا يتحوّل الحديث الشعبي عن «جراح الطفولة» إلى قفص جديد: يظن البالغ أن أي تجربة قاسية مرّ بها قد حطّمت مستقبله إلى الأبد. وهذا التعميم يظلم الإنسان كما يظلم العلم. فالمراجعة البحثية لنتائج النمو تؤكد وجود ظاهرة المرونة والتعافي؛ فالدماغ والعلاقات والقناعات تحتفظ بقدرة معتبرة على إعادة التنظيم حين تتوفر علاقة آمنة في الرشد، أو وعي ناضج، أو دعم علاجي متخصص عند آثار الصدمات العميقة.\n\nالتوازن الأصح إذن يجمع بين الإنصاف والرجاء: نعترف بأن القسوة أو الإهمال في الصغر أوجعا الطفل فعلًا وخلّفا أنماط دفاع مفهومة، ثم نمنح البالغ الحق والمساعدة ليصنع لنفسه اليوم استجابة أرحم وأكثر حرية.',
        bodyEn:
          'Popular talk of "childhood wounds" can accidentally build a fresh prison, persuading adults that early pain permanently broke them. Sound developmental science rejects that fatalism. Human brains, bonds, and beliefs retain meaningful capacity to adapt through safe adult relationships, lucid insight, and—when trauma runs deep—skilled professional therapy.\n\nHealthy realism holds truth and hope together: it acknowledges real early hurt without handing yesterday total veto power over tomorrow.',
        citationIds: ['REF-E-001', 'REF-P-004', 'REF-P-003'],
      },
      {
        key: 'parents_mercy',
        headingAr: 'كلمة هادئة للآباء: التربية الصالحة لا تشترط الكمال',
        headingEn: 'A Gentle Word for Parents: Repair Beats Perfection',
        epistemicTag: 'I',
        bodyAr:
          'من رحمة الله بعباده أن الأسر المستقرة لا تقوم على آباء خالين من الغضب أو التعب أو الخطأ، بل على آباء يعتذرون حين يخطئون، ويعيدون ترميم الصلة بعد لحظة التوتر، ويفصلون بين حبّهم الثابت للطفل وبين اعتراضهم على سلوك عابر. إن الاعتذار المهذّب للطفل لا يسقط هيبة المربي؛ بل يعلّمه بالمشاهدة الحية معنى الفروسية والصدق وجبر الخاطر.',
        bodyEn:
          'Healthy homes do not rest on flawless parents immune to fatigue or irritation. They rest on caregivers willing to apologize when wrong, repair tension gently, and separate steady love from correction of a fleeting mistake. A sincere apology never weakens parental dignity—it teaches truthfulness and repair by living example.',
        citationIds: ['REF-I-001', 'REF-S-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن كل صعوبة يواجهها البالغ سببها الحصري خطأ قديم من الوالدين.',
      'تفسير التربية الرحيمة على أنها ترك للحدود والقواعد الضرورية لنمو الطفل.',
    ],
    misconceptionsEn: [
      'Assuming every adult struggle traces solely to past parental failure.',
      'Confusing compassionate parenting with abandoning healthy, clear boundaries.',
    ],
    faqsAr: [
      {
        q: 'هل فات أوان بناء الأمان النفسي لمن نشأ في بيت قاسٍ؟',
        a: 'لا يفوت الأوان. يحتاج التعافي أحيانًا إلى وقت وعلاقات أمينة وتعلّم مهارات جديدة—وأحيانًا إلى دعم نفسي متخصص—لكنه مسار واقعي متاح.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it too late to build emotional security after a harsh upbringing?',
        a: 'No. Repair often takes patience, trustworthy bonds, new daily skills—and sometimes specialized clinical support—yet meaningful healing remains genuinely possible.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-014', 'REF-E-001', 'REF-P-003', 'REF-P-004', 'REF-I-001'],
  },

  'M03.B01.C01.S01.A04': {
    articleId: 'M03.B01.C01.S01.A04',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-015', 'WRK-019', 'WRK-030'],
    editorialNoteAr:
      'تأليف موسوعي ضمن المرحلة العاشرة يعالج أثر الخبرات الحياتية والأزمات دون تمجيد الألم أو تحميل المتألم مسؤولية تتجاوز طاقته.',
    editorialNoteEn:
      'Phase 10 authoring exploring how life milestones and adversity reshape perspective without romanticizing suffering.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية سريرية وشرعية حول الصدمة والفقد والمرونة'],
    openVerificationItemsEn: ['Independent clinical and Sharia review on loss, trauma, and resilience'],
    sections: [
      {
        key: 'story_not_event',
        headingAr: 'الموقف الواحد يترك أثرين مختلفين',
        headingEn: 'One Event, Different Living Stories',
        epistemicTag: 'P',
        bodyAr:
          'لا تصنع التجربة القاسية وحدها ملامح الشخصية بمعزل عن معناها ومقدار الدعم المصاحب لها. ففقدان عمل، أو إخفاق دراسي، أو مرض عابر، أو خيانة ثقة، كلها مواقف تهز توازن الإنسان وتدفعه إلى مراجعة حساباته. غير أن المسار الذي تؤول إليه الخبرة يتوقف على عوامل متشابكة: شدة الصدمة، ووجود أذن مصغية ومجتمع رحيم، ومدى استعداد الإنسان لمراجعة أفكاره القاسية عن نفسه دون أن يجرد نفسه من كرامتها.\n\nوتبرز أدبيات العلاج المعرفي المعاصر التي طوّرها آرون بيك أن التفسيرات التلقائية المتطرفة التي تتبع الأزمات—مثل «فشلت إذن أنا فاشل دائمًا» أو «لا أمان مع أحد إطلاقًا»—تثبّت الألم أكثر من الحدث نفسه، بينما يساعد فحص هذه الاستنتاجات بلطف على استعادة الرؤية الواقعية.',
        bodyEn:
          'Difficult events rarely sculpt character alone, detached from meaning and support. Job loss, failure, illness, or betrayal all shake equilibrium; what follows depends on intensity, trustworthy companionship, and whether harsh sweeping conclusions harden into identity.\n\nCognitive research associated with Aaron Beck notes that extreme automatic thoughts—such as "I failed once, so I am a failure forever"—prolong suffering far beyond the original blow, while calm reality-checking restores balanced footing.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'no_toxic_glorification',
        headingAr: 'تنبيه أخلاقي مهم: لا نُمجّد الألم ولا نطلب من الموجوع أن يضحك فورًا',
        headingEn: 'No Glorifying Pain or Forcing Instant Positivity',
        epistemicTag: 'I',
        bodyAr:
          'يتداول البعض شعارات تبعث على الضغط بدل المواساة، مثل «الضربة التي لا تقتلك تقويك دائمًا». الحقيقة الإنسانية أصدق وأرحم من ذلك: هناك أزمات تُنضج البصيرة وتعمّق الرحمة بالآخرين، وهناك مصائب تُتعب القلب وتُنهك الجسد وتترك ندبة تحتاج زمنًا وعلاجًا وحنانًا حتى تهدأ. والنضج ليس إجبار المتألم على الابتسام الفوري، بل الاعتراف بحجم فقده دون استخفاف، ثم مرافقته خطوة بخطوة حتى يجد معناه المتجدد حين يصبح مستعدًا.\n\nوفي التراث التأملي، كما يظهر في صفحات «صيد الخاطر» لابن الجوزي، لا تُخفى لحظات الانكسار والحيرة، بل تُدوَّن بصراحة ثم تُوزَن بالأمل والعقل والعمل المتزن.',
        bodyEn:
          'Easy slogans like "what does not kill you automatically makes you stronger" can pressure hurting people instead of comforting them. Truth is gentler: some trials deepen wisdom and compassion, while others genuinely exhaust body and mind and require time, listening, and clinical care.\n\nCandid classical journals like Ibn al-Jawzi’s Sayd al-Khatir refuse to conceal ache or confusion—naming strain honestly before weighing it with patience and grounded hope.',
        citationIds: ['REF-T-016', 'REF-T-008', 'REF-I-001'],
      },
      {
        key: 'meaningful_growth',
        headingAr: 'متى تتحول الخبرة إلى حكمة لا إلى مرارة؟',
        headingEn: 'Turning Hardship Into Wisdom Rather Than Bitterness',
        epistemicTag: 'I',
        bodyAr:
          'حين يأخذ الجرح حقه من الصبر والمداواة، تساعد ثلاث أسئلة هادئة على استخلاص البصيرة دون جلد للذات:',
        bodyEn:
          'Once a wound has room to breathe and heal, three calm questions distill wisdom without self-blame:',
        bulletsAr: [
          'ما الحدود الواقعية أو المهارة العملية التي كشفها لي هذا الموقف لأحمي بها نفسي مستقبلًا؟',
          'هل أتعامل اليوم مع الناس بخوف متعمم سببه موقف قديم، أم بتقدير عادل لكل شخص بحسبه؟',
          'كيف أسمح للألم الذي عرفته أن يلين قلبي على المتألمين بدل أن يقسّيه عليهم؟',
        ],
        bulletsEn: [
          'What practical boundary or skill did this experience teach me for healthier future steps?',
          'Am I reacting to present people through an old generalized scar, or fairly one person at a time?',
          'How can knowing pain soften my mercy toward others rather than hardening me?',
        ],
        citationIds: ['REF-I-001', 'REF-P-003'],
      },
    ],
    misconceptionsAr: [
      'ظن أن الحزن الطبيعي بعد الفقد أو الخسارة علامة ضعف في الإيمان أو الشخصية.',
      'توقع أن يمر الجميع بالتعافي بالسرعة نفسها والطريقة نفسها.',
    ],
    misconceptionsEn: [
      'Mistaking healthy grief after loss for weak faith or fragile character.',
      'Expecting every person to heal at the exact same speed or pattern.',
    ],
    faqsAr: [
      {
        q: 'هل يجب أن أجد «فائدة» فورية لكل مصيبة؟',
        a: 'لا. أحيانًا يكون الموقف مؤلمًا وكفى، ومحاولة اختلاق حكمة متسرعة تزيد العبء. يكفي أن تأخذ وقتك وأن تحتمي بالصبر والدعم الصادق، ثم تظهر المعاني على مهل حين تهدأ العاصفة.',
      },
    ],
    faqsEn: [
      {
        q: 'Must I find an instant silver lining in every crisis?',
        a: 'No. Sometimes pain is simply heavy, and forcing quick meaning adds burden. Resting in patience and real support comes first; clarity often arrives quietly later.',
      },
    ],
    refIds: ['REF-T-008', 'REF-T-016', 'REF-P-003', 'REF-P-004', 'REF-I-001'],
  },

  'M03.B01.C01.S01.A05': {
    articleId: 'M03.B01.C01.S01.A05',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-005', 'WRK-016', 'WRK-030'],
    editorialNoteAr:
      'تأليف موسوعي ضمن المرحلة العاشرة يعالج أثر القيم والمعتقدات في اتزان الشخصية واتخاذ القرار، مع التفريق بين القناعة الحرة والشعارات المتوارثة.',
    editorialNoteEn:
      'Phase 10 authoring examining how core values and beliefs guide consistent conduct and calm decision-making.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human Sharia and psychological reviews'],
    sections: [
      {
        key: 'compass_not_slogan',
        headingAr: 'القيم الحقيقية تظهر عند الكُلفة لا على الجدران',
        headingEn: 'Real Values Show Up When They Cost Something',
        epistemicTag: 'I',
        bodyAr:
          'من السهل أن يكتب الإنسان قائمةً طويلةً من الفضائل التي يعجب بها، لكن القيمة لا تصير جزءًا من الشخصية إلا حين تحكم القرار في لحظة ضغط أو إغراء أو خلاف. فالصدق الذي يُقال حين يكون ثمنه اعترافًا بخطأ، والأمانة التي تُحفظ حين يغيب الرقيب، والعدل الذي يُمارَس حتى مع من لا نحب—تلك هي المعايير التي تكشف البوصلة الحقيقية للقلب.\n\nوتنسجم هذه النظرة مع الأصل النبوي الثابت في صحيح البخاري ومسلم حول مركزية النية والقصد في توجيه العمل، كما توضحه تحليلات الحارث المحاسبي حول فحص الدافع الباطن قبل الاطمئنان إلى ظاهر الفعل.',
        bodyEn:
          'Listing admirable virtues on paper is effortless; a value enters character only when it governs a costly choice under pressure or temptation. Truthfulness that admits fault, trustworthiness unwatched, and fairness extended toward someone we dislike reveal the compass truly guiding the heart.\n\nThis echoes the foundational Prophetic principle of intention (Sahih al-Bukhari #1; Sahih Muslim #1907) alongside al-Muhasibi’s careful attention to inner motive beneath outward form.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-001'],
      },
      {
        key: 'cognitive_beliefs',
        headingAr: 'الفرق بين القيم الهادية والمعتقدات الخاطئة عن الذات',
        headingEn: 'Guiding Values vs. Distorted Core Beliefs',
        epistemicTag: 'P',
        bodyAr:
          'تُذكّرنا دراسة الإدراك الحديثة بأن كلمة «معتقدات» تشمل طبقتين مختلفتين يجب ألا تختلطا: الأولى قيم ومبادئ أخلاقية وإيمانية يختارها الإنسان لتوجيه حياته بالحق والرحمة والكرامة؛ والثانية افتراضات داخلية خفية قد تتكون في ظروف قاسية وتُشبه الأحكام الظالمة على الذات، مثل «لا قيمة لي ما لم يرضَ عني الجميع» أو «أي خطأ صغير يعني أنني مرفوض».\n\nوحين تتصادم هاتان الطبقتان، يتعب المرء دون أن يدرك السبب: فقد يؤمن بالرحمة نظريًا وهو يعامل نفسه بقسوة لا تعرف الصفح! لذلك تساعد المراجعة الهادئة للمعتقدات غير المنصفة على أن تصبح القيم مصدر طمأنينة وحرية لا مصدر توتر دائم.',
        bodyEn:
          'Cognitive science clarifies a vital distinction inside the word "beliefs." Guiding moral and faith values chosen consciously orient life toward truth, mercy, and dignity; meanwhile, harsh hidden assumptions picked up under strain—like "I am worthless unless everyone approves" or "one mistake makes me unlovable"—quietly corrode peace.\n\nWhen those two clash, people grow exhausted without knowing why: praising mercy aloud while denying it to themselves. Gentle scrutiny frees values to anchor calm rather than chronic tension.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'maqasid_harmony',
        headingAr: 'حين تجتمع القيمة بالواقعية والمروءة',
        headingEn: 'Values Aligned With Wisdom & Dignity',
        epistemicTag: 'T',
        bodyAr:
          'تحمي القراءة المقاصدية للتراث—كما بلورها الشاطبي في «الموافقات»—المبادئ من الجمود أو القسوة، فتذكّر بأن الغاية الكبرى للشريعة والأخلاق هي حفظ الإنسان وكرامته وعقله وأسرته وماله ورفع الحرج عنه. فكل مبدأ حقيقي يعينك على الإنصاف ويحررك من عبودية المال والمظاهر؛ وهو جوهر الزهد النافع كما تفهمه موسوعة الزاهد.',
        bodyEn:
          'The purposeful framework crystallized by al-Shatibi guards values from harsh formalism by anchoring them in protection of life, intellect, family, livelihood, and relief from crushing hardship—echoing living zuhd that frees the heart while building society.',
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين التمسك بالمبادئ الثابتة وبين العناد والتعصب لآراء عابرة.',
      'ظن أن مراجعة الافتراضات القاسية عن النفس تعني التخلي عن القيم الدينية أو الأخلاقية.',
    ],
    misconceptionsEn: [
      'Confusing steady moral principles with stubborn rigidity over minor opinions.',
      'Thinking that questioning harsh self-beliefs weakens faith or ethics.',
    ],
    faqsAr: [
      {
        q: 'كيف أعرف أن قيمي متسقة مع حياتي اليومية؟',
        a: 'انظر بصدق إلى أين يذهب وقتك ومالك ورد فعلك عند الغضب؛ فالموارد والانفعالات في لحظات الاختبار تكشف ترتيب القيم الفعلي أكثر من الكلام النظري.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I tell if my daily life aligns with my stated values?',
        a: 'Look honestly at where your time, money, and reactions under stress go; lived choices under pressure reveal real priorities far more reliably than ideals on paper.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-009', 'REF-P-003', 'REF-P-004', 'REF-I-001'],
  },

  'M03.B01.C01.S01.A06': {
    articleId: 'M03.B01.C01.S01.A06',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-009', 'WRK-017', 'WRK-024', 'WRK-032'],
    editorialNoteAr:
      'تأليف موسوعي ضمن المرحلة العاشرة يعرض تكوّن العادة وتعديلها بدمج ملاحظات ابن مسكويه وابن خلدون مع ويليام جيمس والبحث المعرفي السلوكي الحديث.',
    editorialNoteEn:
      'Phase 10 authoring bridging classical habit wisdom with William James and behavioral learning science.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية سلوكية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human behavioral psychology review'],
    sections: [
      {
        key: 'daily_architecture',
        headingAr: 'لسنا أسرى قرارات بطولية كبيرة بقدر ما تشكلنا التفاصيل المتكررة',
        headingEn: 'Quiet Repetition Builds More Than Heroic Moments',
        epistemicTag: 'P',
        bodyAr:
          'يتخيل كثيرون أن تغيير الشخصية يحتاج إلى ليلة استثنائية وعزيمة خارقة تقلب الحياة رأسًا على عقب. لكن التجربة الإنسانية والبحث العلمي معًا يشيران إلى حقيقة أهدأ وأصدق: ما نكرره يوميًا—طريقة استقبالنا للصباح، وكيف نرد عند النقد، وأين نهرب عند الملل، ومتى ننام—هو الذي ينحت مسار التفكير والمزاج والشخصية عبر الأشهر والسنوات.\n\nمنذ أواخر القرن التاسع عشر، خصّ ويليام جيمس في «مبادئ علم النفس» فصلًا بديعًا للعادة، موضحًا أنها تحرر الانتباه البشري حتى لا يستنزف الدماغ طاقته في كل خطوة بسيطة، لكنها قد تصبح سجنًا ناعمًا إذا تركنا الأفعال المضرّة تجري تلقائيًا دون وعي. وفي العصر الحديث، أكّد التعلم السلوكي والاجتماعي دور المثير البيئي والتكرار والأثر المباشر في تثبيت العادات أو إضعافها.',
        bodyEn:
          'Many imagine personal change arrives through one dramatic midnight vow. Research and lived experience point somewhere quieter: daily micro-rhythms—how we greet morning, handle criticism, escape boredom, and rest—gradually sculpt attention, mood, and character over months and years.\n\nWilliam James famously illuminated habit’s double edge in The Principles of Psychology: automation spares precious mental energy, yet quietly turns toxic when unhelpful routines run unchecked. Contemporary behavioral and social-learning research highlights cues, context, and steady feedback in keeping or shifting any routine.',
        citationIds: ['REF-P-011', 'REF-P-017'],
      },
      {
        key: 'classical_malakah',
        headingAr: 'المَلَكة في التراث: تحوّل الفهم إلى سَجِيّة هادئة',
        headingEn: 'Classical Malakah: Turning Effort Into Second Nature',
        epistemicTag: 'T',
        bodyAr:
          'استخدم علماء الأخلاق والاجتماع المسلمون—مثل ابن مسكويه في «تهذيب الأخلاق» وابن خلدون في «المقدمة»—مفهومًا دقيقًا يلتقي مع هذا الوعي، وهو ترسيخ الفضيلة أو المهارة بالتكرار المتدرّج حتى تصير «مَلَكة» مستقرة يسهل صدورها دون مشقة مفرطة. لم يطلب التراث من المبتدئ أن ينافس المتقن منذ اليوم الأول، بل أكّد قيمة التدرج، والصحبة الصالحة، ومراعاة طاقة البدن والنفس، كما يظهر في توازن السنة النبوية الذي يحبّب المداومة على العمل اليسير.',
        bodyEn:
          'Classical ethicists and thinkers such as Ibn Miskawayh and Ibn Khaldun described enduring character as mastery earned through patient repetition until action flows with ease. Rather than demanding instant perfection, both classical ethics and Prophetic wisdom celebrate modest, steady consistency supported by good company and bodily rest.',
        citationIds: ['REF-T-003', 'REF-T-014', 'REF-S-001'],
      },
      {
        key: 'reshaping_steps',
        headingAr: 'كيف تعدّل عادة متعبة دون حرب استنزاف ضد نفسك؟',
        headingEn: 'Reshaping a Draining Habit Without Self-Warfare',
        epistemicTag: 'I',
        bodyAr:
          'الاعتماد على قوة الإرادة وحدها في بيئة مليئة بالمغريات يورث الإحباط السريع. الأذكى والأرحم أن نعيد تصميم المحيط والخطوة الأولى:',
        bodyEn:
          'Relying on willpower inside a tempting setup breeds fast burnout. Redesigning cues and shrinking the opening step works far better:',
        bulletsAr: [
          'ابدأ بخطوة صغيرة يمكن الحفاظ عليها حتى في أيام التعب، لا ببرنامج مثالي ينهار بعد ثلاثة أيام.',
          'غيّر المثير البيئي: إبعاد الهاتف قبل النوم أو وضع الكتاب في متناول اليد أصدق أثرًا من الوعود الشفوية.',
          'استبدل العادة المؤذية ببديل يسد الحاجة نفسها برفق (مثل راحة قصيرة أو مشي هادئ بدل الهروب الدائم للتصفح).',
          'عند التعثر لا تمارس عقابًا قاسيًا يهدم الأسبوع كله؛ عُد إلى المسار في الفرصة التالية بهدوء.',
        ],
        bulletsEn: [
          'Start small enough to survive tired days rather than chasing a fragile perfectionist plan.',
          'Adjust the cue: placing phones out of reach beats heroic bedtime promises.',
          'Swap draining habits for gentler ways to meet the same need for rest or relief.',
          'After a slip, return calmly at the next opportunity instead of abandoning the whole week.',
        ],
        citationIds: ['REF-P-011', 'REF-P-017', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بوجود رقم سحري ثابت من الأيام يكفي لترسيخ أي عادة لدى جميع البشر.',
      'لوم النفس بشدة عند التعثر مع تجاهل أثر النوم والإرهاق وتصميم البيئة.',
    ],
    misconceptionsEn: [
      'Trusting a single rigid day-count as universally guaranteed for every habit.',
      'Shaming willpower while ignoring sleep, exhaustion, and surroundings.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد ضعف السيطرة على بعض العادات القهرية مجرد كسل؟',
        a: 'لا دائمًا. بعض الأنماط المتكررة أو الإدمانية أو الوسواسية تتجاوز قوة العادة العادية وتحتاج إلى تقييم ودعم علاجي متخصص لا إلى تأنيب أخلاقي.',
      },
    ],
    faqsEn: [
      {
        q: 'Are compulsive habits simply laziness?',
        a: 'Not always. Repetitive, addictive, or compulsive cycles often run deeper than ordinary willpower and benefit from structured professional care rather than shaming.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-003', 'REF-T-014', 'REF-P-011', 'REF-P-017', 'REF-I-001'],
  },

  'M03.B01.C01.S01.A07': {
    articleId: 'M03.B01.C01.S01.A07',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-020', 'WRK-029', 'WRK-033'],
    editorialNoteAr:
      'تأليف موسوعي ضمن المرحلة العاشرة يتناول الهوية الشخصية وتوافق الدور الاجتماعي مع الصدق الباطني دون قناع أو انعزال.',
    editorialNoteEn:
      'Phase 10 authoring addressing personal identity and harmony between authentic inner convictions and social roles.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية واجتماعية وشرعية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human psychological, sociological, and Sharia reviews'],
    sections: [
      {
        key: 'mask_vs_coherence',
        headingAr: 'الفجوة التي تُتعب الروح: أن تعيش بنسختين متناقضتين',
        headingEn: 'The Quiet Exhaustion of Living Behind a Mask',
        epistemicTag: 'I',
        bodyAr:
          'ليس من الخطأ أن تتعدد أدوار الإنسان بين البيت والعمل والصداقة والمجتمع؛ فالأدب يقتضي أن نراعي مقام كل مجلس. لكن الإرهاق الحقيقي يبدأ حين تكبر الفجوة بين «الوجه المعروض للناس» وبين «القناعات والحدود الحقيقية في الداخل». عندها يعيش المرء في حالة استنزاف صامت: يبتسم وهو محترق، ويوافق على ما لا ينصفه خوفًا من الرفض، أو يتباهى بصورة لا تشبه يومياته العادية.\n\nتتأسس الهوية الشخصية المتزنة على انسجام هادئ لا على الكمال المزعوم: أن يعرف الإنسان من هو، وما الذي يعتز به، وما الذي لا يقبل المساومة عليه، وأن يكون صادقًا في تقديم نفسه بقدر معقول من الوضوح والستر والاحترام.',
        bodyEn:
          'Wearing varied roles across family, work, and friendship is healthy courtesy—not hypocrisy. True exhaustion starts when a wide chasm opens between the outer image kept for applause and inner truth. People smile while burning out, agree to unfair demands out of fear, or defend a persona unrelated to daily life.\n\nCoherent identity rests on gentle alignment rather than perfection: knowing what matters, honoring clear boundaries, and showing up with calm honesty without oversharing.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
      {
        key: 'spiritual_freedom',
        headingAr: 'الهوية في المنظور الإيماني: كرامة ثابتة لا تتقلب مع التصفيق',
        headingEn: 'Grounded Dignity Beyond Shifting Applause',
        epistemicTag: 'T',
        bodyAr:
          'حين يبني المرء هويته بالكامل على رقم حسابه أو مسمّاه الوظيفي أو عدد المعجبين به، تصبح نفسه رهينةً لكل تقلب اقتصادي أو تعليق عابر. ومن أرقى معاني «العبودية لله وحده» في التراث—كما عبّر عنها المحاسبي وابن تيمية—أنها تحرر القلب من التعلق المذل بتقدير الناس، فتمنح الإنسان كرامة داخلية ثابتة: يحب الاحترام المشروع ويعمل بإتقان، لكنه لا يبيع صدقه ليشتري قبول الجمهور.\n\nومع هذا الوضوح، يبقى باب الأدب مفتوحًا؛ فلا تعني «الأصالة» الوقاحة أو جرح الآخرين بحجة «أنا هكذا ولا أجامل». فالمروءة توحّد بين الصدق الداخلي ولطف التعبير.',
        bodyEn:
          'Anchoring identity solely in job titles, net worth, or applause leaves the self exposed to every market swing and passing comment. Classical reflection in al-Muhasibi and Ibn Taymiyya frames devotion to God as liberation from humiliating craving for approval—welcoming fair respect and skilled work without trading integrity for popularity.\n\nAuthenticity never excuses rudeness either; chivalry unites inner honesty with gracious speech.',
        citationIds: ['REF-T-001', 'REF-T-017'],
      },
      {
        key: 'growth_across_ages',
        headingAr: 'الهوية رحلة نضج لا صورة مجمدة من شبابك',
        headingEn: 'Identity Evolves Across Seasons of Life',
        epistemicTag: 'P',
        bodyAr:
          'تتجدد أسئلة الهوية طبيعيًا عند الانتقالات الكبرى: التخرج، أو الزواج، أو الأبوة والأمومة، أو تغيير المهنة، أو التقاعد، أو مرض يغيّر القدرات. وليس من الضعف أن يعيد الإنسان تعريف أولوياته وأحلامه عند كل محطة؛ بل علامة وعي ومرونة أن يتصالح مع فصول عمره كما هي، مستحضرًا ما يبقى ثابتًا في قلبه من قيم الإيمان والرحمة والنفع.',
        bodyEn:
          'Questions of identity naturally resurface at major transitions—graduation, marriage, parenthood, career shifts, retirement, or illness. Revising priorities to fit a new season signals healthy maturity rather than loss, keeping core values of faith, mercy, and service steady while roles evolve.',
        citationIds: ['REF-P-016', 'REF-P-007'],
      },
    ],
    misconceptionsAr: [
      'اختزال الهوية في المهنة أو المظهر أو انتماء ضيق يقصي بقية أبعاد الإنسان.',
      'ظن أن الحفاظ على الذات الحقيقية يبرر الخشونة أو تجاهل مشاعر الآخرين.',
    ],
    misconceptionsEn: [
      'Reducing identity wholly to job title, wealth, or narrow tribal labels.',
      'Treating "being yourself" as license for bluntness or unkindness.',
    ],
    faqsAr: [
      {
        q: 'هل الشعور بالحيرة في تحديد الهوية أثناء الشباب أمر غير طبيعي؟',
        a: 'بالعكس؛ مرحلة الاستكشاف والمراجعة جزء طبيعي من النضج البشري، وتتحول إلى فرصة بناء حين تجري بهدوء وصحبة حكيمة لا تحت ضغط المقارنات.',
      },
    ],
    faqsEn: [
      {
        q: 'Is feeling uncertain about identity during young adulthood abnormal?',
        a: 'Not at all. Exploration and questioning are normal milestones of maturity—healthiest when guided by patient mentors rather than hurried comparison.',
      },
    ],
    refIds: ['REF-T-001', 'REF-T-017', 'REF-P-007', 'REF-P-016', 'REF-I-001'],
  },

  'M03.B01.C01.S01.A08': {
    articleId: 'M03.B01.C01.S01.A08',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-020', 'WRK-027', 'WRK-029'],
    editorialNoteAr:
      'تأليف موسوعي ضمن المرحلة العاشرة يختتم كتاب تكوين الشخصية بتأصيل احترام التنوع الفطري والإنساني وحظر القولبة القسرية.',
    editorialNoteEn:
      'Phase 10 authoring concluding Formation of Personality with principled respect for individual differences and human variety.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة تربوية ونفسية وشرعية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human educational, psychological, and Sharia reviews'],
    sections: [
      {
        key: 'divine_wisdom_diversity',
        headingAr: 'التنوع سنة مقصودة لا خللًا يحتاج توحيدًا قسريًا',
        headingEn: 'Diversity Is Intentional Wisdom, Not a Flaw to Erase',
        epistemicTag: 'Q',
        bodyAr:
          'لم يُخلق الناس بنسخة واحدة في سرعة التفكير، ولا في طريقة التعبير عن الحب، ولا في درجة الحاجة إلى الهدوء أو الحركة. يبرز القرآن الكريم قيمة التنوع والتعارف في سورة الحجرات (الآية ١٣): ﴿يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾.\n\nوفي التراث التزكوي والاجتماعي، التفت العلماء—ومنهم ابن تيمية في رسائله وابن خلدون في ملاحظاته التربوية—إلى أن أبواب الخير والعمل تتسع لطبائع شتى؛ فصاحب الهمة العملية يخدم بالبناء والإدارة، وصاحب التأمل يخدم بالعلم والفهم، وصاحب الرفق يخدم بالجبر والإصلاح. وإكراه الجميع على قالب واحد من السلوك أو التدين يولّد النفاق والانكسار.',
        bodyEn:
          'Human beings were never manufactured on a single assembly line in pace of thought, emotional expression, or need for quiet. Surah al-Hujurat (49:13) anchors diversity in mutual recognition rather than rivalry.\n\nClassical thinkers likewise observed that paths of good serve varied temperaments: some flourish in scholarship, others in practical stewardship, justice, or quiet mercy. Forcing every nature through one narrow mold breeds exhaustion and pretense.',
        citationIds: ['REF-Q-001', 'REF-T-017', 'REF-T-014'],
      },
      {
        key: 'science_of_variety',
        headingAr: 'ماذا تعلّمنا الأبحاث التربوية والنفسية عن الفروق الفردية؟',
        headingEn: 'Educational & Developmental Insights on Differences',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث علم النفس المعرفي والنمائي—ومنها دراسات النمو الثقافي الاجتماعي لليف فيغوتسكي—أن الأطفال والبالغين يختلفون في إيقاع التعلم، ومصادر الدافعية، والحساسية الحسية، وأساليب معالجة الضغوط. وحين تصمم المدرسة أو الأسرة نظامها لمقاس واحد فقط، يُحكَم ظلمًا على الطالب العملي أو المتأمل أو المختلف الإيقاع بأنه «مقصّر» رغم أن الخلل في ضيق القالب لا في عقله.\n\nفي المقابل، لا يعني احترام الفروق الفردية تبرير الظلم أو الأذى أو الكسل المطلق، بل توفير بيئة عادلة تُمكّن كل شخص من أداء مسؤوليته الأخلاقية وفق طاقته الحقيقية.',
        bodyEn:
          'Developmental and cognitive research—including Vygotsky’s cultural-historical work—demonstrates wide variation in learning pace, motivation, sensory sensitivity, and stress processing. When homes or classrooms serve only one rigid template, capable learners get unfairly branded as "behind."\n\nHonoring differences never excuses harm or irresponsibility; it simply provides fair conditions so each person can grow into ethical maturity using real strengths.',
        citationIds: ['REF-P-014', 'REF-P-004'],
      },
      {
        key: 'closing_compassion',
        headingAr: 'قاعدة الختام في تكوين الشخصية: الفهم قبل المقارنة',
        headingEn: 'Closing Rule: Understand Before Comparing',
        epistemicTag: 'I',
        bodyAr:
          'يكفي لتهدئة كثير من صراعات البيوت والمدارس أن نتوقف عن مقارنة إنسان بإنسان آخر كما لو كنا نقارن ساعتين آليتين:',
        bodyEn:
          'Countless family and school tensions ease once we stop measuring people like identical factory watches:',
        bulletsAr: [
          'في الأسرة: قد يعبّر أحد الأبناء عن حبه بالحديث الطويل وآخر بالخدمة الصامتة؛ افهم لغته بدل معاقبته.',
          'في الزواج والصداقة: الاختلاف المعتدل تكامل وثراء، ولا يُعد عيبًا إلا حين يتحول إلى أذى أو احتقار متبادل.',
          'مع نفسك: توقف عن جلد ذاتك لأن إيقاعك أهدأ أو أكثر حساسية من غيرك، واستثمر موضع قوتك في خدمة الحق والناس.',
        ],
        bulletsEn: [
          'At home: one child expresses affection through talk, another through quiet help—read the language before correcting.',
          'In marriage and friendship: balanced differences enrich partnership unless contempt creeps in.',
          'With yourself: stop blaming a quieter or more sensitive rhythm—bring your real gifts faithfully into service.',
        ],
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    misconceptionsAr: [
      'استخدام المقارنة المستمرة بين الأبناء أو الزملاء ظنًا أنها تحفّز الإنجاز.',
      'افتراض أن الاختلاف في الطبائع دليل دائم على عدم التوافق أو وجود خلل نفسي.',
    ],
    misconceptionsEn: [
      'Using constant comparison between children or peers as a motivational shortcut.',
      'Assuming every temperament mismatch signals incompatibility or pathology.',
    ],
    faqsAr: [
      {
        q: 'كيف نوازن بين احترام الفروق الفردية وبين التزام القيم المشتركة؟',
        a: 'تتفق الجماعة على القيم الكبرى كالصدق والعدل والرحمة وكف الأذى، وتبقى مرنةً في طرق التعلم وأساليب العمل والتعبير وإيقاع اليوم.',
      },
    ],
    faqsEn: [
      {
        q: 'How do we honor individual differences while holding shared values?',
        a: 'Hold core ethics steady—honesty, justice, mercy, and non-harm—while welcoming diverse rhythms in learning, working, and expressing care.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-014', 'REF-T-017', 'REF-P-004', 'REF-P-014', 'REF-I-001'],
  },
};
