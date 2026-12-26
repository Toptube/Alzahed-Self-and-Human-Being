import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 11 Authorship — Volume III, Book M03.B02 (أنماط التفكير — Patterns of Thinking)
 * ALL 9 immutable IDs: M03.B02.C01.S01.A01 through A09.
 *
 * Depth tiers honored naturally (no cookie-cutter length or robotic framing):
 * - Level 4 (Encyclopedic Integrated): A02, A03, A08
 * - Level 3 (Analytical Study): A04, A07, A09
 * - Level 2 (Explanatory Study): A01, A05, A06
 *
 * Pure Arabic prose (Arabic-Indic numerals, zero raw IDs/tags/Latin leaks)
 * paired with independent, natural idiomatic English prose.
 * Internal editorial publication ONLY; human specialist review remains `not_started`.
 */

export const AUTHORED_M03_B02: Record<string, FullArticleContent> = {
  'M03.B02.C01.S01.A01': {
    articleId: 'M03.B02.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-011', 'WRK-030', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تفسيرية): مدخل إلى طبيعة التفكير وموازنة النظرة المتفائلة الواقعية بين التفاؤل الوهمي والسوداوية.',
    editorialNoteEn:
      'Phase 11 authoring (explanatory study): introducing how thought operates and distinguishing grounded optimism from denial or despair.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية وشرعية ولغوية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human psychological, Sharia, and linguistic reviews'],
    sections: [
      {
        key: 'thinking_nature',
        headingAr: 'التفكير قبل التصنيف: كيف يحوّل العقل الموقف إلى معنى؟',
        headingEn: 'How the Mind Turns Events Into Meaning',
        epistemicTag: 'P',
        bodyAr:
          'لا يتفاعل الإنسان في أغلب لحظات يومه مع الحدث الخارجي كما هو، بل مع القراءة التي يبنيها ذهنه حول ذلك الحدث. قد يتأخر صديق عشر دقائق عن موعده؛ فيفسّر أحدنا الأمر بأنه ظرف طريق عابر، ويقرؤه ثانٍ بوصفه استخفافًا شخصيًا، ويدخل ثالث في قلق من وقوع حادث. الموقف واحد، لكن المسار الفكري الذي سلكه كل ذهن هو الذي صنع الفارق في الشعور والسلوك.\n\nالتفكير إذن عملية عقلية مركّبة تربط الإدراك الحسي بالذاكرة واللغة والقيم للوصول إلى تفسير أو حل أو حكم. وحين نصف نمط تفكير بأنه إيجابي أو سلبي، فالمقصود الدقيق هو زاوية النظر وعادة التفسير المتكررة لا مجرد مزاج لحظي عابر يمرّ بالإنسان حين يتعب أو يحزن.',
        bodyEn:
          'Most hours of the day, we react not directly to an event itself but to the interpretation our mind builds around it. When a friend arrives ten minutes late, one mind assumes traffic, another reads disrespect, and a third imagines an accident. One event produces three emotional worlds.\n\nThinking connects perception, memory, language, and values to arrive at explanations or choices. Calling a habit of thought positive or negative describes a recurring interpretive lens rather than a fleeting mood during fatigue.',
        citationIds: ['REF-P-004', 'REF-P-003'],
      },
      {
        key: 'realism_vs_illusion',
        headingAr: 'الواقعية المتفائلة مقابل الإيجابية المصطنعة والسوداوية',
        headingEn: 'Grounded Realism Against Forced Cheerfulness and Gloom',
        epistemicTag: 'I',
        bodyAr:
          'يقع الخطاب الشائع حول التفكير في خطأين متقابلين: الطرف الأول ينكر المشكلة تمامًا ويطالب المتعب بأن يبتسم ويردد شعارات النجاح حتى يختفي الألم، وهي «إيجابية وهمية» تخدّر الوعي ولا تعالج خللًا ولا ترحم موجوعًا. والطرف الثاني يستسلم لنظرة قاتمة تفترض الأسوأ في كل محطة، وتقنع صاحبها بأن الجهد عبث، فلا يتعلم من الخطأ ولا يرى بابًا مفتوحًا.\n\nأما التوازن الذي يعين الإنسان حقًا فهو «الواقعية المتفائلة»: أن تسمّي الصعوبة باسمها دون تجميل، وتعترف بحجم القصور أو الخسارة، ثم تبحث بهدوء عمّا هو متاح للعمل والإصلاح في حدود الطاقة. في هذا المعنى يلتقي حسن الظن بالله مع الصدق مع النفس، ويُصان الأمل من أن ينقلب إلى أوهام أو إلى يأس.',
        bodyEn:
          'Popular advice often swings between two distortions. Forced positivity denies pain altogether and orders hurting people to smile until trouble vanishes—numbing honesty without solving anything. Chronic gloom assumes the worst around every turn, convincing a person that effort is futile.\n\nWhat actually serves life is grounded realism: naming hardship plainly, owning real limits or losses, and then calmly scanning what remains possible to repair within reach. Hope survives best when it stays truthful.',
        citationIds: ['REF-P-003', 'REF-I-001'],
      },
      {
        key: 'everyday_note',
        headingAr: 'حين يختلط التفكير السلبي بحالة صحية أو إرهاق',
        headingEn: 'When Heavy Thought Reflects Exhaustion or Health',
        epistemicTag: 'P',
        bodyAr:
          'من الإنصاف والرحمة ألا نختزل النظرة الداكنة المزمنة في «عناد فكري» أو «ضعف إرادة». فقلّة النوم الطويلة، والضغط المعيشي القاسي، وبعض الحالات الطبية كالاكتئاب السريري تُغيّر فعلًا قدرة الدماغ على توليد الاحتمالات المتوازنة. فإذا طال ثقل الأفكار وأعاق العمل والنوم والعلاقات، فالمسار الأرشد هو الجمع بين المراجعة الهادئة للأفكار وبين طلب تقييم من مختص مرخّص.',
        bodyEn:
          'Fairness refuses to blame every bleak stretch on stubborn attitude. Long sleep debt, crushing strain, or clinical conditions such as depression genuinely alter the brain’s ability to generate balanced possibilities. When heavy thoughts persist and disrupt sleep, work, or relationships, calm reflection belongs alongside evaluation by a licensed clinician.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'مساواة التفكير الإيجابي بإنكار المشكلات أو منع الحزن الطبيعي عند الخسارة.',
      'ظن أن الشخص المتفائل واقعيًا ساذج لا يرى المخاطر ولا يستعد لها.',
    ],
    misconceptionsEn: [
      'Equating healthy optimism with denying trouble or forbidding normal grief.',
      'Assuming a realistic optimist is naive and unprepared for genuine risks.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الحذر والتخطيط للأسوأ تفكيرًا سلبيًا؟',
        a: 'لا؛ الاستعداد العملي لاحتمال محدد فعلُ عقل وحكمة. أما التفكير السلبي المرهِق فيتحول إلى اجترار دائم لمخاوف غامضة تشل الحركة دون خطوة عملية.',
      },
    ],
    faqsEn: [
      {
        q: 'Is cautious planning for worst-case risks negative thinking?',
        a: 'No. Concrete preparation for plausible risks is wisdom. Draining negativity traps the mind in endless worry over vague threats with no practical action.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-I-001'],
  },

  'M03.B02.C01.S01.A02': {
    articleId: 'M03.B02.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-016', 'WRK-017', 'WRK-036', 'WRK-038'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (بحث موسوعي متكامل): يجمع التفكير النقدي والتحليلي والتأملي والمنطق الاستقرائي والاستنباطي والتثبت الشرعي والنقد التراثي.',
    editorialNoteEn:
      'Phase 11 authoring (encyclopedic research): uniting critical, analytical, reflective, inductive, and deductive reasoning with classical verification norms.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: [
      'مطابقة طبعة مرجعية موحدة لفصول تمحيص الخبر في مقدمة ابن خلدون',
      'مراجعة شرعية ومنهجية ولغوية بشرية مستقلة',
    ],
    openVerificationItemsEn: [
      'Edition lock for report-verification chapters in Ibn Khaldun’s Muqaddimah',
      'Independent human Sharia, methodological, and linguistic reviews',
    ],
    sections: [
      {
        key: 'meaning_not_cynicism',
        headingAr: 'التفكير النقدي ليس شكًا دائمًا ولا جفافًا في الروح',
        headingEn: 'Critical Thinking Is Fair Scrutiny, Not Perpetual Cynicism',
        epistemicTag: 'I',
        bodyAr:
          'يتصور البعض أن المفكر النقدي إنسان متشكك يرفض كل ما يسمعه ويبحث عن ثغرات في كلام الجميع ليُظهر تفوّقه. هذه الصورة لا تمت إلى النقد الصحيح بصلة، بل أقرب إلى المماراة وحب الغلبة. التفكير النقدي في حقيقته هو قدرة هادئة على التمهّل أمام الخبر أو الفكرة، وطرح أسئلة بسيطة عادلة: ما الدليل؟ ما مصدره؟ هل هناك تفسير آخر محتمل؟ وما الذي لا نعرفه بعد؟\n\nوفي التراث الإسلامي، يضع القرآن الكريم قاعدة ذهبية للوعي قبل الحكم في سورة الحجرات (الآية ٦): ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا﴾، كما يرسم حدًا أخلاقيًا رفيعًا في سورة الإسراء (الآية ٣٦): ﴿وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ﴾. التثبت هنا ليس ترفًا أكاديميًا، بل حماية لسمعة الناس وأمن المجتمع وصدق الضمير.',
        bodyEn:
          'Many picture a critical thinker as a restless cynic poking holes in every sentence merely to win arguments. That is closer to vanity than clarity. Genuine critical thinking is the calm discipline of pausing before a claim to ask fair questions: what supports this, where did it originate, what else could explain it, and what remains unknown?\n\nScriptural guidance lays a remarkable foundation for verification before judgment in Surah al-Hujurat (49:6) and warns against following what one has no sound knowledge of in Surah al-Isra (17:36). Verification protects real people from harm and rumor.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'tools_of_reason',
        headingAr: 'العدة العقلية: التحليل والاستنباط والاستقراء والتأمل والإبداع',
        headingEn: 'Analytical, Deductive, Inductive, Reflective, and Creative Modes',
        epistemicTag: 'P',
        bodyAr:
          'لا يعمل العقل السليم بأداة واحدة، بل يبادل بين عدة مهارات متكاملة بحسب طبيعة المسألة. فالتفكير التحليلي يفكك المشكلة الكبيرة إلى أجزائها حتى تظهر العلاقة بين السبب والنتيجة بدل الرؤية الضبابية. والاستدلال الاستنباطي ينطلق من قاعدة عامة متفق عليها لاستخلاص نتيجة جزئية لازمة عنها؛ فإذا صحت المقدمة وسَلِمَ الربط صحت النتيجة. أما الاستدلال الاستقرائي فيسير بالاتجاه المعاكس: يجمع مشاهدات أو بيانات متعددة ليخرج بتعميم احتمالي يظل مفتوحًا للتعديل كلما ظهر شاهد جديد—وهو العمود الذي يقوم عليه معظم البحث التجريبي ومنهج المقاصد.\n\nوحتى لا يجمد العقل في النقد المجرد وحده، تأتي مهارتان تكمّلان اللوحة: التفكير التأملي الذي يراجع فيه الإنسان طريقته نفسها في الحكم («لماذا اقتنعت بهذه الفكرة بهذه السرعة؟»)، والتفكير الإبداعي الذي لا يعجز عن تخيّل حلول وبدائل جديدة حين تُغلق الطرق المألوفة. العقل القوي يجمع بين صرامة التحقق ومرونة الابتكار.',
        bodyEn:
          'A sharp mind relies on complementary tools rather than one rigid move. Analytical thinking breaks a tangled issue into readable parts so relationships become visible. Deductive reasoning moves from sound general premises to necessary conclusions, whereas inductive reasoning gathers specific observations into provisional patterns open to revision whenever fresh evidence arrives—powering empirical research and broad interpretive synthesis.\n\nTwo quieter companions prevent scrutiny from turning sterile: reflective thinking examines our own assumptions ("why did I accept that so fast?"), while creative thinking imagines workable alternatives when familiar paths stall. Strength unites rigor with imagination.',
        citationIds: ['REF-P-004', 'REF-P-006', 'REF-P-009'],
      },
      {
        key: 'ibn_khaldun_method',
        headingAr: 'درس ابن خلدون في التمحيص: متى لا تكفي سمعة الناقل؟',
        headingEn: 'Ibn Khaldun’s Rule: Prestige Never Replaces Plausibility',
        epistemicTag: 'T',
        bodyAr:
          'في مقدمة تاريخه، انتقد ابن خلدون الاكتفاء بثقة السامع في مكانة الناقل إذا جاء الخبر مخالفًا لطبائع الواقع وقوانين الاجتماع البشري. ورصد أسباب التضليل التي تتكرر في كل عصر: التحيّز لفئة أو مذهب، والثقة العمياء بالرواة، والذهول عن دوافع المتحدث، وتضخيم الأخبار لإرضاء أصحاب النفوذ أو إثارة الجمهور. وهذا التشخيص التراثي يصلح اليوم مرآة حية لبيئة الأخبار السريعة ومقاطع الشبكات الاجتماعية التي تسبق فيها الإثارةُ التثبتَ.\n\nكما نبّه الشاطبي في أصول الفقه إلى منهج قراءة الكليات المستقراة بدل خطف نص جزئي واحد وعزله عن سياقه، وهو درس منهجي رفيع يمنع التسرّع الفكري سواء في قراءة النصوص الشرعية أو في قراءة الدراسات العلمية.',
        bodyEn:
          'In his Muqaddimah, Ibn Khaldun critiqued accepting dramatic reports purely on a narrator’s prestige when their claims violate everyday logistics and social reality. He cataloged recurring sources of error—partisan leaning, blind deference, ignoring motives, flattering power, and craving spectacle—that remain painfully relevant in fast-moving digital feeds.\n\nSimilarly, al-Shatibi’s insistence on reading individual statements inside corroborated overarching principles guards against cherry-picking fragments in both scripture and science.',
        citationIds: ['REF-T-014', 'REF-T-009'],
      },
      {
        key: 'chivalry_in_disagreement',
        headingAr: 'الإنصاف في النقد: شجاعة مراجعة النفس قبل تفنيد الخصم',
        headingEn: 'Fairness in Scrutiny: Testing Oneself Before Others',
        epistemicTag: 'I',
        bodyAr:
          'أعلى امتحان للتفكير النقدي ليس أن تكتشف خطأ غيرك، بل أن تُخضع قناعاتك الشخصية للميزان نفسه الذي تطبقه على المخالف. وهنا يظهر أثر المروءة والفروسية في ميدان الفكر: أن تفهم حجة خصمك في أقوى صورها قبل الرد عليها، وألا تلوّي عنق الدليل لخدمة مصلحة أو شهرة، وأن تمتلك شجاعة أن تقول «تبيّن لي أنني أخطأت في هذه النقطة». هذه الروح النزيهة هي التي تصنع معرفةً تستحق الثقة وتحمي الحوار من العداوة والعبث.',
        bodyEn:
          'The real test of critical thinking is not spotting flaws in rivals but applying the same honest standard to our own favorites. Intellectual chivalry listens to opposing arguments at their strongest, refuses to bend facts for advantage or applause, and carries the courage to say plainly, "The evidence changed my mind."',
        citationIds: ['REF-I-001', 'REF-P-009'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن كثرة الجدال ورفع الصوت دليل على قوة الحجة النقدية.',
      'تطبيق النقد الصارم على أقوال المخالفين مع قبول كل ما يرد من الجماعة القريبة دون فحص.',
      'الخلط بين الدليل العلمي المحكم وبين الرأي الشخصي أو الخبرة الفردية المحدودة.',
    ],
    misconceptionsEn: [
      'Assuming loud debating or sharp sarcasm equals strong critical thinking.',
      'Scrutinizing rivals ruthlessly while swallowing allies’ claims whole.',
      'Confusing peer-reviewed evidence with isolated anecdotes or confident opinions.',
    ],
    faqsAr: [
      {
        q: 'هل يتعارض التفكير النقدي مع الإيمان؟',
        a: 'لا؛ الإيمان الراسخ لا يخشى السؤال الصادق ولا طلب الدليل، وإنما يضيق بالتقليد الأعمى وادعاء المعرفة بغير علم. ويظل الفارق واضحًا بين توقير الثوابت الإيمانية وبين تمحيص الفهوم والاجتهادات البشرية والأخبار المتداولة.',
      },
      {
        q: 'ما أبسط خطوة يومية للتحقق من خبر أو نصيحة منتشرة؟',
        a: 'توقف دقيقة واحدة قبل إعادة النشر أو العمل به: ابحث عن المصدر الأصلي لا الصورة المقتطعة، وتأكد من التاريخ والسياق، واسأل نفسك هل يخدم هذا الخبر مصلحة تجارية أو عاطفة غاضبة؟',
      },
    ],
    faqsEn: [
      {
        q: 'Does critical thinking clash with faith?',
        a: 'Not at all. Sound faith welcomes honest questioning and verification while rejecting blind imitation and rumor. Respecting revealed truths remains fully distinct from scrutinizing human interpretations and circulating claims.',
      },
      {
        q: 'What simple habit protects against spreading false claims?',
        a: 'Pause briefly before sharing: locate the primary source instead of a screenshot, check date and context, and ask whether anger or profit is steering the message.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-T-014', 'REF-P-004', 'REF-P-006', 'REF-P-009', 'REF-I-001'],
  },

  'M03.B02.C01.S01.A03': {
    articleId: 'M03.B02.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-019', 'WRK-034', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (بحث موسوعي متكامل): يفصّل الانحيازات المعرفية وأثر الذاكرة والخبرات السابقة والمصلحة الشخصية في الحكم البشري.',
    editorialNoteEn:
      'Phase 11 authoring (encyclopedic research): examining cognitive biases, memory shaping, and self-interest distorting human judgment.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية معرفية ومنهجية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human cognitive psychology and methodology review'],
    sections: [
      {
        key: 'why_shortcuts_exist',
        headingAr: 'لماذا ينحاز عقل ذكي وحسن النية دون أن يشعر؟',
        headingEn: 'Why Intelligent, Well-Meaning Minds Still Misjudge',
        epistemicTag: 'P',
        bodyAr:
          'يتخذ الإنسان في يومه آلاف التقديرات السريعة: هل الطريق آمن؟ هل المتحدث صادق؟ هل أشتري هذا أم أتريث؟ لو أراد الدماغ أن يجري بحثًا مخبريًا كاملًا لكل سؤال صغير لشُلّت الحياة. لذلك طوّر العقل البشري «مختصرات ذهنية» توفّر الجهد وتنجح في كثير من المواقف اليومية، لكنها تخطئ أحيانًا خطأً منهجيًا منظمًا في مواقف معقّدة أو مشحونة بالمصلحة والعاطفة؛ وهذا بالضبط ما يسمى في علم النفس المعرفي «التحيز المعرفي».\n\nاللافت أن التحيز لا يصيب البسطاء وحدهم، بل يقع فيه المثقف والطبيب والقاضي والباحث ما لم يبنوا آليات مراجعة تحمي أحكامهم. فالمعرفة الواسعة قد تمنح صاحبها أحيانًا قدرة أكبر على تزيين الخطأ وتبرير الانطباع الأول بدل تصحيحه.',
        bodyEn:
          'Everyday life requires thousands of rapid judgments. If the brain ran a full laboratory study before every minor choice, daily living would grind to a halt. Mental shortcuts conserve effort and often work well—yet in complex or emotionally loaded situations, they predictably bend conclusions. Cognitive psychology names those recurring tilts "cognitive biases."\n\nCrucially, expertise never grants automatic immunity. Knowledgeable thinkers can fall just as hard unless they keep outside checks; intelligence sometimes makes rationalizing a first impression even easier.',
        citationIds: ['REF-P-004', 'REF-P-006'],
      },
      {
        key: 'major_biases',
        headingAr: 'أبرز التحيزات التي تشوّه أحكامنا على الأفكار والناس',
        headingEn: 'Frequent Biases That Quietly Tilt Conclusions',
        epistemicTag: 'P',
        bodyAr:
          'أكثر هذه الميول شيوعًا «انحياز التأكيد»: أي ميل الذهن إلى التقاط الأدلة التي تساند رأيه المسبق وتضخيمها، مقابل إهمال القرائن المخالفة أو التشكيك فيها. ويرافقه «أثر التأطير» حيث يتبدّل قرار الإنسان للمعطيات نفسها لمجرد تغيّر صياغة العرض، كأن يُعرض منتج أو علاج بنسبة نجاح بدل نسبة إخفاق. وهناك «انحياز الإتاحة»، وهو تقدير خطر واقعة نادرة بأنها وشيكة لمجرد أن قصتها تملأ الأخبار أو حضرت للتو في الذاكرة، وكذلك «الانحياز للماضي القريب» وتأثير السمات الظاهرة الأولى في تضليل تقدير الكفاءة أو الأمانة.',
        bodyEn:
          'Most familiar is confirmation bias—eagerly gathering signs that flatter an existing belief while quietly discarding contrary facts. Close behind sits framing effect, where identical facts trigger opposite reactions depending on whether outcomes are phrased as gains or losses. Availability bias inflates vivid, recent stories into seemingly common hazards, while initial impressions halo over unrelated qualities such as honesty or competence.',
        citationIds: ['REF-P-004', 'REF-P-006', 'REF-P-009'],
      },
      {
        key: 'memory_and_interest',
        headingAr: 'الذاكرة والمصلحة الشخصية: حين نصدّق ما يريحنا لا ما حدث فعلًا',
        headingEn: 'Memory and Self-Interest: Believing What Flatters Us',
        epistemicTag: 'I',
        bodyAr:
          'ليست الذاكرة البشرية كاميرا تسجّل الوقائع بلا تحريف، بل عملية إعادة بناء تتأثر بمزاج لحظة الاستدعاء وبما نرغب أن نراه في أنفسنا. ومن هنا تدخل المصلحة والهوى خفيةً إلى التفكير؛ فالمتعلّق بربح سريع يضخّم مؤشرات النجاح ويعمى عن إشارات الخطر، وصاحب الخصومة لا يتذكر من خصمه إلا الزلات.\n\nهنا يلتقي الوعي النفسي مع جوهر الزهد التحرري في التراث: فالقلب الذي تحرر من عبودية المال والمكانة وحب الغلبة أقدر بكثير على رؤية الحقيقة العارية حتى حين تخالف مصلحته العاجلة. ولذلك نبّه ابن الجوزي في «صيد الخاطر» إلى خطورة تزكية النفس وحب التصدر على إنصاف العالم في أحكامه، كما أرشد القرآن الكريم إلى العدل مع الأعداء قبل الأقرباء.',
        bodyEn:
          'Human memory behaves less like a fixed video archive and more like a story quietly edited each time we recall it. Self-interest and attachment slip right into that editing room: greed enlarges upside signs while hiding red flags, and lingering resentment preserves a rival’s faults while erasing fairness.\n\nEmpirical insight meets the liberating spirit of zuhd here. A heart unenslaved by money, prestige, or ego sees uncomfortable truth far more clearly—echoing Ibn al-Jawzi’s candid warning in Sayd al-Khatir about how craving status quietly bends judgment.',
        citationIds: ['REF-P-004', 'REF-T-016', 'REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'humble_defenses',
        headingAr: 'خطوات بسيطة تقلّل أثر التحيز في حياتك اليومية',
        headingEn: 'Practical Safeguards Against Blind Spots',
        epistemicTag: 'I',
        bodyAr:
          'لا يملك بشر أن يصبح معصومًا من التحيز تمامًا، لكن بناء عادات فحص متواضعة يحسّن جودة أحكامنا بصورة ملحوظة: أن تسأل في القرارات المهمة عن أقوى دليل ضد ما تميل إليه، وأن تستشير شخصًا صادقًا لا مصلحة له في إرضائك، وأن تؤجّل الحكم حين تكون في ذروة غضب أو حماس أو طمع، وأن تفصل بين الواقعة المرصودة وبين الحكاية التي ألّفها ذهنك حول نية صاحبها.',
        bodyEn:
          'No person reaches zero bias, yet modest habits dramatically steady judgment: actively ask for the strongest evidence against your preferred option, consult an honest voice with no stake in pleasing you, pause major verdicts during anger or euphoria, and separate observed facts from imagined motives.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
    ],
    misconceptionsAr: [
      'ظن أن الشخص الذكي أو المتدين محصّن تلقائيًا من الوقوع في التحيزات المعرفية.',
      'تفسير كل انحياز غير واعٍ لدى الآخرين على أنه كذب متعمّد أو سوء نية.',
    ],
    misconceptionsEn: [
      'Assuming high intelligence or piety automatically immunizes against cognitive bias.',
      'Assuming every unwitting bias in another person equals deliberate dishonesty.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي معرفة أسماء التحيزات للتخلص منها؟',
        a: 'المعرفة خطوة ضرورية لكنها لا تكفي وحدها، لأن التحيز يعمل أسرع من الوعي. الذي يحمي فعلًا هو إجراءات عملية بسيطة: تدوين الأدلة المخالفة، والانتظار قبل الحكم، وسماع رأي مستقل.',
      },
    ],
    faqsEn: [
      {
        q: 'Does learning the names of biases eliminate them?',
        a: 'Awareness helps, yet shortcuts run faster than conscious reflection. Simple external safeguards—writing down counter-evidence, waiting before judging, and consulting an independent voice—do the real heavy lifting.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-016', 'REF-P-004', 'REF-P-006', 'REF-P-009', 'REF-I-001'],
  },

  'M03.B02.C01.S01.A04': {
    articleId: 'M03.B02.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-014', 'WRK-030', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تحليلية): يوضح كيف يتحول الشعور اللحظي والضغط الجسدي إلى حكم زائف على الواقع، والفرق بينه وبين الحدس المتزن.',
    editorialNoteEn:
      'Phase 11 authoring (analytical study): examining how intense feelings and stress impersonate evidence, distinct from calm grounded intuition.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية معرفية وسريرية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human cognitive and clinical psychology review'],
    sections: [
      {
        key: 'feeling_as_proof',
        headingAr: 'المعادلة المضلّلة: «أشعر بهذا بقوة، إذن لا بد أنه حقيقي»',
        headingEn: 'The Misleading Shortcut: "I Feel It Deeply, So It Must Be True"',
        epistemicTag: 'P',
        bodyAr:
          'يتحوّل الشعور الطبيعي إلى فخ تفكيري حين يقفز من وظيفته بوصفه «إشارة تستحق الانتباه» إلى وظيفة «برهان قاطع على الواقع». هذه النقلة تُعرف بالتفكير الانفعالي: أن يستنتج المرء من توتره قبل رحلة أن الطائرة ستسقط، أو من إحساسه العابر بالذنب أنه إنسان سيئ لا خير فيه، أو من ضيقه في جلسة عائلية أن الجميع يكرهونه.\n\nتُبيّن أدبيات العلاج المعرفي التي أرساها آرون بيك أن شدة الانفعال لا تقيس صدق الفكرة. فالقلب قد يشتعل خوفًا من خبر غير صحيح، وقد يطمئن إلى وعد زائف. المشاعر حقيقية دائمًا كخبرة داخلية يحسّ بها الإنسان، لكن الاستنتاجات التي نبنيها حول سببها تبقى بحاجة إلى فحص هادئ.',
        bodyEn:
          'Emotion stops serving us wisely the moment it leaps from being a signal to acting as courtroom proof. Emotional reasoning reasons backward from intensity: "I feel anxious, so danger is certain," "I feel guilty, so I am rotten," or "I feel awkward in this room, so everyone dislikes me."\n\nCognitive therapy research associated with Aaron Beck emphasizes one freeing distinction: feelings are always real as inner experiences, yet intensity never proves an outer claim. A heart can race over a false rumor and relax around an empty promise.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'stress_and_body',
        headingAr: 'التفكير تحت الضغط: حين يضيّق الإرهاق زاوية الرؤية',
        headingEn: 'Thinking Under Pressure: How Arousal Narrows Perspective',
        epistemicTag: 'P',
        bodyAr:
          'عند ارتفاع التوتر الجسدي أو الغضب أو قلة النوم، تتحوّل أولوية الدماغ سريعًا من التحليل الهادئ بعيد المدى إلى حماية عاجلة من تهديد متوقَّع. تضيق البدائل الممكنة أمام العين حتى تبدو المشكلة محصورة في خيارين متطرفين: إما مواجهة حادة أو هروب كامل. ومن هنا تخرج قرارات ورسائل ندم عليها أصحابها بعد ساعة واحدة من الهدوء.\n\nوقد لاحظ أبو زيد البلخي مبكرًا هذا التشابك في «مصالح الأبدان والأنفس» حين أوضح أن استثارة الانفعالات الحادة كالفزع والغضب تُربك الجسد والفكر معًا، ما يجعل التهدئة الأولية شرطًا قبل محاورة النفس أو اتخاذ موقف.',
        bodyEn:
          'Under acute stress, anger, or sleeplessness, mental bandwidth shrinks abruptly from long-term reflection toward urgent defense. Nuanced options vanish, leaving false binaries—explode or flee—that birth messages people regret an hour later.\n\nCenturies ago, Abu Zayd al-Balkhi noted this tight loop between bodily agitation and distressed thinking in Masalih al-Abdan wa al-Anfus, underscoring calm recovery before pressing arguments.',
        citationIds: ['REF-P-005', 'REF-T-002'],
      },
      {
        key: 'intuition_vs_panic',
        headingAr: 'كيف نميّز بين الحدس الهادي وبين اندفاع القلق أو الغضب؟',
        headingEn: 'Telling Quiet Intuition Apart From Panic or Rage',
        epistemicTag: 'I',
        bodyAr:
          'يتساءل كثيرون: هل نلغي مشاعرنا تمامًا إذن؟ إطلاقًا؛ فالعقل بلا عاطفة يفقد حسّه بالقيمة والرحمة. غير أن الفرق واضح بين إنذار هادئ يبنيه الإنسان من تراكم خبرة وملاحظة («أشعر أن شيئًا في هذه المعاملة يحتاج تثبتًا») وبين موجة انفعالية عاجلة تلح عليك بقطع علاقة أو إرسال رسالة قاسية أو الهرب فورًا. القاعدة الرحيمة هنا بسيطة: اعترف بالشعور ولا تسخر منه، وامنح جسمك فرصة ليهدأ، ثم اسأل عن الدليل الخارجي قبل أن تتصرف.',
        bodyEn:
          'Honoring this distinction never means turning cold or ignoring feelings. A calm sense of caution grounded in pattern and observation differs sharply from an urgent panic wave demanding drastic action right this minute. Acknowledge the feeling kindly, let your pulse settle, and check the outer evidence before acting.',
        citationIds: ['REF-T-007', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'افتراض أن ضبط التفكير الانفعالي يعني كبت المشاعر أو التظاهر بالبرود.',
      'تفسير نوبات القلق الحادة على أنها إشارات غيبية مؤكدة لوقوع مكروه.',
    ],
    misconceptionsEn: [
      'Thinking that questioning emotional reasoning requires suppressing emotion or going numb.',
      'Reading spikes of anxiety as guaranteed prophecies of coming disaster.',
    ],
    faqsAr: [
      {
        q: 'ما العلامة التي تخبرني أنني أفكر بعاطفتي لا بواقعية؟',
        a: 'الاستعجال الشديد لإطلاق حكم نهائي، وغلبة ألفاظ القطع، واختفاء الاحتمالات الوسطى، والشعور بأنك إن لم تحسم الأمر في هذه اللحظة فستقع كارثة.',
      },
    ],
    faqsEn: [
      {
        q: 'What clue shows emotion is driving a conclusion?',
        a: 'Urgency to settle everything immediately, all-or-nothing phrasing, vanishing middle options, and a tense insistence that waiting feels unbearable.',
      },
    ],
    refIds: ['REF-T-002', 'REF-T-007', 'REF-P-003', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  'M03.B02.C01.S01.A05': {
    articleId: 'M03.B02.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-030', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تفسيرية): يعالج التعميم المفرط على الذات والناس والمجتمعات وخطورته المنطقية والأخلاقية.',
    editorialNoteEn:
      'Phase 11 authoring (explanatory study): addressing overgeneralization against oneself, individuals, and whole communities.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية ولغوية وشرعية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human psychological, linguistic, and Sharia reviews'],
    sections: [
      {
        key: 'leap_from_one',
        headingAr: 'حين يُبنى حكم أبدي على مشهد واحد عابر',
        headingEn: 'Building a Permanent Verdict From a Single Scene',
        epistemicTag: 'P',
        bodyAr:
          'يتعثر مشروع صغير فيهمس الذهن لصاحبه: «أنا فاشل في كل شيء». وتخفق تجربة صداقة واحدة فتُختم الجملة: «لا يوجد إنسان جدير بالثقة». ذلك هو التعميم المفرط: سحب نتيجة واسعة تشمل الزمان والمكان والناس جميعًا انطلاقًا من عيّنة ضيقة لا تتحمل هذا الوزن.\n\nمنطقًا، يمثل التعميم القفز الأعمى الذي يسميه الباحثون استقراءً متسرّعًا؛ فنحن نستطيع استخراج ملاحظة حذرة من موقف واحد، لكننا لا نملك أن نصدر به قانونًا شاملًا. ونفسيًا، يحوّل التعميم الخطأ القابل للتصحيح إلى هوية دائمة تقتل الأمل وتُغلق أبواب المحاولة.',
        bodyEn:
          'One small project stalls and the inner voice announces, "I fail at everything." One friendship breaks and the verdict seals itself: "Nobody can be trusted." Overgeneralization stretches a single painful frame into a blanket law covering every time, place, and person.\n\nLogically, it is hasty induction built on a sample far too tiny for the weight it carries. Emotionally, it turns a fixable setback into a permanent identity that smothers hope and effort.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'social_injustice',
        headingAr: 'التعميم على الناس والمجتمعات: ظلم يبدأ بكلمة «كلهم»',
        headingEn: 'Sweeping Labels Against Groups: Where Unfairness Begins',
        epistemicTag: 'I',
        bodyAr:
          'أخطر ما يفعله التعميم لا يقتصر على جلد الذات، بل يتسع إلى الظلم الاجتماعي حين تُدمغ أسرة أو جيل أو مهنة أو أهل بلد بكلمة واحدة مستندة إلى تجربة محدودة أو مقطع منتشر. هنا تتضرر قيمة العدل والمروءة بوضوح: فالعادل لا يُحمّل بريئًا وزر مخطئ لمجرد اشتراكهما في صفة أو اسم، كما يرفض خطاب «لا أمل في هذا الجيل» الذي يطفئ همة الصالحين قبل المخطئين.\n\nإبدال ألفاظ الإطلاق («دائمًا، أبدًا، كلهم، لا أحد») بألفاظ القياس الواقعي («في هذا الموقف، أحيانًا، بعض الناس، هذه المرة») تغيير لغوي بسيط لكنه يحرّر العقل من قسوة مفرطة ويعيد للإنصاف مساحته.',
        bodyEn:
          'Overgeneralization wounds beyond the mirror when it paints entire families, generations, professions, or communities with one brush drawn from a single encounter or viral clip. Fairness refuses to make an innocent person pay for a stranger’s mistake simply because they share a label.\n\nSwapping absolute words ("always, never, everyone, nobody") for honest scale ("in this situation, sometimes, certain people, this time") is a tiny shift in phrasing that restores proportion and justice.',
        citationIds: ['REF-Q-001', 'REF-T-014', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'ظن أن وصف الموقف بدقة وتضييق الحكم يخفف من جدية الخطأ أو يبرره.',
      'الخلط بين التعميم العلمي المبني على عينات واسعة ممثِّلة وبين التعميم الانطباعي العابر.',
    ],
    misconceptionsEn: [
      'Believing narrower wording excuses real wrongdoing instead of naming it accurately.',
      'Confusing careful research generalization with casual anecdotal stereotyping.',
    ],
    faqsAr: [
      {
        q: 'كيف أصحّح تعميمًا التقطته في حديثي عن نفسي؟',
        a: 'حدد الواقعة بدقة من حيث الزمان والمكان، ثم ابحث بصدق عن حالة واحدة على الأقل نجحت فيها أو خالفت ذلك الحكم المطلق؛ مثال واحد ثابت يكفي لكسر كلمة «دائمًا» أو «أبدًا».',
      },
    ],
    faqsEn: [
      {
        q: 'How can I gently challenge a sweeping thought about myself?',
        a: 'Anchor the event in its real date and setting, then look honestly for even one ordinary example that contradicts it; a single counter-example breaks "always" and "never."',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-014', 'REF-P-003', 'REF-P-004', 'REF-I-001'],
  },

  'M03.B02.C01.S01.A06': {
    articleId: 'M03.B02.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-014', 'WRK-030', 'WRK-039'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تفسيرية): يشرح آلية التهويل واستعادة التناسب دون تهوين من المخاطر الحقيقية أو لوم القلقين.',
    editorialNoteEn:
      'Phase 11 authoring (explanatory study): understanding threat magnification and restoring proportion without dismissing genuine risk.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية سريرية بشرية حول التفريق بين التهويل اليومي واضطرابات القلق'],
    openVerificationItemsEn: ['Independent clinical review separating everyday catastrophizing from anxiety disorders'],
    sections: [
      {
        key: 'escalation_chain',
        headingAr: 'كيف يقفز الذهن من عارض صغير إلى سيناريو كارثي مكتمل؟',
        headingEn: 'How the Mind Jumps From a Small Signal to Total Ruin',
        epistemicTag: 'P',
        bodyAr:
          'يتشكل التهويل عادةً في سلسلة متلاحقة خاطفة: أخطأ موظف في رقم صغير ضمن تقرير، فيقفز تفكيره فورًا إلى توبيخ علني، ثم طرد من العمل، ثم عجز عن سداد الديون، ثم انهيار الأسرة كلها. في غضون ثوانٍ يتحوّل احتمال بعيد محدود إلى مصيبة حالّة تُستحضَر وكأنها واقعة فعلًا.\n\nيُطلق البحث المعرفي على هذا المسار «التهويل»؛ وهو يجتمع فيه خطآن: المبالغة في تقدير احتمال وقوع الأسوأ، والمبالغة في اعتقاد أننا سنكون عاجزين تمامًا عن التصرف لو وقع جزء من ذلك الأسوأ. والنتيجة طوارئ داخلية دائمة تستنزف النوم والتركيز رغم هدوء الواقع الخارجي نسبيًا.',
        bodyEn:
          'Catastrophizing races along a fast chain of leaps: one minor typo in a report turns into public humiliation, job loss, unpaid rent, and family collapse within seconds. A remote, manageable possibility arrives in consciousness wearing the costume of guaranteed ruin.\n\nCognitive research notes two distortions inside this spiral: overestimating how likely the worst scenario is, and underestimating one’s real capacity to respond or seek help if something difficult occurs. The body pays an emergency price long before trouble exists.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'restoring_proportion',
        headingAr: 'استعادة التناسب: ليس إنكارًا للخطر بل وضعه في حجمه',
        headingEn: 'Restoring Proportion Without Pretending Risks Vanish',
        epistemicTag: 'I',
        bodyAr:
          'مقابلة التهويل ليست بالتهوين الساذج الذي يغمض عينيه عن الخطر الفعلي، بل بـ«التقدير المتناسب». وحين يهجم السيناريو المُرعب، تنفع ثلاث خطوات متزنة: فصل الاحتمال الأكثر واقعية عن الاحتمال الأسوأ الأبعد؛ ثم تخيّل خطة عمل صغيرة لو وقع الخلل بدرجته المعتادة؛ وأخيرًا تذكّر ما مررت به من مواقف سابقة ظننتها نهاية الطريق ثم تجاوزتها بالصبر والأسباب والدعم.\n\nويجدر التنبيه برحمة إلى أن التهويل حين يلازم الإنسان بصورة قهرية مزمنة مصحوبًا بأرق وضيق جسدي قد يكون جزءًا من اضطراب قلق معترف به طبيًا، وليس «سوء توكل»؛ وعندها يكون طلب الرعاية النفسية المتخصصة خطوة حكمة وشفاء.',
        bodyEn:
          'The antidote to catastrophe thinking is not reckless denial; it is fair proportion. Ask what outcome is actually most likely alongside the worst imaginable, sketch one modest step if a realistic snag appears, and recall earlier setbacks that felt overwhelming yet proved survivable with patience and help.\n\nMercifully, when relentless dread dominates daily life alongside insomnia and bodily tension, it may reflect a recognized anxiety condition rather than weak faith—making licensed clinical care a wise and dignified step.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-T-007', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار تخيل الكوارث المتواصل وسيلة ذكية تمنع وقوعها أو تحمي منها.',
      'تأنيب الشخص القلق بعبارات مثل «لا تهتم، الأمر تافه» بدل مساعدته على التفكيك الهادئ.',
    ],
    misconceptionsEn: [
      'Believing constant rehearsal of disaster magically prevents bad outcomes.',
      'Scolding an anxious person with "stop worrying, it is nothing" instead of walking through facts gently.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق بين الحرص المشروع وبين التهويل؟',
        a: 'الحرص ينتهي بإجراء محدد ثم يرتاح العقل نسبيًا، أما التهويل فيدور في حلقة مغلقة تعيد صياغة الكارثة ذاتها دون شعور بالكفاية مهما احتطت.',
      },
    ],
    faqsEn: [
      {
        q: 'How does prudent caution differ from catastrophizing?',
        a: 'Caution ends with a concrete safeguard and lets the mind step back; catastrophizing loops endlessly around the same disaster without feeling safe regardless of precautions.',
      },
    ],
    refIds: ['REF-T-007', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-I-001'],
  },

  'M03.B02.C01.S01.A07': {
    articleId: 'M03.B02.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-017', 'WRK-030', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تحليلية): يدرس إساءة تأويل النوايا وخطأ العزو الأساسي ويضبط التوازن بين حسن الظن والحذر العاقل.',
    editorialNoteEn:
      'Phase 11 authoring (analytical study): examining misattribution, mind-reading, and balancing charitable interpretation with grounded caution.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية اجتماعية وشرعية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human social-psychology and Sharia reviews'],
    sections: [
      {
        key: 'story_behind_silence',
        headingAr: 'قراءة النوايا بالنيابة عن أصحابها',
        headingEn: 'Reading Unspoken Motives on Other People’s Behalf',
        epistemicTag: 'P',
        bodyAr:
          'لم يردّ زميلك على رسالتك رغم أنه متصل، ولم يبتسم جارك صباحًا كما اعتاد؛ فتملأ الذاكرة الفراغ سريعًا برواية جاهزة: «يتعمّد تجاهلي»، أو «سمع كلامًا ضدّي». هذا التسرّع يسميه علم النفس الاجتماعي والسريري «التفسير الخاطئ» أو «قراءة الأفكار»، ويرافقه كثيرًا خطأ شهير هو عزو سلوك الآخرين المخطئ إلى «سوء طبعهم» بينما نعزو أخطاءنا نحن إلى «الضغط والظروف».\n\nالمشكلة الأساسية ليست مجرد وقوع التوهم في لحظة عابرة، بل بناء سلوك عدائي حقيقي على ذلك التوهم: برود مفاجئ، أو تعليق لاذع، أو قطيعة قد تكشف لاحقًا أن الشخص كان يمرّ بظرف عائلي أو صحي لم يبح به.',
        bodyEn:
          'A colleague leaves a message unanswered or a neighbor forgets to smile, and the mind rushes to write a script: "They are ignoring me on purpose." Social and cognitive psychology document this misattribution alongside a classic asymmetry: we blame others’ lapses on flawed character while excusing our own similar slips through pressure and context.\n\nThe real cost hits when imagined scripts trigger real coldness, barbed remarks, or broken ties—only to learn later the person was quietly dealing with illness or grief.',
        citationIds: ['REF-P-004', 'REF-P-003'],
      },
      {
        key: 'quranic_fairness',
        headingAr: 'التحذير القرآني من الظن المذموم وحفظ الكرامة',
        headingEn: 'Guarding Dignity Against Hasty Suspicion',
        epistemicTag: 'Q',
        bodyAr:
          'يعالج القرآن الكريم جذور هذه الآفة الاجتماعية في سورة الحجرات (الآية ١٢): ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِّنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ﴾. لاحظ دقة العبارة: ليس كل ظن أو احتياط إثمًا، وإنما التحذير من التوغل في تخمينات لا دليل عليها تهتك ستر الناس وتفسد القلوب.\n\nولذلك يظهر الفارق الواضح بين الرؤية التزكوية التي تعلّمنا التماس العذر وبين السذاجة الضارة: حسن الظن يمنعك من محاكمة نية لا تراها عند غياب القرينة، لكنه لا يمنعك من حماية نفسك بوضوح وحكمة متى تكررت أفعال مؤذية ثابتة أو دلت القرائن الواضحة على استغلال أو خداع.',
        bodyEn:
          'Surah al-Hujurat (49:12) directly cautions against indulging excessive conjecture, noting carefully that some suspicion carries moral wrong. The precision matters: prudent awareness is not forbidden; inventing unverified verdicts against hidden intentions is.\n\nCharitable interpretation therefore never equals gullibility. It pauses premature verdicts where evidence is missing, while leaving full room for firm boundaries whenever repeated harmful conduct actually appears.',
        citationIds: ['REF-Q-001', 'REF-T-001', 'REF-I-001'],
      },
      {
        key: 'calm_clarification',
        headingAr: 'البديل الناضج: السؤال المباشر المهذّب قبل البناء على الافتراض',
        headingEn: 'The Mature Alternative: Calm Clarification Before Verdict',
        epistemicTag: 'I',
        bodyAr:
          'تقتضي المروءة في العلاقات حين يساورك سوء فهم أن تجرب ثلاث خطوات هادئة: توليد تفسيرين بديلين أقل عدائية، وفصل الحادثة الظاهرة عن النية المزعومة، ثم التثبت بسؤال صريح مهذّب عند اللزوم («لاحظت أن ردّك كان مقتضبًا اليوم، هل هناك أمر أزعجك أم مجرد ضغط عمل؟»). في كثير من الأحيان تنطفئ شرارة خصومة طويلة بكلمة سؤال صادقة واحدة.',
        bodyEn:
          'When ambiguity sparks hurt, chivalry tries three quiet moves: name two less hostile explanations, separate observable facts from assumed intent, and ask plainly with courtesy ("Your note felt brief today—is everything okay, or was it just a busy day?"). Often one honest question spares months of silent resentment.',
        citationIds: ['REF-I-001', 'REF-P-003'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الريبة الدائمة وسوء الظن بالجميع ذكاءً اجتماعيًا وفطنة.',
      'تفسير حسن الظن بأنه الصمت عن الأذى الواضح أو تجاهل الأدلة الملموسة.',
    ],
    misconceptionsEn: [
      'Mistaking chronic suspicion for sharp street-smarts or discernment.',
      'Confusing fair interpretation with ignoring clear repeated harm.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الخطأ في قراءة النوايا حكرًا على علاقات العمل والصداقة؟',
        a: 'لا؛ يكثر جدًا داخل الأسرة وبين الزوجين بسبب التراكم والتعب. ويكون أكثر إيلامًا حين يفترض كل طرف أن الآخر «كان ينبغي أن يفهم دون أن أتكلم».',
      },
    ],
    faqsEn: [
      {
        q: 'Where does misattribution sting most often?',
        a: 'Frequently inside families and marriages, where exhaustion builds up and partners quietly expect each other to guess unspoken needs without plain words.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-001', 'REF-P-003', 'REF-P-004', 'REF-I-001'],
  },

  'M03.B02.C01.S01.A08': {
    articleId: 'M03.B02.C01.S01.A08',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-016', 'WRK-024', 'WRK-034', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (بحث موسوعي متكامل): يعالج حل المشكلات واتخاذ القرار المتزن والشورى والمآلات والعدل عند تعارض المصلحة الشخصية.',
    editorialNoteEn:
      'Phase 11 authoring (encyclopedic research): integrating structured problem-solving, consultation, consequence analysis, and moral fairness in hard choices.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة أصولية ونفسية بشرية مستقلة حول الشورى واعتبار المآلات'],
    openVerificationItemsEn: ['Independent human usul and psychology reviews on consultation and outcomes'],
    sections: [
      {
        key: 'decision_weight',
        headingAr: 'القرارات المهمة لا تُحسم بين الاندفاع والتردّد القاتل',
        headingEn: 'Between Impulsive Leaps and Endless Paralysis',
        epistemicTag: 'I',
        bodyAr:
          'تتوزع أخطاء البشر في اتخاذ القرار غالبًا بين قطبين متطرفين: استعجال مدفوع بضغط اللحظة أو بريق المكسب السريع دون قراءة للتفاصيل، أو شلل تحليلي يظل يجمع مزيدًا من البيانات ويطلب مزيدًا من الآراء حتى تفوت الفرصة وتُختار له النتيجة تلقائيًا عبر مرور الوقت.\n\nالقرار الناضج ليس قرارًا مضمون النتيجة بنسبة كاملة—فلا يملك أحد الإحاطة بالغيب—بل قرار بُني على قدر كافٍ من المعلومة المتاحة، واستشارة أمينة، وميزان أخلاقي واضح، ثم استعداد شجاع لتحمّل تبعاته دون إلقاء اللوم على الجميع إذا اختلفت النتيجة عن المأمول.',
        bodyEn:
          'Costly decisions cluster around two familiar poles: hurried leaps steered by pressure or glitter, and analysis paralysis that keeps hoarding opinions until the window quietly shuts.\n\nA mature decision is not guaranteed perfection—nobody controls the unseen future. It is a choice resting on sufficient current facts, honest counsel, clear moral values, and the courage to own its outcome without scattering blame if realities turn unexpectedly.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
      {
        key: 'problem_solving_steps',
        headingAr: 'هيكلة حل المشكلات قبل اختيار المسار',
        headingEn: 'Framing the Problem Before Picking a Path',
        epistemicTag: 'P',
        bodyAr:
          'يبدأ خطأ قرارات كثيرة من تعريف خاطئ للمشكلة أصلًا: يعالج الإنسان العَرَض الظاهر ويترك الجذر الحقيقي. الخطوة الأولى إذن صياغة السؤال بدقة، ثم التمييز بين «القرارات القابلة للتراجع» التي لا تحتاج سوى تجربة صغيرة حذرة وبين «القرارات المصيرية» التي تستحق وقتًا ومراجعة أوسع. بعد ذلك تُولَّد ثلاثة بدائل على الأقل بدل حصر الذهن في «نعم أو لا»، ويُختبر كل بديل بسؤال عملي: ما تكلفته الواقعية، وما أسوأ أثر متوقع له على المدى المتوسط، ومن يتأثر به غيري؟',
        bodyEn:
          'Many misfires begin one step earlier with a misnamed problem—treating a loud symptom while leaving the root intact. Clear choices start by sharpening the actual question, sorting reversible experiments from weighty commitments, and generating at least three workable options instead of trapping the mind inside yes-or-no. Testing each path against real cost, medium-term downside, and impact on other people brings hidden trade-offs into plain view.',
        citationIds: ['REF-P-004', 'REF-P-006'],
      },
      {
        key: 'shura_and_maalat',
        headingAr: 'الشورى والمآلات: حين يحمي العقلُ الجماعيُّ الفردَ من عمى الزاوية',
        headingEn: 'Consultation and Consequences: Protecting Against Blind Spots',
        epistemicTag: 'Q',
        bodyAr:
          'يكرّم القرآن الكريم مبدأ التشاور في سورة آل عمران (الآية ١٥٩): ﴿وَشَاوِرْهُمْ فِي الْأَمْرِ ۖ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ﴾، ويعدّه من صفات الجماعة الصالحة في سورة الشورى (الآية ٣٨). وما يلفت النظر في الترتيب القرآني أنه يجمع ثلاث مراحل متسقة: استشارة صادقة توسّع الرؤية قبل القرار، ثم عزم حاسم ينهي التردد، ثم توكل هادئ يحفظ القلب من هلع المجهول.\n\nوفي التراث الأصولي، رسّخ الشاطبي في «الموافقات» قاعدة «اعتبار المآلات»: أي أن الحكم الرشيد لا يتوقف عند حسن النية أو ظاهر الفعل اليوم، بل يتساءل بمسؤولية عمّا سيترتب عليه غدًا في حياة الإنسان وأسرته ومجتمعه.',
        bodyEn:
          'The Quran honors deliberate consultation in Surah Ali Imran (3:159)—linking honest counsel, decisive resolve, and calm trust in God—and celebrates shared deliberation in Surah al-Shura (42:38). Notice the sequence: gather wider sight, make the choice firmly, and release anxious control over the unknown.\n\nIn classical legal philosophy, al-Shatibi’s attention to downstream consequences adds a sober test: responsible decisions look past today’s good intentions to ask what fruits a choice will actually bear tomorrow.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'justice_against_interest',
        headingAr: 'الاختبار الأخلاقي الأصعب: القرار العادل حين يخالف مصلحتك',
        headingEn: 'The Toughest Test: Choosing Fairly When Self-Interest Pulls Away',
        epistemicTag: 'I',
        bodyAr:
          'أكثر اللحظات كشفًا لمعدن الإنسان هي اللحظة التي يميل فيها المال أو المنصب أو راحة البال نحو كفّة، ويميل الحق والوفاء نحو الكفّة الأخرى. هنا يصبح الزهد التحرري والفروسية الأخلاقية قوة عملية حقيقية لا شعارًا أدبيًا: أن ترفض صفقة تخدع طرفًا أضعف ولو ربحت منها، وأن تحسم قضية بالعدل ولو خالفت رغبة قريب، وأن تعتذر عن قرار تبين ضرره دون مكابرة. قد يبدو هذا المسار مكلفًا في المدى القصير، لكنه الوحيد الذي يترك للإنسان كرامةً وطمأنينةً لا تنهار مع الزمن.',
        bodyEn:
          'Character shows most plainly when comfort, profit, or ego tug one way and plain justice pulls another. That is where inner freedom from greed and quiet chivalry turn practical: walking past a deal that exploits a weaker party, deciding fairly even against a friend’s wish, and pulling back from a harmful plan without pride. Short-term cost may sting; lasting dignity stays intact.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
    ],
    misconceptionsAr: [
      'ظن أن القرار الجيد يجب أن يُرضي الجميع أو يضمن عدم وقوع أي ندم عابر.',
      'توسيع دائرة الاستشارة حتى تصبح هروبًا من تحمّل مسؤولية الاختيار الشخصي.',
    ],
    misconceptionsEn: [
      'Expecting a sound choice to please every bystander or prevent every passing doubt.',
      'Multiplying consultations endlessly as a disguise for avoiding personal responsibility.',
    ],
    faqsAr: [
      {
        q: 'من هو المستشار الأنسب في القرارات المصيرية؟',
        a: 'من جمع ثلاث صفات: خبرة عملية بمجال القرار، وأمانة تجعله يصدُقك لا يجملك، واستقلالًا يعني ألا يكون له مصلحة مباشرة في دفعك إلى خيار دون آخر.',
      },
      {
        q: 'ماذا أفعل إذا ندمت بعد اتخاذ قرار درستُه بصدق؟',
        a: 'فرّق بين جودة القرار لحظة اتخاذه وبين تقلّب النتيجة بعده؛ فلا تحاكم نفسك السابقة بمعرفة لم تكن تملكها حينها. استخلص الدرس العملي، وأصلح ما يمكن إصلاحه، وامضِ بهدوء.',
      },
    ],
    faqsEn: [
      {
        q: 'Who makes the best advisor on a weighty decision?',
        a: 'Someone uniting three traits: relevant practical experience, honesty that tells you hard truths, and enough independence not to gain personally from pushing one option.',
      },
      {
        q: 'What if a carefully reasoned decision still turns out poorly?',
        a: 'Separate decision quality at the time from later surprises. Do not prosecute your earlier self with hindsight you could not have possessed—learn calmly, repair what you can, and move forward.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-004', 'REF-P-006', 'REF-I-001'],
  },

  'M03.B02.C01.S01.A09': {
    articleId: 'M03.B02.C01.S01.A09',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-014', 'WRK-024', 'WRK-030', 'WRK-031'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية عشرة (دراسة تحليلية): يقدم خطوات واقعية لتعديل أنماط التفكير المرهقة وتنمية التفكير السليم مع حفظ حدود التخصص العلاجي.',
    editorialNoteEn:
      'Phase 11 authoring (analytical study): offering calm, realistic steps to reshape unhelpful thought habits while respecting clinical therapy boundaries.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية سريرية بشرية حول حدود المساعدة الذاتية وإعادة البناء المعرفي'],
    openVerificationItemsEn: ['Independent clinical review on boundaries between self-reflection and therapy'],
    sections: [
      {
        key: 'not_forcing_happy',
        headingAr: 'إعادة البناء المعرفي ليست ترديد جمل مريحة، بل تدقيق أمين',
        headingEn: 'Reframing Is Honest Inquiry, Not Repeating Comfort Slogans',
        epistemicTag: 'P',
        bodyAr:
          'يتوهم كثيرون أن تغيير أنماط التفكير يعني حشو الرأس بعبارات متفائلة فارغة فوق فكرة مؤلمة. في الواقع، يكتشف العقل سريعًا زيف الشعارات المصطنعة فيقاومها أكثر. المنهج الفعّال الذي بلوره آرون بيك وتطور في العلاجات القائمة على الدليل يقوم على شيء أصدق وأهدأ: «المعاملة العادلة للفكرة»—أي استبدال القفزات المتطرفة بتفسير واقعي متوازن يثبت أمام الدليل.\n\nالفكرة التلقائية لا تتغيّر بمجرد الزجر؛ بل تُرصد أولًا بهدوء كما نلاحظ عابرًا في الشارع، ثم تُكتَب أو تُناقَش ليرى الإنسان كم تحمل من المبالغة وكم تحمل من الصدق.',
        bodyEn:
          'Reshaping thought patterns never means papering soothing slogans over real ache; the mind catches forced cheerfulness instantly and pushes back harder. Evidence-based cognitive practice pioneered by Aaron Beck works through something steadier: giving the thought a fair hearing and trading extreme leaps for balanced statements grounded in reality.\n\nAutomatic thoughts rarely leave because we yell at them. They loosen when noticed plainly, put on paper, and tested quietly against real evidence.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'four_calm_steps',
        headingAr: 'أربع خطوات لتنمية التفكير السليم في الحياة اليومية',
        headingEn: 'Four Steady Practices for Sound Everyday Thinking',
        epistemicTag: 'I',
        bodyAr:
          'يتحسن أسلوب التفكير بالممارسة المتدرّجة تمامًا كما ترسخ أي مهارة أخرى، وهذه خطوات عملية قابلة للتطبيق دون تكلف:',
        bodyEn:
          'Clear thinking grows gradually like any craft through small repeatable practice:',
        bulletsAr: [
          'افصل الواقعة عن الفكرة التلقائية: اكتب ما حدث فعلًا كما تلتقطه كاميرا، ثم اكتب الجملة التي علّق بها ذهنك.',
          'فتّش عن الدليلين معًا: ما الذي يؤيد هذه الفكرة، وما الذي ينقضها أو يخفف حدتها؟',
          'طبّق قاعدة الصديق المنصف: لو جاءك عزيز يروي لك القصة ذاتها، هل كنت ستحكم عليه بالقسوة نفسها؟',
          'اختم بخطوة صغيرة واقعية أو بتأجيل المراجعة بدل الاجترار الطويل الذي يرهق الذهن ليلًا.',
        ],
        bulletsEn: [
          'Separate the camera-level fact from the mind’s instant commentary.',
          'Collect evidence on both sides: what supports the claim, and what softens or contradicts it?',
          'Apply the fair-friend test: would you judge someone dear as harshly for the exact same moment?',
          'Close with one modest real action—or pause for rest—rather than late-night looping.',
        ],
        citationIds: ['REF-P-003', 'REF-P-011', 'REF-I-001'],
      },
      {
        key: 'when_help_needed',
        headingAr: 'العادات الذهنية والأمراض النفسية: متى لا تكفي المراجعة الفردية؟',
        headingEn: 'When Self-Reflection Needs a Skilled Partner',
        epistemicTag: 'P',
        bodyAr:
          'أفكارنا تتشكل داخل شبكة من النوم والطعام والعلاقات والأحداث الصعبة. لذلك لا يليق أن يتحول تغيير التفكير إلى عبء جديد يشعر فيه المرء بالفشل إن لم تهدأ وساوسه وحده. فإذا كانت الأفكار المتكررة قهرية، أو شديدة القتامة، أو مرتبطة بصدمة مؤلمة أو باكتئاب أو وسواس قهري يعطّل الحياة اليومية، فإن الاستعانة بمعالج أو طبيب نفسي مرخّص خطوة شجاعة وطبيعية تكمل جهدك الشخصي ولا تنقص من قيمتك أو إيمانك.',
        bodyEn:
          'Our thinking lives inside a body shaped by sleep, stress, bonds, and past blows. Self-reflection should never become one more stick to beat ourselves with when distress refuses to budge alone. Whenever intrusive, obsessive, traumatic, or deeply bleak thoughts keep disrupting daily life, partnering with a licensed therapist or physician is a wise, dignified step.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-T-007'],
      },
    ],
    misconceptionsAr: [
      'الظن أن الأفكار التلقائية المزعجة دليل قاطع على فساد العقل أو ضعف الإيمان.',
      'توقع اختفاء أنماط تفكير تشكلت لسنوات بعد محاولة واحدة أو يوم واحد.',
    ],
    misconceptionsEn: [
      'Assuming intrusive or distorted automatic thoughts prove moral failure or broken faith.',
      'Expecting thought habits forged across years to disappear after a single afternoon.',
    ],
    faqsAr: [
      {
        q: 'كيف أتعامل مع فكرة مزعجة تعود كلما فندتُها؟',
        a: 'توقف عن مجادلتها في كل مرة لأن الجدل المتواصل يغذي حضورها أحيانًا. لاحظها بعبارة هادئة مثل «هذه الفكرة المتكررة عادت الآن»، وأكمل نشاطًا نافعًا بسيطًا. ومع التكرار القهري المزعج يُستحسن استشارة مختص.',
      },
    ],
    faqsEn: [
      {
        q: 'What helps when the same distressing thought returns right after I refute it?',
        a: 'Stop debating it endlessly, as constant arguing can feed the loop. Note it calmly ("that recurring thought is back") and return to a grounding task—and consider specialized care if repetition turns compulsive.',
      },
    ],
    refIds: ['REF-T-007', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-P-011', 'REF-I-001'],
  },
};
