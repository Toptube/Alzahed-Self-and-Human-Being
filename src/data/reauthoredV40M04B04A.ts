import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M04.B04 (Part A: A02–A05)
 * Educational Psychology — Memory, Attention, Motivation, Instructional Approaches.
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

export const REAUTHORED_V40_M04_B04_A: Record<string, FullArticleContent> = {
  'M04.B04.C01.S01.A02': {
    articleId: 'M04.B04.C01.S01.A02',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح بنية الذاكرة في التعليم ويعالج الفرق بين الحفظ الواعي والترديد الآلي.',
      importanceEn: 'Clarifies memory architecture in schooling and distinguishes meaningful retention from mechanical cramming.',
      scopeAr: 'الذاكرة العاملة وطويلة المدى، التراث التعليمي في الفهم والتكرار، استراتيجيات الاسترجاع المتباعد، ودور النوم والضغط النفسي.',
      scopeEn: 'Working and long-term memory, classical heritage balancing understanding and repetition, spaced retrieval, and sleep or stress impacts.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي تطبيقي يخدم الطلاب والمعلمين بأسس علمية مجربة.',
      sizeRationaleEn: 'Applied educational subtopic offering evidence-based memory guidance.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'memory_in_education',
        headingAr: 'الذاكرة التربوية جسر بين الفهم والتطبيق لا مخزنًا جامدًا',
        headingEn: 'Educational Memory as a Bridge from Understanding to Use',
        epistemicTag: 'I',
        bodyAr:
          'يتعرض دور الذاكرة في التعليم لتحامل مزدوج: فمن جهة يختزلها بعض الأنظمة في استظهار نصوص مجتزأة ليلة الامتحان ثم نسيانها بعد أيام، ومن جهة أخرى يزهد فيها بعض الدعاة بحجة أن الفهم يغني عن الحفظ تمامًا. والرؤية العلمية المتزنة توضح أن الذاكرة المنظمة والفهم العميق شريكان لا خصمان؛ إذ يمكّن الفهم العقل من ربط المعلومات بمعنى متماسك يسهّل تذكرها، كما يمكّن التمكن من الحقائق الأساسية المخزونة في الذاكرة طويلة المدى المتعلم من التحرير الذهني لحل المشكلات المركبة والإبداع.',
        bodyEn:
          'Memory in education often faces two distorted extremes: cramming detached facts the night before a test only to forget them days later, or dismissing memorization entirely as though understanding requires nothing retained. Balanced science confirms that organized memory and deep comprehension act as partners: meaning anchors new facts into durable networks, while fluent mastery of foundational knowledge frees limited mental workspace for complex reasoning and creativity.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
      {
        key: 'classical_memorization_understanding',
        headingAr: 'توازن الفهم والمراجعة الهادئة في التراث التعليمي الإسلامي',
        headingEn: 'Balancing Comprehension and Steady Review in Islamic Pedagogy',
        epistemicTag: 'T',
        bodyAr:
          'عُني العلماء المسلمون—وعلى رأسهم ابن خلدون في مقدمته—بالتفريق بين الملكة العلمية المستقرة وبين التلقين الميت. فنصحوا بأن يبدأ المتعلم بتصور المعنى الإجمالي ثم يكرر المراجعة برفق وتدرج على فترات متباعدة حتى ترسخ الفائدة في الذهن دون إرهاق. كما حذروا من حشو الذاكرة بمسائل متفرقة في مجلس واحد، مما يتسق تمامًا مع مكتشفات علم النفس المعرفي حول محدودية الحمل الذهني وأهمية التدرج الزمني.',
        bodyEn:
          'Classical Muslim scholars—notably Ibn Khaldun in the Muqaddimah—distinguished genuine internalized mastery from lifeless parrot-like repetition. They advised grasping core meaning first, then revisiting material gently across spaced intervals until understanding settles deeply without exhaustion. Their caution against piling unrelated details into one crammed session harmonizes cleanly with modern cognitive-load findings.',
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
      {
        key: 'working_memory_baddeley',
        headingAr: 'نموذج الذاكرة العاملة ومحدودية السعة الذهنية أثناء الدرس',
        headingEn: 'Baddeley Working Memory Model and Classroom Cognitive Limits',
        epistemicTag: 'P',
        bodyAr:
          'أرسى آلان بادلي نموذج الذاكرة العاملة بوصفها مساحة تشغيل مؤقتة تحتفظ بالمعلومات وتعالجها لثوانٍ معدودة أثناء الفهم والقراءة والحساب. ونظرًا لمحدودية سعة هذه الذاكرة، فإن تكديس شرح سريع مع شرائح مكتظة وضوضاء صفية يسبب فيضانًا معرفيًا يعيق تثبيت المعلومة في الذاكرة طويلة المدى. ومن ثم فإن تقسيم الدرس إلى وحدات واضحة مترابطة، وربط الجديد بما يعرفه الطالب مسبقًا، يمنحان الذاكرة العاملة فرصة حقيقية لنقل المعرفة بأمان إلى مخزون دائم.',
        bodyEn:
          'Alan Baddeley working-memory model frames short-term mental workspace as a limited workbench holding and manipulating information during reading, problem-solving, and listening. Because capacity stays tight, rushing through dense slides amid classroom noise creates cognitive overload that blocks durable storage. Breaking instruction into clear chunks linked to prior knowledge lets working memory transfer concepts reliably into long-term networks.',
        citationIds: ['REF-P-096', 'REF-P-004'],
      },
      {
        key: 'retrieval_and_sleep',
        headingAr: 'أثر الاسترجاع النشط والتكرار المتباعد والنوم في تثبيت التعلم',
        headingEn: 'Active Retrieval, Spaced Review, and Sleep Consolidation',
        epistemicTag: 'P',
        bodyAr:
          'تثبت عقود من التجارب المعرفية أن أضعف طرق المذاكرة هي إعادة القراءة السلبية والتلوين العشوائي للسطور، بينما تشمل أنجع الطرق الاسترجاع النشط كاختبار النفس دون النظر للكتاب، والمراجعة المتباعدة على عدة أيام بدل تكديس ساعات طويلة في ليلة واحدة، والشرح بكلمات المتعلم الخاصة. كما يلعب النوم الليلي الكافي دورًا عصبيًا لا يُعوض في ترسيخ الروابط الذهنية ونقلها من التخزين الهش إلى البنية المستقرة، مما يجعل السهر الكامل قبل الامتحان استراتيجية منهكة تقلص الاستدعاء والدقة معًا.',
        bodyEn:
          'Decades of cognitive experiments show that passive re-reading and highlighting produce fragile illusions of mastery, whereas active retrieval—self-testing from memory—spaced practice across days, and explaining ideas in one own words build durable retention. Adequate night sleep likewise performs irreplaceable neural consolidation moving fragile traces into stable storage, making all-night cramming a counterproductive habit that erodes recall and judgment.',
        citationIds: ['REF-P-005', 'REF-P-004', 'REF-P-011'],
      },
      {
        key: 'stress_and_classroom_application',
        headingAr: 'أثر القلق والإحراج في تعطيل الاستدعاء وسبل التهيئة الهادئة',
        headingEn: 'How Anxiety Blocks Recall and Supportive Classroom Design',
        epistemicTag: 'I',
        bodyAr:
          'لا يخفى على كل طالب كيف يتبخر ما كان يتقنه في بيته حين يقف أمام سبورة مشحونة بالسخرية أو خوف العقاب. فالقلق المرتفع يزاحم الذاكرة العاملة ويشوش استرجاع المعلومات، لذا يمثل الجو الصفي الآمن الذي يعامل الخطأ بوصفه خطوة عادية في المراجعة تدخلًا تعليميًا مباشرًا يرفع جودة التذكر والاختبار معًا. وتكون أوفر هدية للمتعلم هي تعليمه كيف يذاكر بذكاء لا بمضاعفة الساعات المنهكة.',
        bodyEn:
          'Every student recognizes how well-known material vanishes when called to a board steeped in mockery or fear. High anxiety commandeers working memory and blocks retrieval, so a calm classroom treating errors as ordinary checkpoints directly strengthens learning and testing outcomes. Teaching learners how memory works often beats pushing longer, more exhausting study hours.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تكرار قراءة الصفحة مرات متتالية يساوي تثبيتها في الذاكرة طويلة المدى.',
      'الظن بأن السهر ليلة الاختبار يعوّض غياب المراجعة المتباعدة طوال الفصل.',
      'التفكير بأن الحفظ والفهم نقيضان لا يجتمعان في التعليم الناجح.',
    ],
    misconceptionsEn: [
      'Assuming re-reading a page repeatedly equals durable long-term mastery.',
      'Believing an all-night cram replaces spaced review across the term.',
      'Treating memorization and deep understanding as enemies rather than partners.',
    ],
    faqsAr: [
      { q: 'ما أسرع تعديل عملي يحسن استذكار الطلاب فورًا؟', a: 'إغلاق الكتاب بعد كل فقرة ومحاولة تلخيص الفكرة أو الإجابة عن سؤالين من الذاكرة، مع توزيع المراجعة على أيام قصيرة متباعدة.' },
      { q: 'هل ينفع الاستماع للتسجيلات أثناء النوم لتثبيت المعلومات؟', a: 'لا تدعم الأدلة العلمية فاعلية التعلم المعقد أثناء النوم؛ بل يفيد النوم الهادئ العميق نفسه في تثبيت ما تم تعلمه بوعي قبل النوم.' },
    ],
    faqsEn: [
      { q: 'What simple habit improves student recall immediately?', a: 'Close the book after each short section and summarize key points or answer brief questions from memory across spaced days.' },
      { q: 'Does playing lectures during sleep actually teach complex material?', a: 'Scientific evidence does not support complex learning while asleep; uninterrupted deep sleep itself consolidates what was learned awake.' },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-T-014', 'REF-P-096', 'REF-P-005', 'REF-P-011'],
  },

  'M04.B04.C01.S01.A03': {
    articleId: 'M04.B04.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يتناول الانتباه في بيئة التعلم بعيدًا عن الخلط السريع بين التشتت الظرفي والاضطراب السريري.',
      importanceEn: 'Addresses classroom attention without rushing to confuse situational distraction with clinical disorders.',
      scopeAr: 'أنواع الانتباه وحدود سعته، التشتت الرقمي والإجهاد، استراتيجيات المعلم، والفرق بين قلة التركيز الطبيعية ومؤشرات التقييم الطبي.',
      scopeEn: 'Attention networks and span limits, digital distraction and fatigue, classroom strategies, and distinguishing ordinary drift from clinical assessment indicators.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي يجمع الدقة المعرفية والإنصاف التربوي للطلاب.',
      sizeRationaleEn: 'Focused subtopic joining cognitive accuracy with fair classroom support.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'attention_gateway',
        headingAr: 'الانتباه بوابة الإدراك والتعلم لا صفة أخلاقية ثابتة',
        headingEn: 'Attention as the Gateway to Learning Rather Than a Moral Trait',
        epistemicTag: 'I',
        bodyAr:
          'لا تدخل أي معلومة إلى دائرة الفهم والذاكرة ما لم تمر أولًا عبر بوابة الانتباه؛ فالعقل لا يستطيع معالجة كل صوت وحركة وفكرة في اللحظة نفسها. وكثيرًا ما يُساء فهم تشتت الطالب بوصفه استخفافًا متعمدًا أو قلة أدب، بينما تحكم الانتباه قدرات عصبية محدودة تتأثر بالعمر والنوم والجوع والاهتمام وضجيج الصف وطريقة العرض. ويساعد فهم طبيعة الانتباه على التحول من لغة التوبيخ المتكرر انتبه ركز إلى تصميم بيئة تعليمية واقعية تحترم سعة التركيز البشري.',
        bodyEn:
          'No concept reaches understanding or lasting memory without first crossing attention gate; the human mind cannot process every sound, movement, and prompt simultaneously. Educators frequently misread student drift as disrespect or laziness, yet attention reflects limited neurocognitive bandwidth shaped by age, sleep, hunger, interest, room noise, and instructional clarity. Recognizing those mechanics shifts practice from endless scolding toward realistic environments respecting how focus actually works.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
      {
        key: 'attention_networks_science',
        headingAr: 'الانتباه الانتقائي والمستمر وخرافة تعدد المهام الذهنية',
        headingEn: 'Selective and Sustained Attention and the Multitasking Myth',
        epistemicTag: 'P',
        bodyAr:
          'تصف أبحاث علم النفس المعرفي والأعصاب أنظمة متمايزة للانتباه: اليقظة، والانتقاء لتصفية المشتتات، والتحكم التنفيذي لمقاومة الانجراف نحو الإثارة العابرة. كما أثبتت التجارب أن الدماغ لا يؤدي مهمتين معرفيتين متطلبتين في اللحظة نفسها كما تروّج ثقافة تعدد المهام؛ بل يتنقل سريعًا بينهما بكلفة عالية من الأخطاء وهدر الوقت والذاكرة. فالتنقل المتكرر بين شرح المعلم وإشعارات الهاتف أو التحدث الجانبي يقطع خيط الفهم ويضاعف الجهد الذهني المطلوب لاستعادته.',
        bodyEn:
          'Cognitive and neural research describes interconnected networks supporting alertness, selective filtering of noise, and executive control resisting distraction. Experimental studies equally puncture the multitasking myth: brains do not run two demanding conscious tasks simultaneously but switch rapidly between them at a steep tax in errors, lost time, and shallower retention. Hopping between a lesson and phone pings fragments comprehension and multiplies recovery effort.',
        citationIds: ['REF-P-005', 'REF-P-004', 'REF-P-011'],
      },
      {
        key: 'environmental_and_digital_factors',
        headingAr: 'تأثير الإرهاق والنوم والإثارة الرقمية في قدرة التركيز',
        headingEn: 'How Fatigue, Sleep Loss, and Digital Habits Shape Classroom Focus',
        epistemicTag: 'P',
        bodyAr:
          'قد يعكس ضعف التركيز الصفي أسبابًا يومية قابلة للعلاج قبل التفكير بأي تصنيف طبي: قلة النوم ليلًا، أو إهمال وجبة الفطور، أو الجلوس الطويل بلا حركة، أو التعود على مقاطع فيديو شديدة السرعة ترفع سقف الإثارة وتجعل القراءة الهادئة تبدو مملة، أو انشغال الطالب بقلق أسري أو تنمر صامت. ومن ثم فإن الفحص المتأني لنمط حياة الطفل وبيئته يختصر كثيرًا من التشخيصات المتسرعة.',
        bodyEn:
          'Slipping focus often mirrors everyday fixable conditions before pointing to any disorder: short sleep, skipped breakfast, prolonged sitting without movement breaks, habits formed on ultra-fast video feeds making ordinary reading feel slow, or silent stress from home or peer bullying. Looking closely at daily rhythm and context prevents hasty mislabeling.',
        citationIds: ['REF-P-006', 'REF-P-005'],
      },
      {
        key: 'teaching_for_focus',
        headingAr: 'أدوات صفية عملية لتجديد الانتباه دون توتر',
        headingEn: 'Practical Classroom Strategies That Renew Attention Gently',
        epistemicTag: 'I',
        bodyAr:
          'تحفظ الدروس الناجحة انتباه الطلاب عبر تنويع الإيقاع كل بضع دقائق، وربط المفهوم بسؤال يوقظ الفضول، والجمع الهادئ بين الصوت والصورة دون تكديس بصري مفرط، وإتاحة وقفات حركية قصيرة ومهام تشاركية نشطة. كما تساعد التعليمات المكتوبة القصيرة وإزالة المشتتات الرقمية المرئية من طاولة المذاكرة على خفض عبء التنظيم الذاتي لدى الصغار الذين لا تزال مهاراتهم التنفيذية قيد النضج.',
        bodyEn:
          'Strong lessons refresh attention naturally by shifting pace every few minutes, opening with a genuine puzzle, pairing calm visuals with clear speech rather than cluttered slides, and weaving brief movement or pair-share moments into long blocks. Crisp written checklists and keeping phones out of sight reduce executive strain while younger minds keep maturing.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
      {
        key: 'clinical_boundary',
        headingAr: 'الفرق بين التشتت العادي والحاجة إلى تقييم متخصص',
        headingEn: 'Distinguishing Ordinary Distraction from Needs for Specialist Evaluation',
        epistemicTag: 'P',
        bodyAr:
          'ينبغي التزام الحيطة الصارمة أمام شيوع إطلاق ملصق فرط الحركة وتشتت الانتباه في الصفوف والمنازل لمجرد نشاط الطفل أو ملله من درس رتيب. في المقابل إذا استمر التشتت الشديد أو الاندفاع بصورة لافتة لأكثر من ستة أشهر في أكثر من بيئة كالبيت والمدرسة وأعاق التعلم والعلاقات، فلا يجوز تجاهله أو معاقبة الطفل عليه؛ بل يُحال إلى تقييم طبي ونفسي مرخص يميز بين اضطرابات النمو العصبي، وصعوبات السمع أو البصر، والقلق، أو اضطرابات النوم.',
        bodyEn:
          'Caution works both ways: never casually label lively or bored children with attention disorders over routine drift, yet never ignore or punish persistent, cross-setting attention or impulse challenges lasting beyond six months and impairing learning or friendships. In those cases a licensed medical and psychological evaluation distinguishes neurodevelopmental conditions from sensory issues, anxiety, or sleep disruption.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن تعدد المهام واستماع الدرس أثناء تصفح الهاتف يرفع كفاءة التعلم.',
      'تفسير شرود الطالب في كل مرة على أنه عناد متعمد يستوجب العقاب.',
      'إطلاق تشخيص اضطراب نقص الانتباه اعتمادًا على ملاحظة سريعة واحدة أو مقطع إنترنت.',
    ],
    misconceptionsEn: [
      'Believing multitasking during lectures improves efficiency.',
      'Treating every lapse in focus as deliberate defiance meriting punishment.',
      'Diagnosing attention disorders from a single observation or short online checklist.',
    ],
    faqsAr: [
      { q: 'ما أبسط ترتيب لمكان المذاكرة يعين على التركيز؟', a: 'طاولة هادئة مرتبة وإضاءة مريحة، وإبعاد الهاتف عن مجال النظر، وتقسيم المذاكرة إلى فترات قصيرة تتخللها استراحات حركة وشرب ماء.' },
      { q: 'هل ضعف البصر أو السمع قد يظهر في صورة تشتت صفي؟', a: 'نعم؛ كثيرًا ما يُعزى شرود الطالب إلى الإهمال بينما يكون السبب الحقيقي صعوبة في رؤية السبورة أو متابعة صوت المعلم بوضوح.' },
    ],
    faqsEn: [
      { q: 'What simple desk habit immediately strengthens focus?', a: 'Keep a tidy, well-lit surface, place phones out of sight in another room, and study in focused intervals broken by short movement pauses.' },
      { q: 'Can vision or hearing trouble masquerade as inattention?', a: 'Yes; students struggling to see the board or hear clearly frequently look distracted or disengaged until screened properly.' },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-P-005', 'REF-P-011', 'REF-P-006', 'REF-P-001', 'REF-P-002'],
  },

  'M04.B04.C01.S01.A04': {
    articleId: 'M04.B04.C01.S01.A04',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يوضح كيف تُبنى الدافعية الداخلية للتعلم بدل الاعتماد الهش على التهديد أو الصفقات المادية.',
      importanceEn: 'Shows how genuine intrinsic learning motivation grows beyond fragile threats or cash bribes.',
      scopeAr: 'الدافعية الداخلية والخارجية، النية والإخلاص، الكفاءة الذاتية والانتماء، أخطاء الضغط والمقارنة، وإحياء الرغبة في التعلم عند الفتور.',
      scopeEn: 'Intrinsic versus extrinsic drive, sincerity and purpose, self-efficacy and belonging, pitfalls of fear and comparison, and rekindling stalled motivation.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يفسر فجوة العزوف الدراسي لدى كثير من الأطفال والمراهقين.',
      sizeRationaleEn: 'Major educational entry addressing widespread disengagement across childhood and adolescence.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'motivation_definition',
        headingAr: 'الدافعية ليست صفة جاهزة بل طاقة يغذيها المعنى والكفاءة',
        headingEn: 'Motivation as Energy Nourished by Meaning and Competence',
        epistemicTag: 'I',
        bodyAr:
          'تُعد الدافعية القوة الداخلية أو الخارجية التي تحرّك المتعلم نحو البدء في المهمة والمثابرة فيها وتجاوز عقباتها. ويقع الأهل والمدارس أحيانًا في خطأ اختزال فتور الطالب في وصفه بالكسول الذي لا يهمه مستقبله، بينما تشير الأدبيات التربوية إلى أن ما يبدو كسلًا غالبًا ما يكون إما خوفًا من الإخفاق، أو انقطاعًا عن معنى المادة، أو شعورًا مزمنًا بالعجز بعد سلسلة تجارب محبطة، أو إرهاقًا جسديًا ونفسيًا خفيًا. ولذلك فإن استعادة الدافعية تبدأ بسؤال مختلف: ما الذي أطفأ شرارة الفضول، وما الذي يعيد وصل التعلم بقيمة الطالب وقدرته؟',
        bodyEn:
          'Motivation denotes the inner or outer spark moving learners to begin, persist, and wrestle past friction. Homes and schools routinely flatten disengagement into the harsh label lazy—ignoring evidence that apparent laziness often hides fear of failing, disconnect from meaning, learned helplessness after repeated setbacks, or quiet exhaustion. Renewing drive begins with a wiser question: what dimmed natural curiosity, and what reconnects learning with real purpose and felt capability?',
        citationIds: ['REF-I-001', 'REF-P-015'],
      },
      {
        key: 'sincerity_and_purpose',
        headingAr: 'إخلاص النية ومحبة العلم والهمة المتدرجة في التراث الإسلامي',
        headingEn: 'Purpose, Love of Knowledge, and Gradual Aspiration in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'عالج المصلحون والعلماء المسلمون، ومنهم المحاسبي في الرعاية، مسألة البواعث النفسية للعمل بدقة لافتة؛ فبينوا أن العمل القائم على الخوف العارض أو طلب المفاخرة يتلاشى سريعًا حين يغيب المراقب، بينما يثبت العمل النابع من صدق النية ومحبة الحق واستشعار النفع للناس. وحين يُربَّى المتعلم على أن العلم نور وسبيل لخدمة الخلق وإتقان الصنعة لا مجرد درجة تفاخر بها الأسرة، يرتبط التعلم بمعنى حي يصمد أمام التعب وصعوبة المواد الدراسية.',
        bodyEn:
          'Classical scholars of inward ethics such as Al-Harith al-Muhasibi examined motives with sharp realism: effort powered solely by watching eyes or competitive display fades once surveillance drops, whereas sincere purpose rooted in truth and service endures fatigue. When learners sense that knowledge illuminates life and equips them to benefit others—not merely to trophy-hunt grades for family applause—learning gains resilient meaning able to weather tough subjects.',
        citationIds: ['REF-T-001', 'REF-I-001'],
      },
      {
        key: 'intrinsic_extrinsic_and_needs',
        headingAr: 'تفاعل الاستقلال والكفاءة والانتماء في توليد الدافعية المستدامة',
        headingEn: 'Autonomy, Competence, and Belonging in Sustainable Motivation',
        epistemicTag: 'P',
        bodyAr:
          'يلتقي التراث الإنساني عند ماسلو وروجرز مع أبحاث الكفاءة الذاتية عند باندورا على أن الدافعية الداخلية تزدهر حين تتحقق ثلاث ركائز أساسية: إحساس المتعلم بهامش حقيقي من الاختيار والاستقلال، وشعوره بأنه قادر على التقدم بخطوات ممكنة لا مهام مستحيلة، ووجود علاقة دافئة تحترمه داخل الفصل والبيت. وفي المقابل قد تحرّك الحوافز الخارجية البسيطة الطالب في بدايات مهام روتينية، لكنها إذا صارت الأداة الوحيدة أو تحولت إلى تهديد وإهانة فإنها تطفئ الفضول وتبني علاقة نفعية ضيقة مع الدراسة.',
        bodyEn:
          'Humanistic perspectives from Maslow and Rogers align closely with Bandura self-efficacy research: intrinsic motivation flourishes where three pillars stand together—meaningful autonomy in choices, realistic competence built through achievable steps, and warm relational belonging. Modest external incentives can help jump-start dull routines, yet relying solely on bribes or threats steadily crowds out curiosity and narrows study into joyless bargaining.',
        citationIds: ['REF-P-015', 'REF-P-016', 'REF-P-017'],
      },
      {
        key: 'why_pressure_backfires',
        headingAr: 'لماذا ينقلب التهديد والمقارنة إلى عزوف ومماطلة؟',
        headingEn: 'Why Threats and Constant Comparisons Breed Avoidance',
        epistemicTag: 'P',
        bodyAr:
          'حين تُربط قيمة الطالب الإنسانية بترتيبه في الصف أو يكثر سماعه لتوقعات مستحيلة مصحوبة بسخرية أو تهديد، يصبح التجنب والمماطلة وسيلة دفاعية لحماية كرامته؛ إذ يبدو في عقله الباطن أن من الأرحم أن يُقال إنه لم يحاول على أن يُقال إنه حاول وفشل. كما يضرب التنافس المؤذي روح التعاون ويقصر همة الطلاب على الحد الأدنى الكافي لإرضاء الرقيب بدل التعمق والاكتشاف.',
        bodyEn:
          'When dignity rises and falls solely with class rank—or meets relentless threats and comparisons—procrastination quietly serves as self-defense. To a worried learner, being called someone who did not try hurts less than trying hard and confirming a feared inadequacy. Cutthroat rivalry also erodes peer kindness and shrinks ambition down to doing just enough to silence scrutiny.',
        citationIds: ['REF-P-017', 'REF-P-016'],
      },
      {
        key: 'rekindling_drive',
        headingAr: 'خطوات عملية لإحياء الحماس الدراسي عند الفتور',
        headingEn: 'Practical Ways to Rekindle Stalled Learning Drive',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ معالجة الفتور بالاستماع الهادئ لمعرفة سبب التعثر الحقيقي: هل هو صعوبة في مهارة أساسية سابقة كالقراءة أو الحساب؟ أم إرهاق ونقص نوم؟ أم ضيق اجتماعي مع الأقران؟ وبعد معالجة العائق الفعلي تساعد خطوات واضحة على إعادة التشغيل: ربط المادة بأمثلة من الحياة الواقعية واهتمامات الطالب، وتقسيم الأهداف الكبيرة إلى خطوات صغيرة قابلة للقياس السريع، وإعطاء مساحة لاختيار وقت البدء أو طريقة المراجعة، وتقديم تغذية راجعة مشجعة تركز على التقدم الفردي مقارنة بالأمس.',
        bodyEn:
          'Rebuilding stalled drive starts by listening calmly for the real bottleneck: a hidden gap in reading or foundational math, chronic fatigue, or silent peer trouble. Once addressed, practical steps restart momentum—tying lessons to concrete daily life and student interests, trimming intimidating mountains into quick achievable milestones, offering safe choices in study order or method, and highlighting honest personal progress over yesterday baseline.',
        citationIds: ['REF-I-001', 'REF-P-015'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الخوف من العقاب يصنع حبًا للعلم ومثابرة طويلة الأمد.',
      'تفسير كل مماطلة دراسية بأنها كسل أخلاقي دون فحص عوائق القلق أو الفجوات السابقة.',
      'استبدال الفضول العلمي بسوق مالية تكافئ كل واجب بمبلغ أو هدية.',
    ],
    misconceptionsEn: [
      'Assuming fear of punishment sparks lasting love of learning.',
      'Writing off every stalled assignment as laziness without checking anxiety or skill gaps.',
      'Replacing curiosity with constant cash payouts for ordinary schoolwork.',
    ],
    faqsAr: [
      { q: 'هل المكافآت الصغيرة ضارة دائمًا؟', a: 'كلا؛ تفيد المكافآت البسيطة المعقولة أو التقدير المعنوي في التشجيع العابر أو بداية عادة جديدة، لكن ينبغي ألا تتحول إلى شرط دائم لكل فعل أو تحجب متعة الإنجاز ذاته.' },
      { q: 'كيف نتعامل مع مراهق فقد اهتمامه بكل المواد الدراسية فجأة؟', a: 'البحث الهادئ عن أي تغيرات مزاجية أو اجتماعية أو أرق أو تنمر أو اكتئاب محتمل قبل فرض ضغط إضافي، واستشارة المرشد أو المختص عند استمرار التراجع.' },
    ],
    faqsEn: [
      { q: 'Are modest rewards always harmful?', a: 'No; light, occasional encouragement helps launch new habits, provided rewards never turn into permanent bribes eclipsing intrinsic satisfaction.' },
      { q: 'What helps if a teenager suddenly loses interest in every subject?', a: 'Explore mood, sleep, friendships, bullying, or possible depression calmly before piling on pressure, seeking counseling if the drop persists.' },
    ],
    refIds: ['REF-I-001', 'REF-P-015', 'REF-T-001', 'REF-P-016', 'REF-P-017'],
  },

  'M04.B04.C01.S01.A05': {
    articleId: 'M04.B04.C01.S01.A05',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يقارن بموضوعية بين أساليب التعليم دون انحياز أيديولوجي لطرق الموضة التربوية غير المدعومة بدليل.',
      importanceEn: 'Weighs instructional methods objectively rather than chasing trendy classroom slogans lacking solid evidence.',
      scopeAr: 'التعليم المباشر والاستكشافي الموجه، التراث التعليمي الإسلامي، التغذية الراجعة والتوضيح التدريجي، وتبديد خرافة أنماط التعلم الجامدة.',
      scopeEn: 'Explicit and guided inquiry teaching, classical Islamic instruction, feedback and scaffolding, and clarifying limits of fixed learning-styles myths.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي يربط بين الحكمة التعليمية والأدلة التجريبية الرصينة.',
      sizeRationaleEn: 'Focused subtopic connecting practical teaching craft with rigorous evidence.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'beyond_false_dichotomies',
        headingAr: 'تجاوز الثنائية المبسطة بين التلقين التقليدي والاستكشاف الحر',
        headingEn: 'Moving Beyond False Extremes of Lecture Versus Pure Discovery',
        epistemicTag: 'I',
        bodyAr:
          'يتأرجح الخطاب التربوي كثيرًا بين معسكرين متطرفين: معسكر يدافع عن المحاضرة الصامتة والحفظ المجرد لكل مادة وعمر، ومعسكر مقابل يرفض أي شرح مباشر ويريد من الطفل أن يكتشف كل قواعد الرياضيات والعلوم وحده دون إرشاد. غير أن البحث التربوي الرصين يرفض هذه الثنائية؛ ففاعلية الأسلوب التعليمي تتحدد بطبيعة المادة، ومستوى خبرة المتعلم، والهدف التعليمي، مما يجعل الجمع المرن بين الشرح الواضح والنمذجة والمناقشة والتطبيق العملي هو الخيار الأكثر إنصافًا ونجاحًا.',
        bodyEn:
          'Education debates frequently swing between two rigid camps: one defending silent lecturing and rote drills for every subject, another rejecting direct instruction altogether so learners discover rules entirely unaided. Sound evidence declines both extremes; instructional effectiveness depends on topic complexity, learner prior knowledge, and lesson goals—favoring flexible integration of clear explanation, modeling, dialogue, and guided practice.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
      {
        key: 'classical_islamic_methods',
        headingAr: 'تنوع الطرائق وحيوية الحوار في الموروث التعليمي الإسلامي',
        headingEn: 'Method Variety and Lively Dialogue in Islamic Educational Tradition',
        epistemicTag: 'T',
        bodyAr:
          'لم تكن حلقات العلم في التاريخ الإسلامي تلقينًا باردًا؛ بل جمعت بين الشرح المتدرج الذي دعا إليه ابن خلدون، وبين السؤال الاستقصائي، وضرب الأمثلة والمحاكاة العملية، والمناظرة المنضبطة بالأدب، وتخصيص الإرشاد بحسب جاهزية الطالب. كما راعى العلماء إفساح المجال للتساؤل الفهمي دون قمع، لأن السؤال الذكي نصف العلم، ولأن المعلم الحكيم يبني عقلًا باحثًا لا نسخة مكررة.',
        bodyEn:
          'Classical Islamic study circles were rarely lifeless monologues; they wove gradual explanation—urged by Ibn Khaldun—together with probing questions, vivid analogies, practical demonstration, courteous debate, and individualized guidance. Welcoming honest inquiry honored the learner mind, cultivating thoughtful judgment rather than mechanical echoes.',
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
      {
        key: 'scaffolding_and_explicit_teaching',
        headingAr: 'فاعلية الشرح الواضح والاستكشاف الموجّه والتغذية الراجعة',
        headingEn: 'Explicit Modeling, Guided Inquiry, and Timely Feedback',
        epistemicTag: 'P',
        bodyAr:
          'تشير الأدلة المعرفية إلى أن المبتدئين في أي مهارة مركبة يحرزون تقدمًا أسرع وأرسخ عبر التعليم الصريح الذي يشرح الفكرة ويعرض مثالًا محلولًا ثم يرافق الطالب في تدريب متدرج ينسحب فيه الدعم خطوة خطوة. ومع رسوخ القواعد الأساسية يبرز دور الاستكشاف الموجه والتعلم التعاوني في تعميق التحليل والربط. ولا يكتمل أي أسلوب من غير تغذية راجعة واضحة ودقيقة وفي وقتها توضح للمتعلم ما أتقنه وما يحتاج إلى تعديل.',
        bodyEn:
          'Cognitive evidence shows novices master complex skills fastest through explicit teaching—explaining concepts clearly, modeling worked examples, and stepping into guided practice before removing scaffolds gradually. Once fundamentals hold firm, structured inquiry and collaborative problem-solving deepen transfer. Across every method, timely, specific feedback showing both mastery and next adjustments multiplies growth.',
        citationIds: ['REF-P-004', 'REF-P-014', 'REF-P-017'],
      },
      {
        key: 'learning_styles_myth',
        headingAr: 'تدقيق خرافة تصنيف الطلاب إلى بصري أو سمعي أو حركي جامد',
        headingEn: 'Scrutinizing the Rigid Visual-Auditory-Kinesthetic Styles Myth',
        epistemicTag: 'P',
        bodyAr:
          'شاع في الدورات التدريبية والمدارس تقسيم الطلاب إلى أنماط تعلم ثابتة بزعم أن مطابقة الدرس للنمط المفضل ترفع التحصيل تلقائيًا. غير أن المراجعات المنهجية المحكّمة لم تجد دليلًا تجريبيًا موثوقًا يثبت أن التدريس المحصور في نمط واحد يحسن نتائج الفهم؛ بل تُظهر البيانات أن أغلب الطلاب يستفيدون من تعدد القنوات بما يتناسب مع طبيعة المعلومة نفسها: فالخريطة تُرى بالعين، واللغة تُسمع وتُنطق، والمهارة اليدوية تُمارس بالعمل.',
        bodyEn:
          'Workshops widely sort students into fixed visual, auditory, or kinesthetic learning styles promising automatic achievement gains when lessons match one preferred channel. Careful experimental reviews, however, find no reliable evidence supporting rigid single-channel matching. Instead, learners across the board benefit from multimodal cues suited to the subject itself—visual diagrams for geography, spoken cadence for language, and tactile practice for physical crafts.',
        citationIds: ['REF-P-006', 'REF-P-009'],
      },
      {
        key: 'teacher_relationship_core',
        headingAr: 'روح العلاقة التربوية تفوق التقنيات البراقة وحدها',
        headingEn: 'Human Connection Outshines Flashy Techniques Alone',
        epistemicTag: 'I',
        bodyAr:
          'مهما تطورت المنصات والشرائح التفاعلية، يظل حضور المعلم الواعي الصادق الذي يجمع بين التمكن العلمي والاحترام والإنصاف هو المحرك الأعظم للتعلم. فالتقنية وسيلة مساندة تفتح آفاقًا ممتازة حين توظف لخدمة الفهم والتفاعل البشري، ولكنها لا تحل محل النظرة المشجعة ولا السؤال الدقيق الذي يوقظ عقلًا نائمًا.',
        bodyEn:
          'No matter how sleek digital boards or platforms grow, a prepared, fair, attentive educator remains the decisive engine of schooling. Technology serves superbly when widening understanding and live dialogue, yet never replaces an encouraging glance or well-timed question awakening quiet curiosity.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الشرح المباشر أسلوب متخلف يجب حذفه كليًا لصالح التعلم الحر بلا إرشاد.',
      'الإيمان الجازم بأن حبس الطالب في خانة بصري فقط أو سمعي فقط يحسن نتائجه.',
      'الظن بأن استخدام التقنيات الرقمية الكثيرة يضمن تلقائيًا عمق الفهم والتفكير.',
    ],
    misconceptionsEn: [
      'Assuming explicit teaching is outdated and should be eliminated in favor of unguided discovery.',
      'Treating visual, auditory, or kinesthetic style labels as scientifically proven fixed tracks.',
      'Believing heavier classroom technology automatically deepens comprehension.',
    ],
    faqsAr: [
      { q: 'ما أنسب وقت للتعلم الاستكشافي أو المشاريع الجماعية؟', a: 'بعد أن يمتلك الطالب الحد الأدنى من المهارات والمعرفة الأساسية، ومع وجود توجيه واضح وأدوار عادلة ومعايير تقييم مفهومة.' },
      { q: 'كيف نقدم تغذية راجعة تفيد الطالب دون إحباطه؟', a: 'تحديد نقطة قوة واضحة أولًا، ثم الإشارة الدقيقة لخطأ محدد قابل للتصحيح مع خطوة عملية واحدة، وبنبرة هادئة خالية من السخرية.' },
    ],
    faqsEn: [
      { q: 'When do guided inquiry and group projects shine brightest?', a: 'Once learners hold core foundational knowledge, paired with clear framing, equitable roles, and transparent criteria.' },
      { q: 'What makes feedback helpful rather than discouraging?', a: 'Name one genuine strength first, point accurately to one fixable step, and keep tone respectful and calm.' },
    ],
    refIds: ['REF-I-001', 'REF-P-006', 'REF-T-014', 'REF-P-004', 'REF-P-014', 'REF-P-017', 'REF-P-009'],
  },
};
