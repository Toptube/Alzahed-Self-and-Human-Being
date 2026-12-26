import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 14 — Volume IV, Book 2 (M04.B02): نفسية الطفل
 * (Child Psychology)
 *
 * All 11 immutable topics inside M04.B02.C01.S01 (A01–A11).
 * Phenomenon-focused extension of M04.B01 (Lifespan Development) without repeating lifespan summaries.
 *
 * Strict standards:
 *   - Pure Arabic prose (RTL, Arabic-Indic numerals, zero Latin tokens, zero raw IDs/tags).
 *   - Independent idiomatic English prose (LTR, zero Arabic leaks).
 *   - Child dignity, safety, and non-blaming guidance throughout.
 *   - Zero fabricated verses, hadith numbers, studies, or print pages.
 *   - Internal editorial publication only; human specialist review remains NOT STARTED.
 */
export const AUTHORED_M04_B02: Record<string, FullArticleContent> = {
  'M04.B02.C01.S01.A01': {
    articleId: 'M04.B02.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-028', 'WRK-029', 'WRK-032', 'WRK-008'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (دراسة تحليلية): يناقش الاحتياجات النفسية الجوهرية للطفل بوصفها منظومة مترابطة تتجاوز الملبس والطعام والدروس، امتدادًا لمباحث النمو في الكتاب الأول دون تكرار.',
    editorialNoteEn:
      'Phase 14 authoring (analytical study): examines core psychological needs of children as an integrated ecosystem beyond food, clothes, and homework, extending Book 1 without repeating lifespan overviews.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وتربوية وشرعية بشرية مستقلة حول ترتيب الاحتياجات النفسية للأطفال عبر البيئات الأسرية المتنوعة',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, educational, and Sharia reviews on children’s core psychological needs across diverse family contexts',
    ],
    sections: [
      {
        key: 'beyond_material',
        headingAr: 'طفلٌ يملك كل الألعاب ويشعر بأنه غير مرئي',
        headingEn: 'A Child With Every Toy Who Still Feels Invisible',
        epistemicTag: 'P',
        bodyAr:
          'يتحيّر بعض الآباء حين يرون طفلًا يعيش في بيت ميسور تتوفر فيه الملابس والأجهزة والرحلات، ثم تظهر عليه العصبية أو الانسحاب أو الحزن الدائم. يزول هذا العجب متى أدركنا أن نفس الطفل لا تتغذّى بالمقتنيات، بل بحزمة من الاحتياجات النفسية التي لا تقل حيوية عن الغذاء والماء: القبول غير المشروط بشخصه، والشعور بأنه ينتمي فعلًا إلى أسرة تحب حضوره، والإحساس بالتقدير لكلامه ومحاولاته، والحماية من الخوف والسخرية والإهمال.\n\nوتضيء أدبيات علم النفس الإنساني عند أبراهام ماسلو وكارل روجرز هذه الحقيقة من زاوية عملية: فحين يبقى الطفل مشغولًا بإثبات أنه محبوب أو بتفادي الغضب المفاجئ، يتضاءل مخزون طاقته المتاح للفضول والتعلّم والإبداع.',
        bodyEn:
          'Parents are sometimes puzzled when a child surrounded by toys, clothes, and outings still turns irritable, withdrawn, or sad. The puzzle clears once we recognize that young minds cannot survive on possessions alone. They require psychological nourishment as real as bread and water: unconditional acceptance, unmistakable belonging, genuine respect for their voice and effort, and steady protection from fear, mockery, and neglect.\n\nHumanistic psychology associated with Abraham Maslow and Carl Rogers underscores a practical consequence: when a child spends daily energy proving they are lovable or dodging sudden anger, little reserve remains for curiosity, calm learning, or kindness.',
        citationIds: ['REF-P-015', 'REF-P-016'],
      },
      {
        key: 'reading_signals',
        headingAr: 'كيف يتحدث الطفل عن احتياجاته قبل أن يملك مفرداتها؟',
        headingEn: 'How Children Signal Unmet Needs Before They Have the Words',
        epistemicTag: 'E',
        bodyAr:
          'لا يقول طفلٌ في السادسة: «أشعر بأنني مهمَش اليوم». بل يُعبّر بسلوكٍ ملموس: نوبة غضب عند أقل رفض، أو تشبّث مفاجئ بثياب أمه، أو شجار مع أخيه الصغير، أو أسئلة متكررة بلا نهاية فقط ليظفر بنظرة اهتمام. ويؤكد إطار جون بولبي حول حاجة الصغير إلى قاعدة آمنة أن التفاعل المبكر مع هذه الإشارات باعتبارها رسائل لا مجرّد «عناد» يخفف التوتر كثيرًا.\n\nومن الإنصاف هنا تجنّب تفسير كل سلوك مزعج باضطراب نفسي أو بتقصير أبوي؛ فالطفل قد يضطرب يومًا بسبب الجوع أو قلة النوم أو تغيير المدرسة أو فروقٍ فردية في المزاج. إن السؤال الأذكى قبل العقاب أو اللوم هو: «ما الذي يحاول هذا الطفل أن يقوله الآن؟».',
        bodyEn:
          'A six-year-old rarely announces, "I feel overlooked today." Instead, the message arrives in conduct: melting down over a small refusal, clinging suddenly to a parent’s sleeve, picking fights with a sibling, or firing endless questions just to hold someone’s gaze. Informed by John Bowlby’s insight into the need for a secure base, reading such signals as communication rather than sheer defiance lowers household tension dramatically.\n\nFairness also guards against over-interpreting every cranky afternoon as hidden trauma or bad parenting. Hunger, poor sleep, a classroom shift, or natural temperament can explain a rough hour. The wiser opening question before reprimanding is simple: "What might this child be trying to tell us right now?"',
        citationIds: ['REF-E-001', 'REF-T-003'],
      },
      {
        key: 'dignity_and_listening',
        headingAr: 'حين يغدو الإصغاء اليومي أعلى صور التكريم',
        headingEn: 'When Everyday Listening Becomes the Truest Form of Honor',
        epistemicTag: 'I',
        bodyAr:
          'يحفظ الطفل كرامته حين يشعر بأن رأيه يُسمع بجدية لا يُسخر منه، وأن أسرته تفخر بمحاولاته الصادقة حتى حين لا يتفوّق على غيره. وفي الرؤية الأخلاقية للزهد والرحمة، يتحرر البيت من تحويل الأبناء إلى «واجهة تفاخر» أمام الأقارب والجيران؛ فلا يُطلب من الطفل أن يحمل أحلام الكبار المؤجلة فوق طاقته، بل يُعان على اكتشاف شخصيته وإمكاناته بسلامٍ ووقار.',
        bodyEn:
          'Children learn they carry dignity when adults listen without smirking and value honest effort even when it does not win trophies. In an ethos shaped by restraint and mercy, families refuse to turn children into display pieces for relatives’ approval—relieving them from carrying adults’ unfinished dreams so they can grow into who they genuinely are.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    misconceptionsAr: [
      'افتراض أن توفير الطعام والسكن والدروس الخصوصية يُغني عن الوقت العاطفي والحوار الهادئ.',
      'تفسير طلب الطفل للانتباه على أنه «دلال زائد» يجب تجاهله بقسوة.',
      'ربط محبة الوالد الظاهرة بشرط حصول الطفل على الدرجات العليا أو الطاعة الصامتة.',
    ],
    misconceptionsEn: [
      'Assuming food, housing, and tutoring substitute for unhurried emotional presence.',
      'Dismissing bids for attention as "spoiling" that should be met with cold silence.',
      'Making visible parental warmth conditional on top grades or quiet compliance.',
    ],
    faqsAr: [
      {
        q: 'هل يكفي أن نحب أطفالنا في قلوبنا دون الإفصاح المستمر؟',
        a: 'لا؛ الطفل لا يقرأ النوايا المختبئة، بل يلتقط الحب مما يراه ويسمعه: نظرة حنونة، كلمة قبول صريحة، عناق مناسب لعمره، وإصغاء بلا انشغال بالشاشة.',
      },
    ],
    faqsEn: [
      {
        q: 'Isn’t loving children inwardly enough without saying it constantly?',
        a: 'Children cannot read unspoken devotion. They recognize love through visible cues: warm eyes, plain words of acceptance, welcoming closeness, and screens set aside during conversation.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-003', 'REF-P-015', 'REF-P-016', 'REF-E-001', 'REF-I-001'],
  },

  'M04.B02.C01.S01.A02': {
    articleId: 'M04.B02.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-032', 'WRK-035', 'WRK-028', 'WRK-017'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (دراسة تحليلية): يدرس الأمان العاطفي والاستقرار اليومي وآثار التوتر الأسري الممتد بلغة عملية هادئة لا تخيف الأسر ولا تجامل الإهمال.',
    editorialNoteEn:
      'Phase 14 authoring (analytical study): examines emotional security, everyday predictability, and the impact of ongoing household tension with practical clarity free of parental panic.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وعصبية وأسرية بشرية مستقلة حول أثر النزاع الزوجي المزمن وطرق الترميم العاطفي للأطفال',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, neuroscientific, and family reviews on chronic conflict and emotional repair with children',
    ],
    sections: [
      {
        key: 'home_climate',
        headingAr: 'المناخ العاطفي للبيت: الهواء الذي يتنفّسه الطفل دون أن يشعر',
        headingEn: 'The Emotional Climate of Home: Air a Child Breathes Without Noticing',
        epistemicTag: 'P',
        bodyAr:
          'يتشكل الأمان العاطفي من يقينٍ داخلي بسيط في ذهن الطفل: «هذا المكان متماسك، وغضب الكبار لن يدمّرني، وحين أتعثر سأجد من يسندني». ولا يتصل هذا الأمان بخلوّ البيت من المشكلات المالية أو ضغوط العمل، بل بقدرة الراشدين على إدارة التوتر بوقارٍ ووضوح يحمي الصغار من العيش في حالة ترقّب دائم.\n\nوتشير أبحاث علوم الأعصاب المعرفية إلى أن التعرّض المتكرر والممتد لصراخٍ محتدم أو تهديدٍ بالهجر أو تقلّبٍ حاد في مزاج الراشدين يبقي أنظمة الاستجابة للضغط لدى الطفل في حالة استنفار، مما قد يصعب عليه التركيز أو النوم الهادئ أو الثقة بالآخرين. وتبقى هذه النتائج مؤشراتٍ بيئية قابلة للتعديل والتعافي متى توافرت رعاية دافئة ومستقرة، لا أحكامًا حتمية.',
        bodyEn:
          'Emotional security rests on a quiet inner conviction: "This place holds together, adult frustration will not shatter me, and help stays within reach when I stumble." That feeling rarely requires a stress-free income or spotless schedule; it depends on adults steadying conflict with enough calm that children do not stay bracing for the next storm.\n\nCognitive neuroscience indicates that repeated exposure to fierce shouting, threats of abandonment, or wildly erratic adult moods keeps a child’s stress system chronically braced, which can weigh on sleep, focus, and trust. Even so, those findings describe malleable risk patterns rather than permanent sentences—warm, steady care fosters remarkable recovery.',
        citationIds: ['REF-P-005', 'REF-E-001'],
      },
      {
        key: 'hard_family_times',
        headingAr: 'كيف نُحصّن أمان الطفل حين تمرّ الأسرة بظروف صعبة؟',
        headingEn: 'Protecting a Child’s Sense of Safety Through Hard Family Seasons',
        epistemicTag: 'I',
        bodyAr:
          'تمرّ الأسر بالمرض أو الفقد أو الضائقة المالية أو الطلاق، وفي تلك المواقف الصعبة لا يكون الحل هو التظاهر الكاذب بأن كل شيء رائع، ولا إغراق الطفل في تفاصيل يفوق حجم قلبه حملها. الأنجح هو لغة صادقة ومطمئنة مناسبة لسنّه: توضيح ما يحدث باختصار هادئ، وتأكيد أنه ليس سببًا في المشكلة، وتثبيت الروتين اليومي البسيط (موعد النوم، وجبة واحدة مجتمعة، جولة قصيرة)؛ لأن الثبات في التفاصيل الصغيرة يبني جسرًا نفسيًا عبر الأزمة الكبيرة.',
        bodyEn:
          'Families inevitably face illness, bereavement, tight finances, or separation. Through heavy seasons, neither pretending nothing is wrong nor unloading adult details onto young shoulders protects a child. What helps most is age-fit honesty paired with reassurance: brief, plain truth, clear confirmation that the crisis is not their fault, and steady small anchors—predictable bedtimes, one shared meal, a calm walk. Everyday predictability acts like a bridge across hard water.',
        citationIds: ['REF-P-016', 'REF-I-001'],
      },
      {
        key: 'repair_after_storm',
        headingAr: 'ثقافة الترميم: حين يرفع الأب صوته ثم يعتذر بصدق',
        headingEn: 'The Habit of Repair When an Adult Loses Their Cool',
        epistemicTag: 'T',
        bodyAr:
          'لا يوجد بيت بلا لحظات إرهاق أو نبرة قاسية عابرة. الفارق العميق بين بيتٍ آمن وبيتٍ خائف يكمن في خطوة «الترميم»: أن يعود الراشد بعد أن يهدأ فيقول للطفل بصدق ووضوح: «ارتفع صوتي قبل قليل بسبب تعبي، وهذا ليس ذنبك، وأنا آسف وسأحاول التهدئة في المرة القادمة». هذا الاعتذار الكريم لا يُسقط هيبة الأب والأم كما يظن البعض؛ بل يعلّم الطفل بالفروسية العملية كيف يعتذر وكيف يُصلح العلاقات دون كبرٍ أو إنكار.',
        bodyEn:
          'No household avoids tired tempers or an occasional sharp tone. What divides a secure home from a fearful one is timely repair: returning once calm to say plainly, "My voice got loud because I was overwhelmed. That was not your fault, and I am sorry—I will handle it more calmly next time." Honest apology never erodes parental authority; it models quiet moral courage and teaches children how relationships heal without pride.',
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'إخفاء الأزمات الحقيقية كليًا مع ترك الطفل يلتقط التوتر في الهواء ويخترع تفسيرات أكثر إخافة.',
      'إشراك الطفل في نزاعات الوالدين أو تحميله دور الحكم والمواسي بينهما.',
      'الظن بأن اعتذار الأب أو الأم بعد خطأ يُضعف الاحترام أو يشجع الطفل على الاستهتار.',
    ],
    misconceptionsEn: [
      'Keeping total silence during family crises while children sense the tension and imagine scarier stories.',
      'Pulling a child into parental disputes as referee, messenger, or emotional caretaker.',
      'Fearing that a calm parental apology weakens respect or encourages defiance.',
    ],
    faqsAr: [
      {
        q: 'هل يُلحق الخلاف الهادئ بين الوالدين أمام الطفل ضررًا دائمًا؟',
        a: 'لا؛ بل رؤية خلاف محترم ينتهي بحلّ هادئ وتراضٍ تعلّم الطفل كيف يتفاهم الناس دون إهانة أو قطيعة. المؤذي حقًا هو الشجار المحتدم المتكرر أو التهديد أو إقحام الطفل طرفًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Does every disagreement between parents in front of a child harm them?',
        a: 'Not at all. Witnessing a respectful disagreement resolved calmly actually teaches conflict skills. Real harm stems from repeated fierce hostility, threats, humiliation, or pulling children into taking sides.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-005', 'REF-P-016', 'REF-E-001', 'REF-I-001'],
  },

  'M04.B02.C01.S01.A03': {
    articleId: 'M04.B02.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-032', 'WRK-028', 'WRK-036', 'WRK-001'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (بحث موسوعي): يتعمق في أنماط التعلق وآليات بناء الرابطة الآمنة والترميم دون تكرار المدخل التمهيدي الوارد في الرضاعة والطفولة المبكرة من الكتاب الأول.',
    editorialNoteEn:
      'Phase 14 authoring (encyclopedic research): deepens attachment patterns, responsive caregiving, and bond repair without repeating the lifespan overview from Book 1.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نمائية وسريرية بشرية مستقلة حول تصنيفات التعلق وحدود استخدامها خارج التقييم المتخصص والتنوع الثقافي',
    ],
    openVerificationItemsEn: [
      'Independent human developmental and clinical reviews on attachment classifications, cultural variation, and limits outside professional assessment',
    ],
    sections: [
      {
        key: 'beyond_intro',
        headingAr: 'التعلق كخريطة داخلية للثقة: إضافة تتجاوز سن الرضاعة',
        headingEn: 'Attachment as an Inner Map of Trust: Beyond Infancy',
        epistemicTag: 'E',
        bodyAr:
          'تناول الكتاب الأول نشأة التعلق كأصل نمائي مبكر في سنوات الرضاعة، أما هنا فنقف عند الظاهرة النفسية نفسها وكيف تعمل عبر سنوات الطفولة كلها. يصف التعلق في دراسات جون بولبي الرابطة العاطفية التي يلتفت فيها الطفل إلى راشد مألوف حين يخاف أو يتعب أو يحتاج إلى العون، ثم ينطلق منه مجددًا للاستكشاف حين يطمئن.\n\nوتتحرك هذه الرابطة بين محورين واضحين: «الملاذ الآمن» الذي يلتجئ إليه الطفل عند الخوف والانكسار، و«قاعدة الانطلاق» التي تشجعه على تجربة الجديد وهو يعلم أن ظهره مسنود. وحين يُختبر أحد المحورين دون الآخر يختلّ التوازن: فالحماية المفرطة تخنق الانطلاق والاستقلال، والدفع الجاف إلى الاعتماد المبكر يسرق الملاذ الآمن.',
        bodyEn:
          'Book 1 introduced attachment as a developmental milestone of infancy; here we inspect how the psychological bond itself operates across childhood. In John Bowlby’s work, attachment describes the living tether that draws a child toward a trusted caregiver during fear, fatigue, or hurt—and releases them back toward exploration once comforted.\n\nThat tether balances two paired roles: a "safe haven" to return to when distressed, and a "secure base" launching exploration because help stays nearby. Leaning solely on one side skews growth: overprotection stifles agency, while pushing premature self-reliance strips away shelter.',
        citationIds: ['REF-E-001'],
      },
      {
        key: 'patterns_with_humility',
        headingAr: 'أنماط التعلق: أوصاف بحثية مرنة لا أختام تصنيف على الأطفال',
        headingEn: 'Attachment Patterns: Flexible Research Lenses, Not Stamps on Children',
        epistemicTag: 'P',
        bodyAr:
          'يميّز الباحثون في أبحاث التعلق عادةً بين أربع استراتيجيات عامة قد تظهر لدى الأطفال في مواقف القلق والفراق: التعلق الآمن (طلب الراحة بسهولة ثم العودة للعب)، والتعلق القلِق المتردّد (تشبّث حاد وخوف من فقد القرب مع صعوبة في الهدوء السريع)، والتعلق المتجنّب (كتم الحاجة الظاهرية والاعتماد المتصلّب على الذات خوفًا من الرفض)، وأنماط غير منتظمة قد تقترن أحيانًا ببيئات شديدة الخوف أو التذبذب.\n\nبيد أن مناهج البحث العلمي تفرض تواضعًا حاسمًا: فهذه الأنماط ليست «اضطرابات طبية» ولا تشخيصًا يُطلق على طفل من موقف واحد أو من استبيان على الإنترنت؛ كما تختلف مظاهر القرب والهدوء بين الثقافات الأسرية، وقد يتكوّن لدى الطفل تعلق أكثر أمانًا مع أحد الراشدين (كجدّ أو معلم) حتى لو كان مرتبكًا مع غيره.',
        bodyEn:
          'Attachment literature broadly describes four recurring relational strategies during separation or stress: secure (seeking comfort readily and returning to play), anxious-ambivalent (intense clinging paired with lingering distress), avoidant (muting visible bids for comfort to dodge rejection), and disorganized patterns that can emerge around frightening or deeply chaotic environments.\n\nResearch methodology calls for strict humility here: these patterns are neither medical diagnoses nor verdicts to paste onto a child after a rough drop-off or online quiz. Expressions of warmth vary across cultures, and a child may show strong security with one attentive caregiver—such as a grandparent or teacher—even while struggling with another.',
        citationIds: ['REF-P-006', 'REF-E-001'],
      },
      {
        key: 'building_and_healing',
        headingAr: 'بناء رابطة مطمئنة في البيت والأسرة البديلة والكفالة',
        headingEn: 'Building Steadiness at Home and in Kinship or Foster Care',
        epistemicTag: 'I',
        bodyAr:
          'تتشكل الرابطة الآمنة بأفعال يومية هادئة لا بحيل معقّدة:',
        bodyEn: 'Secure bonds grow through steady, unshowy habits:',
        bulletsAr: [
          'ملاحظة إشارة الطفل الجسدية والانفعالية وتسميتها برفق («أرى أنك خائف لأنك لم تجدني»)، بدل الاستخفاف بها.',
          'الثبات في الوعود اليومية البسيطة، خصوصًا عند الوداع والعودة («سأرجع بعد الظهر» ثم الوفاء الحقيقي بالموعد).',
          'التمييز بين رفض سلوكٍ مؤذٍ وبين قبول شخص الطفل؛ فلا يُهدَّد الطفل أبدًا بسحب الحب أو بالرحيل كأداة تأديب.',
          'في حالات الكفالة أو الرعاية البديلة أو فقد أحد الوالدين: الصبر المضاعف وطلب إرشاد مختص نمائي عند الحاجة؛ فالتعلّم العاطفي الجديد ممكن لكنه يحتاج وقتًا ودفئًا متواصلًا.',
        ],
        bulletsEn: [
          'Noticing and gently naming a child’s emotional cues ("You looked scared when you didn’t spot me") instead of brushing them off.',
          'Keeping small daily promises—especially around goodbyes and returns—so trust builds on lived follow-through.',
          'Separating boundaries around behavior from love for the person; never threatening abandonment or withdrawn affection as punishment.',
          'In kinship care, guardianship, or bereavement: extending patient steadiness and consulting developmental specialists when needed; earned security takes time and warm repetition.',
        ],
        citationIds: ['REF-P-016', 'REF-S-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الهدوء الظاهري وعدم بكاء الطفل عند فراق والديه دليلٌ دائم على «القوة»؛ فقد يكون أحيانًا كتمًا وتوقّعًا لعدم الاستجابة.',
      'الحكم بأن أي طفل مرّ ببداية صعبة قد خسر فرصة الأمان العاطفي إلى الأبد.',
      'تشخيص «اضطراب تعلق» للطفل اعتمادًا على مقال شعبي دون تقييم متخصص متكامل.',
    ],
    misconceptionsEn: [
      'Assuming a child who never cries at goodbye is always "extra strong"; sometimes stillness masks muted expectation of comfort.',
      'Believing a difficult early start permanently closes the door to healthy emotional trust.',
      'Labeling a child with an "attachment disorder" from internet articles without comprehensive clinical evaluation.',
    ],
    faqsAr: [
      {
        q: 'هل يجب أن أبقى بجانب طفلي طوال اليوم حتى ينمو تعلقه آمنًا؟',
        a: 'لا؛ الأمان يجمع بين القرب والانفصال المتدرّج الموثوق. فالطفل يتقوى حين يغيب الراشد بوضوح ثم يعود في موعده، ويتركه أحيانًا في رعاية شخص مألوف مطمئن.',
      },
      {
        q: 'متى يُستحسن استشارة مختص نفسي أطفال بشأن صعوبات التعلق؟',
        a: 'عند استمرار خوف شديد يعطّل النوم والمدرسة، أو تجنّب عاطفي حاد، أو سلوك اندفاعي مرتبط بصدمة أو فقد، أو عند انتقال الطفل لرعاية أسرية بديلة تحتاج تخطيطًا داعمًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Does secure attachment require hovering beside a child all day?',
        a: 'No. Security blends closeness with gentle, trustworthy separations. Clear goodbyes followed by dependable returns with familiar caregivers strengthen resilience.',
      },
      {
        q: 'When should families seek a child psychologist regarding attachment worries?',
        a: 'When intense fear persistently disrupts sleep or school, severe withdrawal or distress lingers after loss or trauma, or during transitions into kinship or foster care needing tailored support.',
      },
    ],
    refIds: ['REF-S-001', 'REF-P-006', 'REF-P-016', 'REF-E-001', 'REF-I-001'],
  },

  'M04.B02.C01.S01.A04': {
    articleId: 'M04.B02.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-031', 'WRK-032', 'WRK-030', 'WRK-017'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (دراسة تحليلية): يميز بين مخاوف الطفولة الطبيعية والقلق الممتد، ويرفض تربية التخويف بالكائنات الوهمية أو الوعيد الديني المذعر.',
    editorialNoteEn:
      'Phase 14 authoring (analytical study): distinguishes normal developmental fears from persistent anxiety while firmly rejecting fear-based intimidation pedagogy.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية سريرية وتربوية بشرية مستقلة حول مؤشرات قلق الطفولة وتوقيت التدخل المتخصص',
    ],
    openVerificationItemsEn: [
      'Independent human clinical and educational reviews on childhood anxiety indicators and referral thresholds',
    ],
    sections: [
      {
        key: 'natural_fears',
        headingAr: 'الظلام والوحوش والأصوات العالية: لماذا يخاف الصغار مما لا يخيفنا؟',
        headingEn: 'Darkness, Shadows, and Loud Sounds: Why Children Fear What Looks Harmless',
        epistemicTag: 'P',
        bodyAr:
          'يتعجّب الأب حين يبكي طفله من ظلّ شجرة على الجدار أو من صوت المكنسة أو من الابتعاد عن أمه لثوانٍ. غير أن فهم خيال الطفل يفسّر المشهد فورًا: ففي سنوات الطفولة يتسارع الخيال قبل أن تكتمل قدرة العقل على التمييز الصارم بين الصورة الذهنية والواقع المادي، كما يغيب عنه كثيرٌ من خبرة الراشدين في تقدير حجم الخطر الحقيقي.\n\nلذلك تتغيّر موضوعات الخوف الطبيعي بمرونة عبر النمو: من الأصوات المفاجئة وفراق المألوف في الصغر، إلى الظلام والخيالات والحيوانات، ثم لاحقًا مخاوف الإحراج أو الفشل أو فقد الأحبة. ووجود هذه المخاوف في حد ذاته لا يعني ضعف شخصية ولا اضطرابًا نفسيًا.',
        bodyEn:
          'Adults often smile in disbelief when a child trembles at a tree’s shadow or a vacuum cleaner. Yet imagination grows rapidly before logical reality-testing finishes catching up, and children lack decades of adult experience for sizing up actual danger.\n\nNatural fears therefore shift across childhood—from startling sounds and brief separation, toward darkness, imagined creatures, and animals, and later social embarrassment, failure, or losing loved ones. Passing fears reflect an alert developing mind, not cowardice or disorder.',
        citationIds: ['REF-P-013', 'REF-P-003'],
      },
      {
        key: 'no_intimidation',
        headingAr: 'جريمة التخويف باسم التربية وباسم الدين',
        headingEn: 'Why Intimidation Harms Both Heart and Faith',
        epistemicTag: 'I',
        bodyAr:
          'تلجأ بعض البيوت عند الإرهاق إلى أسلوبٍ سريع الأثر ومدمّر على المدى الطويل: تخويف الطفل بـ«الوحش في الظلام» أو «الشرطي» أو «الحبس» أو استخدام الوعيد الديني القاسي بالنار والعذاب لإجباره على النوم أو الكفّ عن الشغب. قد يصمت الطفل فعلًا في تلك اللحظة، لكن الثمن فادح: قلق ليلي مزمن، وفقدان ثقة في حماية الراشدين، وتشويه صورة الله الرحيم في قلب صغير لا يزال يتعرّف إلى الإيمان لأول مرة.\n\nكما يتنافى السخرية من خوف الطفل ووصفه بالجبان مع المروءة والرحمة؛ فالشجاعة لا تُولَد من الإهانة، بل من الإحساس بأن هناك من يقف بجانبك حتى تتدرّب خطوةً خطوة على مواجهة ما يخيفك.',
        bodyEn:
          'Exhausted adults sometimes reach for quick shortcuts: threatening a "monster outside," calling the police, locking a child in a dark room, or invoking terrifying hellfire imagery just to force bedtime or silence. Obedience may appear for an hour, yet the bill arrives in nightmares, shaken trust in adult protection, and a distorted early image of a Merciful God.\n\nMocking a scared child or labeling them cowardly violates dignity and basic mercy. Real courage grows from standing beside someone until fear shrinks step by step—never from humiliation.',
        citationIds: ['REF-T-014', 'REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'calm_containment',
        headingAr: 'كيف نحتوي الخوف دون أن نُغذّيه أو نهزأ به؟',
        headingEn: 'Containing Fear Without Feeding or Dismissing It',
        epistemicTag: 'P',
        bodyAr:
          'يجمع التعامل التربوي المتزن بين الاعتراف بمشاعر الطفل وبين تعليمه الشجاعة المتدرّجة: نصغي له بهدوء («أفهم أن الظلام يشعرك بالقلق الآن»)، ثم نتحقّق معًا بهدوء من الغرفة دون الدخول في مسرحيات مطوّلة تثبت وجود الخطر الوهمي. ويساعد التعريض اللطيف المتدرّج (مصباح خافت، قصة دافئة، تنفّس بطيء، والبدء بخطوات صغيرة مع التشجيع على ما يذكره ألبرت باندورا في بناء الكفاءة الذاتية) على انحسار الخوف تدريجيًا. أما حين يستمر الخوف أشهُرًا ويعطّل النوم أو الذهاب للمدرسة أو يترافق مع أعراض جسدية متكررة، فتكون مراجعة مختص نفسي أو طبيب أطفال خطوةً حكيمة.',
        bodyEn:
          'Balanced guidance pairs emotional validation with gentle courage-building. Acknowledge the feeling calmly ("I see the dark feels uneasy right now"), inspect the room plainly without theatrical rituals that confirm imaginary danger, and use gradual manageable steps—a soft nightlight, slow breathing, and small wins grounded in Albert Bandura’s self-efficacy research. Whenever fears persist for months, block sleep or school, or spark repeated physical distress, consulting a pediatrician or child psychologist is the wise next step.',
        citationIds: ['REF-P-017', 'REF-P-003'],
      },
    ],
    misconceptionsAr: [
      'إجبار الطفل الخائف على البقاء وحده في الظلام ظنًا أن «الصدمة تقوّي قلبه».',
      'الاستسلام الكامل لكل طلبات التجنّب دون تدريب متدرّج يعلّم الطفل الثقة بقدرته.',
      'تفسير كل كابوس أو خوف بأنه «أمر غيبي» يحتاج إلى طقوس غير موثوقة بدل التهدئة والفحص العلمي عند اللزوم.',
    ],
    misconceptionsEn: [
      'Forcing a terrified child alone into the dark in hopes that shock will toughen them.',
      'Accommodating total avoidance indefinitely instead of gently practicing small brave steps.',
      'Blaming nightmares or ordinary fears on occult causes rather than calm comfort and proper evaluation when needed.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد قول «لا يوجد ما يخيف» كافيًا لتهدئة طفل يرتجف؟',
        a: 'غالبًا لا يكفي وحده؛ لأن الشعور حقيقي حتى لو كان السبب غير واقعي. الأفضل أن يطمئنه صوتك وحضورك أولًا، ثم يكتشف بعينيه وبخطوات بسيطة أن المكان آمن.',
      },
    ],
    faqsEn: [
      {
        q: 'Is saying "there’s nothing to be scared of" enough to calm a trembling child?',
        a: 'Usually not on its own, because the fear feels very real even when the threat is not. Offer steady warmth first, then let the child verify safety through small, concrete steps.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-014', 'REF-P-003', 'REF-P-013', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B02.C01.S01.A05': {
    articleId: 'M04.B02.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-026', 'WRK-027', 'WRK-035', 'WRK-001'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (دراسة تحليلية): يعرض اللعب بوصفه العمل الجاد للطفل وأداة النمو المعرفي والانفعالي والاجتماعي ومقارنة اللعب الحر بالمحتوى الرقمي السلبي.',
    editorialNoteEn:
      'Phase 14 authoring (analytical study): presents play as children’s serious developmental work across cognition, emotion, and friendship—distinct from passive screen consumption.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونمائية بشرية مستقلة حول اللعب الحر وحدود الأنشطة المنظمة والمحتوى الرقمي للأطفال',
    ],
    openVerificationItemsEn: [
      'Independent human educational and developmental reviews on free play, overscheduling, and screen limits',
    ],
    sections: [
      {
        key: 'serious_work',
        headingAr: 'ليس استراحةً من التعلّم، بل لغته الأولى',
        headingEn: 'Not a Break From Learning, but Its Native Language',
        epistemicTag: 'P',
        bodyAr:
          'يتذمّر بعض الكبار من طول ساعات اللعب في طفولة أبنائهم، ويتعجّلون استبدالها ببطاقات الحروف والأرقام منذ عامهم الثالث. غير أن جان بياجيه وليف فيغوتسكي ينظران إلى اللعب بعينٍ مغايرة تمامًا: فالطفل حين يبني بيتًا من المكعبات، أو يتقاسم دور «الطبيب والمريض»، أو يفاوض أصدقاءه على قواعد كرة بسيطة، يمارس عمليات معرفية واجتماعية عالية التعقيد — تخطيطًا وتوقّعًا وضبطًا للاندفاع وتعاطفًا مع وجهة نظر الآخر.\n\nوتزداد قيمة «اللعب الحر» تحديدًا لأنه يعلّم الطفل كيف يبدأ فكرةً من عنده، وكيف يتحمّل إحباطًا صغيرًا حين ينهار البرج، وكيف يعدّل القواعد بالتراضي دون حكمٍ بالغٍ يتدخل في كل تفصيلة.',
        bodyEn:
          'Some anxious adults view hours of play as wasted time and rush toddlers into worksheets. Jean Piaget and Lev Vygotsky saw something far richer: stacking blocks, acting out doctor-and-patient, or negotiating tag rules exercises sophisticated cognitive and social work—planning, perspective-taking, impulse restraint, and flexible problem-solving.\n\nUnstructured play carries special value because it lets children originate ideas, absorb mild frustration when a tower topples, and negotiate fair rules without an adult scripting every move.',
        citationIds: ['REF-P-013', 'REF-P-014'],
      },
      {
        key: 'emotional_window',
        headingAr: 'نافذة يفهم بها الراشد عالم الطفل الداخلي',
        headingEn: 'A Quiet Window Into a Child’s Inner World',
        epistemicTag: 'I',
        bodyAr:
          'يُعبّر كثير من الصغار عبر اللعب عمّا يعجز لسانهم عن سرده. فقد يكرّر طفلٌ موقفًا عاديًا أو مشهدًا لدمية تخاف من المدرسة أو تعاقب أخاها، لا لتسلية عابرة فحسب بل لمحاولة استيعاب انفعال مرّ به وإعادة السيطرة عليه داخل عالم آمن. لذلك يمنح الجلوس الهادئ مع الطفل دقائق يومية في لعبه دون سيطرة أو اختبار فرصةً ثمينة لفهم مخاوفه وأحلامه — مع التذكّر أن تأويل كل رسمة أو لعبة بعشوائية وتسرّع خطأ؛ فالأدوات الإسقاطية لا تُقرأ إلا في إطارها العلمي لا بتوقعات الهواة.',
        bodyEn:
          'Play often speaks what young vocabularies cannot yet phrase. Repeating a scene where a doll dreads school or scolds a sibling can help a child digest real feelings inside a safe miniature world. Joining a child’s play briefly each day without lecturing or turning it into a quiz opens genuine closeness—while resisting amateur over-interpretation of every drawing or game as hidden pathology.',
        citationIds: ['REF-S-001', 'REF-P-006', 'REF-I-001'],
      },
      {
        key: 'screens_and_schedule',
        headingAr: 'متى يُسرق اللعب من الطفل؟ الشاشات وتكديس الجداول',
        headingEn: 'Two Quiet Thieves of Play: Screens and Overscheduling',
        epistemicTag: 'P',
        bodyAr:
          'لا يتقلّص اللعب الحقيقي بسبب نقص الألعاب غالية الثمن، بل بسبب لِصَّين حديثَين: أولهما الشاشات السريعة التي تقدّم إثارة متلاحقة تملأ الانتباه دون أن تتطلب من الطفل جهدًا خياليًا أو حركة جسدية أو تفاوضًا بشريًا؛ وثانيهما تكديس الدروس والأنشطة المنظمة طوال الأسبوع حتى لا يبقى للطفل وقت «مللٍ مفيد» يبتكر فيه لعبته بنفسه. وتكفي مواد بسيطة كالورق والطين والكرتون والحديقة لتفجير أوسع قدر من الإبداع والبهجة.',
        bodyEn:
          'Real play rarely suffers from a shortage of pricey toys. Two modern pressures crowd it out instead: fast-paced screens that deliver effortless stimulation without imagination, movement, or human negotiation; and jam-packed weekly schedules leaving zero room for healthy boredom where creativity sparks. Cardboard boxes, clay, paper, and outdoor space still outperform flashing plastic.',
        citationIds: ['REF-P-005', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الألعاب الإلكترونية السريعة بديلًا مماثلًا للعب الحركي والتخيلي مع الأقران.',
      'التدخل المستمر من الكبار لتصحيح كل رسمة أو بناء يفعله الطفل حتى يفقد بهجة التجربة.',
      'ربط جودة اللعب بسعر اللعبة وكثرة أضوائها وأصواتها.',
    ],
    misconceptionsEn: [
      'Treating solitary fast-paced digital games as equivalent to physical, imaginative social play.',
      'Micromanaging every drawing or block tower until play stops belonging to the child.',
      'Equating play value with expensive blinking gadgets.',
    ],
    faqsAr: [
      {
        q: 'هل يجب أن ألاعب طفلي في كل وقت فراغه؟',
        a: 'لا؛ يحتاج الطفل إلى دقائق حضورٍ دافئة يشاركك فيها اللعب بتركيز، ويحتاج كذلك إلى مساحات آمنة يلعب فيها وحده أو مع أقرانه ليبني المبادرة والخيال.',
      },
    ],
    faqsEn: [
      {
        q: 'Should parents entertain their child during every free minute?',
        a: 'No. Children benefit from focused stretches of shared warmth, alongside safe stretches of independent or peer play that nurture initiative and imagination.',
      },
    ],
    refIds: ['REF-S-001', 'REF-P-005', 'REF-P-006', 'REF-P-013', 'REF-P-014', 'REF-I-001'],
  },

  'M04.B02.C01.S01.A06': {
    articleId: 'M04.B02.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-026', 'WRK-027', 'WRK-017', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (دراسة تحليلية): يناقش التعلم المبكر بوصفه خبرة فضول واستكشاف وآمان، مع إبقاء نظريات التعليم المدرسي التفصيلية لكتاب علم النفس التعليمي اللاحق.',
    editorialNoteEn:
      'Phase 14 authoring (analytical study): explores early learning as curiosity, safe trial, and responsive guidance, reserving formal instructional psychology for Book 4.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ومعرفية بشرية مستقلة حول الفروق بين الجاهزية للتعلم المبكر والضغط الأكاديمي المبكر',
    ],
    openVerificationItemsEn: [
      'Independent human educational and cognitive reviews distinguishing healthy early readiness from premature academic pressure',
    ],
    sections: [
      {
        key: 'curiosity_engine',
        headingAr: 'محرّك الفضول: كيف يولد حبّ التعلّم أو ينطفئ؟',
        headingEn: 'The Curiosity Engine: How Love of Learning Catches Fire—or Dies',
        epistemicTag: 'P',
        bodyAr:
          'لا يحتاج الطفل السليم نفسيًا وجسديًا إلى إرغامٍ كي يحبّ الاكتشاف؛ فالدماغ الصغير مهيّأ بطبيعته لطرح الأسئلة وربط الأسباب ومراقبة كيف تسقط القطرة وكيف تتحرك النملة. ويُبرز علم النفس المعرفي وأطر جان بياجيه وليف فيغوتسكي أن التعلّم المبكر يكون أعمق وأدوم حين ينبثق من خبرة ملموسة وتفاعل دافئ، فيستكشف الطفل الفكرة بيديه وعينيه قبل أن يُطالَب بتكرار اسمها المجرد على الورق.\n\nأما حين يُستبدل الاستكشاف بالتلقين الممل أو بالتهديد والسخرية من الخطأ، فلا يتعلّم الطفل المعلومة بقدر ما يتعلّم درسًا أشد خطورة: «السؤال محرج، والمحاولة خطِرة».',
        bodyEn:
          'Healthy young children rarely need coercion to love discovery; developing minds naturally ask questions, trace causes, and watch rain slide down glass or ants carry crumbs. Cognitive psychology alongside Jean Piaget and Lev Vygotsky highlights that early learning sticks deepest when anchored in hands-on experience and warm dialogue—touching and testing an idea before memorizing its abstract label.\n\nWhen rote drills, boredom, or mocking mistakes replace curiosity, children absorb a harsher lesson than any missed fact: "Asking feels risky, and trying brings embarrassment."',
        citationIds: ['REF-P-004', 'REF-P-013', 'REF-P-014'],
      },
      {
        key: 'scaffolding_and_pace',
        headingAr: 'مراعاة الجاهزية والفروق الفردية بين الأطفال',
        headingEn: 'Respecting Readiness and Wide Individual Timelines',
        epistemicTag: 'T',
        bodyAr:
          'يُخطئ نظام المقارنات الصارم حين يتعامل مع جميع أطفال الصف الواحد أو الأسرة الواحدة كأنهم يسيرون بالسرعة نفسها في القراءة والحساب والكتابة. فقد يتأخر طفلٌ أشهرًا في ربط الحروف ثم ينطلق فجأة، بينما يحتاج طفل آخر إلى طريقة سمعية أو حركية، أو إلى فحص متخصص يكشف صعوبة تعلّم أو ضعفًا في البصر أو السمع لم يلاحظه أحد.\n\nويُذكّرنا ابن خلدون في «المقدمة» بأن التدرّج والرفق في التعليم يحفظان عقل المتعلّم ورغبته، بينما تُفسد العجلة والقهر قابلية الفهم وتُورث الكسل الحقيقي أو التظاهر بالمعرفة. (وستُبسط آليات الذاكرة والانتباه وصعوبات التعلّم المدرسية بتفصيل أوسع في كتاب علم النفس التعليمي اللاحق).',
        bodyEn:
          'Rigid comparison treats every child in a household or classroom as if they ought to unlock reading, writing, and arithmetic on the exact same Tuesday. One child takes extra months before letters click and then races ahead; another learns best through sound and motion; a third may have an unnoticed vision issue or specific learning difficulty needing supportive assessment—never scolding.\n\nIn the Muqaddimah, Ibn Khaldun likewise warned that rushing and harshness spoil comprehension and dampen appetite for knowledge, while patience and gradual pacing keep the mind alive. Classroom memory, attention, and formal learning difficulties are explored further in Book 4.',
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
      {
        key: 'rich_environment',
        headingAr: 'بيئة منزلية تُغذّي السؤال دون أن تتحوّل إلى فصل ضغط',
        headingEn: 'A Home That Feeds Questions Without Becoming a Cram Room',
        epistemicTag: 'I',
        bodyAr: 'تُشجع البيوت الهادئة التعلّم عبر تفاصيل يومية بسيطة:',
        bodyEn: 'Calm homes nurture learning through ordinary shared moments:',
        bulletsAr: [
          'أخذ أسئلة الطفل على محمل الجد والصدق: «سؤال جميل، لا أعرف إجابته بدقة، هيا نبحث عنها معًا».',
          'إتاحة زاوية قراءة متواضعة تناسب طوله وتنوّع اهتماماته بين القصص والعلوم والطبيعة.',
          'ربط الحساب واللغة بالحياة اليومية (توزيع الفاكهة، قراءة لافتات الطريق، إعداد وصفة بسيطة) بدل حشر الأوراق.',
          'تجنّب مكافأة السرعة على حساب الفهم، وتشجيع الطفل على شرح الفكرة بطريقته الخاصة.',
        ],
        bulletsEn: [
          'Meeting questions honestly—including saying, "Great question; I don’t know, let’s find out together."',
          'Keeping a modest shelf of varied stories, nature books, and picture guides within easy reach.',
          'Weaving numbers and words naturally into cooking, groceries, and road signs instead of endless drills.',
          'Valuing calm understanding over speed, inviting children to explain ideas in their own words.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن البدء المبكر جدًا بالقراءة والحفظ المرهق يضمن دائمًا تفوقًا طويل المدى.',
      'تفسير بطء استيعاب طفل لدرسٍ معيّن بأنه «غباء» أو «عناد» قبل فحص الأسلوب والبصر والسمع.',
      'الخلط بين التعلّم الحقيقي وبين حفظ الإجابات النموذجية لاجتياز الاختبار.',
    ],
    misconceptionsEn: [
      'Assuming extreme early drilling automatically yields lasting academic excellence.',
      'Labeling a slower grasp of one lesson as "low intelligence" or laziness before checking methods, vision, or hearing.',
      'Confusing genuine understanding with memorizing canned answers for tests.',
    ],
    faqsAr: [
      {
        q: 'كيف أتصرف عندما يرفض طفلي المذاكرة أو يبكي عند فتح الكتاب؟',
        a: 'توقف عن الصراع لحظةً وافحص السبب: هل هو التعب، أم صعوبة المادة فوق استعداده الحالي، أم الخوف من الخطأ واللوم؟ تقسيم المهمة إلى أجزاء صغيرة دافئة يفتح الطريق غالبًا قبل أي عقاب.',
      },
    ],
    faqsEn: [
      {
        q: 'What should I do when my child bursts into tears the moment a textbook opens?',
        a: 'Pause the battle and inspect the root cause: exhaustion, task difficulty ahead of readiness, or fear of scolding. Breaking work into small calm chunks restores traction far faster than threats.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-004', 'REF-P-013', 'REF-P-014', 'REF-I-001'],
  },

  'M04.B02.C01.S01.A07': {
    articleId: 'M04.B02.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-017', 'WRK-031', 'WRK-028'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (بحث موسوعي): يعالج التوازن التربوي الدقيق بين الحزم والعواقب المنطقية والرحمة، وينقد العقاب المهين والرشوة المادية المفرطة.',
    editorialNoteEn:
      'Phase 14 authoring (encyclopedic research): unpacks balanced discipline, natural/logical consequences, and intrinsic motivation while critiquing harsh punishment and chronic bribery.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية وشرعية بشرية مستقلة حول العواقب التربوية المتزنة وحدود التحفيز الخارجي',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and Sharia reviews on balanced consequences and external reward limits',
    ],
    sections: [
      {
        key: 'goal_of_discipline',
        headingAr: 'ما الغاية الحقيقية من التوجيه؟ طاعة مؤقتة أم ضميرٌ حيّ؟',
        headingEn: 'The True Goal of Discipline: Temporary Compliance or a Living Conscience?',
        epistemicTag: 'I',
        bodyAr:
          'يتحدد نجاح أي أداة تربوية بسؤال واحد حاسم: «ماذا يفعل هذا الطفل حين أخرج من الغرفة؟». قد يُسكت الصراخ والتهديد الطفلَ لدقائق أمام والديه، لكنه لا يبني في قلبه احترامًا للقيمة ولا فهمًا لأثر فعله في الآخرين؛ بل يعلّمه كيف يخفي خطأه أو يكذب ليتفادى الألم. وكذلك قد تُنجح الرشوة المتكررة («إذا صليت أو درست سأشتري لك لعبة») مهمةً عابرة، لكنها تحوّل القيمة ذاتها إلى صفقة مشروطة تنهار متى غابت الجائزة.\n\nالتوجيه الناضج لا يهدف إلى كسر إرادة الطفل ولا إلى تركه بلا حدود؛ بل إلى بناء ضمير داخلي وقوة ضبطٍ ذاتي تنمو تدريجيًا بالوضوح والاحترام والاتساق.',
        bodyEn:
          'Every discipline habit faces one honest test: "What happens when the adult steps out of the room?" Shouting or fear may freeze behavior for five minutes, yet it rarely builds moral understanding—it mainly teaches children to hide mistakes or lie to avoid pain. Likewise, constant bribery ("do your chores and I’ll buy a toy") buys short-term compliance while turning values into transactions that collapse the moment rewards vanish.\n\nMature guidance neither breaks a child’s spirit nor abandons clear limits; it steadily cultivates inner conscience and self-command through clarity, fairness, and consistency.',
        citationIds: ['REF-T-003', 'REF-I-001'],
      },
      {
        key: 'consequences_vs_punishment',
        headingAr: 'الفارق العملي بين العاقبة التربوية والعقاب المُذلّ',
        headingEn: 'Logical Consequences Versus Humiliating Punishment',
        epistemicTag: 'P',
        bodyAr:
          'يميّز علم النفس التربوي والتعلّم الاجتماعي عند ألبرت باندورا بين «العقاب الانتقامي» الذي يركز على إيلام الطفل أو إخجاله دون صلة منطقية بالخطأ، وبين «العواقب الطبيعية والمنطقية» التي تساعد الطفل على فهم صلة فعله بنتيجته بهدوء ووقار:\n\nفالعاقبة المنطقية تشترط ثلاث خصال: أن تكون مرتبطةً بالفعل (من أسقط العصير يساعد في تنظيفه، لا يُحبس في غرفته)، وأن تكون محترمةً خاليةً من الإهانة والشماتة، وأن تكون متوقّعة ومعقولة لحجم الخطأ وعمر الطفل. وحين تكون القاعدة واضحة قبل الخطأ لا يُصاب الطفل بصدمة ولا بشعور بالظلم.',
        bodyEn:
          'Informed by behavioral research and Albert Bandura’s social cognitive work, healthy discipline separates punitive retaliation—aimed at making a child sting or feel small—from natural and logical consequences that quietly link action to outcome.\n\nUseful consequences share three traits: they are directly related (someone who spills juice helps wipe it up instead of losing dinner), respectful (free of sarcasm, shouting, or humiliation), and proportionate to age and intent. Agreed rules stated calmly beforehand prevent shock and resentment.',
        citationIds: ['REF-P-017', 'REF-T-014'],
      },
      {
        key: 'healthy_rewards',
        headingAr: 'كيف نستخدم المكافأة والتقدير دون إفساد الدافع الداخلي؟',
        headingEn: 'Encouragement and Rewards Without Eroding Intrinsic Drive',
        epistemicTag: 'P',
        bodyAr:
          'ليس كل تشجيع أو هدية ضارًا؛ الفارق بين «التقدير الصادق» و«الرشوة» يكمن في التوقيت والمبالغة. فالاحتفاء غير المشروط أحيانًا بمجهود بذله الطفل، أو كلمة امتنان محددة («ساعدتَ أخاك بصبر اليوم، وهذا لطفٌ حقيقي»)، أو منح امتياز عائلي بسيط لروتين جديد صعب في بدايته، كل ذلك يدعم النمو ما دام لا يحوّل العبادات الأساسية أو برّ الأسرة أو الواجبات اليومية إلى بضاعة للبيع والشراء.',
        bodyEn:
          'Encouragement and occasional gifts are not enemies of growth; timing and proportion draw the line between recognition and bribery. Unexpected celebration of real effort, specific gratitude ("You waited patiently for your sister today—that mattered"), or small temporary incentives to kick-start a tricky habit work well—provided core honesty, faith, and family respect never become items sold for cash.',
        citationIds: ['REF-P-016', 'REF-P-017', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن غياب العقاب القاسي يعني «تربية متسيّبة بلا قواعد أو حدود».',
      'إعطاء وعود مالية عن كل سلوك واجب (كترتيب السرير أو قول الصدق) مما يُطفئ الرغبة الداخلية في النفع.',
      'تغيير القواعد حسب مزاج الوالد: يُسمَح بالفعل حين يكون سعيدًا ويُعاقَب عليه بشدة حين يكون متعبًا.',
    ],
    misconceptionsEn: [
      'Equating calm non-punitive discipline with permissive parenting lacking firm boundaries.',
      'Paying money for every baseline duty until willingness disappears when coins stop.',
      'Enforcing rules based on parental mood rather than steady, predictable expectations.',
    ],
    faqsAr: [
      {
        q: 'هل يُجدي أسلوب «العزل المؤقت» أو الجلوس الهادئ مع الأطفال؟',
        a: 'إذا استُخدم كعقاب طارد يشعر الطفل بالنبذ فقد يولّد خوفًا وغيظًا؛ أما إذا قُدِّم كاستراحة تهدئة مرافَقة أحيانًا بحضور الوالد حتى تهدأ الأنفاس ثم يُستكمل الحوار فهو أنفع وأرحم.',
      },
    ],
    faqsEn: [
      {
        q: 'Does using a "time-out" actually help young children learn?',
        a: 'When delivered as lonely exile it can stir fear or resentment. Reframed briefly as a calm-down pause—often beside a steady adult until breathing settles—followed by quiet repair, it teaches emotional regulation much better.',
      },
    ],
    refIds: ['REF-T-003', 'REF-T-014', 'REF-P-016', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B02.C01.S01.A08': {
    articleId: 'M04.B02.C01.S01.A08',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-028', 'WRK-008', 'WRK-010', 'WRK-001'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (دراسة تحليلية): يؤصل فصل الفعل الخاطئ عن كرامة الطفل، وثقافة الستر والتصحيح الخاص، وتحويل الزلل إلى مهارة إصلاح واعتذار.',
    editorialNoteEn:
      'Phase 14 authoring (analytical study): anchors separating mistaken behavior from child dignity, private dignified correction, and turning slips into repair skills.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية وشرعية بشرية مستقلة حول أساليب التصحيح الهادئ وأثر الوصم اللفظي في الطفولة',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and Sharia reviews on private correction and the lasting effect of verbal labeling',
    ],
    sections: [
      {
        key: 'act_vs_person',
        headingAr: '«أنت كذّاب» مقابل «ما قلته لم يكن صحيحًا»',
        headingEn: '"You Are a Liar" Versus "That Story Was Not True"',
        epistemicTag: 'P',
        bodyAr:
          'تُعد المسافة بين هاتين الجملتين مسافةً كاملة بين بناء النفس وهدمها. حين نلصق بالطفل صفة ثابتة مثل «أنت أناني» أو «أنت غبي» أو «أنت فاشل»، نغلق عليه باب التغيير ونُقنعه بأن الخطأ جزء من هويته. أما حين نوجّه النقد إلى الفعل نفسه فقط («أخذك للّعبة دون استئذان أزعج أخاك»، «هذا التصرف يحتاج تعديلًا»)، تبقى كرامة الطفل مصونة ويظل عقله مستعدًا للاستماع والإصلاح.\n\nوتتقاطع هنا رؤية كارل روجرز حول القبول غير المشروط للشخص مع الأدب التربوي الأصيل الذي يفرّق بين الزلة العابرة وبين الحكم على الإنسان.',
        bodyEn:
          'The gap between those two sentences marks the distance between building character and wounding identity. Stamping a permanent label—"you are selfish," "you are stupid," "you are a liar"—traps a child inside the error as though it defines who they are. Addressing only the specific action—"taking that toy without asking upset your brother"—keeps dignity intact and leaves the door wide open for change.\n\nCarl Rogers’s emphasis on separating personhood from conduct aligns naturally with classic ethical restraint that judges single missteps gently rather than sentencing a whole character.',
        citationIds: ['REF-P-016', 'REF-T-004'],
      },
      {
        key: 'private_correction',
        headingAr: 'ثقافة الستر والتصحيح الخاص وخطوات الإصلاح الثلاث',
        headingEn: 'Private Correction and Three Simple Steps of Repair',
        epistemicTag: 'I',
        bodyAr:
          'فضح خطأ الطفل أمام إخوته أو الضيوف أو زملاء الصفّ لا يعلّمه الأدب؛ بل يُغرقه في الخزي ويدفعه إما إلى الكذب للدفاع عن صورته أو إلى التمرّد المكشوف. والأرقى هو الستر والتصحيح على انفراد وبثلاث خطوات واضحة: تحديد ما حدث بهدوء دون محاضرة طويلة، وسماع سبب ما حدث (أحيانًا يكون جهلًا أو خوفًا أو اندفاعًا لا تحديًا)، ثم إشراك الطفل في عمل إصلاحي مناسب (اعتذار صادق، إعادة ترتيب، أو اتفاق على خيار بديل في المرة القادمة).',
        bodyEn:
          'Calling out a child’s mistake in front of siblings, relatives, or classmates rarely teaches manners; it floods them with shame and drives either defensive lying or defiance. Private, dignified correction moves cleanly through three steps: naming what happened plainly without a long lecture, hearing the child’s side (often ignorance, impulse, or fear rather than malice), and choosing one concrete act of repair—an honest apology, tidying up, or practicing a better choice next time.',
        citationIds: ['REF-S-001', 'REF-T-003', 'REF-I-001'],
      },
      {
        key: 'mistakes_as_fuel',
        headingAr: 'الخطأ غير المقصود: كيف يحمي الوالدُ روحَ المحاولة؟',
        headingEn: 'Accidents and Honest Slips: Protecting the Courage to Try',
        epistemicTag: 'I',
        bodyAr:
          'حين ينسكب كوب ماء من يد صغيرة أو يمزّق طفل ورقةً وهو يحاول المساعدة، يكشف ردّ فعل الراشد خلال الثواني الثلاث الأولى رسالةً عميقة: هل يُعاقَب الفضول والمساعدة، أم تُقدَّر النية ويُعلَّم الإتقان ببطء؟ وتُثبت الخبرة أن الأطفال الذين لا يُرهبون من الأخطاء البسيطة يصبحون أكثر صدقًا عند وقوع الخطأ الكبير وأقدر على الاعتراف وطلب النجدة دون تستّر.',
        bodyEn:
          'When a cup tips from small hands or a page rips while a child tries to help, an adult’s first three seconds send a lasting verdict: is helping punished, or is effort welcomed while skill grows slowly? Children spared panic over ordinary accidents turn out far more truthful when bigger mistakes happen—coming forward for help instead of hiding in fear.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن التماس العذر عند الخطأ غير المقصود «يُعلّم الطفل الإهمال».',
      'تكرار تذكير الطفل بخطأ قديم قد اعتذر عنه في كل خلاف جديد.',
      'إكراه الطفل على قول «آسف» بلسانه دون مساعدته على فهم أثر فعله في مشاعر غيره.',
    ],
    misconceptionsEn: [
      'Fearing that grace over honest accidents teaches carelessness.',
      'Dragging up old resolved mistakes during every fresh disagreement.',
      'Forcing a hollow "say sorry" without helping the child notice the real impact on someone else’s feelings.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد اعتراف الطفل بصدقه بالخطأ سببًا لتخفيف العتاب؟',
        a: 'نعم؛ تقدير الصدق نفسه يحفّز الشجاعة الأدبية. يمكنك أن تقول: «أقدّر أنك أخبرتني بالحقيقة رغم خوفك، والآن لنصلح ما حدث معًا».',
      },
    ],
    faqsEn: [
      {
        q: 'Should telling the truth about a mistake lighten the reprimand?',
        a: 'Yes. Honoring truthfulness strengthens moral courage: "I really appreciate that you told me honestly even while scared; now let’s fix what happened together."',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-003', 'REF-T-004', 'REF-P-016', 'REF-I-001'],
  },

  'M04.B02.C01.S01.A09': {
    articleId: 'M04.B02.C01.S01.A09',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-031', 'WRK-028', 'WRK-029', 'WRK-008'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (دراسة تحليلية): يميز بين الثقة الواقعية الناتجة عن الممارسة والمديح الفارغ المبالغ فيه، مع احترام الفروق الفردية وحماية الطفل من الهوس بالكمال.',
    editorialNoteEn:
      'Phase 14 authoring (analytical study): separates grounded confidence earned through manageable mastery from hollow inflated praise, guarding children against perfectionism.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية بشرية مستقلة حول أثر المديح الموجَّه للجهد مقابل المديح العام للذات',
    ],
    openVerificationItemsEn: [
      'Independent human educational and psychological reviews on effort-specific encouragement versus global ability praise',
    ],
    sections: [
      {
        key: 'earned_vs_hollow',
        headingAr: 'لماذا لا تصنع عبارة «أنت الأذكى في العالم» طفلًا واثقًا؟',
        headingEn: 'Why "You’re the Smartest Kid Alive" Rarely Builds Real Confidence',
        epistemicTag: 'P',
        bodyAr:
          'يتصور كثير من الآباء المحبين أن إغداق عبارات الإطراء الضخمة («أنت عبقري»، «أنت الأول دائمًا») هو الطريق الأسرع لرفع ثقة الطفل بنفسه. غير أن نتائج علم النفس المعرفي والاجتماعي تشير إلى أثرٍ مفاجئ: فالمديح المطلق الذي لا يستند إلى خطوة ملموسة يضع الطفل في قفص خوفٍ خفي؛ فيخشى تجربة أي تحدٍّ جديد لئلا يخطئ ويفقد لقب «العبقري».\n\nأما أبحاث ألبرت باندورا في «الكفاءة الذاتية» فترسم أساسًا أمتن وأكثر صدقًا: الثقة الحقيقية تولد حين ينجز الطفل مهمةً متوسطة الصعوبة بنفسه بعد تعب معقول، ثم يسمع تقديرًا محددًا لمجهوده واستراتيجيته («حاولتَ ثلاث طرق حتى ركّبتَ القطعة ولم تستسلم»).',
        bodyEn:
          'Loving parents often assume grand labels—"you’re a genius," "you’re the very best"—lift confidence fastest. Psychological research often notices the reverse: inflated praise detached from real effort places children in a fragile cage, afraid to try harder tasks lest one mistake shatter the "genius" crown.\n\nAlbert Bandura’s research on self-efficacy points toward steadier ground. Real confidence takes root when a child conquers a manageable stretch through honest effort and hears specific feedback naming what worked ("You tried three angles on that puzzle until it clicked, without giving up").',
        citationIds: ['REF-P-017', 'REF-P-015'],
      },
      {
        key: 'age_fit_trust',
        headingAr: 'إسناد مهام حقيقية مناسبة للعمر وتحمّل قدرٍ لطيف من الإحباط',
        headingEn: 'Real Age-Fit Tasks and Tolerating Mild Frustration',
        epistemicTag: 'I',
        bodyAr:
          'يسلب الوالدان ثقة طفلهما أحيانًا بفرط الحنان لا بالقسوة: حين يسارعان لحل كل مشكلة قبل أن يفكر، أو يربطان حذاءه ويعدّان حقيبته كل صباح رغم قدرته على التعلّم التدريجي. والرسالة غير المنطوقة التي تصل للطفل هي: «أنت لا تستطيع وحدك».\n\nوبالمقابل، حين يشارك الطفل في مهام حقيقية تلائم سنّه — تحضير المائدة، اختيار ملابسه، إدارة مصروف صغير — ويتاح له أن يتذوّق لحظات ارتباك صغيرة مع دعم هادئ غير مستعجل، يكتشف في داخله عضلة صبر وكفاءة ترافقه طوال العمر.',
        bodyEn:
          'Overprotective kindness can quietly undercut confidence just like criticism: jumping in to tie every shoe, answer every question, or pack every bag long after a child can learn slowly whispers, "You aren’t capable on your own."\n\nInviting children into real, age-fit roles—setting plates, picking clothes, managing tiny pocket money—and allowing mild frustration while staying calmly nearby grows a sturdy sense of competence.',
        citationIds: ['REF-T-003', 'REF-P-016', 'REF-I-001'],
      },
      {
        key: 'protect_from_perfectionism',
        headingAr: 'الفارق بين الثقة المتزنة وهوس الكمال والمقارنة',
        headingEn: 'Quiet Confidence Versus Perfectionism and Sibling Rivalry',
        epistemicTag: 'I',
        bodyAr:
          'تتجاور الثقة الهادئة مع التواضع ومع معرفة نقاط القوة والضعف بلا إنكار ولا مبالغة. ومن أخطر ما يقوّضها مقارنة الطفل المستمرة بأخيه أو ابن خالته، أو التركيز الدائم على الدرجة الناقصة وحدها مع الصمت عن الجهد كله. وحين يفصل البيت بين كرامة الطفل الثابتة وبين نتيجة الامتحان، يتعلّم الطفل أن يُقدّم أفضل ما عنده بهدوء دون أن يتداعى أمام أول تعثّر.',
        bodyEn:
          'Healthy confidence sits comfortably beside humility—knowing strengths and limits without bravado or self-contempt. Constant sibling comparisons or fixating solely on one missed mark silently corrode it. When home keeps dignity separate from test scores, children give honest effort without collapsing at the first stumble.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'ربط الثقة بالنفس بالتفوّق على جميع الأقران لا بالتقدّم على مستوى الطفل نفسه بالأمس.',
      'الإفراط في الحماية وتجنيب الطفل أي شعور بالإحباط أو الانتظار.',
      'الظن بأن الخجل الطبيعي أو تفضيل الطفل للاستماع الهادئ يعني حتمًا ضعف ثقته بنفسه.',
    ],
    misconceptionsEn: [
      'Measuring confidence by beating peers rather than improving over one’s own yesterday.',
      'Rescuing a child from every small wait, disappointment, or challenge.',
      'Assuming natural shyness or quiet observation automatically signals low self-confidence.',
    ],
    faqsAr: [
      {
        q: 'كيف أساعد طفلًا يمزّق رسمته ويبكي كلما لم تخرج كما تخيّلها؟',
        a: 'تسمّى هذه حساسية الكمال المبكرة؛ أخبره بهدوء أن كل ماهر أخطأ عشرات المرات، وشاركه أمامه موقفًا تخطئ فيه أنت وتعدّله بابتسامة، وامدح متعة التجربة لا النتيجة المثالية فقط.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I help a child who rips up drawings the moment they aren’t "perfect"?',
        a: 'Treat early perfectionism tenderly: model your own slips and calm fixes in front of them, highlight the joy of trying over flawless results, and remind them every skilled hand practices imperfectly first.',
      },
    ],
    refIds: ['REF-T-003', 'REF-P-015', 'REF-P-016', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B02.C01.S01.A10': {
    articleId: 'M04.B02.C01.S01.A10',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-041', 'WRK-032', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (بحث موسوعي شديد الحساسية): يتناول الوقاية من إيذاء الأطفال وإهمالهم ومؤشرات الحذر والاستجابة الحمائية الآمنة دون عرض قصص صادمة أو إلقاء أي لوم على الطفل.',
    editorialNoteEn:
      'Phase 14 authoring (high-sensitivity encyclopedic research): covers abuse and neglect prevention, cautious warning signs, and safe protective response with zero graphic detail and zero victim-blaming.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية ونفسية وحقوقية وقانونية وشرعية بشرية مستقلة حول مسارات التبليغ وحماية الأطفال حسب الأنظمة المحلية',
    ],
    openVerificationItemsEn: [
      'Independent human medical, clinical, child-rights, legal, and Sharia reviews on protective reporting pathways across local jurisdictions',
    ],
    sections: [
      {
        key: 'forms_of_harm',
        headingAr: 'حماية الطفل مسؤولية الراشدين لا عبءٌ على أكتاف الصغار',
        headingEn: 'Child Protection Is an Adult Duty, Never a Child’s Burden',
        epistemicTag: 'E',
        bodyAr:
          'يتخذ إيذاء الطفل صورًا متعددة لا تقتصر على الضرب الظاهر: فهناك الإيذاء الجسدي، والإيذاء العاطفي واللفظي المستمر كالتحقير والتهديد بالهجر، والإيذاء والاستغلال الجنسي بأي درجة، والإهمال المزمن للحاجات الأساسية من غذاء وعلاج ونظافة وأمان وإشراف. ولا يحمل الطفل في أي حال من الأحوال ذرة مسؤولية عمّا يقع عليه من أذى؛ فالمسؤولية الأخلاقية والقانونية كاملةً تقع على عاتق المؤذي وعلى واجب المجتمع في الحماية.\n\nوتؤكد الإرشادات الدولية للسلامة والطب النفسي والشرع القائم على حفظ النفس والعرض والكرامة أن الصمت بدعوى «سمعة الأسرة» أو «عدم التدخل» جريمةٌ أخلاقية بحق أضعف مخلوقات الله.',
        bodyEn:
          'Harm against children extends far beyond visible bruises. It includes physical violence, ongoing emotional and verbal cruelty such as shaming or threats of abandonment, any form of sexual abuse or exploitation, and chronic neglect of food, healthcare, hygiene, safety, or supervision. A child bears zero responsibility for harm inflicted upon them; moral and legal accountability belongs wholly to adults and protective communities.\n\nInternational safety standards, clinical ethics, and the core religious duties to guard life and dignity agree decisively: hiding abuse behind "family reputation" fails the most vulnerable among us.',
        citationIds: ['REF-E-002', 'REF-P-001', 'REF-P-002', 'REF-Q-001'],
      },
      {
        key: 'prevention_without_terror',
        headingAr: 'التوعية الوقائية بلغة هادئة تحفظ البراءة ولا تُرعبها',
        headingEn: 'Calm Prevention That Equips Innocence Without Terrifying It',
        epistemicTag: 'I',
        bodyAr:
          'لا تحتاج الوقاية إلى قصص مخيفة أو تفاصيل صادمة، بل إلى تعليم واضح مبسّط يناسب عمر الطفل منذ سنواته الأولى:',
        bodyEn: 'Effective prevention uses plain, age-appropriate honesty rather than frightening stories:',
        bulletsAr: [
          'احترام حدود الجسد: تعليمه الأسماء الصحيحة اللائقة لأعضاء جسمه، وأن جسده أمانة خاصة لا يحق لأحد لمسه أو تصويره بما يزعجه أو يخلّ بخصوصيته، مهما كان قريبًا.',
          'الفصل الصريح بين «المفاجأة السعيدة» (التي تُكشف قريبًا) وبين «السر السيئ» الذي يُشعره بالخوف أو يُطلب منه كتمانه بالتهديد أو الهدايا.',
          'تحديد دائرة أمان واضحة من راشدين موثوقين (غير شخص واحد فقط) يعرف الطفل أنه يستطيع اللجوء إليهم وإخبارهم بكل شيء دون خوف من العقاب أو التصديق المتأخر.',
          'الاستجابة الهادئة واليقظة في البيئات الرقمية ومنع الخلوة غير المبررة أو مشاركة صور الأطفال وبياناتهم علنًا دون وعي.',
        ],
        bulletsEn: [
          'Body boundaries: teaching respectful, clear names for body parts and affirming that nobody—relative or stranger—may touch, photograph, or cross private boundaries.',
          'Separating joyful surprises (shared happily soon) from unsafe secrets kept out of fear, guilt, threats, or bribes.',
          'Naming a trusted safety circle of more than one reliable adult whom a child can tell anything without fearing anger or disbelief.',
          'Staying attentive in digital spaces and avoiding unsafe isolation or casually broadcasting children’s identifying photos and routines.',
        ],
        citationIds: ['REF-E-002', 'REF-I-001'],
      },
      {
        key: 'warning_signs_and_response',
        headingAr: 'قراءة المؤشرات بحذر والاستجابة الحمائية الفورية',
        headingEn: 'Noticing Warning Signs Carefully and Responding Safely',
        epistemicTag: 'E',
        bodyAr:
          'قد تظهر أحيانًا تغيّرات تستدعي انتباهًا مسؤولًا لا اتهامًا متسرعًا: كإصابات غير مفسرة أو متكررة، أو خوف مفاجئ شديد من مكان أو شخص معيّن، أو انطواء حاد، أو تراجع سلوكي ملحوظ في النوم والأكل والتحكم، أو استخدام معرفة وتصرّفات لا تناسب عمر الطفل. ومؤشرٌ واحد قد يحمل تفسيرًا طبيًا أو نمائيًا عاديًا؛ لذلك لا يصحّ التشهير أو التحقيق العنيف مع الطفل، بل الملاحظة الهادئة والتوثيق والتوجه إلى طبيب الأطفال أو المختص النفسي أو الجهة الرسمية المختصة بحماية الطفولة.\n\nأما لحظة يبوح فيها الطفل بأذى وقع عليه، فأثمن ما يُقال له: «أنا أصدّقك، وهذا ليس خطأك أبدًا، وشجاعتك مهمة وسأتصرف الآن لأحميك»، ثم التحرك فورًا نحو الأمان الطبي والقانوني والنفسي المتخصص دون وعد بالصمت أو الكتمان.',
        bodyEn:
          'Certain shifts merit careful, sober attention rather than hasty accusation: repeated unexplained injuries, sudden intense dread of a person or place, stark withdrawal, sharp regressions in sleep or eating, or knowledge and behavior misaligned with age. Any single sign can have an ordinary medical or developmental explanation—so avoid amateur interrogation or public rumors, and instead document calmly and consult a pediatrician, licensed clinician, or official child-protection authority.\n\nIf a child ever discloses harm, the safest immediate words are plain: "I believe you. This is not your fault. Thank you for telling me, and I will act now to keep you safe." Follow immediately with protective medical, psychological, and legal channels—never promising to keep abuse secret.',
        citationIds: ['REF-E-002', 'REF-E-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الخطر يأتي دائمًا من الغرباء، بينما تقع حالات كثيرة للأسف ضمن دوائر مألوفة للطفل.',
      'تأجيل التدخل أو التستّر على الإيذاء حفاظًا على «سمعة العائلة» أو خوفًا من كلام الناس.',
      'سؤال الطفل عند البوح: «لماذا لم تصرخ؟ أو لماذا انتظرت كل هذا الوقت؟» وهو ما يُشعره بالذنب ويُسكته.',
    ],
    misconceptionsEn: [
      'Assuming danger only comes from strangers when abuse frequently occurs within familiar circles.',
      'Delaying protective action or staying silent to protect "family image."',
      'Asking a child why they did not scream or speak sooner, which plants misplaced guilt and silences them.',
    ],
    faqsAr: [
      {
        q: 'هل يُطلب من الطفل أن يحلّ مشكلة التحرش أو الإيذاء بمفرده بقول «لا»؟',
        a: 'لا؛ تعليم قول «لا» والابتعاد مهارة مفيدة، لكن الحماية الحقيقية والردّ الحازم وإبعاد الخطر هي مسؤولية الكبار والجهات المختصة بالكامل.',
      },
      {
        q: 'ماذا أفعل إذا لم أتيقّن تمامًا لكن قلقي الحقيقي مستمر تجاه طفل؟',
        a: 'اطلب استشارة سرية مهنية من طبيب أطفال أو مختص حماية طفولة أو خط المساندة المعتمد في بلدك؛ فاستشارة أهل الاختصاص تحمي الطفل وتمنع الظلم والاتهام العشوائي معًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Is a child expected to stop abuse alone just by saying "no"?',
        a: 'No. Saying no and moving away are helpful skills, yet real protection, intervention, and accountability rest wholly on adults and proper authorities.',
      },
      {
        q: 'What if I am unsure whether a warning sign means abuse, yet real concern persists?',
        a: 'Seek confidential guidance from a pediatrician, child-protection clinician, or local helpline; professional consultation safeguards children while preventing reckless accusations.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-001', 'REF-P-002', 'REF-E-001', 'REF-E-002', 'REF-I-001'],
  },

  'M04.B02.C01.S01.A11': {
    articleId: 'M04.B02.C01.S01.A11',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-017', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة عشرة (بحث موسوعي): يختم الكتاب الثاني بتكامل الهدي النبوي الرحيم وتحذيرات ابن خلدون والأدلة العلمية الحديثة ضد الضرب والإذلال مع تقديم بدائل هادئة عملية للآباء.',
    editorialNoteEn:
      'Phase 14 authoring (encyclopedic research): concludes Book 2 by uniting Prophetic mercy, Ibn Khaldun’s warnings, and contemporary evidence against hitting and humiliation—paired with calm practical tools for stressed parents.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة شرعية وفقهية ونفسية وحقوقية بشرية مستقلة حول الضوابط الفقهية المتنوعة وحماية الطفل من العنف الجسدي والنفسي',
    ],
    openVerificationItemsEn: [
      'Independent human Sharia, juristic, psychological, and child-rights reviews on classical discussions and protecting children from physical and verbal violence',
    ],
    sections: [
      {
        key: 'prophetic_mercy',
        headingAr: 'سيرةٌ تربوية خلت من القسوة: ماذا نرى في الهدي النبوي؟',
        headingEn: 'A Legacy Free of Cruelty: What Appears in Prophetic Care?',
        epistemicTag: 'S',
        bodyAr:
          'يتخذ البعض عبارات موروثة خارج سياقها ذريعةً لتبرير الغضب والعنف الجسدي واللفظي مع الصغار، بينما ترسم السنة النبوية الصحيحة صورةً مدهشةً من الرفق والوقار. فقد ثبت في الصحيحين أن النبي صلى الله عليه وسلم لم يضرب بيده خادمًا ولا امرأةً ولا طفلًا، وأنه كان يرحم الصغار ويُقبّلهم ويمهلهم في الصلاة ويحتمل حركة الطفل وحاجته للعب، ويعامل خادمه أنس بن مالك سنواتٍ طويلة بغير تأنيبٍ قاسٍ أو إهانة.\n\nكما يُبيّن الفهم الفقهي والتربوي المقاصدي أن الحديث المألوف في التدرج على تعليم الصلاة مقيدٌ بشرط الرحمة وعدم الأذى وعدم الإهانة، وأن الخلاف الفقهي القديم حول «التأديب الرمزي غير المبرح» لم يجز يومًا الضرب الغاضب أو ضرب الوجه أو الكسر النفسي أو الإذلال.',
        bodyEn:
          'Some caregivers quote isolated lines out of context to excuse angry hitting or harsh insults, yet authentic Prophetic practice leaves an unmistakable portrait of gentleness. Verified reports in the major collections highlight that the Prophet never struck a servant, woman, or child out of anger; he kissed young children openly, shortened prayer when an infant cried, and treated young Anas ibn Malik across years of service without cruelty or contempt.\n\nPrincipled Islamic ethics also stress that classical discussions of gradual training in prayer carry strict limits against harm, anger, striking the face, or humiliation—never endorsing abusive violence.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-Q-001'],
      },
      {
        key: 'empirical_evidence',
        headingAr: 'لماذا ينتج العنف والإذلال طاعةً هشة وأذى طويل المدى؟',
        headingEn: 'Why Violence and Humiliation Produce Fragile Fear, Not Wisdom',
        epistemicTag: 'P',
        bodyAr:
          'تتفق مراجعات علم النفس النمائي والاجتماعي الواسعة على أن الضرب المتكرر والصراخ المهين يرتبطان بزيادة احتمالات العدوانية، وضعف تنظيم الانفعالات، والخوف وتضرّر العلاقة بين الطفل ووالديه، دون أن يُنتجا تحسينًا حقيقيًا طويل الأمد في الفهم الأخلاقي أو احترام القيم. وقد رصد ابن خلدون هذه النتيجة بوضوحٍ سبق زمانه قرونًا في «المقدمة»، إذ بيّن أن القهر يُعلّم المتعلّم الكذب والخبث والمكر اتقاءً للأذى ويُذهب المروءة والنشاط.\n\nوكما تؤكد قواعد البحث العلمي، فإننا نتحدث هنا عن مخاطر ارتباطية موثقة واسعة لا تعني أن كل طفل تعرض لخطأ قاسٍ في صغره سيصير عنيفًا حتمًا؛ فكثير من الآباء اليوم يختارون كسر هذه السلسلة بالوعي والرحمة والتربية الكريمة.',
        bodyEn:
          'Broad reviews in developmental and social psychology associate repeated corporal punishment and verbal humiliation with heightened aggression, weaker emotion regulation, anxiety, and strained parent-child trust—without delivering lasting moral growth. Ibn Khaldun documented this exact pattern centuries earlier in the Muqaddimah, observing that harsh force trains deception and guarded fear rather than dignity and vitality.\n\nResearch precision reminds us these are robust risk patterns, not rigid destiny: plenty of people raised harshly choose consciously to break the cycle and raise their own children with steadiness and mercy.',
        citationIds: ['REF-T-014', 'REF-P-006', 'REF-E-002'],
      },
      {
        key: 'breaking_the_cycle',
        headingAr: 'حين يغضب الوالد نفسه: خطوات تحمي الطفل قبل أن تسبق اليد أو اللسان',
        headingEn: 'When a Parent Feels Flooded: Practical Steps Before Anger Strikes',
        epistemicTag: 'I',
        bodyAr:
          'كثير من الآباء لا يرغبون حقًا في الصراخ أو الضرب، لكنهم ينفجرون تحت ثقل الإرهاق والضغوط المالية وغياب الدعم. وحماية الطفل تبدأ حين يعترف الوالد بحدود طاقته ويستخدم ثلاث خطوات واقعية:',
        bodyEn: 'Many parents hate losing their temper yet erupt under exhaustion, money pressure, or isolation. Breaking the cycle starts with three honest steps:',
        bulletsAr: [
          'مغادرة الغرفة دقيقةً واحدة إلى مكان آمن والتنفّس الهادئ أو غسل الوجه بالماء البارد متى شعر الأب أن صوته يرتفع.',
          'تذكّر أن التصرّف مع الخطأ لا يحتاج حسمًا فوريًا في ذروة الغضب؛ بل الأجود تأجيل الحوار والعاقبة المنطقية حتى يهدأ الطرفان.',
          'طلب الدعم الأسري أو الإرشاد التربوي أو العلاج النفسي الفردي متى وجد الراشد نفسه يعيد نوبات غضب أو قسوة لا يستطيع كبحها وحده؛ فطلب المساعدة فروسية تحمي أبناءه وتكرمهم.',
        ],
        bulletsEn: [
          'Stepping away briefly into a safe room to slow breathing or splash cool water the moment heat rises.',
          'Remembering that very few childish missteps require an immediate verdict at peak anger; pause, calm down, and handle limits clearly afterward.',
          'Seeking family backup, parenting guidance, or individual therapy whenever outbursts feel hard to restrain—asking for help is quiet courage that safeguards children.',
        ],
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن من لم يُضرَب في صغره لا بدّ أن ينشأ غير مهذّب أو ضعيف الشخصية.',
      'حصر العنف في الضرب الجسدي فقط وتجاهل أثر السباب والتحقير والمقارنة المذلّة والهجر الصامت.',
      'اعتبار القسوة على الطفل «حزمًا رجوليًا» بينما الفروسية الحقيقية تُختبَر في الرفق بالأضعف.',
    ],
    misconceptionsEn: [
      'Believing children spared hitting inevitably grow up disrespectful or weak.',
      'Counting only physical blows as violence while overlooking insults, contempt, and silent withdrawal.',
      'Mistaking harshness toward smaller shoulders for strength, when true nobility shows in gentleness with the vulnerable.',
    ],
    faqsAr: [
      {
        q: 'لقد ضربت طفلي في لحظة غضب وشعرت بندم شديد، ماذا أفعل الآن؟',
        a: 'اهدأ أولًا، ثم اذهب إليه واعتذر بصدق دون إلقاء اللوم عليه («لم يكن صوابًا أن أضربك مهما أخطأت، وأنا آسف»)، واحتضنه وأصلح ما أفسده الغضب، وابحث عن خطة تهدئة عملية أو مساندة مختصة كي لا يتكرر الأمر.',
      },
    ],
    faqsEn: [
      {
        q: 'I struck my child in a burst of anger and feel crushed—what should I do next?',
        a: 'Calm down first, then apologize directly without blaming them ("It was wrong to hit you regardless of what happened, and I am sorry"). Offer comfort, build a concrete calm-down plan, and seek support or counseling so the moment does not turn into a pattern.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-014', 'REF-P-006', 'REF-P-016', 'REF-E-002', 'REF-I-001'],
  },
};
