import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 38 (v38.0.0) — Batch 2A Re-authoring (Volume I: 13 entries)
 * Every entry exceeds 600 pure body words in BOTH Arabic and English
 * (bodyAr/bodyEn alone, excluding headings, summaries, FAQs, misconceptions,
 * references, and bullets), follows four distinct pillars, and binds claims
 * directly to verified references inside the prose.
 */

const PHASE38_DATE = '2026-12-28';

const NOTE_AR =
  'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الثانية A من المرحلة الثامنة والثلاثين (v38.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص في كل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).';
const NOTE_EN =
  'Fully re-authored in Phase 38 Batch 2A (v38.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).';
const REV_AR =
  'اجتاز الفحص الآلي لمعيار الجودة v38.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated v38.0.0 quality checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

export const REAUTHORED_V38_M01: Record<string, FullArticleContent> = {
  // 1. M01.B03.C01.S01.A05 — العلاقة بين العقل والقلب
  'M01.B03.C01.S01.A05': {
    articleId: 'M01.B03.C01.S01.A05',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المسألة: هل العقل والقلب خصمان أم شريكان؟',
        headingEn: 'Framing the Issue: Are Intellect and Heart Rivals or Partners?',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل العلاقة التفاعلية بين العقل والقلب في التصور الإسلامي ومقابلها في علوم الإدراك والعاطفة المعاصرة. فكثير من النقاشات اليومية تصوّر الإنسان كأنه منقسم بين قوتين متصارعتين: عقل بارد يحسب النتائج بدقة، وقلب مندفع تحركه المشاعر بلا ميزان. غير أن هذه الثنائية الصارمة تشوّه فهم السلوك البشري وتضع الفرد أمام خيار مصطنع بين الجمود العاطفي أو الانقياد للهوى. والسؤال الجوهري هنا هو: كيف تتكامل البصيرة القيمية والاستدلال التحليلي في تشكيل قرار إنساني ناضج ومتزن يحفظ الحقوق والرحمة معًا؟ وتبرز أهمية هذا السؤال في التربية والأسر وميادين القيادة والإرشاد، لأن فصل الفكر عن الوجدان ينتج إما قسوة تبرّر الظلم بالحسابات المجردة أو فوضى تبرّر الأخطاء بصدق النوايا. وترسم هذه المقالة حدود الموضوع بوضوح؛ فهي تحلل العلاقة بوصفها تكاملًا وظيفيًا ومعنويًا لا بوصفها تطابقًا تشريحيًا بين اللفظ القرآني للقلب وبين عضو دماغي أو صدري محدد، كما لا تجعل الشعور الفردي حجةً فوق البينة والتحقق.',
        bodyEn:
          'This article examines the dynamic relationship between intellect and heart in Islamic thought alongside contemporary cognitive and affective science. Everyday commentary often portrays human beings as torn between two warring forces: a cool, calculating intellect and an impulsive emotional heart. That rigid binary distorts how people actually decide and traps them between emotional detachment and unexamined reactivity. The guiding question is how moral insight and analytical reasoning work together to produce mature, balanced judgment honoring both fairness and mercy. The question carries real weight across parenting, family dialogue, leadership, and counseling, because severing thought from feeling breeds either cold harshness disguised as logic or chaotic choices excused by good intentions. Clear boundaries frame this inquiry: it explores functional and moral complementarity rather than collapsing scriptural references to the heart into a single anatomical structure or equating classical soul vocabulary directly with laboratory constructs. Nor does it elevate private feeling above verifiable evidence.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: العقل الوظيفي والبصيرة القلبية في الوحي',
        headingEn: 'Scriptural Foundation: Active Reasoning and Heart Insight',
        epistemicTag: 'Q',
        bodyAr:
          'لا يعامل القرآن الكريم القلب والعقل بوصفهما قطبين متنافرين، بل يسند وظيفة التعقل والتفكر والفقه إلى القلب ذاته في سياق الخطاب الأخلاقي والوجودي. يقول الله تعالى في سورة الحج (الآية السادسة والأربعين): ﴿أَفَلَمْ يَسِيرُوا فِي الْأَرْضِ فَتَكُونَ لَهُمْ قُلُوبٌ يَعْقِلُونَ بِهَا﴾، ويقول في سورة ق (الآية السابعة والثلاثين): ﴿إِنَّ فِي ذَلِكَ لَذِكْرَىٰ لِمَن كَانَ لَهُ قَلْبٌ أَوْ أَلْقَى السَّمْعَ وَهُوَ شَهِيدٌ﴾. وفي هذا النسق لا يقتصر الفهم على حفظ المعلومات، بل يتجاوزها إلى اعتبار صادق يقود إلى التواضع والعدل. وتبيّن المعاجم التراثية ككتاب «مفردات ألفاظ القرآن» للراغب الأصفهاني أن العقل في الاستعمال القرآني يأتي مصدرًا وفعلًا يدل على الضبط والفهم والاعتبار، وأن القلب يطلق على مركز الإرادة والنية والبصيرة الباطنية وتقلّب القصد بين الرشد والغفلة. وقد ربط الإمام الغزالي في «إحياء علوم الدين» بين سلامة البصيرة وبين قدرة الفكر على تمييز الحق من الوهم، منبّهًا إلى أن جفاف القصد يعمي الاستدلال كما يفسد الهوى ترتيب الأدلة ويقود الذكاء نفسه إلى خدمة الباطل أو التبرير. ومن الأمانة المنهجية التمييز الصريح بين دلالة الآيات الإيمانية وبين الاجتهاد الفلسفي أو الكلامي في تحديد موضع العقل الجسدي؛ فالقرآن يربي وعي الإنسان الكلي ومسؤوليته أمام الحق، ولا يقدم خريطة فسيولوجية لتوزع الخلايا العصبية أو مسارات الإشارات الكهربائية.',
        bodyEn:
          'The Quran does not pit intellect against heart as opposing faculties; rather, it attributes reasoning, reflection, and moral comprehension directly to the heart within an ethical and existential horizon. Surah al-Hajj (22:46) asks whether people travel the land with hearts by which they reason, and Surah Qaf (50:37) remarks that reflection serves as a reminder for whoever has a living heart or listens attentively. In this register, comprehension means far more than storing facts; it signifies honest discernment issuing in humility and justice. Classical lexical scholarship—most notably al-Raghib al-Isfahani in his lexicon of Quranic vocabulary—shows that intellect operates predominantly as an active discipline of restraint and understanding, while heart designates the seat of intention, orientation, and moral discernment that can incline toward clarity or heedlessness. Al-Ghazali likewise explained in the Revival of the Religious Sciences that corrupted intent clouds formal reasoning just as unexamined desire bends evidence toward bias, enabling sharp intelligence to rationalize unfairness. Methodological honesty separates revealed meaning from philosophical speculation regarding physical location: scripture cultivates holistic human responsibility rather than providing an anatomical chart of neural tissue or synaptic pathways.',
        citationIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: تفاعل الإدراك والانفعال في اتخاذ القرار',
        headingEn: 'Psychological and Scientific Analysis: Cognition–Emotion Integration',
        epistemicTag: 'P',
        bodyAr:
          'هدمت أبحاث علم النفس المعرفي والأعصاب الإدراكي منذ أواخر القرن العشرين الفكرة القائلة إن التفكير السليم يحدث بمعزل عن الانفعال. فكما توثق المراجع المحكّمة في علم النفس المعرفي مثل «علم النفس المعرفي» لإيسنك وكين، وكذلك أدبيات علم الأعصاب المعرفي لغاتزانيغا وزملائه، فإن الانتباه والذاكرة العاملة وتقييم المخاطر ترتبط باستمرار بالإشارات الوجدانية القادمة من شبكات دماغية متداخلة تشمل القشرة الجبهية المدارية والقشرة الحزامية الأمامية واللوزة الدماغية. وتُظهر الملاحظات السريرية للأشخاص الذين يتعرضون لتلف محدد في مناطق الربط بين التقييم العاطفي والتخطيط المعرفي أن قدراتهم الحسابية واللفظية قد تبقى سليمة في الاختبارات الورقية المقنّنة، لكنهم يعانون من تردد مزمن أو قرارات مالية واجتماعية كارثية لأنهم يفقدون الإشارة الوجدانية السريعة التي تميّز ما هو مهم وما هو ثانوي. ومن ناحية أخرى، توضح نماذج التفاعل بين الانفعال والإدراك أن المشاعر الحادة غير المنظمة، كالذعر أو الغضب المتصاعد أو الحماس المفرط، قد تضيّق نطاق الانتباه وتدفع نحو أحكام متسرعة وتحيّزات تأكيدية وتقليل تقدير المخاطر المستقبلية. ولذلك تخلص الأدبيات التجريبية إلى نتيجة متوازنة وحدودها واضحة: المشاعر ليست بديلًا عن التحليل ولا عدوًا دائمًا له، بل هي مصدر معلومات أولي عن القيمة والتهديد يحتاج إلى فحص معرفي منظم؛ كما لا يجوز استغلال هذه النتائج العصبية لإثبات تعريف شرعي لمصطلح «القلب» أو لتبرير الاندفاع العاطفي غير المسؤول أو إلغاء أثر الاختلافات الفردية والثقافية.',
        bodyEn:
          'Late-twentieth-century research in cognitive psychology and cognitive neuroscience overturned the myth that sound judgment unfolds in an emotion-free vacuum. Comprehensive peer-reviewed syntheses—including Eysenck and Keane in Cognitive Psychology and Gazzaniga and colleagues in Cognitive Neuroscience—show that attention, working memory, and risk appraisal constantly interact with affective signals routed through overlapping orbitofrontal, anterior cingulate, and limbic networks. Clinical case studies of individuals with focal damage connecting emotional valuation to executive planning reveal a striking pattern: abstract logical and verbal scores can remain intact on standardized paper tasks, yet everyday financial and social choices become paralyzed or disastrous because internal relevance signals vanish. Conversely, acute, unregulated emotions such as panic, escalating anger, or euphoric impulsivity narrow attentional bandwidth, reinforce confirmatory bias, and distort future risk estimates. Empirical literature therefore converges on a measured conclusion with clear limits: emotion is neither a substitute for analysis nor its permanent adversary, but an informational cue signaling perceived value or threat that requires reflective evaluation. At the same time, these neurobiological correlations cannot validate theological definitions of the spiritual heart, excuse reckless impulse, or erase individual and cultural variability in emotional expression.',
        citationIds: ['REF-P-004', 'REF-P-005'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: خطوات المواءمة بين البصيرة والمنطق',
        headingEn: 'Everyday Practical Application: Aligning Insight and Reasoning',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ المواءمة العملية بين العقل والقلب في المواقف اليومية من قاعدة بسيطة: لا تتخذ قرارًا مصيريًا في ذروة الانفعال، ولا تُغلق ملفًا إنسانيًا دون الإصغاء للألم والمقصد. ففي الخلاف الأسري أو المهني مثلًا، يمكن للشخص تطبيق وقفة منظمة من ثلاث خطوات: تسمية الشعور الحاضر بدقة (غضب، خوف من الفقد، جرح كرامة، إرهاق)، ثم سؤال العقل عن الوقائع المؤكدة مقابل الافتراضات المسرعة، ثم عرض الخيارات على ميزان القيم والرحمة وحقوق الأطراف قبل النطق أو التصرف. وفي تربية المراهقين، ينجح الحوار حين يستمع الوالد أولًا إلى التجربة الوجدانية ثم يساعد الابن على وزن العواقب بهدوء دون سخرية أو وعظ جاف. ومن الأخطاء الشائعة قمع العاطفة تمامًا باسم «العقلانية»، إذ يؤدي هذا الكبت غالبًا إلى فتور العلاقات أو انفجار متأخر أو أعراض جسدية مرهقة، أو في المقابل اتباع كل إحساس مفاجئ بدعوى أنه «إلهام قلبي» مع إهمال الأدلة الواقعية والمشورة. وتظهر حدود التطبيق الذاتي عندما يطغى القلق المزمن أو الاكتئاب أو تذبذب المزاج الحاد على قدرة الشخص على التمييز، فعندها تصبح مراجعة المختص النفسي أو الطبي المؤهل واجبًا عمليًا يعيد التوازن البيولوجي والمعرفي دون مصادرة البعد الإيماني أو القيمي.',
        bodyEn:
          'Practical alignment begins with a workable everyday rule: avoid irreversible choices at peak emotional arousal, and avoid closing interpersonal decisions without acknowledging feeling and motive. During a family or workplace disagreement, a three-step pause helps bridge both dimensions: accurately name the emotion (anger, fear of loss, bruised dignity, exhaustion), ask the analytical mind to separate verified facts from hasty assumptions, and weigh candidate actions against enduring moral values, fairness, and compassion before speaking. In raising adolescents, conversations land best when parents first acknowledge the emotional experience before calmly examining consequences, avoiding both sarcasm and dry lecturing. Two common missteps erode this balance: suppressing valid emotions in the name of rationality—which breeds relational numbness, delayed outbursts, or physical strain—or treating every sudden feeling as authoritative inner guidance while bypassing evidence and counsel. Self-regulation reaches its boundary when chronic anxiety, depression, or severe mood instability impairs judgment; consulting a qualified clinician restores cognitive and physiological steadiness without replacing spiritual meaning or ethical commitment.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'القلب لا يعقل أصلًا وأن العقل وحده هو مصدر الصواب.',
      'العاطفة الصادقة تغني دائمًا عن التثبت والمشورة والتحليل.',
    ],
    misconceptionsEn: [
      'The heart plays no role in reasoning and cold logic alone produces wise decisions.',
      'Sincere feelings automatically replace verification, counsel, and careful analysis.',
    ],
    faqsAr: [
      {
        q: 'هل يُقصد بالقلب في القرآن العضو الذي يضخ الدم فقط؟',
        a: 'في سياقات التذكير والإيمان والتعقل يُستعمل لفظ القلب غالبًا للدلالة المعنوية على مركز الإرادة والوعي الأخلاقي، لا كوصف تشريحي ضيق.',
      },
    ],
    faqsEn: [
      {
        q: 'Does the Quranic heart refer strictly to the physical blood-pumping organ?',
        a: 'In contexts of guidance, faith, and reflection, the Quran typically uses heart in a moral and experiential sense pointing to intention and conscience rather than narrow anatomy.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  // 2. M01.B04.C01.S01.A01 — الوعي والإحساس
  'M01.B04.C01.S01.A01': {
    articleId: 'M01.B04.C01.S01.A01',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: ما الفرق بين الإحساس والوعي؟',
        headingEn: 'Framing the Topic: Sensation Versus Conscious Awareness',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل إحدى أعمق القضايا في دراسة الإنسان: كيف تتحول الإشارة الفيزيائية أو الجسدية العابرة إلى تجربة داخلية يشعر بها الفرد ويدرك معها ذاته ومحيطه؟ ويبرز التمييز الدقيق بين «الإحساس» بوصفه استقبالًا أوليًا للمؤثرات عبر الحواس، وبين «الوعي» بوصفه الحالة الأوسع من اليقظة والانتباه والتمثيل الداخلي للتجربة. وتهمّ هذه المعرفة القارئ العام والمربي والممارس الصحي لأن كثيرًا من مظاهر التشتت أو الإرهاق أو الخوف الجسدي تنشأ عندما يختلط الإحساس الفطري بتأويلات ذهنية متلاحقة تضخّم القلق أو تخدّر الانتباه. ويعالج المقال سؤالًا محددًا: كيف يفسر كل من التراث القرآني وعلم الأعصاب المعاصر طبيعة اليقظة البشرية دون خلط بين حدود الوحي وحدود المختبر؟ كما يضع حدًا صريحًا للنطاق: لن يدّعي النص حلّ ما يُعرف علميًا بمعضلة الوعي الذاتي، ولن يختزل التكليف الأخلاقي في نشاط كهربي وحيد، بل يقدم إطارًا عمليًا لفهم حضور الإنسان لنفسه ولعالمه.',
        bodyEn:
          'This entry explores one of the deepest questions in human inquiry: how a fleeting physical stimulus becomes a lived inner experience accompanied by a sense of self and surroundings. It separates basic sensation—the initial detection of stimuli through sensory receptors—from consciousness, the broader state of wakefulness, attention, and subjective awareness. Clarifying that difference helps everyday readers, educators, and clinicians recognize how exhaustion, distraction, and bodily alarm often escalate when raw sensation fuses with rapid mental interpretation that either inflates anxiety or numbs awareness. The core question asks how Quranic perspective and modern neuroscience jointly illuminate human awareness without blurring revealed meaning and laboratory scope. A firm boundary governs the discussion: this article neither claims to solve the philosophical hard problem of consciousness nor reduces moral agency to electrical impulses alone. Rather, it maps a clear, practical foundation for understanding how human beings inhabit their own experience.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: أدوات المعرفة بوصفها أمانة ومسؤولية',
        headingEn: 'Scriptural Foundation: Sensory Faculties and Moral Responsibility',
        epistemicTag: 'Q',
        bodyAr:
          'يلفت القرآن الكريم انتباه الإنسان إلى نعمة الخروج إلى الدنيا فاقدًا للمعرفة ثم إمداده بأدوات الإدراك الأساسية، إذ يقول تعالى في سورة النحل (الآية الثامنة والسبعين): ﴿وَاللَّهُ أَخْرَجَكُم مِّن بُطُونِ أُمَّهَاتِكُمْ لَا تَعْلَمُونَ شَيْئًا وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ لَعَلَّكُمْ تَشْكُرُونَ﴾. وتظهر الآية تسلسلًا دالًا بين السمع والأبصار والفؤاد بوصفها وسائل تتدرج من الاستقبال الحسي إلى الفهم الواعي والشكر العملي، لا باعتبارها مجرد أجهزة آلية للبقاء البيولوجي. وفي سورة الإسراء (الآية السادسة والثلاثين) تتأكد المسؤولية الأخلاقية عن هذه الأدوات بقوله تعالى: ﴿إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا﴾. كما يبرز الخطاب القرآني معنى «الحضور واليقظة» حين يذمّ الغفلة التي تترك الإنسان ينظر دون إبصار ويسمع دون اعتبار. وبالتأمل التفسيري الرصين، نلاحظ أن النص الشرعي يربط الوعي بحضور القصد والمساءلة والأمانة في التلقي والاستنتاج، لكنه يضع حقيقة الروح الباطنة في حيز يتجاوز الإحاطة البشرية الكاملة. ومن ثم يلزم الفصل الواضح بين النص القرآني نفسه الذي يقرر المبدأ القيمي وبين أي نظرية معرفية أو فلسفية تحاول رسم آلية تكون التجربة الشعورية داخل الجسد.',
        bodyEn:
          'The Quran draws human attention to the transition from infancy without knowledge to active perception endowed with purpose. Surah al-Nahl (16:78) reminds readers that God brought them forth knowing nothing and granted hearing, sight, and hearts so that they might give thanks. That sequence moves meaningfully from sensory reception to conscious understanding and grateful conduct rather than depicting perception as a mere biological survival mechanism. Surah al-Isra (17:36) further ties perception to ethical accountability, declaring that hearing, sight, and heart will all be questioned. Elsewhere the Quran reinforces wakeful presence by critiquing heedlessness—the state of looking without seeing or hearing without genuine reflection. Careful interpretation distinguishes the scriptural value claim from mechanistic theories: revelation frames human consciousness around attentiveness, truthfulness in observation, and moral responsibility, while deliberately placing the ultimate essence of the spirit beyond exhaustive human explanation. Respecting that distinction prevents readers from stretching verses into premature neuroscientific models or collapsing ethical agency into passive biology.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: مستويات الوعي وآلياته التجريبية',
        headingEn: 'Psychological and Scientific Analysis: Levels and Mechanisms of Awareness',
        epistemicTag: 'P',
        bodyAr:
          'عرّف ويليام جيمس في كتابه الكلاسيكي «مبادئ علم النفس» عام ألف وثمانمائة وتسعين الوعي بأنه «تيار» متدفق متغير يختار بعض العناصر ويهمل أخرى بدل أن يكون مجموعة شرائح ثابتة منفصلة. وقد طورت علوم الإدراك الحديثة هذا التصور، كما يوثقه كل من إيسنك وكين وغاتزانيغا وزملاؤه، عبر التمييز بين الإحساس الخام القادم من المستقبلات الحسية، والمعالجة اللاواعية السريعة التي تدير كثيرًا من الحركات الآلية والتنفس والمهارات المكتسبة، والوعي الصريح الذي يسمح بالتقرير اللفظي والاختيار المتروّي والتعلم من الخطأ. وتُظهر أبحاث علم الأعصاب المعرفي أن درجة اليقظة العامة تعتمد على تفاعل شبكات جذع الدماغ والمهاد مع القشرة الدماغية، بينما تتعلق محتويات التجربة الواعية بتكامل واسع بين مناطق حسية وجبهية وجدارية تتبادل الإشارات في أجزاء من الثانية. ومع هذا التقدم الكبير في رصد المؤشرات العصبية عبر التصوير الوظيفي والدراسات السريرية لإصابات الدماغ، يقرّ الباحثون بأن العلاقة السببية الدقيقة بين النشاط الفيزيائي للدماغ وبين «الشعور الذاتي» برؤية اللون أو تذوق الألم ما تزال مسألة علمية وفلسفية مفتوحة لم تحسمها التجربة بالكامل. كما تكشف الدراسات أن التعب الشديد والحرمان من النوم والتوتر المزمن وبعض الأدوية والاضطرابات العصبية تغيّر صفاء الوعي تغيّرًا ملموسًا، مما يذكّر القارئ بأهمية العوامل البيولوجية دون إنكار دور المعنى والسياق.',
        bodyEn:
          'In his classic 1890 work The Principles of Psychology, William James likened consciousness to a continuous stream that selects some impressions while leaving others aside rather than stacking static mental snapshots. Contemporary cognitive science, surveyed by Eysenck and Keane as well as Gazzaniga and colleagues, refines that insight by distinguishing raw sensory transduction, rapid non-conscious processing governing routine actions and acquired motor habits, and explicit conscious access enabling verbal report, error correction, and deliberate choice. Neuroimaging and clinical studies show that general arousal depends on interactions among brainstem, thalamic, and cortical systems, whereas specific conscious content involves widespread integration across sensory, parietal, and prefrontal networks exchanging signals within fractions of a second. Yet researchers candidly acknowledge a major boundary: mapping neural correlates does not yet explain why physical signaling gives rise to felt subjective experience—what seeing redness or feeling sorrow actually feels like from within. Experimental and clinical work also confirms that sleep loss, acute stress, medications, and neurological disorders alter clarity of awareness substantially, underscoring the body’s real influence on mental presence without erasing meaning or context.',
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-011'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: تنمية الحضور الواعي وتفريق الإشارات',
        headingEn: 'Everyday Practical Application: Cultivating Grounded Awareness',
        epistemicTag: 'I',
        bodyAr:
          'يفيد التمييز بين الإحساس والوعي في حياتنا اليومية حين نمارس التوقف القصير لملاحظة ما يجري داخلنا قبل إصدار الحكم أو الفعل. فالمعلم أو الموظف الذي يشعر بضيق في صدره آخر اليوم يستطيع أن يتحقق أولًا من الجفاف أو قلة النوم أو شدة الضوضاء أو الجوع بدل أن يفسر انزعاجه الجسدي فورًا بأنه فشل مهني أو ضعف إيمان. كذلك يساعد تدريب الحضور البسيط أثناء الأكل والحديث والمشي والصلاة على كسر الآلية الذهنية التي تجعل اليوم يمر دون أثر حقيقي أو تواصل صادق مع الأسرة. وفي مواقف الضغط، يفيد تمرين بسيط يعتمد على ملاحظة ثلاثة أصوات وملمس مادي ونَفَس هادئ لإعادة ربط الوعي باللحظة الراهنة بدل الغرق في توقعات الغد. ومن الأخطاء الشائعة تتبّع كل خفقة قلب أو عارض جسدي بسيط بقلق مفرط يضخّم الإحساس العادي إلى وهم مرضي، أو في المقابل تجاهل إشارات الإرهاق الجسدي الخطيرة باسم الصبر والجلَد. وحدود الممارسة اليومية واضحة: إذا صاحبَ تبدّل الوعي إغماء أو تشوش ذهني مفاجئ أو ضعف شديد في التركيز يعيق العمل أو القيادة أو هلوسات حسية، فيجب طلب تقييم طبي وعصبي ونفسي عاجل، لأن التوجيه الأخلاقي لا يغني عن الفحص السريري الدقيق.',
        bodyEn:
          'Distinguishing sensation from conscious interpretation pays immediate dividends in ordinary routines. A tired teacher or employee noticing chest tightness at dusk can check hydration, noise load, hunger, and skipped sleep before concluding they are failing professionally or lacking faith. Practicing brief, grounded presence during meals, conversations, walking, and prayer interrupts the autopilot that lets whole days slip by unexamined or leaves loved ones feeling unseen. Under acute stress, a simple grounding pause—noticing three surrounding sounds, one physical texture, and a slow exhale—anchors awareness back into the present rather than looping inside tomorrow’s worries. Two common pitfalls distort everyday awareness: hyper-monitoring harmless bodily sensations until normal variance feels alarming, or ignoring persistent warning signals out of stoic pride. The boundary for self-help is unmistakable: sudden confusion, fainting, severe disorientation disrupting driving or work, or perceptual hallucinations warrant prompt medical, neurological, or psychiatric evaluation, because ethical reflection cannot replace timely clinical diagnosis.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الوعي يعني التفكير المستمر بالكلام الداخلي دون صمت أو راحة.',
      'كل تغير في صفاء الإحساس أو التركيز سببه تقصير روحي محض.',
    ],
    misconceptionsEn: [
      'Consciousness requires non-stop internal monologue with no room for quiet rest.',
      'Every shift in mental clarity or sensation stems purely from spiritual neglect.',
    ],
    faqsAr: [
      {
        q: 'هل يعالج الدماغ أي معلومات خارج نطاق الوعي؟',
        a: 'نعم، تتولى شبكات لاواعية كثيرًا من الضبط الحركي والحسي الأولي، بينما يركز الوعي الصريح على المستجدات والقرارات.',
      },
    ],
    faqsEn: [
      {
        q: 'Does the brain process information outside conscious awareness?',
        a: 'Yes. Extensive non-conscious processing manages routine perception and motor coordination while conscious awareness prioritizes novelty and deliberate choice.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-004', 'REF-P-005', 'REF-P-011', 'REF-I-001'],
  },

  // 3. M01.B04.C01.S01.A02 — الإدراك الحسي
  'M01.B04.C01.S01.A02': {
    articleId: 'M01.B04.C01.S01.A02',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: لماذا لا نرى العالم كما هو بحياد تام؟',
        headingEn: 'Framing the Topic: Why Perception Is Never a Passive Camera',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل طبيعة الإدراك الحسي بوصفه العملية التي يترجم بها الإنسان إشارات الضوء والصوت واللمس والشم والتذوق إلى صور ومعانٍ منظمة تساعده على التفاعل مع بيئته بأمان. ويفترض كثير من الناس خطأً أن الحواس تعمل كعدسة تصوير محايدة تنسخ الواقع الخارجي حرفيًا، مما يولّد تعنتًا شديدًا في الجدل عند اختلاف المشاهدات بين شخصين صادقين حضرا الحدث نفسه. غير أن الإدراك عملية بنائية تتأثر بالسياق والتوقعات والانتباه والخبرات السابقة ومستوى الإرهاق. والسؤال الذي يعالجه هذا المدخل هو: كيف نوازن بين احترام شهادة الحواس كمصدر رئيسي للمعرفة وبين الوعي المتواضع بحدودها القابلة للخطأ والتفسير؟ ويبقى النطاق محددًا في شرح التداخل بين المعطى الحسي والبناء العقلي وأثره في الحكم اليومي، دون الانزلاق إلى الشك الفلسفي الذي ينكر حقائق الواقع المشترك أو يساوي بين الخبر المتثبت منه وبين الوهم الفردي.',
        bodyEn:
          'This entry examines sensory perception as the process by which human beings organize signals of light, sound, touch, smell, and taste into coherent objects and meanings supporting safe interaction with the world. Many people assume the senses function like a neutral camera capturing external reality verbatim, fueling stubborn arguments whenever two honest witnesses remember the same event differently. Yet perception is constructive, continually shaped by context, expectation, selective attention, prior experience, and fatigue. The central question asks how we can respect sensory testimony as a reliable foundation of knowledge while remaining humble about its real limits and interpretive biases. Clear boundaries anchor the analysis: acknowledging perceptual limits explains why human judgment requires checking and humility without sliding into skeptical relativism that denies shared external reality or treats verified fact as mere opinion.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: حجية الحواس وضرورة التثبت في النقل والحكم',
        headingEn: 'Scriptural Foundation: Trusting the Senses While Verifying Claims',
        epistemicTag: 'Q',
        bodyAr:
          'يقرّر القرآن الكريم قيمة الحواس وموثوقيتها في معرفة العالم والتفكر في آياته، ويدعو إلى التثبت حين يتجاوز الكلام ما أدركه المرء فعليًا أو يختلط الظن باليقين، إذ يقول تعالى في سورة الإسراء (الآية السادسة والثلاثين): ﴿وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ ۚ إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا﴾. كما يرسخ الفقه الإسلامي في باب الشهادات والحقوق قيمة التحقق من الرؤية المباشرة وتعدد الشهود والقرائن حتى لا يُبنى ظلم على لمحة عابرة أو إضاءة خافتة. وفي التراث العلمي الإسلامي المشرق، قدّم ابن الهيثم في كتاب «المناظر» نقلة منهجية باهرة حين جمع بين التجربة البصرية والتحليل الرياضي والنقد الإدراكي، فأثبت أن الإبصار يحدث بدخول الضوء إلى العين ثم تمييز العقل للهيئات والمسافات، وأن الخداعات البصرية تقع حين تفشل المقارنة أو يغيب التثبت في المسافة والإضاءة وسرعة الحركة. ويقتضي الإنصاف المنهجي التفريق بين النص القرآني الذي يحكم بأمانة التحقق الأخلاقي وبين التفاصيل البصرية الفيزيائية التي تتطور بالملاحظة والتجربة المختبرية؛ فكلا المجالين يحارب الجزم المتعجل بالظن من زاويته الخاصة.',
        bodyEn:
          'The Quran affirms the value of sensory observation in studying creation while prohibiting claims that outrun verified perception or blur conjecture with certainty. Surah al-Isra (17:36) instructs believers not to pursue matters of which they have no knowledge, reminding them that hearing, sight, and heart carry moral accountability. Classical Islamic jurisprudence similarly honored sensory limits in legal testimony, requiring clear conditions, multiple witnesses, and corroborating context before assigning serious liability. Within classical Islamic science, Ibn al-Haytham pioneered a rigorous synthesis of visual experiment, geometry, and perceptual critique in his Book of Optics, demonstrating that vision relies on light entering the eye followed by inferential discernment of distance, size, and form—and noting how poor lighting, distance, or hasty comparison generates optical illusion. Sound methodology keeps revealed guidance distinct from empirical optics: scripture commands ethical truthfulness in testimony, while experimental science explains the mechanics and predictable errors of sensory decoding. Both domains guard against mistaking a hasty impression for certainty.',
        citationIds: ['REF-Q-001', 'REF-T-013'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: المعالجة الصاعدة والهابطة وحدود الحواس',
        headingEn: 'Psychological and Scientific Analysis: Bottom-Up and Top-Down Decoding',
        epistemicTag: 'P',
        bodyAr:
          'تصف مراجع علم النفس المعرفي وعلم الأعصاب المعرفي، مثل أعمال إيسنك وكين وغاتزانيغا وزملائه، الإدراك بأنه لقاء مستمر وسريع بين مسارين متكاملين: «معالجة صاعدة» تنطلق من خواص المثير الفيزيائي كالخطوط والتباين والحواف والألوان والترددات الصوتية القادمة إلى المستقبلات الحسية، و«معالجة هابطة» تستخدم المعرفة المخزنة واللغة والتوقع والهدف الراهن لتفسير المعطيات الناقصة أو الغامضة. ففي بيئة صاخبة، يملأ الدماغ تلقائيًا مقاطع صوتية مبتورة اعتمادًا على السياق اللغوي، وهو ذكاء اقتصادي فعّال يسهّل التواصل لكنه يفسر أيضًا لماذا قد يسمع المرء كلمة نقد أو إهانة لم تُقَل حرفيًا حين يدخل الحوار متوقعًا الهجوم أو التهديد. وتثبت تجارب الإدراك الحسي أن العتبات الحسية تختلف بين الأفراد وتتأثر بالإضاءة والتعب والتوتر والانتباه الانتقائي والعمر؛ كما تُبيّن الخداعات البصرية الكلاسيكية أن خطأ التفسير يحدث حتى لدى أصحّ الأشخاص إدراكيًا ولا يدل على ضعف الذكاء أو الخلل النفسي. وتُحذر الأدبيات المنهجية من تحويل هذه النتائج إلى تشكيك شامل في شهادة الإنسان أو الواقع المادي، لأن التوافق بين عدة مراقبين وتكرار القياس وأدوات الرصد الموضوعية تقلص نسبة الخطأ بدرجة كبيرة وموثوقة.',
        bodyEn:
          'Contemporary cognitive psychology and neuroscience—as synthesized by Eysenck and Keane and by Gazzaniga and colleagues—describe perception as an ongoing, rapid encounter between two complementary streams: bottom-up processing (extracting physical edges, contrast, color, and acoustic frequencies directly from receptors) and top-down processing (applying stored knowledge, language, context, and current expectation to resolve ambiguity). In a crowded room, the brain seamlessly fills missing syllables from linguistic context; that efficiency usually aids comprehension, yet also explains how someone bracing for criticism can mishear a neutral remark as an insult. Psychophysical studies demonstrate that sensory thresholds vary across individuals and shift with lighting, fatigue, stress, age, and selective attention, while classic visual illusions confirm that even healthy, intelligent observers experience predictable decoding errors. Researchers caution against over-interpreting these findings as total skepticism toward human testimony or external reality: cross-checking across independent observers, repeated measurement, and calibrated instruments reliably narrow perceptual error in everyday and scientific life.',
        citationIds: ['REF-P-004', 'REF-P-005'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: التواضع الإدراكي والتحقق قبل الحكم',
        headingEn: 'Everyday Practical Application: Perceptual Humility and Verification',
        epistemicTag: 'I',
        bodyAr:
          'يتحول فهم الإدراك الحسي إلى سلوك ناضج حين نتعلم عبارة بسيطة في الخلافات اليومية: «هذا ما رأيته أو فهمته الآن، وقد يكون هناك جزء لم أنتبه إليه». ففي التربية أو العمل أو العلاقة الزوجية، كثيرًا ما تبدأ المشكلات الكبيرة من قراءة سريعة لنبرة صوت أو تعبير وجه في لحظة إجهاد أو انشغال، ثم البناء عليها كحقيقة قاطعة تبرر القطيعة أو الرد القاسي. وتساعد ثلاث خطوات عملية على تقليل الخطأ: مراجعة السياق البيئي والجسدي (هل كان الطرف الآخر متعبًا أو مستعجلًا أو تحت ضوضاء؟)، وإعادة صياغة ما سمعناه بهدوء للتأكد من تطابقه مع قصد المتحدث، وطرح سؤال واضح قبل رد الفعل الانفعالي. كما تفيد حماية الحواس عمليًا عبر تقليل السطوع الليلي للشاشات وتوفير إضاءة مناسبة عند القراءة والعمل. ومن الأخطاء الشائعة المبالغة في الثقة بالانطباع الأول أو الاستغناء عن فحص النظر أو السمع عند تكرر الصعوبة في القراءة أو الفهم. أما حدود التطبيق الذاتي فتبدأ حين تظهر تغيرات حسية مفاجئة أو غير مبررة مثل فقدان جزئي للبصر أو طنين حاد أو اضطراب في التوازن أو سماع أصوات بلا مصدر خارجي، مما يستدعي فحصًا طبيًا متخصصًا ومبكرًا. ويزداد وعي الفرد حين يتفحص البيئة المحيطة به قبل التسرّع في نسبة الضيق أو الارتباك إلى نيات الآخرين، فالإضاءة القاسية أو الضجيج المستمر أو الحرمان من النوم قد تشوّه الانطباع الحسي من أساسه دون أن يلحظ الإنسان ذلك.',
        bodyEn:
          'Understanding perception translates into steadier judgment through a modest phrase during ordinary disagreements: “This is what I noticed, though I may be missing part of the picture.” At home, in classrooms, or at work, major conflicts frequently ignite when someone reads a rushed tone or tired expression as deliberate hostility and treats that guess as fact justifying retaliation. Three grounded habits curb unnecessary friction: checking contextual noise (fatigue, hurry, dim lighting, background sound), paraphrasing briefly what you heard to verify alignment, and asking one calm clarifying question before reacting. Simple sensory hygiene—moderating harsh screen glare at night and ensuring proper reading light—further supports accuracy. Common errors include trusting first impressions blindly or delaying routine vision and hearing exams when reading or listening grows strained. Self-regulation stops where unexplained sensory changes begin: sudden vision loss, persistent tinnitus, balance disruption, or perceiving sounds without an external source require prompt evaluation by a qualified physician. Everyday discernment also strengthens when people inspect their immediate setting before blaming motives: harsh lighting, relentless background noise, or sleep deprivation quietly warp sensory impressions long before conscious judgment notices. Pausing to check basic physical context prevents unnecessary friction and sharpens accuracy during demanding conversations, driving, caregiving, and high-stakes decisions across households and workplaces alike.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'إذا رأيت الموقف بعيني فلا يمكن أن أكون قد أغفلت زاوية مهمة.',
      'وقوع الخداع البصري يدل على مرض نفسي أو ضعف عقلي.',
    ],
    misconceptionsEn: [
      'Seeing something with one’s own eyes eliminates any possibility of missing key context.',
      'Experiencing an optical illusion indicates mental illness or poor intelligence.',
    ],
    faqsAr: [
      {
        q: 'هل تتفق شهادة شخصين دائمًا على تفاصيل الحادثة نفسها؟',
        a: 'لا، لاختلاف زاوية الرؤية وموضع الانتباه والخلفية السابقة، ولذا يُعتمد على التحقق المتعدد والقرائن الموضوعية.',
      },
    ],
    faqsEn: [
      {
        q: 'Do two honest witnesses always recall identical sensory details?',
        a: 'No; vantage point, attentional focus, and prior expectations differ, which is why verification across sources and objective evidence matters.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-013', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  // 4. M01.B04.C01.S01.A03 — الانتباه
  'M01.B04.C01.S01.A03': {
    articleId: 'M01.B04.C01.S01.A03',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المسألة: الانتباه بوصفه بوابة الوعي والإرادة',
        headingEn: 'Framing the Issue: Attention as the Gatekeeper of Awareness',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل وظيفة الانتباه في حياة الإنسان بوصفه القدرة المحدودة على توجيه الطاقة الذهنية نحو موضوع محدد مع حجب عشرات المثيرات المنافسة في اللحظة نفسها. فالانتباه هو البوابة التي تحدد ما يدخل إلى الذاكرة الواعية وما يؤثر في قراراتنا وعلاقاتنا وما يتلاشى دون أثر. وفي بيئة معاصرة تتنازع فيها الإشعارات والمنصات الرقمية والمقاطعات المستمرة كل ثانية من يوم الفرد، لم يعد التشتت مجرد ضعف عابر في الإرادة، بل أصبح تحديًا معرفيًا وتربويًا وأخلاقيًا واسعًا يمسّ جودة التعليم والعمل والأسرة. والسؤال الرئيسي هنا: كيف نفهم طبيعة الانتباه وحدوده البيولوجية حتى ندير يومنا بوعي وحكمة دون جلد للذات أو استسلام للتشويش؟ ويرسم المدخل حدودًا واضحة: فهو يميز بين التشتت البيئي والرقمي القابل للتنظيم السلوكي وبين اضطرابات نقص الانتباه الطبية التي تحتاج إلى تقييم سريري متخصص ودعم متكامل.',
        bodyEn:
          'This entry explores attention as the finite capacity to aim mental resources toward a chosen target while filtering dozens of competing cues. Attention acts as the gatekeeper deciding what enters conscious memory, shapes judgment, nurtures relationships, or passes unnoticed. In an era where notifications, infinite feeds, and constant interruptions bid continuously for every waking minute, distraction is no longer just a private lapse of willpower; it represents a broad cognitive, educational, and ethical challenge affecting learning, work, and family life. The central question asks how understanding the biological limits of attention helps us steward our days deliberately—without harsh self-blame or passive surrender. Clear boundaries frame the discussion: everyday environmental and digital scatter differs substantially from clinical attention disorders that warrant specialist diagnosis and structured care.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: حضور القلب واستقامة السمع والفهم',
        headingEn: 'Scriptural Foundation: Presence of Heart and Attentive Listening',
        epistemicTag: 'Q',
        bodyAr:
          'يربط القرآن الكريم بين جودة الاستفادة من المعرفة والهداية وبين حضور الانتباه الصادق، إذ يقول تعالى في سورة ق (الآية السابعة والثلاثين): ﴿إِنَّ فِي ذَلِكَ لَذِكْرَىٰ لِمَن كَانَ لَهُ قَلْبٌ أَوْ أَلْقَى السَّمْعَ وَهُوَ شَهِيدٌ﴾، ويصف أهل الإيمان في سورة المؤمنون (الآية الثانية) بأنهم ﴿الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ﴾ ثم يربط ذلك في الآية التي تليها بالإعراض عن اللغو الذي يبدد العمر والطاقة. وقد بيّن الراغب الأصفهاني في تحليل ألفاظ الاستماع والإنصات والشهود أن الإصغاء الحقيقي فعل إرادي يجمع بين توجيه الحواس وحضور القصد، لا مجرد مرور الصوت عبر الأذن دون تدبر. وهذا التأصيل الأخلاقي يوضح قيمة حماية الذهن من اللغو والفضول المستنزف، ويربي المسلم على أن وقته وانتباهه أمانة يُسأل عن وجه صرفها؛ لكنه لا يطلب من الإنسان حضورًا آليًا معصومًا لا يطرأ عليه سهو أو تعب، إذ جاءت أحكام الشرع نفسه مراعية للسهو البشري الطبيعي ومفرّقة بين التقصير المتعمد وبين حدود الطاقة الإنسانية. وتبقى التفرقة المنهجية قائمة بين هذه القيمة التربوية وبين قياسات الانتباه المخبرية الحديثة.',
        bodyEn:
          'The Quran links genuine benefit from guidance and knowledge to deliberate mental presence. Surah Qaf (50:37) underscores that reflection reaches the one who possesses an awake heart or casts an attentive ear while fully present, and Surah al-Mu’minun (23:2–3) honors believers who cultivate humble focus in prayer alongside turning away from idle distraction that drains purpose. Classical lexical analysis by al-Raghib al-Isfahani notes that attentive listening combines sensory orientation with intentional presence rather than merely letting sound brush the ear unexamined. That moral framing encourages protecting the mind from trivial noise and exhausting curiosity, framing attention as a trust worthy of care—yet it never demands robotic perfection free of fatigue or lapse. Islamic jurisprudence itself explicitly accommodates ordinary human forgetfulness, distinguishing deliberate neglect from finite attentional stamina. Sound methodology keeps these ethical principles distinct from experimental laboratory metrics of attentional networks.',
        citationIds: ['REF-Q-001', 'REF-T-010'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: الانتباه الانتقائي وتكلفة تعدد المهام',
        headingEn: 'Psychological and Scientific Analysis: Selective Focus and Task-Switching Cost',
        epistemicTag: 'P',
        bodyAr:
          'وصف ويليام جيمس عام ألف وثمانمائة وتسعين الانتباه بأنه «استحواذ العقل بوضوح وحيوية على واحد من عدة موضوعات ممكنة»، وهو تعريف ما تزال جوهرية فكرته قائمة في الأبحاث المعاصرة. وتشرح مراجع إيسنك وكين وغاتزانيغا وزملاؤه أن الانتباه يتوزع بين ثلاث شبكات دماغية متكاملة: شبكة التنبيه التي تحافظ على الجاهزية، وشبكة التوجيه التي تختار المثير المهم من المكان أو الحواس، وشبكة التحكم التنفيذي الجبهية التي تحمي الهدف من المقاطعات والصراعات الداخلية. وتثبت التجارب المعرفية أن ما يُسمّى «تعدد المهام» في الأعمال الذهنية المعقدة هو في الغالب تبديل متسارع بين مهمة وأخرى، ويفرض هذا التبديل كلفة ملموسة في الزمن والدقة وارتفاع احتمال الأخطاء والشعور السريع بالإرهاق الذهني. كما تكشف ظاهرة «العمى الإدراكي» الناتج عن عدم الانتباه أن المرء قد ينظر مباشرة إلى تغيّر واضح أمام عينيه فلا يدركه إذا كان ذهنه مستغرقًا في مثير آخر. ومن حدود هذا العلم أن القدرة على التركيز تتذبذب طبيعيًا باختلاف النوم والتوتر والسن والمزاج والفروق الفردية؛ فليست كل صعوبة في الانتباه مؤشرًا مرضيًا ولا كل تفوق فيه دليلًا على نضج أخلاقي.',
        bodyEn:
          'In 1890, William James famously defined attention as taking possession by the mind, in clear and vivid form, of one out of several simultaneously possible objects—a core insight that remains central today. As reviewed by Eysenck and Keane and by Gazzaniga and colleagues, modern neuroscience distinguishes three cooperative networks: alerting networks sustaining readiness, orienting networks prioritizing sensory cues, and prefrontal executive control networks shielding current goals from distraction and conflict. Experimental studies consistently demonstrate that “multitasking” during demanding cognitive work usually amounts to rapid task-switching, carrying measurable penalties in speed, accuracy, error rates, and mental fatigue. Research on inattentional blindness further reveals that observers can stare straight at an obvious change and miss it entirely while preoccupied elsewhere. Empirical limits matter too: attentional capacity fluctuates naturally with sleep, stress, mood, age, and individual temperament, so brief distractibility does not automatically imply pathology, nor does laser focus guarantee ethical wisdom.',
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-011'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: هندسة البيئة لحماية التركيز',
        headingEn: 'Everyday Practical Application: Designing Environments That Protect Focus',
        epistemicTag: 'I',
        bodyAr:
          'المعالجة العملية لتشتت الانتباه لا تعتمد على قهر الإرادة وحده، بل على تقليل المشتتات من البيئة نفسها لأن التصميم الرقمي الحديث يُستهدف فيه الانتباه بعناية. فيمكن للموظف أو الطالب تخصيص فترات عمل مفردة قصيرة من خمس وعشرين إلى أربعين دقيقة مع إبعاد الهاتف خارج مرمى البصر وإغلاق الإشعارات غير العاجلة، ثم أخذ راحة حقيقية بعيدة عن الشاشات لاستعادة الطاقة التنفيذية بالمشي الخفيف أو شرب الماء أو إراحة العين. وفي الأسرة، تعزز لحظات الحديث اليومي الخالي من الهواتف جودة التواصل وتشعر الأبناء بأنهم مسموعون بصدق لا منافسون للشاشة. كما يساعد تدوين المهام المعلقة على ورقة جانبية في تفريغ الذهن من القلق بشأن نسيانها أثناء القراءة أو الصلاة. ومن الأخطاء الشائعة محاولة التدرّب على التركيز الطويل مع استنزاف النوم، أو الخلط بين الاندفاع نحو الفواصل الرقمية وبين الكسل الشخصي. أما متى نحتاج إلى المختص؟ فإذا استمرت صعوبة الانتباه وتنظيم الوقت منذ الطفولة أو سببت تعثرًا حادًا في الدراسة والعمل والعلاقات رغم تحسين النوم والبيئة، فإن التقييم النفسي أو الطبي المنظم ضرورة لاكتشاف وجود اضطراب قابل للعلاج والدعم. وعلى المستوى الأسري والمدرسي يحتاج المربون إلى تصميم بيئة خالية من الإلهاءات المتزاحمة قبل مطالبة الطالب أو الطفل بالتركيز الطويل؛ فالتدريب على فترات قصيرة متدرجة مع راحة منظمة يثمر انتباهًا أعمق وأهدأ من التوبيخ المستمر أو فرض ساعات جلوس متواصلة بلا انقطاع.',
        bodyEn:
          'Sustainable focus relies more on environment design than heroic willpower alone, especially when modern digital interfaces deliberately compete for attention. Students and professionals benefit from single-task blocks of twenty-five to forty minutes with phones moved out of sight and non-essential alerts silenced, followed by genuine screen-free breaks—light walking, water, or visual rest—so executive networks recover. Inside families, short daily phone-free conversations deepen emotional security and teach children that they are genuinely heard rather than competing against a screen. Jotting stray reminders on a notepad also frees working memory from anxious loops during reading or prayer. Common mistakes include demanding intense concentration on chronic sleep debt or labeling every habitual digital check as personal laziness. The clinical boundary is straightforward: when pervasive distractibility, disorganization, and impulse difficulty have persisted over years and significantly impair schooling, work, or relationships despite healthy routines, a formal psychological or medical assessment can clarify whether a treatable condition is present. Within homes and classrooms, educators achieve far better focus by clearing competing distractions before demanding sustained attention. Structuring short, graded study intervals paired with brief deliberate breaks nurtures steadier concentration than harsh scolding or marathon stretches without pause, while teaching learners to notice wandering thoughts calmly and return without self-condemnation or frantic multitasking.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الدماغ البشري يستطيع إنجاز عملين فكريين معقدين بالكفاءة نفسها في آنٍ واحد.',
      'الانجذاب إلى إشعارات الهاتف سببه ضعف الإيمان وحده لا تصميم المنصات وطبيعة الانتباه.',
    ],
    misconceptionsEn: [
      'The human brain can execute two demanding intellectual tasks simultaneously with zero quality loss.',
      'Compulsive checking of notifications reflects moral weakness alone rather than cue design and attentional limits.',
    ],
    faqsAr: [
      {
        q: 'هل السهو العابر أثناء الصلاة أو القراءة يعني فساد النية؟',
        a: 'لا، السهو البشري أمر معتاد؛ والمطلوب هو الرد الهادئ للانتباه عند التنبه دون وسوسة أو توبيخ قاسٍ.',
      },
    ],
    faqsEn: [
      {
        q: 'Does brief mind-wandering during prayer or reading mean insincerity?',
        a: 'No. Occasional drift is a normal feature of human attention; calm redirection when noticed matters more than harsh self-criticism.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-010', 'REF-P-004', 'REF-P-005', 'REF-P-011', 'REF-I-001'],
  },

  // 5. M01.B04.C01.S01.A04 — الذاكرة
  'M01.B04.C01.S01.A04': {
    articleId: 'M01.B04.C01.S01.A04',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: الذاكرة بوصفها أساس الهوية والتعلم لا مخزنًا جامدًا',
        headingEn: 'Framing the Topic: Memory as Living Identity Rather Than a Static Vault',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل منظومة الذاكرة الإنسانية التي تمكن الفرد من حفظ المعارف والمهارات والخبرات الشخصية وربط حاضره بماضيه ومستقبله وتشكيل إحساسه باستمرار هويته. ويميل التصور الشائع إلى تشبيه الذاكرة بقرص صلب أو أرشيف جامد يسجل الأحداث بدقة كاملة ثم يعيد عرضها حرفيًا وقت الطلب، مما يدفع البعض إلى المبالغة في الجزم بتفاصيل قديمة أو لوم أنفسهم عند النسيان. غير أن الأبحاث الحديثة ترسم صورة أكثر واقعية وإنسانية: الذاكرة شبكة حية تعيد بناء المشهد عند استرجاعه وتتأثر بالنوم والانتباه والعاطفة والسياق الاجتماعي. والسؤال الرئيسي هنا هو: كيف نستثمر الذاكرة في التعلم والنضج الأخلاقي وحفظ الحقوق مع الاعتراف بحدودها الطبيعية في الحفظ والنسيان؟ ويرسم المدخل حدوده بوضوح بعيدًا عن المبالغة في الثقة بالتذكّر الفردي أو القلق المرضي من النسيان اليومي الطبيعي العابر.',
        bodyEn:
          'This article examines human memory systems that allow people to retain skills, knowledge, and autobiographical episodes connecting past experience to present action and sustaining a coherent sense of identity. Popular metaphors liken memory to a hard drive or film reel storing events verbatim and replaying them intact—leading some to argue fiercely over old phrasing and others to berate themselves over ordinary lapses. Modern science offers a more dynamic and humane picture: memory reconstructs scenes during retrieval and shifts subtly with sleep, attention, emotion, and social context. The central question asks how we can steward memory for learning, moral growth, and fair record-keeping while accepting normal human limits of forgetting and distortion. Clear scope separates everyday memory quirks from progressive clinical decline or traumatic intrusion.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: الذِّكر والتدبّر ومراعاة النسيان البشري',
        headingEn: 'Scriptural Foundation: Remembrance, Reflection, and Mercy Toward Forgetting',
        epistemicTag: 'Q',
        bodyAr:
          'يتجاوز مفهوم «الذِّكر» في القرآن الكريم مجرد استدعاء معلومة محفوظة في الدماغ إلى استحضار المعنى والقيمة في سلوك الإنسان وحياته اليومية. وفي مقابل الدعوة إلى التعلم والتبصر والاعتبار بسنن التاريخ، يتعامل الوحي برحمة وواقعية بالغة مع ضعف التذكر البشري؛ إذ يعلمنا الله تعالى في ختام سورة البقرة (الآية المئتين وست وثمانين) الدعاء عند الزلل غير المقصود: ﴿رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا﴾. وفي السورة ذاتها (الآية المئتين واثنتين وثمانين) شرّع التوثيق الكتابي الدقيق في المعاملات المالية الآجلة صيانةً للحقوق والود من ضعف الذاكرة أو اختلاف التقدير مع مرور الوقت. وهذا الجمع البديع بين تشجيع الحفظ والاعتبار وبين إقرار ضعف التذكر البشري يعلّم المسلم ألا يتعامل مع النسيان الطبيعي بوصفه تهمة أخلاقية أو نقص إيمان، وألا يعتمد على ذاكرة واحدة في القضايا القانونية أو المالية التي تتطلب شاهدًا أو كتابة موثّقة. مع الفصل المنهجي الواضح بين هذا الهدي القيمي والتشريعي وبين تصنيف أنظمة الذاكرة العصبية في علم النفس المعاصر.',
        bodyEn:
          'In the Quran, remembrance extends well beyond rote recall into keeping moral truth alive inside daily conduct and learning thoughtfully from history. Alongside honoring memory and reflection, revelation treats human forgetfulness with striking mercy and realism. Surah al-Baqarah (2:286) teaches believers to ask God not to hold them accountable when they forget or err unintentionally, while verse 2:282 instructs putting delayed debt agreements in writing to protect justice and goodwill against fading memory and disputed recall over time. That pairing of encouragement toward reflection with realistic recognition of forgetfulness conveys practical wisdom: ordinary forgetting is not a moral defect or sign of weak faith, and weighty financial or legal commitments should never rely on fragile solo memory when written documentation is possible. Methodological discipline keeps these ethical and legal norms clearly distinct from neuroscientific taxonomies of memory storage and retrieval.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: تعدد الأنظمة وطبيعة الاسترجاع البنائي',
        headingEn: 'Psychological and Scientific Analysis: Multiple Systems and Reconstructive Recall',
        epistemicTag: 'P',
        bodyAr:
          'توضح المراجع المحكّمة لإيسنك وكين وغاتزانيغا وزملائه أن الذاكرة ليست صندوقًا واحدًا أو عضلة مفردة، بل أنظمة متعاونة لكل منها دوره وحدوده: الذاكرة الحسية الخاطفة التي تحفظ الأثر الحسي لثوانٍ أو أقل، والذاكرة العاملة محدودة السعة التي نعالج بها المعلومات آنيًا أثناء القراءة والحساب والمحادثة، والذاكرة طويلة المدى بأقسامها المتعددة كالعرضية لحفظ أحداث حياتنا الشخصية، والدلالية لحفظ الحقائق والمفاهيم واللغات، والإجرائية لحفظ المهارات الحركية كالقيادة والكتابة. وتعتمد متانة التذكر على ثلاث مراحل مترابطة هي الترميز الواعي والترسيخ العصبي والاسترجاع الملائم، كما يؤدي النوم العميق المنتظم دورًا حاسمًا في نقل الخبرات الجديدة وتثبيتها. وتكشف التجارب المعرفية عن حدود مهمة يجب التواضع أمامها: الذاكرة العرضية قابلة للتعديل والتلوين بالانفعال اللاحق أو بسرد الآخرين أو بالأسئلة الموحية، وهو ما يعني أن ثقة المتحدث العالية بتفاصيل حادثة قديمة لا تكفي وحدها لإثبات دقتها الحرفية. وتثبت أبحاث التعلم أيضًا أن الاستدعاء النشط والتكرار المتباعد وربط الفكرة بالمعنى تتفوق بفارق واضح على القراءة السطحية المتتابعة في ليلة الامتحان.',
        bodyEn:
          'As detailed by Eysenck and Keane and by Gazzaniga and colleagues, memory comprises multiple interacting systems rather than a single container or muscle: fleeting sensory buffers lasting milliseconds to seconds, capacity-limited working memory for live manipulation during reading or conversation, and long-term stores spanning episodic events, semantic facts and language, and procedural motor skills like driving or typing. Durable recall hinges on three linked stages—attentive encoding, consolidation, and cue-dependent retrieval—with regular restorative sleep playing a critical role in stabilizing newly learned traces. Crucially, experimental research exposes memory’s reconstructive nature: episodic recollections can bend subtly under subsequent stress, narrative retelling, or leading questions, meaning high personal confidence does not guarantee verbatim accuracy. Learning science likewise confirms that active retrieval practice, spaced review, and meaningful elaboration far outperform passive last-minute rereading.',
        citationIds: ['REF-P-004', 'REF-P-005'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: صيانة الذاكرة بالتوثيق والنوم والتكرار المتباعد',
        headingEn: 'Everyday Practical Application: Supporting Memory With Habits and Notes',
        epistemicTag: 'I',
        bodyAr:
          'يمكن لأي قارئ أو طالب أو مسؤول أسرة حماية ذاكرته وتخفيف عبئها بأربع عادات عملية بسيطة: تفريغ المواعيد والمهام والالتزامات المالية في مفكرة مكتوبة بدل إجهاد الذاكرة العاملة، واعتماد المراجعة المتباعدة مع الاستدعاء النشط في الدراسة وحفظ النصوص والمهارات، وتأمين ساعات نوم منتظمة ونشاط بدني معتدل لأن السهر المزمن والتوتر المستمر يضعفان الترميز والترسيخ مباشرة، وأخيرًا تقليل المقاطعات أثناء سماع المعلومات المهمة. وفي الخلافات الأسرية أو العملية حول «من قال ماذا»، يفيد التواضع المعرفي والرجوع إلى الرسائل أو المحاضر بدل الجدل حول الجزم بالتفاصيل اللفظية القديمة أو اتهام الآخر بالكذب. ومن الأخطاء الشائعة افتراض أن كل نسيان علامة خرف مبكر أو إهمال فحص الغدة الدرقية والفيتامينات وفقر الدم والضغط النفسي عند تراجع التركيز. وتستدعي الحالة مختصًا طبيًا أو عصبيًا إذا حدث نسيان متسارع للمعلومات القريبة، أو ضياع متكرر في أماكن مألوفة، أو صعوبة في تدبير المهام اليومية المعتادة، أو تداخل مؤلم وملحّ لذكريات صادمة يعطل الحياة اليومية. كما يجدر بالمربي والمستمع الحصيف أن يتعامل مع الروايات الشخصية القديمة بتواضع علمي؛ إذ لا تعني ثقة المتحدث العالية بصحة تفاصيل مشهد مضى أنها لم تخضع للتعديل أو الاختزال بمرور السنين. ولذلك يفيد التوثيق المكتوب للاتفاقات والمواعيد والأحداث المهمة، والاهتمام بجودة النوم وممارسة التنظيم الذهني، مع إدراك أن تراجع الذاكرة المفاجئ أو المتصاعد يوجب التقييم الطبي المتخصص لاستبعاد الأسباب العضوية أو الضغوط النفسية الشديدة.',
        bodyEn:
          'Anyone can relieve memory overload with four reliable habits: offloading appointments, tasks, and financial terms into written notes rather than taxing working memory, applying spaced retrieval practice during study and memorization, protecting consistent sleep and moderate physical activity since chronic deprivation directly disrupts encoding and consolidation, and minimizing interruptions when absorbing important details. During workplace or family disagreements over “who said what,” epistemic humility and checking written records beat escalating arguments over remembered phrasing or accusing others of dishonesty. Common missteps include panicking over normal absentmindedness as early dementia, or ignoring reversible contributors like thyroid imbalance, vitamin deficiency, anemia, or chronic stress. Specialist evaluation becomes essential whenever short-term memory declines rapidly, familiar routes suddenly become confusing, routine daily tasks unravel, or intrusive traumatic memories persistently disrupt safety and functioning. Wise communicators likewise hold distant personal recollections with quiet humility, recognizing that vivid emotional certainty never guarantees exact factual accuracy after years of rehearsal and revision. Writing down key agreements, schedules, and medical instructions protects memory from ordinary drift, while consistent sleep, physical movement, and calm retrieval habits sustain everyday clarity. Whenever noticeable or accelerating memory lapses begin disrupting daily tasks, work, or personal safety, seeking timely medical evaluation ensures treatable physical or psychological causes are properly assessed rather than dismissed as aging.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'قوة اليقين بتذكر حدث قديم تعني بالضرورة مطابقته الحرفية للواقع.',
      'الحفظ السريع في ليلة واحدة يبني ذاكرة طويلة المدى تعادل التكرار المتباعد.',
    ],
    misconceptionsEn: [
      'Feeling strongly certain about an old memory guarantees its literal factual accuracy.',
      'Late-night cramming builds durable long-term recall comparable to spaced retrieval.',
    ],
    faqsAr: [
      {
        q: 'هل النسيان اليومي البسيط مثل نسيان مكان المفتاح أمر مقلق؟',
        a: 'غالبًا يرتبط بتشتت الانتباه أثناء وضع الشيء أو الإرهاق، ولا يدل على مرض إلا إذا ترافق مع تدهور متسارع يؤثر في الاستقلالية.',
      },
    ],
    faqsEn: [
      {
        q: 'Is misplacing keys occasionally a sign of memory disease?',
        a: 'Usually it reflects divided attention or fatigue during encoding rather than disease; clinical concern centers on progressive decline impairing daily independence.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  // 6. M01.B04.C01.S01.A05 — التفكير
  'M01.B04.C01.S01.A05': {
    articleId: 'M01.B04.C01.S01.A05',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المسألة: الفرق بين توارد الأفكار والتفكير المنضبط',
        headingEn: 'Framing the Issue: Random Thoughts Versus Disciplined Thinking',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل التفكير بوصفه العملية العقلية المنظمة التي يعالج بها الإنسان المعلومات للتحليل والفهم وحل المشكلات وبناء الأحكام المتوازنة. وكثيرًا ما يخلط الناس بين التدفق التلقائي للخواطر والقلق وبين التفكير الحقيقي المنتج، فيقضون ساعات مرهقة في اجترار المخاوف والندم ثم يظنون أنهم كانوا يخططون أو يحللون. كما يُختزل التفكير أحيانًا في الجدل اللفظي الحاد أو تسقط الأخطاء على الآخرين دون منهج للتثبت من المقدمات والنتائج. وتزداد خطورة غياب المنهج في عصر سرعة الأخبار وتكرار الشائعات التي تلهب العواطف قبل التحقق. ويعالج المقال سؤالًا محددًا: كيف يبني المرء تفكيرًا واضحًا يجمع بين الاستدلال العلمي النزيه وبين المبادئ الأخلاقية التي تحرس الحكم من الهوى والتسرع؟ ولا يدخل المقال في استعراض المدارس المنطقية الصورية المطوّلة بل يركز على البنية النفسية والعملية للحكم السليم.',
        bodyEn:
          'This entry clarifies thinking as the structured mental process of analyzing evidence, solving problems, and forming reasoned judgments. People routinely confuse endless streams of automatic worry with productive thinking, spending exhausting hours ruminating over fears and regrets and mistaking repetition for strategy. Conversely, thinking is sometimes reduced to sharp verbal sparring or spotting flaws in others without examining premises or verifying facts. Those blind spots multiply in an era of rapid news cycles and viral rumors designed to provoke emotion before checking evidence. The core question asks how an individual builds disciplined reasoning that pairs honest empirical inquiry with ethical safeguards against bias and haste. Rather than surveying formal symbolic logic exhaustively, the scope highlights the psychological mechanics and everyday habits of sound judgment.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: فريضة النظر والتبيّن وذم اتباع الظن',
        headingEn: 'Scriptural Foundation: Reflection, Verification, and Rejecting Conjecture',
        epistemicTag: 'Q',
        bodyAr:
          'يحثّ القرآن الكريم في عشرات المواضع على إعمال الفكر والنظر والتعقل والتبين، ويذمّ الجمود على التقليد الأعمى أو إرسال الأحكام اعتمادًا على الهوى والظن غير المسنود بدليل. يقول الله تعالى في سورة الحجرات (الآية السادسة): ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ﴾، ويقول في سورة النجم (الآية الثامنة والعشرين): ﴿إِنَّ الظَّنَّ لَا يُغْنِي مِنَ الْحَقِّ شَيْئًا﴾. كما يقرّر في سورة المائدة (الآية الثامنة) قاعدة العدل الفكري والوجداني بألّا يدفع شنآن قومٍ الإنسانَ إلى ترك العدل في الحكم عليهم. وقد رسّخت الحضارة الإسلامية في مناظراتها ومؤلفاتها أدب «الإنصاف في البحث العلمي» الذي يوجب عرض الحجة المخالفة بأمانة قبل نقدها وعدم الخلط بين مكانة القائل أو شهرته وبين صحة الدليل. ومع ذلك يبقى الفصل المنهجي لازمًا: فآيات الدعوة إلى التفكر تؤسس واجب الأمانة والاستدلال بوصفهما قيمة عليا، ولا تغني عن تعلم أدوات الإحصاء والقياس والمنهج التجريبي عند الحكم على الظواهر النفسية أو الطبية.',
        bodyEn:
          'The Quran repeatedly summons readers to examine evidence, reflect, and verify before judging, while critiquing unthinking imitation and unsupported conjecture. Surah al-Hujurat (49:6) commands believers to verify troubling news carefully lest they harm innocent people in ignorance, and Surah al-Najm (53:28) observes that mere conjecture never substitutes for truth. Surah al-Ma’idah (5:8) adds an extraordinary safeguard against partisan bias: never let dislike of a group push you away from justice in evaluating them. Classical Islamic scholarly ethics further insisted on representing an opposing argument accurately before refuting it, separating the speaker’s status or popularity from the validity of the proof. Sound methodology maintains a firm boundary here: scripture establishes intellectual honesty and careful verification as moral duties, yet never replaces statistical literacy, research design, or clinical testing when assessing empirical claims in psychology or medicine.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التحيزات المعرفية وأهمية التفكير المنهجي',
        headingEn: 'Psychological and Scientific Analysis: Heuristics, Biases, and Structured Inquiry',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد مراجع علم النفس المعرفي لإيسنك وكين، ومناهج البحث السلوكي لغرافتر وبوتزانو، والورقة التأسيسية لتفرسكي وكانمان عام ألف وتسعمائة وأربعة وسبعين في دورية ساينس، أن العقل البشري يعتمد في ظروف عدم اليقين وضيق الوقت على اختصارات ذهنية سريعة تُعرف بالاستدلالات التقريبية. ورغم أن هذه الاختصارات تسرّع التصرف اليومي في المواقف البسيطة، فإنها تنتج أخطاء متكررة ومنهجية مثل التسرع في تعميم مثال حي قريب أو حديث مثير، أو الارتكاز على أول رقم أو انطباع يُسمع، أو البحث عن الأدلة المؤيدة للرأي المسبق وتجاهل الأدلة التي تنفيه. وتبيّن أدبيات العلاج المعرفي السلوكي التي لخّصها مرجع بيك الأساسي ودراسات التحليل التلوي الحديثة أن الأفكار التلقائية المشوّهة — كالتعميم المفرط وقراءة النوايا والتفكير القطبي والتهويل الكارثي — ترفع حدة القلق والاكتئاب وتُصلح غالبًا بفحص الأدلة الموضوعية وتوليد تفسيرات بديلة متزنة. وتُظهر حدود هذا البحث أن مجرد الوعي النظري بالتحيز لا يمنع الوقوع فيه تلقائيًا؛ بل يحتاج الفرد والمؤسسات إلى إجراءات مكتوبة أو مراجعة نقدية مع آخرين محايدين لتقليل الأثر.',
        bodyEn:
          'Syntheses in cognitive psychology (Eysenck and Keane), behavioral research methodology (Gravetter and Forzano), and Tversky and Kahneman’s landmark 1974 Science paper establish that human judgment under uncertainty and time pressure relies on rapid mental shortcuts known as heuristics. Although useful in routine situations, those shortcuts produce predictable systematic errors: overweighting vivid recent anecdotes, anchoring on initial numbers or impressions, and selectively gathering confirming evidence while neglecting counter-examples. Similarly, cognitive therapy literature surveyed by Beck and contemporary outcome reviews indicates that automatic cognitive distortions—such as overgeneralizing, mind-reading, all-or-nothing framing, and catastrophizing—amplify distress and often loosen when tested against concrete facts and balanced alternatives. Empirical limits remain clear: merely knowing about biases does not immunize anyone against them; external checklists and candid feedback from independent peers consistently outperform solo introspection.',
        citationIds: ['REF-P-003', 'REF-P-004', 'REF-P-006', 'REF-P-075'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: تدقيق الفكرة قبل تبنّيها أو نشرها',
        headingEn: 'Everyday Practical Application: Auditing Ideas Before Believing or Sharing',
        epistemicTag: 'I',
        bodyAr:
          'تتحول مهارات التفكير السليم إلى عادة يومية ميسورة عبر أربع خطوات عند مواجهة خبر مقلق أو فكرة قاسية عن النفس أو الآخرين: كتابة الفكرة في جملة محددة بدل بقائها ضبابية، ثم التفريق الواضح بين الواقعة المرصودة وبين التفسير الشخصي أو الظن، ثم طرح سؤال البديل: «ما الدليل الذي يؤيد هذه النتيجة وما الدليل الذي يعارضها، وما التفسير الأقل تطرفًا؟»، وأخيرًا تحديد خطوة واقعية صغيرة أو إغلاق الموضوع. وفي الفضاء الرقمي، يمنع التوقف لدقيقة والتحقق من المصدر الأصلي قبل إعادة نشر أي ادعاء طبي أو شرعي انتشار الأوهام والأحكام الجائرة على الناس. ومن الأخطاء الشائعة الخلط بين التفكير النقدي وبين السخرية من الجميع أو التردد المزمن الذي يمنع اتخاذ أي قرار عملي، أو استخدام الذكاء للدفاع عن الرأي الأول بدل البحث عن الحقيقة. وإذا تحول التفكير إلى اجترار قهري متكرر لا يتوقف أو أفكار اقتحامية مؤلمة تشل النوم والعمل، فالمسار العملي الآمن هو مراجعة مختص نفسي مدرّب لا زيادة الجدال الذاتي. وفي النقاشات الحساسة داخل الأسرة أو العمل يقي التمييز بين «الفكرة» و«الشخص» جودة التفكير من الانجراف الدفاعي؛ إذ يستطيع المرء اختبار الحجة بأدلتها وافتراضاتها وتجريب وجهات نظر مخالفة دون أن يشعر أن تعديل رأيه هزيمة شخصية. ويزداد هذا النضج رسوخًا حين يتدرّب الفرد على تأجيل الأحكام القطعية في المسائل المركبة، ومراجعة قراراته الكبرى بعد هدوء الانفعال، والتفريق بين الفرضية الممكنة والنتيجة المثبتة ببيّنة واضحة.',
        bodyEn:
          'Disciplined thinking turns into daily habit through four accessible steps whenever an alarming claim or harsh self-judgment arises: write the thought down in one clear sentence rather than letting it float vaguely, separate observable facts from interpretive guesses, ask for evidence on both sides alongside the least extreme plausible explanation, and choose one realistic next step or let the matter rest. Online, pausing sixty seconds to check original sources before sharing health, psychological, or religious claims curbs misinformation and unfair condemnation. Common pitfalls include confusing critical thinking with chronic cynicism, over-analyzing routine choices into paralysis, or recruiting intelligence solely to defend a first opinion. When thinking locks into relentless rumination, compulsive checking, or intrusive distressing loops that derail sleep and daily functioning, consulting a trained mental health clinician is far more effective than arguing endlessly with the thoughts alone. During tense family or workplace debates, separating an idea from the person proposing it keeps thinking honest and flexible. People reason far more clearly when they inspect evidence, surface unspoken assumptions, and invite strong counterarguments without treating a revised view as personal defeat. Deliberately suspending absolute verdicts on complex questions, revisiting major choices once strong emotions settle, and distinguishing tentative hypotheses from verified conclusions build durable judgment immune to impulsive certainty, rumor cascades, and polarized group pressure.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'كثر التفكير وتكرار القلق في الذهن علامة على عمق التحليل وحسن التخطيط.',
      'الأشخاص الأذكياء محصّنون تلقائيًا ضد التحيزات المعرفية.',
    ],
    misconceptionsEn: [
      'Replaying worries repeatedly reflects thorough analysis and smart planning.',
      'Intelligent individuals are automatically immune to cognitive biases.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق العملي بين التفكير والاجترار؟',
        a: 'التفكير ينتهي بفهم أو خطوة قابلة للتجربة، بينما يدور الاجترار في حلقة مغلقة من اللوم والقلق دون حل.',
      },
    ],
    faqsEn: [
      {
        q: 'How can someone tell productive thinking apart from rumination?',
        a: 'Productive thinking yields clarity or a testable next step, whereas rumination loops repeatedly over blame and fear without movement.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-003', 'REF-P-004', 'REF-P-006', 'REF-P-075', 'REF-I-001'],
  },

  // 7. M01.B04.C01.S01.A06 — التخيل
  'M01.B04.C01.S01.A06': {
    articleId: 'M01.B04.C01.S01.A06',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: التخيل أداة للإبداع والتخطيط أم مصدر للقلق؟',
        headingEn: 'Framing the Topic: Imagination as Creative Rehearsal or Source of Dread',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل ملكة التخيل التي تتيح للإنسان استحضار صور وأصوات وسيناريوهات لا تقع أمام حواسه في اللحظة الراهنة. وبفضل هذه الملكة الثمينة يتعاطف المرء مع معاناة غيره، ويختبر بدائل القرارات في ذهنه قبل تنفيذها، ويبتكر حلولًا جديدة في العلم والعمل والفن والتربية. لكنها في الوقت نفسه قد تتحول، إذا تُركت بلا ضابط، إلى مصنع للتهويل واستباق الكوارث أو إلى هروب مستمر من واقع الحياة ومسؤولياتها ومشاعرها المؤلمة. والسؤال الجوهري هو: كيف نحوّل الخيال من عبء نفسي مشتت أو خدر مؤقت إلى قوة بنّاءة منضبطة بالواقع والقيم والعمل؟ ويحدد المقال نطاقه في التخيل العادي والإبداعي والمخطِّط، مع التمييز الصريح بينه وبين الهلوسات أو الأوهام السريرية التي لا يملك المصاب بها اختيار استحضارها أو إيقافها وتستوجب عناية طبية متخصصة. ويحفظ هذا التمييز الواضح بين التبصّر الباني والوسوسة العابثة للمتعلّم والمربي استخدام التخيل بوصفه خادمًا للتخطيط والتعاطف.',
        bodyEn:
          'This entry examines imagination—the capacity to generate images, sounds, scenarios, and possibilities absent from immediate sensory input. Imagination lets people empathize with unseen suffering, rehearse choices before acting, and innovate in science, craft, teaching, and care. Left unguided, however, the same faculty manufactures worst-case catastrophes or fuels prolonged retreat from everyday responsibility and uncomfortable feelings. The central question asks how imagination can serve as a grounded, value-aligned strength rather than an exhausting source of dread or numbing avoidance. Clear boundaries separate ordinary, creative, and planning imagery from clinical hallucinations or delusions, which occur involuntarily outside conscious control and belong within medical evaluation. Keeping that clear line between constructive foresight and idle rumination helps readers deploy mental imagery as a practical servant of learning, empathy, and planning rather than an anxious drain.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: التبصّر بالعواقب والتمييز بين الحق والوهم',
        headingEn: 'Scriptural Foundation: Foresight Versus Groundless Fancy',
        epistemicTag: 'Q',
        bodyAr:
          'يستثمر الخطاب القرآني قدرة الإنسان على التمثيل والتأمل العقلي عبر الأمثال والقصص ومشاهد العاقبة لتقوية البصيرة الأخلاقية واستحضار أثر الاختيارات في الدنيا والآخرة. يقول تعالى في سورة الحشر (الآية الثامنة عشرة): ﴿وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ﴾، داعيًا إلى استباق عقلي واعٍ يثمر استعدادًا ومسؤولية لا قلقًا مشلولًا. وفي المقابل، يحذّر القرآن من الانسياق وراء الأوهام الخادعة والأماني المنقطعة عن العمل، كما في قوله تعالى في سورة النور (الآية التاسعة والثلاثين) وهو يصور السراب الذي يحسبه الظمآن ماءً حتى إذا جاءه لم يجده شيئًا. ويؤكد ذلك الفصل المنهجي بين التفكر المستقبلي المسنود بالفعل والصدق والأخذ بالأسباب، وبين أحلام اليقظة الفارغة التي تستهلك العمر في صور متخيلة لا تفضي إلى أثر نافع. كما لا تُفسر آيات الأمثال والقصص بأنها تبرر الانسحاب من الحياة الواقعية باسم الزهد، ولا تُحمَّل دلالات تجريبية حول آلية تكون الصور داخل المخ، بل تدعو إلى توظيف التصور الذهني في الإتقان والاستعداد وتحمل الأمانة.',
        bodyEn:
          'Quranic discourse engages human mental imagery through parables, narrative reflection, and vivid reminders of consequence so listeners cultivate moral foresight regarding how choices unfold over time. Surah al-Hashr (59:18) invites every soul to examine what it has prepared for tomorrow—encouraging responsible anticipation rather than paralyzed dread. Conversely, Surah al-Nur (24:39) warns against hollow illusions likened to a mirage mistaken for water from afar that vanishes upon approach. This contrast honors purposeful foresight paired with concrete effort while critiquing idle fantasy severed from reality. Sound interpretation does not use spiritual imagery to justify escaping real obligations under the label of detachment, nor does it force verses to explain visual brain circuits; rather, scripture directs inner visualization toward preparation, truthfulness, and responsible stewardship.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: المحاكاة الذهنية ودورها في الأداء والقلق',
        headingEn: 'Psychological and Scientific Analysis: Mental Simulation in Skill and Anxiety',
        epistemicTag: 'P',
        bodyAr:
          'تبيّن أبحاث علم النفس المعرفي والأعصاب الإدراكي التي يلخّصها إيسنك وكين وغاتزانيغا وزملاؤه أن التصور الذهني يشترك جزئيًا مع مناطق دماغية تُنشّط أثناء الإدراك الفعلي والتخطيط الحركي. ولهذا تُظهر دراسات التدريب الذهني لدى الرياضيين والعازفين والجراحين فائدة ملموسة في تحسين سلاسة الأداء وبناء الثقة عند دمج المحاكاة بالتدريب الواقعي المتدرج، مع التأكيد الواضح على أنها مكمّلة للممارسة ولا تغني عن الخبرة الميدانية. وعلى الجانب الآخر، يرتبط التخيل السلبي المتكرر وغير المنضبط بتضخيم استجابة التهديد الفسيولوجية والأعراض الجسدية للقلق، لأن الدماغ يولّد تيقظًا متقاربًا عند توقع خطر حاد متكرر حتى قبل وقوعه أو مع انخفاض احتماله الواقعي. كما يوضح البحث المعرفي أن التخيل يدخل في حل المشكلات الإبداعي عبر تجربة تركيبات جديدة بأمان قبل تكلفتها في الواقع. وتوضح الملاحظات العلمية أيضًا أن بعض الأفراد يتمتعون بصور ذهنية عالية الوضوح بينما يعيش آخرون بقدرة تخيل بصري ضعيفة أو معدومة دون أن ينقص ذلك ذكاءهم أو قدرتهم الإبداعية. ومن هنا تظل الحدود العلمية واضحة: الصور الذهنية فرضيات داخلية لا أدلة قطعية على المستقبل.',
        bodyEn:
          'Reviews in cognitive psychology and neuroscience by Eysenck and Keane and by Gazzaniga and colleagues show that mental imagery partially recruits neural networks involved in real perception and motor planning. That overlap helps explain why structured mental rehearsal enhances fluency and confidence among athletes, musicians, and surgeons when paired with physical practice—though imagery never replaces hands-on training. On the flip side, repetitive catastrophic imagery activates physiological threat arousal even in the absence of real danger, fueling anticipatory anxiety and somatic tension. Cognitive research also links constructive simulation to creative problem-solving, letting people test novel combinations safely before paying real-world costs. Importantly, studies document wide natural variation: some people form vivid mental pictures while others experience faint or absent visual imagery with no deficit in intelligence or creativity. The empirical takeaway is balanced: mental images serve as internal simulations to evaluate, never as prophecies or factual proof of future events.',
        citationIds: ['REF-P-004', 'REF-P-005'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: ضبط التهويل وتوظيف التصور الهادئ',
        headingEn: 'Everyday Practical Application: Taming Catastrophizing and Using Realistic Rehearsal',
        epistemicTag: 'I',
        bodyAr:
          'لتوظيف التخيل بنضج في الحياة اليومية، يُنصح بتدريبين بسيطين وفاعلين: أولهما في المواقف المهمة (كمقابلة عمل أو عرض تقديمي أو حوار عائلي صعب)، حيث يتخيل الشخص خطوات عملية واقعية وما سيفعله إن واجه سؤالًا محرجًا أو خطأ عابرًا بدل تخيل الكمال المطلق أو الفشل التام. وثانيهما عند هجوم سيناريوهات الخوف المتكررة، حيث يختبر القارئ الفكرة بسؤال واقعي: «ما احتمال حدوث أسوأ صورة فعلًا، وما السيناريو الأكثر اعتدالًا، وما الخطوة الصغيرة المتاحة الآن؟»، ثم يعود للعمل الملموس. وفي تربية الأطفال، ينمي السرد القصصي واللعب التخيلي التعاطف وحل المشكلات بشرط عدم تخويفهم بصور غير واقعية أو تركهم أمام محتوى بصري عنيف. ومن الأخطاء الشائعة قضاء ساعات في تخيل الثراء أو الانتصار لتعويض الشعور بالعجز بدل إنجاز خطوة يومية صغيرة، أو الاعتقاد بأن قوة التخيل تجلب الأقدار سحريًا. ويستلزم الأمر استشارة مختص نفسي أو طبي إذا تحول التخيل إلى أحلام يقظة قهرية تلتهم ساعات الدراسة والعمل، أو صور اقتحامية مؤلمة لا تهدأ بعد صدمة أو فقد، أو خلط حقيقي بين المتخيّل والواقع. وتتضح قيمة التخيل الرشيد خصوصًا لدى المربين والكتاب والمعلمين الذين يوجّهونه لبناء التعاطف الأخلاقي وتصوّر عواقب الأفعال قبل وقوعها والتدرّب الذهني على مهارة نافعة أو موقف صعب. في المقابل يستلزم التخيل القهري المسبّب للقلق أو الانفصال عن الواجبات اليومية إعادة توجيه متدرجة نحو الحاضر المحسوس والمهام العملية المحددة، مع التوجه إلى اختصاصي نفسي معتمد إذا أصبحت الصور الذهنية المزعجة اقتحامية أو متعبة أو مقترنة بأرق مستمر وتعطل في الحياة اليومية.',
        bodyEn:
          'Two simple practices put imagination to healthy work. Before consequential moments—such as a job interview, presentation, or difficult family talk—rehearse realistic steps, including how to recover calmly from an awkward question or minor slip, rather than picturing either flawless triumph or total ruin. When worst-case loops intrude, test the image against probability: ask what outcome is most likely, identify one practical step available right now, and return to tangible action. For children, storytelling and imaginative play cultivate empathy and flexible problem-solving as long as caregivers steer clear of frightening imagery and violent screen media. Common mistakes include substituting grand daydreams for small daily effort or assuming visualization magically dictates external reality. Specialist care becomes warranted when compulsive daydreaming consumes hours of work or study, traumatic imagery flashes persistently after loss, or someone loses the ability to distinguish imagined scenes from external reality. Disciplined imagination shines brightly in teaching, writing, and moral formation when guided toward anticipating consequences, rehearsing constructive skills, and cultivating respectful empathy for others’ lived circumstances. Conversely, when daydreaming or vivid catastrophe scenarios drift toward avoidance, chronic worry, or disconnection from daily duties, grounding attention back in sensory reality and small tangible tasks restores healthy balance. If intrusive, distressing mental imagery persists despite steady habits and interferes with sleep, focus, or family life, qualified clinical evaluation provides targeted, evidence-based relief.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'التخيل الإيجابي وحده يضمن تحقق النتائج دون سعي عملي وأسباب واقعية.',
      'كل فكرة مخيفة ترسمها المخيلة تنبؤ حقيقي بقرب وقوعها.',
    ],
    misconceptionsEn: [
      'Positive visualization alone guarantees real-world outcomes without effort or preparation.',
      'Every frightening mental image predicts an imminent real event.',
    ],
    faqsAr: [
      {
        q: 'هل ضعف القدرة على تكوين صور ذهنية واضحة عيب؟',
        a: 'لا، هو تنوع فردي طبيعي لا يقلل من الذكاء أو الفهم أو الإبداع العملي.',
      },
    ],
    faqsEn: [
      {
        q: 'Is having weak or absent mental pictures a cognitive defect?',
        a: 'No; imagery vividness varies widely across healthy people without limiting intelligence, comprehension, or practical creativity.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  // 8. M01.B04.C01.S01.A07 — اتخاذ القرار
  'M01.B04.C01.S01.A07': {
    articleId: 'M01.B04.C01.S01.A07',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: القرار الرشيد بين العجلة والتردد المشلّ',
        headingEn: 'Framing the Issue: Sound Decisions Between Haste and Paralysis',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل عملية اتخاذ القرار باعتبارها الجسر الفعلي الذي ينقل القيم والمعرفة من عالم التأمل النظري إلى حيز الواقع والمسؤولية. وتواجه الأفراد والأسر يوميًا مئات الخيارات الصغيرة، ثم تمرّ بهم قرارات مفصلية عالية الأثر في الدراسة والعمل والزواج والسكن والعلاج. ويدور الفشل في الغالب حول طرفين متقابلين: عجلة متهورة تدفعها اللحظة أو الغضب أو الضغط الاجتماعي، أو تردد مزمن يطلب يقينًا مطلقًا يستحيل توافره في عالم متغير فتضيع الفرص ويزداد الإرهاق. والسؤال المركزي هو: كيف نصنع قرارًا متزنًا يحترم الدليل والزمن والمصلحة والقيمة الأخلاقية دون خوف مرضي من الندم أو هروب من المسؤولية؟ ويوضح النطاق أن جودة القرار تقاس بسلامة المنهج والمعطيات المتاحة وقته، لا بالحكم المتأخر بعد انكشاف الغيب أو بكمال النتيجة. وبهذا الفهم تصبح جودة القرار ثمرةَ مسار قابل للتحسين والتدريب، لا موهبة نادرة أو ارتجالًا مرهونًا بتقلب المزاج اللحظي وضغوط المحيطين.',
        bodyEn:
          'This entry examines decision-making as the bridge translating knowledge and values from abstract reflection into real-world responsibility. Alongside hundreds of small daily choices, people face pivotal, high-stakes turns in education, career, marriage, housing, and healthcare. Poor outcomes generally cluster at two extremes: reckless haste driven by urgency, anger, or social pressure, and chronic indecision chasing impossible certainty in a shifting world until opportunities evaporate and exhaustion sets in. The core question asks how to build steady, ethical judgment grounded in evidence, realistic deadlines, and core priorities without freezing over potential regret or dodging accountability. Scope matters: a sound decision is judged by the quality of information, fairness, and process available at the moment—never solely by hindsight or guaranteed outcomes. Seen clearly, sound decision-making becomes a disciplined, learnable craft rather than rare intuition or improvisation driven by passing moods, urgency, or unspoken pressure from peers and family.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: الشورى والأخذ بالأسباب والتوكل بعد العزم',
        headingEn: 'Scriptural Foundation: Consultation, Diligence, and Trust After Resolve',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم نموذجًا عمليًا بالغ الرشد في صناعة القرار عبر ثلاث ركائز مترابطة: التشاور مع أهل الخبرة والأمانة، ثم العزم الواضح، ثم التوكل الهادئ على الله. يقول تعالى في سورة آل عمران (الآية التاسعة والخمسين بعد المئة): ﴿وَشَاوِرْهُمْ فِي الْأَمْرِ ۖ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ﴾. ولا يضع النص التوكل بديلًا عن جمع المعلومات والمشورة والاستشارة المختصة، بل يجعله طمأنينة قلبية تمنع الانهيار أو التردد اللامتناهي بعد استنفاد الوسع البشري المعقول. كما يرسّخ مبدأ «لا ضرر ولا ضرار» ومراعاة الموازنة بين المصالح والمفاسد قاعدةً أخلاقية تحكم الخيارات الحياتية حين لا يوجد خيار خالٍ تمامًا من الكلفة. وبجانب ذلك يربي الهدي الشرعي على التواضع أمام الغيب وقبول التعلم من التجربة دون سخط أو يأس. وتبقى التفرقة المنهجية قائمة بين هذه المبادئ القيمية وبين أدوات تقييم المخاطر والاحتمالات الرياضية الحديثة التي طورتها علوم الإدارة والسلوك.',
        bodyEn:
          'The Quran outlines a remarkably balanced decision framework resting on three pillars: consulting trustworthy and knowledgeable people, resolving decisively, and placing calm trust in God. Surah Ali Imran (3:159) instructs consultation on worldly affairs, followed by firm commitment and reliance upon God once a path is chosen. Reliance never replaces preparation, data gathering, or qualified counsel; it steadies the heart against endless second-guessing after reasonable human effort is complete. Broader ethical guidance against causing harm and weighing competing trade-offs governs choices when no option feels cost-free. This moral framework also cultivates humility before the unseen, letting people learn from setbacks without despair or bitter blame. Methodological honesty keeps these enduring moral principles distinct from quantitative risk models developed inside modern behavioral economics and decision science.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: قيود المعالجة والمشاعر الاستباقية للندم',
        headingEn: 'Psychological and Scientific Analysis: Bounded Rationality and Anticipated Regret',
        epistemicTag: 'P',
        bodyAr:
          'توضح مراجع علم النفس المعرفي والأعصاب الإدراكي لإيسنك وكين وغاتزانيغا وزملائه، إلى جانب أبحاث تفرسكي وكانمان حول الحكم تحت عدم اليقين، أن العقل البشري يمارس ما يسمى «العقلانية المحدودة»؛ أي إننا نختار في حدود الوقت والمعلومات والطاقة المتاحة لا كحاسوب مثالي يملك كل المتغيرات. وتكشف التجارب المعملية أن عوامل نفسية غير ظاهرة قد تغيّر اختيار الأشخاص تغيّرًا ملموسًا دون أن يشعروا، مثل النفور من الخسارة مقارنة بالمكسب المماثل، والارتباط بالخيار الافتراضي المألوف، وتبديل صياغة السؤال بلفظ النجاة أو الفقد، والميل إلى تصديق القصة الأقرب إلى الذاكرة الحاضرة. كما يشير علم الأعصاب الإدراكي إلى أن شبكات القشرة الجبهية توازن بين المكافأة القريبة والعاقبة البعيدة، وأن الإرهاق الذهني الشديد وقلة النوم والضغط الانفعالي ترفع احتمال الاختيار المندفع أو الاستسلام للخيار الأسهل مؤقتًا. ومن حدود هذه الأدبيات أن أثر بعض التحيزات يختلف بين اختبارات المختبر القصيرة وبين القرارات المصيرية الحقيقية التي تتدخل فيها القيم الأسرية والهوية والالتزامات الطويلة.',
        bodyEn:
          'Research synthesized by Eysenck and Keane, Gazzaniga and colleagues, and Tversky and Kahneman’s foundational work demonstrates bounded rationality: human beings decide inside real limits of time, attention, and incomplete data rather than computing every variable like an ideal machine. Laboratory experiments reveal that subtle factors often tilt preferences beneath conscious awareness—including stronger sensitivity to losses than equivalent gains, inertia favoring familiar defaults, wording that frames identical odds as survival versus loss, and reliance on vivid anecdotes. Cognitive neuroscience adds that prefrontal circuitry weighs immediate rewards against delayed consequences, while acute fatigue, sleep loss, and emotional strain nudge people toward impulsive or easiest-default choices. Empirical limits warrant humility: laboratory biases do not act uniformly inside complex, high-stakes life choices shaped by enduring family duties, moral commitments, and trusted relationships.',
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-075'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: مصفوفة القرار المتوازن وموعد الحسم',
        headingEn: 'Everyday Practical Application: Balanced Decision Criteria and Deadlines',
        epistemicTag: 'I',
        bodyAr:
          'في القرارات المهمة، تخفّف أربع خطوات منظمة من وطأة الحيرة والاستنزاف: أولًا تحديد ما إذا كان القرار قابلًا للتراجع أم مصيريًا (فالقرارات القابلة للتعديل لا تستحق أسابيع من التردد والقلق، بل تجربة محدودة ثم تقييم)، وثانيًا كتابة أهم ثلاث أولويات لا يُفرَّط فيها مع أسوأ سيناريو محتمل وخطة بسيطة للتعامل معه، وثالثًا مشاورة شخصين أو ثلاثة يجمعون بين الخبرة الفعلية والصدق لا المجاراة والمجاملة، ورابعًا وضع موعد واضح لإغلاق البحث واتخاذ القرار مع قبول أن كل اختيار يتضمن تكلفة بديلة طبيعية. وفي القرارات الأسرية المشتركة، تقلل شفافية المعايير وتقاسم المسؤولية حدة اللوم اللاحق إذا تعثرت النتيجة. ومن الأخطاء الشائعة استشارة عشرات الأشخاص حتى تضيع البوصلة، أو اتخاذ القرارات الحاسمة ليلًا في حالة إرهاق أو غضب، أو تعليق التقدم بسبب ندم قديم على خيار فات. ويحتاج الفرد إلى دعم نفسي مختص إذا تحول التردد إلى وسواس معطّل في أبسط تفاصيل الحياة أو إذا اقترن بقلق شامل ونوبات هلع تمنعه من إنجاز مهامه الأساسية. ومن الأدوات العملية المساندة في القرارات المتوسطة والكبيرة استخدام معيار «قابلية التراجع»؛ فالقرار الذي يمكن تصحيحه بتكلفة محدودة لا يستحق شلل التحليل المطوّل، بينما القرار المصيري طويل الأثر كالزواج أو الانتقال المهني أو الالتزام المالي الثقيل يستوجب استشارة أهل الاختصاص ومهلة تهدئة وتوثيق الافتراضات الأساسية مسبقًا. كما يساعد استعراض الخيارات أمام شخص أمين غير مستفيد ماليًا على كشف التمنّي الخفي والنقاط العمياء التي يعجز الذهن المنغمس عن رؤيتها بمفرده.',
        bodyEn:
          'Four practical habits shrink unnecessary paralysis on major decisions. First, assess reversibility: easily adjusted choices deserve quick, bounded trials rather than weeks of agony. Second, write down three non-negotiable priorities alongside the worst realistic setback and a modest backup plan. Third, consult two or three people known for relevant competence and candor rather than flattery. Fourth, set a firm closing deadline, accepting that every meaningful path carries normal opportunity costs. In shared family decisions, naming criteria openly lowers mutual blame if unexpected turns occur later. Common mistakes include polling dozens of voices until clarity dissolves, making weighty commitments while exhausted or angry, or staying frozen over past regret. Professional support is warranted when indecisiveness turns obsessive across routine daily tasks or pairs with persistent panic and generalized anxiety blocking core responsibilities. A practical safeguard for everyday choices is weighing reversibility: decisions easily adjusted at modest cost rarely warrant exhausting perfectionism, whereas high-stakes commitments involving marriage, relocation, career pivots, or heavy debt justify cooling-off periods, qualified counsel, and written records of core assumptions beforehand. Talking options through with one candid, disinterested advisor also exposes wishful thinking and blind spots invisible to a mind deeply absorbed in urgency, social pressure, or fear of missing out.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'القرار الصحيح هو الذي لا يصاحبه أي شعور بالقلق أو احتمال خسارة.',
      'تأجيل القرار إلى أجل غير مسمى يحمي الإنسان من الخطأ.',
    ],
    misconceptionsEn: [
      'A genuinely right decision feels completely free of uncertainty or trade-offs.',
      'Postponing a choice indefinitely safely prevents mistakes.',
    ],
    faqsAr: [
      {
        q: 'هل يُعدّ الشعور بالندم دليلًا دائمًا على سوء القرار؟',
        a: 'لا، فقد يحكم الإنسان بمنهج سليم ثم تقع نتائج غير متوقعة؛ العبرة بجودة الأسباب والأمانة وقت القرار.',
      },
    ],
    faqsEn: [
      {
        q: 'Does feeling regret prove the decision was foolish?',
        a: 'Not necessarily. Unforeseen outcomes happen even after thoughtful process; assess decisions by the fairness and evidence available at the time.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-004', 'REF-P-005', 'REF-P-075', 'REF-I-001'],
  },

  // 9. M01.B04.C01.S01.A08 — الوعي بالذات
  'M01.B04.C01.S01.A08': {
    articleId: 'M01.B04.C01.S01.A08',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: معرفة النفس بين الصدق الهادئ وجلد الذات',
        headingEn: 'Framing the Topic: Knowing Oneself Between Calm Honesty and Harshness',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل الوعي بالذات بوصفه قدرة الإنسان على ملاحظة انفعالاته وأفكاره وقيمه وعاداته ونقاط قوته وضعفه بصدق واتزان. فمعرفة الذات هي الشرط الأول لأي إصلاح أخلاقي أو نمو مهني أو توازن أسري؛ إذ لا يستطيع المرء تعديل سلوك لا يراه أو تدارك انفعال ينفجر به فجأة قبل أن يسمّيه. وفي الثقافة اليومية يضيع هذا المعنى كثيرًا بين طرفين متباعدين: غفلة وتبرير دائم يرى كل خطأ ذنبًا على الآخرين أو الظروف، أو مراقبة قاسية متوترة تحاكم النفس على كل هاجس عابر. والسؤال الجوهري هنا هو: كيف يرى الإنسان نفسه بوضوح واقعي يدفعه إلى الإصلاح والنضج دون سقوط في الغرور أو اليأس؟ ويبقى النطاق مركزًا على التمييز بين الوعي التأملي البنّاء وبين الانغماس النرجسي المبالغ فيه أو الوسواس المرهق بتتبع الذات لحظة بلحظة. وتتجلى الثمرة الحقيقية للوعي بالذات حين يقود إلى رحابة صدر وحسن استماع للآخرين.',
        bodyEn:
          'This article explores self-awareness as the capacity to observe one’s own emotions, thoughts, values, habits, strengths, and limits honestly and steadily. Self-knowledge anchors every genuine step toward moral growth, career maturity, and steady family relationships, since no one can adjust a pattern they fail to notice or calm an emotion erupting unnamed. Everyday habits often distort this skill into two opposite extremes: blind defensiveness that blames everyone else or circumstance for recurring mistakes, or punitive hyper-scrutiny that condemns oneself over every fleeting thought. The core question asks how a person sees themselves clearly enough to grow without drifting into vanity or despair. Clear boundaries separate constructive self-knowledge from self-absorbed vanity on one side and exhausting obsessive self-monitoring on the other. Mature self-awareness proves itself quietly whenever honest insight deepens patience, humility, and readiness to hear other perspectives without defensiveness.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: البصيرة بالنفس وميزان المحاسبة العادلة',
        headingEn: 'Scriptural Foundation: Inner Clarity and Fair Self-Accountability',
        epistemicTag: 'Q',
        bodyAr:
          'يؤكد القرآن الكريم قدرة الإنسان الفطرية على مواجهة حقيقته حين يبتعد عن التبرير الأعمى والأعذار المصطنعة، إذ يقول تعالى في سورة القيامة (الآيتين الرابعة عشرة والخامسة عشرة): ﴿بَلِ الْإِنسَانُ عَلَىٰ نَفْسِهِ بَصِيرَةٌ وَلَوْ أَلْقَىٰ مَعَاذِيرَهُ﴾، ويقول في سورة الحشر (الآية الثامنة عشرة): ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ﴾. وقد سبق التراث الإسلامي بصياغة دقيقة ومتزنة لأدوات معرفة النفس؛ ففي «الرعاية لحقوق الله» للمحاسبي، و«تهذيب الأخلاق» لمسكويه، و«مدارج السالكين» لابن القيم، تُبنى المحاسبة على العدل والرحمة معًا: الاعتراف بالتقصير لتصحيحه والاعتذار منه، وتذكر النعم ومواطن الصدق لئلا يسيطر القنوط أو كراهية الذات. وتلفت هذه الكتب أيضًا إلى مداخل الخداع الخفي كالتعصب للرأي وتبرير الغضب باسم الغيرة. ويبقى التمييز المنهجي ضروريًا بين هذه النصوص والمواريث التربوية وبين المقاييس النفسية الحديثة التي تدرس وعي الذات كسمة أو مهارة قابلة للتقدير الكمي والمقارنة بين الأفراد.',
        bodyEn:
          'The Quran affirms the human capacity to face personal truth once manufactured excuses are laid aside. Surah al-Qiyamah (75:14–15) declares that a person is a clear witness against themselves even while offering excuses, while Surah al-Hashr (59:18) invites believers to inspect what they send ahead for tomorrow. Classical Islamic literature developed refined traditions of fair self-inquiry—notably al-Muhasibi’s Care for the Rights of God, Miskawayh’s Refinement of Character, and Ibn al-Qayyim’s Stations of the Seekers—grounding accountability in both truthfulness and mercy: naming faults to mend them and make amends while recognizing genuine goodness and blessings so despair or self-hatred cannot take root. These works also alert readers to subtle self-deceptions such as disguising stubborn ego as righteous zeal. Methodological care separates these spiritual and ethical frameworks from modern psychometric scales measuring self-insight empirically across populations.',
        citationIds: ['REF-Q-001', 'REF-T-001', 'REF-T-004', 'REF-T-016'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: ما وراء المعرفة والنقاط العمياء في تقييم الذات',
        headingEn: 'Psychological and Scientific Analysis: Metacognition and Self-Evaluation Blind Spots',
        epistemicTag: 'P',
        bodyAr:
          'تربط أبحاث علم النفس المعرفي كما يعرضها إيسنك وكين بين الوعي بالذات وبين مهارة «ما وراء المعرفة»، أي قدرة المرء على مراقبة أسلوب تفكيره وتقييم مستوى فهمه وتعديل خطته عند الخطأ أو تعثر النتائج. غير أن الدراسات الاجتماعية والمعرفية تبيّن حقيقة مقلقة ومفيدة في آنٍ واحد: يميل كثير من الناس إلى تقدير قدراتهم أو إنصافهم أو حسن نياتهم بدرجة تفوق ما يعكسه سلوكهم الفعلي الملاحظ، كما تنشأ نقاط عمياء لا يستطيع الفرد كشفها بالتأمل الفردي وحده مهما أطال التفكير. وتُظهر المراجعة العلمية لمفهوم الرحمة بالذات التي قدمتها كريستين نيف عام ألفين وثلاثة في «دورية الذات والهوية» أن تقبّل الخطأ الإنساني بلطف متزن واستحضار إنسانيتنا المشتركة ووعي المشاعر دون تهويل يرتبط بمرونة نفسية أكبر وبانخفاض القلق والاكتئاب مقارنةً بالنقد الذاتي القاسي الذي يدفع إما للإنكار الدفاعي أو للانهيار. وحدود هذه النتائج واضحة وتراعي الفروق الثقافية: فالرحمة بالذات لا تعني تبرير الأذى للغير أو التساهل في الحقوق، ولا تلغي قيمة التغذية الراجعة الصادقة من البيئة المحيطة.',
        bodyEn:
          'Cognitive psychology—as reviewed by Eysenck and Keane—connects self-awareness closely to metacognition, the ability to monitor one’s thinking, check actual comprehension, and revise strategy when errors emerge. Yet social and cognitive research highlights a humbling reality: people routinely overestimate their objectivity, fairness, and good intentions compared with observable conduct, leaving stubborn blind spots that solo reflection rarely uncovers regardless of how long one thinks. Research on self-compassion initiated by Kristin Neff in 2003 in Self and Identity further indicates that meeting personal flaws with balanced kindness, shared-humanity perspective, and non-exaggerated mindfulness relates to stronger emotional resilience and less defensive denial than harsh self-attack, which typically swings between rigid excuses and collapse. These empirical findings carry clear ethical and cross-cultural limits: healthy self-kindness never excuses harming others or neglecting duties, nor does it substitute for candid feedback from trusted peers.',
        citationIds: ['REF-P-004', 'REF-P-069'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: مراجعة هادئة مع طلب المرآة الصادقة',
        headingEn: 'Everyday Practical Application: Quiet Review Plus Honest Mirrors',
        epistemicTag: 'I',
        bodyAr:
          'يُبنى الوعي بالذات عمليًا عبر أربع ممارسات خفيفة غير مرهقة: أولًا ملاحظة إشارات الجسم عند بداية التوتر أو الغضب (كتسارع النبض أو شد الفك) قبل أن يتحول الانفعال إلى كلمة جارحة، وثانيًا مراجعة مكتوبة قصيرة في نهاية الأسبوع تجيب عن سؤالين فقط: «متى شعرت بالاتزان والصدق؟ ومتى استعجلت أو قسوت؟»، وثالثًا طلب ملاحظة محددة من صديق أمين أو شريك حياة أو زميل يثق المرء برحمته وصدقه لكشف النقاط العمياء مع الإصغاء لها دون دفاع فوري، ورابعًا التفريق الصارم في لغة الحوار الداخلي بين «أخطأت في هذا الموقف» وبين «أنا إنسان فاشل». ومن الأخطاء الشائعة تحويل التأمل اليومي إلى استجواب قاسٍ ينتهي بالضيق، أو الاكتفاء بقراءة اختبارات الإنترنت السريعة لتصنيف الشخصية في قوالب جامدة. وإذا قادت مراقبة الذات إلى كراهية مزمنة للنفس، أو فقدان مستمر للصلة بالمشاعر، أو قلق لا يُحتمل من نظرة الناس، تصبح جلسات الدعم النفسي المتخصص المسار الآمن والأكثر رحمة. ويكتمل الوعي الصحي بالذات عندما ينتبه الفرد لا إلى أخطائه فحسب، بل إلى نقاط قوته الحقيقية واحتياجاته الأساسية وإشارات الإرهاق المبكرة قبل أن تتحول إلى انهيار أو غضب غير متوقع. ويسهم التوازن بين لحظات الصمت والتفكر وبين المشاركة الصادقة مع صديق راشد أو مرشد في منع تحول الوعي الذاتي إلى انشغال أناني بالصورة الشخصية أو جلد نفسي عقيم لا ينتهي إلى عمل مثمر أو إصلاح واقعي.',
        bodyEn:
          'Balanced self-awareness grows through four light, repeatable habits: first, noticing early bodily cues of stress or irritation (such as jaw tension or racing pulse) before reactive words escape; second, a brief weekly journal answering two questions (“When did I act steadily and truthfully? When did I rush or react harshly?”); third, asking one candid, caring friend, spouse, or colleague for specific blind-spot feedback and listening without immediate defense; and fourth, wording self-talk carefully—replacing “I am a failure” with “I handled that moment poorly.” Common pitfalls include turning reflection into a late-night courtroom interrogation or treating quick online personality quizzes as deep, fixed labels. When self-scrutiny hardens into persistent self-loathing, chronic emotional numbness, or paralyzing fear of judgment, working with a qualified therapist offers a safer, steadier mirror. Healthy self-awareness notices far more than flaws: it reads genuine strengths, recurring emotional triggers, real physical needs, and early fatigue signals well before stress boils into abrupt anger or burnout. Balancing quiet reflection with honest dialogue alongside a mature friend or mentor prevents inward awareness from souring into anxious self-absorption or looping self-blame that produces guilt without repair. Clarity about one’s patterns earns its value when it translates calmly into wiser choices, fairer relationships, and kinder stewardship of daily limits.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الوعي العالي بالذات يعني رصد كل نبضة وخاطرة على مدار الساعة.',
      'الرفق بالنفس عند الخطأ يشجع على التهاون وترك المحاسبة.',
    ],
    misconceptionsEn: [
      'High self-awareness requires monitoring every passing sensation and thought all day long.',
      'Treating oneself gently after a mistake encourages laziness and excuses misconduct.',
    ],
    faqsAr: [
      {
        q: 'لماذا لا يكفي التأمل الشخصي وحده لاكتشاف عيوبنا؟',
        a: 'لأن العقل يبرر عاداته المألوفة تلقائيًا؛ فالحوار مع إنسان صادق ومحايد يساعد على كشف ما لا نراه وحدنا.',
      },
    ],
    faqsEn: [
      {
        q: 'Why isn’t solo reflection enough to uncover blind spots?',
        a: 'Because the mind naturally defends familiar habits; candid perspective from a fair, trustworthy companion reveals patterns we overlook.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-001', 'REF-T-004', 'REF-T-016', 'REF-P-004', 'REF-P-069', 'REF-I-001'],
  },

  // 10. M01.B04.C01.S01.A09 — الوعي الأخلاقي (fixes legacy uncited REF-T-007, REF-T-008)
  'M01.B04.C01.S01.A09': {
    articleId: 'M01.B04.C01.S01.A09',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المسألة: الضمير الحي بين التوجيه البنّاء والشعور المرضي بالذنب',
        headingEn: 'Framing the Issue: Conscience Between Wise Guidance and Toxic Shame',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل الوعي الأخلاقي والضمير بوصفهما الحس الداخلي الذي ينبّه الإنسان إلى العدل والرحمة والصدق وحرمة الحقوق عند تعارض المصلحة العاجلة مع القيمة. ولا يكتمل فهم الضمير بمجرد تمجيده أو القول بأن الشعور الداخلي معصوم دائمًا؛ لأن الواقع النفسي يكشف وجهين مختلفين تمامًا للوجع الداخلي بعد الخطأ: صوت هادئ مسؤول يقول «أخطأتُ فأُصلح وأعتذر»، وصوت قاسٍ مدمّر يهمس «أنت سيئ لا تستحق الخير». كما قد تتأثر قسوة الضمير ببيئة التربية أو الخوف من العقاب أو التوقعات المثالية المرهقة. والسؤال الجوهري هنا هو: كيف نفرّق بين يقظة الضمير السوية وبين الإثم المصطنع أو الوسواس الذي يُلحقه الخجل القاسي بالإنسان؟ ويرسم المقال حدوده بوضوح بعيدًا عن تبرير اللامبالاة الأخلاقية من جهة، أو تقديس كل شعور مؤلم بالذنب من جهة أخرى. فحين يتفق الوعي القيمي مع العقل المنصف تستقيم السيرة اليومية بهدوء وثبات.',
        bodyEn:
          'This entry examines moral awareness and conscience as the internal compass alerting people to fairness, mercy, honesty, and others’ rights whenever convenience collides with principle. Conscience cannot be understood simply by praising guilt as infallible; lived psychology exposes two radically different voices after a mistake: a responsible inner cue saying “I acted wrongly and can repair it,” and a crushing voice claiming “I am worthless and beyond repair.” Upbringing, fear of punishment, and rigid perfectionism also color how harshly that inner judge speaks. The key question asks how to distinguish healthy moral awakening from excessive guilt or scrupulosity born of toxic shame or anxiety. Clear boundaries guard against both careless moral indifference on one side and treating every anxious pang as valid, deserved guilt on the other. Whenever living moral conscience works alongside fair, disciplined reason, everyday conduct grows noticeably steadier, kinder, and more trustworthy across home and work.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: النفس اللوامة والفطرة والميزان العادل',
        headingEn: 'Scriptural Foundation: The Self-Reproaching Soul and Balanced Moral Fitrah',
        epistemicTag: 'Q',
        bodyAr:
          'يقسم القرآن الكريم بالـ«نفس اللوامة» في سورة القيامة (الآية الثانية): ﴿وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ﴾، ويذكّر بأن النفس مُلهمة إدراك الفرق بين الفجور والتقوى في سورة الشمس (الآيتين السابعة والثامنة): ﴿وَنَفْسٍ وَمَا سَوَّاهَا فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا﴾. وقد تناول التفسير الرصين في مثل «جامع البيان» للطبري و«التحرير والتنوير» لابن عاشور دلالة اللوم البنّاء الذي يردّ المرء إلى الحق والعدل والتوبة الصادقة والإصلاح العملي، مع التأكيد على أن الشريعة تُلزم الإنسان بوسعه وطاقته وتفتح باب المغفرة والبدء الجديد دائمًا. كما يشير الفقه والأصول إلى أن المكلف لا يُحاسب على ما لا يستطيع دفعه من الخواطر العابرة أو النسيان غير المقصود. وهذا يمنع الخلط الشائع بين الضمير الشرعي الواعي بالمعصية الحقيقية وبين التأنيب المزمن الذي يغذيه اليأس أو الكمال المستحيل؛ فالقرآن يحرس القيمة الأخلاقية بقدر ما يحرس الإنسان من القنوط القاتل. ولا يُنسب إلى النص الشرعي تعريف تجريبي للمراحل العصبية لنمو الحكم الأخلاقي.',
        bodyEn:
          'The Quran highlights the “self-reproaching soul” in Surah al-Qiyamah (75:2) and speaks in Surah al-Shams (91:7–8) of a soul endowed with moral discernment between harm and uprightness. Classical and modern exegesis—including al-Tabari’s comprehensive commentary and Ibn Ashur’s analytical tafsir—explains this inner reproach as constructive wakefulness returning a person toward justice, honesty, and sincere repair, firmly bounded by mercy and achievable moral duty. Islamic jurisprudence reinforces that protection by holding people accountable neither for uninvited passing thoughts nor for honest forgetfulness. Because scripture keeps repentance and restitution open, healthy Islamic conscience never traps people in hopeless condemnation or impossible perfectionism. Methodological honesty keeps these revealed ethical horizons clearly separate from empirical developmental staging of moral cognition in laboratory psychology.',
        citationIds: ['REF-Q-001', 'REF-T-007', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: الذنب البنّاء مقابل الخجل المؤذي',
        headingEn: 'Psychological and Scientific Analysis: Action-Focused Guilt Versus Toxic Shame',
        epistemicTag: 'P',
        bodyAr:
          'فرّقت أبحاث علم النفس الأخلاقي بدقة عالية — كما لخّصتها المراجعة المرجعية لتانغني وستويغ وماشيك عام ألفين وسبعة في «المراجعة السنوية لعلم النفس» — بين انفعالين يُخلط بينهما غالبًا: «الذنب» الموجَّه نحو الفعل («فعلتُ شيئًا خطأ»)، و«الخجل» الموجَّه نحو الذات بأكملها («أنا شخص معيب ومرفوض»). وتشير النتائج التجريبية عبر دراسات عديدة إلى أن الذنب المرتبط بالفعل يرتبط غالبًا بالتعاطف والرغبة في الاعتذار وإصلاح الضرر وتحمل المسؤولية، بينما يدفع الخجل الشامل نحو الاختباء أو الغضب الدفاعي أو إلقاء اللوم على الآخرين وزيادة أعراض الاكتئاب والقلق. وتضيف أبحاث علم النفس المعرفي لإيسنك وكين ودراسات النمو الأخلاقي في المراجع الكلاسيكية الحديثة — مع الإشارة إلى تطور نماذج مثل كولبرغ التي ركّزت قديمًا على المنطق المجرّد — أن الحكم الأخلاقي الواقعي لا يعتمد على القواعد العقلية وحدها، بل تشارك فيه العاطفة والانتماء الاجتماعي والتدريب المبكر والسياق الثقافي. ومن حدود هذا العلم أن الاستدلال من استبيانات الذنب والخجل لا يحدد الصواب الأخلاقي المعياري نفسه، بل يصف أثر الانفعال في سلوك الإنسان وصحته النفسية.',
        bodyEn:
          'Moral psychology—synthesized in Tangney, Stuewig, and Mashek’s 2007 Annual Review of Psychology paper—draws a vital empirical distinction between two frequently confused emotions: guilt focused on a specific action (“I did something wrong”) and shame attacking global identity (“I am a bad, defective person”). Across numerous studies, constructive guilt correlates with empathy, sincere apology, and reparative behavior, whereas global shame predicts withdrawal, defensive anger, blame-shifting, and elevated distress. Work surveyed by Eysenck and Keane alongside classic developmental accounts—noting how twentieth-century traditions like Kohlberg’s stage model evolved beyond rigid rationalism—shows that everyday moral judgment weaves together emotion, relational empathy, cultural norms, and early modeling alongside abstract reasoning. Empirical limits are clear: psychology measures the behavioral and emotional consequences of guilt and shame rather than deciding ultimate moral right and wrong.',
        citationIds: ['REF-P-004', 'REF-P-013', 'REF-P-070'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: ترجمة الوخز الداخلي إلى إصلاح هادئ',
        headingEn: 'Everyday Practical Application: Turning Moral Discomfort Into Repair',
        epistemicTag: 'I',
        bodyAr:
          'عندما يستيقظ الضمير بعد خطأ في كلمة أو حق أو قرار، يساعد ميزان عملي من أربع خطوات على صون الاتزان: التحقق من وجود خطأ فعلي ومحدد بدل اللوم الغامض الذي يلتهم النفس، ثم الاستماع للتأثير الذي وقع على الطرف الآخر دون دفاعية، ثم تقديم اعتذار واضح وإصلاح ما يمكن إصلاحه ماديًا أو معنويًا دون تبرير مطوّل، وأخيرًا إغلاق الملف بعد التعلّم والعزم الصادق. وفي التربية والتعليم، يفيد تعليم الأطفال نقد الفعل لا وصم الشخصية («هذا التصرف غير عادل ويمكن إصلاحه» لا «أنت كذاب وسيئ»)، لأن هذا الأسلوب يبني ضميرًا مسؤولًا شجاعًا بدل خوف يعلّمهم إخفاء أخطائهم. ومن الأخطاء الشائعة افتراض أن قسوة الضمير دليل دائم على الصلاح والتقوى، مع أن التوتر المزمن أو الوسواس الديني يضخّم شعور الإثم في أمور مباحة أو مغفورة. ويُوصى بمراجعة مختص نفسي مدرّب إذا تحوّل الشعور بالذنب إلى تعذيب يومي لا يسكت بعد الاعتذار أو أُصيب الشخص بأفكار وسواسية متكررة حول النية والطهارة وإلحاق الضرر. وتنضج البوصلة الأخلاقية عمليًا داخل البيوت والمؤسسات حين يرى الأبناء والزملاء اقتران القول بالفعل واعتراف الكبار بأخطائهم عند التقصير دون تبرير أو إخفاء. كما يقي التمييز بين «الضمير الحي المنصف» وبين «تأنيب الذات الوسواسي» الإنسان من الإنهاك؛ فالضمير السليم يهدي إلى تصحيح الضرر وردّ الحق بوضوح ثم يطمئن، أما اللوم المفرط غير المنطقي فيتغذى على الشك الدائم ويستوجب عونًا تخصصيًا إذا أعاق الطمأنينة والعبادة والعمل اليومي.',
        bodyEn:
          'When conscience stings after a harsh word, missed duty, or unfair choice, four grounded steps channel it productively: confirm whether a concrete wrong occurred rather than entertaining vague dread, listen openly to how it affected the other person without excuses, offer a clear apology and practical repair, and close the chapter once lessons are integrated. In parenting and teaching, addressing the action rather than labeling the child (“That choice was unfair and can be mended,” not “You are bad”) fosters courageous accountability instead of secretive fear. A common mistake is equating harsher self-punishment with higher virtue, overlooking how anxiety and scrupulosity inflate guilt over trivial or harmless matters. Consulting a qualified therapist is strongly recommended when guilt becomes relentless torture even after genuine repair, or when intrusive moral or ritual obsessions dominate daily life. Moral conscience matures convincingly in homes and institutions whenever children and colleagues witness leaders aligning words with actions and owning mistakes transparently without excuses. Distinguishing a living, fair conscience from scrupulous, obsessive guilt also protects mental steadiness: sound conscience pinpoints real harm, guides concrete repair and restitution, and allows peace afterward, whereas punishing perfectionistic doubt feeds endless dread without real moral benefit. Whenever relentless guilt or moral doubt paralyzes daily living, worship, or relationships, consulting a licensed mental health clinician offers wise, respectful relief.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'كلما ازداد تأنيب النفس وقسوتها كان الضمير أكثر صفاءً وتقوى.',
      'التفريق بين الفعل والذات يقلل من جدية الاعتراف بالخطأ.',
    ],
    misconceptionsEn: [
      'Harsher, longer self-punishment proves a purer and more faithful conscience.',
      'Separating a flawed action from one’s whole worth weakens moral accountability.',
    ],
    faqsAr: [
      {
        q: 'كيف أميّز بين تأنيب الضمير الصحي وبين وسواس الذنب؟',
        a: 'الضمير الصحي يشير إلى خطأ محدد وينتهي بالاعتذار والإصلاح والهدوء، أما الوسواس فيتكرر بإلحاح على شكوك لا دليل عليها ولا يهدأ مهما فعلت.',
      },
    ],
    faqsEn: [
      {
        q: 'How can someone distinguish healthy conscience from guilt-based scrupulosity?',
        a: 'Healthy conscience names a concrete wrong and settles after repair, whereas scrupulosity cycles endlessly through groundless doubts that resist reassurance.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-007', 'REF-T-008', 'REF-P-004', 'REF-P-013', 'REF-P-070', 'REF-I-001'],
  },

  // 11. M01.B05.C01.S01.A01 — المحاسبي
  'M01.B05.C01.S01.A01': {
    articleId: 'M01.B05.C01.S01.A01',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الشخصية: لماذا يُعدّ المحاسبي رائدًا في تشريح الباطن؟',
        headingEn: 'Framing the Figure: Why al-Muhasibi Pioneered Inner Self-Analysis',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل سيرة ومنهج الحارث بن أسد المحاسبي (المتوفى سنة مئتين وثلاث وأربعين هجرية)، أحد أبرز الرواد المسلمين في تحليل الدوافع الخفية وآفات النفس ومراقبة القصد في القرن الثالث الهجري. وقد نشأ في البصرة واستقر في بغداد في عصر ازدهرت فيه مدارس الحديث والفقه والكلام والزهد، ولُقِّب بالمحاسبي لعمق عنايته بمساءلة النفس قبل الفعل وبعده حتى لا تختلط النية الصالحة بطلب الشهرة أو المديح أو الترفع الخفي. وتنبع أهمية قراءته اليوم من أن آفات المظهر والمقارنة وطلب الإعجاب لم تغب، بل اتسعت أدواتها في عصر المنصات الرقمية. والسؤال المحوري هنا هو: كيف نُقدّر القيمة التاريخية والمنهجية لتراث المحاسبي دون أن نُسقط عليه مصطلحات علم النفس العيادي المعاصر بطريقة متكلفة، ودون أن نحرم القارئ المعاصر من بصائره الدقيقة في التمييز بين الصدق والرياء والتظاهر؟',
        bodyEn:
          'This entry profiles al-Harith al-Muhasibi (d. 243 AH / 857 CE), one of the earliest classical Muslim thinkers to map hidden motives, subtle ego defenses, and intentional discipline systematically in the third Islamic century. Born in Basra and active in Baghdad amid vibrant debates across hadith, law, theology, and ascetic ethics, he became known as “al-Muhasibi” for his rigorous practice of examining the self before and after action so outward piety would not quietly mask desires for fame, praise, or superiority. Reading him remains timely because performative display and image-seeking have only multiplied in the digital age. The core question asks how we can appreciate his historical originality honestly without anachronistically projecting modern clinical labels onto ninth-century Baghdad—or missing the enduring clarity of his observations on sincerity and self-deception.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل التراثي: «الرعاية لحقوق الله» ومدرسة تفتيش القصد',
        headingEn: 'Classical Foundation: Care for the Rights of God and Motive Scrutiny',
        epistemicTag: 'T',
        bodyAr:
          'استمدّ المحاسبي منهجه من الآيات القرآنية التي تراقب صدق السريرة مثل قوله تعالى في سورة الحشر (الآية الثامنة عشرة): ﴿وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ﴾، ومن الأحاديث الصحيحة في محاسبة القصد وتنقية العمل من الرياء والسمعة، كما صاغ مفهوم العقل بوصفه أداة تمييز بين الهوى العاجل ومصلحة العاقبة. وفي كتابه الشهير «الرعاية لحقوق الله»، قدّم حوارًا منهجيًا دقيقًا بين المعلم والسائل يفكّك فيه صور العُجب والحسد والرياء والغرور والحرص بطرق متتابعة تشبه تفكيك السلاسل السببية للأفكار: كيف يبدأ الدافع، وكيف تتقنّع الأنا بالعبادة أو العلم أو النصح، وكيف يُختبر الصدق حين يغيب المديح أو يظهر النقد، وما الوسائل العملية للرجوع دون قنوط. ومن الأمانة التاريخية الإشارة إلى أن عصر المحاسبي شهد أيضًا جدلًا فقهيًا وكلاميًا حول بعض طرائق الزهد والاستدلال، مما يؤكد أن إنتاجه يمثل اجتهادًا علميًا وروحيًا بشريًا عظيمًا يستفاد منه مع نقده ومراجعته لا كنص معصوم.',
        bodyEn:
          'Al-Muhasibi anchored his method in Quranic passages examining hidden sincerity—such as Surah al-Hashr (59:18) inviting each soul to inspect what it prepares for tomorrow—and in authentic prophetic teachings warning against ostentation and image-seeking, framing intellect as discernment separating fleeting impulse from enduring integrity. In his landmark treatise Care for the Rights of God (al-Ri’aya li-Huquq Allah), structured as a sustained teacher–student inquiry, he dissected self-conceit, envy, showmanship, and vanity as unfolding causal chains: how a motive first stirs, how the ego disguises itself inside virtue, learning, or advice, how sincerity reveals itself once applause disappears or criticism arrives, and how recovery proceeds without despair. Historical honesty also notes that his era included spirited scholarly debate over certain methods of asceticism and theology, underscoring that his work represents extraordinary human reflection to study critically rather than infallible doctrine.',
        citationIds: ['REF-T-001'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: موقع المحاسبي ضمن أدبيات علم النفس الإسلامي الحديث',
        headingEn: 'Psychological and Scientific Analysis: Al-Muhasibi in Modern Scholarship',
        epistemicTag: 'P',
        bodyAr:
          'رصدت أدبيات محكّمة حديثة في تأريخ علم النفس الإسلامي — مثل مراجعة عاطف حق عام ألفين وأربعة ونموذج روثمان وكويل عام ألفين وثمانية عشر في «دورية الدين والصحة» — المكانة البارزة لرواد أمثال المحاسبي وأبي زيد البلخي والغزالي في تطوير مفاهيم مبكرة عن الاستبطان الأخلاقي وتنظيم الانفعال وفهم علاقة القلب بالسلوك. وبالمقارنة العلمية الدقيقة، يتقاطع فحص الخواطر لدى المحاسبي وظيفيًا مع ما تدرسه المعرفة الحديثة تحت عنوان الوعي بما وراء المعرفة ومراقبة التحيزات الذاتية وفهم الدوافع الداخلية مقابل الدوافع الخارجية في القرار الأخلاقي. ومع ذلك يظل الفارق المنهجي صريحًا ولا يجوز طمسه: لم يجرِ المحاسبي تجارب مخبرية محكومة أو قياسات إحصائية، كما كان هدفه النهائي تزكية الإنسان أمام الله لا بناء تصنيف طبي للاضطرابات العقلية. وتنبّه الأدبيات النفسية أيضًا إلى حدّ تطبيقي مهم: التدقيق المفرط في النوايا دون رحمة قد يرهق أصحاب القلق أو الوسواس القهري أو الكمال المؤذي، ولذلك يحتاج التراث إلى قراءة متزنة تراعي الصحة النفسية وتفرّق بين التزكية الهادئة والمراقبة المَرَضية.',
        bodyEn:
          'Peer-reviewed historiography in contemporary Islamic psychology—including Rothman and Coyle’s 2018 conceptual framework in the Journal of Religion and Health alongside earlier historical overviews—credits pioneers like al-Muhasibi, al-Balkhi, and al-Ghazali with early, sophisticated accounts of introspection, moral accountability, and emotional regulation connecting inner intent to outward conduct. Functionally, al-Muhasibi’s scrutiny of passing motives resonates with modern concepts of metacognition, bias monitoring, and internal versus external motivation. Yet clear methodological differences must never be blurred: he did not run controlled laboratory experiments or statistical trials, and his horizon was ethical and spiritual integrity rather than medical nosology. Clinicians also note a vital practical boundary: relentless motive-policing without gentleness can aggravate anxiety, scrupulosity, or toxic perfectionism, so classical insights must be read alongside sound mental health awareness separating calm reflection from compulsive self-suspicion.',
        citationIds: ['REF-P-052'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: الاستفادة المتزنة من منهج المحاسبة',
        headingEn: 'Everyday Practical Application: Balanced Use of Self-Scrutiny',
        epistemicTag: 'I',
        bodyAr:
          'يستطيع القارئ المعاصر تطبيق روح منهج المحاسبي ببساطة في ثلاث لحظات فقط يوميًا دون إرهاق: وقفة قبل القرار المهم أو النشر الرقمي لسؤال الذات «ما الغاية الأهم هنا وهل أفعل هذا لو لم يرني أحد؟»، ووقفة قصيرة عند الشعور بالانزعاج من النقد لسؤال «هل غضبي للحق أم للصورة الشخصية؟»، ومراجعة مسائية من خمس دقائق تختم بالامتنان والتصحيح الهادئ لا بالقسوة وجلد الذات. ومن الأخطاء الشائعة قراءة كتب المحاسبي بعين خائفة تطالب الإنسان بنقاء ملائكي من كل خاطر عابر، فتقوده إلى الشك الدائم في كل عمل خير والانسحاب من المشاركة المجتمعية أو التعليم أو النصيحة بحجة الخوف من الرياء. وقد نصّ العقلاء والعلماء على أن ترك العمل النافع خوفًا من الناس يوقع في الوهم ذاته. أما متى نطلب المساعدة المتخصصة؟ فعندما يتحول تفتيش النوايا إلى تكرار قهري معطّل أو خوف مستمر يمنع الشخص من العمل والدراسة والعبادة الهادئة، حيث يتطلب الأمر إشراف مختص نفسي ومرشد شرعي متزن. وعلى صعيد القراءة المعاصرة، يستفيد الباحث والطالب من نصوص المحاسبي بصورة أعمق حين يربطها بسياقها التربوي واللغوي في القرن الثالث الهجري ثم يقارن مضامينها الوظيفية بما تطرحه أبحاث ما وراء المعرفة وتنظيم الدوافع الحديثة، مع حفظ الأمانة في عدم تحميل النص القديم مصطلحات مخبرية متأخرة أو اختزال تجربته الأخلاقية في تقنيات نفعية مجردة. كما يتأكد أن المحاسبة الصادقة في منهجه تُقاس بأثرها في التواضع والإنصاف وإصلاح العلاقة مع الخالق والخلق لا بكثرة الانشغال القلِق بالخواطر العابرة.',
        bodyEn:
          'Modern readers can borrow the wisdom of al-Muhasibi without exhaustion through three brief daily checkpoints: pausing before a weighty decision or public post to clarify primary motive (“Would I still do this quietly without applause?”), checking why criticism stings (defending truth or defending ego image?), and taking five calm evening minutes ending with gratitude and modest adjustment rather than harsh self-attack. A frequent mistake is reading classic ascetic texts through a fearful lens demanding angelic purity from every passing thought, which breeds paralysis and withdrawal from beneficial community service, teaching, or kindness out of fear of ostentation. Classical wisdom itself warns against abandoning good deeds merely because people might notice. Support from a qualified clinician—and, when helpful, a balanced religious counselor—becomes essential whenever motive-checking turns compulsive, blocking calm worship, study, work, or relationships. Contemporary students gain the richest insight from al-Muhasibi by reading his treatises inside their ninth-century ethical and linguistic setting before comparing functional parallels with modern metacognition and self-regulation research. Scholarly honesty avoids forcing later laboratory jargon onto classical prose or stripping moral depth into bare productivity tactics. True to his own teaching, the sound test of inner accountability remains its tangible fruit—humility, fairness, restraint from malice, and steady repair with God and people—rather than anxious over-scrutiny of fleeting thoughts.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'ألف المحاسبي كتابًا في العلاج النفسي السريري بالمفهوم الطبي الحديث.',
      'المحاسبة تعني البحث الدائم عن عيب خفي في كل فعل خير مهما بدا صادقًا.',
    ],
    misconceptionsEn: [
      'Al-Muhasibi authored a modern clinical psychotherapy manual.',
      'Self-accountability demands suspecting hidden corruption inside every good deed.',
    ],
    faqsAr: [
      {
        q: 'ما أبرز كتاب يُقرأ للتعرّف على منهج المحاسبي؟',
        a: 'كتاب «الرعاية لحقوق الله» مع الاستعانة بشرح معاصر متزن يفرق بين المحاسبة الهادئة والوسواس.',
      },
    ],
    faqsEn: [
      {
        q: 'Which classical text best introduces al-Muhasibi’s method?',
        a: 'Care for the Rights of God (al-Ri’aya li-Huquq Allah), ideally read with thoughtful guidance distinguishing calm reflection from scrupulosity.',
      },
    ],
    refIds: ['REF-T-001', 'REF-P-052', 'REF-I-001'],
  },

  // 12. M01.B05.C01.S01.A07 — إسهامات علماء المسلمين الآخرين
  'M01.B05.C01.S01.A07': {
    articleId: 'M01.B05.C01.S01.A07',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: خريطة أوسع من اسم واحد في التراث الإسلامي',
        headingEn: 'Framing the Topic: A Richer Map Than a Single Classical Name',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل اتساع الإسهام العلمي الإسلامي في فهم الإدراك والسلوك والانفعال والعمران البشري خارج دائرة الأسماء الأكثر شهرة كالغزالي وابن سينا، مثل أبي زيد البلخي والفارابي وابن الهيثم والراغب الأصفهاني وفخر الدين الرازي وابن خلدون وابن القيم وابن حزم وغيرهم. فاختزال قرون طويلة من التأليف والملاحظة عبر الأقاليم والبيئات في شخصية أو كتاب واحد يظلم التنوع المنهجي الذي جمع بين الطب والبصريات واللغة والأخلاق والاجتماع وتربية النفس. كما يضعف ذاكرة الطالب الثقافية حين يتصور أن دراسة الإنسان ظهرت فجأة في قرن واحد ومنطقة واحدة. والسؤال المركزي هنا: ما السمات المشتركة لهذه الإسهامات المتنوعة، وكيف نستفيد منها بأمانة علمية تتجنب كلًا من التبخيس الجائر والتضخيم التاريخي؟ وتظل الحدود واضحة: المقال مسح تحليلي يفتح الأبواب لدراسة كل عالم في موضعه المفصل. وتكتسب قراءة هذه الإسهامات المتعددة أهميتها الكبرى في تصحيح النظرة الاختزالية التي تفترض انقطاع التاريخ الإنساني قبل العصر الحديث، وتمنح الباحث المتوازن قدرةً على الاستلهام المنهجي دون مبالغة.',
        bodyEn:
          'This overview widens the lens beyond the best-known names of classical Islamic thought—such as al-Ghazali and Ibn Sina—to recognize the breadth of contributions by scholars including al-Balkhi, al-Farabi, Ibn al-Haytham, al-Raghib al-Isfahani, Fakhr al-Din al-Razi, Ibn Khaldun, Ibn al-Qayyim, and Ibn Hazm. Compressing centuries of medicine, optics, philology, ethics, sociology, and moral psychology across diverse regions into a single figure obscures a rich methodological heritage. It also distorts historical awareness by implying systematic study of human nature erupted suddenly inside one century and continent. The guiding question asks what themes unite these varied works and how modern readers can honor them accurately—resisting both erasure and inflated anachronistic praise. Clear scope frames this as an analytical map opening toward deeper individual profiles. Reading these diverse contributions carefully also corrects the reductive assumption that serious reflection on human behavior began only in modern laboratories, giving thoughtful students a grounded sense of intellectual continuity without romantic exaggeration.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل التراثي: تكامل البصريات والأخلاق والاجتماع وتزكية النفس',
        headingEn: 'Classical Foundation: Optics, Ethics, Social Order, and Moral Care',
        epistemicTag: 'T',
        bodyAr:
          'تكشف النصوص التراثية المتعددة عن تفاعل غني بين العلوم العقلية والتجريبية والنقلية؛ ففي الفلسفة والمدنية تناول الفارابي حاجات الإنسان الاجتماعية وتكوين العادات والفضائل داخل المجتمع والتربية، وفي البصريات وضع ابن الهيثم في «المناظر» أساسًا تجريبيًا دقيقًا لدراسة الإدراك البصري والخداعات الحسية وربطها بحكم العقل. وفي الاجتماع والتاريخ قدّم ابن خلدون في «المقدمة» قراءة رائدة لأثر البيئة والمناخ والمعاش والعمران والعصبية في طباع البشر وتقلباتهم، بينما وسّع ابن القيم في «مدارج السالكين» التحليل الدقيق للحالات الوجدانية والأخلاقية وتدرّج التغيير الداخلي. كما اشتغل كل من الرازي في «تفسيره» وتصانيفه الكلامية في قضايا الإدراك والانفعال، وتناول ابن حزم طباع المحبة والغيرة والصداقة من واقع ملاحظة إنسانية حية، في حين صان علماء الموسوعات واللغة الفروق الدلالية الدقيقة لألفاظ النفس. ويعلمنا التثبت المنهجي عدم دمج هذه الاتجاهات المختلفة في قالب واحد متجانس، لأن لكل عالم حقله وأدواته وقرنه التاريخي ودرجة اعتماده على النقل أو الملاحظة أو البرهان.',
        bodyEn:
          'Primary texts reveal lively cross-fertilization across medical, experimental, linguistic, and ethical disciplines. Al-Farabi explored human social interdependence and habit formation within civic life and education, while Ibn al-Haytham grounded visual perception and optical illusions in disciplined experimentation inside his Book of Optics. Centuries later, Ibn Khaldun’s Muqaddimah pioneered ecological and sociological analysis of how climate, livelihood, and group solidarity mold temperament, custom, and institutional rise or decline. Alongside them, Ibn al-Qayyim mapped emotional and ethical states with acute prose in Stations of the Seekers, while thinkers such as Ibn Hazm examined affection, jealousy, and friendship through candid human observation, al-Razi probed reason and desire, and encyclopedic scholars preserved precise semantic distinctions across soul vocabulary. Careful scholarship refuses to flatten these voices into one uniform school, respecting each author’s century, method, and evidentiary standards.',
        citationIds: ['REF-T-012', 'REF-T-013', 'REF-T-014', 'REF-T-015', 'REF-T-016', 'REF-T-018'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: قراءة محكّمة لإسهامات الأوائل وحدود المقارنة',
        headingEn: 'Psychological and Scientific Analysis: Peer-Reviewed Reappraisal and Limits',
        epistemicTag: 'P',
        bodyAr:
          'بدأت الدوريات النفسية المحكّمة في العقود الأخيرة توثيق هذا التراث بعناية ومنهجية أوضح، كما يظهر في دراستي رانية عواد وعلي حول كتاب «مصالح الأبدان والأنفس» لأبي زيد البلخي — المنشورتين في «دورية الاضطرابات العاطفية» عام ألفين وخمسة عشر و«دورية اضطرابات القلق» عام ألفين وستة عشر — واللتين أبرزتا تمييز البلخي المبكر بين الأعراض الجسدية والنفسية وتصنيفه للوسواس والرهاب وتوصيته بالوقاية المعرفية وإعادة التأهيل التدريجي قبل قرون طويلة من التدوين الحديث. كما توثّق الدراسات المقارنة قيمة ملاحظات ابن خلدون في أثر الضغوط الاجتماعية في الشخصية وقيمة نقد ابن الهيثم للانطباعات البصرية. غير أن الأمانة العلمية توجب التمييز الواضح بين «السبق المفاهيمي والوصفي» وبين «الاختبار العيادي الحديث»: فالباحث المعاصر يشهد بدقة الملاحظة التراثية دون أن يزعم أن المؤلف القديم أجرى تجارب سريرية عشوائية أو تحليلات إحصائية أو وصف عقاقير عصبية معيارية، ودون أن يستغني بما ورد في كتب القرون الوسطى عن نتائج الطب النفسي المعاصر.',
        bodyEn:
          'Modern peer-reviewed journals have begun re-examining this legacy with greater rigor. Notably, Awaad and Ali analyzed Abu Zayd al-Balkhi’s ninth-century treatise Sustenance of the Body and Soul—published in the Journal of Affective Disorders (2015) and Journal of Anxiety Disorders (2016)—documenting his remarkably early differentiation between somatic and psychological distress, obsessional patterns, and phobic avoidance, alongside preventive cognitive care and gradual coping centuries before modern manuals. Comparative scholarship similarly highlights Ibn Khaldun’s sociological insight into collective temperament and Ibn al-Haytham’s critique of perceptual error. Yet sound scholarly honesty distinguishes conceptual precedence from modern clinical validation: admiring acute historical description never means claiming classical scholars conducted randomized controlled trials, statistical modeling, neurochemical assays, or modern diagnostic standardization—nor does it permit replacing contemporary evidence-based care with historical texts.',
        citationIds: ['REF-P-050', 'REF-P-051'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: كيف يقرأ الطالب والمثقف هذا التراث بوعي؟',
        headingEn: 'Everyday Practical Application: Reading Classical Insights Wisely',
        epistemicTag: 'I',
        bodyAr:
          'للانتفاع السليم بتراث علماء المسلمين في فهم النفس والإنسان، يحتاج القارئ والطالب والمعلم إلى أربع قواعد عملية: أولًا قراءة كل مؤلف داخل سياقه الزمني والطبي والثقافي بدل اقتطاع جمل من سياقها، وثانيًا تقدير الملاحظات الدقيقة المتصلة بالعادات والطباع والتربية والحزن والتوازن الاجتماعي، وثالثًا تجنب استخدام اسم عالم تراثي كحجة تبطل بها العلاجات الطبية الحديثة أو التشخيصات المختصة، ورابعًا ربط المعرفة التاريخية بحاجات الإنسان المعاصر من تعليم وحوار ورحمة وتواضع علمي. كما ينبغي للباحثين الشباب التحقق من نسبة الاقتباسات إلى نسخ محققة موثوقة بدل تناقل مقاطع مبتورة عبر وسائل التواصل الاجتماعي لا أصل لها في كتب التراث، وتجنب الجزم بوجود «سبق علمي كامل» في أمور لم يختبرها العصر القديم. وعندما يبحث القارئ عن مساعدة لحالة نفسية أو اضطراب عصبي حالي، يبقى المختص المرخّص والدليل السريري المعاصر المرجع العملي الأول والأأمن. ويقدّم هذا التنوع التراثي درسًا منهجيًا مهمًا لطلاب العلم والباحثين المعاصرين: فالفهم الرصين للإنسان لم يتشكل يومًا في حقل واحد معزول، بل من تقاطع الطب والملاحظة السلوكية والفقه والأخلاق والاجتماع واللغة. وعند مراجعة أي نص تراثي اليوم يجدر التثبت من طبعته المحقّقة، ونسبة الفكرة إلى قائلها بدقة، وتفريق البصيرة التاريخية القيّمة عن النظريات الطبية القديمة التي تجاوزها العلم التجريبي الحديث، حتى يبقى تقدير التراث قائمًا على الوعي والنقد الشريف لا على المبالغة أو التعميم.',
        bodyEn:
          'Students, educators, and general readers draw the richest value from classical Islamic scholarship on the mind by following four habits: locating each author inside their historical and medical context rather than clipping isolated lines, appreciating enduring observations on habit, upbringing, grief, and social cohesion, refusing to weaponize historical names against modern evidence-based medicine, and connecting heritage to present challenges of education, dialogue, and compassion. Young researchers also serve truth by verifying quotations against reliable critical editions instead of circulating unsourced social-media memes or claiming complete modern equivalence for pre-modern concepts. When facing an active psychological or neurological concern today, licensed clinicians and current clinical evidence remain the essential first line of safe care. This diverse scholarly lineage leaves contemporary students a timeless methodological lesson: nuanced understanding of human nature never grew inside one isolated silo, but emerged where medicine, behavioral observation, ethics, law, sociology, and language intersected. Responsible engagement today verifies edited editions, attributes ideas accurately, and cleanly separates enduring conceptual insight from outdated humoral or pre-experimental notions surpassed by modern science. Honoring classical Muslim thinkers most faithfully means reading them with rigorous appreciation and candid critique rather than sweeping claims or romantic nostalgia.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اكتفى التراث الإسلامي بعلوم الفقه والتفسير ولم ينشغل بظواهر الإدراك والسلوك.',
      'تُغني المؤلفات التراثية عن الطب النفسي الحديث وتجارب التحقق العشوائي.',
    ],
    misconceptionsEn: [
      'Classical Islamic scholarship ignored perception, emotion, and social behavior.',
      'Historical treatises can replace contemporary psychiatric diagnosis and randomized trials.',
    ],
    faqsAr: [
      {
        q: 'هل يُقصد بعلم النفس الإسلامي استبدال العلم الحديث بالتراث وحده؟',
        a: 'لا، بل قراءة نقدية متكاملة تجمع بين أمانة النصوص والتراث وبين أدق ما تثبته الدراسات التجريبية والسريرية الحديثة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does Islamic psychology aim to replace modern science with classical books?',
        a: 'No; it pursues critical integration honoring both ethical-heritage insights and rigorous contemporary empirical and clinical evidence.',
      },
    ],
    refIds: ['REF-T-012', 'REF-T-013', 'REF-T-014', 'REF-T-015', 'REF-T-016', 'REF-T-018', 'REF-P-050', 'REF-P-051', 'REF-I-001'],
  },

  // 13. M01.B05.C01.S01.A08 — تطور علم النفس الحديث
  'M01.B05.C01.S01.A08': {
    articleId: 'M01.B05.C01.S01.A08',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: علم النفس الحديث كتاريخ حيّ من المدارس والتصحيح الذاتي',
        headingEn: 'Framing the Topic: Modern Psychology as an Evolving History of Self-Correction',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل المسار التاريخي لتطور علم النفس الحديث منذ استقلاله التجريبي في أواخر القرن التاسع عشر حتى ظهور العلوم المعرفية والعصبية والعلاجات المبنية على الدليل اليوم. وغالبًا ما يُختزل هذا التاريخ الطويل في صورتين مخلّتين: صورة ترفضه جملةً بدعوى أنه مادي أو غريب عن القيم الدينية والخصوصية الثقافية، وصورة تتلقاه كحقيقة جامدة نهائية لا تقبل المراجعة أو النقد. والحقيقة أن قوة العلم الحديث لا تكمن في عصمة نظرياته المبكرة، بل في قدرته على اختبار فرضياته ومراجعة أخطائه مع تطور أدوات القياس واتساع العينات البشرية. والسؤال المحوري هنا هو: كيف نُكوّن وعيًا نقديًا متزنًا بهذه المدارس المختلفة حتى ننتفع بأفضل ما أنتجته من وسائل فهم وعلاج دون ابتلاع افتراضاتها الفلسفية غير المبرهنة؟ ويشكّل تتبّع هذا التدرج التاريخي خطوة أساسية لتقدير الفروق الدقيقة بين النظرية الفلسفية والبيّنة التجريبية القابلة للتكرار، حتى يختار القارئ أدواته المعرفية بوعي وإنصاف في عالم مزدحم بالادعاءات.',
        bodyEn:
          'This entry traces the evolution of modern psychology from its late-nineteenth-century experimental roots through cognitive neuroscience and today’s evidence-based therapies. Public discussion frequently compresses that long trajectory into two distorted caricatures: total rejection dismissing the discipline as hostile to faith, morality, and local culture, or uncritical reverence treating every popular theory as final, settled truth. In reality, modern psychology’s strength lies not in infallibility of early claims, but in testable hypotheses and continual self-correction as measurement sharpens and human samples broaden. The core question asks how thoughtful readers can develop balanced critical literacy across major psychological schools—reaping validated clinical and educational benefits while distinguishing durable evidence from unproven philosophical assumptions layered onto the science. Tracing that historical arc equips thoughtful readers to distinguish philosophical schools, early speculative models, and replicated empirical evidence—encouraging sober, fair-minded discernment across a modern landscape crowded with sweeping psychological claims and competing popular slogans.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'الضابط المنهجي والأخلاقي: الحكمة ضالة المؤمن مع الأمانة والنقد',
        headingEn: 'Ethical and Methodological Lens: Receiving Beneficial Knowledge With Discernment',
        epistemicTag: 'I',
        bodyAr:
          'ينطلق المنهج الإسلامي المتزن تجاه العلوم الإنسانية الحديثة من قاعدة النفع والتثبت والعدل: قبول كل نتيجة تجريبية صحيحة نافعة للإنسان بغض النظر عن مصدرها الجغرافي أو الثقافي، مع التمييز الصارم بين الملاحظة العلمية القابلة للقياس والتكرار وبين الفلسفة المادية أو النسبية الأخلاقية التي قد تُقحَم على تفسيرها. ومن الأمانة المنهجية كذلك ألا يُسخَّر النص الشرعي لإثبات مدرسة نفسية بعينها ولا يُهاجم طبيب أو معالج نفسي لأن أدواته تطورت عبر تجارب دولية متنوعة. وتوضح أطر التكامل المعاصرة في موسوعتنا أن كرامة الإنسان والرحمة والعدل وحفظ الحرية المسؤولة هي البوصلة الأخلاقية التي ترشد توظيف كل أداة نفسية دون تسرّع في الرفض أو ذوبان أعمى. كما يلزم الوعي بأن تاريخ علم النفس نفسه مرّ بمحطات سادتها نظريات ضعيفة أو متحيزة قبل أن تصححها الأبحاث الأوسع.',
        bodyEn:
          'A balanced Islamic outlook toward modern behavioral science rests on usefulness, verification, and fairness: welcoming sound, beneficial empirical findings regardless of geographic or cultural origin while clearly separating measurable, replicable results from optional materialist or relativist philosophies sometimes layered over them. Honesty also forbids recruiting scripture to endorse a passing therapeutic school or dismissing dedicated clinicians solely because their discipline grew through international collaboration. Ethical orientation—centered on human dignity, mercy, justice, and responsible agency—guides how clinical tools serve real people without reactive rejection or uncritical surrender. Historical awareness adds humility, reminding us that modern psychology itself repeatedly discarded flawed, narrow, or biased early theories as broader evidence accumulated.',
        citationIds: ['REF-E-001', 'REF-I-001'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل التاريخي والعلمي: من البنيوية والتحليل النفسي إلى العلاج المبني على الدليل',
        headingEn: 'Historical and Scientific Analysis: From Early Schools to Evidence-Based Care',
        epistemicTag: 'P',
        bodyAr:
          'يتتبع كتاب شولتز وشولتز «تاريخ علم النفس الحديث» محطات التحول الكبرى التي شكلت المجال: من الوظيفية وتأسيس ويليام جيمس عام ألف وثمانمائة وتسعين لدراسة تيار الوعي وتكيف الإنسان مع بيئته، مرورًا بالتحليل النفسي لفرويد الذي لفت النظر إلى الصراعات الدفينة وتأثير الطفولة المبكرة مع ضعف قابليته للاختبار التجريبي، إلى السلوكية لدى واطسون وسكينر التي أخضعت التعلم للملاحظة المخبرية الدقيقة لكنها ضيّقت النظر إلى المثير والاستجابة وأهملت الداخل الواعي. ثم أعادت الثورة المعرفية ومراحل النمو لدى بياجيه وفيغوتسكي وكولبرغ الاعتبار للتفكير واللغة والسياق الثقافي والاجتماعي، في حين وسّعت المدرسة الإنسانية لدى ماسلو وروجرز الاهتمام بالمعنى والنمو والتعاطف العلاجي، ورسّخت نماذج باندورا فكرة التعلم الاجتماعي والقدوة. وفي المرحلة الراهنة، تتصدر العلاجات المبنية على الدليل مثل العلاج المعرفي السلوكي الذي طوّره بيك ودراسات التحليل التلوي، إلى جانب العلاج بالقبول والالتزام، مع تقنين التصنيفات السريرية واختبار الفاعلية بمجموعات مقارنة. وتظل حدود المعرفة واضحة: فكثير من الدراسات المبكرة اعتمدت على عينات جامعية غربية ضيقة، وما زال البحث المعاصر يجتهد لتحسين التكرارية والتنوع الثقافي العالمي.',
        bodyEn:
          'Schultz and Schultz’s History of Modern Psychology maps the major paradigm shifts defining the field: from William James’s 1890 functionalist study of conscious flow and adaptation, through Freudian psychoanalysis—which drew attention to inner conflict and early childhood yet proved hard to falsify experimentally—to Watson and Skinner’s behaviorism, which brought rigorous observation of learning while narrowing focus to stimulus–response links. Later, the cognitive revolution alongside developmental pioneers such as Piaget, Vygotsky, and Kohlberg restored mind, language, meaning, and culture to center stage; humanistic thinkers like Maslow and Rogers emphasized growth and empathic warmth; and Bandura illuminated observational social learning and modeling. Today, evidence-based approaches—including cognitive behavioral therapy developed by Beck and contemporary acceptance-based and clinical frameworks—dominate outcome testing through randomized trials and meta-analyses. Yet limits remain transparent: many historic studies drew heavily on narrow Western student samples, driving ongoing reforms around replication and global cultural representation.',
        citationIds: [
          'REF-P-003',
          'REF-P-007',
          'REF-P-010',
          'REF-P-011',
          'REF-P-012',
          'REF-P-013',
          'REF-P-014',
          'REF-P-015',
          'REF-P-016',
          'REF-P-017',
        ],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: اختيار الممارسة الموثوقة وتجنّب الشعارات السريعة',
        headingEn: 'Everyday Practical Application: Choosing Validated Support Over Slogans',
        epistemicTag: 'I',
        bodyAr:
          'يساعد فهم هذا التطور القارئ العادي وولي الأمر وصاحب القرار على تقييم أي كتاب أو برنامج أو دورة تطوير ذات بموضوعية عملية: هل يستند المتحدث إلى مراجعات علمية حديثة وتجارب محكمة أم يقتبس مدرسة مهجورة منذ قرن كأنها الحقيقة الوحيدة؟ وهل يوضح حدود الطريقة ومن لا تناسبهم أم يعد بحل سحري فوري لكل مشكلة نفسية أو أسرية؟ وفي الأسرة والتعليم والعمل، يمكن دمج مفاهيم التعلم الإيجابي والقدوة والتعاطف والمراجعة المعرفية الهادئة ضمن ثقافة قائمة على القيم والمسؤولية. ومن الأخطاء الشائعة تعميم نظرية واحدة — كالتفسير الغريزي الصارم أو الحتمية البيئية — على كل مشكلة إنسانية معقدة، أو اللجوء إلى مدربين غير مؤهلين لحالات مرضية تتطلب طبيبًا أو معالجًا مرخصًا. وعند ظهور معاناة نفسية مستمرة أو أزمات حادة، يبقى السؤال عن المؤهل العلمي والدليل العلاجي والالتزام الأخلاقي خير حماية للمستفيد وأسرته. ويساعد هذا الوعي التاريخي القارئ غير المتخصص على تقييم الأخبار النفسية والنظريات المتداولة بعقل ناقد متوازن: فلا ينبهر بكل مصطلح جديد لمجرد حداثته أو انتشاره الإعلامي، ولا يرفض النتائج المخبرية والسريرية المحكّمة بدعوى اختلاف المدارس. فالمدارس التاريخية أسهمت بأسئلة ومفاهيم نافعة رغم قصور بعض افتراضاتها الفلسفية أو محدودية عيناتها الأولى، والبحث المعاصر الرصين يتقدم بالتكرار والمراجعة والتكييف الثقافي المسؤول، مما يدفع نحو قراءة تدرّجية متأنية تحفظ للإنسان كرامته وتضع العلم التجريبي في موضعه الصحيح.',
        bodyEn:
          'Knowing psychology’s evolution helps ordinary readers, parents, and leaders evaluate books, workshops, and advice thoughtfully: does the speaker cite current, replicated evidence or treat a century-old theory as unchallenged dogma? Do they admit who a method helps and where it falls short, or promise instant cures for complex human struggles? At home, in schools, and at work, validated insights on learning, modeling, empathy, and cognitive reframing integrate naturally with ethical responsibility. Common mistakes include stretching one framework—whether strict instinct determinism or pure environmental conditioning—to explain every human struggle, or hiring uncertified coaches for conditions needing licensed clinical care. When persistent distress strikes, checking credentials, empirical grounding, and professional ethics protects patients and families best. Historical literacy equips general readers to weigh trending psychology headlines with calm discernment—neither dazzled by every fashionable buzzword nor dismissive of replicated clinical evidence because schools once disagreed. Each historical movement surfaced genuine questions and tools alongside philosophical blind spots and limited early samples; mature modern science progresses through replication, methodological critique, and careful cross-cultural adaptation. Holding that balanced timeline encourages patient, critical reading that respects human dignity while placing empirical psychology firmly inside its rightful scope and verified limits. Such discipline protects modern readers against oversimplified claims while honoring genuine cumulative scientific progress.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'علم النفس الحديث كله يقوم على نظرية فرويد القديمة دون تغيير.',
      'المدارس النفسية تتناقض كلها بالكامل فلا يمكن الاستفادة من أي نتيجة ثابتة.',
    ],
    misconceptionsEn: [
      'Modern psychology still rests unchanged on early Freudian theory.',
      'Because schools disagree historically, no reliable empirical knowledge exists.',
    ],
    faqsAr: [
      {
        q: 'ما أبرز فرق بين النظريات المبكرة وبين علم النفس المبني على الدليل اليوم؟',
        a: 'العلاج والبحث اليوم يشترطان قياسًا واضحًا ومقارنة تجريبية وإفصاحًا عن الحدود، مع مراجعة مستمرة للأخطاء.',
      },
    ],
    faqsEn: [
      {
        q: 'What most distinguishes early grand theories from evidence-based psychology today?',
        a: 'Current standards prioritize transparent measurement, controlled outcome testing, candid limits, and continual replication.',
      },
    ],
    refIds: [
      'REF-P-003',
      'REF-P-007',
      'REF-P-010',
      'REF-P-011',
      'REF-P-012',
      'REF-P-013',
      'REF-P-014',
      'REF-P-015',
      'REF-P-016',
      'REF-P-017',
      'REF-E-001',
      'REF-I-001',
    ],
  },
};
