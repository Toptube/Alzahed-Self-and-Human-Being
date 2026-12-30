import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M03.B01 (Part A: A01–A04)
 * Flexible quality standard: foundational (900-1200+), major (800-1200), subtopic (600-900).
 * Pure prose bodyNoBullets per language; zero filler, zero raw IDs, zero HTML, full citation sync.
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

export const REAUTHORED_V40_M03_B01_A: Record<string, FullArticleContent> = {
  'M03.B01.C01.S01.A01': {
    articleId: 'M03.B01.C01.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'foundational',
      importanceAr: 'المدخل التأسيسي لكتاب تكوين الشخصية والمفتتح المفاهيمي للمجلد الثالث بأسره.',
      importanceEn: 'Foundational entry opening the Book of Personality Formation and anchoring Volume III.',
      scopeAr: 'تعريف الشخصية ومستوياتها، التمييز بين المزاج والطبع والسيرة الخلقية، نموذج العوامل الخمسة، النضج عبر العمر، وحدود الاختبارات الشعبية.',
      scopeEn: 'Defining personality layers, distinguishing temperament from cultivated character, the five-factor model, lifespan maturation, and limits of popular typologies.',
      targetMinWords: 900,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع محوري يرتكز عليه فهم سائر أبواب الشخصية والتفكير والانفعال في المجلد الثالث.',
      sizeRationaleEn: 'Core foundational concept underpinning subsequent personality, cognition, and emotion entries in Volume III.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'conceptual_framing',
        headingAr: 'تحديد المفهوم: ما الذي تعنيه الشخصية علميًا وإنسانيًا؟',
        headingEn: 'Defining the Concept: Personality in Scientific and Human Terms',
        epistemicTag: 'I',
        bodyAr:
          'تُعد الشخصية من أكثر المفاهيم تداولًا في الخطاب اليومي وأكثرها عرضة للخلط والتبسيط المخل. فكثيرًا ما يُختصر وصف الإنسان في انطباع عابر، أو في صفة حادة ظهرت خلال لحظة ضغط، أو في ملصق شعبي جاهز يُعلَّق على صاحبه وكأنه قدر نهائي لا يتبدل. غير أن التناول الموسوعي المنضبط يعرّف الشخصية بوصفها التنظيم الديناميكي المتكامل نسبيًا للأنماط المعرفية والوجدانية والدافعية والسلوكية التي تمنح الفرد اتساقًا مميزًا عبر الزمن والمواقف، مع احتفاظه بهامش حقيقي للتكيف والتعلم والمراجعة. ولا تعني هذه الوحدة النسبية أن الإنسان يتصرف بالطريقة نفسها في كل سياق؛ إذ تتفاعل الاستعدادات الداخلية باستمرار مع طبيعة الموقف الاجتماعي، ومع القيم التي يعتنقها الفرد، ومع الخبرات المتراكمة التي تعيد تشكيل رؤيته لنفسه وللآخرين.\n\nولتفادي الالتباس المنهجي، يفرّق هذا المدخل بين ثلاثة مستويات متداخلة لا ينبغي دمجها في لفظ واحد: الطبقة المزاجية الفطرية التي تتصل بدرجة الاستثارة والنشاط وسرعة التفاعل الوجداني في بواكير الحياة، وطبقة السمات المكتسبة نسبيًا التي تستقر عبر التنشئة والبيئة والتكرار، وطبقة السيرة الأخلاقية والإرادية التي تعكس اختيارات الفرد المسؤولة أمام ضميره وقيمه ومجتمعه. وهذا التمييز يحمي القارئ من خطأين متقابلين: خطأ الحتمية البيولوجية التي تنكر قابلية التهذيب والترقي، وخطأ الوعظ التجريدي الذي يتجاهل التفاوت الفطري والنفسي في الطبائع والقدرات.',
        bodyEn:
          'Personality ranks among the most frequently used terms in everyday conversation and also among the most commonly oversimplified. People often reduce an entire human being to a passing impression, a sharp reaction during stress, or a catchy popular label treated as permanent destiny. A disciplined encyclopedic approach instead defines personality as the relatively coherent, dynamic organization of cognitive, emotional, motivational, and behavioral patterns that lend a person recognizable continuity across time and contexts while preserving genuine room for adaptation, learning, and deliberate growth. Continuity does not mean rigid sameness in every room; internal dispositions continually interact with social settings, held values, and accumulated life experiences that reshape how a person interprets self and others.\n\nTo guard against conceptual confusion, this entry separates three intersecting layers rather than collapsing them under one umbrella: early temperament reflecting baseline reactivity, energy, and emotional pace; relatively stable traits consolidated through upbringing, environment, and repetition; and cultivated moral character expressing responsible choices aligned with conscience and values. Holding these layers apart protects readers from two mirrored errors: biological fatalism that denies moral cultivation, and abstract moralizing that ignores genuine innate and psychological differences in human temperament.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'heritage_grounding',
        headingAr: 'الشخصية في التصور القرآني والتراث الأخلاقي الإسلامي',
        headingEn: 'Character and Selfhood in Quranic Guidance and Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'لا يستخدم القرآن الكريم المصطلح النفسي الحديث للشخصية، لكنه يرسم بنية الإنسان المركّبة بلغة عميقة تجمع بين الاستعداد الكامن والمسؤولية الأخلاقية. فقد ورد التعبير عن الثبات النسبي في الميول في قوله تعالى إن كلًا يعمل على شاكلته، وهو تعبير فسّره المفسرون بالطبع والطريقة والمذهب العملي الذي يتآلف مع حال الإنسان وتوجهه، دون أن يفسّر ذلك بإسقاط التكليف أو سلب حرية التوبة والتغيير. وفي الوقت ذاته يؤكد الخطاب القرآني قدرة النفس على التزكية والارتقاء من حال الاندفاع إلى حال الطمأنينة والمحاسبة الواعية، مما يقرّر أن السمات التي يجدها الإنسان في نفسه مادة قابلة للإصلاح والتربية وليست حكمًا مؤبدًا.\n\nوفي التراث الفكري والأخلاقي الإسلامي قدّم العلماء تحليلات متدرجة لبنية الخُلُق والطبع. فقد عرّف الإمام الغزالي الخُلُق بأنه هيئة راسخة في النفس تصدر عنها الأفعال بيسر وسهولة من غير حاجة إلى فكر ورويّة، مبرزًا الفارق الدقيق بين الفعل المتكلّف العارض والملكة المستقرة التي تصبح جزءًا من هوية المرء العملية. كما اهتم مسكويه في تهذيب الأخلاق بمسألة قابلية الطبائع للتهذيب عبر الرياضة النفسية المتدرجة والصحبة الصالحة ومعرفة رذائل النفس ومقابلها من الفضائل المتوسطة. وأما ابن خلدون فقد أضاف بعدًا اجتماعيًا وتاريخيًا حين أوضح أثر العمران والعادات والمناخ وأحوال المعيشة في طباع الجماعات والأفراد، مؤكدًا أن الفرد لا يتكوّن في فراغ معزول عن مجتمعه وزمانه.',
        bodyEn:
          'Although the Quran does not employ modern psychometric vocabulary for personality, it portrays human makeup through a nuanced balance of inclination and moral accountability. The verse stating that each person acts according to their manner or disposition points toward recognizable patterns of orientation, yet classical commentators consistently rejected reading that phrasing as absolute determinism negating repentance or reform. Alongside disposition, Quranic discourse emphasizes purification of the self, disciplined reflection, and growth from impulsive reaction toward steady conscience, affirming that personal tendencies represent trainable ground rather than an irreversible verdict.\n\nClassical Islamic scholarship articulated layered accounts of character formation. Al-Ghazali defined enduring character as a settled inner disposition from which actions flow easily without forced calculation, distinguishing genuine internalized habits from temporary performance. Miskawayh argued in his ethical treatise that dispositions remain open to refinement through patient training, wise companionship, and balanced virtue between excess and deficiency. Ibn Khaldun expanded the lens socially and historically, documenting how social environments, customs, economic pressures, and collective living conditions shape both individual habits and communal temperament across generations.',
        citationIds: ['REF-Q-001', 'REF-T-003', 'REF-T-005', 'REF-T-014'],
      },
      {
        key: 'empirical_personality',
        headingAr: 'نماذج السمات الحديثة وقابلية التغير عبر مسار الحياة',
        headingEn: 'Modern Trait Models and Lifespan Personality Maturation',
        epistemicTag: 'P',
        bodyAr:
          'شهد علم النفس الحديث تحولًا مهمًا من النظريات التأملية العامة إلى النماذج القياسية القابلة للاختبار عبر الثقافات، وكان من أبرزها نموذج العوامل الخمسة الكبرى الذي عمل ماكراي وكوستا على التحقق من اتساقه عبر أدوات قياس مختلفة وعينات متنوعة. ويصف هذا النموذج التباين البشري ضمن خمسة أبعاد متصلة لا أنماط مغلقة: العصابية أو الحساسية الانفعالية، والانبساط، والانفتاح على الخبرة، والمقبولية أو الوفاق الاجتماعي، واليقظة أو الضمير العملي. وتكمن القيمة العلمية لهذا الإطار في أنه لا يختزل الناس في خانات حادة، بل يوضّح أين يقع الفرد نسبيًا على كل بُعد متصل، ويساعد في فهم المزايا والمخاطر المرتبطة بكل ميل.\n\nأما السؤال الجوهري حول ثبات الشخصية وتغيرها فقد حسمت الدراسات الطولية الكبرى كثيرًا من مبالغاته القديمة. ففي التحليل التلوي الشامل الذي أجراه روبرتس والتون وفيختباور لاثنتين وتسعين عينة طولية، تبيّن أن الشخصية لا تتصلب تمامًا عند بلوغ سن معينة كما كان يُشاع قديمًا؛ بل تُظهر ميلًا منتظمًا نحو النضج النفسي والاجتماعي عبر مراحل الرشد، ولا سيما في ارتفاع الضمير العملي والاستقرار الانفعالي والسيادة الاجتماعية المتزنة في العقود الممتدة من العشرينيات إلى الأربعينيات وما بعدها. كما يذكّرنا توركهايمر في عرضه لقوانين علم الوراثة السلوكي بأن السمات المعقدة تتأثر بالاستعداد الوراثي والبيئة المشتركة والخبرات الفردية غير المشتركة معًا، دون أن ينفرد عامل واحد بتفسير التباين الكامل.',
        bodyEn:
          'Modern empirical psychology moved beyond speculative character sketches toward testable dimensional frameworks, most prominently the five-factor model validated across multiple instruments and samples by McCrae and Costa. Rather than locking individuals into rigid boxes, the model maps continuous variation across neuroticism or emotional sensitivity, extraversion, openness to experience, agreeableness, and conscientiousness. Its real scientific utility lies in locating relative tendencies along spectra—clarifying both the strengths and the potential friction points associated with each profile.\n\nLongitudinal evidence has also overturned the old slogan that personality sets like plaster in early adulthood. Synthesizing ninety-two longitudinal studies, Roberts, Walton, and Viechtbauer demonstrated systematic mean-level maturation across the life course, including notable increases in conscientiousness, emotional stability, and balanced social confidence extending well into midlife and beyond. Meanwhile, Turkheimer’s synthesis of behavior genetics cautions against single-cause narratives: complex behavioral traits reflect intertwined contributions from genetic predispositions, shared family contexts, and substantial nonshared individual experiences, leaving no room for pure genetic or pure environmental reductionism.',
        citationIds: ['REF-P-086', 'REF-P-090', 'REF-P-091'],
      },
      {
        key: 'limits_and_misuses',
        headingAr: 'حدود القياس النفسي ومخاطر القوالب الشعبية الشائعة',
        headingEn: 'Limits of Assessment and Risks of Popular Labeling',
        epistemicTag: 'P',
        bodyAr:
          'رغم أهمية مقاييس السمات العلمية، فإن لها حدودًا واضحة يجب احترامها؛ فهي تقيس متوسط الميول الذاتية المبلَّغ عنها في لحظة زمنية معينة، وتتأثر بصدق الإجابة وبالسياق الثقافي واللغوي وبالحالة المزاجية العارضة. ولا تستطيع هذه الاختبارات أن تقيس الضمير الأخلاقي أو الإخلاص أو القيمة الروحية للإنسان، ولا أن تتنبأ بدقة حتمية بقرار فرد واحد في موقف مصيري. والخلل الأشد شيوعًا في الفضاء الرقمي المعاصر هو تسويق اختبارات الأنماط الرباعية أو الشعبية بوصفها تشخيصًا قاطعًا يبرر الأخطاء السلوكية أو يُستخدم لإقصاء الأشخاص في الزواج والتوظيف والصداقة.\n\nوالإضافة الناضجة للوعي بالشخصية هي أن يصبح هذا الفهم أداة رحمة وتبصر وتكامل، لا ذريعة للاستعلاء أو التبرير. فالمعرفة بأن إنسانًا يميل فطريًا إلى الهدوء أو التحفظ أو الحساسية العالية تساعده على اختيار بيئات عمل متناسبة، وتدريب مهارات التوازن التي يحتاجها، كما تعين شريكه وأسرته على تفهم اختلاف إيقاع الاستجابة دون وصمه بالبرود أو الضعف. وهكذا يتكامل العلم الرصين مع الحكمة الأخلاقية ليجعل الشخصية مشروع بناء متجدد يوازن بين قبول الاستعداد الفطري والسعي المستمر نحو الأجمل والأصلح.',
        bodyEn:
          'Even rigorous trait inventories carry definite boundaries: they capture averaged self-reported tendencies at a specific moment, remain sensitive to mood, cultural phrasing, and response bias, and cannot measure moral sincerity, conscience, or spiritual worth. Nor can any psychometric score predict a single life decision with certainty. A widespread distortion in popular media involves marketing viral four-letter or typology quizzes as definitive diagnoses used to excuse unkind habits or hastily disqualify people in marriage, friendship, or hiring.\n\nHealthy personality literacy turns insight into compassion, stewardship, and realistic growth rather than arrogance or excuse-making. Recognizing a natural pull toward quiet reflection, high sensitivity, or lively sociability helps individuals design workable routines, strengthen underrepresented skills, and build mutual patience inside families without labeling difference as defect. Scientific humility and ethical wisdom converge on viewing personality as an ongoing lifelong craft uniting self-acceptance with purposeful refinement.',
        citationIds: ['REF-P-006', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن الشخصية تتجمد نهائيًا بعد سن الثلاثين ولا تقبل النمو أو النضج.',
      'الخلط بين اختلاف الطباع الفطرية مثل الانطواء والحساسية وبين الخلل الأخلاقي أو المرض النفسي.',
      'الاعتماد على اختبارات الأنماط الشعبية غير المحكّمة للحكم القاطع على صلاحية الناس للزواج أو العمل.',
    ],
    misconceptionsEn: [
      'Assuming personality freezes permanently after thirty with no capacity for maturation.',
      'Confusing normal temperamental differences such as introversion or sensitivity with moral flaw or disorder.',
      'Using unvalidated viral typology quizzes as decisive verdicts on marriage or hiring suitability.',
    ],
    faqsAr: [
      {
        q: 'هل تتغير الشخصية فعلًا أم يظل الإنسان كما وُلد؟',
        a: 'تشير الدراسات الطولية إلى استقرار نسبي مترافق مع قابلية حقيقية للنضج والتغير التدريجي في الضمير العملي والاتزان الانفعالي عبر العمر، خاصة مع الخبرة والتدريب الواعي والبيئة الداعمة.',
      },
      {
        q: 'ما الفرق بين الشخصية والخُلُق؟',
        a: 'الشخصية مفهوم وصفي واسع يشمل المزاج والسمات وطرق التفكير والانفعال، بينما يشير الخُلُق إلى الجانب القيمي والإرادي المسؤول الذي يختار فيه الإنسان الفضيلة ويضبط نفسه وفق معايير أخلاقية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does personality actually change or stay fixed from birth?',
        a: 'Longitudinal research shows both meaningful continuity and genuine gradual maturation—especially in conscientiousness and emotional stability—supported by life experience, practice, and healthy environments.',
      },
      {
        q: 'How does personality differ from moral character?',
        a: 'Personality broadly describes traits, temperament, thought, and emotion, whereas moral character emphasizes intentional ethical choices, accountability, and cultivated virtue.',
      },
    ],
    refIds: ['REF-I-001', 'REF-Q-001', 'REF-T-003', 'REF-T-005', 'REF-T-014', 'REF-P-006', 'REF-P-086', 'REF-P-090', 'REF-P-091'],
  },

  'M03.B01.C01.S01.A02': {
    articleId: 'M03.B01.C01.S01.A02',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يحسم الجدل الثنائي المخل بين الطبع الوراثي والتنشئة البيئية في بناء الإنسان.',
      importanceEn: 'Resolves the reductive nature-versus-nurture dichotomy in personality formation.',
      scopeAr: 'مفهوم التفاعل بين الوراثة والبيئة، قوانين علم الوراثة السلوكي، البيئة المشتركة وغير المشتركة، والتوازن الشرعي بين الفطرة والاكتساب.',
      scopeEn: 'Gene-environment interaction, laws of behavior genetics, shared vs. nonshared environments, and Islamic balance between innate disposition and cultivation.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع رئيسي يعالج سوء فهم شائعًا حول الحتمية الجينية أو اللوم المطلق للأسرة.',
      sizeRationaleEn: 'Major topic addressing widespread misconceptions of genetic fatalism or total parental blame.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'تجاوز الثنائية الزائفة: من «أيهما؟» إلى «كيف يتفاعلان؟»',
        headingEn: 'Beyond the False Binary: From Which One to How They Interact',
        epistemicTag: 'I',
        bodyAr:
          'ظل الجدل حول الوراثة والبيئة يُطرح في الثقافة العامة لعقود طويلة على هيئة معركة صفرية: إما أن يُفسَّر سلوك الإنسان بأنه نسخة حتمية من جيناته وأسلافه، وإما أن يُصوَّر العقل البشري صفحة بيضاء خالصة تخط عليها الأسرة والمجتمع ما تشاء بلا أي قيود فطرية. وكلا الطرفين يسيء فهم الإنسان ويوقع المجتمع في أخطاء عملية جسيمة؛ فالحتمية الجينية تثبّط الأمل في التربية والإصلاح وتغذّي التمييز بين الناس، بينما التطرف البيئي يحمّل الآباء والمربين ذنبًا ساحقًا عن كل تعثر يمر به الأبناء ولو بذلوا وسعهم في الرعاية والرحمة.\n\nويقدم البحث النفسي الرصين صياغة أكثر تواضعًا ودقة تقوم على مفهوم التفاعل الحي المستمر. فالاستعداد الوراثي لا يعمل في عزلة كبرنامج مغلق يطلق السلوك تلقائيًا، بل يحدد قابلية ونطاقًا للاستجابة تتشكل صورته النهائية عبر التغذية والأمان العاطفي واللغة والتعليم والصحبة والتحديات اليومية. كما أن البيئة نفسها لا تنزل على متلقٍ سلبي متطابق، بل يلتقطها كل طفل ويستدعيها ويتفاعل معها وفق مزاجه الفطري ومهاراته المتنامية. وهكذا يتحول السؤال العلمي الصحيح من البحث عن نسبة جامدة ثابتة لكل فرد إلى فهم الشروط التي توقظ الاستعدادات النافعة أو تخفف من حدة القابليات الهشة.',
        bodyEn:
          'For decades, public debate framed heredity and environment as a zero-sum contest: either human behavior is locked in by genes and lineage, or the newborn mind is a completely blank slate written exclusively by parents and society. Both extremes distort reality and cause real harm. Genetic fatalism discourages education, recovery, and moral hope while feeding prejudice, whereas extreme environmentalism crushes conscientious parents under absolute blame for every struggle their children face.\n\nRigorous psychological science replaces that binary with continuous dynamic interaction. Genetic predispositions do not operate like closed computer scripts dictating destiny; they shape tendencies, sensitivities, and response ranges whose real-world expression depends on nutrition, emotional safety, language, schooling, peers, and daily habits. At the same time, environments never act upon identical passive recipients—each child notices, interprets, and evokes responses differently based on temperament. The meaningful scientific question therefore moves away from assigning rigid percentages to one individual and toward identifying conditions that cultivate strengths and buffer vulnerabilities.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
      {
        key: 'behavior_genetics',
        headingAr: 'ما الذي تقوله أدلة علم الوراثة السلوكي بدقة وحدود؟',
        headingEn: 'What Behavior Genetics Evidence Actually Shows—and Its Limits',
        epistemicTag: 'P',
        bodyAr:
          'لخّص إريك توركهايمر في ورقته المرجعية الشهيرة ثلاثة قوانين وصفية لعلم الوراثة السلوكي تكفي وحدها لتفكيك المبالغات الإعلامية: القانون الأول أن جميع السمات السلوكية الإنسانية المركبة تظهر قدرًا من القابلية للتوريث في مستوى التباين الإحصائي بين الأفراد؛ والقانون الثاني أن أثر التربية في الأسرة الواحدة المشتركة يكون في المتوسط أصغر من أثر الفروق الجينية؛ والقانون الثالث أن جزءًا كبيرًا جدًا من التباين البشري لا تفسّره الجينات ولا البيئة الأسرية المشتركة، بل يرتبط بالعوامل البيئية الفردية غير المشتركة وبالأحداث والتجارب الخاصة التي يعيشها كل شخص بصورة منفردة.\n\nومن الضروري شرح سوء الفهم الشهير لمعنى معامل التوريث؛ فهو مقياس إحصائي يصف تباينًا داخل مجتمع محدد في ظروف بيئية معينة، ولا يعني أبدًا أن نسبة ثابتة من ذكاء الفرد أو طبعه قادمة من والديه وباقيها من مدرسته. فإذا تحسنت التغذية والرعاية الصحية والتعليم في مجتمع ما، فقد ترتفع مستويات الأداء العامة ارتفاعًا ملموسًا مع بقاء الفروق النسبية بين الأفراد موجودة. كما تؤكد مراجعات غازانيجا وإيفري في علم الأعصاب المعرفي مرونة الدماغ البشري واستجابته المستمرة للتعلم والخبرة والضغط المزمن، وهو ما يثبت أن القابلية البيولوجية ليست جدارًا مصمتًا بل نسيج حي يتأثر برحابة السياق أو ضيقه.',
        bodyEn:
          'Eric Turkheimer famously distilled behavior genetics into three empirical generalizations that dismantle popular hype: first, all complex human behavioral traits show measurable heritability in population variation; second, the effect of being raised in the same family is typically smaller than the effect of genes; and third, a substantial share of variation remains unexplained by either genes or shared family environment, pointing toward nonshared individual experiences, peer networks, health events, and unique personal trajectories.\n\nCrucially, heritability is frequently misunderstood: it describes variance across a specific population under particular environmental conditions—never a fixed percentage inside one individual’s brain or character. When nutrition, healthcare, and schooling improve across a society, average capabilities can rise dramatically even while relative ranking differences persist. Cognitive neuroscience reviews by Gazzaniga and colleagues further underscore ongoing neural plasticity across learning, supportive care, and chronic stress, confirming that biological predisposition shapes probability and sensitivity rather than sealing an irreversible wall.',
        citationIds: ['REF-P-091', 'REF-P-005'],
      },
      {
        key: 'scripture_heritage',
        headingAr: 'الفطرة والاكتساب في المنظور الإسلامي المتوازن',
        headingEn: 'Innate Disposition and Acquired Habit in Islamic Thought',
        epistemicTag: 'T',
        bodyAr:
          'يقدّم التصور الإسلامي معادلة بالغة الاتزان تجمع بين الاعتراف بالبذرة الفطرية وبين مركزية التنشئة والإرادة. ففي الحديث النبوي الصحيح يقرّر النبي أن كل مولود يولد على الفطرة، ثم يبيّن دور البيئة الأسرية والثقافية في التوجيه والتشكيل التربوي. وليس المراد بهذه النصوص إلغاء أثر التفاوت الطباعي أو الجيني بين البشر؛ فقد أشارت السنة كذلك إلى تفاوت معادن الناس وتباين طبائعهم بين اللين والشدة والهدوء والعجلة، بل وإلى أثر التنشئة في تهذيب هذه المعادن وتوجيه طاقتها نحو النفع والصلاح.\n\nوقد نبّه ابن خلدون في المقدمة إلى قوة العوائد والبيئة الاجتماعية في صياغة أنماط التفكير والقيم، محذرًا من نسبة تفوق الشعوب أو تعثرها إلى محض الأنساب والأعراق دون النظر إلى العمران والتعليم والعدل. ومن زاوية تربوية ونفسية، يجمع التراث بين عدم الاستسلام للطباع الموروثة وبين الرفق في معالجتها؛ فليس المطلوب من الوالد أو المربي أن يحوّل جميع الأطفال إلى نسخة سلوكية واحدة متطابقة، بل أن يفهم مزاج كل طفل ليمدّه بالحدود الواضحة والمحفزات المناسبة التي تحوّل حساسيته إلى بصيرة أو طاقته الحركية إلى شجاعة منضبطة.',
        bodyEn:
          'Islamic thought offers a remarkably balanced framework uniting innate disposition with nurture and responsible choice. Authentic Prophetic teaching affirms that every child is born upon natural disposition, while highlighting the shaping influence of family environment and cultural upbringing. Yet classical sources never deny innate differences in human temperaments or capacities—speaking vividly of diverse human "metals" varying in pace, warmth, and vigor, and focusing moral education on refining each raw capacity toward beneficial service.\n\nIn the Muqaddimah, Ibn Khaldun strongly cautioned against explaining communal strengths or struggles purely through lineage or bloodline while ignoring education, customs, governance, and social conditions. Pedagogically, this heritage encourages neither fatalism nor rigid uniformity: wise parents and educators do not attempt to mold every child into an identical behavioral template, but adapt warmth, structure, and guidance to turn heightened sensitivity into empathy or restless energy into disciplined initiative.',
        citationIds: ['REF-S-001', 'REF-T-014'],
      },
      {
        key: 'practice',
        headingAr: 'تطبيقات عملية في التربية والتقدير العادل للذات والآخرين',
        headingEn: 'Practical Wisdom for Parenting, Self-Understanding, and Fairness',
        epistemicTag: 'I',
        bodyAr:
          'يُثمر استيعاب التفاعل بين الوراثة والبيئة ثلاثة تحولات عملية مباشرة. أولًا، في تربية الأبناء: يفسر هذا الفهم لماذا يخرج شقيقان من البيت ذاته بشخصيتين مختلفتين تمامًا رغم تشابه القواعد الظاهرة؛ إذ يتقاطع المزاج الفطري لكل منهما مع ترتيب الولادة وتوقعات الأهل والأصدقاء والظروف الصحية الفردية. ثانيًا، في مراجعة الذات: يساعد الإنسان على ترك جلد الذات بسبب صفات فطرية مثل بطء التأقلم مع الضجيج أو الحاجة إلى وقت إضافي للتفكير، وتوجيه جهده نحو المهارات القابلة للتعلم والنمو. ثالثًا، في العلاقات الاجتماعية والعدالة: يضع حاجزًا صلبًا أمام التعميم العرقي أو الطبقي أو الأسري الذي يختزل الفرد في أصله ويهمل سعيه الشخصي وإرادته وأمانته.',
        bodyEn:
          'Grasping gene-environment interaction yields three immediate practical shifts. First, in parenting, it clarifies why two siblings raised under the same roof can diverge sharply: each child brings a distinct temperament into a unique web of birth order, peer groups, teachers, and health experiences. Second, in self-reflection, it releases needless shame over innate traits such as preferring quiet recovery or taking extra time to decide, redirecting energy toward learnable habits and values. Third, in social justice and daily relationships, it counters lineage-based or ethnic stereotyping by insisting every person be met through their own choices, honesty, and effort rather than reduced to ancestry.',
        citationIds: ['REF-I-001', 'REF-P-091'],
      },
    ],
    misconceptionsAr: [
      'فهم معامل التوريث باعتباره نسبة ثابتة داخل الفرد الواحد لا تتأثر بالبيئة أو التعليم.',
      'تحميل الوالدين المسؤولية المطلقة والكاملة عن جميع سمات الأبناء وخياراتهم المستقبلية.',
      'استعمال الحجج الوراثية لتبرير الكسل الأخلاقي أو التمييز بين الأعراق والأسر.',
    ],
    misconceptionsEn: [
      'Reading heritability statistics as a fixed personal percentage immune to education or environment.',
      'Assigning parents total absolute blame for every trait and life outcome of their children.',
      'Using genetic narratives to excuse harmful conduct or justify discrimination by lineage.',
    ],
    faqsAr: [
      {
        q: 'لماذا يختلف الأخوة في الطباع رغم التربية في البيت نفسه؟',
        a: 'لأن كل أخ يرث توليفة جينية مختلفة ويمر بما يسميه العلماء البيئة غير المشتركة: علاقات خاصة مع الأهل، وأصدقاء مختلفون، وتجارب مدرسية وصحية فريدة، ومزاج يتفاعل بطريقة مميزة مع الحدث الواحد.',
      },
      {
        q: 'هل تنفي الوراثة السلوكية حرية الإنسان وقدرته على التغيير؟',
        a: 'لا تنفيها؛ بل تشير الأدلة إلى أن الجينات ترسم ميولًا وقابليات احتمالية، في حين تظل الإرادة والتدريب والبيئة الداعمة والوعي الأخلاقي عوامل فاعلة في توجيه السلوك وبناء العادات.',
      },
    ],
    faqsEn: [
      {
        q: 'Why do siblings differ so widely despite sharing the same home?',
        a: 'Each sibling inherits a distinct genetic mix and encounters a unique nonshared environment—different peer networks, teacher relationships, timing of family events, and subjective interpretations.',
      },
      {
        q: 'Does behavior genetics negate human choice or personal change?',
        a: 'No. Evidence points to probabilistic tendencies and sensitivities rather than locked scripts; deliberate practice, supportive contexts, and moral agency remain decisive in shaping conduct.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-005', 'REF-P-006', 'REF-P-091', 'REF-S-001', 'REF-T-014'],
  },

  'M03.B01.C01.S01.A03': {
    articleId: 'M03.B01.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يوضح الأثر العميق للطفولة في بناء الأمان والتوقعات دون السقوط في حتمية تدمّر الأمل.',
      importanceEn: 'Clarifies how early childhood builds working models of safety while avoiding fatalism.',
      scopeAr: 'التعلق المبكر، الدراسة الوبائية للخبرات الصعبة، عوامل الحماية والمرونة، والرؤية الإسلامية لحماية الصغار وإمكانية الجبر والتعافي.',
      scopeEn: 'Early attachment, ACE epidemiological evidence, protective resilience factors, and Islamic protection of children alongside hope for healing.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يربط بين المجلد الثالث والمجلد الرابع مع ضبط دقيق لحدود الاستدلال السببي.',
      sizeRationaleEn: 'Major bridge entry connecting Volumes III and IV with careful framing of probabilistic vs. deterministic impact.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الطفولة كمرحلة تأسيس لا كسجن أبدي',
        headingEn: 'Childhood as Foundation Rather Than Permanent Prison',
        epistemicTag: 'I',
        bodyAr:
          'تحمل سنوات الطفولة وزنًا بالغًا في حياة الإنسان لأنها الفترة التي يتعرف فيها الصغير لأول مرة على معنى الأمان، وموثوقية الكبار، وقيمة صوته حين يبكي أو يسأل أو يخطئ. فقبل أن يمتلك الطفل أدوات اللغة المنطقية والتحليل النقدي، تكتب له استجابات الأسرة اليومية مسودة أولية عن العالم: هل هو مكان يمكن الاطمئنان إليه وطلب العون فيه، أم مساحة متوترة يلزم فيها الحذر الدائم وإخفاء الاحتياج؟ ومن هذا الباب تبرز أهمية الرحمة والاتساق والاستقرار العاطفي في بواكير العمر.\n\nغير أن الثقافة النفسية الشعبية تقع أحيانًا في خطأ معاكس لا يقل ضررًا عن الإهمال، وهو خطاب «الحتمية الطفولية» الذي يقنع الراشد بأن كل تعثر في حاضره محكوم نهائيًا بجرح قديم لا شفاء منه. والصواب العلمي والإنساني والأخلاقي هو الجمع بين الاعتراف الجاد بأثر الجراح المبكرة وبين اليقين العملي بقدرة الإنسان على التعافي وإعادة التعلم وبناء روابط آمنة في مراحل لاحقة من العمر. فالطفولة ترسم البداية وتميل ببعض الاتجاهات، لكنها لا تملك الكلمة الأخيرة في قصة الإنسان.',
        bodyEn:
          'Early childhood carries extraordinary weight because it is the season in which a young human first discovers what safety feels like, whether adults are reliable, and whether personal needs deserve a gentle response. Long before logical debate matures, daily family rhythms sketch an early working map of the world: is this a trustworthy place where help can be sought, or an unpredictable arena demanding constant vigilance and silence? That reality underscores why warmth, predictability, and dignity matter profoundly in the earliest years.\n\nYet popular psychology sometimes swings into an equally damaging distortion: childhood fatalism that convinces adults their present struggles are permanently sealed by past wounds. Sound science and sound ethics hold two truths together—taking early adversity seriously while affirming the human capacity to relearn safety, build corrective relationships, and heal across adulthood. Childhood writes an influential opening chapter, not an unchangeable final verdict.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'attachment_and_ace',
        headingAr: 'أدلة التعلق المبكر والخبرات الطفولية الصعبة وحدودها',
        headingEn: 'Attachment Patterns, Adverse Childhood Experiences, and Evidence Limits',
        epistemicTag: 'P',
        bodyAr:
          'أرست ماري أينسورث عبر ملاحظاتها المنهجية لتفاعل الرضيع مع أمه أساس التصنيف العلمي لأنماط التعلق المبكر، مبيّنة كيف تعين الاستجابة الحساسة المتسقة الطفل على بناء قاعدة آمنة يستكشف انطلاقًا منها العالم ويعود إليها عند الخوف أو التعب. وعندما تكون الاستجابة قاسية أو غائبة أو شديدة التقلب، يطوّر الصغير استراتيجيات دفاعية مثل القلق المفرط من الهجر أو التجنب الانفعالي لحماية نفسه من خيبة التوقعات. بيد أن الأبحاث الحديثة تؤكد أن هذه النماذج الداخلية الأولية تظل قابلة للتعديل عبر الزمن حين يلتقي الفرد برعاية مستقرة أو علاقات راشدة أمينة أو دعم نفسي متخصص.\n\nوعلى صعيد الصحة العامة، كشفت دراسة الخبرات الطفولية السلبية التي قادها فيليتي وزملاؤه عن ارتباط وبائي لافت بين تراكم صور الإيذاء والإهمال والخلل الأسري في الصغر وبين ارتفاع مخاطر مشكلات جسدية ونفسية متعددة في الكبر. غير أن القراءة العلمية الدقيقة لهذه النتائج تشدد على أنها معدلات خطر على مستوى الجماعات وليست حكمًا قدريًا على فرد بعينه. فقد أوضح جورج بونانو في بحوثه عن المرونة النفسية بعد الخسارة والشدائد أن مسارات التكيف البشري متنوعة للغاية، وأن وجود شخص راشد واحد داعم وموثوق، أو بيئة مدرسية عادلة، أو معنى قيمي متماسك قد يصنع فارقًا وقائيًا هائلًا في مسار النمو.',
        bodyEn:
          'Mary Ainsworth’s landmark observational work established the core framework of infant attachment patterns, showing how sensitive, consistent responsiveness fosters a secure base from which a child explores the world and returns for comfort during distress. When caregiving is harsh, absent, or erratic, children understandably develop defensive strategies—heightened anxiety over abandonment or protective emotional withdrawal. Importantly, later developmental evidence shows these early internal working models remain open to revision through stable later care, trustworthy adult relationships, or skilled clinical support.\n\nAt the population level, the Adverse Childhood Experiences study led by Felitti and colleagues revealed strong epidemiological links between accumulated abuse, neglect, or household dysfunction and elevated risks for chronic physical and mental health challenges in adulthood. Careful scientific reading insists these are group-level probability gradients, never personal prophecies. As George Bonanno’s resilience research demonstrates, human trajectories following adversity vary widely, and protective anchors—such as even one dependable caring adult, a fair school, or coherent meaning—can substantially buffer early risk.',
        citationIds: ['REF-P-094', 'REF-P-095', 'REF-P-082'],
      },
      {
        key: 'islamic_lens',
        headingAr: 'رعاية الطفولة وحق الأمان والكرامة في الهدي الإسلامي',
        headingEn: 'Safeguarding Childhood Dignity in Islamic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'حاط الشرع الإسلامي سنوات الطفولة بعناية فائقة تتجلى في وجوب النفقة والرعاية وحماية العرض والنفس وصون كرامة الصغير عن الإهانة والقهر. وتزخر السيرة النبوية بمشاهد الرحمة المباشرة بالصغار، من تقبيلهم ومداعبتهم ومراعاة ضعفهم وتخفيف الصلاة لبكاء طفل صغير، إلى تأصيل قاعدة أن من لا يرحم لا يُرحم. وهو منهج يدرك بالفطرة السوية حاجة الصغير إلى الأمان الوجداني قبل مطالبته بالانضباط المعقد، ويفرّق بين التأديب الرحيم الحكيم وبين التنفيس الغاضب الذي يترك أثرًا خوفياً طويلًا.\n\nوفي المقابل لا يُحاصر المخطئ أو المتعثر في الكبر بماضيه؛ فباب التوبة والإصلاح وجبر الخواطر والتعافي مفتوح، ويشجع المنظور الإيماني على تحويل الألم إلى رحمة بالآخرين بدل توريثه للأجيال اللاحقة. كما نبّه ابن خلدون إلى أثر القهر والشدة المفرطة في التعليم والتربية على إفساد همة الناشئ ودفعه إلى الكذب والتحايل خوفًا من العقاب، وهو تشخيص اجتماعي وتربوي لافت في دقته التاريخية.',
        bodyEn:
          'Islamic guidance surrounds childhood with solemn protections covering nourishment, physical safety, emotional warmth, and freedom from humiliation. Authentic Prophetic scenes abound with attentive tenderness—embracing children, joking with them, respecting their pacing, and shortening congregational prayer upon hearing a child cry—embodying the principle that mercy must precede complex expectation. Such guidance intuitively separates wise, dignified correction from angry venting that implants lasting fear.\n\nEqually vital, Islamic ethics refuses to trap an adult forever inside early misfortune. Doors of repair, compassion, learning, and spiritual renewal remain open, inviting survivors to transform endured pain into gentleness toward others rather than repeating harsh cycles. Historically, Ibn Khaldun also warned in the Muqaddimah that excessive severity and humiliation in upbringing erode a child’s spirit and teach concealment and deceit out of fear—a remarkably incisive pedagogical observation.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-014'],
      },
      {
        key: 'practice',
        headingAr: 'كيف نحمي أبناءنا اليوم ونعالج جراح الأمس بواقعية؟',
        headingEn: 'Protecting Children Today and Addressing Yesterday’s Wounds Realistically',
        epistemicTag: 'I',
        bodyAr:
          'تتجه الحكمة العملية في هذا الباب إلى مسارين متوازيين. المسار الأول وقائي موجَّه إلى المربين والآباء: الاستثمار في الأمان اليومي البسيط عبر الوفاء بالوعود، والإصغاء الهادئ لمخاوف الطفل دون سخرية، والاعتذار عند صدور خطأ أو عصبية من الكبير ليتعلم الصغير أن العلاقة قابلة للإصلاح، وإبعاده عن الصراعات الزوجية الحادة أو الإذلال أمام الآخرين. أما المسار الثاني فإصلاحي موجَّه إلى الراشد الذي يحمل آثار طفولة قاسية: فهم جذور ردود فعله التلقائية برحمة لا بلوم، والتوقف عن استخدام الماضي شماعة لتعطيل الحاضر، وطلب العون المهني المتخصص عند وجود صدمات مزمنة أو صعوبات متكررة في العلاقات والتنظيم الانفعالي، مع تجنب الضغط الذاتي لاسترجاع كل تفاصيل الألم بلا إشراف آمن.',
        bodyEn:
          'Practical wisdom moves along two complementary tracks. The preventive track guides parents and educators toward dependable everyday safety: keeping promises, listening calmly to childhood fears without mockery, apologizing when an adult loses patience so repair becomes visible, and shielding children from fierce marital conflict or public shaming. The restorative track supports adults carrying harsh early memories: recognizing automatic protective reflexes with curiosity rather than shame, refusing to treat the past as an excuse canceling present agency, and seeking licensed professional support when persistent trauma or relational pain disrupts daily life—without forcing raw memory recall outside safe guidance.',
        citationIds: ['REF-I-001', 'REF-P-095'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الصدمات أو القسوة في الطفولة قدرًا حتميًا يمنع التعافي أو بناء زواج وأسرة صحية.',
      'تفسير نتيجة دراسات الـ ACE كأداة تشخيص فردية قطعية بدل مؤشر خطر إحصائي عام.',
      'الظن بأن الوقاية التربوية تتطلب آباء مثاليين لا يخطئون بدل آباء صادقين يجيدون الإصلاح والاعتذار.',
    ],
    misconceptionsEn: [
      'Viewing harsh childhood experiences as an unbreakable sentence preventing healing or healthy family life.',
      'Treating population-level ACE risk scores as deterministic personal diagnoses.',
      'Assuming safe parenting demands flawless perfection rather than honesty and timely repair.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن للراشد أن يطور أمانًا عاطفيًا رغم نشأة غير مستقرة؟',
        a: 'نعم؛ فالأبحاث التنموية والسريرية تؤكد إمكانية اكتساب ما يُسمى الأمان المكتسب عبر العلاقات المستقرة الموثوقة، والوعي بأنماط الحماية القديمة، والمساندة النفسية المتخصصة عند الحاجة.',
      },
      {
        q: 'هل كل خطأ يقع فيه الأبوان يسبب عقدة نفسية دائمة؟',
        a: 'لا؛ فالأطفال يتمتعون بمرونة طبيعية عند وجود بيئة دافئة إجمالًا، والخطر الحقيقي ينشأ من الإيذاء أو الإهمال المزمن المتكرر دون أمان أو إصلاح، لا من الهفوات العابرة التي يُعتذر عنها.',
      },
    ],
    faqsEn: [
      {
        q: 'Can adults build emotional security after an unstable childhood?',
        a: 'Yes. Developmental and clinical research recognizes earned security cultivated through dependable relationships, awareness of old defensive reflexes, and professional care when needed.',
      },
      {
        q: 'Does every parental mistake cause lasting psychological harm?',
        a: 'No. Children show healthy resilience within an overall caring home; persistent risk arises from chronic maltreatment or emotional neglect without safety or repair, not occasional apologized missteps.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-082', 'REF-P-094', 'REF-P-095', 'REF-Q-001', 'REF-S-001', 'REF-T-014'],
  },

  'M03.B01.C01.S01.A04': {
    articleId: 'M03.B01.C01.S01.A04',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يربط بين أحداث الحياة الفارقة وبين كيف يعيد الإنسان تأويلها وبناء معناه الشخصي.',
      importanceEn: 'Connects major life events with meaning-making and psychological growth or vulnerability.',
      scopeAr: 'الخبرة الحياتية مقابل التفسير، دور البصيرة والتأمل، المرونة والتعلم من الشدائد، والتمييز بين النمو الحقيقي والتبرير الساذج للألم.',
      scopeEn: 'Lived events vs. interpretation, reflective meaning-making, resilience under adversity, and distinguishing real growth from forced positivity.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي محدد النطاق داخل تكوين الشخصية يركز على التوسط المعرفي للخبرة.',
      sizeRationaleEn: 'Focused subtopic detailing how cognitive interpretation mediates life experiences.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'ليس الحدث وحده ما يشكل الإنسان بل ما يفهمه منه',
        headingEn: 'Events Alone Do Not Shape Us—Interpretation Matters',
        epistemicTag: 'I',
        bodyAr:
          'يتعرض إنسانان لخسارة مهنية متشابهة أو مرض عارض أو تغير جذري في الدخل، فيخرج أحدهما أكثر اتزانًا ومرونة وقدرة على ترتيب أولوياته، بينما ينكسر الآخر أو يغلق قلبه على المرارة والريبة لسنوات طويلة. ولا يكفي لتفسير هذا التباين مجرد قياس حجم الحدث الخارجي؛ فالأثر الحقيقي للخبرة الحياتية يتشكل في المساحة الدقيقة الفاصلة بين وقوع الحادث وبين المعنى الذي يبنيه الإنسان حوله، وموارد الدعم الاجتماعي والمعرفي التي يجدها من حوله، وما يتعلمه منه لقراراته المقبلة.',
        bodyEn:
          'Two people can undergo comparable career setbacks, illnesses, or financial shifts, yet one emerges steadier with clearer priorities while the other closes into years of bitterness and distrust. Measuring only the external event rarely explains that divergence. The psychological imprint of life experience takes shape in the quiet space between what happens, the meaning a person builds around it, the social support surrounding them, and the lessons carried forward into future choices.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychological_evidence',
        headingAr: 'التكيف والمرونة وصناعة المعنى في الدراسات النفسية',
        headingEn: 'Adaptation, Resilience, and Meaning-Making in Research',
        epistemicTag: 'P',
        bodyAr:
          'تكشف أبحاث جورج بونانو حول الفقد والصدمات أن الأغلبية النسبية من الناس تمتلك قدرة تكيفية ملموسة تجعلهم يعودون إلى التوازن الوظيفي دون إنكار للألم، في حين يحتاج آخرون إلى مسارات دعم ممتدة حين تكون الخسارة قاسية أو تتزامن مع ضغوط متراكمة. كما أوضح بارغامنت وزملاؤه في دراسات التكيف الديني أن استدعاء الإيمان في الشدائد لا يعمل بوصفه واحدًا متجانسًا؛ فالتكيف الإيجابي القائم على البحث عن المعنى والتوكل والاستعانة بالله والمجتمع يرتبط بنتائج نفسية أفضل بكثير من التكيف السلبي المحكوم باللوم القاسي أو الشعور بالنبذ. ومن جانب آخر، يبرز مفهوم التعلم التغييري من الخبرة أن التحول الشخصي لا يحدث بمجرد تراكم السنوات بل عند ممارسة المراجعة الصادقة التي تختبر الافتراضات القديمة دون جمود أو انهيار.',
        bodyEn:
          'George Bonanno’s research on loss and trauma shows that many people maintain substantial adaptive capacity and gradually regain everyday stability without denying grief, while others genuinely require prolonged support when losses are severe or compounded. Similarly, Pargament and colleagues demonstrated that religious coping is not uniform: positive coping grounded in meaning, trust, and community support aligns with stronger adjustment, whereas negative coping framed by harsh self-blame or perceived abandonment correlates with heightened distress. Across adulthood, experience becomes wisdom not through the mere passage of years, but through honest reflection testing old assumptions without rigidity or despair.',
        citationIds: ['REF-P-082', 'REF-P-059', 'REF-P-090'],
      },
      {
        key: 'heritage_and_limits',
        headingAr: 'البلاء والتدبر بين التراث وحدود الإيجابية المصطنعة',
        headingEn: 'Reflective Trial in Heritage and Limits of Forced Positivity',
        epistemicTag: 'T',
        bodyAr:
          'يؤصل التراث الإسلامي قيمة الخبرة عبر مفهومي الاعتبار والمحاسبة؛ إذ يحث القرآن الإنسان على التدبر في سنن الحياة وأيامها وتقلب أحوالها، ويبني ابن الجوزي كتابه صيد الخاطر حول تدوين الدروس المستفادة من المواقف اليومية كي لا تمر الأحداث بلا ثمرة وعي. لكن النضج الشرعي والنفسي معًا يرفض الإيجابية السامة التي تأمر المتألم بالابتسام القسري أو تنكر حقه الطبيعي في الحزن والتعب. فالحزن الصادق اعتراف واقعي بوزن النعمة المفقودة، والخبرة لا تنضج إلا حين يعترف الإنسان بألمه بصدق، ثم يحوّله تدريجيًا إلى حكمة ورحمة واستعداد أوعى لما يأتي.',
        bodyEn:
          'Islamic heritage honors lived experience through reflection and self-examination: the Quran urges thoughtful attention to life’s shifting seasons, and Ibn al-Jawzi composed his reflections specifically to harvest quiet insights from ordinary days before lessons slip away. At the same time, mature ethics and psychology alike reject toxic positivity that demands forced cheerfulness or dismisses legitimate sorrow. Honest grief respects the weight of what was lost; experience matures only when pain is acknowledged truthfully and gradually woven into deeper humility, compassion, and steadier judgment.',
        citationIds: ['REF-Q-001', 'REF-T-016'],
      },
      {
        key: 'practice',
        headingAr: 'تحويل التجارب إلى حكمة عملية غير سامة',
        headingEn: 'Turning Experience into Grounded Practical Wisdom',
        epistemicTag: 'I',
        bodyAr:
          'لتستثمر خبرة صعبة دون استعجال ولا استسلام، يفيد تدوين ثلاثة أسئلة هادئة بعد هدأت العاصفة الأولية: ما الذي حدث فعلًا بعيدًا عن المبالغة أو التقليل؟ ما الدرس العملي الذي يخص حدودي أو علاقاتي أو قراراتي؟ وما العون الذي أحتاجه اليوم كي لا يتكرر الاستنزاف ذاته؟ بهذه البساطة المنهجية تصبح التجربة معلّمًا صادقًا يزيد الإنسان تواضعًا وبصيرة، بدل أن تتحول إلى حكم متسرع على النفس أو إلى شك دائم يفسد فرص الأمان المقبلة.',
        bodyEn:
          'To integrate a demanding experience without rushing or surrendering to cynicism, three quiet questions help once the initial storm settles: what actually occurred without minimizing or exaggerating it; what practical lesson concerns personal boundaries, relationships, or decisions; and what support is needed so the same depletion does not repeat. Practiced gently, reflection turns adversity into a humble teacher rather than a harsh verdict against oneself or permanent suspicion toward the future.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الخبرة المؤلمة تصنع النضج تلقائيًا بمجرد مرور الزمن دون تأمل ودعم.',
      'فرض خطاب الإيجابية السامة الذي يجرّم الحزن الطبيعي أو يتجاهل حجم الفقد الفعلي.',
      'تعميم خيانة واحدة أو فشل محدد ليصبح قاعدة أبدية تحكم على جميع الناس والمستقبل.',
    ],
    misconceptionsEn: [
      'Assuming painful experience automatically produces wisdom through time alone without reflection or support.',
      'Enforcing toxic positivity that shames legitimate grief or minimizes genuine loss.',
      'Generalizing one betrayal or failure into a permanent rule governing all people and the future.',
    ],
    faqsAr: [
      {
        q: 'هل تكرار الأخطاء يعني فشل الإنسان في التعلم؟',
        a: 'غالبًا يعني أن الحدث وقع تحت ضغط متكرر دون مراجعة عملية للبيئة والمحفزات والحدود، لا أن صاحبه عاجز عن التعلم.',
      },
      {
        q: 'متى يحتاج الإنسان لمساعدة مهنية في استيعاب خبرة قاسية؟',
        a: 'حين تظل الذكرى تعطل النوم أو العلاقات أو العمل، أو تثير حالة تيقظ وخوف مستمرين رغم مرور مدة معقولة على الحدث.',
      },
    ],
    faqsEn: [
      {
        q: 'Does repeating a mistake mean a person cannot learn?',
        a: 'More often it signals recurring stress or unexamined cues and boundaries rather than permanent inability to learn.',
      },
      {
        q: 'When should someone seek professional help to process a hard experience?',
        a: 'When memories persistently disrupt sleep, relationships, or daily functioning, or sustain hypervigilance and distress well after the event.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-059', 'REF-P-082', 'REF-P-090', 'REF-Q-001', 'REF-T-016'],
  },
};
