import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M04.B04 (Part B: A06–A09)
 * Educational Psychology — Individual Differences, Learning Difficulties,
 * Neurodevelopmental Considerations, Navigating Academic Failure.
 */

const PHASE40_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية ج من المرحلة الأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع ربط مباشر للمراجع داخل المتن وتكييف البنية مع طبيعة الموضوع.';
const NOTE_EN =
  'Re-authored in Phase 40 Batch 2C (v40.0.0) under the flexible encyclopedic quality standard established in v39.0.0, with topic-adapted structure and direct in-text citation binding.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 40 quality verification; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V40_M04_B04_B: Record<string, FullArticleContent> = {
  'M04.B04.C01.S01.A06': {
    articleId: 'M04.B04.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يؤصل لاحترام الفروق الفردية في التعلم دون تحويلها إلى أعذار للتقاعس أو وصم للقدرات.',
      importanceEn: 'Grounds respect for individual learning differences without turning them into excuses or fixed caps.',
      scopeAr: 'تنوع القدرات والإيقاع والاهتمامات، التنوع الفطري في الإسلام، التفريق الصفي المرن، والبعد عن المقارنات الظالمة.',
      scopeEn: 'Variation in pacing and strengths, natural diversity in Islamic thought, flexible classroom differentiation, and fair evaluation.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي يصحح منطق القالب الواحد في المدرسة والبيت.',
      sizeRationaleEn: 'Focused subtopic replacing rigid one-size-fits-all expectations.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'individual_differences_defined',
        headingAr: 'الفروق الفردية حقيقة بشرية لا استثناءً شاذًا',
        headingEn: 'Individual Differences as Human Norm Rather Than Anomaly',
        epistemicTag: 'I',
        bodyAr:
          'يتفاوت البشر بطبعهم في سرعة الاستيعاب، ونمط التفكير، والذاكرة، والقدرة اللغوية والحسابية، والاهتمامات الفنية والعملية، ومستوى الحساسية الاجتماعية، وإيقاع النضج. ومع ذلك كثيرًا ما تتصرف الأنظمة التعليمية وكأن جميع الطلاب في فصل واحد نسخ متطابقة يفترض أن تفهم المفهوم في الدقيقة نفسها وتبرع بالطريقة نفسها. وإدراك حقيقة الفروق الفردية يفسح المجال لعدل تعليمي حقيقي يراعي التنوع، دون أن يخفض التوقعات أو يحول الاختلاف إلى حكم مسبق على مصير الطالب.',
        bodyEn:
          'Human beings differ naturally in processing speed, reasoning style, verbal and mathematical strengths, artistic and practical interests, social sensitivity, and developmental timing. School systems nonetheless often operate as though every pupil in one room should grasp every idea on the exact same minute through the exact same channel. Honoring individual differences fosters genuine educational fairness without lowering expectations or capping a child future.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
      {
        key: 'diversity_in_islamic_thought',
        headingAr: 'سنة التفاوت وتعدد المدارك في التصور الإسلامي',
        headingEn: 'Natural Variation and Diverse Gifts in Islamic Thought',
        epistemicTag: 'T',
        bodyAr:
          'يقرر القرآن الكريم سنة التنوع والاختلاف بين الناس في المواهب والاستعدادات بوصفها آية تكامل تعين المجتمع على إعمار جوانبه المختلفة؛ إذ يحتاج الناس إلى الطبيب والصانع والمعلم والتاجر والأديب. كما أكد العلماء والأصوليون كالشاطبي مراعاة تفاوت الطاقات والاستعدادات في التكليف والتعليم والتربية، حتى لا يُطالب صاحب الموهبة العملية بما لا يلائم فطرته مع حرمان المجتمع من ثمار إتقانه.',
        bodyEn:
          'The Quran frames human diversity in aptitude and temperament as purposeful complementarity sustaining thriving communities needing physicians, builders, teachers, merchants, and scholars alike. Classical legal thinkers such as Al-Shatibi underscored honoring differing capacities in duty and guidance—preventing systems from crushing practical or creative gifts under one narrow mold.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'empirical_variation',
        headingAr: 'تفاعل الوراثة والبيئة والخبرة في تشكيل الفروق التعليمية',
        headingEn: 'Interaction of Predisposition, Context, and Experience in Learning',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم النفس التربوي والنمو المعرفي لدى بياجيه وفيجوتسكي أن التباين في التحصيل يتشكل من تشابك عوامل متعددة: الاستعدادات العصبية، ومستوى اللغة المنزلية، وتوافر الدعم والتشجيع، والخبرة السابقة بالموضوع، والصحة النفسية والجسدية. لذلك فإن اختبارًا قصيرًا واحدًا لا يلخص قدرات الإنسان الكلية أبدًا، بل يقيس أداءه في مهارة محددة وفي وقت محدد.',
        bodyEn:
          'Research drawing on Piaget and Vygotsky shows academic differences emerge from intertwined influences: biological readiness, home language richness, emotional support, prior exposure, and physical or mental wellbeing. No single timed exam therefore sums up a person total worth or potential; it merely samples performance on one narrow skill on one given day.',
        citationIds: ['REF-P-013', 'REF-P-014', 'REF-P-091'],
      },
      {
        key: 'differentiated_practice',
        headingAr: 'التفريق التعليمي الواقعي دون إرهاق المعلم أو تمييز بين الطلاب',
        headingEn: 'Realistic Classroom Differentiation Without Bias',
        epistemicTag: 'I',
        bodyAr:
          'لا يعني مراعاة الفروق الفردية تصميم ثلاثين منهجًا منفصلًا؛ بل يتحقق عمليًا بتنويع الأمثلة، وتوفير دعم إضافي بسيط لمن يحتاج وقتًا أطول، وإتاحة أسئلة تحدٍ أعمق للمتقدمين، وتقييم الطلاب بطرق متنوعة تجمع بين المشروع العملي والشرح الشفهي والاختبار الكتابي. وبذلك يشعر كل متعلم بأن له مسارًا عادلًا للتقدم يليق بمستواه الحالي.',
        bodyEn:
          'Differentiation never means writing thirty separate curricula; it works practically by varying examples, offering brief scaffolding where pace runs slower, opening extension puzzles for rapid learners, and assessing understanding through blended projects, oral explanation, and written work—giving every student a fair runway to progress.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
      {
        key: 'avoiding_unfair_comparison',
        headingAr: 'كف المقارنات بين الإخوة والطلاب وتنمية احترام التنوع',
        headingEn: 'Ending Harsh Comparisons and Honoring Varied Strengths',
        epistemicTag: 'I',
        bodyAr:
          'يُفسد بيتان أو فصلان ثمار التعليم حين يتكرر سؤال لماذا لا تكون مثل أخيك أو زميلك؛ فهذه المقارنات تعمي الأبصار عن مواهب كل فرد الفريدة وتولّد غيرة ونقصًا في تقدير الذات. وحين يتعلم الأطفال أن التفاوت الطبيعي مصدر إثراء لا عيبًا يخجل منه، ينشأ جيل متعاون يعرف قدر نفسه ويحترم تميز غيره.',
        bodyEn:
          'Nothing erodes curiosity faster than hearing why can you not be like your sibling or classmate—blinding families to unique gifts while fueling resentment and fragile worth. When youngsters learn that differing strengths enrich a team rather than shame anyone, cooperation and healthy confidence replace envy.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن البطء في فهم مادة ما يعني تدني الذكاء العام.',
      'مساواة العدل التربوي بتوحيد الوقت والطريقة نفسها لكل طالب رغم اختلاف احتياجاته.',
      'قصر التقدير المجتمعي على المسار الأكاديمي النظري وإهمال المواهب الحرفية والفنية والتقنية.',
    ],
    misconceptionsEn: [
      'Equating a slower pace in one subject with low overall intelligence.',
      'Confusing fairness with forcing identical pace and format upon every learner.',
      'Honoring only narrow theoretical tracks while dismissing skilled crafts, arts, and technical gifts.',
    ],
    faqsAr: [
      { q: 'كيف نحمس طفلًا متفوقًا يشعر بالملل داخل الفصل؟', a: 'بإسناد تحديات فكرية ومشاريع استقصائية أعمق ومهام تعليمية إضافية تنمي مهاراته وتعلمه التواضع ومساعدة أقرانه دون غرور.' },
      { q: 'هل تعني الفروق الفردية أن نتخلى عن تعليم المهارات الأساسية للبعض؟', a: 'كلا؛ فكل متعلم يستحق إتقان الأساسيات القرائية والحسابية والأخلاقية، ولكن بوسائل وأوقات تتناسب مع جاهزيته وقدراته.' },
    ],
    faqsEn: [
      { q: 'How can schools keep rapidly advancing learners engaged?', a: 'Offer deeper inquiry extensions and meaningful creative projects while cultivating humility and generous peer teamwork.' },
      { q: 'Does honoring differences mean lowering core standards?', a: 'No; every learner deserves mastery of foundational literacy, numeracy, and character—simply reached through humane pacing and varied supports.' },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-Q-001', 'REF-T-009', 'REF-P-013', 'REF-P-014', 'REF-P-091'],
  },

  'M04.B04.C01.S01.A07': {
    articleId: 'M04.B04.C01.S01.A07',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يزيل الوصم والجهل المحيط بصعوبات التعلم المحددة ويوضح طرق الدعم المبكر والتقييم المهني.',
      importanceEn: 'Removes stigma surrounding specific learning difficulties and clarifies early screening and supportive intervention.',
      scopeAr: 'تعريف صعوبات القراءة والكتابة والحساب، الفرق بينها وبين الإعاقة الذهنية أو الإهمال، حفظ الكرامة، الأثر النفسي الثانوي، ومسارات الدعم المدرسي والأسري.',
      scopeEn: 'Defining reading, writing, and math difficulties, separating them from intellectual disability or laziness, dignity preservation, secondary emotional strain, and support pathways.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي بالغ الأهمية لحماية آلاف الأطفال من الظلم التربوي والوصم المبكر.',
      sizeRationaleEn: 'Major entry protecting children from unfair labeling and avoidable academic shame.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'learning_difficulties_defined',
        headingAr: 'ما هي صعوبات التعلم ولماذا لا تعني غباءً ولا كسلًا؟',
        headingEn: 'What Are Learning Difficulties and Why They Never Mean Laziness',
        epistemicTag: 'I',
        bodyAr:
          'تشير صعوبات التعلم المحددة إلى تفاوت عصبي نمائي في كيفية استقبال الدماغ للمعلومات اللغوية أو الرمزية أو الرياضية ومعالجتها وتنظيمها، رغم تمتع الطالب بذكاء طبيعي أو حتى فوق المتوسط وسلامة بصره وسمعه وتوافر فرص تعليم اعتيادية. ومن أشهر صورها عسر القراءة، وعسر الكتابة والإملاء، وعسر الحساب. وتكمن المأساة الكبرى عندما يجهل الكبار طبيعة هذه الفروق، فيُنعت الطفل الذكي المجتهد بالبليد أو المهمل، مما يصيبه بجرح نفسي عميق أشد ضررًا من الصعوبة التعليمية ذاتها.',
        bodyEn:
          'Specific learning difficulties reflect neurodevelopmental differences in how the brain processes language, symbols, spelling, or numbers—occurring alongside average or above-average intelligence, intact sight and hearing, and ordinary schooling opportunities. Common forms affect reading (dyslexia), writing (dysgraphia), or arithmetic (dyscalculia). The deepest harm often strikes when adults miss the underlying difference and brand a bright, striving child lazy or dim, inflicting emotional scars heavier than the learning hurdle itself.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'dignity_and_mercy_islam',
        headingAr: 'حفظ كرامة المتعلم وعدم تعييره بما لا يد له فيه',
        headingEn: 'Protecting Learner Dignity and Rejecting Blame in Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يقوم الميزان الأخلاقي الإسلامي على العدل وعدم تحميل الإنسان ما لا يطيق، وتكريم بني آدم بعيدًا عن السخرية واللمز والتنابز بالألقاب. ومن أقبح الظلم التربوي أن يُوبَّخ طفل على عجز عصبي خارج إرادته أو يُعاقب أمام زملائه على تعثر في القراءة. بل إن الهدي التربوي الرحيمة تقتضي التيسير وإيجاد الوسائل البديلة التي تُظهر مواهبه وتُحفظ له مكانته وإيمانه بقدرته على النجاح والنافعية.',
        bodyEn:
          'Islamic moral fairness rejects burdening anyone beyond capacity and forbids mockery, ridicule, or hurtful labels. Scolding or punishing a child before peers for an involuntary processing difference violates educational justice squarely. Compassionate stewardship instead widens access through patient accommodations letting real talents flourish intact.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'clinical_framework',
        headingAr: 'التشخيص المهني والفرق بين الصعوبة المحددة وبقية الأسباب',
        headingEn: 'Professional Assessment and Differential Clarity',
        epistemicTag: 'P',
        bodyAr:
          'توضح المرجعيات التشخيصية المعاصرة مثل الدليل التشخيصي الخامس والتصنيف الدولي الحادي عشر أن تشخيص اضطراب التعلم المحدد لا يصح أبدًا بالانطباع العابر أو بدرجة اختبار واحدة، بل يتطلب تقييمًا تربويًا ونفسيًا متخصصًا يتتبع استمرار الصعوبة رغم تدخل تدريسي منظم، ويستبعد أسبابًا أخرى مثل ضعف البصر أو السمع، أو غياب التدريس الكافي، أو القلق الشديد، أو الإعاقة الذهنية العامة. كما تبرز أبحاث الذاكرة والمعالجة الصوتية أن التدخل المبكر المنظم يرفع مهارات القراءة والكتابة بصورة ملموسة ويمنع تراكم الفجوة عبر الصفوف.',
        bodyEn:
          'Contemporary diagnostic guides including DSM-5-TR and ICD-11 make clear that identifying a specific learning disorder never rests on a hunch or single low grade. It requires formal educational and psychological evaluation documenting persistence despite targeted instruction, while ruling out uncorrected vision or hearing loss, disrupted schooling, acute anxiety, or general intellectual disability. Research in phonological processing confirms that structured early intervention produces substantial gains and prevents widening grade-level gaps.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005'],
      },
      {
        key: 'secondary_emotional_toll',
        headingAr: 'الوقاية من الأذى النفسي الثانوي والقلق المدرسي',
        headingEn: 'Preventing Secondary Emotional Harm and School Anxiety',
        epistemicTag: 'P',
        bodyAr:
          'حين يبذل الطفل جهدًا مضاعفًا في المنزل ثم يُلام على بطئه أو أخطائه المتكررة في الصف، يتسلل إليه سريعًا شعور مرير بالعجز والقلق وتجنب القراءة الجهرية والانسحاب الاجتماعي. لذلك لا يقتصر العلاج التربوي على التدريب المهاري، بل يشمل حماية ثقة الطالب بنفسه وإبراز مجالات تميزه كالفهم الشفهي أو الإبداع البصري أو الرياضة أو التفكير التحليلي، وشرح طبيعة الصعوبة له بلغة هادئة محترمة تبعد عنه الخجل.',
        bodyEn:
          'When a child works twice as hard at home only to face sharp criticism for slow reading or spelling slips at school, toxic shame, avoidance of reading aloud, and school anxiety quickly take root. Sound support therefore guards self-worth alongside skills—highlighting verbal reasoning, visual creativity, sports, or hands-on talents and explaining the learning profile warmly without shame.',
        citationIds: ['REF-P-006', 'REF-P-004'],
      },
      {
        key: 'accommodations_and_partnership',
        headingAr: 'التسهيلات العادلة والشراكة بين الأسرة والمدرسة والمختص',
        headingEn: 'Fair Accommodations and Home-School-Specialist Teamwork',
        epistemicTag: 'I',
        bodyAr:
          'تُعد التسهيلات التربوية مثل الوقت الإضافي في الاختبار، أو الكتب الصوتية، أو تقليل كمية النسخ اليدوي المرهق، أو التقييم الشفهي المساند، عدلًا وإنصافًا لا تمييزًا غير مستحق؛ تمامًا كالنظارة الطبية التي تتيح لقريب البصر رؤية السبورة بوضوح. وتنجح الخطة التربوية حين يتعاون البيت مع المدرسة ومع أخصائي التربية الخاصة بصبر واتساق، مع مراجعة دورية لقياس التقدم الحقيقي وتعديل الأدوات حسب حاجة الطالب.',
        bodyEn:
          'Classroom accommodations—extra exam time, audio books, lighter copying loads, or supplementary oral checks—represent basic fairness rather than unfair advantage, much like eyeglasses allowing clear sight of the board. Plans succeed best when parents, teachers, and learning specialists collaborate steadily with periodic check-ins tracking real growth.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن صعوبات التعلم تزول تلقائيًا بالضغط الإضافي والضرب أو إعادة النسخ مئات المرات.',
      'الخلط بين عسر القراءة أو الحساب وبين ضعف الذكاء العام.',
      'الاعتقاد بأن منح الطالب تسهيلات كالوقت الإضافي ظلم لبقية الطلاب.',
    ],
    misconceptionsEn: [
      'Assuming heavy punishment or copying pages repeatedly cures dyslexia or dyscalculia.',
      'Confusing specific learning differences with general low intelligence.',
      'Viewing fair accommodations like extra time as unfair privilege.',
    ],
    faqsAr: [
      { q: 'ما العلامات المبكرة التي تدعو لتقييم صعوبة القراءة؟', a: 'صعوبة ربط الحروف بأصواتها، والخلط المتكرر بين الحروف المتشابهة، والقراءة شديدة البطء المصحوبة بإرهاق واضح رغم ذكاء الطفل الجيد في الحوار الشفهي.' },
      { q: 'هل يعني تشخيص صعوبة التعلم حرمان الطالب من الجامعة أو المهن المرموقة؟', a: 'كلا؛ إذ يحقق كثير من ذوي صعوبات التعلم نجاحات أكاديمية ومهنية بارزة حين يتلقون تدخلًا مبكرًا واستراتيجيات وتسهيلات عادلة.' },
    ],
    faqsEn: [
      { q: 'What early signs warrant screening for reading difficulties?', a: 'Persistent trouble matching letters to sounds, frequent reversals beyond early grades, and exhausting slow reading contrasting sharply with bright spoken comprehension.' },
      { q: 'Do learning difficulties prevent university study or strong careers?', a: 'No; with early support and fair strategies, countless individuals thrive in higher education and demanding professions.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-Q-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-P-006'],
  },

  'M04.B04.C01.S01.A08': {
    articleId: 'M04.B04.C01.S01.A08',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يتناول اعتبارات النمو العصبي في البيئة التربوية بحساسية وأمانة علمية رافضة للوصم والتشخيص العشوائي.',
      importanceEn: 'Addresses neurodevelopmental considerations in education accurately while rejecting stigma and casual labeling.',
      scopeAr: 'مفهوم التنوع والنمو العصبي، التقييم متعدد التخصصات، حفظ الكرامة والدمج العادل، حدود العلاج التربوي مقابل الطبي، ومساندة الأسرة.',
      scopeEn: 'Neurodevelopmental concepts, multidisciplinary assessment, dignified inclusion, boundaries between educational support and medical care, and family support.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يمس حالات أسرية ومدرسية حساسة تتطلب لغة محترمة وموثقة.',
      sizeRationaleEn: 'Major entry serving families and schools navigating sensitive neurodevelopmental needs.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'neurodev_overview',
        headingAr: 'اعتبارات النمو العصبي بين الفهم العلمي وحفظ الإنسانية',
        headingEn: 'Neurodevelopmental Considerations: Science and Human Dignity',
        epistemicTag: 'I',
        bodyAr:
          'تضم اضطرابات النمو العصبي مجموعة من الحالات التي تنشأ في بواكير تطور الدماغ وتؤثر في الانتباه أو التواصل الاجتماعي أو اللغة أو التنظيم الحركي أو التعلم، مثل طيف التوحد واضطراب فرط الحركة وتشتت الانتباه واضطرابات التواصل والتآزر الحركي. ويتطلب التناول الموسوعي لهذه الموضوعات جمعًا متزنًا بين الأمانة العلمية التي تعترف بالاختلاف العصبي الحقيقي وتستثمر الدعم المبكر المبني على الدليل، وبين النظرة الإنسانية الكريمة التي ترى كل طفل إنسانًا كامل الكرامة يستحق الانتماء والاحترام والتيسير لا الشفقة الجارحة أو الإقصاء.',
        bodyEn:
          'Neurodevelopmental conditions encompass differences emerging early in brain maturation that shape attention, social communication, language, motor coordination, or academic processing—including autism spectrum conditions, attention-deficit patterns, and communication or coordination differences. Responsible coverage unites scientific clarity recognizing real neurobiological needs and evidence-based early support with unwavering human dignity refusing pity, isolation, or stigma.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'islamic_inclusion_mercy',
        headingAr: 'الدمج الرحيم وكفالة الضعيف في المنظومة الإسلامية',
        headingEn: 'Merciful Inclusion and Protection in Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'تقرّر القيم الإسلامية بوضوح أن ميزان التفاضل عند الله لا يقوم على الصورة ولا السرعة الذهنية ولا الكمال الجسدي، بل على التقوى والعمل الصالح، وأن المجتمع المتماسك يتكافل لرعاية من يحتاجون دعمًا إضافيًا وحمايتهم من السخرية والنبذ. كما يؤكد الهدي النبوي فضل إدخال السرور على الأسر المبتلاة وتيسير حضور أصحاب الحاجات في المساجد والمجالس والمدارس دون إحراج أو تهميش.',
        bodyEn:
          'Islamic ethics declares unequivocally that human worth never rests on physical fluency, speed, or uniformity, calling communities to uphold belonging and shield anyone vulnerable from mockery or exclusion. Prophetic compassion encourages relieving families carrying extra caregiving demands and keeping mosques, classrooms, and public gatherings warmly accessible.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'multidisciplinary_evidence',
        headingAr: 'التقييم متعدد التخصصات وحدود العلاج المنشور على الإنترنت',
        headingEn: 'Multidisciplinary Assessment and Caution Toward Unproven Claims',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أدلة الممارسة العالمية المعتمدة في التصنيفين التشخيصيين الدوليين أن تشخيص أي حالة نمائية عصبية لا يتم عبر مقاطع الإنترنت أو معلمة الصف وحدها، بل عبر فريق متعدد التخصصات يضم طبيبًا أو مختصًا نفسيًا وتخاطبًا وعلاجًا وظيفيًا حسب الحالة. وفي موازاة ذلك يحذر الباحثون الأهل من العلاجات التجارية والوعود السحرية غير المحكّمة التي تستنزف المال والأمل وتؤخر التدخل التربوي والتأهيلي المثبت علميًا. كما لا يجوز لهذه الموسوعة وصف أدوية أو تعديل جرعات، إذ يبقى ذلك اختصاصًا طبيًا مرخصًا بالكامل.',
        bodyEn:
          'International guides including DSM-5-TR and ICD-11 affirm that neurodevelopmental evaluation requires qualified multidisciplinary input—such as physicians, psychologists, speech therapists, and occupational specialists as indicated—never online quizzes or informal guesses. Researchers also warn families against costly unproven miracle cures draining hope while delaying effective developmental therapy. Educational entries never prescribe or adjust medication; medical choices belong solely to licensed clinicians.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-006', 'REF-P-009'],
      },
      {
        key: 'inclusive_schooling',
        headingAr: 'تهيئة البيئة الصفية الدامجة ودعم التواصل والسلوك الحسي',
        headingEn: 'Designing Supportive Inclusive Classrooms',
        epistemicTag: 'P',
        bodyAr:
          'تشهد أبحاث التربية الخاصة أن التعديلات البيئية البسيطة تصنع فارقًا هائلًا: وضوح الجدول اليومي بصريًا، وتقليل الضوضاء الحسية المربكة عند الإمكان، وتقسيم التعليمات الطويلة إلى خطوات صغيرة واضحة، وإتاحة مساحة هادئة قصيرة لإعادة التوازن، وتعزيز فهم الأقران لثقافة الاحترام والتعاون بدل التنمر. فهذه الترتيبات لا تخدم الطالب ذا الاحتياج الخاص وحده، بل ترتقي بإنسانية الفصل كله.',
        bodyEn:
          'Special-education research confirms that straightforward adjustments deliver extraordinary relief: visual daily schedules, reduced sensory clutter where possible, crisp step-by-step instructions, brief calm reset options, and coaching classmates toward respect rather than bullying. Such practices enrich compassion across the entire classroom, never just one desk.',
        citationIds: ['REF-P-005', 'REF-E-001'],
      },
      {
        key: 'supporting_parents',
        headingAr: 'مساندة الوالدين وحماية الأسرة من اللوم والإنهاك',
        headingEn: 'Supporting Parents and Lifting Unfair Blame',
        epistemicTag: 'I',
        bodyAr:
          'يواجه آباء وأمهات الأطفال ذوي الاحتياجات النمائية ضغوطًا مضاعفة من نظرات المجتمع ونصائح غير المختصين واتهامهم بالتقصير في التربية. لذا فإن أول ما تحتاجه الأسرة هو تفريغ اللوم الظالم، والوصول المبكر إلى شبكات الدعم الرسمية والمجتمعية، وتوفير استراحات عادلة لمقدمي الرعاية كي يستمر عطاؤهم بحب وثبات. وتبقى الرسالة الجامعة أن الاختلاف العصبي لا يُنقص من كرامة الطفل ولا من فرصه في أن يحيا حياة دافئة كريمة مثمرة.',
        bodyEn:
          'Families raising neurodivergent children routinely endure unfair stares, unsolicited blame, and heavy logistical exhaustion. What helps most first is lifting groundless guilt, connecting early with credible community and healthcare networks, and building fair caregiver respite so love stays sustainable. Neurodevelopmental difference never diminishes a child dignity or capacity for a warm, meaningful life.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن طيف التوحد أو فرط الحركة سببه سوء تربية الوالدين أو قلة الحزم.',
      'التصديق بوجود خلطات أو برامج تجارية سحرية تضمن الشفاء الفوري لجميع الحالات.',
      'الظن بأن عزل الأطفال المختلفين عصبيًا عن المجتمع يخدم مصلحتهم دائمًا.',
    ],
    misconceptionsEn: [
      'Blaming autism or attention conditions on poor parenting or soft discipline.',
      'Trusting unverified commercial cures promising overnight disappearance of neurodevelopmental traits.',
      'Assuming segregation always serves neurodivergent children better than thoughtfully supported inclusion.',
    ],
    faqsAr: [
      { q: 'ماذا يفعل الأهل عند القلق من تأخر التواصل أو اللعب لدى طفل صغير؟', a: 'المبادرة بمراجعة طبيب الأطفال وطلب إحالة مبكرة لتقييم نمائي وسمعي وتخاطبي بدل انتظار مرور سنوات دون فحص.' },
      { q: 'كيف نهيئ زملاء الفصل لتقبل طفل مختلف؟', a: 'بالقدوة المحترمة من المعلم، والحديث المبسط عن تنوع قدرات البشر، ووضع قواعد واضحة تمنع السخرية والتنمر وتشجع التعاون.' },
    ],
    faqsEn: [
      { q: 'What should parents do when concerned about early speech or social play?', a: 'Consult a pediatrician promptly for developmental, hearing, and speech screening rather than waiting years in silent worry.' },
      { q: 'How can teachers foster peer acceptance warmly?', a: 'Model consistent respect, normalize human differences simply, prohibit teasing firmly, and encourage cooperative strengths.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-Q-001', 'REF-P-002', 'REF-P-006', 'REF-P-009', 'REF-P-005', 'REF-E-001'],
  },

  'M04.B04.C01.S01.A09': {
    articleId: 'M04.B04.C01.S01.A09',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يساعد الطلاب والأسر على فصل قيمة الإنسان عن نتيجة اختبار وتحويل التعثر الدراسي إلى خطة نهوض.',
      importanceEn: 'Helps students and families separate human worth from test grades and build realistic recovery plans.',
      scopeAr: 'الأثر النفسي للرسوب والتعثر، الصبر والرجاء الإسلامي، استراتيجيات التشخيص الهادئ، حماية الصحة النفسية وقت النتائج، وبناء خطة إصلاح واقعية.',
      scopeEn: 'Emotional weight of academic setbacks, Islamic resilience and hope, calm root-cause analysis, mental-health safety during results, and concrete recovery planning.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي بالغ النفع في موسم الاختبارات ولحظات الخيبة الدراسية.',
      sizeRationaleEn: 'High-utility subtopic supporting students and parents through setbacks and exam pressure.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'failure_not_identity',
        headingAr: 'التعثر الدراسي حدث قابل للإصلاح وليس حكمًا على قيمة الإنسان',
        headingEn: 'Academic Setback as a Fixable Event Rather Than Human Worth',
        epistemicTag: 'I',
        bodyAr:
          'يتعامل كثير من الأسر والمجتمعات مع الرسوب أو هبوط الدرجات بوصفه كارثة شاملة تُسقط مستقبل الطالب وكرامته، مما يحول موسم النتائج إلى لحظة ذعر وتجريح وربما يأس خطير. غير أن الفهم التربوي الناضج يفصل بصرامة بين أمرين: أن الدرجة الدراسية مقياس محدود لأداء محدد في مادة وظرف زمني بعينه، وأن قيمة الإنسان وقدرته على التعلم والنجاح والنفع أوسع بكثير من ورقة اختبار واحدة.',
        bodyEn:
          'Families and cultures often treat a failing grade as a total verdict wiping out a young person future and dignity—turning exam seasons into acute shame and sometimes dangerous despair. Mature perspective holds two truths strictly apart: a score samples one slice of performance under one moment conditions, while a human being worth and future contribution stretch immeasurably beyond any test sheet.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
      {
        key: 'hope_and_renewal_islam',
        headingAr: 'الرجاء وحسن الظن وتجدد الفرص في الأدب الإسلامي',
        headingEn: 'Hope, Resilience, and Renewed Opportunity in Islamic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'تغرس الآيات القرآنية والحكمة الأخلاقية عند ابن حزم وابن الجوزي يقينًا بأن تعثر الطريق لا يعني نهايته، وأن الصبر المصحوب بالعمل والتعديل الهادئ يفتح أبوابًا جديدة من الفهم والتوفيق. ولا يقر المنهج التربوي الإسلامي إذلال الخاسر أو تعييره أمام أقاربه؛ بل يشجع على جبر خاطره وحفظ كرامته ثم إعانته على النهوض بحكمة وثبات.',
        bodyEn:
          'Quranic encouragement and ethical reflections from Ibn Hazm and Ibn al-Jawzi anchor the conviction that a stumble never seals the road ahead; patience joined with calm recalibration opens fresh doors. Islamic etiquette refuses humiliating someone in defeat—calling instead for soothing dignity first and then lending steady practical help to rise.',
        citationIds: ['REF-Q-001', 'REF-T-004', 'REF-T-016'],
      },
      {
        key: 'root_cause_analysis',
        headingAr: 'تشخيص سبب التعثر بهدوء قبل فرض مزيد من الضغط',
        headingEn: 'Calmly Diagnosing Root Causes Before Adding Pressure',
        epistemicTag: 'P',
        bodyAr:
          'بدل الانفجار الغاضب أو ترديد اتهامات التقصير، تشجع أبحاث التعلم والكفاءة الذاتية لباندورا على فحص موضوعي لأسباب التعثر: هل هناك فجوة معرفية متراكمة من صف سابق؟ أم طريقة مذاكرة غير فعالة؟ أم قلق امتحاني حاد يشل الاسترجاع؟ أم صعوبة تعلم لم تُكتشف بعد؟ أم ظرف أسري أو صحي أو اضطراب نوم أرهق الطاقة؟ فلكل سبب خطة معالجة مختلفة تمامًا عن مضاعفة ساعات التوبيخ.',
        bodyEn:
          'Rather than exploding or lecturing, Bandura self-efficacy lens and learning science recommend checking root causes objectively: an earlier foundation gap, ineffective study habits, severe test anxiety jamming recall, an undetected learning difficulty, or family stress, illness, or sleep loss. Each cause requires a distinct fix—never simply more scolding hours.',
        citationIds: ['REF-P-017', 'REF-P-004', 'REF-P-001'],
      },
      {
        key: 'protecting_safety_during_results',
        headingAr: 'الوقاية النفسية في مواسم النتائج والحذر من عبارات التدمير',
        headingEn: 'Protecting Mental Health During Results Season',
        epistemicTag: 'I',
        bodyAr:
          'تتضاعف أهمية الهدوء الأسري في لحظة صدور النتائج المصيرية؛ فكثير من الأزمات النفسية الحادة لدى الطلاب والشباب ترتبط مباشرة بخوفهم من رد فعل البيت أكثر من حزنهم على المادة نفسها. ولذلك يجب تجنب التهديد والطرد والمقارنة الفاضحة أمام الأقارب، ومراقبة أي علامات انسحاب شديد أو يأس أو إيذاء للنفس والتدخل بدعم نفسي متخصص فورًا عند الحاجة.',
        bodyEn:
          'Family steadiness carries extraordinary weight when major exam results arrive; acute youth distress often stems more from dread of household fury than from the grade itself. Refusing threats, public comparisons, and harsh shaming keeps homes safe, while watching closely for withdrawal, hopelessness, or self-harm cues ensures swift professional support whenever danger arises.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'recovery_plan',
        headingAr: 'بناء خطة نهوض عملية تحفظ الثقة وتفتح مسارات بديلة',
        headingEn: 'Building a Concrete Recovery Plan and Alternative Pathways',
        epistemicTag: 'I',
        bodyAr:
          'بعد أن تهدأ المشاعر الأولى بيوم أو يومين، تجلس الأسرة مع الطالب بروح الفريق لصياغة خطة واقعية: تحديد مادتين أو مهارتين كأولوية قريبة، وتقسيم المراجعة إلى خطوات صغيرة يومية، وطلب مساعدة معلم أو مرشد عند الحاجة، والتفكير بمرونة في المسارات الأكاديمية أو المهنية البديلة المناسبة لميول الطالب. فالتعثر في فصل دراسي قد يصبح أعظم معلم للشجاعة والتنظيم متى لقي بيتًا رحيمًا يؤمن بصاحبه.',
        bodyEn:
          'Once initial sting settles after a day or two, family and student sit side by side as teammates to map a realistic comeback: targeting one or two priority skills first, scheduling manageable daily blocks, enlisting targeted tutoring where helpful, and staying open to varied academic or vocational tracks matching real strengths. Handled with mercy, one hard term can quietly forge lifelong resilience and self-knowledge.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الرسوب في عام أو مادة نهاية كاملة لطموح الطالب ومكانته.',
      'استخدام الحرمان القاسي والتعيير العلني ظنًا أنهما يوقظان الهمة.',
      'حصر النجاح في تخصصات جامعية معدودة وإهمال بقية المسارات النافعة.',
    ],
    misconceptionsEn: [
      'Treating a failed course or exam year as permanent ruin.',
      'Using public shaming or harsh isolation as supposed motivation.',
      'Narrowing success strictly to a handful of prestigious university degrees.',
    ],
    faqsAr: [
      { q: 'ما أول جملة يحتاجها طالب عاد بدرجة مخيبة للآمال؟', a: 'طمنته بأن محبته وقيمته لا تتغيران بسبب درجة، وأننا سنستريح اليوم ثم نفكر سويًا في أفضل خطوة قادمة.' },
      { q: 'كيف نتغلب على قلق الامتحان الذي يفرغ الذهن داخل القاعة؟', a: 'التدرب المسبق على اختبارات محاكاة هادئة، وتنظيم النوم قبل الامتحان، وتعلم تنفس بطيء لإعادة الهدوء، والاستعانة بمختص إذا كان القلق معطِّلًا.' },
    ],
    faqsEn: [
      { q: 'What first message does a student need after disappointing results?', a: 'Clear reassurance that love and dignity remain untouched by a grade, followed by a calm pause before planning next steps together.' },
      { q: 'How can learners ease severe test anxiety?', a: 'Practice gentle mock quizzes beforehand, protect sleep the night before, use slow breathing pauses in the exam hall, and consult a specialist when anxiety blocks performance.' },
    ],
    refIds: ['REF-I-001', 'REF-P-016', 'REF-Q-001', 'REF-T-004', 'REF-T-016', 'REF-P-017', 'REF-P-004', 'REF-P-001'],
  },
};
