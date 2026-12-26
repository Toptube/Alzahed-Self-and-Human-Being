import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 23 — Volume V, Book 6 (M05.B06): موضوعات الصحة النفسية الخاصة
 * (Special Mental Health Topics) — Closing Volume V (M05: 43/43 internally)
 *
 * All 9 immutable topics from the live M05 structure (exact match with M05_AUTHORING_PLAN):
 *   Chapter 1 (C01.S01 — مباحث موضوعات الصحة النفسية الخاصة):
 *     - M05.B06.C01.S01.A01 — اضطرابات النوم (Sleep Disorders) [Analytical Study]
 *     - M05.B06.C01.S01.A02 — اضطرابات الأكل (Eating Disorders) [Encyclopedic Research]
 *     - M05.B06.C01.S01.A03 — الإدمان (Addiction) [Encyclopedic Research]
 *     - M05.B06.C01.S01.A04 — الإيذاء النفسي (Psychological Abuse) [Encyclopedic Research]
 *     - M05.B06.C01.S01.A05 — إيذاء الذات والانتحار: التوعية والوقاية وطلب المساعدة (Self-Harm & Suicide Prevention) [Encyclopedic Research]
 *     - M05.B06.C01.S01.A06 — الاحتراق النفسي (Burnout) [Analytical Study]
 *     - M05.B06.C01.S01.A07 — الوحدة والعزلة (Loneliness & Isolation) [Analytical Study]
 *     - M05.B06.C01.S01.A08 — اضطرابات التكيف (Adjustment Disorders) [Analytical Study]
 *   Chapter 2 (C02.S01 — مباحث مسؤولية المجتمع والوقاية وتيسير طلب المساعدة):
 *     - M05.B06.C02.S01.A01 — مناهضة وصمة المرض النفسي ومسؤولية المجتمع في تيسير العلاج (Reducing Stigma & Enabling Access to Mental Health Care) [Encyclopedic Research]
 *
 * High-sensitivity, medical, anti-stigma & editorial invariants strictly enforced:
 *   - Uses approved bulletsAr / bulletsEn field names only.
 *   - Pure Arabic prose (Arabic-Indic numerals, zero Latin letters/acronyms, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic characters, zero raw IDs/epistemic tags).
 *   - Eating disorders (A02): zero triggering weights/calories/numbers, zero restriction/purging cues.
 *   - Addiction (A03): warns firmly against unsafe solo withdrawal; requires supervised medical care.
 *   - Psychological abuse (A04): zero victim-blaming, no premature forced reconciliation, safety first.
 *   - Self-harm/suicide (A05): strict WHO/IASP 2023 (REF-E-002) compliance — ZERO methods/tools/details,
 *     zero fatalism, zero threats/takfir/shaming grieving families, urgent local emergency escalation.
 *   - Burnout (A06): reflects ICD-11 occupational phenomenon framing without medicalizing exhaustion alone.
 *   - Zero medication dosages, zero advice to stop/alter treatment, zero cure promises.
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M05_B06: Record<string, FullArticleContent> = {
  'M05.B06.C01.S01.A01': {
    articleId: 'M05.B06.C01.S01.A01',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-034', 'WRK-035', 'WRK-001'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والعشرين (دراسة تحليلية): يفصل بين ليلة الأرق العابرة واضطرابات النوم السريرية المستمرة، ويوضّح علاقتها الثنائية بالانتباه والمزاج والصحة الجسدية، مع قواعد عناية يومية آمنة دون وصفات دوائية أو مهدئات ذاتية.',
    editorialNoteEn:
      'Phase 23 authoring (analytical study): distinguishes occasional sleepless nights from persistent clinical sleep disorders, explores bidirectional links with attention, mood, and physical health, and presents safe sleep hygiene without sedative prescriptions.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychological, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية لطب النوم ونفسية بشرية مستقلة لتدقيق الفروق بين الأرق المزمن وانقطاع النفس النومي واضطرابات الإيقاع اليومي',
      'مطابقة طبعات وصفحات المرجع المصنَّف قيد التحقق الجزئي (صحيح البخاري)',
    ],
    openVerificationItemsEn: [
      'Independent human sleep-medicine and psychiatric review differentiating chronic insomnia, sleep apnea, and circadian disruptions',
      'Manual print-edition and page check for partially verified reference (Sahih al-Bukhari)',
    ],
    sections: [
      {
        key: 'occasional_vs_clinical_sleep',
        headingAr: 'بين الأرق العابر واضطرابات النوم المستمرة',
        headingEn: 'Passing Sleeplessness vs. Clinical Sleep Disorders',
        epistemicTag: 'P',
        bodyAr:
          'يتعثر نوم معظم البشر لليلة أو عدة ليالٍ عند السفر أو القلق قبل اختبار أو حدوث ظرف طارئ؛ وهذا تفاعل طبيعي عابر يعود عادةً إلى توازنه بعد زوال السبب. أما اضطرابات النوم السريرية فتستمر أسابيع أو شهورًا وتترك أثرًا ملموسًا في اليقظة النهارية والتركيز وسلامة القيادة والأداء المهني والعلاقات.\n\nوتشير المراجع الطبية إلى عائلات متعددة لا تختصرها كلمة «أرق» وحدها:',
        bodyEn:
          'Almost everyone sleeps poorly for a night or two before an exam, during travel, or amid acute stress; such temporary shifts usually resolve on their own. Clinical sleep disorders, by contrast, persist across weeks or months and measurably impair daytime alertness, focus, driving safety, work, and relationships.\n\nDiagnostic manuals describe multiple distinct categories beyond simple insomnia:',
        bulletsAr: [
          'الأرق المزمن: صعوبة متكررة في بدء النوم أو الاستمرار فيه أو الاستيقاظ المبكر رغم توفر فرصة كافية للنوم.',
          'اضطرابات التنفس أثناء النوم: مثل انقطاع النفس النومي المصحوب بشخير مرتفع أو اختناق ليلي أو نعاس نهاري شديد، ويتطلب فحصًا طبيًا متخصصًا.',
          'اضطرابات الإيقاع اليومي والعمل بنظام المناوبات: اختلال توقيت الساعة البيولوجية عن متطلبات الحياة اليومية.',
          'أعراض مرتبطة باضطرابات أخرى: كثيرًا ما تتداخل مشكلات النوم مع القلق والاكتئاب والألم المزمن والأدوية أو الغدة الدرقية بعلاقة ثنائية الاتجاه لا سبب واحد منفرد.',
        ],
        bulletsEn: [
          'Chronic insomnia: recurring trouble falling asleep, staying asleep, or waking too early despite adequate opportunity for rest.',
          'Sleep-related breathing disorders: such as sleep apnea marked by loud snoring, gasping, or heavy daytime drowsiness—requiring formal medical evaluation.',
          'Circadian-rhythm disruptions: misalignment between the internal biological clock and daily schedules, including shift-work strain.',
          'Bidirectional overlap: sleep problems frequently interact with anxiety, depression, chronic pain, medications, or thyroid conditions rather than stemming from a single cause.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005'],
      },
      {
        key: 'safe_sleep_care_and_medical_boundaries',
        headingAr: 'العناية اليومية الآمنة ومتى يحتاج النوم إلى طبيب؟',
        headingEn: 'Safe Sleep Habits and When to Consult a Specialist',
        epistemicTag: 'P',
        bodyAr:
          'تُعدّ عادات تنظيم النوم خطوة وقائية مفيدة: تثبيت مواعيد الاستيقاظ قدر الإمكان، وتقليل الإضاءة الساطعة والشاشات قبل النوم، والحد من المنبهات في النصف الثاني من اليوم، وتهيئة غرفة هادئة ومعتدلة الحرارة. غير أن هذه العادات لا تُغني وحدها عن العلاج المتخصص في الحالات المزمنة؛ إذ تشير الأدبيات الطبية إلى فاعلية العلاج السلوكي المعرفي المخصّص للأرق بإشراف مؤهل، وإلى ضرورة الفحص الطبي عند الشك بانقطاع النفس النومي أو النعاس المفاجئ أثناء النهار.\n\nولا تُقدَّم في هذه الموسوعة أي توصيات بتناول مهدئات أو مكملات أو جرعات، ولا يُنصح بإيقاف دواء منوّم موصوف أو تغييره دون استشارة الطبيب المعالج.',
        bodyEn:
          'Consistent sleep habits offer valuable prevention: keeping steady wake times, dimming bright screens before bed, limiting late caffeine, and preparing a quiet comfortable room. Yet hygiene alone rarely resolves entrenched disorders; clinical guidelines highlight structured cognitive-behavioral therapy for insomnia under qualified care, alongside medical sleep studies whenever apnea or excessive daytime sleepiness is suspected.\n\nThis encyclopedia lists zero sedatives, supplements, or dosages, and advises against stopping or changing prescribed sleep medications without consulting the prescribing physician.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'rest_balance_and_pillars',
        headingAr: 'حق الجسد في الراحة والأركان الأخلاقية الثلاثة',
        headingEn: 'The Body’s Right to Rest and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'يُقرّ الهدي النبوي — كما يرويه صحيح البخاري في كتاب الصوم — بحق الجسد والبدن في الراحة والاعتدال، رافضًا إرهاق النفس بالاستنزاف المستمر بدعوى المثالية أو التفاني. ولا يُعدّ الأرق دليلًا على ضعف الإيمان أو قلة الطمأنينة؛ فالزهد يحرّر الإنسان من عبودية الإنتاج المتواصل والسهر الاستهلاكي؛ والفروسية تقتضي الصدق مع حدود الجسد وطلب الفحص عند تعثر النوم حفاظًا على سلامة النفس والآخرين؛ والرحمة تدعو إلى اللطف بالمُنهَك بدل لومه على تعبه.',
        bodyEn:
          'Prophetic guidance recorded in Sahih al-Bukhari (Book of Fasting) affirms the body’s legitimate right to rest and moderation rather than relentless self-exhaustion. Sleeplessness never proves weak faith or flawed piety: zuhd frees people from worshiping endless productivity and late-night overstimulation; chivalry owns physical limits and seeks medical assessment to protect safety; and mercy offers gentle understanding to the exhausted rather than scolding.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«قلة النوم دليل على الاجتهاد والقوة»: تصور مضر؛ الحرمان المزمن من النوم يُضعف الانتباه والمناعة والحكم المتزن والمزاج.',
      '«كل من يعاني من أرق يجب أن يتناول دواءً منومًا ذاتيًا»: خطأ طبي؛ قد تكون الأعراض مرتبطة بانقطاع نفس أو قلق أو توقيت نوم يحتاج تقييمًا متخصصًا لا استخدامًا عشوائيًا.',
    ],
    misconceptionsEn: [
      '"Running on minimal sleep proves toughness and dedication": harmful myth; chronic sleep loss degrades attention, immunity, emotional steadiness, and judgment.',
      '"Anyone with insomnia should take sleep pills on their own": medically unsafe; underlying apnea, anxiety, or schedule misalignment calls for proper assessment rather than self-medication.',
    ],
    faqsAr: [
      {
        q: 'متى يجب استشارة الطبيب بسبب مشكلات النوم؟',
        a: 'عند استمرار الصعوبة معظم أيام الأسبوع لمدة تتجاوز الشهر، أو وجود شخير شديد وتوقف تنفس أثناء النوم، أو نعاس نهاري يؤثر في السلامة أثناء القيادة أو العمل.',
      },
    ],
    faqsEn: [
      {
        q: 'When should sleep problems prompt a medical visit?',
        a: 'When difficulties occur most nights for more than a month, when loud snoring or gasping interrupts breathing, or when daytime drowsiness jeopardizes driving or workplace safety.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-S-001', 'REF-I-001'],
  },

  'M05.B06.C01.S01.A02': {
    articleId: 'M05.B06.C01.S01.A02',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-030', 'WRK-036', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والعشرين (بحث موسوعي شديد الحساسية): يخلو تمامًا من أي أرقام أو أوزان أو سعرات أو أوصاف مُحفِّزة لتقييد الطعام أو التعويض القهري، ويؤكد أن المظهر الخارجي ليس دليلًا على الصحة أو المرض، ويبرز أهمية التقييم الطبي والنفسي والتغذوي المتكامل.',
    editorialNoteEn:
      'Phase 23 authoring (high-sensitivity encyclopedic research): strictly omits triggering weights, calories, or restrictive/compensatory details, affirms appearance never proves health or illness, and highlights integrated medical, psychological, and nutritional specialist care.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والتغذوية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychiatric, nutritional, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وتغذوية بشرية مستقلة للتأكد من خلو النص من أي محفزات وسلامة الإحالة إلى الرعاية متعددة التخصصات',
      'مطابقة طبعات وصفحات المرجع المصنَّف قيد التحقق الجزئي (آرون بيك)',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric and nutritional review confirming zero triggering cues and safe multidisciplinary referral framing',
      'Manual print-edition and page check for partially verified reference (Aaron Beck)',
    ],
    sections: [
      {
        key: 'clinical_scope_not_appearance',
        headingAr: 'المفهوم العلمي لاضطرابات الأكل: ليست خيارًا مظهريًا',
        headingEn: 'Scientific Scope: Eating Disorders Are Not Lifestyle Choices',
        epistemicTag: 'P',
        bodyAr:
          'اضطرابات الأكل حالات طبية ونفسية جادة تتسم باختلال مستمر في علاقة الإنسان بالطعام أو الجسد أو الأمان الداخلي، وتُحدث ضررًا حقيقيًا على الصحة الجسدية والنفسية والاجتماعية. وهي تختلف تمامًا عن الاهتمام العادي بتغذية متوازنة أو تغيّر الشهية المؤقت خلال مرض عارض أو ضغط عابر.\n\nومن أهم المبادئ العلمية الحديثة أن المظهر الخارجي وحجم الجسد لا يكفيان أبدًا لإثبات وجود اضطراب أكل أو نفيه؛ فقد يواجه إنسان معاناة عميقة ومخاطر طبية صامتة دون أن يظهر ذلك للعين، كما قد يختلف بناء الأجسام بين البشر طبيعيًا دون مرض. ولا تقتصر هذه الاضطرابات على فئة عمرية أو جنس بعينه.',
        bodyEn:
          'Eating disorders are serious medical and psychological conditions marked by persistent disruption in a person’s relationship with food, bodily signals, and emotional safety—carrying genuine physical, psychological, and social harm. They differ fundamentally from ordinary balanced eating or brief appetite changes during illness or stress.\n\nA crucial clinical truth is that outer appearance or body size never proves or rules out an eating disorder. Serious distress and silent medical risk can exist across diverse body builds, and natural physical variation occurs without illness. Nor are eating disorders confined to any single age group or gender.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'cultural_comparison_and_factors',
        headingAr: 'تداخل العوامل النفسية والثقافية وضغط المقارنة الاجتماعية',
        headingEn: 'Interacting Influences and the Pressure of Social Comparison',
        epistemicTag: 'P',
        bodyAr:
          'لا ينشأ اضطراب الأكل من سبب واحد بسيط؛ بل تشير البحوث إلى تفاعل عوامل بيولوجية ونفسية (مثل الكمالية القاسية أو القلق أو صعوبات تنظيم الانفعال أو آثار تجارب مؤلمة) مع ضغوط اجتماعية وثقافية متصاعدة، ومنها ثقافة المقارنة المظهرية والتعليقات الجارحة على أجساد الأطفال واليافعين والراشدين وترويج صور رقمية مثالية معدَّلة لا تمثل الواقع البشري المتنوع.\n\nومع ذلك فإن الثقافة وحدها لا تفسّر كل حالة؛ فاستعمال التعليقات الساخرة أو المديح المشروط بالوزن يُفاقم الهشاشة النفسية، لذا تحث المعايير الوقائية على احترام خصوصية الأجساد والكف عن التقييم المظهري للآخرين أو إرسال رسائل تحكّم غذائي قاسية.',
        bodyEn:
          'No single cause explains eating disorders. Research points to interacting biological and psychological influences—such as harsh perfectionism, anxiety, emotion-regulation strain, or painful experiences—alongside mounting cultural pressures, including social-media comparison, unkind remarks about children’s and adults’ bodies, and heavily edited idealized imagery detached from real human diversity.\n\nCulture alone never explains every case, yet mocking comments or weight-conditional praise worsen vulnerability. Preventive ethics therefore urge respecting bodily privacy and stepping away from commenting on others’ appearance or imposing rigid food control.',
        citationIds: ['REF-P-003', 'REF-P-006'],
      },
      {
        key: 'safe_multidisciplinary_care',
        headingAr: 'التقييم المتكامل وغياب النصائح الغذائية القسرية',
        headingEn: 'Integrated Specialist Care Without Restrictive Advice',
        epistemicTag: 'P',
        bodyAr:
          'نظرًا لأن اضطرابات الأكل قد تمس القلب والجهاز الهضمي والكهرل والعظام والصحة النفسية في آنٍ واحد، فإن التقييم والعلاج يتطلبان فريقًا متعدد التخصصات يضم الطبيب المختص (لمتابعة السلامة الجسدية)، والأخصائي النفسي أو الطبيب النفسي (للتعامل مع القلق والأفكار القهرية والمعتقدات المؤلمة حول الذات)، وأخصائي التغذية العلاجية المؤهل (لوضع خطة آمنة ومتدرجة لاستعادة العلاقة الصحية بالطعام).\n\nوحرصًا على سلامة القارئ، لا تعرض هذه الموسوعة أي أرقام أو أمثلة لقيود غذائية أو ممارسات تعويضية قهرية، ولا تقدّم جداول حمية أو جرعات دوائية، وتنصح بالتوجه الفوري للرعاية الطبية عند وجود إغماء أو دوخة شديدة أو ألم صدر أو ضعف جسدي حاد.',
        bodyEn:
          'Because eating disorders can affect cardiovascular, digestive, metabolic, bone, and psychological health simultaneously, care belongs in a coordinated team: a physician monitoring medical stability, a psychiatrist or clinical psychologist addressing underlying anxiety, rigidity, or distress, and a qualified dietitian guiding safe restoration of a peaceful relationship with food.\n\nFor reader safety, this encyclopedia strictly excludes numeric targets, restrictive diet plans, or descriptions of compensatory behaviors and medications—urging immediate medical care for fainting, severe dizziness, chest pain, or acute physical weakness.',
        bulletsAr: [
          'دور الأسرة الرحيم: تجنّب مراقبة الصحن بتوتر أو إطلاق تعليقات جارحة على المظهر، والتركيز على التعبير عن القلق الحنون ودعم الوصول إلى مختص مؤهل.',
          'تمييز مهم: المظهر العادي لا يبرر تأجيل التقييم إذا لاحظت الأسرة انشغالًا مؤلمًا متكررًا بالطعام أو عزلة أثناء الوجبات أو تراجعًا واضحًا في الطاقة.',
        ],
        bulletsEn: [
          'Compassionate family stance: avoid tense policing of plates or appearance remarks; express warm concern and help connect with qualified professionals.',
          'Important cue: ordinary outward appearance never justifies delaying evaluation if painful preoccupation with food, mealtime isolation, or declining energy persists.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'body_dignity_and_pillars',
        headingAr: 'أمانة الجسد والتحرر من عبودية المظهر',
        headingEn: 'Body Stewardship and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'تُرسّخ الموسوعة أن الجسد أمانة يُكرَّم ويُرعى لا معركةٌ يُعاقَب فيها الإنسان لإرضاء نظرات المجتمع. وهنا يتألق الزهد تحررًا حقيقيًا من استعباد المظاهر والمقاييس الاستهلاكية الزائفة؛ والفروسية رفضًا للتنمر المظهري وصدقًا في حماية الضعفاء والمراهقين من ثقافة الإحراج؛ والرحمة احتواءً للمتألم بصبر ولطف ودعمٍ للوصول إلى رعاية متخصصة تحفظ الحياة والكرامة.',
        bodyEn:
          'The body is a trust deserving steady care—not a battlefield punished to satisfy social scrutiny. Zuhd delivers real inner freedom from enslavement to appearances and consumer beauty myths; chivalry rejects body-based bullying and shields vulnerable youth from shaming; and mercy meets suffering with patience and steady help reaching life-preserving care.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«اضطرابات الأكل تعني فقط السعي للجمال أو التقليد السطحي»: تبسيط مضلل؛ كثيرًا ما ترتبط بمحاولات مؤلمة لضبط القلق والألم الداخلي وفقدان الشعور بالأمان.',
      '«لا يمكن لشخص ذي جسم عادي أن يعاني من اضطراب أكل»: خطأ طبي خطير يؤخّر التشخيص والرعاية.',
    ],
    misconceptionsEn: [
      '"Eating disorders are simply vanity": a misleading myth; they frequently intertwine with painful attempts to manage anxiety, distress, or loss of safety.',
      '"Someone in an ordinary-sized body cannot have an eating disorder": a dangerous misconception that delays timely diagnosis and care.',
    ],
    faqsAr: [
      {
        q: 'كيف أتحدث مع قريب أخشى أنه يعاني من علاقة مؤلمة بالطعام؟',
        a: 'تحدث في لحظة هادئة بعيدًا عن وقت الأكل، دون تعليق على الشكل أو الوزن، وعبّر بصدق عن محبتك وقلقك على راحته وصحته، واعرض مرافقته للتحدث مع طبيب أو مختص مؤهل.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I approach a loved one I worry is struggling with eating?',
        a: 'Choose a calm private moment away from meals, avoid commenting on appearance or weight, share genuine care for their well-being, and offer to accompany them to a physician or qualified clinician.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-006', 'REF-P-008', 'REF-I-001'],
  },

  'M05.B06.C01.S01.A03': {
    articleId: 'M05.B06.C01.S01.A03',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-035', 'WRK-031', 'WRK-018'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والعشرين (بحث موسوعي شديد الحساسية): يفصل بين التعرض والاستخدام الضار والاضطراب السريري للإدمان، ويحذر بصرامة من خطورة الانسحاب المنزلي غير المشرف طبيًا، ويرفض اختزال الإدمان في ضعف الإرادة أو فساد الأخلاق مع حفظ المسؤولية ودعم الأسرة دون تمكين الأذى.',
    editorialNoteEn:
      'Phase 23 authoring (high-sensitivity encyclopedic research): distinguishes exposure, harmful use, and clinical addiction; warns firmly against hazardous unmonitored home withdrawal; rejects reducing addiction to moral corruption; balances biopsychosocial understanding with safety and family boundaries.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychiatric, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وطب إدمان بشرية مستقلة لضبط الفروق بين الاستخدام الضار والاضطراب السريري وتحذيرات الانسحاب الطبي الآمن',
      'مطابقة طبعات وصفحات المرجعين المصنَّفين قيد التحقق الجزئي (باندورا وابن الجوزي)',
    ],
    openVerificationItemsEn: [
      'Independent human addiction-medicine and psychiatric review distinguishing harmful use, clinical disorder, and safe withdrawal warnings',
      'Manual print-edition and page check for partially verified references (Bandura and Ibn al-Jawzi)',
    ],
    sections: [
      {
        key: 'use_harmful_and_addiction',
        headingAr: 'التفريق بين الاستخدام والسلوك الضار والاضطراب الإدماني السريري',
        headingEn: 'Exposure, Harmful Use, and Clinical Addiction',
        epistemicTag: 'P',
        bodyAr:
          'يتعامل الطب النفسي المعاصر مع الإدمان (سواء المتعلق بالمواد كالمخدرات والكحول، أو ببعض السلوكيات القهرية كالمقامرة المرضية) بوصفه اضطرابًا معقدًا يتسم بفقدان متزايد للسيطرة على الاستخدام أو السلوك رغم وضوح أضراره الصحية والنفسية والأسرية والمالية.\n\nولا يصحّ دمج جميع المستويات في وصف واحد؛ فالمختصون يميّزون بين التجربة أو الاستخدام المحدود، والاستخدام الخطر أو الضار الذي يبدأ في إحداث خسائر، والاضطراب السريري الذي تترسخ فيه دوائر الاعتماد والشغف المُلِحّ والتكيّف العصبي، مما يجعل التوقف الفردي أصعب بكثير مما يتصوره غير المختص.',
        bodyEn:
          'Modern psychiatry understands addiction—spanning substance use disorders and select behavioral addictions such as gambling disorder—as a complex condition marked by diminishing control over use or behavior despite mounting health, emotional, relational, and financial harm.\n\nPrecision separates distinct tiers: initial exposure or occasional use, risky or harmful use generating tangible fallout, and clinical addiction in which craving, neural adaptation, and entrenched loops make unaided cessation far harder than onlookers assume.',
        bulletsAr: [
          'عوامل بيولوجية وعصبية: توضّح علوم الأعصاب كيف تتغير دوائر المكافأة والتوتر والكبح مع التكرار، مما يفسّر شدة الإلحاح دون أن يجعل الإنسان بلا إرادة إلى الأبد.',
          'عوامل نفسية واجتماعية: يرتبط الإدمان أحيانًا بمحاولة مؤلمة لتخدير قلق مزمن أو صدمة أو وحدة أو فراغ، وبالتعلّم الاجتماعي وتوفر المادة أو البيئة المحفِّزة — بوصفها روابط محتملة لا سببًا وحيدًا حتميًا.',
        ],
        bulletsEn: [
          'Biological and neural dimensions: neuroscience shows how reward, stress, and braking circuits adapt under repeated exposure, explaining relentless craving without declaring a person permanently helpless.',
          'Psychological and social factors: addiction often intertwines with painful efforts to numb anxiety, trauma, loneliness, or distress alongside social modeling and easy access—acting as interacting risks rather than one inevitable cause.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-017'],
      },
      {
        key: 'unsafe_withdrawal_warning_and_care',
        headingAr: 'تحذير طبي حاسم حول الانسحاب ومسارات العلاج المتخصص',
        headingEn: 'Critical Warning on Withdrawal and Specialist Treatment',
        epistemicTag: 'P',
        bodyAr:
          'أحد أخطر الأخطاء الشائعة أن تحاول الأسرة حبس المصاب أو إجباره على إيقاف مفاجئ لمواد معيّنة داخل المنزل دون إشراف طبي. فانسحاب بعض المواد (مثل الكحول أو المهدئات أو غيرها) قد يسبّب مضاعفات طبية خطيرة ومهدِّدة للحياة. ولذلك تُحذّر الموسوعة بوضوح من أي خطط انسحاب منزلية ذاتية أو وصفات شعبية، وتؤكد أن التقييم والتدخل الطبي المتخصص هما الطريق الآمن.\n\nوبعد مرحلة الاستقرار الطبي الآمن عند الحاجة، يعتمد التعافي طويل الأمد على برامج متكاملة قد تشمل العلاج النفسي المنظم، ومجموعات الدعم الرصينة، ومعالجة الحالات المرافقة كالاكتئاب أو الصدمة، وبناء روتين وعلاقات صحية، تحت إشراف مختصين دون ذكر جرعات دوائية أو وعود تعافٍ مضمون دون انتكاسات.',
        bodyEn:
          'One of the most dangerous mistakes families make is locking someone away or forcing abrupt home withdrawal from substances. Stopping certain substances—including alcohol, sedatives, and others—without medical monitoring can trigger severe, life-threatening complications. This encyclopedia firmly warns against DIY detox plans or folk remedies; supervised medical assessment is essential for safety.\n\nFollowing safe stabilization when needed, lasting recovery typically integrates structured psychotherapy, grounded peer support, treatment of co-occurring conditions such as depression or trauma, and rebuilding daily routines and healthy ties—without medication dosages or guarantees of an effortless path.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'family_boundaries_not_enabling',
        headingAr: 'دعم الأسرة بين الرحمة وعدم تمكين الأذى',
        headingEn: 'Family Support: Compassion Without Enabling Harm',
        epistemicTag: 'I',
        bodyAr:
          'تحتاج الأسرة المتضررة من الإدمان إلى وعي يحميها من طرفين مؤذيين: الأول هو الإهانة والنبذ الدائم الذي يزيد اليأس ويغلق باب طلب العلاج، والثاني هو التستر المفرط وتحمّل كل العواقب المالية والقانونية أو السكوت عن التهديد والاعتداء بدعوى الحفاظ على السمعة، مما يُمكّن استمرار الإدمان ويعرّض الأسرة والأطفال للخطر. فالمسار الصحي يجمع بين الوضوح في رفض الأذى ووضع حدود الأمان، وبين فتح باب العلاج المتخصص كلما ظهر استعداد صادق، مع طلب دعم نفسي للأسرة ذاتها.',
        bodyEn:
          'Families affected by addiction navigate two harmful traps: relentless humiliation and permanent rejection that extinguish hope for treatment, and secretive covering-up that absorbs every financial consequence or excuses threats to protect reputation—inadvertently prolonging addiction and endangering children. Healthy support pairs firm safety boundaries against harm with steady openness to specialist treatment and independent care for family members themselves.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
      {
        key: 'heritage_and_pillars',
        headingAr: 'قراءة التراث الأخلاقي بحدوده والأركان الثلاثة',
        headingEn: 'Ethical Heritage Boundaries and the Three Pillars',
        epistemicTag: 'I',
        bodyAr:
          'ناقش ابن الجوزي في «ذم الهوى» سلطان الرغبات العاجلة على النفس، وتستأنس الموسوعة بهذا العمق الأخلاقي دون اعتباره بديلًا عن إزالة السموم الطبية أو علاج الإدمان السريري؛ إذ لا يُختزل الإدمان في فساد الأخلاق وحده كما لا يُلغي الحاجة إلى التوبة والمسؤولية عن حفظ النفس والآخرين. وفي ميزان الزاهد: الزهد يُحرّر القلب من مطاردة المخدّر العابر والعبودية للشهوة؛ والفروسية تمنح شجاعة الاعتراف بالمشكلة وطلب المساعدة وكفّ الأذى عن الأهل؛ والرحمة تُبقي باب التعافي مفتوحًا دون إذلال أو تشهير.',
        bodyEn:
          'Ibn al-Jawzi examined the pull of immediate craving in Dhamm al-Hawa; this encyclopedia honors that ethical insight without substituting it for medical detoxification or clinical addiction care, since addiction is neither pure moral depravity nor detached from personal accountability to protect oneself and others. Zuhd loosens slavery to temporary escape; chivalry supplies courage to name the struggle, seek care, and repair harm; and mercy keeps recovery dignified and open without public shaming.',
        citationIds: ['REF-T-015', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الإدمان مجرد ضعف إرادة أو قلة دين ويكفي أن يقرر الشخص التوقف»: اختزال خاطئ يتجاهل التكيّف العصبي ومخاطر الانسحاب وضرورة الرعاية المهنية.',
      '«الانتكاسة تعني فشلًا نهائيًا وأن الأمل قد انتهى»: غير صحيح؛ التعافي عملية تدريجية قد تشمل تعثرات تُعالَج بتعديل الخطة لا باليأس والوصم.',
    ],
    misconceptionsEn: [
      '"Addiction is just weak willpower or lack of faith": a false oversimplification ignoring neural adaptation, withdrawal risks, and specialist care.',
      '"A relapse proves permanent failure": inaccurate; recovery is often iterative, and setbacks call for strengthened care rather than despair or shaming.',
    ],
    faqsAr: [
      {
        q: 'هل من الآمن منع شخص معتمد على مادة من تناولها فجأة في المنزل؟',
        a: 'لا؛ فقد يشكّل الانسحاب غير المراقَب لبعض المواد خطرًا طبيًا شديدًا. يجب استشارة طبيب أو مركز علاج إدمان معتمد لتأمين إيقاف آمن ومراقَب طبيًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it safe to force someone dependent on a substance to quit abruptly at home?',
        a: 'No. Unmonitored withdrawal from certain substances can be medically dangerous. Always consult a physician or accredited addiction-treatment center for safe supervised care.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-008', 'REF-P-017', 'REF-T-015', 'REF-I-001'],
  },

  'M05.B06.C01.S01.A04': {
    articleId: 'M05.B06.C01.S01.A04',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-032', 'WRK-041', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والعشرين (بحث موسوعي): يعرّف الإيذاء النفسي والعاطفي كنمط متكرر مؤذٍ مختلف عن الخلاف العابر، ويرفض لوم الضحية أو فرض صلح قسري قبل الأمان، ويفصل بين وضع الحدود وحماية النفس وبين التشخيص العشوائي للمسيء، مع التوجيه للطوارئ عند الخطر الوشيك.',
    editorialNoteEn:
      'Phase 23 authoring (encyclopedic research): defines psychological and emotional abuse as a recurring harmful pattern distinct from ordinary arguments, bars victim-blaming and premature forced reconciliation, separates protective boundaries from armchair-diagnosing the abuser, and highlights emergency escalation for imminent threat.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والأسرية والطارئة والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychological, family, crisis, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية واجتماعية وطارئة بشرية مستقلة لمسارات الحماية والتمييز بين الخلاف العابر ونمط الإيذاء الممتد',
      'مطابقة طبعات وصفحات المرجع المصنَّف قيد التحقق الجزئي (بولبي)',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, social, and crisis-safety review of protective pathways and ordinary conflict vs. abuse patterns',
      'Manual print-edition and page check for partially verified reference (Bowlby)',
    ],
    sections: [
      {
        key: 'conflict_vs_psychological_abuse',
        headingAr: 'بين الخلاف العادي ونمط الإيذاء النفسي المتكرر',
        headingEn: 'Ordinary Conflict vs. Recurring Psychological Abuse',
        epistemicTag: 'P',
        bodyAr:
          'لا تخلو أسرة ولا صداقة ولا بيئة عمل من خلافات ولحظات ضيق واعتذار وإصلاح؛ وهذا جزء من الحياة البشرية المعتادة. أما الإيذاء النفسي والعاطفي فهو نمط متكرر ومقصود أو مسيطر يُضعف شعور الإنسان بالأمان والكرامة والقدرة على الحكم المتزن عبر الوقت، ولا يُشترط فيه وجود أثر جسدي ظاهر كي يكون ضرره حقيقيًا وعميقًا.\n\nوتظهر صوره المتكررة في سياقات متعددة:',
        bodyEn:
          'Every family, friendship, and workplace experiences disagreements, grumpy moments, apologies, and repair. Psychological or emotional abuse differs fundamentally: it is a recurring pattern of control, belittlement, or intimidation that erodes a person’s sense of safety, dignity, and clear judgment over time—leaving real wounds even without visible bruises.\n\nCommon recurring forms appear across home, relational, and workplace settings:',
        bulletsAr: [
          'الإذلال والتحقير المزمن: السخرية من العقل أو المظهر أو القيمة الشخصية بصورة متكررة أو أمام الآخرين.',
          'التشكيك في الواقع: إنكار ما حدث فعليًا أو قلب الأدوار حتى يبدأ المتضرر بالشك في ذاكرته وإدراكه ويلوم نفسه على أذى غيره.',
          'التهديد والترويع والعزل: تقطيع صلات الشخص بأسرته أو أصدقائه الداعمين، أو المراقبة القهرية، أو التهديد بالهجر والإيذاء والفضيحة عند أي اعتراض.',
        ],
        bulletsEn: [
          'Chronic humiliation and belittling: persistent mockery of intelligence, appearance, or worth—privately or before others.',
          'Reality distortion: denying clear facts or reversing blame until the target doubts their own memory and accepts fault for harm done to them.',
          'Intimidation and isolation: cutting off supportive ties, coercive monitoring, or threatening abandonment, ruin, or harm whenever boundaries are raised.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-001'],
      },
      {
        key: 'effects_and_no_armchair_diagnosis',
        headingAr: 'الأثر النفسي ورفض لوم الضحية أو تشخيص المسيء عشوائيًا',
        headingEn: 'Psychological Impact Without Victim-Blame or Armchair Diagnosing',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر المراجعات السريرية أن التعرّض الممتد للإيذاء النفسي يرتبط بزيادة خطر القلق المزمن والاكتئاب واضطرابات النوم وتدنّي تقدير الذات والإنهاك وأعراض الصدمة. ومع ذلك تلتزم الموسوعة بأمانتين متكاملتين: الأولى رفض لوم المتضرر مطلقًا («لو كنت أكثر صبرًا لما حدث هذا»)، فالمسؤولية عن السلوك المؤذي تقع على فاعله لا على ضحيته؛ والثانية رفض التشخيص الشعبي العشوائي للمسيء بأسماء اضطرابات نفسية، إذ يمكن رفض الأذى ووضع الحدود وطلب الحماية والمحاسبة دون إصدار تشخيص سريري من رواية طرف واحد.',
        bodyEn:
          'Clinical reviews link prolonged psychological abuse with heightened risk of chronic anxiety, depression, sleep disruption, eroded self-worth, exhaustion, and trauma symptoms. This encyclopedia holds two twin commitments: first, zero victim-blaming ("if you were more patient this would not happen"), because responsibility for harmful conduct rests strictly with the actor; second, refusing armchair psychiatric labels for abusers—harm can be named, stopped, and held accountable without remote diagnosis.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'safety_first_and_emergency',
        headingAr: 'الأمان أولًا: رفض الصلح القسري واللجوء إلى الحماية',
        headingEn: 'Safety First: Rejecting Forced Reconciliation and Reaching Protection',
        epistemicTag: 'P',
        bodyAr:
          'لا تصلح النصائح السريعة بالمواجهة الحادة أو الصمت المذل كحل عام لجميع الحالات؛ فالأولوية الأولى عند وجود إيذاء متكرر أو تصعيد مخيف هي حماية الأمان النفسي والجسدي بالتواصل السري والآمن مع أشخاص موثوقين وجهات دعم اجتماعي وقانوني ومختص نفسي. ويُحظَر فرض «صلح» أو التسامح الشكلي قبل توقف الأذى وضمان السلامة الفعلية؛ وعند وجود تهديد وشيك بالعنف أو خطر على النفس أو الأطفال يجب التواصل فورًا مع خدمات الطوارئ المحلية وفق مبادئ السلامة المعتمدة دوليًا.',
        bodyEn:
          'No generic tactic—neither reckless confrontation nor silent endurance—suits every situation. Amid recurring or escalating abuse, priority belongs to physical and emotional safety through discreet connection with trusted people, social or legal protection services, and qualified clinicians. Forcing superficial reconciliation before harm stops and safety is secured is unsafe and unjust. Whenever imminent violence or danger to adults or children arises, contact local emergency services immediately under internationally aligned safety guidance.',
        citationIds: ['REF-E-002', 'REF-P-002'],
      },
      {
        key: 'pillars_and_dignity',
        headingAr: 'حفظ الكرامة الإنسانية والأركان الأخلاقية الثلاثة',
        headingEn: 'Guarding Dignity Through the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'تُرسّخ أخلاق الزاهد أن الإيذاء المعنوي ظلم حقيقي لا تبرّره قرابة ولا سلطة ولا شعارات دينية زائفة. فالزهد يحرّر الضحية من الخوف من كلام الناس وتهديد السمعة الذي يبقي كثيرين صامتين في دائرة الأذى؛ والفروسية تقتضي نصرة المظلوم ورفض التواطؤ مع الظلم وحماية الحدود العادلة؛ والرحمة تُصغِي للمتألم بتصديق ولطف دون أن تستثمره أو تستعجل عليه الغفران قبل الأمان.',
        bodyEn:
          'Psychological cruelty is genuine injustice—never excused by kinship, authority, or misused religious language. Zuhd frees targets from fear of gossip and reputation threats that trap people in silence; chivalry stands beside the vulnerable, refuses complicity, and upholds just boundaries; and mercy listens with belief and tenderness without pressuring forgiveness before safety exists.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«ما دام لا يوجد ضرب جسدي فلا يُعدّ الأمر إيذاءً»: خطأ مؤلم؛ الإيذاء النفسي المتكرر يترك آثارًا صحية ونفسية عميقة لا تقل خطورة.',
      '«المسار الصحيح دائمًا هو الصبر الصامت وحفظ السر مهما اشتد الأذى»: فهم غير عادل يعرّض المتضرر والأطفال لمخاطر متصاعدة ويحمي السلوك المؤذي لا الأسرة.',
    ],
    misconceptionsEn: [
      '"If there is no physical hitting, it is not real abuse": painfully false; recurring psychological abuse inflicts profound emotional and physical harm.',
      '"Silent endurance and secrecy always protect the family": an unfair myth that escalates risk and shields harmful behavior rather than loved ones.',
    ],
    faqsAr: [
      {
        q: 'هل يُعدّ الخروج من بيئة مؤذية أو طلب مساعدة مختص عقوقًا أو إخلالًا بالصبر؟',
        a: 'لا. حماية النفس والأطفال من الظلم واللجوء إلى أهل الخبرة والحماية حق أخلاقي وإنساني مشروع، ويختلف جذريًا عن القطيعة غير المبررة.',
      },
    ],
    faqsEn: [
      {
        q: 'Is stepping back from ongoing psychological abuse or seeking protection wrong?',
        a: 'No. Protecting yourself and children from ongoing harm and turning to qualified support and safety resources is ethically legitimate and distinct from unjustified estrangement.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-008', 'REF-E-001', 'REF-E-002', 'REF-I-001'],
  },

  'M05.B06.C01.S01.A05': {
    articleId: 'M05.B06.C01.S01.A05',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-041', 'WRK-039', 'WRK-040', 'WRK-030', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والعشرين (بحث موسوعي بأعلى درجة حساسية): ملتزم بصرامة بإرشادات منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار لعام ٢٠٢٣ — صفر ذكر لأي طرق أو أدوات أو مواقع أو تفاصيل تنفيذية، صفر إدانة أو تكفير أو شماتة أو تخويف، وتوجيه فوري لخدمات الطوارئ المحلية وأقرب جهة طبية عند الخطر الوشيك.',
    editorialNoteEn:
      'Phase 23 authoring (highest-sensitivity encyclopedic research): strictly adheres to WHO/IASP 2023 safe-messaging guidance — zero mention of methods, tools, locations, or details; zero fatalism, threats, moral shaming, or condemnation of grieving families; immediate local emergency escalation for imminent risk.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية الطارئة والنفسية والشرعية واللغوية البشرية لم تبدأ بعد وتُعدّ أولوية قصوى قبل أي اعتماد خارجي.',
    reviewNoteEn: 'Internal editorial publication; independent human emergency-psychiatric, psychological, scriptural, and linguistic reviews have not started yet and remain top priority.',
    openVerificationItemsAr: [
      'مراجعة طبية طارئة ونفسية بشرية مستقلة للتحقق الكامل من معايير التواصل الآمن وعلامات الإنذار ومسارات الإحالة العاجلة',
      'مراجعة شرعية متخصصة مستقلة لصياغة الجمع بين حرمة إيذاء النفس والرحمة بالمفجوعين ورفض التكفير أو الشماتة',
      'مطابقة طبعات وصفحات المرجعين المصنَّفين قيد التحقق الجزئي (آرون بيك وصحيح البخاري)',
    ],
    openVerificationItemsEn: [
      'Independent human emergency-psychiatric review verifying safe messaging, warning signs, and urgent referral guidance',
      'Independent human Sharia-scholar review of phrasing balancing sanctity of life with compassion for bereaved families and rejecting takfir/shaming',
      'Manual print-edition and page check for partially verified references (Aaron Beck and Sahih al-Bukhari)',
    ],
    sections: [
      {
        key: 'humane_language_and_non_fatalism',
        headingAr: 'التوعية الآمنة واللغة الإنسانية الخالية من الوصم أو التفاصيل الضارة',
        headingEn: 'Safe Awareness, Humane Language, and Non-Fatalism',
        epistemicTag: 'E',
        bodyAr:
          'يتطلب الحديث عن إيذاء الذات والانتحار أقصى درجات الأمانة العلمية والرحمة الإنسانية؛ فوفق الإرشادات الدولية المحدَّثة لمنظمة الصحة العالمية والجمعية الدولية لمنع الانتحار لعام ٢٠٢٣، يُمنع منعًا قاطعًا ذكر أي وسائل أو أدوات أو أماكن أو تفاصيل تنفيذية أو صور درامية مؤلمة لأنها قد تُضاعف الخطر لدى من يمر بأزمة.\n\nكما تؤكد الوقاية العلمية أن إيذاء الذات أو الأفكار الانتحارية ليست نتيجة حتمية لأي اضطراب نفسي، وأن إيذاء الذات غير الانتحاري لا يفسَّر بدافع واحد لدى الجميع — فبينما يصفه بعض المتألمين بمحاولة يائسة لتخفيف ضغط داخلي طاغٍ أو شعور بالتخدّر، قد يعكس لدى آخرين صرخة استغاثة صامتة لا تَلقى مَن يسمعها. ولذلك نرفض اختزاله بعبارة جارحة مثل «يبحث عن الاهتمام». والأهم أن الأزمة الحادة قابلة للتهدئة والتدخل، وأن كثيرين ممن مرّوا بأشد لحظات الألم استعادوا حياتهم وتوازنهم بالدعم والرعاية المناسبة.',
        bodyEn:
          'Speaking about self-harm and suicide demands the highest level of scientific care and human mercy. Under the 2023 joint guidance from the World Health Organization and International Association for Suicide Prevention, safe communication strictly avoids naming methods, tools, locations, procedural details, or dramatic depictions that could elevate risk for someone in crisis.\n\nPrevention science equally affirms that suicidal crises are never an inevitable destiny of any diagnosis, and non-suicidal self-harm never stems from one single motive: some describe overwhelming inner distress they do not yet know how to bear, others feel numb or unheard. Dismissive labels like "attention-seeking" harm deeply. Crucially, acute crises can ease, and many people who lived through darkest moments recover hope and stability with timely support and clinical care.',
        citationIds: ['REF-E-002', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'urgent_emergency_and_warning_signs',
        headingAr: 'أولوية الطوارئ الفورية ومؤشرات طلب المساعدة المبكرة',
        headingEn: 'Immediate Emergency Priority and Compassionate Early Support',
        epistemicTag: 'P',
        bodyAr:
          'لا تحلّ هذه المقالة ولا أي محتوى قرائي أبدًا محل المساعدة المهنية الفورية. فإذا كان هناك خطر وشيك على النفس أو حديث صريح عن الرغبة في إنهاء الحياة أو عدم القدرة على البقاء آمنًا، فالمطلوب الآن فورًا ودون تردد:\n\n• التواصل العاجل مع خدمات الطوارئ المحلية أو التوجه إلى أقرب قسم طوارئ طبي أو مستشفى.\n• عدم ترك الشخص وحده إذا كان بقاؤك معه آمنًا للموجودين، والتحدث معه بنبرة هادئة ودافئة خالية من اللوم أو الجدال.\n• إبعاد أي مصدر خطر محتمل فقط إن كان ذلك آمنًا، وإشراك شخص بالغ موثوق ومختص طبي دون الاكتفاء بالوعود السرية بالكتمان.\n\nوتشمل مؤشرات الحاجة المبكرة للاهتمام والتقييم المهني: الشعور باليأس العميق أو أن الإنسان عبء على غيره، والانسحاب المفاجئ من الأسرة والأصدقاء، وتوديع الآخرين أو التغير الحاد في النوم والمزاج، أو تصاعد الشعور بالعجز وعدم وجود مخرج. ويدعو المختصون إلى الاستماع الرحيم وسؤال المتألم بلطف مباشر ومساعدته في الوصول إلى طبيب نفسي أو أخصائي مؤهل.',
        bodyEn:
          'This entry—and any written resource—never substitutes for immediate professional help. Whenever imminent risk exists, or someone voices intent to end their life or feels unable to stay safe, act right away:\n\n• Contact local emergency services or go immediately to the nearest hospital emergency department.\n• Do not leave the person alone if staying is safe for those present; speak with calm warmth free of lectures, blame, or debate.\n• Engage a trusted adult and medical professionals rather than agreeing to keep acute danger a secret.\n\nEarlier cues calling for caring attention and professional evaluation include deep hopelessness or feeling like a burden, sudden withdrawal from family and friends, unusual farewells, sharp shifts in sleep or mood, or feeling trapped without a way out. Clinicians emphasize compassionate listening, calm direct inquiry, and connecting promptly with a psychiatrist or licensed therapist.',
        bulletsAr: [
          'رسالة لمن يمر بأزمة الآن: ألمك حقيقي لكنك لست وحدك ولا يتعين عليك حمله صامتًا؛ تواصل الآن مع شخص موثوق أو أقرب مستشفى أو خدمة طوارئ محلية فالدعم العاجل ينقذ الحياة.',
          'تمييز ضروري للمقربين: السؤال الهادئ والمهتم عن سلامة شخص متألم لا يزرع الفكرة في ذهنه كما تُظهر الأبحاث، بل يفتح نافذة أمان للتحدث وطلب الرعاية.',
        ],
        bulletsEn: [
          'If you are in distress right now: your pain is real, yet you do not have to carry it alone in silence; reach out immediately to someone you trust, the nearest emergency room, or local emergency services—urgent care saves lives.',
          'Key fact for loved ones: asking calmly and compassionately whether a distressed person feels safe does not plant suicidal ideas; research shows it opens a lifeline to talk and seek help.',
        ],
        citationIds: ['REF-E-002', 'REF-P-003', 'REF-P-008'],
      },
      {
        key: 'balanced_sharia_and_no_shaming',
        headingAr: 'المنظور الإسلامي المتزن: حرمة النفس والرحمة بالمفجوعين',
        headingEn: 'Balanced Islamic Perspective: Sanctity of Life and Mercy for Families',
        epistemicTag: 'I',
        bodyAr:
          'يتعامل المنهج الإسلامي المنضبط مع هذا الموضوع الحساس بميزان دقيق يجمع بين أصلين متكاملين (مع إحالة الصياغة الشرعية النهائية لمراجعة العلماء المتخصصين المستقلة): الأول هو عِظَم حرمة النفس البشرية ووجوب حفظها والتداوي لإنقاذها كما يؤصل الهدي النبوي في مشروعية التماس العلاج (صحيح البخاري، كتاب الطب)؛ والثاني هو الرفض التام للتخويف القاسي أو التكفير أو الشماتة أو إطلاق الأحكام على مصائر المتوفين، لأن ذلك يجمع الجهل برحمة الله وسعته وبواقع الاضطرابات النفسية التي قد تشوّش الإدراك تحت ضغط الألم الشديد.\n\nوتبقى الأسرة المفجوعة بفقدٍ مؤلم أحقَّ الناس بالرحمة والستر والمواساة والمساندة النفسية المتخصصة دون تداول الإشاعات أو محاسبتها بأسئلة جارحة.',
        bodyEn:
          'A disciplined Islamic approach balances two linked principles (flagged for independent review by qualified scholars): honoring the profound sanctity of human life and the duty to protect it and seek medical remedy (as affirmed in Sahih al-Bukhari, Book of Medicine), while firmly rejecting harsh fearmongering, declaring anyone beyond God’s mercy, gloating, or passing verdicts on the deceased—recognizing both divine mercy and the severe distress that can cloud perception.\n\nEqually, families grieving such a devastating loss deserve tenderness, privacy, dignified condolence, and specialized bereavement support—never gossip or wounding interrogation.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
      {
        key: 'pillars_in_crisis_prevention',
        headingAr: 'الأركان الأخلاقية الثلاثة في حماية الأرواح',
        headingEn: 'The Three Ethical Pillars in Protecting Life',
        epistemicTag: 'I',
        bodyAr:
          'الزهد يُحرّر الأسرة من خوف الفضيحة الاجتماعية الذي يؤخّر إنقاذ حياة إنسان ويمنعه من دخول الطوارئ أو العيادة النفسية؛ والفروسية تمنح الشجاعة الأخلاقية للتدخل العاجل والمرافقة الصادقة ومناهضة التنمّر والشماتة؛ والرحمة تجعل الميزان كلَّه حفظًا للأرواح والكرامة وتيسيرًا لأبواب العلاج والأمل.',
        bodyEn:
          'Zuhd frees families from social embarrassment that tragically delays reaching emergency rooms or clinics; chivalry supplies moral courage to step in urgently, stay faithfully, and stand against bullying or cruelty; and mercy keeps every word and action anchored in preserving life, dignity, and realistic hope.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«من يتحدث عن تعبه أو يأسه فقط يستجدي الاهتمام ولن يتأذى»: خطأ بالغ الخطورة؛ كل إشارة ضيق شديد تستحق استماعًا جديًا وتقييمًا مهنيًا.',
      '«التعامل مع الأزمة يكون بالوعظ والتخويف فقط دون طبيب أو طوارئ»: تصور خاطئ يهدد الحياة؛ الرعاية الطبية الطارئة والنفسية ضرورة عاجلة.',
      '«سؤال المتألم عن سلامته يدفعه نحو الأذى»: غير صحيح علميًا؛ الاهتمام الهادئ المباشر يخفف العزلة ويفتح باب المساعدة.',
    ],
    misconceptionsEn: [
      '"Someone talking about severe despair is only seeking attention": dangerously false; every sign of intense crisis merits serious care and professional evaluation.',
      '"Fearmongering or scolding fixes crisis thoughts without medical care": unsafe and harmful; urgent medical and psychiatric support protects life.',
      '"Asking calmly about safety puts dangerous ideas in someone’s head": refuted by prevention research; caring inquiry lowers isolation and opens a path to help.',
    ],
    faqsAr: [
      {
        q: 'ماذا أفعل إذا أخبرني صديق بأنه لا يشعر بأنه آمن؟',
        a: 'لا تجادله ولا تتركه وحده إن كان البقاء معه آمنًا؛ استمع إليه بهدوء ولطف، وتواصل فورًا مع شخص بالغ موثوق وخدمات الطوارئ المحلية أو اصطحبه إلى أقرب قسم طوارئ طبي.',
      },
    ],
    faqsEn: [
      {
        q: 'What should I do if a friend says they do not feel safe?',
        a: 'Avoid arguing or leaving them alone if staying is safe; listen calmly and warmly, and contact a trusted support person and local emergency services immediately—or accompany them to the nearest emergency department.',
      },
    ],
    refIds: ['REF-E-002', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-008', 'REF-S-001', 'REF-I-001'],
  },

  'M05.B06.C01.S01.A06': {
    articleId: 'M05.B06.C01.S01.A06',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-040', 'WRK-030', 'WRK-034', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والعشرين (دراسة تحليلية): يعتمد التوصيف الدقيق في التصنيف الدولي للأمراض بوصف الاحتراق النفسي ظاهرةً مهنية مرتبطة بضغط العمل المزمن غير المُدار لا مرضًا طبيًا مستقلًا، ويفصله عن الاكتئاب، ويربطه بالعدالة المؤسسية دون لوم العامل وحده، مع تمييزه عن المدخل التنظيمي في المجلد التاسع.',
    editorialNoteEn:
      'Phase 23 authoring (analytical study): reflects the international classification’s exact framing of burnout as an occupational phenomenon tied to unmanaged chronic workplace stress rather than a medical disease, distinguishes it from depression, and links recovery to organizational fairness rather than blaming workers alone.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والمهنية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychological, occupational, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية ومهنية بشرية مستقلة لتدقيق الفروق بين الاحتراق المهني والاكتئاب والقلق وضبط الإحالة إلى المجلد التاسع لاحقًا',
      'مطابقة طبعات وصفحات المرجع المصنَّف قيد التحقق الجزئي (آرون بيك)',
    ],
    openVerificationItemsEn: [
      'Independent human psychological and occupational review of burnout vs. depression and anxiety and later Volume 9 cross-link alignment',
      'Manual print-edition and page check for partially verified reference (Aaron Beck)',
    ],
    sections: [
      {
        key: 'burnout_three_dimensions',
        headingAr: 'التعريف العلمي الدقيق للاحتراق النفسي وتمييزه عن الاكتئاب',
        headingEn: 'Burnout’s Precise Definition and Distinction from Depression',
        epistemicTag: 'P',
        bodyAr:
          'يتعامل التصنيف الدولي للأمراض (الإصدار الحادي عشر) مع الاحتراق المهني بدقة مهمة: فهو يصنّفه «ظاهرة مهنية» ناتجة عن إجهاد عمل مزمن لم يُدَر بنجاح، لا «مرضًا طبيًا مستقلًا». وتتركز صورته في ثلاثة أبعاد مترابطة: إنهاك واستنزاف شديد للطاقة، وتزايد المسافة الذهنية أو الفتور والتهكم تجاه العمل، والشعور بتراجع الفاعلية والإنجاز.\n\nويفترق الاحتراق المهني عن الاكتئاب السريري رغم تشابه التعب؛ إذ يرتبط الأول في أصله بسياق العمل المزمن وعبئه وبيئته، بينما يمتد الاكتئاب عادةً ليُظلّم جوانب الحياة كافةً مع فقدان المتعة العامة وتغيّرات أعمق في النوم والشهية وتقدير الذات؛ ومع ذلك قد يتفاقم الاحتراق المهني غير المعالَج ويتداخل مع القلق أو الاكتئاب فيستحق عندئذ تقييمًا متخصصًا.',
        bodyEn:
          'The eleventh revision of the international disease classification frames burnout with notable precision: it is an "occupational phenomenon" arising from chronic workplace stress that has not been successfully managed—not a standalone medical illness. Three linked dimensions define it: depleted energy and exhaustion, growing mental distance or cynicism toward one’s job, and diminished sense of professional efficacy.\n\nDespite shared fatigue, burnout differs from clinical depression: burnout originates in chronic work demands and environment, whereas depression typically colors all domains of life with pervasive loss of pleasure and deeper shifts in sleep, appetite, and self-worth. Still, prolonged unaddressed burnout can overlap with anxiety or depression, warranting specialist evaluation when symptoms spread.',
        citationIds: ['REF-P-002', 'REF-P-003', 'REF-P-004'],
      },
      {
        key: 'organizational_responsibility',
        headingAr: 'مسؤولية البيئة والعدالة المؤسسية لا لوم العامل وحده',
        headingEn: 'Organizational Fairness vs. Blaming Exhausted Workers',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر الأبحاث المهنية أن تحميل الفرد وحده مسؤولية «الاستشفاء» من بيئة عمل تفرض أعباءً مستحيلة وغموضًا في الأدوار وغيابًا للعدالة والتقدير هو تحميلٌ غير عادل لا يُعالج أصل المشكلة. فالتدخل المتزن يعمل على مسارين متكاملين: تنظيم ساعات العمل والإنصاف وتقليل الضغط العبثي داخل المؤسسة (ويُستوفى الجانب الإداري والأخلاقي التنظيمي في مجلد علم نفس العمل لاحقًا)، إلى جانب مهارات حماية الحدود والراحة والتواصل واللجوء إلى مختص عند تعمّق الاستنزاف.',
        bodyEn:
          'Workplace research makes clear that telling overwhelmed staff to simply "relax harder" while ignoring impossible workloads, unclear roles, and unfairness misses the root cause. Balanced recovery works on two tracks: organizational stewardship—fair workloads, clarity, rest, and respect (explored further in the future work-psychology volume)—alongside personal boundary-setting, restorative rest, and specialist care when exhaustion deepens.',
        citationIds: ['REF-P-006', 'REF-P-002'],
      },
      {
        key: 'pillars_and_sustainability',
        headingAr: 'استدامة العطاء والأركان الأخلاقية الثلاثة',
        headingEn: 'Sustainable Service and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'لا يعني الإخلاص في العمل أو الرعاية أن يحترق الإنسان حتى ينطفئ؛ فالزهد يحرّره من مطاردة الإثبات المستمر للقيمة عبر العمل المفرط؛ والفروسية تقتضي العدل بين حقوق العمل وحقوق النفس والأسرة ومصارحة المسؤولين بحدود الطاقة الواقعية؛ والرحمة تُلزم القادة والزملاء برفع الظلم التشغيلي والرفق بالمُنهَكين بدل استنزافهم.',
        bodyEn:
          'Dedication never requires burning out to prove worth: zuhd breaks the urge to earn human value solely through overwork; chivalry balances duties to work, self, and family while naming realistic limits honestly; and mercy calls leaders and peers to relieve unjust overload rather than exploiting willing hearts.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الاحتراق النفسي ضعف في الطموح أو عدم حب للعمل»: خطأ؛ كثيرًا ما يصيب الأكثر إخلاصًا وتحمّلًا للمسؤولية في بيئات مرهقة وغير منصفة.',
      '«مجرد إجازة قصيرة تُنهي الاحتراق تمامًا»: غير دقيق إذا عاد العامل إلى نفس العبء المختل دون تعديل الحدود أو البيئة.',
    ],
    misconceptionsEn: [
      '"Burnout shows lack of dedication or laziness": inaccurate; it frequently strikes highly committed people inside chronically overloaded, unfair settings.',
      '"A short weekend off cures burnout permanently": unlikely if the worker returns to the exact same unsustainable demands unchanged.',
    ],
    faqsAr: [
      {
        q: 'متى يتحول إرهاق العمل إلى حاجة لاستشارة مختص نفسي أو طبي؟',
        a: 'عندما يستمر الاستنزاف خارج أوقات العمل ويؤثر بوضوح في النوم والمزاج والصحة الجسدية والعلاقات الأسرية رغم أخذ فترات راحة معتادة.',
      },
    ],
    faqsEn: [
      {
        q: 'When should work exhaustion prompt seeing a psychologist or physician?',
        a: 'When depletion spills far beyond work hours, impairing sleep, mood, physical health, and family life even after ordinary rest.',
      },
    ],
    refIds: ['REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-P-006', 'REF-I-001'],
  },

  'M05.B06.C01.S01.A07': {
    articleId: 'M05.B06.C01.S01.A07',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-032', 'WRK-034', 'WRK-035', 'WRK-033', 'WRK-010'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والعشرين (دراسة تحليلية): يفرّق بين الخلوة الصحية المختارة والوحدة المؤلمة والعزلة الاجتماعية الموضوعية، ويستعرض ارتباطاتها النفسية والجسدية دون اختزال سببي أو لوم المتألم، مع خطوات تواصل متدرجة وآمنة.',
    editorialNoteEn:
      'Phase 23 authoring (analytical study): distinguishes restorative solitude, painful perceived loneliness, and objective social isolation; examines psychological and health correlates without single-cause oversimplification or blame; outlines gentle realistic steps toward safe belonging.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والاجتماعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychological, social, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية واجتماعية بشرية مستقلة لتدقيق الفروق بين الوحدة والعزلة والقلق الاجتماعي',
      'مطابقة طبعات وصفحات المرجعين المصنَّفين قيد التحقق الجزئي (بولبي وابن حزم)',
    ],
    openVerificationItemsEn: [
      'Independent human psychological and social review distinguishing loneliness, isolation, and social anxiety',
      'Manual print-edition and page check for partially verified references (Bowlby and Ibn Hazm)',
    ],
    sections: [
      {
        key: 'solitude_loneliness_isolation',
        headingAr: 'الفروق بين الخلوة الصحية والوحدة المؤلمة والعزلة الاجتماعية',
        headingEn: 'Restorative Solitude, Loneliness, and Social Isolation',
        epistemicTag: 'P',
        bodyAr:
          'ليس كل وقت يقضيه الإنسان بمفرده علامةً على مشكلة؛ فالتمييز العلمي يفصل بين ثلاثة مفاهيم قريبة في اللفظ بعيدة في الأثر: الخلوة الصحية المختارة لاستعادة الهدوء والتأمل وتنظيم الذهن؛ والعزلة الاجتماعية الموضوعية التي تعني قلة فعلية في حجم العلاقات وفرص التواصل؛ والوحدة النفسية المؤلمة وهي الإحساس الداخلي بوجود فجوة موجعة بين العلاقات المتاحة للإنسان وبين حاجته إلى القرب والفهم والانتماء — وقد يشعر المرء بها حتى وسط أسرة مزدحمة أو فريق عمل نشط.',
        bodyEn:
          'Time spent alone is not automatically troubling. Research separates three distinct experiences: healthy chosen solitude that recharges reflection and calm; objective social isolation marked by scarce actual contacts; and perceived loneliness—the painful inner gap between the belonging a person longs for and what feels present, which can ache even inside a crowded household or busy office.',
        citationIds: ['REF-E-001', 'REF-P-004'],
      },
      {
        key: 'health_correlates_and_gentle_steps',
        headingAr: 'الآثار المحتملة والخطوات الواقعية الآمنة لإعادة الوصل',
        headingEn: 'Health Correlates and Gentle Steps Toward Connection',
        epistemicTag: 'P',
        bodyAr:
          'تربط الدراسات النفسية والطبية بين الوحدة المزمنة وبين زيادة احتمالات اضطراب النوم والمزاج المنخفض والإجهاد الفسيولوجي — كعلاقة ارتباط وتفاعل متبادل لا سبب وحيد حتمي. ومن الظلم تقديم نصائح مبتذلة مثل «اخرج وكوّن أصدقاء وانتهى الأمر» لمن يواجه قلقًا اجتماعيًا أو حزنًا أو إعاقة أو ظروفًا اقتصادية تعيق التواصل.\n\nالأجدى عمليًا بناء خطوات صغيرة ومتدرجة: الحفاظ على تواصل قصير منتظم مع شخص واحد آمن وموثوق، والانخراط في نشاط تطوعي أو تعليمي أو مجتمعي خفيف الضغط، والانتباه إلى أن الإفراط في التصفح الرقمي السلبي قد يفاقم إحساس المقارنة والغربة بدل أن يروي حاجة القرب الحقيقي، وطلب دعم مختص إذا ارتبطت العزلة بحزن مستمر أو صعوبة شديدة في الاقتراب من الآخرين.',
        bodyEn:
          'Medical and psychological studies link chronic loneliness with heightened vulnerability to disrupted sleep, low mood, and physiological stress—as interacting correlates rather than one simple cause. Brushing off pain with "just go make friends" is unfair to people navigating social anxiety, grief, disability, or tight finances.\n\nRealistic progress favors gentle, manageable steps: keeping brief steady contact with one safe trusted person, joining a low-pressure learning or community group, noticing how passive scrolling can deepen comparison rather than genuine closeness, and consulting a specialist when isolation intertwines with lasting sadness or intense social fear.',
        citationIds: ['REF-P-005', 'REF-P-008', 'REF-E-001'],
      },
      {
        key: 'heritage_and_pillars',
        headingAr: 'توازن الأُنس والاعتزال والأركان الأخلاقية الثلاثة',
        headingEn: 'Balanced Fellowship and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'أشار ابن حزم في «الأخلاق والسير» إلى حاجة الإنسان إلى الاعتدال بين العزلة الموحشة والاختلاط المُضني، وحين تتعانق هذه الحكمة التاريخية مع أركان الموسوعة يظهر المعنى العملي: فالزهد يحرّر الإنسان من استرضاء جماعات سطحية تُشعره بالغربة؛ والفروسية تشجعه على مبادرات وصل صادقة ومناصرة الوحيدين وكبار السن من التهميش؛ والرحمة تمنع التطفل المزعج وتفتح أبواب الصحبة الدافئة التي تحفظ الكرامة والخصوصية.',
        bodyEn:
          'Ibn Hazm noted in al-Akhlaq wa al-Siyar the value of moderation between bleak isolation and exhausting crowds. Paired with the encyclopedia’s pillars, zuhd frees people from chasing shallow circles that leave them emptier; chivalry spurs honest outreach and shields isolated neighbors or elders from neglect; and mercy offers warm companionship respecting privacy and dignity.',
        citationIds: ['REF-T-004', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«من يشعر بالوحدة هو شخص غير محبوب أو فاشل اجتماعيًا»: حكم قاسٍ وغير صحيح؛ تمرّ الوحدة بمعظم البشر في محطات الانتقال والفقد وضغوط الحياة.',
      '«كثرة المتابعين الرقميين تلغي الوحدة تلقائيًا»: غير دقيق؛ التفاعل العميق الآمن يختلف كثيرًا عن الحضور الرقمي السطحي.',
    ],
    misconceptionsEn: [
      '"Feeling lonely means being unlovable or socially broken": a harsh myth; loneliness visits most people during transitions, loss, and strained seasons.',
      '"Large online followings cure loneliness": inaccurate; steady mutual trust matters far more than surface digital numbers.',
    ],
    faqsAr: [
      {
        q: 'هل يُعدّ تفضيل الجلوس وحيدًا بعد يوم حافل مرضًا نفسيًا؟',
        a: 'لا. الخلوة المختارة المريحة التي تمنحك استعادة الطاقة تختلف تمامًا عن الوحدة المؤلمة أو العزلة التي تُعطّل حياتك وتشعرك بالاختناق.',
      },
    ],
    faqsEn: [
      {
        q: 'Is enjoying quiet time alone after a busy day a disorder?',
        a: 'No. Chosen restorative solitude differs completely from painful loneliness or isolating patterns that erode well-being.',
      },
    ],
    refIds: ['REF-E-001', 'REF-P-004', 'REF-P-005', 'REF-P-008', 'REF-T-004', 'REF-I-001'],
  },

  'M05.B06.C01.S01.A08': {
    articleId: 'M05.B06.C01.S01.A08',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-030', 'WRK-032'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والعشرين (دراسة تحليلية): يفرّق بين التفاعل الإنساني الطبيعي مع التغيرات الضاغطة وبين اضطرابات التكيف السريرية والحالات الأشد كالاكتئاب واضطراب ما بعد الصدمة، دون مرضَنة الحزن أو فرض مواجهة قسرية.',
    editorialNoteEn:
      'Phase 23 authoring (analytical study): distinguishes ordinary tough reactions to major life shifts from clinical adjustment disorders and more severe conditions such as major depression or PTSD—never pathologizing ordinary grief or forcing premature recounting.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychological, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة لتدقيق حدود المدة الزمنية والتمييز عن الفقد الطبيعي والاكتئاب',
      'مطابقة طبعات وصفحات المرجعين المصنَّفين قيد التحقق الجزئي (آرون بيك وبولبي)',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review verifying timeframe thresholds and differentials from normal grief and depression',
      'Manual print-edition and page check for partially verified references (Aaron Beck and Bowlby)',
    ],
    sections: [
      {
        key: 'stressful_change_vs_adjustment_disorder',
        headingAr: 'المفهوم العلمي: بين تقلبات الحياة واضطرابات التكيف',
        headingEn: 'Scientific Concept: Life Transitions vs. Adjustment Disorders',
        epistemicTag: 'P',
        bodyAr:
          'يواجه الإنسان في حياته انتقالات كبرى ضاغطة — كفقدان عمل، أو انتقال إلى بلد جديد، أو تشخيص مرض جسدي مزمن، أو انفصال أسري، أو أزمة مالية مفاجئة — ومن الطبيعي تمامًا أن يشعر بعدها بالحيرة والقلق وتشتت التركيز والحزن المؤقت. ولا ينبغي أبدًا تحويل هذه المشاعر الطبيعية إلى مرض تلقائي.\n\nأما اضطراب التكيف في التقييم المهني فيُوصَف حين تظهر استجابة انفعالية أو سلوكية تفوق في شدتها أو أثرها الوظيفي ما هو متوقَّع عادةً في السياق الثقافي أمام ضاغط حياتي محدَّد ومعروف، وتؤدي إلى تعطل واضح في النوم أو العمل أو العلاقات، دون أن تبلغ الصورة الكاملة لاضطراب آخر أشد كالاكتئاب الجسيم أو اضطراب ما بعد الصدمة.',
        bodyEn:
          'Major life transitions—job loss, relocation, chronic illness diagnosis, divorce, or sudden financial strain—naturally stir confusion, sadness, worry, and temporary distraction. Ordinary emotional pain during upheaval must never be turned into automatic pathology.\n\nClinicians consider an adjustment disorder when distress or behavioral strain linked to an identifiable stressor grows markedly heavier than expected for the cultural context and clearly disrupts sleep, work, or relationships—while stopping short of the full profile of conditions such as major depression or post-traumatic stress disorder.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-001'],
      },
      {
        key: 'support_and_when_to_seek_help',
        headingAr: 'مسارات الدعم الواقعي ومتى تفيد استشارة المختص',
        headingEn: 'Realistic Support Pathways and When to Consult a Clinician',
        epistemicTag: 'P',
        bodyAr:
          'يساعد الدعم الأسري المتزن والوقت الكافي على استيعاب التغيرات دون فرض «إيجابية مصطنعة» أو مطالبة المتألم بتجاوز محنته فورًا أو إجباره على سرد التفاصيل قبل استعداده. وتُعدّ استشارة أخصائي نفسي أو طبيب خطوة عملية مفيدة حين يستمر التوتر وتضطرب الوظائف اليومية رغم مرور الوقت أو تبدأ أعراض أشد في الظهور؛ فالدعم المعرفي والتكيّفي المبكر ييسّر استعادة التوازن ويُخفف خطر تحول الأزمة المؤقتة إلى معاناة مزمنة، دون وصفات علاج ذاتي أو جرعات هنا.',
        bodyEn:
          'Steady, patient support helps people digest major shifts without toxic positivity, rushing recovery, or forcing disclosure before readiness. Consulting a psychologist or physician becomes genuinely helpful when distress lingers, daily functioning stays impaired, or heavier symptoms emerge; early supportive therapy eases adaptation and lowers the chance of prolonged strain—with zero DIY prescriptions or dosages offered here.',
        citationIds: ['REF-P-003', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'pillars_in_life_transitions',
        headingAr: 'التعامل الرحيم مع الانتقالات والأركان الثلاثة',
        headingEn: 'Merciful Transitions and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'تحفظ أركان الزاهد توازن الإنسان أثناء الأزمات الانتقالية: فالزهد يخفف وطأة التعلق القهري بالوضع السابق ويفتح مساحة للرضا العملي والسعي المتدرج؛ والفروسية تمنح شجاعة التكيّف الشريف وطلب المساندة دون خجل؛ والرحمة تسمح للإنسان بأن يمرّ بضعفه وتألمه دون جلد ذات أو أحكام قاسية من حوله.',
        bodyEn:
          'The three pillars steady people through turbulent transitions: zuhd loosens rigid clinging to what passed and opens room for grounded next steps; chivalry supports dignified adaptation and asking for help; and mercy grants space for human vulnerability without self-punishment or harsh verdicts.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الحزن بعد خسارة كبيرة أو انتقال مفاجئ يعني ضعفًا أو مرضًا نفسيًا»: خطأ؛ التفاعل الصادق مع التغيير فطرة إنسانية صحية.',
      '«تجاهل الصدمة الانتقالية وإجبار النفس على الابتسام يُسرّع التكيف»: غير صحيح؛ الاعتراف الهادئ بالضغط وطلب الدعم يبني تعافيًا أصدق.',
    ],
    misconceptionsEn: [
      '"Feeling shaken after a big loss means illness or weakness": false; honest grief and adjustment pain are healthy human responses.',
      '"Forcing instant smiles speeds up adaptation": ineffective; acknowledging strain gently and accepting support fosters sturdier recovery.',
    ],
    faqsAr: [
      {
        q: 'هل تدوم اضطرابات التكيف مدى الحياة؟',
        a: 'في الغالب ترتبط بضاغط محدَّد وتتحسن كثيرًا عند تراجع الضاغط أو تعلّم التكيّف معه بدعم مناسب؛ لكن استمرار الأعراض أو تفاقمها يستدعي مراجعة مختص لإعادة التقييم.',
      },
    ],
    faqsEn: [
      {
        q: 'Do adjustment disorders last a lifetime?',
        a: 'Typically they tie to an identifiable stressor and ease substantially as circumstances stabilize or healthy coping grows; persisting or worsening symptoms warrant specialist re-evaluation.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-E-001', 'REF-I-001'],
  },

  'M05.B06.C02.S01.A01': {
    articleId: 'M05.B06.C02.S01.A01',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-041', 'WRK-039', 'WRK-040', 'WRK-036', 'WRK-007'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والعشرين (بحث موسوعي — ختام المجلد الخامس ٤٣/٤٣ داخليًا): يعالج مستويات وصمة المرض النفسي ومسؤولية الأسرة والمجتمع والمؤسسات التعليمية والدينية والإعلامية والصحية في تيسير الوصول الآمن للعلاج، مع تأكيد صريح أن اكتمال التأليف الداخلي لا يعني اعتمادًا علميًا أو مراجعة بشرية متخصصة بعد.',
    editorialNoteEn:
      'Phase 23 authoring (encyclopedic research — closing Volume V 43/43 internally): examines structural, public, and self-stigma and the shared civic duty of families, schools, workplaces, faith spaces, media, and clinics to ease safe access to care—explicitly noting internal completion still awaits independent human specialist reviews.',
    reviewNoteAr: 'نشر تحريري داخلي؛ يغلق التأليف الداخلي للمجلد الخامس (٤٣/٤٣) وتبقى المراجعة البشرية المتخصصة لجميع الكتب الستة قيد الانتظار.',
    reviewNoteEn: 'Internal editorial publication; closes Volume V internal authoring (43/43) while independent human specialist reviews across all six books remain pending.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وإعلامية واجتماعية وشرعية بشرية مستقلة لخاتمة المجلد الخامس ومسؤولية المؤسسات في تيسير العلاج',
      'مطابقة طبعات وصفحات المرجع المصنَّف قيد التحقق الجزئي (البلخي)',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric, media-safety, civic, and Sharia review closing Volume V’s access-to-care framework',
      'Manual print-edition and page check for partially verified reference (al-Balkhi)',
    ],
    sections: [
      {
        key: 'three_layers_of_stigma',
        headingAr: 'ما هي وصمة المرض النفسي؟ وكيف تُعطّل طلب المساعدة؟',
        headingEn: 'Understanding Mental Health Stigma and How It Blocks Care',
        epistemicTag: 'P',
        bodyAr:
          'ليست الوصمة مجرد كلمة قاسية تُقال في مجلس عابر؛ بل هي منظومة أحكام نمطية وتمييز وإقصاء تجعل الإنسان يخجل من ألمه ويخفي حاجته إلى العلاج حتى تتفاقم معاناته. وتُميّز أبحاث الصحة العامة وعلم النفس الاجتماعي بين ثلاث طبقات مترابطة:\n\n• الوصمة المجتمعية: تصوير المرضى النفسيين بالضعف أو الجنون أو الخطر، وربط الاضطرابات تلقائيًا بضعف الإيمان أو سوء التربية أو الحسد والسحر.\n• الوصمة الذاتية: حين يتشرب المتألم هذه النظرة القاسية فيحتقر نفسه ويتردد في زيارة الطبيب أو الإفصاح عن تعبه.\n• الوصمة الهيكلية والمؤسسية: ضعف التغطية العلاجية، ونقص العيادات المتاحة، والتمييز في فرص العمل والتعليم، والإجراءات التي تعاقب الموظف إذا طلب إجازة علاج نفسي بينما تحترم الإجازة الجسدية.',
        bodyEn:
          'Stigma is more than a cruel passing remark; it is an interlocking web of stereotypes, shame, and exclusion that forces people to hide real distress until suffering escalates. Public-health and psychology research distinguish three connected layers:\n\n• Public stigma: casting people with mental health conditions as weak, defective, or dangerous, or automatically blaming low faith, bad parenting, envy, or magic.\n• Self-stigma: when distressed individuals internalize those harsh judgments, feeling ashamed to speak up or step into a clinic.\n• Structural stigma: inadequate care coverage, scarce accessible clinics, workplace or school discrimination, and policies penalizing mental-health leave while honoring physical-health leave.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-006', 'REF-P-009'],
      },
      {
        key: 'shared_civic_and_media_responsibility',
        headingAr: 'المسؤولية المشتركة: الأسرة والمدرسة والإعلام والمؤسسات',
        headingEn: 'Shared Civic Responsibility Across Families, Schools, Work, and Media',
        epistemicTag: 'E',
        bodyAr:
          'لا تقع مسؤولية محاربة الوصمة على عاتق المريض وحده، بل هي واجب جماعي تتكامل فيه الأدوار: فالأسرة تُعزّز لغة الإصغاء وتُعامل مراجعة الطبيب النفسي كعناية صحية طبيعية؛ والمدارس والجامعات توفّر إرشادًا تربويًا وتكييفات عادلة وتمنع التنمّر؛ وأماكن العمل تتيح بيئة منصفة وسرية تحمي خصوصية الموظف عند طلب العلاج؛ والمنابر الدينية والثقافية تُميز باحترام بين الدعم الروحي والتشخيص الطبي فلا تصرف الناس عن الطب أو تستغل أوجاعهم؛ والإعلام يلتزم بقواعد التواصل الآمن والمسؤول (كما تؤكد إرشادات منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار لعام ٢٠٢٣) فيرفض الإثارة والتهويل والوصف الضار ويعرّف الجمهور بأبواب الرعاية الحقيقية.',
        bodyEn:
          'Dismantling stigma cannot rest on patients alone; it is a shared civic duty. Families normalize listening and visiting a clinic as ordinary health stewardship; schools and universities offer counseling, fair accommodations, and anti-bullying protection; workplaces protect confidentiality and fair leave; faith and cultural voices distinguish spiritual comfort from clinical diagnosis without steering people away from doctors; and media follow safe, responsible reporting standards (aligned with 2023 WHO/IASP guidance)—rejecting sensationalism and guiding audiences toward genuine care.',
        citationIds: ['REF-E-002', 'REF-P-008', 'REF-P-002'],
      },
      {
        key: 'humane_accompaniment_vs_unqualified_claims',
        headingAr: 'التمييز بين المرافقة الإنسانية والادعاءات غير المؤهلة',
        headingEn: 'Humane Accompaniment vs. Unqualified Claims',
        epistemicTag: 'P',
        bodyAr:
          'يقدّم المجتمع خدمة عظيمة عندما يُيسّر للمتألم الوصول إلى الرعاية (المرافقة إلى الموعد، المساندة في رعاية الأبناء مؤقتًا، المساعدة المالية الشريفة للعلاج عند القدرة، احترام الخصوصية)، وعندما يلتزم في الوقت نفسه بحدوده: فلا يشخّص ولا يصف دواءً ولا يوقف علاجًا طبيًا ولا يعد بشفاء سحري. وقد مهّد أبو زيد البلخي قديمًا في «مصالح الأبدان والأنفس» لهذه النظرة الرحيمة المتكاملة حين عدّ رعاية النفس والبدن معًا مصلحةً إنسانية مشروعة.',
        bodyEn:
          'Communities offer tremendous help through practical accompaniment—driving someone to an appointment, helping watch children briefly, supporting affordable access discreetly, and honoring privacy—while respecting clear boundaries: never diagnosing, prescribing, halting medications, or promising miracle cures. Centuries ago, Abu Zayd al-Balkhi modeled this humane integration in Masalih al-Abdan wa al-Anfus by honoring care for both body and mind.',
        citationIds: ['REF-T-002', 'REF-P-008'],
      },
      {
        key: 'volume5_closing_and_pillars',
        headingAr: 'خاتمة المجلد الخامس: الميزان الأخلاقي وحدود الإنجاز الداخلي',
        headingEn: 'Closing Volume V: Ethical Balance and Honest Scope of Completion',
        epistemicTag: 'I',
        bodyAr:
          'مع هذا المدخل يختتم المجلد الخامس تأليفه الداخلي عبر كتبه الستة وموضوعاته الثلاثة والأربعين: من أسس الصحة النفسية والوقاية، مرورًا باضطرابات القلق والمزاج والوسواس والصدمة والشخصية والسلوك والاضطرابات النمائية والعصبية، وصولًا إلى الموضوعات الخاصة ومناهضة الوصمة. وتظل القاعدة الحاكمة حاضرةً في كل صفحة: «الزهد فلسفة التعامل مع الدنيا، والفروسية أخلاق التعامل مع النفس والآخرين، والرحمة الميزان الذي تظهر به حقيقة الأخلاق».\n\nوتقرّر الموسوعة بأمانة منهجية كاملة أن هذا الاكتمال هو اكتمال تأليف وتحرير داخلي فقط؛ ولا يمثّل مراجعةً بشرية طبية أو نفسية أو شرعية أو لغوية نهائية ولا اعتمادًا مؤسسيًا بعد، بل يهيّئ مادةً منظمة وجاهزة لتلك المراجعات المتخصصة المستقلة قبل أي نشر علمي معتمد.',
        bodyEn:
          'With this entry, Volume V closes its internal authoring across six books and forty-three topics—spanning mental-health foundations, anxiety and mood disorders, OCD and trauma, personality and behavioral disorders, neurodevelopmental and cognitive conditions, and special topics including anti-stigma access to care. The encyclopedia’s governing compass remains clear across every chapter: zuhd guides how we relate to the world, chivalry governs conduct toward self and others, and mercy is the scale revealing the truth of character.\n\nWith full scholarly transparency, this milestone marks internal editorial completion only—not independent human medical, psychiatric, scriptural, or linguistic review, nor institutional endorsement. Every book stands prepared for formal specialist review prior to external accreditation.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«طلب العلاج النفسي يفضح الأسرة ويسيء لسمعتها»: حكم جائر؛ البحث عن الشفاء والرعاية وعي ومسؤولية، بينما الصمت والإخفاء هما ما يضاعف الألم والخسائر.',
      '«مناهضة الوصمة تعني تجاهل السلوكيات المؤذية أو منع المحاسبة»: غير صحيح؛ رفض الوصم يحمي كرامة المتألم ويسهّل علاجه، مع إبقاء الحدود والمساءلة لحماية الجميع.',
    ],
    misconceptionsEn: [
      '"Seeking mental-health care shames a family’s reputation": an unjust myth; seeking care is wise responsibility, whereas secrecy compounds suffering and risk.',
      '"Ending stigma excuses harmful conduct": false; removing shame protects dignity and opens care while maintaining fair boundaries and accountability.',
    ],
    faqsAr: [
      {
        q: 'ما أبسط خطوة عملية يمكن لأي فرد اتخاذها اليوم لتقليل وصمة المرض النفسي؟',
        a: 'تغيير اللغة اليومية من السخرية والتشخيص الشعبي إلى الاحترام والإصغاء، وتطبيع الحديث عن الرعاية النفسية باعتبارها جزءًا أصيلًا من العناية بالصحة العامة.',
      },
    ],
    faqsEn: [
      {
        q: 'What is the simplest everyday step anyone can take to reduce stigma?',
        a: 'Replace mockery and armchair labels with respectful listening, and speak about mental-health care naturally as an ordinary part of caring for human health.',
      },
    ],
    refIds: ['REF-E-002', 'REF-P-001', 'REF-P-002', 'REF-P-006', 'REF-P-008', 'REF-P-009', 'REF-T-002', 'REF-I-001'],
  },
};
