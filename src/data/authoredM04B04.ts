import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 16 — Volume IV, Book 4 (M04.B04): علم النفس التعليمي
 * (Educational Psychology)
 *
 * All 9 immutable topics inside M04.B04.C01.S01 (A01–A09):
 *   - 3 Encyclopedic Research entries: A01, A07, A08
 *   - 6 Analytical Study entries: A02, A03, A04, A05, A06, A09
 *
 * Strict standards:
 *   - Pure Arabic prose (RTL, Arabic-Indic numerals, zero Latin tokens, zero raw IDs/tags).
 *   - Independent idiomatic English prose (LTR, zero Arabic leaks).
 *   - Learner dignity first: exam scores never measure human worth; no shaming, no self-diagnosis.
 *   - Strict non-duplication with M01.B04 (general cognition) and M04.B01–B03 (lifespan, child, youth).
 *   - Zero fabricated verses, hadith numbers, studies, statistics, or print pages.
 *   - Internal editorial publication only; human specialist review remains NOT STARTED.
 */
export const AUTHORED_M04_B04: Record<string, FullArticleContent> = {
  'M04.B04.C01.S01.A01': {
    articleId: 'M04.B04.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-026', 'WRK-027', 'WRK-031', 'WRK-017'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة عشرة (بحث موسوعي): يعرض مفهوم التعلم ومقارنة الأطر السلوكية والمعرفية والبنائية والاجتماعية مع التدرج التراثي عند ابن خلدون والتعلم المستمر، دون تكرار مبحث التعلم المبكر في الكتاب الثاني.',
    editorialNoteEn:
      'Phase 16 authoring (encyclopedic research): compares behavioral, cognitive, constructivist, social-cognitive, and sociocultural accounts of learning alongside Ibn Khaldun’s graded pedagogy and lifelong learning, distinct from Book 2’s early-childhood learning entry.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية ومعرفية بشرية مستقلة حول حدود مقارنة نظريات التعلم الحديثة والتأصيل التراثي عند ابن خلدون',
      'مطابقة طبعات وصفحات المراجع المصنفة قيد التحقق الجزئي (بياجيه وفيغوتسكي وباندورا وابن خلدون)',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and epistemic reviews of comparing modern learning theories with Ibn Khaldun’s pedagogy',
      'Manual print-edition and page verification for partially verified sources (Piaget, Vygotsky, Bandura, and Ibn Khaldun)',
    ],
    sections: [
      {
        key: 'what_learning_is',
        headingAr: 'ما الذي يعنيه أن يتعلّم الإنسان فعلًا؟',
        headingEn: 'What It Actually Means to Learn',
        epistemicTag: 'P',
        bodyAr:
          'كثيرًا ما يُختزل التعلم في مشهد واحد ضيّق: استظهار سطور قبل الاختبار، ثم تلاشيها بعد أيام قليلة. غير أن علم النفس التعليمي ينظر إلى التعلم بوصفه تغيّرًا مستقرًا نسبيًا في الفهم أو المهارة أو التقدير أو القدرة على التصرف، ينشأ عن الخبرة والممارسة والتأمل، ويُمكّن الإنسان من نقل ما عرفه إلى مواقف جديدة لم يرَها من قبل.\n\nوبهذا المعيار لا يُعدّ الترديد الآلي وحده تعلمًا راسخًا، ولا يُقاس النضج المعرفي بسرعة الإجابة تحت التوتر فحسب؛ بل يتجلّى التعلم العميق حين تتعدّل خريطة المتعلم الداخلية للعالم، فيفهم السبب وراء القاعدة، ويستطيع أن يشرحها بلُغته، ويطبّقها حيث تقتضي الحاجة، ويراجعها حين يظهر دليل جديد.',
        bodyEn:
          'Learning is often narrowed to a single cramped scene: memorizing lines before an exam and watching them evaporate a week later. Educational psychology takes a broader, sturdier view: learning is a relatively enduring shift in understanding, skill, judgment, or readiness to act that grows through experience, practice, and reflection—and transfers to situations the learner has never encountered word for word.\n\nBy that measure, bare repetition is not deep learning, and rapid answers under pressure do not capture intellectual maturity. Genuine learning reshapes the learner’s mental map: grasping why a principle holds, explaining it in one’s own words, applying it where it belongs, and revising it calmly when stronger evidence arrives.',
        citationIds: ['REF-P-004', 'REF-P-007'],
      },
      {
        key: 'comparing_frameworks',
        headingAr: 'مقارنة نقدية للأطر المفسِّرة للتعلم وحدود كل إطار',
        headingEn: 'Comparing Major Learning Frameworks and Their Limits',
        epistemicTag: 'P',
        bodyAr:
          'لم ينجح نموذج واحد في تفسير كل ما يحدث في عقل المتعلم وبيئته، بل أضاء كل تيار جانبًا مهمًا وترك جوانب أخرى خارج عدسته. لذلك يُستفاد من مقارنة النماذج بعين نقدية متزنة بدل التعصب لنظرية واحدة أو جمع شعارات متنافرة بلا ضابط.',
        bodyEn:
          'No single theory captures everything happening inside a learner’s mind and classroom. Each major tradition illuminated one vital layer while leaving others in shadow. Sound educational judgment compares their strengths and blind spots instead of turning any single model into dogma.',
        bulletsAr: [
          'المنظور السلوكي: أضاء دور الممارسة والتغذية الراجعة والعواقب المباشرة في ترسيخ العادات والمهارات الظاهرة، لكنه يقصر حين يتجاهل الفهم الداخلي والمعنى والقيم.',
          'المنظور المعرفي: أبرز كيفية تنظيم المعلومات وربط المعرفة الجديدة بالخبرات السابقة وبناء المخططات الذهنية، لكنه قد يُغفل أثر العاطفة والبيئة الاجتماعية إن فُصل عنهما.',
          'المنظور البنائي (بياجيه): شدد على أن المتعلم يبني المعنى بنشاط ولا يُصبّ فيه المعنى صبًا؛ وحدوده تظهر حين يُحوَّل إلى فرضية مراحل عمرية جامدة أو يُترك المتعلم بلا توجيه كافٍ.',
          'المنظور الاجتماعي الثقافي (فيغوتسكي): أوضح أن اللغة والحوار والدعم المتدرج من الراشد أو الأقران تفتح أفق القدرات القريبة؛ غير أن تطبيقه يقتضي مراعاة اختلاف الموارد والبيئات الثقافية.',
          'النظرية المعرفية الاجتماعية (باندورا): أبرزت التعلم بالملاحظة والقدوة وتأثير الإيمان بالكفاءة الذاتية، مع ضرورة التمييز بين القدوة الملهمة والمقارنة الضاغطة.',
        ],
        bulletsEn: [
          'Behavioral perspective: clarified how structured practice, feedback, and consequences shape observable habits and fluency, yet falls short when it ignores inner meaning, reflection, and purpose.',
          'Cognitive perspective: illuminated how minds organize information, integrate prior knowledge, and build mental schemas, though it risks sounding overly mechanical if detached from emotion and belonging.',
          'Constructivist perspective (Piaget): emphasized that learners actively build understanding rather than soaking it up passively; its limits appear when developmental stages are treated as rigid deadlines or learners are left without guidance.',
          'Sociocultural perspective (Vygotsky): showed how language, dialogue, and guided scaffolding expand what a learner can achieve next, while reminding educators to adapt to cultural realities and available support.',
          'Social-cognitive perspective (Bandura): highlighted observational learning, modeling, and self-efficacy, while warning not to confuse inspiring examples with shaming comparisons.',
        ],
        citationIds: ['REF-P-004', 'REF-P-007', 'REF-P-013', 'REF-P-014', 'REF-P-017'],
      },
      {
        key: 'lifelong_and_heritage',
        headingAr: 'التدرّج المعرفي والتعلم المستمر مدى الحياة',
        headingEn: 'Graded Mastery and Lifelong Self-Directed Learning',
        epistemicTag: 'T',
        bodyAr:
          'سبق ابن خلدون في مقدمته إلى ملاحظة تربوية لافتة في دقة بنائها: أن إلقاء المسائل المعقّدة دفعةً واحدةً على المبتدئ يُرهقه ويدفعه إلى النفور، وأن التعليم الراسخ يتدرّج عبر جولات متعاقبة تبدأ بالإجمال الواضح، ثم تتوسع بالتفصيل وتحلّ العقد والإشكالات، حتى تثبت الملكة العلمية في نفس المتعلم.\n\nويتلاقى هذا الفهم مع قيمة الاستمرارية في طلب العلم، إذ تشير آيات قرآنية مثل مطلع سورة العلق وسورة طه إلى مكانة القراءة والتدرج في الاستزادة من العلم دون ادّعاء بأنها بديل عن أبحاث علم النفس التربوي. وعندما يتدرّب المتعلم على التخطيط لوقته، واختبار فهمه، ومراجعة أخطائه بهدوء، وطلب المساعدة حين يتعثر، ينتقل من متلقٍّ ينتظر من يلقّنه إلى متعلم مستقل يمتلك أدوات النماء طوال العمر.',
        bodyEn:
          'Centuries before modern curriculum design, Ibn Khaldun observed in his Muqaddimah that overwhelming beginners with dense abstractions drives them away from study. Durable mastery, he argued, unfolds in thoughtful passes: an accessible big picture first, careful elaboration second, and patient engagement with subtle questions until true intellectual habit takes root.\n\nThat gradualism resonates with Islamic respect for ongoing learning—evoked in Surah Al-Alaq and Surah Ta-Ha without treating revelation as a substitute for empirical educational research. As learners practice pacing themselves, testing their own comprehension, examining errors calmly, and seeking help when stuck, they shift from passive recipients awaiting instructions into independent lifelong learners.',
        citationIds: ['REF-T-014', 'REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'limits_and_ethics',
        headingAr: 'حدود النظريات وصون كرامة المتعلم',
        headingEn: 'Epistemic Limits and Protecting Learner Dignity',
        epistemicTag: 'I',
        bodyAr:
          'تُقدّم علوم التعلم نماذج تفسيرية قابلة للتطوير والمراجعة، ولا تمنح وصفة سحرية تصلح لكل قاعة درس أو لكل عقل بشري. ولهذا يقتضي الصدق العلمي والإنصاف التربوي التواضع أمام الفروق بين البيئات، والاعتراف بأن النجاح الدراسي لا يتوقف على القدرة الفردية وحدها، بل تتداخل فيه جودة التعليم، والصحة النفسية، والاستقرار الأسري، والموارد المتاحة.\n\nفالمتعلم ليس وعاءً يُحشى ولا رقمًا يُرتَّب على لوحة، بل إنسان كريم يتعلّم ليفهم نفسه وبيئته ويخدم مجتمعه بصدق ومسؤولية. ومن ثمّ تكون أفضل علامات التعليم الناجح أن يترك في المتعلم شغفًا ناضجًا بالبحث، وقدرةً على التمييز، ورفقًا بنفسه وبالآخرين حين يخطئون في طريق التعلم.',
        bodyEn:
          'Learning sciences offer revisable explanatory frameworks rather than a single magic formula for every classroom or mind. Intellectual honesty therefore calls for humility across cultural and resource settings, acknowledging that academic outcomes never reflect raw individual effort alone; teaching quality, sleep, family stability, emotional safety, and access to tools all play decisive roles.\n\nA learner is neither a jar to be stuffed nor a rank on a leaderboard, but a dignified human being acquiring insight to act responsibly in the world. The truest mark of sound education is leaving the learner curious, discerning, humble before limits, and gentle toward mistakes along the road.',
        citationIds: ['REF-P-006', 'REF-P-009', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اختزال التعلم في الحفظ السريع والنجاح في الاختبار الكتابي وحده.',
      'الظن بأن نظرية تعلم واحدة تفسّر كل المواد وكل الأعمار وكل البيئات التعليمية.',
      'مساواة صمت الصف ورهبة المتعلمين بجودة الفهم وعمق الاستيعاب.',
      'اعتبار القراءة المستقلة بديلًا كاملًا عن الإرشاد التربوي أو التقييم المتخصص عند التعثر المزمن.',
    ],
    misconceptionsEn: [
      'Reducing learning to rapid memorization and written exam scores alone.',
      'Assuming a single learning theory fully explains every subject, age, and cultural setting.',
      'Equating a silent, fearful classroom with deep comprehension.',
      'Treating independent reading as a complete replacement for skilled teaching or specialist assessment when struggles persist.',
    ],
    faqsAr: [
      {
        q: 'كيف أميّز بين أنني «حفظت» الدرس وأنني «تعلّمته» فعلًا؟',
        a: 'اختبر نفسك بثلاث خطوات هادئة: هل تستطيع شرح الفكرة بكلماتك البسيطة دون النظر إلى الكتاب؟ وهل تقدر على إعطاء مثال من واقعك؟ وهل تعرف متى تصلح هذه القاعدة ومتى لا تصلح؟',
      },
      {
        q: 'هل فات الأوان لتعلّم مهارة جديدة بعد سن المدرسة؟',
        a: 'لا؛ يتغيّر إيقاع التعلم والخبرة السابقة عبر العمر، لكن الإنسان يحتفظ بقابلية عالية لاكتساب المعارف والمهارات حين يتوفر الصبر، والمنهج المتدرّج، والممارسة المنتظمة.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I tell if I merely memorized a lesson versus genuinely learned it?',
        a: 'Try three calm checks: can you explain the idea in plain words without the book, produce a fresh example from everyday life, and name where the rule does or does not apply?',
      },
      {
        q: 'Is it ever too late to build a new skill after school?',
        a: 'No. Speed and prior habits shift with age, yet humans retain a meaningful capacity to learn new skills whenever patient structure, steady practice, and realistic pacing are present.',
      },
    ],
    refIds: [
      'REF-Q-001',
      'REF-T-014',
      'REF-P-004',
      'REF-P-006',
      'REF-P-007',
      'REF-P-009',
      'REF-P-013',
      'REF-P-014',
      'REF-P-017',
      'REF-I-001',
    ],
  },

  'M04.B04.C01.S01.A02': {
    articleId: 'M04.B04.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-034', 'WRK-035', 'WRK-024', 'WRK-017'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة عشرة (دراسة تحليلية): يركّز على توظيف الذاكرة داخل الموقف التعليمي (العبء المعرفي، الترميز بالمعنى، الاسترجاع النشط، المراجعة المتباعدة، النوم) دون تكرار البنية العامة للذاكرة في المجلد الأول.',
    editorialNoteEn:
      'Phase 16 authoring (analytical study): focuses specifically on memory in educational settings—working-memory load, meaningful encoding, retrieval practice, spaced review, interleaving, and sleep—without repeating Volume 1’s general memory architecture.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة معرفية وتربوية بشرية مستقلة حول تطبيقات التباعد الزمني والاسترجاع النشط وحدود تعميمها عبر المواد الدراسية المختلفة',
    ],
    openVerificationItemsEn: [
      'Independent human cognitive and educational reviews of spaced-retrieval applications across diverse school subjects',
    ],
    sections: [
      {
        key: 'understanding_not_cramming',
        headingAr: 'من تخزين الألفاظ إلى بناء الفهم القابل للاستدعاء',
        headingEn: 'From Rote Storage to Retrievable Understanding',
        epistemicTag: 'P',
        bodyAr:
          'يتذمر كثير من المتعلمين قائلين: «ذاكرتُ أربع ساعات أمس، فلماذا نسيتُ اليوم؟». لا تكمن المشكلة غالبًا في «ذاكرة ضعيفة»، بل في أسلوب مذاكرة يُضخّم وهم المعرفة؛ كإعادة قراءة الصفحة وتلوين السطور مرارًا حتى تبدو مألوفة للعين، دون أن يتدرّب الدماغ على استخراج المعنى أو ربطه بما يعرفه مسبقًا.\n\nوفي المقابل، تبني الذاكرة التعليمية متانتها عبر عمق المعالجة: حين يسأل المتعلم «لماذا يحدث هذا؟» و«بماذا يشبه ما درسته الأسبوع الماضي؟» تتشكّل شبكات معنى متعددة المسارات، يصبح استرجاعها أيسر بكثير من سطر معزول حُفظ ليلة الامتحان.',
        bodyEn:
          'Many students sigh, "I studied for four hours last night—why is it gone today?" Usually the culprit is not a defective memory, but study habits that inflate the illusion of mastery: rereading paragraphs and highlighting lines until they look familiar to the eye, without ever asking the mind to reconstruct the idea or connect it to prior knowledge.\n\nEducational memory gains durability through meaningful processing. Asking "Why does this hold?" or "How does this relate to last week’s concept?" weaves multiple retrieval routes—far more resilient than an isolated line crammed the night before a test.',
        citationIds: ['REF-P-004', 'REF-P-005'],
      },
      {
        key: 'working_memory_load',
        headingAr: 'محدودية الذاكرة العاملة وتصميم الشرح الهادئ',
        headingEn: 'Working-Memory Limits and Uncluttered Instruction',
        epistemicTag: 'P',
        bodyAr:
          'حين تُقدَّم للمتعلم خمس قواعد جديدة دفعةً واحدة وسط شرائح مزدحمة ومقاطعات متكررة، تمتلئ الذاكرة العاملة سريعًا فيتعطل الفهم مهما كان ذكاء المتعلم. لذلك فإن تجزئة المهارات المركّبة إلى خطوات منطقية، وإزالة الزينة المشتّتة، وتقديم مثال محلول قبل الطلب من المتعلم أن يحل وحده، كلّها أدوات تحترم السعة الطبيعية للعقل البشري ولا تخلط بين قلة المساحة اللحظية وقلة الفهم.',
        bodyEn:
          'Piling five brand-new concepts onto a cluttered slide alongside constant interruptions swamps working memory quickly, stalling comprehension regardless of a learner’s intelligence. Breaking complex procedures into clear steps, stripping away decorative clutter, and walking through a worked example before solo practice all honor real human cognitive capacity instead of mistaking temporary overload for low ability.',
        bulletsAr: [
          'الاسترجاع النشط: إغلاق الكتاب وتلخيص الفكرة أو حل سؤال قصير يُرسّخ التعلم أكثر من إعادة القراءة السلبية.',
          'المراجعة المتباعدة: توزيع المراجعة على جلسات قصيرة متفرقة يتفوق في ترسيخ الفهم على جلسة ضاغطة واحدة.',
          'التنويع المتزن بين المسائل: الخلط المخطط بين أنواع الأسئلة بعد فهم الأساس يدرّب المتعلم على اختيار الأداة المناسبة، لا مجرد تقليد آخر مثال.',
          'دور النوم والراحة: تُسهم الراحة الجيدة والنوم الكافي في تثبيت ما تم تعلمه نهارًا، بينما يُضعف السهر القهري الاسترجاع والانتباه معًا.',
        ],
        bulletsEn: [
          'Retrieval practice: closing the book to summarize an idea or answer a short prompt strengthens durable recall far more than passive rereading.',
          'Spaced review: spreading brief sessions over days outperforms a single exhaustive cramming marathon.',
          'Balanced interleaving: once foundations are grasped, mixing related problem types trains learners to choose the right strategy rather than copying the previous line.',
          'Sleep and recovery: adequate rest supports consolidation of daytime study, whereas late-night exhaustion weakens both recall and clear judgment.',
        ],
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-011'],
      },
      {
        key: 'memory_with_purpose',
        headingAr: 'الحفظ المنهجي لا يُلغى، بل يُوضَع في موضعه',
        headingEn: 'Honoring Purposeful Memorization Without Blind Rote',
        epistemicTag: 'I',
        bodyAr:
          'نقد الحفظ الآلي لا يعني إلغاء قيمة الحفظ المنضبط؛ ففي علوم اللغة والقرآن والطب والرياضيات تبقى هناك مفاتيح أساسية (كالمفردات الدقيقة والحقائق الأولية) يُسرّع استقرارها في الذاكرة عملية التفكير الأعلى، لأن العقل لا يضطر إلى البحث عن الأساسيات في كل خطوة. والحكمة التربوية توازن بين الأمرين: فهمٌ يُنير المعنى، وتثبيتٌ واعٍ يحفظ الجوهر، وتطبيقٌ يختبر أثر العلم في الواقع. أما التباهي بكمية المحفوظات دون فقه ولا أمانة فمظهر زائف يباعد بين العلم وروحه.',
        bodyEn:
          'Critiquing blind rote memorization does not mean discarding purposeful retention. In language study, Quranic learning, medicine, and mathematics, certain core facts and terms free up mental space for higher-order reasoning once securely learned. Wise pedagogy balances both wings: comprehension that lights up meaning, deliberate retention that steadies the core, and practical application that keeps knowledge alive—without turning memorized volume into a badge of vanity.',
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تلوين الصفحة أو قراءتها ثلاث مرات متتالية يعني أن المعلومة قد ثبتت في الذاكرة.',
      'تفسير النسيان المؤقت بأنه غباء أو ضعف لا يُرجى إصلاحه بدل فحص أسلوب المراجعة والنوم.',
      'مخاصمة كل حفظ باعتباره تخلفًا، مع إهمال أن الذاكرة المتينة سند للتفكير التحليلي والإبداعي.',
    ],
    misconceptionsEn: [
      'Assuming highlighting lines or rereading a page three times guarantees durable retention.',
      'Labeling ordinary forgetting as low intelligence rather than checking review spacing and sleep.',
      'Dismissing all memorization as outdated, overlooking how solid core recall supports deeper analytical thought.',
    ],
    faqsAr: [
      {
        q: 'ألا يُبطئ الاسترجاع النشط المذاكرة مقارنةً بإعادة القراءة؟',
        a: 'قد يبدو أصعب قليلًا في اللحظة نفسها لأنه يطلب جهدًا عقليًا حقيقيًا، لكنه يختصر ساعات من الإعادة الضائعة لاحقًا لأن الفهم الذي يُستخرج بالجهد يبقى أطول بكثير.',
      },
      {
        q: 'ماذا أفعل عندما أنسى وسط الامتحان رغم أنني فهمت المادة؟',
        a: 'توقف لحظة لتنظيم التنفس وخفف شد العضلات؛ فالتوتر الحاد يضيّق سعة الوصول المؤقت إلى المعلومة. ابدأ بكتابة كلمة مفتاحية أو فكرة فرعية مرتبطة بالموضوع لتعيد فتح مسار الاسترجاع.',
      },
    ],
    faqsEn: [
      {
        q: 'Does retrieval practice feel slower than simply rereading my notes?',
        a: 'It feels slightly harder in the moment because your mind is actively working, yet it saves wasted hours later because effortfully recalled material sticks far longer.',
      },
      {
        q: 'What can I do if my mind blanks during an exam even though I knew the material?',
        a: 'Pause for two slow breaths to lower acute tension, which temporarily narrows working memory. Write down one related keyword or small step to reopen the retrieval path rather than staring at the hardest question.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-004', 'REF-P-005', 'REF-P-011', 'REF-I-001'],
  },

  'M04.B04.C01.S01.A03': {
    articleId: 'M04.B04.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-034', 'WRK-035', 'WRK-024', 'WRK-039'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة عشرة (دراسة تحليلية): يعالج الانتباه داخل الصف وبيئة التعلم (التكلفة الإدراكية لتبديل المهام، تصميم بيئة تعلم نشطة، الفصل بين التشتت العادي والحالات المحتاجة إلى تقييم متخصص) دون تكرار مدخل الانتباه العام أو الاستخدام الرقمي للشباب.',
    editorialNoteEn:
      'Phase 16 authoring (analytical study): focuses on attention inside learning environments—attention ceilings, task-switching cost, active classroom pacing, and distinguishing ordinary fatigue/distraction from persistent patterns needing specialist evaluation—distinct from Volume 1’s general attention chapter and Book 3’s youth digital-life entry.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية وسريرية بشرية مستقلة حول مؤشرات صعوبات الانتباه المزمنة وتوقيت الإحالة للتقييم المتخصص في المدارس',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and clinical reviews on recognizing persistent attention difficulties and referral thresholds in schools',
    ],
    sections: [
      {
        key: 'attention_in_classroom',
        headingAr: 'الانتباه بوصفه بوابة محدودة لا مصدرًا لا ينفد',
        headingEn: 'Attention as a Limited Gateway, Not an Endless Well',
        epistemicTag: 'P',
        bodyAr:
          'من أكثر الأوهام شيوعًا في القاعات الدراسية مطالبة المتعلم بأن يظل في قمة التركيز المتواصل لساعات طويلة دون تغيير في الإيقاع أو مشاركة فعلية، ثم اتهامه بـ«عدم الاهتمام» حين يشرد ذهنه. والحقيقة أن الانتباه الانتقائي مورد محدود يتأثر مباشرةً بالنوم، والجوع، والتوتر العاطفي، ووضوح الهدف، ومقدار الضوضاء البصرية والسمعية المحيطة.\n\nوقد لاحظ ويليام جيمس قديمًا أن الانتباه لا يُمسك بالتصلّب القاسي بل بالتجديد الواعي لزاوية الاهتمام، وتؤكد العلوم المعرفية المعاصرة أن «تعدّد المهام» بين الشرح والرسائل والإشعارات ليس كفاءة مزدوجة، بل تنقّل سريع يُرهق الذاكرة العاملة ويزيد الأخطاء الخفية.',
        bodyEn:
          'One of the most stubborn classroom myths is expecting learners to sustain razor-sharp focus for hours without shifting pace or inviting active thought—and then scolding them as "uninterested" the moment their minds wander. Selective attention is a finite resource deeply shaped by sleep, hunger, emotional tension, clarity of purpose, and surrounding noise.\n\nWilliam James noted over a century ago that attention stays alive through renewed curiosity rather than rigid strain. Contemporary cognitive science confirms that "multitasking" between a lesson and incoming alerts is really rapid task-switching that taxes working memory and quietly multiplies errors.',
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-011'],
      },
      {
        key: 'designing_active_environment',
        headingAr: 'تصميم بيئة تعلم نشطة وآمنة نفسيًا',
        headingEn: 'Designing an Active, Distraction-Conscious Learning Space',
        epistemicTag: 'P',
        bodyAr:
          'لا يُبنى الانتباه بالصراخ ولا بالتحديق الإجباري في اللوح، بل بصناعة بيئة تساعد العقل على الالتقاط والمشاركة. حين يعرف المتعلم ما السؤال الذي نحاول حله الآن، ويرى أين يتصل بالدرس السابق، ويُتاح له أن يتوقف دقيقة للتفكير أو النقاش مع زميل، يتحوّل من متفرّج صامت إلى شريك حاضر.',
        bodyEn:
          'Attention cannot be barked into existence through shouting or rigid staring rules. It grows in a space built for engagement: when learners know the question on the table, see how it links to yesterday’s step, and get brief moments to pause, jot a thought, or compare reasoning with a peer, passive spectators become active participants.',
        bulletsAr: [
          'إزالة المشتتات غير الضرورية: إبعاد الإشعارات والملصقات المزدحمة يخفف العبء على الذاكرة العاملة للجميع.',
          'فترات تركيز واضحة تتبعها استراحات قصيرة: التبديل بين الشرح والتطبيق والمناقشة يجدّد الطاقة الذهنية دون تضييع الوقت.',
          'ربط الدرس بالمعنى العملي: سؤال مفتوح في بداية الحصة يُوقظ الفضول أكثر من سرد العناوين الجاف.',
          'الأمان العاطفي: الخوف من السخرية يستهلك طاقة الانتباه في الدفاع عن النفس بدل توجيهها للفهم.',
        ],
        bulletsEn: [
          'Lowering avoidable clutter: silencing alerts and stripping crowded visual noise eases load on everyone’s working memory.',
          'Clear focus blocks with brief resets: alternating explanation, guided practice, and discussion restores attention without losing rigor.',
          'Anchoring lessons in meaningful questions: opening with a genuine puzzle wakes curiosity far more reliably than reciting dry headings.',
          'Psychological safety: fear of ridicule hijacks attention toward self-protection instead of inquiry.',
        ],
        citationIds: ['REF-P-004', 'REF-P-011'],
      },
      {
        key: 'ordinary_vs_persistent',
        headingAr: 'التمييز بين التشتت العادي والحاجة إلى تقييم متخصص',
        headingEn: 'Ordinary Distraction Versus Persistent Patterns Needing Evaluation',
        epistemicTag: 'P',
        bodyAr:
          'يُعاني كل إنسان من تشتت عارض أيام قلة النوم أو القلق الأسري أو الملل من شرح متكرر. لكن إذا استمرت صعوبة الانتباه أو تنظيم المهام أو فرط الاندفاع عبر بيئات متعددة (البيت والمدرسة مثلًا) لفترة طويلة، وأعاق ذلك التعلم أو العلاقات رغم تحسين البيئة وتنظيم النوم، فلا يجوز تفسيره بأنه «عناد» أو «قلة أدب» أو «ضعف إيمان».\n\nوفي المقابل لا يصح إطلاق تشخيص طبي انطلاقًا من مقال عام أو اختبار سريع على الإنترنت. الخطوة المنصفة هنا هي ملاحظة هادئة وموثقة تُناقَش مع الأسرة والمختصين المؤهلين وفق المعايير المعتمدة في الأدلة السريرية، كي يُمنح المتعلم التعديل والمساندة المناسبة لحفظ كرامته وحقه في التعلم.',
        bodyEn:
          'Everyone experiences passing distraction after poor sleep, family stress, or a monotonous lecture. Yet when difficulty sustaining focus, organizing tasks, or managing restlessness persists across multiple settings over an extended period and disrupts learning despite better sleep and calmer routines, attributing it to defiance, laziness, or weak faith is both unfair and harmful.\n\nAt the same time, no general article or online checklist can diagnose a clinical condition. The fair path is calm, documented observation shared between family, educators, and licensed specialists using established clinical standards so the learner receives thoughtful support without stigma.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الاستماع للدروس مع تصفح الهاتف ينجز عملين بنفس الجودة.',
      'تفسير كل شرود ذهني في الصف بأنه قلة احترام متعمدة للمعلم.',
      'تشخيص صعوبات الانتباه تلقائيًا بالاعتماد على مقاطع قصيرة دون تقييم مهني شامل.',
    ],
    misconceptionsEn: [
      'Believing that studying while monitoring alerts accomplishes both tasks at full quality.',
      'Interpreting every momentary drift in class as intentional disrespect toward the teacher.',
      'Self-diagnosing attention disorders from short clips without a comprehensive professional evaluation.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي الجلسة الهادئة والمكتب المرتب لعلاج كل صعوبات التركيز؟',
        a: 'تساعد كثيرًا في حالات التشتت البيئي والرقمي والإرهاق، لكنها قد لا تكفي وحدها عند وجود ضغط نفسي عميق أو صعوبة نمو عصبي تحتاج إلى مساندة تربوية أو تقييم متخصص.',
      },
      {
        q: 'كيف يساعد المعلم المتعلم الذي يكثر شروده دون إحراجه أمام زملائه؟',
        a: 'بالاقتراب الهادئ أو إشارة متفق عليها مسبقًا، وتقسيم المهمة إلى خطوات قصيرة واضحة، وإتاحة تدوين الملاحظات أو الحركة المنضبطة بدل التوبيخ العلني.',
      },
    ],
    faqsEn: [
      {
        q: 'Does a quiet desk solve every focus challenge?',
        a: 'It helps substantially with digital clutter, noise, and fatigue, though it may not be enough when chronic stress, sleep issues, or a neurodevelopmental difference requires tailored support or clinical assessment.',
      },
      {
        q: 'How can a teacher support a wandering learner without embarrassing them publicly?',
        a: 'Through a quiet cue agreed upon privately, breaking instructions into short visible steps, and inviting active jotting or structured movement rather than public reprimand.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-P-011', 'REF-I-001'],
  },

  'M04.B04.C01.S01.A04': {
    articleId: 'M04.B04.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-029', 'WRK-028', 'WRK-031', 'WRK-005'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة عشرة (دراسة تحليلية): يناقش الدافعية التعليمية (الداخلية والخارجية، المعنى الشخصي، الكفاءة الذاتية، أثر النية الصادقة ومخاطر المكافأة المفرطة أو التهديد بالدرجة) دون تكرار مدخل العقاب والمكافأة في الكتاب الثاني.',
    editorialNoteEn:
      'Phase 16 authoring (analytical study): examines educational motivation—intrinsic curiosity, extrinsic incentives, personal meaning, self-efficacy, over-control risks, and honest intention—distinct from Book 2’s childhood discipline-and-reward entry.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وتربوية وشرعية بشرية مستقلة حول التوازن بين التحفيز الخارجي وبناء الدافعية الداخلية والنية في التعليم',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, educational, and ethical reviews balancing extrinsic incentives with intrinsic motivation and sincere intention',
    ],
    sections: [
      {
        key: 'two_faces_motivation',
        headingAr: 'الدافع الداخلي والخارجي: شراكة دقيقة لا خصومة مطلقة',
        headingEn: 'Intrinsic and Extrinsic Motivation: A Delicate Partnership',
        epistemicTag: 'P',
        bodyAr:
          'يتساءل المربون كثيرًا: لماذا يُقبل المتعلم بحماس على مشروع يختاره بنفسه، ثم يتثاقل أمام ورقة عمل مماثلة حين تُفرض عليه بالتهديد؟ يشير التراث البحثي في الدافعية الإنسانية (ومن أركانه دراسات ماسلو للاحتياجات والنمو، وكارل روجرز في الحرية والتقبل، وألبرت باندورا في الكفاءة الذاتية) إلى أن الإنسان يتحرك بطاقة أعمق حين يشعر بأن لما يفعله معنى يخصّه، وأنه قادر على التقدم فيه، وأنه مُحترم كفاعل لا كآلة تنفذ الأوامر.\n\nولا يعني هذا أن الدوافع الخارجية (كالتقدير والدرجة والفرصة المهنية) شرٌّ كلها؛ فهي تساعد على بدء العمل والانضباط حين يكون الموضوع في بدايته صعبًا أو جافًا. إنما يظهر الضرر عندما تُبتلع الرغبة في الفهم خلف الخوف من العقوبة أو هوس السباق، فيتعلّم الطالب كيف «ينجو من الامتحان» لا كيف يحب المعرفة.',
        bodyEn:
          'Educators often wonder why a student pours energy into a self-chosen project yet drags their feet over an almost identical worksheet enforced by threats. Foundational work in human motivation—from Maslow’s growth needs and Carl Rogers’s emphasis on authentic respect to Albert Bandura’s self-efficacy—shows that learners move with far deeper staying power when work carries personal meaning, feels achievable through effort, and honors their agency.\n\nExtrinsic incentives such as grades, recognition, or future opportunity are not inherently harmful; they can steady persistence during dry early stages. Trouble begins when external pressure swallows genuine inquiry altogether, training students merely to survive exams rather than love understanding.',
        citationIds: ['REF-P-015', 'REF-P-016', 'REF-P-017'],
      },
      {
        key: 'what_drains_curiosity',
        headingAr: 'كيف تنطفئ الرغبة في التعلم؟',
        headingEn: 'What Quietly Drains Curiosity',
        epistemicTag: 'P',
        bodyAr:
          'نادرًا ما يولد الإنسان كارهًا للتعلم؛ بل تبدأ الكراهية غالبًا حين يتراكم شعور العجز أو السخرية أو انعدام المعنى. وتجعل المقارنات المتكررة بالمتفوقين، والمكافآت الآلية التي تُربط بالدرجة فقط لا بالمحاولة، المتعلمَ مترددًا في طرح الأسئلة خوفًا من أن يُكشف نقصه.\n\nوعلى النقيض، تزدهر الدافعية المستدامة عندما يشهد المتعلم صلة ما يدرسه بحياته وخدمة غيره، وعندما يحظى بهامش حقيقي من الاختيار المنضبط، وتُقاس خطواته بتقدمه هو مقارنةً بأمسه لا بتقليد غيره.',
        bodyEn:
          'Very few people are born disliking learning. Aversion usually grows where helplessness, sarcasm, or pointlessness pile up. Constant ranking against top performers and rigid rewards tied solely to final scores teach learners to hide questions out of fear of looking foolish.\n\nDurable motivation flourishes instead when learners glimpse how knowledge serves real life and others, hold thoughtful pockets of choice, and measure growth against their own earlier starting point rather than someone else’s highlight reel.',
        bulletsAr: [
          'المعنى والمنفعة: سؤال «كيف ينفعني هذا العلم أو ينفع غيري؟» يربط الجهد اليومي بغاية نبيلة.',
          'التحدي المتوازن: المهمة السهلة جدًا تبعث الملل، والصعبة جدًا دون عون تبعث اليأس؛ والوسط المتدرّج يُشعل الحماس.',
          'الاستقلال المحترم: إتاحة اختيار موضوع بحث أو طريقة عرض يرفع الإحساس بالمسؤولية.',
          'إصلاح مفهوم النجاح: الاحتفاء بالتقدّم والمثابرة لا بالنتيجة الكاملة فقط يحمي المتعلم من التراجع عند أول تعثر.',
        ],
        bulletsEn: [
          'Purpose and usefulness: asking how a skill helps oneself or one’s community ties daily effort to an honorable goal.',
          'Well-calibrated challenge: overly easy tasks bore learners, while unsupported leaps breed despair; graded steps spark engagement.',
          'Respectful autonomy: modest choices over topic or format deepen ownership and responsibility.',
          'Healthier success markers: honoring steady progress and honest effort keeps learners moving through early setbacks.',
        ],
        citationIds: ['REF-P-015', 'REF-P-016', 'REF-P-017'],
      },
      {
        key: 'intention_and_zuhd',
        headingAr: 'صفاء القصد والزهد في استعباد الدرجات',
        headingEn: 'Sincere Intention and Freedom from Score-Obsession',
        epistemicTag: 'T',
        bodyAr:
          'يُعالج المحاسبي في «الرعاية لحقوق الله» آفة انصراف العمل عن غايته الصادقة إلى انتظار إعجاب الناس وحدهم؛ وحين يُنقل هذا المعنى الأخلاقي بلطف إلى عالم التعليم، يمنح المتعلم تحرّرًا عميقًا: يطلب العلم لبناء عقله وإتقان عمله ونفع مجتمعه، فيسعى للامتياز بصدق واجتهاد، دون أن يصير أسيرًا لنظرة المديح أو مكسورًا أمام درجة أقل من توقعه.\n\nوهكذا يلتقي الزهد التحرري مع الدافعية الصحية: طلبٌ جادٌّ للإتقان، متحرّر من استبداد المظاهر، ورحيم بنفسه حين تحتاج إلى إعادة المحاولة.',
        bodyEn:
          'Al-Muhasibi warned in al-Ri’ayah against letting worthy action drift away from sincere purpose into constant pursuit of applause. Carried gently into education, that moral insight liberates learners: they pursue mastery to sharpen their minds, refine their craft, and serve others—working hard for excellence without becoming slaves to praise or shattered by a single lower mark.\n\nHere liberating detachment meets healthy motivation: serious commitment to excellence, freed from status anxiety, and patient enough to try again when the path bends.',
        citationIds: ['REF-T-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الخوف من الرسوب أو التوبيخ أفضل محرّك دائم للدراسة.',
      'الخلط بين التحفيز الهادئ وبين إلغاء الجهد والانضباط وتحمّل المهام غير الممتعة.',
      'الظن بأن قلة الدافعية في مادة واحدة تعني كسل المتعلم في حياته كلها.',
    ],
    misconceptionsEn: [
      'Treating fear of failure or public scolding as the most reliable long-term fuel for study.',
      'Confusing supportive motivation with removing discipline or shielding learners from hard, unglamorous work.',
      'Assuming low motivation in one subject proves laziness across a learner’s whole character.',
    ],
    faqsAr: [
      {
        q: 'هل يجب أن تكون كل مهمة دراسية ممتعة حتى يتعلّم الطالب؟',
        a: 'لا؛ فكثير من المهارات المفيدة تحتاج إلى صبر ومثابرة في أجزاء ليست ممتعة بذاتها. غير أن وضوح المعنى وتقدير الجهد وتوازن العبء يجعل احتمال تلك الأجزاء أيسر وأكثر نضجًا.',
      },
      {
        q: 'لماذا يخاف بعض المتفوقين من تجربة مواد أو مشاريع جديدة؟',
        a: 'لأن تعوّدهم على المديح المرتبط بالدرجة الكاملة فقط قد يجعلهم يخشون أي خطأ يهدد صورتهم، فيفضّلون المضمون السهل على المغامرة التعليمية الناضجة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does every school task have to be fun for genuine learning to occur?',
        a: 'No. Valuable crafts always include dry stretches that require patience. Clear purpose, fair workload, and genuine respect simply make those stretches sustainable rather than crushing.',
      },
      {
        q: 'Why do some high achievers hesitate to try unfamiliar projects?',
        a: 'When praise has been tied almost exclusively to spotless grades, learners may fear any mistake that threatens their image—choosing safe repetition over real growth.',
      },
    ],
    refIds: ['REF-T-001', 'REF-P-015', 'REF-P-016', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B04.C01.S01.A05': {
    articleId: 'M04.B04.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-027', 'WRK-031', 'WRK-017', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة عشرة (دراسة تحليلية): يناقش التنويع المنهجي بين الحوار والتطبيق والقدوة والسقالات التعليمية والتفكير النقدي وحل المشكلات، مع تفنيد أسطورة «أنماط التعلم الجامدة» بإنصاف علمي.',
    editorialNoteEn:
      'Phase 16 authoring (analytical study): explores balancing dialogue, guided practice, modeling, scaffolding, and problem-solving transfer, while carefully distinguishing healthy multimodal variety from rigid learning-style labeling myths.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ومعرفية بشرية مستقلة حول أساليب التدريس الفعّالة وحدود فرضية أنماط التعلم الثابتة',
    ],
    openVerificationItemsEn: [
      'Independent human educational and cognitive reviews of effective instructional methods and limits of fixed learning-style claims',
    ],
    sections: [
      {
        key: 'beyond_one_way_lecture',
        headingAr: 'المعلّم ليس ناقل نصوص، والدرس ليس إلقاءً باتجاه واحد',
        headingEn: 'Beyond One-Way Delivery Toward Guided Thinking',
        epistemicTag: 'T',
        bodyAr:
          'يتحوّل التعليم إلى عبء ثقيل حين يقتصر دور المعلم على قراءة الكتاب بصوت مرتفع وتكليف المتعلم بنسخ ما قيل. أما التعليم الحي فيمزج بين ثلاثة أجنحة متكاملة: الحوار الذي يكشف ما في عقل المتعلم من أسئلة وأخطاء خفية، والتطبيق العملي الذي يختبر الفهم باليد واللسان والقلم، والقدوة الهادئة التي تُري المتعلم كيف يفكّر العالم أو المعلّم حين يواجه سؤالًا لا يعرف جوابه فورًا.\n\nوقد رسّخ ابن خلدون في توصيفه لمناهج التعليم مبدأ التدرّج والبعد عن الإغراق في الحواشي والاختصارات المخلّة، إذ يرى أن الغاية هي بناء «ملكة» راسخة تمكّن المتعلم من البحث وحل المشكلات بنفسه، لا حشو ذاكرته بعبارات لا يفكّ رموزها.',
        bodyEn:
          'Instruction turns heavy when teaching shrinks to reading a textbook aloud while learners copy silently. Living instruction weaves three steady wings together: dialogue that surfaces real questions and hidden misconceptions, hands-on practice that tests comprehension through action, and calm modeling that lets learners watch an educator reason honestly—even when an answer is not instant.\n\nIbn Khaldun likewise cautioned against drowning students in cramped summaries and convoluted glosses. The goal, he emphasized, is cultivating a durable intellectual habit that equips learners to investigate and solve problems independently.',
        citationIds: ['REF-T-014', 'REF-P-014'],
      },
      {
        key: 'scaffolding_and_problem_solving',
        headingAr: 'الدعم المتدرّج وحل المشكلات والتفكير النقدي',
        headingEn: 'Scaffolding, Modeling, and Problem-Solving Transfer',
        epistemicTag: 'P',
        bodyAr:
          'حين يتدرّب المتعلم على التفكير التحليلي والنقدي، لا يكفي أن يُنصح بعبارة عامة مثل «فكّر جيدًا»؛ بل يحتاج إلى دعم متدرّج يُخفَّف شيئًا فشيئًا كلما زادت كفاءته، وهو ما أوضحه فيغوتسكي حول منطقة النمو القريب وباندورا حول أثر النمذجة الواضحة.',
        bodyEn:
          'Learners rarely develop analytical or critical thinking from vague slogans like "think harder." They need structured scaffolding—supports placed early and gradually lifted as competence grows—echoing Vygotsky’s insights on guided readiness and Bandura’s work on explicit modeling.',
        bulletsAr: [
          'النمذجة الصريحة: أن يفكّر المعلم بصوت مسموع أمام سؤال جديد يُظهر للمتعلم خطوات التحليل والتراجع عن الخطأ.',
          'الأسئلة المفتوحة: سؤال «ما الدليل الذي يدعم هذا الرأي؟» أو «هل يوجد تفسير آخر؟» ينقل الصف من الترديد إلى التفكير.',
          'التغذية الراجعة البنّاءة: بيان موضع الخطأ وخطوة التصحيح المحددة أنفع بكثير من كلمة «أحسنت» العامة أو «مخطئ» الجافة.',
          'التنويع متعدد الوسائط للجميع: الجمع بين الكلمة والرسم والمثال العملي يخدم طبيعة المادة نفسها ولا يعتمد على حصر الطلاب في خانات ثابتة.',
        ],
        bulletsEn: [
          'Think-aloud modeling: walking out loud through a fresh problem shows learners how reasoning unfolds—including spotting and fixing a wrong turn.',
          'Open inquiry prompts: asking "What evidence supports that view?" or "What alternative explanation exists?" lifts a room from reciting to reasoning.',
          'Actionable feedback: naming the exact step that slipped and how to adjust beats vague praise or flat rejection.',
          'Multimodal variety for everyone: pairing words, visuals, and concrete examples serves the subject itself without locking learners into rigid personality boxes.',
        ],
        citationIds: ['REF-P-004', 'REF-P-014', 'REF-P-017'],
      },
      {
        key: 'learning_styles_myth',
        headingAr: 'تصحيح شائع: التنوع غير التصنيف الجامد للأنماط',
        headingEn: 'A Scientific Clarification: Variety Is Not Rigid Learning Styles',
        epistemicTag: 'P',
        bodyAr:
          'شاع في الأوساط التربوية تصنيف المتعلمين بصرامة إلى «بصري» لا يفهم إلا بالصور، و«سمعي» لا يفهم إلا بالصوت، و«حركي» لا يفهم إلا باللمس. غير أن المراجعات العلمية في علم النفس المعرفي لم تجد دليلًا قويًا يثبت أن حصر التدريس في قناة واحدة «تطابق نمط الطالب» يرفع التحصيل أكثر من اختيار الوسيلة التي تناسب طبيعة المادة نفسها (فالخرائط تحتاج إلى بصر، واللغة تحتاج إلى سمع ونطق، والمخبر يحتاج إلى ممارسة).\n\nوالأمانة العلمية تقتضي أن نستبدل بهذا التصنيف الثابت مبدأ التنويع الذكي والاحترام الفردي: نراعي التفضيل الشخصي كأحد أبواب الإيناس، دون أن نسجن المتعلم في خانة قد تحرمه من تطوير مهاراته الأخرى.',
        bodyEn:
          'Pop education frequently sorts learners into rigid boxes—"visual," "auditory," or "kinesthetic"—claiming each student can thrive only inside one matching channel. Yet careful reviews in cognitive psychology have not found strong evidence that matching instruction strictly to a labeled style boosts learning beyond picking the mode that fits the subject itself: maps call for sight, spoken languages for listening and speech, and labs for hands-on testing.\n\nScientific honesty replaces rigid boxes with thoughtful variety: honoring personal comfort as a welcoming starting point while refusing to lock any learner out of building broader skills.',
        citationIds: ['REF-P-004', 'REF-P-006', 'REF-P-009'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن كثرة الوسائل البصرية والتقنيات الحديثة تعوّض عن ضعف التدرج المنطقي وغياب الحوار.',
      'حصر المتعلم في «نمط تعلم» ثابت بوصفه حقيقة علمية محسومة تمنعه من استخدام قنوات أخرى.',
      'اعتبار إشراك الطالب في النقاش تنازلًا عن هيبة المعلم ووضوح المرجعية العلمية.',
    ],
    misconceptionsEn: [
      'Assuming flashy slides and digital tools compensate for weak sequencing and missing dialogue.',
      'Confining learners to a permanent "learning style" label as though science settled it as fixed biology.',
      'Viewing respectful student dialogue as a threat to teacher authority or scholarly rigor.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الأسلوب التعاوني مناسبًا دائمًا لكل درس؟',
        a: 'لا؛ قد يكون العمل الفردي الهادئ أنسب عند تثبيت مهارة أساسية أو التأمل العميق، ثم يأتي النقاش التعاوني حين يمتلك كل طالب فكرة أولية يشارك بها دون اتكال على غيره.',
      },
      {
        q: 'ماذا أفعل حين يسألني المتعلم سؤالًا لا أعرف إجابته؟',
        a: 'أجب بأمانة: «سؤال جيد يحتاج إلى تحقق، وسأبحث فيه وأعود إليك». هذا الصدق يُعلّم الأمانة العلمية والفروسية الفكرية أكثر من التظاهر بالإحاطة الكاملة.',
      },
    ],
    faqsEn: [
      {
        q: 'Is group work always the best instructional format?',
        a: 'No. Quiet solo work is often sharper for consolidating foundations or independent thinking; group dialogue shines once every learner brings an initial attempt instead of coasting on peers.',
      },
      {
        q: 'What should an educator say when asked a question they cannot answer on the spot?',
        a: 'Answer plainly: "That deserves verification—I will check and return to you." Modeling intellectual honesty teaches more lasting courage than bluffing omniscience.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-004', 'REF-P-006', 'REF-P-009', 'REF-P-014', 'REF-P-017'],
  },

  'M04.B04.C01.S01.A06': {
    articleId: 'M04.B04.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-026', 'WRK-027', 'WRK-016', 'WRK-017'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة عشرة (دراسة تحليلية): يعالج الفروق الفردية في التعلم (الجاهزية، سرعة المعالجة، الخبرة السابقة، الخلفية اللغوية والاجتماعية، التعديلات المنصفة دون وصم) مع ترسيخ مبدأ العدالة في المقارنة.',
    editorialNoteEn:
      'Phase 16 authoring (analytical study): examines individual differences in readiness, pacing, prior knowledge, language/resource context, and dignified differentiation—rejecting humiliating peer comparisons.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية وحقوقية بشرية مستقلة حول استراتيجيات التفريق التربوي المنصف دون وصم المتعلمين',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and dignity-focused reviews of fair classroom differentiation without labeling students',
    ],
    sections: [
      {
        key: 'why_learners_differ',
        headingAr: 'تنوع القدرات والظروف سنة كونية لا خلل أخلاقي',
        headingEn: 'Diverse Paces and Starting Points Are Natural, Not Moral Flaws',
        epistemicTag: 'P',
        bodyAr:
          'يدخل ثلاثون متعلمًا إلى قاعة واحدة باليوم نفسه والسن التقريبية نفسها، لكنهم لا يدخلون بالخلفية نفسها، ولا بدرجة النوم نفسها، ولا بالثروة اللغوية نفسها، ولا بالسرعة الإدراكية ذاتها. بعضهم قرأ الكتب في بيته منذ الصغر، وبعضهم يدرس بلغة ثانية، وبعضهم يعيش قلقًا أسريًا يستنزف تركيزه، وبعضهم يحتاج إلى زمن أطول كي يستوعب المفهوم ثم يتفوّق في تطبيقه.\n\nلذلك فإن مطالبة الجميع بإنجاز المهمة بالسرعة الواحدة ثم إعلان الترتيب العلني بوصفه حكمًا على «الذكاء» أو «الأخلاق» ظلم صريح للواقع الإنساني، ومخالفة لأبسط قواعد القياس التربوي العادل.',
        bodyEn:
          'Thirty learners may enter one room on the same morning at roughly the same age, yet they never arrive with identical prior knowledge, rest, vocabulary, language comfort, or processing pace. One grew up surrounded by books; another studies in a second language; a third carries quiet worry from home; a fourth processes slowly at first yet grasps deep structure with uncommon care.\n\nDemanding uniform speed from unequal starting lines—and posting public rankings as a verdict on intelligence or moral worth—distorts both human fairness and sound educational measurement.',
        citationIds: ['REF-P-004', 'REF-P-013', 'REF-P-014'],
      },
      {
        key: 'fairness_vs_sameness',
        headingAr: 'العدل في التعليم لا يعني التطابق الأعمى',
        headingEn: 'Fairness Does Not Mean Identical Treatment',
        epistemicTag: 'I',
        bodyAr:
          'تُفرّق التربية الراقية بين المساواة الشكلية والعدالة الحقيقية: فالمساواة الشكلية تمنح الجميع السؤال بالوقت والوسيلة نفسها حتى لو احتاج أحدهم إلى خط أوضح أو وقت إضافي أو شرح بصري داعم؛ أما العدالة فتحفظ وحدة الهدف الإنساني وتُنوّع طرق الوصول إليه بما يصون الكرامة ويمنع السخرية أو الشفقة المهينة.',
        bodyEn:
          'Thoughtful education distinguishes flat uniformity from genuine fairness. Uniformity hands every student the exact same page, clock, and format even when one learner needs larger print, extra processing time, or a clarified prompt. Fairness protects meaningful standards while widening the pathways so dignity stays intact—without mockery or demeaning pity.',
        bulletsAr: [
          'تفريق المهمة لا تخفيض القيمة: تقديم مستويات متدرجة من التدريب دون إلصاق ألقاب محرجة بالمجموعات.',
          'حماية الخصوصية: مناقشة الدرجات ومواطن الضعف على انفراد لا على مسمع الصف.',
          'مراعاة السياق اللغوي والاجتماعي: عدم الخلط بين ضعف المفردات الأكاديمية وضعف الفهم العقلي.',
          'احترام ذوي الاحتياجات المختلفة: توفير التسهيلات التربوية بوصفها حقًا أصيلًا لا منّة عارضة.',
        ],
        bulletsEn: [
          'Tiered practice without stigmatizing names: offering varied entry levels while keeping group labels respectful and fluid.',
          'Protecting privacy: reviewing grades and weak spots privately rather than reading them aloud to peers.',
          'Accounting for language and context: never mistaking limited academic vocabulary for weak reasoning capacity.',
          'Honoring disability and access needs: treating accommodations as a basic right to participation rather than charity.',
        ],
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
      {
        key: 'capacity_and_mercy',
        headingAr: 'ميزان الوسع والرحمة التربوية',
        headingEn: 'Honoring Individual Capacity Without Lowering Dignity',
        epistemicTag: 'Q',
        bodyAr:
          'يُقرّر القرآن الكريم في أواخر سورة البقرة قاعدة أخلاقية جامعة: لا يُكلَّف الإنسان فوق وسعه. وفي ميزان التربية الإسلامية والتراث الفقهي والأصولي (كما في حديث الشاطبي عن مراعاة أحوال المكلفين والتدرّج)، لا يُعد اختلاف الطاقة عيبًا ولا عارًا، بل حقيقة تقتضي الإنصاف في التقييم، والرفق في التعليم، وحماية المتعلم من المقارنات التي تقتل الثقة أو تغذّي الغرور.',
        bodyEn:
          'The Quran sets an enduring ethical standard at the close of Surah Al-Baqarah: no soul is burdened beyond its capacity. Echoing that balance across heritage pedagogy and legal thought—including al-Shatibi’s attention to varying circumstances—differing capacity is never a badge of shame. It calls for fair assessment, steady encouragement, and protection from peer comparisons that wither one learner’s confidence while inflating another’s arrogance.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن إعطاء وقت إضافي أو تسهيل مناسب لمتعلم محتاج إليه يُعد ظلمًا لبقية الطلاب.',
      'استخدام المقارنة العلنية بين الإخوة أو الزملاء كوسيلة شرعية لتحفيز الاجتهاد.',
      'تفسير سرعة الإنجاز وحدها على أنها علامة العمق والإبداع الدائمين.',
    ],
    misconceptionsEn: [
      'Believing reasonable extra time or accessible formats for a learner who needs them is unfair to classmates.',
      'Using public comparisons between siblings or classmates as a healthy motivational tactic.',
      'Equating fast completion alone with deep comprehension or lasting creativity.',
    ],
    faqsAr: [
      {
        q: 'كيف أراعي الفروق الفردية داخل صف مزدحم دون إرهاق المعلم؟',
        a: 'بالبدء بخطوات عملية صغيرة: سؤال تأسيس مشترك يتبعه مساران متدرجان للتدريب، واستخدام أمثلة محلولة واضحة، وتقليل التقييمات السطحية الكثيرة لصالح تغذية راجعة دقيقة ومختصرة.',
      },
      {
        q: 'هل يُضرّ التفريق التربوي بطموح الطالب المتفوق؟',
        a: 'على العكس؛ يتيح له مهام استكشافية وأسئلة أعمق تناسب جاهزيته، فلا يُترك للملل ولا يُدفع للتكبر على زملائه.',
      },
    ],
    faqsEn: [
      {
        q: 'How can teachers address individual differences in crowded classrooms without burning out?',
        a: 'Start with manageable steps: a shared core explanation followed by two graduated practice paths, clear worked examples, and fewer shallow worksheets in favor of sharper, targeted feedback.',
      },
      {
        q: 'Does thoughtful differentiation hold back fast learners?',
        a: 'The opposite: it offers them deeper extensions and genuine puzzles suited to their readiness—preventing boredom without encouraging arrogance toward peers.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-004', 'REF-P-013', 'REF-P-014', 'REF-I-001'],
  },

  'M04.B04.C01.S01.A07': {
    articleId: 'M04.B04.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-034', 'WRK-035'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة عشرة (بحث موسوعي): يفصل بدقة بين صعوبات التعلم النوعية وضعف الذكاء العام أو الكسل أو ضعف البصر والسمع أو رداءة التدريس، ويحدد مسار التقييم المهني والتعديلات الداعمة دون تشخيص ذاتي.',
    editorialNoteEn:
      'Phase 16 authoring (encyclopedic research): distinguishes specific learning difficulties from general intelligence, laziness, sensory barriers, or weak instruction; outlines dignified accommodations and professional multidisciplinary evaluation without self-diagnosis.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية ونفسية وتربوية وحقوقية بشرية مستقلة حول معايير فرز صعوبات التعلم النوعية ومسارات الإحالة والتدخل المبكر',
      'مراجعة التوافق مع اللوائح التعليمية المحلية لدعم ذوي صعوبات التعلم',
    ],
    openVerificationItemsEn: [
      'Independent human medical, psychological, educational, and rights reviews of specific learning-difficulty screening and referral pathways',
      'Alignment check with local educational policies for learning accommodations',
    ],
    sections: [
      {
        key: 'defining_learning_difficulties',
        headingAr: 'ما صعوبات التعلم؟ ولماذا ليست كسلًا ولا ضعف ذكاء؟',
        headingEn: 'What Learning Difficulties Are—and What They Are Not',
        epistemicTag: 'P',
        bodyAr:
          'قد يكون المتعلم ذكيًا، لبقًا في الحديث، سريع البديهة في حل المشكلات اليومية، ثم يواجه معاناةً غير متوقعة ومستمرة في فك رموز القراءة، أو تهجئة الكلمات، أو التعبير الكتابي، أو استيعاب المفاهيم والحسابات العددية. هنا يتوقف المربّي والوالد بإنصاف قبل إطلاق الأحكام: فقد لا يكون الأمر «إهمالًا» ولا «استخفافًا»، بل صعوبة تعلم نوعية تتعلق بطريقة معالجة الدماغ لمجال محدد من الرموز والمهارات، كما توصف في المرجعيات السريرية المعتمدة مثل الدليل التشخيصي الإحصائي والتصنيف الدولي للأمراض.\n\nولا تعني هذه الصعوبات انعدام القدرة على الإبداع أو النجاح؛ بل تعني أن الباب المعتاد لا يفتح بسلاسة للطفل أو الشاب، وأنه يحتاج إلى مدخل بديل، وتدريب منهجي متخصص، وتسهيلات عادلة تُبرز قدراته الحقيقية بدل أن تدفنها خلف ورقة امتحان واحدة.',
        bodyEn:
          'A learner can be quick-witted, articulate in conversation, and resourceful in daily life yet encounter persistent, unexpected hurdles when decoding text, spelling words, organizing written sentences, or grasping numerical relationships. Fair educators and parents pause before judging: this may not be laziness or disrespect, but a specific learning difficulty affecting how the mind processes particular symbols or skills—recognized in established clinical frameworks such as DSM-5-TR and ICD-11.\n\nSuch difficulties never negate intelligence, worth, or potential. They simply signal that the standard doorway does not swing smoothly for this learner, who needs alternative entry points, structured specialist-informed instruction, and fair accommodations so real strengths can emerge.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004'],
      },
      {
        key: 'differential_checks',
        headingAr: 'فصل صعوبة التعلم عن الأسباب الأخرى المشتبِهة',
        headingEn: 'Separating Specific Difficulties from Look-Alike Factors',
        epistemicTag: 'P',
        bodyAr:
          'العدالة العلمية تقتضي عدم القفز إلى تصنيف كل تعثر دراسي بأنه اضطراب تعلم، كما تمنع تجاهل المؤشرات المستمرة. هناك عدة أسباب قابلة للالتباس ينبغي فحصها بترتيب هادئ قبل أي استنتاج:',
        bodyEn:
          'Scientific fairness guards against two opposite errors: labeling every rough semester a disorder, and dismissing persistent signs as mere effort problems. Several look-alike factors deserve calm review first:',
        bulletsAr: [
          'العوائق الحسية والصحية: ضعف البصر أو السمع غير المكتشف، أو اضطرابات النوم، أو الإرهاق الجسدي قد تحاكي صعوبة القراءة والتركيز.',
          'جودة التعليم واستقراره: تغيير المدارس المتكرر، أو شرح متسرع غير متدرّج، أو تأسيس ضعيف في السنوات الأولى يخلق فجوات معرفية قابلة للترميم.',
          'الحاجز اللغوي والثقافي: الدراسة بلغة تختلف عن لغة البيت تؤثر مؤقتًا في سرعة الفهم والتعبير دون خلل نمائي.',
          'الضغوط العاطفية والأسرية: الخوف من العقاب، أو التنمر، أو الأزمات المنزلية تشلّ الانتباه والقدرة على الاسترجاع داخل الصف.',
        ],
        bulletsEn: [
          'Sensory and physical factors: undetected vision or hearing issues, chronic sleep debt, or illness can mimic reading and focus struggles.',
          'Instructional gaps: frequent school moves, rushed pacing, or missing foundational steps create repairable learning holes.',
          'Language barriers: studying in a second language slows comprehension and expression without reflecting a developmental disorder.',
          'Emotional stress: fear of punishment, bullying, or family crisis can suppress working memory and classroom performance.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-006'],
      },
      {
        key: 'assessment_and_accommodations',
        headingAr: 'مسار التقييم المتخصص والتسهيلات التربوية الكريمة',
        headingEn: 'Qualified Evaluation and Dignified Accommodations',
        epistemicTag: 'P',
        bodyAr:
          'عندما تستمر الصعوبة المحددة رغم جودة التدريس وفحص الحواس ومعالجة الفجوات الأساسية، يكون القرار المسؤول هو الإحالة إلى تقييم مهني متكامل يجريه مختصون مؤهلون (مثل اختصاصي علم النفس التربوي أو السريري، واختصاصي اللغة والنطق عند الحاجة، بالتنسيق مع الأسرة والمدرسة). ولا يجوز لأي معلم أو والد أو مقال عام إصدار تشخيص نهائي بمفرده.\n\nوبانتظار التقييم أو بالتوازي معه، تُحدث التعديلات البسيطة فرقًا عميقًا: إتاحة وقت إضافي مناسب في الاختبارات، وتجزئة التعليمات المكتوبة، والسماح بالوسائل الصوتية أو الإجابة الشفهية أحيانًا، والتركيز على الفكرة الأساسية دون خصم قاسٍ على الخط أو الإملاء حين لا يكون الإملاء هدف الاختبار.',
        bodyEn:
          'When specific difficulties persist despite sound instruction, clear vision and hearing, and targeted catch-up support, the responsible step is a qualified multidisciplinary evaluation—conducted by licensed educational or clinical psychologists, alongside speech-language specialists where relevant, in partnership with family and school. No teacher, parent, or general article can issue a formal diagnosis alone.\n\nMeanwhile, practical accommodations make an immediate difference in dignity and access: appropriate extra exam time, chunked written directions, audio options or oral responses where suitable, and grading core understanding without harsh penalties on handwriting or spelling when those are not the skill under assessment.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-I-001'],
      },
      {
        key: 'dignity_and_mercy',
        headingAr: 'صون قلب المتعلم من الوصم والإحباط',
        headingEn: 'Shielding Learners from Shame and Learned Helplessness',
        epistemicTag: 'I',
        bodyAr:
          'أخطر ما في صعوبات التعلم غير المكتشفة ليس العلامة المنخفضة في المادة، بل القصة القاسية التي يصدّقها المتعلم عن نفسه: «أنا غبي»، «لا فائدة من المحاولة». وحين يقف المربي والأسرة بصدق ورحمة إلى جانبه، فيسمّيان الصعوبة باسمها العلمي الهادئ دون تضخيم ولا إنكار، ويحتفيان بمواطن قوته العملية والأدبية والإنسانية، يتبدّل المشهد من خجل صامت إلى ثقة راسخة وقدرة على التقدّم بمساره الخاص.',
        bodyEn:
          'The heaviest harm of an unrecognized learning difficulty is rarely the low mark itself, but the cruel story the learner starts believing: "I am stupid; trying is pointless." When family and educators stand beside the learner with calm realism and mercy—naming the hurdle honestly without exaggeration or denial, and nurturing genuine strengths alongside targeted support—quiet shame gives way to durable self-respect and steady progress.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار خط الطالب السيئ أو بطء قراءته دليلًا قاطعًا على الكسل أو ضعف الذكاء.',
      'تأجيل التقييم المتخصص خشية «الوصم»، مما يضاعف إحباط المتعلم وتأخره مع مرور السنوات.',
      'الاكتفاء بالدعاء أو التشجيع المعنوي مع إهمال التدخل التربوي المنظم والتسهيلات العملية.',
      'الظن بأن صعوبات التعلم تزول بالعقاب أو التكرار القاسي للصفحة نفسها عشرات المرات.',
    ],
    misconceptionsEn: [
      'Assuming messy handwriting or slow reading proves laziness or low intellect.',
      'Delaying professional assessment out of fear of labels, inadvertently deepening years of frustration.',
      'Relying solely on encouragement or spiritual reminders while neglecting structured educational support and accommodations.',
      'Expecting harsh punishment or endless copying of the same page to cure a specific learning difficulty.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي دروس التقوية العامة للتعامل مع صعوبات التعلم النوعية؟',
        a: 'إذا كان التعثر ناتجًا عن فجوة تدريس سابقة فقد تكفي، أما صعوبات التعلم النوعية فتحتاج عادةً إلى أساليب منظّمة متخصصة مبنية على نتائج تقييم مهني دقيق، لا مجرد إعادة الشرح نفسه بصوت أعلى.',
      },
      {
        q: 'كيف أُخبر الطفل أو الشاب عن حاجته لدعم تعليمي دون أن يشعر بالنقص؟',
        a: 'بلغة هادئة وصادقة: «كل عقل له نقاط قوة وطرق تناسبه؛ هناك مهارة تحتاج معك تدريبًا مختلفًا ووقتًا أطول قليلًا، وسنستعين بمتخصص يساعدنا على فهم أنسب طريقة لك».',
      },
    ],
    faqsEn: [
      {
        q: 'Is standard after-school tutoring enough for specific learning difficulties?',
        a: 'For simple instructional gaps, often yes. Specific learning difficulties usually call for structured, specialist-informed methods tailored to a professional evaluation—not simply repeating the same lesson louder.',
      },
      {
        q: 'How can a family explain learning support to a child or teen without making them feel defective?',
        a: 'Use calm, matter-of-fact words: "Every mind has distinct strengths and routes. One skill simply needs a different strategy and a bit more time, and we are teaming up with someone skilled at finding what works best for you."',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-P-006', 'REF-I-001'],
  },

  'M04.B04.C01.S01.A08': {
    articleId: 'M04.B04.C01.S01.A08',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-032', 'WRK-035'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة عشرة (بحث موسوعي): يتناول اضطرابات النمو العصبي من زاوية الدعم التعليمي والتكامل بين الأسرة والمدرسة والاختصاصي وحفظ الكرامة ومنع الوصم، مع الإبقاء على التفصيل السريري للمجلد الخامس لاحقًا.',
    editorialNoteEn:
      'Phase 16 authoring (encyclopedic research): approaches neurodevelopmental considerations through an educational-support lens—home, school, and specialist coordination, sensory dignity, and anti-stigma—leaving clinical deep dives for Volume 5.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية وعصبية ونفسية وتربوية وحقوقية وشرعية بشرية مستقلة حول اعتبارات اضطرابات النمو العصبي في البيئة المدرسية',
      'التنسيق المستقبلي مع المجلد الخامس (المبحث السريري المرتبط) عند بدء تأليفه',
    ],
    openVerificationItemsEn: [
      'Independent human medical, neurological, psychological, educational, rights, and ethical reviews of neurodevelopmental considerations in schools',
      'Future alignment check with Volume 5’s clinical entry when authoring begins there',
    ],
    sections: [
      {
        key: 'educational_scope',
        headingAr: 'نظرة تعليمية داعمة لا استعراض تشخيصي',
        headingEn: 'An Educational-Support Lens, Not a Diagnostic Manual',
        epistemicTag: 'P',
        bodyAr:
          'تضم المظلة المعروفة في الأدلة الطبية الحديثة مثل الدليل التشخيصي الإحصائي والتصنيف الدولي للأمراض طيفًا واسعًا من الاختلافات النمائية العصبية المبكرة التي تؤثر في التواصل الاجتماعي، أو تنظيم الانتباه والحركة، أو اللغة، أو التناسق الحركي، أو التعلّم. ولا يتصدى هذا المبحث التعليمي لوصف التشخيصات السريرية أو اقتراح علاجات دوائية، بل يركّز على سؤال عملي إنساني: كيف تتعامل المدرسة والأسرة بكرامة ووعي مع متعلم يختلف نظامه العصبي عن النمط السائد في الصف؟\n\nالقاعدة الأولى هي منع الوصم الأخلاقي أو الديني: فهذه الاختلافات ليست عقوبةً إلهية، ولا دليلًا على ضعف إيمان الوالدين، ولا نتاج «دلال زائد»؛ بل حالات نمائية لها أُسس بيولوجية وتفاعلية تتطلب فهمًا هادئًا وتعاونًا مهنيًا.',
        bodyEn:
          'Under modern medical classifications such as DSM-5-TR and ICD-11, neurodevelopmental conditions encompass a broad range of early-emerging differences affecting social communication, attention and executive regulation, speech and language, motor coordination, or learning. This educational chapter does not diagnose conditions or prescribe treatments; it answers a practical human question: how do families and schools partner with dignity when a learner’s nervous system works differently from the classroom default?\n\nThe first rule is clearing away moral or religious stigma. Neurodevelopmental differences are never divine punishment, proof of weak faith, or the result of "spoiling" a child; they are recognized developmental variations deserving calm understanding and professional collaboration.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005'],
      },
      {
        key: 'three_way_partnership',
        headingAr: 'مثلث التكامل: الأسرة والمدرسة والمختص المؤهل',
        headingEn: 'The Three-Way Partnership: Home, School, and Specialist',
        epistemicTag: 'P',
        bodyAr:
          'ينهار الدعم التعليمي حين يعمل كل طرف في جزيرة معزولة: مدرسة تشتكي دون استماع، أو أسرة تُنكر القلق خوفًا من نظرة الناس، أو نصائح متناثرة غير متفق عليها. وتُظهر الممارسة التربوية والصحية المسؤولة أن أفضل نتائج النمو والكرامة تتحقق حين يتكامل المثلث بوضوح وخصوصية:',
        bodyEn:
          'Support falters when adults operate in isolated corners—a school complaining without listening, a family denying concern out of fear of social judgment, or contradictory advice pulling a learner in opposite directions. Responsible practice shows that learners thrive best when home, school, and licensed specialists share clear, confidential goals:',
        bulletsAr: [
          'دور الأسرة: رصد الملاحظات اليومية بهدوء، والالتزام بخطة المتابعة الطبية أو السلوكية عند وجودها، وحماية الطفل من اللوم والمقارنة داخل البيت.',
          'دور المدرسة والمعلم: تنفيذ التعديلات البيئية والتربوية الموصى بها (كالجداول البصرية الواضحة، وتخفيف الضجيج الحسي، والانتقال الممهّد بين الأنشطة)، وحفظ خصوصية الطالب.',
          'دور الاختصاصي المرخص: إجراء التقييم المتكامل ووضع توصيات قابلة للتطبيق الواقعي، ومراجعة التقدم دوريًا دون تعميم قوالب جامدة.',
          'صوت المتعلم نفسه: إشراكه بقدر عمره وفهمه في تحديد ما يريحه وما يربكه، لأن الكرامة تبدأ بالإنصات لصاحب الشأن.',
        ],
        bulletsEn: [
          'Family role: keeping calm daily observations, coordinating recommended clinical or behavioral supports, and shielding the learner from blame or comparisons at home.',
          'School and teacher role: implementing realistic classroom accommodations (clear visual routines, reduced sensory overload, gentle transitions) while safeguarding confidentiality.',
          'Licensed specialist role: completing thorough evaluations, translating findings into practical school-ready strategies, and reviewing progress over time.',
          'The learner’s own voice: inviting age-appropriate input on what feels soothing or overwhelming, because dignity starts with listening.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-001'],
      },
      {
        key: 'sensory_safety_and_bullying',
        headingAr: 'الأمان الحسي والوقاية من التنمر وبناء بيئة دامجة',
        headingEn: 'Sensory Safety, Anti-Bullying, and Genuine Inclusion',
        epistemicTag: 'I',
        bodyAr:
          'لا يُختصر الدمج التربوي في وضع مقعد للطفل داخل القاعة نفسها دون تعديل البيئة أو حماية علاقاته بالزملاء. قد يكون ضوءٌ شديد أو جرس مفاجئ أو سخرية متكررة في الفسحة كافيةً لإطلاق نوبة ضيق شديدة يُساء تفسيرها على أنها «عدوانية». والرحمة التربوية المسؤولة تُدرّب الصف كله على أدب الاختلاف والاحترام، وتمنع التنمر بحزم، وتُقيم الجسور على أساس القيمة الإنسانية الثابتة لا التطابق الكامل في السلوك.',
        bodyEn:
          'True inclusion means far more than placing an extra chair inside the room while leaving the environment untouched. Harsh fluorescent flicker, sudden bells, or quiet teasing at recess can trigger intense overwhelm that adults misread as defiance. Responsible educational mercy teaches the entire class how to treat differences gracefully, stops bullying firmly, and roots belonging in shared human dignity rather than behavioral conformity.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'limits_and_honesty',
        headingAr: 'حدود التوقعات ورفض الوعود الزائفة',
        headingEn: 'Honest Limits and Rejecting False Miracle Promises',
        epistemicTag: 'P',
        bodyAr:
          'تستدعي الأمانة العلمية والرحمة بالأسر الحذر الشديد من أي إعلانات أو وصفات شعبية أو برامج تجارية غير مسندة تدّعي «شفاءً سريعًا مضمونًا» لاضطرابات النمو العصبي، كما تستدعي الاعتراف بأن احتياجات المتعلم تتطور عبر المراحل الدراسية (من الطفولة إلى المراهقة والشباب). والهدف الواقعي الكريم ليس محو فرادته ليُشبه الجميع، بل بناء استقلاليته ومهاراته وجودة حياته بأقصى ما تسمح به قدراته والبيئة الداعمة.',
        bodyEn:
          'Scientific honesty and compassion require firm caution against unproven commercial programs or miracle remedies promising quick guaranteed cures. They also recognize that support needs shift from early childhood through adolescence and young adulthood. The dignified goal is never erasing a learner’s individuality to force conformity, but strengthening independence, communication, meaningful learning, and quality of life.',
        citationIds: ['REF-P-006', 'REF-P-009', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'إلقاء اللوم على الأم أو تربية المنزل باعتبارها سببًا مباشرًا لاضطرابات النمو العصبي.',
      'تأجيل الاستشارة المتخصصة أملًا في أن «يزول كل شيء وحده مع الكبر» حين تكون المؤشرات واضحة ومستمرة.',
      'معاملة صمت الطفل أو تجنّبه للنظر أو تحرّكه المستمر كدليل تلقائي على الوقاحة أو عدم الاهتمام.',
      'الاعتماد على برامج غير موثقة تدّعي نتائج فورية دون سند علمي أو إشراف مرخّص.',
    ],
    misconceptionsEn: [
      'Blaming mothers or parenting style as the direct cause of neurodevelopmental conditions.',
      'Postponing professional consultation in the hope that clear, persistent differences will simply vanish with age.',
      'Interpreting reduced eye contact, quiet withdrawal, or restlessness as automatic rudeness.',
      'Investing trust in unverified programs promising instant cures without scientific evidence or licensed oversight.',
    ],
    faqsAr: [
      {
        q: 'هل يستلزم كل اختلاف في التواصل أو النشاط وجود اضطراب نمو عصبي؟',
        a: 'لا؛ فالأطفال واليافعون يختلفون طبيعيًا في طباعهم ومزاجهم وسرعة نموهم. ولا يُفكَّر في التقييم المتخصص إلا عندما تتكرر المؤشرات وتستمر عبر سياقات متعددة وتؤثر بوضوح في التعلم أو التكيف اليومي.',
      },
      {
        q: 'كيف تسند المدرسة الزملاء لفهم الاختلاف دون كشف أسرار الطالب الطبية؟',
        a: 'ببناء ثقافة عامة تحترم تنوّع طرق التعلم واللعب والراحة للجميع، وحماية حق الطالب في أن يشارك أو لا يشارك معلوماته الخاصة وفق قراره وقرار أسرته.',
      },
    ],
    faqsEn: [
      {
        q: 'Does every quirk in speech, play, or energy signal a neurodevelopmental disorder?',
        a: 'No. Children and youths vary widely in temperament and developmental timing. Specialist evaluation is considered when notable patterns persist across settings and genuinely affect learning or daily functioning.',
      },
      {
        q: 'How can a school help peers understand differences without exposing private medical details?',
        a: 'By cultivating a whole-class culture that respects diverse paces, communication styles, and comfort needs—leaving any personal disclosure strictly up to the learner and family.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-006', 'REF-P-009', 'REF-E-001', 'REF-I-001'],
  },

  'M04.B04.C01.S01.A09': {
    articleId: 'M04.B04.C01.S01.A09',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-031', 'WRK-028', 'WRK-019', 'WRK-010'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة عشرة (دراسة تحليلية — خاتمة الكتاب الرابع): تفصل قيمة الإنسان عن الدرجة الدراسية، وتحلّل تعدد أسباب التعثر والفشل، وتبني خطة نهوض كريمة ورحيمة ومؤشرات طلب المساندة النفسية أو الطبية.',
    editorialNoteEn:
      'Phase 16 authoring (analytical study — Book 4 conclusion): separates human worth from grades, maps multi-factorial causes of academic setbacks, builds compassionate recovery habits, and flags when clinical support is warranted.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وتربوية وشرعية بشرية مستقلة حول التعامل مع الفشل الدراسي ومؤشرات القلق والاكتئاب الدراسي عند الطلاب',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, educational, and ethical reviews on academic failure recovery and signs of student distress or depression',
    ],
    sections: [
      {
        key: 'worth_vs_score',
        headingAr: 'الفصل الحاسم بين نتيجة الامتحان وقيمة الإنسان',
        headingEn: 'Separating an Exam Score from a Human Life',
        epistemicTag: 'Q',
        bodyAr:
          'من أثقل الجروح التي يخلّفها النظام التعليمي المتنافس أن يتحوّل الرقم المكتوب في أعلى الورقة إلى حكم شامل على قيمة الإنسان في عين نفسه وأعين أسرته. غير أن الدرجة الدراسية في حقيقتها مؤشر محدود الأبعاد يقيس أداءً محددًا في ساعة معيّنة وظرف معيّن ومهارة معيّنة، ولا تقيس الكرامة الإنسانية، ولا الصدق، ولا الرحمة، ولا الإبداع العملي، ولا إمكانية النضج المستقبلي.\n\nوتقرّر سورة الإسراء تكريم بني آدم تكريمًا ثابتًا لا يُسحب عند أول رسوب أو تعثر. وحين يستوعب البيت والمدرسة هذا الفصل الحاسم، يتحوّل الفشل الدراسي من مأساة تحطّم الهوية إلى واقعة تعليمية قابلة للتشخيص والإصلاح.',
        bodyEn:
          'One of the heaviest wounds left by hyper-competitive schooling is letting a number at the top of a sheet pose as a verdict on a person’s worth. In truth, a grade is a narrow snapshot capturing one slice of performance under one clock and set of conditions. It never measures human dignity, honesty, mercy, practical inventiveness, or future growth.\n\nSurah Al-Isra affirms the abiding dignity granted to humankind—dignity that is never revoked by a failed test or rough semester. Once home and school internalize that distinction, academic failure shifts from an identity-shattering tragedy into a solvable learning event.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'diagnosing_setback_factors',
        headingAr: 'تفكيك أسباب التعثر بدل لوم الذات الأعمى',
        headingEn: 'Mapping the Real Causes Instead of Blind Self-Blame',
        epistemicTag: 'P',
        bodyAr:
          'قلّما يعود الفشل الدراسي إلى سبب وحيد سطحي؛ بل يتكوّن عادةً من تلاقي عوامل متعددة تتطلب فحصًا هادئًا قبل بناء خطة العودة:',
        bodyEn:
          'Academic setbacks rarely spring from a single shallow flaw. They usually emerge where several manageable factors overlap—each deserving calm inspection before crafting a comeback plan:',
        bulletsAr: [
          'خلل في استراتيجية المذاكرة: الاعتماد على القراءة السلبية والتأجيل بدل الاسترجاع والمراجعة المتباعدة.',
          'تراكم الفجوات السابقة: صعوبة موضوع اليوم لأن أساسه قبل عام لم يُفهم كما ينبغي.',
          'الإرهاق والقلق العالي: قلة النوم، والخوف الزائد من التخييب، أو الضغوط الأسرية والاقتصادية.',
          'عدم ملاءمة المسار أو وجود صعوبة غير مكتشفة: حاجة إلى توجيه دراسي مختلف أو تقييم متخصص لصعوبات التعلم أو الانتباه.',
        ],
        bulletsEn: [
          'Strategy mismatch: leaning on passive rereading and last-minute cramming instead of spaced retrieval.',
          'Earlier foundation gaps: struggling with today’s chapter because a key stepping stone from last year never clicked.',
          'Exhaustion and acute anxiety: poor sleep, crushing fear of disappointing family, or economic and household stress.',
          'Misaligned path or unrecognized difficulty: needing a better-suited track or formal evaluation for learning or attention challenges.',
        ],
        citationIds: ['REF-P-004', 'REF-P-016', 'REF-P-017'],
      },
      {
        key: 'rebuilding_with_furusiyyah',
        headingAr: 'النهوض الهادئ: من الخجل إلى الفروسية والرحمة',
        headingEn: 'Rebuilding Agency Through Honesty, Resilience, and Mercy',
        epistemicTag: 'T',
        bodyAr:
          'تتجلى الفروسية الفكرية عند التعثر في شجاعة الاعتراف بالواقع دون كذب ولا جلد ذات، كما يذكّر ابن الجوزي في تأملاته الهادئة حول محاسبة النفس دون تيئيسها، وابن حزم في واقعية النظر إلى العيوب وإصلاحها. فالخطوة العملية تبدأ بتسمية الفجوة بدقة، ثم تجزئة الإصلاح إلى هدف صغير قابل للتحقيق خلال أسبوع، وطلب المعونة من معلم أو مرشد دون خجل.\n\nويقتضي الصدق التربوي أخيرًا التنبيه الواضح: إذا اقترن الفشل الدراسي بانسحاب اجتماعي شديد، أو أرق ممتد، أو يأس حاد من المستقبل، أو أفكار لإيذاء النفس، فلا يكفي الحديث عن «تنظيم جدول المذاكرة»؛ بل يصبح اللجوء إلى طبيب أو اختصاصي نفسي مرخّص مسؤوليةً عاجلة ورحمةً واجبة لحماية حياة المتعلم وسلامته.',
        bodyEn:
          'Intellectual courage shines brightest after a stumble: facing what happened honestly without denial or cruel self-destruction, echoing Ibn al-Jawzi’s gentle self-reflection and Ibn Hazm’s clear-eyed realism toward repair. Recovery begins by naming the gap concretely, carving out one achievable step for the coming week, and asking a teacher, peer, or advisor for help without shame.\n\nAnd honest educational guidance states a clear safety line: if academic collapse is paired with severe withdrawal, persistent sleeplessness, hopelessness, or thoughts of self-harm, a study schedule is not enough. Reaching a licensed physician or mental-health professional becomes an urgent act of care and responsibility.',
        citationIds: ['REF-T-004', 'REF-T-016', 'REF-P-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن القسوة اللفظية أو العقاب المهين يدفعان الطالب المتعثر إلى التفوّق في الفصل التالي.',
      'تفسير كل تعثر في مادة أو فصل دراسي بأنه دليل على فشل الحياة كلها أو إغلاق كل الأبواب.',
      'اعتبار طلب المساعدة الأكاديمية أو النفسية علامة ضعف بدل عدّها وعيًا ومسؤولية.',
    ],
    misconceptionsEn: [
      'Believing harsh lecturing or public humiliation motivates a struggling student to bounce back stronger.',
      'Reading a single rough course or semester as proof of lifelong failure.',
      'Treating academic tutoring or mental-health support as weakness rather than wise stewardship.',
    ],
    faqsAr: [
      {
        q: 'ما أول سؤال ينبغي أن يطرحه الوالد عند عودة ابنه بنتيجة ضعيفة؟',
        a: 'بدل سؤال اللوم «لماذا فعلت هذا بنا؟»، ابدأ بسؤال الاستيعاب الهادئ: «أنا معك أولًا، حدثني بهدوء: أين شعرتَ أن الصعوبة الحقيقية بدأت؟». هذا المدخل يحفظ الثقة ويكشف الأسباب الواقعية.',
      },
      {
        q: 'هل يُعد تغيير التخصص أو المسار التعليمي هروبًا من الفشل؟',
        a: 'ليس بالضرورة؛ فمراجعة المسار حين يتضح أنه لا يوافق القدرات أو القيم أو الغايات، بعد استشارة حكيمة وتجربة جادة، قرار ناضج لا هروب جبان.',
      },
    ],
    faqsEn: [
      {
        q: 'What is the best first question a parent can ask after a disappointing grade?',
        a: 'Instead of "How could you do this to us?", begin with steady presence: "I am in your corner first. Walk me calmly through where things started feeling hard." That preserves trust and uncovers the real cause.',
      },
      {
        q: 'Is changing a major or study track simply running away from failure?',
        a: 'Not necessarily. Reassessing a path after serious effort and wise counsel—when it clearly clashes with genuine strengths or life goals—reflects maturity rather than defeat.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-004', 'REF-T-016', 'REF-P-001', 'REF-P-004', 'REF-P-016', 'REF-P-017', 'REF-I-001'],
  },
};
