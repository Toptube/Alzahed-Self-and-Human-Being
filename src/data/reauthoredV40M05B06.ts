import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M05.B06 (A01, A03, A04, A06, A07, A08)
 * Special Clinical & Social Topics — Sleep, Addiction (HIGH SENS), Psychological Abuse (HIGH SENS),
 * Burnout, Loneliness & Isolation, Adjustment Disorders.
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

export const REAUTHORED_V40_M05_B06: Record<string, FullArticleContent> = {
  'M05.B06.C01.S01.A01': {
    articleId: 'M05.B06.C01.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح العلاقة ثنائية الاتجاه بين اضطرابات النوم والصحة النفسية دون تبسيط مخل أو نصائح دوائية.',
      importanceEn: 'Clarifies bidirectional links between sleep disorders and mental health without oversimplifying or prescribing.',
      scopeAr: 'أنواع اضطرابات النوم الشائعة، آيات السكينة والليل، علاقة النوم بالذاكرة والانفعال، عادات النوم الصحية، ومؤشرات مراجعة الطبيب.',
      scopeEn: 'Common sleep disorders, night rest in Islamic wisdom, memory and mood links, realistic sleep hygiene, and clinical evaluation cues.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي شديد الأهمية لارتباطه المباشر بالاكتئاب والقلق والتركيز.',
      sizeRationaleEn: 'Focused subtopic directly intertwined with mood, anxiety, and daytime attention.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'sleep_mental_health_link',
        headingAr: 'اضطرابات النوم سبب ونتيجة في آن واحد لا مجرد إزعاج عابر',
        headingEn: 'Sleep Disorders as Both Driver and Signal of Mental Distress',
        epistemicTag: 'I',
        bodyAr:
          'يتجاوز النوم مجرد راحة جسدية؛ فهو العملية الليلية الحيوية التي تعيد ضبط دوائر الانفعال وتثبّت الذكريات وترمم الجهاز العصبي. وتشمل اضطرابات النوم الشائعة الأرق المزمن، وانقطاع التنفس الانسدادي أثناء النوم، واضطراب الساعة البيولوجية، والنوم القهري. والعلاقة بين النوم والصحة النفسية ثنائية الاتجاه: فالقلق والاكتئاب يُفسدان النوم، والحرمان المزمن من النوم يضاعف حدة القلق والتوتر وتقلب المزاج وضعف التركيز.',
        bodyEn:
          'Sleep far exceeds passive physical downtime; it is nightly neural restoration calibrating emotion, consolidating memory, and repairing body systems. Common disorders include chronic insomnia, obstructive sleep apnea, circadian rhythm shifts, and narcolepsy. Sleep and mental health move together both ways: anxiety and depression erode sleep, while chronic sleep loss sharply amplifies worry, irritability, mood dips, and concentration failure.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'night_rest_heritage',
        headingAr: 'حكمة الليل والسكينة في الهداية النبوية والقرآنية',
        headingEn: 'Rhythm of Night Rest in Quranic and Prophetic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'يعكس الخطاب القرآني والسنة النبوية احترامًا عميقًا لإيقاع الجسد الحيوي بجعل الليل سكنًا والنهار معاشًا، وتشجيع البكور في النوم والاستيقاظ، والنهي عن إرهاق البدن بسهر متصل يضر بالصحة وحقوق الأهل والعمل. ويقدم هذا التوازن وقاية فطرية في عصر أربكت فيه الشاشات المضيئة ساعات الإنسان الداخلية.',
        bodyEn:
          'Quranic imagery honoring night as sanctuary and Prophetic encouragement toward early rest and balanced pacing respect human circadian biology deeply—offering timeless sanity in an era where glowing late-night feeds disrupt natural rhythm.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
      {
        key: 'neuroscience_sleep_evidence',
        headingAr: 'أثر اضطراب النوم في الدماغ والمرجعية التشخيصية',
        headingEn: 'Neurobiology of Sleep Loss and Diagnostic Standards',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد المرجعيات العالمية وأبحاث علم الأعصاب المعرفي أن النوم العميق يتيح للدماغ تنظيم اللوزة الدماغية المسؤولة عن الاستثارة الانفعالية وتعزيز كفاءة القشرة الجبهية. وحين يتكرر الشخير الثقيل المصحوب بانقطاع نفس ليلي أو نعاس نهاري خطير، فإن العلاج لا يتحقق بالتحفيز الكلامي بل بفحص طبي متخصص في طب النوم.',
        bodyEn:
          'Diagnostic manuals and cognitive neuroscience confirm that restorative sleep stabilizes limbic emotional reactivity and sharpens prefrontal control. Heavy snoring with breathing pauses or dangerous daytime sleepiness requires formal sleep-medicine assessment rather than mere willpower.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-004'],
      },
      {
        key: 'sleep_habits_and_cbt_i',
        headingAr: 'عادات النوم الصحية والعلاج المعرفي السلوكي للأرق',
        headingEn: 'Sleep Habits and Cognitive-Behavioral Therapy for Insomnia',
        epistemicTag: 'P',
        bodyAr:
          'تساعد العادات البسيطة في الحالات الخفيفة: توحيد موعد الاستيقاظ، وتخفيض الإضاءة والشاشات قبل النوم بساعة، وتقليص المنبهات بعد العصر، وقصر السرير على النوم والراحة. أما الأرق المزمن فيعد العلاج المعرفي السلوكي للأرق بإشراف مختص مرخص خط العلاج الأول عالميًا، مع التحذير من تناول المنومات دون وصفة وإشراف طبي.',
        bodyEn:
          'Gentle hygiene anchors mild trouble: consistent wake times, dimming screens an hour before bed, limiting afternoon caffeine, and linking beds primarily to sleep. For chronic insomnia, licensed cognitive-behavioral therapy for insomnia stands as first-line care—paired with strong caution against unprescribed sedatives.',
        citationIds: ['REF-P-004', 'REF-P-002'],
      },
      {
        key: 'clinical_red_flags',
        headingAr: 'متى يجب مراجعة الطبيب المختص؟',
        headingEn: 'When to Consult a Physician',
        epistemicTag: 'I',
        bodyAr:
          'تجدر استشارة الطبيب إذا استمر الأرق أكثر من شهر مع إرهاق نهاري واضح، أو إذا تكرر انقطاع النفس والاختناق الليلي، أو ظهرت نوبات نوم مفاجئة خطرة أثناء القيادة والعمل، أو ارتبط اضطراب النوم بتغير حاد في المزاج أو القلق.',
        bodyEn:
          'Consult a physician whenever insomnia lasts beyond a month with daytime exhaustion, breathing pauses occur during sleep, sudden sleep attacks threaten driving or work, or sleep shifts align with sharp mood or anxiety changes.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تعويض قلة النوم طوال الأسبوع بنوم طويل يوم العطلة يلغي الضرر تمامًا.',
      'الظن بأن تناول الأعشاب أو الحبوب المنومة عشوائيًا يحل سبب الأرق المزمن.',
      'اعتبار الشخير العالي المصحوب بتوقف النفس أمرًا طبيعيًا غير مقلق.',
    ],
    misconceptionsEn: [
      'Thinking weekend oversleeping erases weekday sleep deprivation entirely.',
      'Relying on unprescribed pills to fix chronic insomnia.',
      'Dismissing loud snoring with breathing pauses as harmless noise.',
    ],
    faqsAr: [
      { q: 'ماذا أفعل إذا استيقظت في منتصف الليل وعجزت عن العودة للنوم؟', a: 'تجنب التحديق الطويل في الساعة أو الهاتف، ومغادرة السرير بهدوء لنشاط ممل بإضاءة خافتة حتى يعود النعاس، ومراجعة مختص إن تكرر ذلك كثيرًا.' },
      { q: 'هل القيلولة القصيرة مضرة بالأرق؟', a: 'القيلولة المبكرة القصيرة قد تفيد غير الأرقين، أما المصابون بأرق مزمن فيُفضل تقليلها أو تأكيد خطتهم مع المختص.' },
    ],
    faqsEn: [
      { q: 'What helps when waking wide awake at 3 a.m.?', a: 'Avoid checking the clock or phone; step out briefly to a dim, calm quiet activity until drowsiness returns, and consult a clinician if frequent.' },
      { q: 'Do short daytime naps hurt insomnia?', a: 'Brief early naps refresh many healthy sleepers, whereas people with chronic insomnia often improve by skipping or shortening naps under guidance.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-S-001', 'REF-P-002', 'REF-P-005', 'REF-P-004'],
  },

  'M05.B06.C01.S01.A03': {
    articleId: 'M05.B06.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'مدخل عالي الحساسية يعرض الإدمان بوصفه اضطرابًا عصبيًا نفسيًا قابلًا للعلاج لا جريمة أخلاقية مغلقة أمام التوبة والتعافي.',
      importanceEn: 'High-sensitivity entry framing addiction as a treatable brain-behavior disorder uniting medical care, dignity, and recovery hope.',
      scopeAr: 'تعريف الإدمان والمواد والسلوكيات القهرية، الدوائر العصبية، التوبة والوقاية عند ابن الجوزي، خطر الانسحاب الطبي، ومبادئ التعافي والأسرة.',
      scopeEn: 'Defining substance and behavioral addiction, brain-reward neurobiology, Islamic mercy and prevention, dangerous withdrawal triage, and recovery pathways.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع بالغ الحساسية يجمع خطورة طبية (أعراض الانسحاب) ووصمًا اجتماعيًا حادًا.',
      sizeRationaleEn: 'High-sensitivity topic involving medical withdrawal risks, acute stigma, and strict no-prescribing safety.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'addiction_reframed',
        headingAr: 'تعريف الإدمان: فقدان السيطرة المرضي لا مجرد قلة إرادة',
        headingEn: 'Defining Addiction: Hijacked Self-Control Beyond Simple Willpower',
        epistemicTag: 'I',
        bodyAr:
          'الإدمان حالة صحية ونفسية مزمنة وقابلة للعلاج تتمثل في الاستمرار القهري في تعاطي مادة—كالمخدرات والكحول وبعض الأدوية الموصوفة خارج إشراف طبي—أو في ممارسة سلوك قهري كالمقامرة وبعض أنماط الاستخدام الرقمي المدمر، رغم إدراك الأذى الجسدي والنفسي والأسري والاجتماعي. ويتمثل الفارق الجوهري بين الإدمان والعادة المزعجة في حدوث التحمل (الحاجة لكمية أكبر لنفس الأثر)، والرغبة الملحة الطاغية، وأعراض الانسحاب، وتراجع السيطرة الواعية. ويساعد هذا الفهم في إنهاء الوصم القاسي الذي يدفع المصابين للكتمان بدل دخول العلاج.',
        bodyEn:
          'Addiction is a chronic, treatable health condition marked by compulsive pursuit of a substance—drugs, alcohol, or misused prescription medicine—or compulsive behavior such as gambling or destructive digital loops despite severe physical, emotional, family, or social harm. Key hallmarks separating addiction from stubborn habits include escalating tolerance, overpowering craving, withdrawal distress, and impaired voluntary control. Replacing moral ridicule with accurate understanding lowers secrecy and opens the door to real recovery.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'islamic_prevention_and_mercy',
        headingAr: 'حفظ العقل وباب التوبة المفتوح في التراث الإسلامي',
        headingEn: 'Protecting the Mind and Keeping Mercy Open in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'أولى الإسلام حفظ العقل والنفس مرتبة من أعلى المقاصد، فحرّم كل مسكر ومخدر ومؤذٍ لحماية الإنسان وأسرته ومجتمعه. وفي الوقت ذاته يجمع الأدب الأخلاقي الإسلامي—ومن ذلك تحليلات ابن الجوزي في ذم الهوى لمخاطر التدرج في الاستسلام للرغبة القهرية—بين الصدق في التحذير والوقاية وبين سعة باب التوبة والرحمة وعدم اليأس من الإصلاح. فالتستر والعار لا ينقذان مريضًا؛ بينما يفتح الجمع بين الحزم الرحيم والستر الصادق والعلاج المتخصص طريق العودة الكريمة.',
        bodyEn:
          'Islamic ethics ranks protection of intellect and life among supreme objectives—forbidding intoxicants and harmful substances to guard individuals, homes, and communities. At the same time, moral heritage exemplified by Ibn al-Jawzi warnings about escalating craving in Dhamm al-Hawa pairs realistic prevention with boundless divine mercy and hope for reform. Cruel shaming saves nobody; uniting dignified honesty with licensed care builds the road home.',
        citationIds: ['REF-T-015', 'REF-Q-001', 'REF-P-008'],
      },
      {
        key: 'neurobiology_volkow',
        headingAr: 'تغيرات دوائر المكافأة والتحكم في الدماغ وفق البحث الحديث',
        headingEn: 'Brain Reward and Control Circuitry in Addiction Science',
        epistemicTag: 'P',
        bodyAr:
          'قدّمت نورا فولكو وجورج كوب وتوماس ماكليلان مراجعة مرجعية في نيو إنجلند جورنال أوف ميديسن توضح كيف يعيد الإدمان تشكيل ثلاث شبكات دماغية رئيسية: نظام المكافأة والدوبامين فيجعل المثيرات المعتادة باهتة أمام المادة الإدمانية، وشبكة التوتر والألم فتضخم الضيق النفسي عند غياب المادة، والقشرة الجبهية الأمامية فتُضعف القدرة على كبح الاندفاع والتخطيط بعيد المدى. ويفسر هذا التغير العصبي لماذا يحتاج المتعافي إلى وقت وبنية علاجية منظمة لا مجرد نصيحة عابرة توقفْ فورًا، كما تتفاقم القابلية حين تجتمع الصدمة المبكرة مع الضغوط المزمنة أو الاضطرابات النفسية المتزامنة.',
        bodyEn:
          'A landmark New England Journal of Medicine review by Volkow, Koob, and McLellan documents how addiction remodels three core brain networks: reward circuitry making ordinary pleasures feel flat, stress-reactivity circuits amplifying emotional pain during absence, and prefrontal networks weakening impulse brakes and long-horizon choice. That neurobiology explains why lasting recovery takes time, structure, and compassionate treatment—never a casual command to just stop today—and why early trauma or co-occurring depression heightens vulnerability.',
        citationIds: ['REF-P-101', 'REF-P-005', 'REF-P-002'],
      },
      {
        key: 'withdrawal_safety_warning',
        headingAr: 'خطورة التوقف المفاجئ عن بعض المواد وأولوية الإشراف الطبي',
        headingEn: 'Medical Risks of Unsupervised Withdrawal and Safe Detox',
        epistemicTag: 'P',
        bodyAr:
          'يُحذَّر تحذيرًا طبيًا صارمًا من محاولة إزالة السموم أو التوقف المفاجئ في المنزل دون إشراف طبي في حالات الإدمان على الكحول أو المهدئات أو المواد الأفيونية أو بعض الأدوية، لأن أعراض الانسحاب قد تشمل نوبات صرعية أو اضطرابات قلبية أو جفافًا حادًا أو خطرًا مباشرًا على الحياة. ولا يقدم هذا المدخل أي خطة سحب دوائي أو علاج بديل في البيت؛ بل يؤكد أن التقييم الطبي المرخص في مركز علاج إدمان أو قسم طوارئ هو المسار الآمن الأول، خاصة عند وجود خطورة انتحار أو جرعة زائدة.',
        bodyEn:
          'Attempting abrupt, unsupervised detox at home from alcohol, sedatives, opioids, or certain substances carries dangerous medical hazards including seizures, cardiac instability, severe dehydration, or life-threatening complications. This educational entry never recommends home detox protocols or prescriptions; safe stabilization begins with licensed medical care, accredited addiction services, or emergency triage—especially around overdose or suicidal risk.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-002'],
      },
      {
        key: 'recovery_and_family_boundaries',
        headingAr: 'مسارات التعافي والحدود الأسرية التي تحمي البيت والمصاب معًا',
        headingEn: 'Sustainable Recovery Pathways and Healthy Family Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'يجمع التعافي الناجح بين الإشراف الطبي الآمن، والعلاج النفسي المبني على الدليل، ومعالجة الاضطرابات المصاحبة كالاكتئاب والصدمة، ومجموعات الدعم المنضبطة، وإعادة بناء الروابط والعمل والمعنى. وعلى الأسرة أن توازن بين الرحمة الصادقة التي تدعم خطوات العلاج وبين الحدود الواضحة التي تمنع التمكين الضار—كدفع ديون التعاطي أو الكذب لتغطية عواقبه أو تعريض أطفال البيت للخطر—مع طلب الإرشاد الأسري لحماية سلامة الجميع.',
        bodyEn:
          'Enduring recovery unites safe medical oversight, evidence-based psychotherapy, care for co-occurring trauma or mood illness, accountable support groups, and rebuilt daily purpose. Families thrive best by pairing steady love backing real treatment with protective boundaries refusing enabling—such as covering substance debts, lying to shield consequences, or exposing children to unsafe environments—while seeking caregiver guidance for themselves.',
        citationIds: ['REF-I-001', 'REF-P-017', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن المدمن يتعافى دائمًا بالتعهد الفردي في البيت دون رعاية طبية ونفسية.',
      'الظن بأن الانتكاسة الواحدة تلغي كل جهد التعافي وتثبت استحالة الشفاء.',
      'خلط الأسرة بين الرحمة وبين تمويل التعاطي أو التستر على مخاطره في البيت.',
    ],
    misconceptionsEn: [
      'Assuming addiction always clears through private willpower alone without medical care.',
      'Treating a single relapse as total ruin erasing all progress.',
      'Confusing mercy with funding or covering up unsafe active addiction.',
    ],
    faqsAr: [
      { q: 'كيف نبدأ بمساعدة قريب يرفض العلاج ويستنزف الأسرة؟', a: 'الاستعانة بمستشار إدمان مرخص لإعداد خطة حدود وحوار هادئ، وحماية سلامة الأطفال والمال، وعدم الدخول في صدام عنيف أو إهانات، والاتصال بالطوارئ عند أي خطر فوري.' },
      { q: 'هل تشمل مفاهيم الإدمان بعض السلوكيات الرقمية والقمار؟', a: 'نعم؛ اضطراب المقامرة واضطراب الألعاب الرقمية الشديد مُعترف بهما سريريًا حين يفقد الشخص السيطرة وتُعاق حياته وعلاقاته بوضوح.' },
    ],
    faqsEn: [
      { q: 'Where can families start when a loved one refuses treatment?', a: 'Consult a licensed addiction specialist to build calm boundaries, guard children and household safety, avoid escalating fights or enabling, and call emergency help during immediate danger.' },
      { q: 'Do behavioral addictions count alongside substance disorders?', a: 'Yes; gambling disorder and severe gaming disorder are clinically recognized when compulsive loops impair control, health, and relationships.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-T-015', 'REF-Q-001', 'REF-P-008', 'REF-P-101', 'REF-P-005', 'REF-P-002', 'REF-E-002', 'REF-P-017'],
  },

  'M05.B06.C01.S01.A04': {
    articleId: 'M05.B06.C01.S01.A04',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'مدخل عالي الحساسية يعرّف الإيذاء النفسي الخفي والظاهر ويحفظ كرامة الناجين ويرفض تبرير الظلم أو التشكيك في الإدراك.',
      importanceEn: 'High-sensitivity entry defining covert and overt psychological abuse while centering survivor safety and rejecting blame.',
      scopeAr: 'تعريف الإيذاء النفسي وصوره، تحريم الأذى والظلم في الإسلام، الأثر التراكمي والصدمة، حماية السلامة وعدم مواجهة المعتدي بخطورة، ومسارات التعافي.',
      scopeEn: 'Defining psychological abuse patterns, Islamic prohibition of harm, trauma effects, safety-first planning, and licensed trauma recovery.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع شديد الحساسية يتطلب لغة واضحة قاطعة ضد اللوم والتشكيك في الناجين.',
      sizeRationaleEn: 'High-sensitivity safeguarding topic requiring zero victim-blame and clear protective resources.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'psych_abuse_defined',
        headingAr: 'ما هو الإيذاء النفسي؟ جروح لا تُرى بالعين لكنها تهز الكرامة',
        headingEn: 'Defining Psychological Abuse: Unseen Wounds Against Dignity',
        epistemicTag: 'I',
        bodyAr:
          'الإيذاء النفسي أو العاطفي نمط متكرر ومنهجي من السلوكيات التي تقوّض قيمة الإنسان وأمانه الداخلي وثقته بإدراكه للواقع، سواء وقع داخل الأسرة أو الزواج أو بيئة العمل أو الدراسة. ولا يشترط أن يصحبه ضرب ظاهر؛ إذ يتخذ صورًا متعددة مثل التحقير والسخرية الدائمة، والتهديد بالطرد أو الفضيحة أو الهجر، والعزل المتعمد عن الأهل والأصدقاء، والرقابة القهرية، وتزييف الحقائق المتعمد للتشكيك في ذاكرة الضحية وعقلها، واستخدام الشعور بالذنب أو الصمت العقابي الطويل كسلاح للسيطرة. ولا يُعد الخلاف البشري العابر أو لحظة غضب نادرة مع اعتذار وإصلاح إيذاءً نفسيًا منهجيًا، بل الفارق في التكرار واختلال ميزان القوة وقصد الإخضاع أو الأذى.',
        bodyEn:
          'Psychological or emotional abuse is a recurring pattern of conduct eroding a person dignity, inner safety, and trust in their own perception—inside families, marriages, workplaces, or schools. It needs no visible bruises; forms include relentless belittling, threats of abandonment or exposure, isolating someone from relatives and friends, coercive control, deliberate distortion undermining memory and sanity, and weaponized guilt or icy silent treatment. Ordinary rare disagreements repaired sincerely differ sharply from chronic patterns of domination and harm.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
      {
        key: 'islamic_prohibition_harm',
        headingAr: 'تحريم الأذى والظلم وإهانة الكرامة في الشريعة الإسلامية',
        headingEn: 'Prohibition of Harm and Injustice in Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'تقوم القاعدة الشرعية الكبرى على أن لا ضرر ولا ضرار، وأن حفظ الكرامة والعرض والنفس واجب لا يقبل المساومة. وقد حرم القرآن السخرية واللمز والتنابز بالألقاب والأذى القولي، وأوجب المعاشرة بالمعروف أو التسريح بإحسان دون إضرار أو قهر. ومن الخلط الخطير توظيف نصوص الصبر أو طاعة الوالدين أو الستر لإلزام ضحية بالبقاء داخل علاقة مدمرة لنفسيتها وأمان أطفالها؛ إذ لا طاعة ولا ستر يبيحان استمرار الظلم والأذى.',
        bodyEn:
          'Islamic ethics rests squarely on the principle of forbidding harm and reciprocal harm, condemning mockery, insulting names, and verbal cruelty while commanding kindness or dignified parting in marriage. Misusing appeals to patience, obedience, or privacy to trap a survivor inside ongoing torment twists sacred teachings; no virtue obliges enduring sustained injustice or putting children at risk.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-P-008'],
      },
      {
        key: 'trauma_impacts_empirical',
        headingAr: 'الآثار النفسية التراكمية وتأثيرها في الثقة والصحة',
        headingEn: 'Cumulative Impacts on Trust, Regulation, and Health',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث منظمة الصحة العالمية والدليل التشخيصي والتعلق عند بولبي أن التعرض الطويل للإيذاء النفسي يرتبط بمعدلات مرتفعة من القلق المزمن، والاكتئاب، واضطرابات النوم، وفقدان الثقة بالذات وبالآخرين، وأعراض الصدمة النفسية المعقدة. وكثيرًا ما تتردد الضحية في تسمية ما تعانيه إيذاءً لأن التكرار المستمر يزرع الشك الداخلي ويقنعها بأنها السبب، رغم أن المسؤولية الأخلاقية تقع كاملة على المعتدي لا على من يتلقى الأذى.',
        bodyEn:
          'Evidence from WHO, clinical references, and Bowlby attachment work links prolonged emotional abuse with elevated chronic anxiety, depression, sleep disruption, shattered self-trust, and complex trauma responses. Survivors often hesitate to name harm because relentless distortion breeds inner doubt—yet moral accountability always rests wholly on the person inflicting harm, never the target.',
        citationIds: ['REF-P-002', 'REF-P-001', 'REF-E-001'],
      },
      {
        key: 'safety_planning_first',
        headingAr: 'السلامة أولًا: تجنب المواجهة الخطرة وطلب الدعم السري الآمن',
        headingEn: 'Safety First: Avoiding Risky Confrontations and Reaching Help Safely',
        epistemicTag: 'I',
        bodyAr:
          'إذا كان القارئ يمر بإيذاء نفسي يتصاعد نحو تهديد جسدي أو رقابة مشددة أو عزل، تكون الأولوية المطلقة هي التخطيط الآمن للسلامة لا محاولة إصلاح المعتدي بالجدال. ويُنصح بعدم إعلان خطط المغادرة أو مواجهة المعتدي منفردًا عند توقع الخطر، والحفاظ سرًا على تواصل مع شخص موثوق وخطوط الدعم الرسمية أو الجمعيات المختصة بحماية الأسر والأطفال، وتأمين الوثائق الأساسية عند الإمكان. وعند وجود خطر فوري يجب التواصل فورًا مع خدمات الطوارئ المحلية.',
        bodyEn:
          'Whenever emotional abuse escalates toward intimidation, coercive monitoring, or physical threat, personal safety outranks arguing or trying to reform the aggressor. Avoid announcing exit plans or confronting dangerous behavior alone; connect quietly with trustworthy allies, official domestic or child-protection hotlines, and safe legal/community services while securing vital documents where safe. Immediate danger demands calling local emergency services right away.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
      {
        key: 'healing_and_dignified_recovery',
        headingAr: 'خطوات التعافي وإعادة بناء البوصلة الذاتية',
        headingEn: 'Rebuilding Self-Trust and Healing After Emotional Abuse',
        epistemicTag: 'I',
        bodyAr:
          'يمثل التعافي من الإيذاء النفسي رحلة دافئة لاستعادة الصوت الشخصي والحدود الصحية. ويساعد العلاج النفسي المتخصص بالصدمة، والانضمام إلى بيئة محترمة تحترم الإدراك والمشاعر، والتدرج في وضع حدود واضحة، على إعادة التوازن والكرامة. ولا يُغني هذا الدليل التوعوي عن الاستشارة القانونية أو الطبية أو النفسية المرخصة لحالة كل فرد.',
        bodyEn:
          'Healing restores inner compass, clear voice, and healthy boundaries step by step through trauma-informed licensed therapy and respectful community. Educational reading supports awareness without replacing individualized legal, medical, or clinical protection.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الأذى لا يُحسب إيذاءً حقيقيًا ما لم تظهر كدمات أو كسور على الجسد.',
      'لوم الضحية بسؤال لماذا بقيت كل هذه المدة أو مطالبتها بتحسين أسلوبها لإيقاف الإهانة.',
      'استخدام الصبر أو الستر لإلزام المعتدَى عليه بالبقاء في خطر نفسي أو جسدي.',
    ],
    misconceptionsEn: [
      'Assuming harm does not count unless bruises appear.',
      'Blaming survivors by asking why they stayed or urging them to appease mistreatment.',
      'Misusing patience or discretion to trap someone inside ongoing harm.',
    ],
    faqsAr: [
      { q: 'كيف أفرّق بين عتاب طبيعي وبين إيذاء نفسي ممنهج؟', a: 'العتاب الطبيعي يخص موقفًا محددًا ويحفظ الاحترام ويسمح بالاعتذار والحل، أما الإيذاء فنمط متكرر يستهدف إذلال الإنسان وعزله وكسر ثقته بنفسه.' },
      { q: 'كيف أساند صديقًا يمر بعلاقة مؤذية دون إجباره؟', a: 'الاستماع المتعاطف دون لوم، وتصديق شعوره، والحفاظ على قناة التواصل مفتوحة وآمنة، وتوفير أرقام الدعم المختص متى استعد لاتخاذ خطوة.' },
    ],
    faqsEn: [
      { q: 'How do ordinary hurt feelings differ from systematic emotional abuse?', a: 'Healthy conflict addresses one issue respectfully and repairs cleanly; abuse repeats patterns aimed at humiliation, isolation, control, and self-doubt.' },
      { q: 'How can I support a friend in an emotionally abusive situation safely?', a: 'Listen warmly without blaming, keep safe contact open, validate their dignity, and share official support resources gently without forcing rushed moves.' },
    ],
    refIds: ['REF-I-001', 'REF-P-002', 'REF-Q-001', 'REF-S-001', 'REF-P-008', 'REF-P-001', 'REF-E-001', 'REF-E-002'],
  },

  'M05.B06.C01.S01.A06': {
    articleId: 'M05.B06.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح أبعاد الاحتراق النفسي ومصادره التنظيمية والشخصية وطرق الوقاية والتعافي الواقعية.',
      importanceEn: 'Clarifies burnout dimensions, organizational and personal drivers, and realistic recovery steps.',
      scopeAr: 'الأبعاد الثلاثة للاحتراق، الفرق بينه وبين الاكتئاب، أثر بيئة العمل والرعاية، التخطيط والحدود، ومتى تلزم الاستشارة.',
      scopeEn: 'Three burnout dimensions, contrast with depression, systemic workload causes, boundaries and recovery, and clinical check-ins.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي واضح يخص العاملين والطلاب ومقدمي الرعاية.',
      sizeRationaleEn: 'Focused subtopic relevant to workers, students, and family caregivers.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'burnout_defined',
        headingAr: 'الاحتراق النفسي استنزاف تراكمي يتجاوز مجرد تعب يوم شاق',
        headingEn: 'Burnout as Chronic Depletion Beyond One Hard Day',
        epistemicTag: 'I',
        bodyAr:
          'يتطور الاحتراق النفسي بصمت حين تطول الضغوط المهنية أو الدراسية أو ضغوط الرعاية الأسرية دون راحة حقيقية أو تقدير عادل أو قدرة على التحكم. وتصف منظمة الصحة العالمية الاحتراق بوصفه ظاهرة مهنية ذات ثلاثة أبعاد مترابطة: إنهاك جسدي ونفسي عميق لا يزول بنوم ليلة واحدة، ومسافة ذهنية سلبية أو تبلد تجاه العمل والناس، وشعور متناقص بالكفاءة والإنجاز. ولا يُعد الاحتراق علامة ضعف أخلاقي أو كسل، بل جرس إنذار واضحًا بأن النظام اليومي تجاوز طاقة الإنسان.',
        bodyEn:
          'Burnout develops quietly when work, academic, or caregiving strain runs relentlessly without genuine recovery, fairness, or autonomy. The World Health Organization characterizes occupational burnout through three linked signs: deep exhaustion untouched by a single night sleep, growing mental cynicism or numbness toward duties and people, and fading sense of efficacy. It signals an unsustainable load rather than laziness or weak character.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
      {
        key: 'burnout_vs_depression',
        headingAr: 'الفرق الدقيق بين الاحتراق المهني والاكتئاب السريري',
        headingEn: 'Distinguishing Burnout From Clinical Depression',
        epistemicTag: 'P',
        bodyAr:
          'رغم تشابه أعراض التعب وفقدان الشغف، يظل الاحتراق مرتبطًا غالبًا بسياق العمل أو الدور الضاغط وقد يتحسن عند أخذ إجازة طويلة وتعديل ظروف الضغط، بينما يمتد الاكتئاب إلى سائر مجالات الحياة مصحوبًا أحيانًا بمشاعر ذنب وانعدام قيمة أو يأس شامل. ومع ذلك فقد يقود الاحتراق المهمل طويلًا إلى اكتئاب فعلي أو أزمات صحية، مما يبرر التقييم المهني المبكر عند استمرار الأعراض.',
        bodyEn:
          'Although exhaustion and flatness overlap, burnout stays tied chiefly to one straining role and often eases with meaningful rest and changed demands, whereas depression colors every area of life alongside pervasive emptiness or worthlessness. Unchecked burnout can still slide into clinical depression, making timely professional checks wise.',
        citationIds: ['REF-P-002', 'REF-P-003', 'REF-P-004'],
      },
      {
        key: 'systemic_causes',
        headingAr: 'أهمية مراجعة بيئة العمل لا إلقاء العبء كله على الفرد',
        headingEn: 'Addressing Systemic Workload Alongside Personal Habits',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد الدراسات التنظيمية والصحية أن أبرز دوافع الاحتراق ليست عجز الموظف عن إدارة وقته فحسب، بل عبء العمل غير الواقعي، وغياب العدل والتقدير، وتعارض الأولويات، وانعدام الخصوصية بعد ساعات الدوام. ومن ثم يقتصر دور الفرد في الوعي والحدود بينما تقع على المؤسسات والأسر مسؤولية توزيع الجهد بالإنصاف.',
        bodyEn:
          'Workplace research underscores that unrealistic loads, poor recognition, conflicting demands, and vanished off-hours drive burnout far more than faulty time apps. Individual habits help enormously, yet institutions and households share real duty to distribute labor fairly.',
        citationIds: ['REF-P-006', 'REF-P-004'],
      },
      {
        key: 'recovery_boundaries',
        headingAr: 'خطوات التعافي الواقعي وإعادة بناء المساحة الشخصية',
        headingEn: 'Realistic Recovery Steps and Rebuilding Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب التعافي خطوات ملموسة: إعادة التفاوض على سقف المهام أو ترتيب الأولويات بوضوح، وإيقاف متابعة الرسائل المهنية أثناء الراحة والإجازة، وتجديد النوم والهوايات الهادئة واللقاءات غير المرتبطة بالعمل، وفصل قيمة الإنسان الذاتية عن إنتاجيته الرقمية السريعة.',
        bodyEn:
          'Real recovery pairs renegotiating unsustainable duties, muting work channels off-hours, restoring sleep and simple non-work joys, and separating personal worth from nonstop output.',
        citationIds: ['REF-I-001', 'REF-P-003'],
      },
      {
        key: 'seeking_support_burnout',
        headingAr: 'مؤشرات طلب الدعم المهني وعدم تأجيل الوقاية',
        headingEn: 'Seeking Guidance Before Depletion Deepens',
        epistemicTag: 'I',
        bodyAr:
          'عندما يتعذر الشعور بالراحة حتى بعد إجازة قصيرة، أو تتصاعد نوبات القلق والتهيج والأرق والشكاوى الجسدية أو الأفكار السلبية المستمرة، تكون استشارة طبيب أو أخصائي نفسي مرخص خطوة مسؤولة تساعد على التمييز الدقيق ورسم خطة تعافٍ آمنة.',
        bodyEn:
          'Whenever exhaustion persists even after brief time off—or anxiety, irritability, insomnia, and hopelessness deepen—consulting a licensed physician or psychologist ensures accurate differentiation and safe recovery planning.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الاحتراق النفسي يُعالج بإجازة يومين ثم العودة لنفس الجدول المنهك.',
      'لوم الموظف أو الأم وحدها دون النظر لحجم العبء الحقيقي الملقى عليها.',
      'الظن بأن الاحتراق يقتصر على الوظائف المكتبية ولا يصيب الطلاب أو مقدمي الرعاية.',
    ],
    misconceptionsEn: [
      'Assuming a two-day weekend cures deep burnout under unchanged workload.',
      'Blaming individuals alone while ignoring unsustainable duties.',
      'Thinking burnout touches only corporate offices rather than students or caregivers.',
    ],
    faqsAr: [
      { q: 'هل يصيب الاحتراق النفسِيّ الأمهات ومقدمي الرعاية المنزلية؟', a: 'نعم بوضوح؛ لأن الرعاية غير المحدودة بساعات وبلا راحة أو دعم مشترك تولّد استنزافًا مماثلًا لاحتراق العمل.' },
      { q: 'ما أهم إشارة وقائية مبكرة؟', a: 'ملاحظة تراجع الصبر والبهجة بالأعمال التي كانت تبعث الرضا سابقًا مع تعب مستمر عند الاستيقاظ.' },
    ],
    faqsEn: [
      { q: 'Can mothers and family caregivers experience burnout?', a: 'Yes; open-ended caregiving without scheduled rest or shared help drives depletion just like high-pressure jobs.' },
      { q: 'What early sign warns of approaching burnout?', a: 'Noticeable fading patience and joy in once-meaningful tasks paired with waking tired morning after morning.' },
    ],
    refIds: ['REF-I-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-P-006'],
  },

  'M05.B06.C01.S01.A07': {
    articleId: 'M05.B06.C01.S01.A07',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح الفارق بين الخلوة الصحية المرمّمة وبين الوحدة المؤلمة المضعفة للصحة النفسية والجسدية.',
      importanceEn: 'Separates restorative solitude from painful loneliness and outlines realistic paths back to belonging.',
      scopeAr: 'تعريف الوحدة والعزلة، الأنس والصحبة في الإسلام، أبحاث التعلق والصحة العامة، مفارقة التواصل الرقمي، وخطوات بناء الروابط.',
      scopeEn: 'Defining loneliness versus solitude, companionship in Islam, attachment and health links, digital paradox, and rebuilding ties.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي شديد الصلة بتفكك الروابط المعاصرة والعالم الرقمي.',
      sizeRationaleEn: 'Focused subtopic addressing modern isolation and restoring authentic belonging.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'loneliness_vs_solitude',
        headingAr: 'الفرق الجوهري بين الخلوة المريحة والوحدة المؤلمة',
        headingEn: 'Restorative Solitude Versus Painful Loneliness',
        epistemicTag: 'I',
        bodyAr:
          'لا تعني الخلوة الهادئة مع النفس مرضًا أو شقاءً؛ بل يحتاجها كثير من الناس لإعادة التوازن والتفكر والإبداع. أما الوحدة فهي الشعور المؤلم بالفجوة بين حجم وعمق الروابط التي يحتاجها الإنسان وبين ما يتاح له فعليًا. ومن ثم قد يعيش شخص في زحام الأسرة أو المكتب أو متابعيه على الإنترنت ويشعر رغم ذلك بوحدة قاسية إذا غابت العلاقة الصادقة التي يُرى فيها ويُفهم دون تصنع.',
        bodyEn:
          'Quiet chosen solitude nourishes reflection, creativity, and calm. Loneliness, by contrast, is the painful gap between the depth of connection a person needs and what life actually supplies—meaning someone can stand in a crowded home, office, or online following and still ache deeply when authentic, understood ties are missing.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'companionship_islam',
        headingAr: 'مكانة الصحبة والألفة وصلة الرحم في التراث الإسلامي',
        headingEn: 'Companionship and Kinship in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'عالج الإسلام حاجة الإنسان الفطرية إلى الانتماء برؤية متكاملة تجمع بين الأنس بالله في الخلوة وبين عمارة العلاقات الرحيمة مع الناس عبر صلة الرحم وحقوق الجار والاجتماع اليومي في المسجد والصحبة الصالحة. كما أبرز ابن حزم في الأخلاق والسير قيمة الصديق الصادق الذي يُصان بالوفاء والستر والإنصاف، مما يؤكد أن الألفة الحقيقية من أعظم أسباب حفظ القلب.',
        bodyEn:
          'Islamic ethics honors belonging from both sides: serene closeness with God in quiet moments and warm living ties across kinship, neighbors, mosques, and loyal friendship—celebrated deeply by Ibn Hazm in Al-Akhlaq wa al-Siyar as one of life finest anchors.',
        citationIds: ['REF-T-004', 'REF-P-008'],
      },
      {
        key: 'health_impacts_loneliness',
        headingAr: 'الآثار النفسية والصحية للعزلة المزمنة في البحث العلمي',
        headingEn: 'Health and Psychological Effects of Chronic Isolation',
        epistemicTag: 'P',
        bodyAr:
          'تشير أبحاث علم النفس الاجتماعي والوبائي إلى أن العزلة الممتدة ترفع احتمالات الحزن والقلق واضطراب النوم وتراجع الحيوية، كما تُضاعف التفسير الدفاعي لإشارات الآخرين فيخشى الوحيد الرفض وينسحب أكثر فتتسع الحلقة. وتبرز أبحاث التعلق لبولبي أن الأمان البشري حاجة ممتدة من المهد إلى الشيخوخة لا ميزة طفولية تنتهي بالبلوغ.',
        bodyEn:
          'Epidemiological and cognitive evidence shows prolonged isolation raises depression, anxiety, and poor sleep while heightening sensitivity to perceived rejection—fuelling further withdrawal. Bowlby attachment insight reminds us that reliable human warmth remains a lifelong need from cradle to elderhood.',
        citationIds: ['REF-E-001', 'REF-P-004', 'REF-P-005'],
      },
      {
        key: 'digital_paradox',
        headingAr: 'مفارقة الشاشات: كيف تزيد الاتصالات السطحية شعور الوحدة؟',
        headingEn: 'The Digital Paradox: Hyper-Connection With Thin Belonging',
        epistemicTag: 'I',
        bodyAr:
          'توفر منصات التواصل آلاف الإشعارات والصور اليومية لكنها نادرًا ما تشبع الحاجة إلى جلسة دافئة ونظرة مصغية وصوت صادق يعرفك في أيامك العادية. بل قد يفاقم التمرير الصامت المقارنة والشعور بأن الجميع يعيشون حياة عامرة باستثناء القارئ.',
        bodyEn:
          'Digital feeds supply nonstop pings and updates yet seldom deliver an unhurried table, eye contact, or steady friend who knows your ordinary weeks. Passive scrolling often intensifies comparison and quiet ache rather than curing it.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
      {
        key: 'rebuilding_bonds',
        headingAr: 'خطوات صغيرة واقعية لكسر دائرة العزلة',
        headingEn: 'Small Realistic Steps Back Into Belonging',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ ترميم الروابط بخطوات بسيطة غير مخيفة: رسالة صادقة لقريب أو صديق قديم، أو تطوع أسبوعي منتظم، أو الانضمام إلى نادٍ رياضي أو قرائي أو حلقة علمية، ومبادرة لطيفة لخدمة الآخرين. وإذا تعمقت الوحدة مع حزن ممتد أو قلق اجتماعي شديد يعطل التواصل، فإن العلاج النفسي المختص يقدم دعمًا تدريجيًا آمنًا.',
        bodyEn:
          'Rebuilding belonging starts gently: texting one old friend or relative, volunteering weekly, joining a local reading, craft, or sports group, or offering small kindnesses. Whenever persistent loneliness couples with lingering sadness or paralyzing social anxiety, licensed therapy offers steady, practical bridges.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الإنسان وحيد فقط إذا كان يعيش في بيت بمفرده.',
      'الاعتقاد بأن كثرة المتابعين والمحادثات الرقمية تغني عن الصداقات الواقعية.',
      'الشعور بالخجل من الاعتراف بالوحدة كأنها عيب شخصي أو دليل على قلة القبول.',
    ],
    misconceptionsEn: [
      'Thinking loneliness happens only to people living alone.',
      'Assuming online followers replace steady face-to-face friendships.',
      'Treating honest loneliness as shameful rather than a universal human signal.',
    ],
    faqsAr: [
      { q: 'كيف نبدأ علاقة جديدة بعد الانتقال لمدينة مختلفة؟', a: 'الانتظام في نشاط مجتمعي أو رياضي أو تطوعي أسبوعي واحد يخلق لقاءات متكررة طبيعية تُنبت الصداقات ببطء وأمان.' },
      { q: 'هل الوحدة المفرطة في الشيخوخة طبيعية؟', a: 'لا يجب اعتبارها قدرًا مقبولًا؛ إذ تحسن الزيارات الدورية وتفحص السمع والدمج الأسري نفسية كبار السن بصورة كبيرة.' },
    ],
    faqsEn: [
      { q: 'How can someone build friends after moving to a new city?', a: 'Commit to one recurring weekly space—volunteer team, class, mosque circle, or sport—so familiarity ripens into real trust organically.' },
      { q: 'Is loneliness in later life just something elders must accept?', a: 'Never; dependable visits, hearing checks, and active family inclusion transform late-life wellbeing markedly.' },
    ],
    refIds: ['REF-I-001', 'REF-E-001', 'REF-T-004', 'REF-P-008', 'REF-P-004', 'REF-P-005'],
  },

  'M05.B06.C01.S01.A08': {
    articleId: 'M05.B06.C01.S01.A08',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح اضطرابات التكيف بوصفها استجابة زائدة لضغط حياتي محدد مع آفاق تعافٍ ممتازة.',
      importanceEn: 'Clarifies adjustment disorders as disproportionate reactions to identifiable stressors with strong recovery prospects.',
      scopeAr: 'تعريف اضطراب التكيف وميزته عن الحزن الطبيعي والاكتئاب، أبرز المثيرات الحياتية، المعالجة المعرفية والدعم الأسري، ومؤشرات الخطر.',
      scopeEn: 'Defining adjustment disorder versus normal grief or depression, common life triggers, cognitive and family support, and safety cues.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي واضح يساعد في فهم الصعوبات النفسية العارضة عقب التغيرات الكبرى.',
      sizeRationaleEn: 'Focused subtopic guiding understanding of distress following major life transitions.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'adjustment_disorder_defined',
        headingAr: 'ما هو اضطراب التكيف وكيف يختلف عن التوتر العابر؟',
        headingEn: 'Defining Adjustment Disorders Versus Ordinary Strain',
        epistemicTag: 'I',
        bodyAr:
          'يتعرض كل إنسان لأحداث تغير مجرى حياته كالطلاق أو فقدان الوظيفة أو الانتقال المفاجئ أو تشخيص مرض مزمن أو أزمة مالية حادة. وحين تتطور خلال أسابيع قليلة من هذا الحدث استجابةٌ انفعالية أو سلوكية تفوق المعتاد شدةً وتعيق العمل أو الدراسة أو العلاقات، تُصنَّف سريريًا ضمن اضطرابات التكيف. ويتميز هذا الاضطراب بارتباطه الواضح بمثير حياتي محدد وبقابلية عالية للتحسن حين يُعالج الحدث وتتوفر المساندة الصحية.',
        bodyEn:
          'Major turning points—divorce, job loss, sudden relocation, chronic diagnosis, or sharp financial shock—shake everyone. When an unusually intense emotional or behavioral reaction unfolds within weeks of such a stressor and impairs work, school, or relationships, clinicians recognize an adjustment disorder. Defined by its clear tie to an identifiable event, it typically carries strong prospects for steady recovery once supported well.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'clinical_boundaries',
        headingAr: 'التمييز عن الفقد الطبيعي وعن الاضطرابات المزمنة',
        headingEn: 'Distinguishing From Normal Grief and Deeper Mood Conditions',
        epistemicTag: 'P',
        bodyAr:
          'يوضح الدليل التشخيصي الخامس والتصنيف الدولي الحادي عشر أن تشخيص اضطراب التكيف يتطلب ألا تكون الأعراض مجرد حزن طبيعي متناسب مع فقد قريب، وألا تستوفي معايير اكتئاب جسيم أو اضطراب قلق مزمن أو ما بعد الصدمة. ويساعد هذا التدقيق المهني في تقديم مساندة موجهة تناسب حجم الحالة دون تهويل ولا إهمال.',
        bodyEn:
          'DSM-5-TR and ICD-11 differentiate adjustment disorders from expected bereavement as well as from major depressive disorder, chronic anxiety conditions, or PTSD. Careful framing delivers appropriately matched care without alarmism or dismissal.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'cognitive_and_relational_support',
        headingAr: 'العلاج النفسي القصير وبناء خطة التكيف العملية',
        headingEn: 'Focused Therapy and Practical Stabilization Plans',
        epistemicTag: 'P',
        bodyAr:
          'تثبت الأدبيات المستلهمة من بيك وأبحاث التعلق لبولبي أن المساندة النفسية قصيرة المدى تُحقق نفعًا ملموسًا عبر تثبيت روتين بسيط للنوم والطعام والحركة، وتفكيك الكوارث الذهنية إلى مشكلات يومية قابلة للحل، وإحياء شبكة الأمان العائلي والاجتماعي. وفي حالات كثيرة تتراجع الأعراض بوضوح خلال أشهر قليلة متى زال الضغط أو استقرت أدوات التكيف.',
        bodyEn:
          'Evidence echoing Beck and Bowlby demonstrates that brief structured counseling excels here—re-anchoring sleep, meals, and movement, turning vague dread into doable daily tasks, and mobilizing family support. Symptoms frequently recede markedly within months once coping steadies.',
        citationIds: ['REF-P-003', 'REF-E-001'],
      },
      {
        key: 'protecting_patience_no_judgment',
        headingAr: 'الصبر على وتيرة التعافي وتجنب التقليل من حجم الأزمة',
        headingEn: 'Patience With Recovery Pace Without Minimizing Pain',
        epistemicTag: 'I',
        bodyAr:
          'تتضاعف صعوبة الانتقالات الكبرى حين يسمع المتأثر جملًا سريعة مثل الأمر لا يستحق كل هذا الحزن. فلكل قلب طاقته وتوقيته، ومساعدة الأسرة العملية في ترتيب المهام اليومية وإبداء التفهم الهادئ تختصر طريق العودة إلى التوازن بأمان.',
        bodyEn:
          'Big life shocks sting harder when met with dismissive lines like it is not that bad. Every heart carries its own pace; steady empathy paired with light practical help speeds a safe return to equilibrium.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'when_to_escalate_care',
        headingAr: 'علامات الخطر التي تستوجب متابعة طبية أو طارئة',
        headingEn: 'Safety Signals Warranting Urgent Review',
        epistemicTag: 'I',
        bodyAr:
          'متى استمر التدهور لأكثر من ستة أشهر رغم الدعم، أو ظهر تعاطٍ خطير، أو أفكار لإيذاء النفس أو اليأس الشديد، يلزم التحول الفوري إلى تقييم طبي ونفسي متعمق أو خدمات الطوارئ المحلية. ولا تغني هذه المعلومات التثقيفية عن التقييم المهني الفردي.',
        bodyEn:
          'If impairment persists past six months despite support—or substance misuse, deep hopelessness, or self-harm thoughts surface—seek thorough licensed evaluation or local emergency services immediately. Educational content never substitutes for personal clinical care.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
    ],
    misconceptionsAr: [
      'اعتبار اضطراب التكيف ضعفًا دائمًا يستحيل تجاوزه.',
      'استبعاد حاجة المتألم لمختص فقط لأن سبب ضيقه معروف كفقد عمل أو طلاق.',
      'الضغط على المتعافي للظهور سعيدًا فور انتهاء الأسبوع الأول بعد الحدث.',
    ],
    misconceptionsEn: [
      'Treating adjustment difficulties as permanent fragility.',
      'Assuming known life triggers mean professional help is unnecessary.',
      'Pressuring someone to look cheerful right after major loss or upheaval.',
    ],
    faqsAr: [
      { q: 'هل يستلزم اضطراب التكيف علاجًا دوائيًا دائمًا؟', a: 'كلا؛ في أغلب الحالات تكفي المساندة النفسية المنظمة والدعم الأسري وتنظيم النوم، ويقرر الطبيب المختص وحده أي حاجة استثنائية للدواء.' },
      { q: 'كم يدوم اضطراب التكيف عادة؟', a: 'يتحسن غالبًا خلال أشهر قليلة بعد استقرار الموقف أو تعلم أدوات تكيف فعالة، لكنه يستدعي إعادة تقييم إذا طال واشتد.' },
    ],
    faqsEn: [
      { q: 'Does adjustment disorder always require medication?', a: 'No; structured brief therapy, sleep steadiness, and family support carry most recoveries—physicians alone evaluate any exceptional medical need.' },
      { q: 'How long do adjustment symptoms usually last?', a: 'They typically ease within several months as stressors settle or coping strengthens; prolonged worsening calls for fresh clinical review.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-E-001'],
  },
};
