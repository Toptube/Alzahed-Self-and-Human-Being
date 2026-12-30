import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M05.B03 (A04, A06, C02.S01.A01) + M05.B05 (A03, A05)
 * Trauma/OCD/Stress + Specific Learning Disorders & Age-Related Disorders.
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

export const REAUTHORED_V40_M05_B03_B05: Record<string, FullArticleContent> = {
  'M05.B03.C01.S01.A04': {
    articleId: 'M05.B03.C01.S01.A04',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يفرّق بين الضغط المحفز المؤقت والضغط المزمن المستنزف ويشرح أدوات القياس والوقاية الواقعية.',
      importanceEn: 'Separates brief motivating pressure from draining chronic stress and outlines evidence-based relief.',
      scopeAr: 'تعريف الضغط المزمن، الاستجابة العصبية، مقياس الضغط المدرك عند كوهين، السكينة والتنظيم في الإسلام، واستراتيجيات تخفيف العبء.',
      scopeEn: 'Defining chronic stress, neural wear, Cohen perceived stress model, moderation in Islam, and practical unloading habits.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي واسع التماس بحياة الأفراد والأسر المعاصرة.',
      sizeRationaleEn: 'Major entry touching everyday adult and family wellbeing.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'chronic_stress_defined',
        headingAr: 'الفرق الجوهري بين الضغط العابر والضغط المزمن المستنزف',
        headingEn: 'Acute Pressure Versus Draining Chronic Stress',
        epistemicTag: 'I',
        bodyAr:
          'خُلق الجسم البشري قادرًا على التعامل مع ضغوط قصيرة محددة: امتحان قريب، أو موعد تسليم عاجل، أو موقف يحتاج يقظة سريعة، ثم تعود الأجهزة الحيوية بعده إلى الراحة والترميم. أما الضغط المزمن فيقع حين يظل الخطر أو العبء أو التوتر قائمًا أسابيع وأشهرًا دون فترات استرداد كافية—كأزمات مالية متواصلة، أو بيئة عمل سامة، أو رعاية مريض بلا مساندة، أو صراع أسري يومي. عندها يفقد الجسد فرصة التهدئة وتتحول استجابة الحماية الفطرية إلى استنزاف صامت يضرب النوم والمناعة والمزاج والتركيز.',
        bodyEn:
          'Human bodies handle brief acute pressure remarkably well: an exam week, tight deadline, or urgent moment—followed by rest and repair. Chronic stress strikes when demands stay relentless across weeks and months without genuine recovery—ongoing financial strain, toxic workplaces, unsupported caregiving, or daily household conflict. Without an off-switch, protective alertness wears down sleep, mood, focus, and physical resilience.',
        citationIds: ['REF-I-001', 'REF-P-099'],
      },
      {
        key: 'prophetic_moderation',
        headingAr: 'مبدأ الرفق بالنفس وإعطاء البدن حقه في التراث الإسلامي',
        headingEn: 'Gentle Pacing and Restoring Rights of Body and Family',
        epistemicTag: 'T',
        bodyAr:
          'أرسى الهدي النبوي قانونًا نفسيًا عميقًا يمنع الاستنزاف المزمن تحت أي شعار حتى لو كان العبادة؛ إذ قال صلى الله عليه وسلم إن لبدنك عليك حقًا وإن لعينك عليك حقًا وإن لأهلك عليك حقًا، ونهى عن التشديد الذي يقطع الطريق ويستنزف الطاقة. وتُعد هذه الوسطية صمام أمان يذكّر الإنسان بأن حفظ طاقته واستراحته ليس ترفًا أنانيًا بل أمانة تضمن استدامة عطائه للناس وأسرته.',
        bodyEn:
          'Prophetic wisdom sets a crisp boundary against endless depletion—even in noble pursuits—reminding believers that body, eyes, and family each carry genuine rights alongside duty. Balanced pacing protects sustainability rather than indulging selfishness.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
      {
        key: 'perceived_stress_science',
        headingAr: 'الضغط المدرك وتأثير الإحساس بالسيطرة والدعم الاجتماعي',
        headingEn: 'Perceived Stress, Sense of Control, and Social Buffering',
        epistemicTag: 'P',
        bodyAr:
          'أوضح كوهين وكامارك وميرملستين في أبحاث قياس الضغط المدرك أن الأثر النفسي والجسدي للمشكلات لا يتناسب فقط مع حجمها الموضوعي بل مع تقييم الفرد لها: هل تبدو متوقعة أم فوضوية؟ وهل يجد مساحة للتأثير أم يشعر بعجز كامل؟ وما مدى توفر الدعم الاجتماعي الحقيقي؟ كما تؤكد أبحاث علم الأعصاب والبحث السلوكي أن الإرهاق المزمن يُضعف الذاكرة العاملة واتخاذ القرار، ويزيد سرعة الانفعال والأخطاء اليومية، وقد يترافق مع صداع وتوتر عضلي ومشكلات هضمية.',
        bodyEn:
          'Research by Cohen, Kamarck, and Mermelstein demonstrates that stress impact tracks not solely raw events but how unpredictable, uncontrollable, and overwhelming they feel—alongside available social support. Neuroscience adds that sustained strain taxes working memory, sharpens irritability, clouds judgment, and often shows up physically through headaches, muscle tension, and upset digestion.',
        citationIds: ['REF-P-099', 'REF-P-005', 'REF-P-006'],
      },
      {
        key: 'unloading_strategies',
        headingAr: 'خطوات عملية واقعية لإدارة العبء لا الاكتفاء بتمارين التنفس',
        headingEn: 'Realistic Unloading Strategies Beyond Quick Breathing Fixes',
        epistemicTag: 'P',
        bodyAr:
          'تنفع تمارين التنفس البطيء والمشي والتأمل الروحي في تهدئة الأعصاب لحظيًا، غير أن علاج الضغط المزمن يتطلب أيضًا مراجعة جذور العبء العملية: تقليم الالتزامات غير الضرورية، وتعلّم قول لا بأدب ووضوح، وتفويض بعض المهام وتقاسمها في البيت والعمل، وتأمين ساعات نوم ثابتة، وحجز أوقات راحة حقيقية خالية من متابعة الرسائل والإشعارات.',
        bodyEn:
          'Slow breathing, walks, and quiet prayer soothe tension in the moment—yet relieving chronic stress also means tackling actual load: pruning non-essential obligations, practicing courteous refusals, delegating fairly at home and work, defending consistent sleep, and guarding notification-free rest.',
        citationIds: ['REF-P-004', 'REF-P-099'],
      },
      {
        key: 'when_stress_needs_help',
        headingAr: 'متى يتحول الضغط المزمن إلى حالة تستدعي تقييمًا طبيًا ونفسيًا؟',
        headingEn: 'When Chronic Stress Calls for Professional Support',
        epistemicTag: 'I',
        bodyAr:
          'يُستحسن طلب استشارة طبية أو نفسية إذا استمرت أعراض الإجهاد مصحوبة بأرق شديد أو آلام جسدية غير مفسَّرة أو ارتفاع ضغط الدم أو أعراض اكتئاب وهلع أو لجوء إلى مسكنات أو منبهات ومهدئات دون إشراف طبي. فالحصول على دعم مبكر يمنع انحدار الضغط إلى احتراق كامل أو مرض جسدي ونفسي طويل.',
        bodyEn:
          'Seeking licensed medical or psychological advice is wise whenever lingering stress pairs with severe insomnia, unexplained physical symptoms, blood-pressure spikes, emerging depression or panic, or unmonitored reliance on sedatives or stimulants. Early care halts escalation into severe burnout or chronic illness.',
        citationIds: ['REF-I-001', 'REF-P-099'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الضغط العالي الدائم دليل على الإنتاجية والنجاح المهني.',
      'الاكتفاء بتطبيقات الاسترخاء بينما تبقى ساعات العمل والظروف المرهقة بلا تعديل.',
      'تجاهل آلام الجسد المتكررة بوصفها مجرد تعب عابر رغم استمرارها أشهرًا.',
    ],
    misconceptionsEn: [
      'Treating relentless chronic pressure as proof of importance or excellence.',
      'Using calming apps while leaving unsustainable work or home loads untouched.',
      'Dismissing months of headaches, insomnia, or fatigue as harmless noise.',
    ],
    faqsAr: [
      { q: 'ما أسرع خطوة عملية لتقليل الإرهاق اليومي؟', a: 'تحديد التزام واحد غير ضروري يمكن تأجيله أو إيقافه هذا الأسبوع، وحماية وقت النوم وإيقاف إشعارات العمل بعد ساعة محددة.' },
      { q: 'هل يمكن للضغط المزمن أن يؤثر على المناعة والقلب؟', a: 'نعم؛ تشير الأبحاث الصحية إلى ارتباط التوتر الشديد الممتد بارتفاع مخاطر الإجهاد القلبي واضطراب النوم وبعض الشكاوى الجسدية عند إهماله طويلًا.' },
    ],
    faqsEn: [
      { q: 'What single step reduces daily overwhelm fastest?', a: 'Drop or defer one non-essential obligation this week, guard bedtime, and mute work pings after a fixed evening hour.' },
      { q: 'Can unaddressed chronic stress affect physical health?', a: 'Yes; public-health research links prolonged severe stress with sleep collapse, lowered immunity, and heightened cardiovascular strain.' },
    ],
    refIds: ['REF-I-001', 'REF-P-099', 'REF-S-001', 'REF-P-005', 'REF-P-006', 'REF-P-004'],
  },

  'M05.B03.C01.S01.A06': {
    articleId: 'M05.B03.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'مدخل عالي الحساسية يرسم مسارات آمنة وعلمية للتعافي من الصدمة والوسواس القهري بعيدًا عن الخلط والوعود السريعة.',
      importanceEn: 'High-sensitivity guide charting safe, evidence-based recovery paths for trauma and OCD without quick-fix myths.',
      scopeAr: 'طبيعة التعافي غير الخطي، الأمان والتثبيت أولًا، العلاجات المثبتة علميًا للوسواس والصدمة، التكامل الإيماني الرحيم، ومؤشرات الطوارئ.',
      scopeEn: 'Non-linear recovery, safety and stabilization first, proven OCD and trauma therapies, compassionate spiritual integration, and crisis thresholds.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع شديد الحساسية يمس متعافين من الصدمات والوسواس القهري ويستدعي دقة وأملًا واقعيًا.',
      sizeRationaleEn: 'High-sensitivity recovery topic demanding realism, trauma safety, and zero shame.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'recovery_nonlinear',
        headingAr: 'التعافي من الصدمة والوسواس مسار متدرج لا قفزة سحرية',
        headingEn: 'Recovery From Trauma and OCD as Gradual Healing, Not Magic',
        epistemicTag: 'I',
        bodyAr:
          'يتعافى كثير من الناس من آثار الصدمات النفسية واضطراب الوسواس القهري ويعودون إلى حياة مستقرة مليئة بالمعنى والأمان، غير أن مسار التعافي نادرًا ما يسير في خط مستقيم مثالي؛ بل يتضمن أيام تقدم واضحة ولحظات تعثر مؤقتة لا تلغي ما أُنجز. ويبدأ التعافي الصادق بالتخلي عن خجل المريض من أعراضه وبإدراك أن الذكريات المقتحمة أو الأفكار الوسواسية المزعجة لا تعبّر عن شخصيته أو عقيدته أو رغبته الحقيقية، بل عن دوائر إنذار عصبية تحتاج تدخلًا رصينًا ورحيمًا.',
        bodyEn:
          'Countless people recover steadily from trauma and obsessive-compulsive disorder to rebuild safe, meaningful lives—yet genuine healing rarely climbs in a straight line. Bright stretches mingle with brief setbacks that never erase earned progress. Recovery opens by releasing shame and recognizing that intrusive memories or distressing obsessive thoughts never reflect personal character, faith, or desire, but overactive threat loops deserving compassionate, skilled care.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'safety_stabilization_first',
        headingAr: 'مبدأ الأمان والاستقرار قبل أي خوض في تفاصيل الصدمة',
        headingEn: 'Safety and Stabilization Before Revisiting Traumatic Memories',
        epistemicTag: 'P',
        bodyAr:
          'تشدد الإرشادات السريرية العالمية للتعامل مع الصدمة على قاعدة ذهبية: لا يُبدأ بسرد تفاصيل الحادثة المؤلمة أو تحديها بعنف قبل استقرار الأمان الخارجي الفعلي للمصاب وامتلاكه أدوات تهدئة وتنظيم عاطفي أساسية. فالإصرار الشعبي على أن يتكلم المصاب بكل التفاصيل كي يرتاح قد يعيد تنشيط الذعر وإعادة الصدمة إذا تم في بيئة غير مأمونة أو على يد غير مختص. لذلك يمثل التثبيت والروتين الهادئ والدعم الموثوق المرحلة الأولى الحامية.',
        bodyEn:
          'International trauma guidelines uphold one golden rule: never push someone to recount graphic traumatic details before immediate real-world safety holds firm and basic calming skills are in place. Popular pressure urging survivors to spill everything to feel better risks re-traumatization outside skilled care. Stabilization, steady routines, and trustworthy safety always come first.',
        citationIds: ['REF-P-002', 'REF-E-001', 'REF-P-008'],
      },
      {
        key: 'evidence_based_therapies',
        headingAr: 'المسارات العلاجية المبنية على الدليل للوسواس والصدمة',
        headingEn: 'Evidence-Based Therapies for OCD and Trauma Recovery',
        epistemicTag: 'P',
        bodyAr:
          'توثق المرجعيات الإكلينيكية أن العلاجات النفسية المنظمة تحت إشراف مختصين مرخصين تحقق أعلى نسب التحسن: ففي اضطراب الوسواس القهري يُعد العلاج المعرفي السلوكي بالتعرض ومنع الاستجابة حجر الزاوية، إذ يتعلم المصاب تقبل وجود الفكرة المزعجة دون الانجرار للطقوس القهرية أو طلب التطمين المتكرر. وفي اضطراب ما بعد الصدمة تساعد العلاجات المركزة على الصدمة والمعرفية المتخصصة في معالجة الذكرى بأمان تدريجي. وقد يضيف الطبيب النفسي المرخص خيارات دوائية مناسبة عند الحاجة. ولا يصف هذا المدخل أي دواء أو يعدل جرعة.',
        bodyEn:
          'Clinical research establishes structured licensed therapies as primary drivers of recovery: for OCD, exposure and response prevention helps people allow intrusive thoughts to pass without executing exhausting rituals or chasing endless reassurance. For post-traumatic stress, specialized trauma-focused psychotherapies safely reprocess frozen memories. Licensed psychiatrists may also pair appropriate medical options where indicated. This educational guide never prescribes or alters medications.',
        citationIds: ['REF-P-001', 'REF-P-003', 'REF-P-009'],
      },
      {
        key: 'spiritual_integration_no_shame',
        headingAr: 'المساندة الروحية الرحيمة دون استبدال العلاج أو تعميق الوسواس',
        headingEn: 'Compassionate Spiritual Support Without Fueling Scrupulosity',
        epistemicTag: 'I',
        bodyAr:
          'يستمد كثير من المسلمين قوة عظيمة من الدعاء والرجاء وحسن الظن برحمة الله، لكن يتطلب الوسواس الديني وعيًا دقيقًا يميز بين التقوى وبين الطقوس المرضية: فإعادة الوضوء والصلاة مرارًا لا تزيل القلق بل تغذيه، ويُنصح بالجمع بين التوجيه الفقهي الرصين الذي يقرر قواعد التيسير وعدم الالتفات للشك وبين الخطة العلاجية النفسية المعتمدة. وبذلك يصبح الإيمان سندًا رحيمًا للتعافي لا ساحة لتأنيب الذات.',
        bodyEn:
          'Many believers draw deep comfort from prayer, hope, and trust in divine mercy—while religious scrupulosity calls for careful discernment separating sincere worship from compulsive anxiety. Repeating ablution or prayer endlessly deepens fear rather than calm; pairing sound scholarly guidance honoring Islamic ease with licensed psychological care turns faith into a steadying sanctuary rather than a courtroom.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
      {
        key: 'crisis_and_community_support',
        headingAr: 'علامات الطوارئ وأهمية التحلي بالصبر والصحبة الآمنة',
        headingEn: 'Crisis Safety and Patient Community Support',
        epistemicTag: 'I',
        bodyAr:
          'إن وجود صحبة أسرية متفهمة لا تستعجل النتائج ولا تشكك في صدق الألم يشكل رافدًا لا يقدّر بثمن أثناء التعافي. وفي حال ظهور خطر عاجل لإيذاء النفس أو فقدان الأمان داخل البيت أو تفاقم أعراض الانفصال والأرق الكامل، يتعين التواصل فورًا مع خدمات الطوارئ أو خطوط الأزمات والحماية الرسمية المحلية. ولا تغني هذه المواد المعرفية أبدًا عن التقييم الطبي والنفسي الفردي.',
        bodyEn:
          'Steady, patient family companionship that neither rushes recovery nor questions pain brings immense relief. Whenever immediate self-harm risk, unsafe living danger, or severe crisis emerges, contact emergency medical care, crisis lines, or official protection services promptly. Educational reading never replaces individualized licensed care.',
        citationIds: ['REF-E-002', 'REF-P-002'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن إجبار المصاب بالصدمة على سرد التفاصيل أمام الجميع يشفيه سريعًا.',
      'الاعتقاد بأن تكرار التطمين والوضوء مع الوسواس يطمئن القلب ويُنهي الفكرة.',
      'الحكم على الأفكار الوسواسية المقتحمة بأنها تعبر عن أخلاق صاحبها أو إيمانه.',
    ],
    misconceptionsEn: [
      'Assuming forcing survivors to recount graphic details brings fast relief.',
      'Thinking endless reassurance or repeating rituals settles obsessive doubts.',
      'Judging intrusive unwanted thoughts as reflections of character or faith.',
    ],
    faqsAr: [
      { q: 'ماذا يفعل المصاب بالوسواس الديني عند تكرار الشك في الطهارة؟', a: 'الاسترشاد بخطة معالج نفسي مرخص وبالأصل الفقهي الميسّر في عدم الالتفات للوساوس والشكوك، ومقاومة إعادة العمل بالتدرج الآمن.' },
      { q: 'هل يعني عودة يوم صعب أثناء العلاج أنني فشلت؟', a: 'كلا؛ فالتذبذب جزء طبيعي من التعافي، ويُستفاد من اليوم الصعب لمراجعة الأدوات مع المعالج والاستمرار بثبات.' },
    ],
    faqsEn: [
      { q: 'What helps when religious scrupulosity drives repeated washing or prayer?', a: 'Pair licensed exposure-response therapy with sound scholarly counsel honoring Islamic ease on ignoring intrusive doubt, resisting repetition step by step.' },
      { q: 'Does a difficult setback day mean therapy failed?', a: 'No; ordinary ups and downs belong to real recovery, giving helpful insight to review calmly with your clinician.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-002', 'REF-E-001', 'REF-P-008', 'REF-P-003', 'REF-P-009', 'REF-E-002'],
  },

  'M05.B03.C02.S01.A01': {
    articleId: 'M05.B03.C02.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'مدخل عالي الحساسية يرصد أكثر الأخطاء الأسرية شيوعًا مع الوسواس القهري والصدمة ويشرح البدائل الآمنة.',
      importanceEn: 'High-sensitivity guide detailing common family mistakes in OCD and trauma support and safe humane alternatives.',
      scopeAr: 'مشاركة الأسرة غير المقصودة في طقوس التطمين، الضغط لسرد الصدمة، اللوم والسخرية، الحفاظ على الأمان والحدود، ومتى تستشير الأسرة مختصًا.',
      scopeEn: 'Unintentional accommodation of OCD rituals, pressuring trauma disclosure, blame/mockery, safe boundaries, and consulting licensed specialists.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل تطبيقي بالغ الأهمية لأن أخطاء الأسرة الحسنة النية قد تطيل أمد المعاناة بغير قصد.',
      sizeRationaleEn: 'High-sensitivity family entry preventing well-meaning mistakes from prolonging distress.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'good_intentions_pitfalls',
        headingAr: 'كيف تقع الأسر المحبة في أخطاء تطيل أمد الوسواس أو الصدمة؟',
        headingEn: 'How Loving Families Unintentionally Prolong OCD or Trauma Loops',
        epistemicTag: 'I',
        bodyAr:
          'نادرًا ما تأتي الأخطاء الأسرية في التعامل مع الوسواس القهري أو الصدمة من قلة محبة؛ بل تصدر أغلبها عن حيرة ونية طيبة لتخفيف ألم القريب فورًا. غير أن الاستجابة التلقائية بالمشاعر دون فهم طبيعة الحالة قد تُدخل البيت كله في دوائر من التطمين المرهق، أو الشجار الغاضب، أو الصمت الثقيل، أو الضغط على الناجي لتجاوز الأمر سريعًا. وتساعد معرفة هذه الأخطاء المحددة الأسرة على تحويل محبتها الصادقة إلى سند علاجي واعٍ وآمن.',
        bodyEn:
          'Painful family missteps around OCD or trauma rarely stem from indifference; most grow from deep love eager to stop suffering quickly. Yet reactive responses without understanding how these conditions work can quietly pull the whole household into exhausting reassurance cycles, frustrated fights, heavy silence, or pressure to get over pain fast. Naming those pitfalls honestly lets families channel genuine love into wiser, safer support.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'ocd_accommodation_pitfall',
        headingAr: 'الخطأ الأول: التطمين اللانهائي والمشاركة في الطقوس القهرية',
        headingEn: 'Pitfall One: Endless Reassurance and Participating in Rituals',
        epistemicTag: 'P',
        bodyAr:
          'يُطلق المختصون على استجابة الأسرة لطلبات الوسواس اسم التكيف الأسري غير الصحي؛ كالحلف للمصاب عشر مرات بأن الباب مغلق أو الطهارة صحيحة، أو إعادة غسل الملابس والمفاتيح وفق قوانين الوسواس كي تهدأ الأجواء. فرغم أن هذه التنازلات تمنح هدوءًا دقائق معدودة، فإنها تقنع دماغ المصاب بأن الخوف حقيقي وتزيد اشتداد الطقوس في الأيام التالية. ويكمن البديل الرحيم—بالتنسيق مع المعالج المرخص وبالتدريج اللطيف لا بالصدام الفجائي—في التعاطف مع المشاعر مع التوقف الهادئ عن تغذية الطقس: أعلم أن القلق يؤلمك، وأنا معك، ولن نكرر التحقق هذه المرة.',
        bodyEn:
          'Clinicians call family participation in rituals unhelpful accommodation—swearing ten times that a door is locked or washing is valid, or scrubbing surfaces under obsessive rules just to restore peace. Such concessions buy fleeting calm for minutes while convincing the brain danger truly lurks and inflating demands tomorrow. The kinder alternative—ideally coordinated gradually with a licensed therapist rather than sprung harshly—validates distress while declining the ritual: I see how anxious this feels, I care for you, and we will not re-check together this time.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'trauma_pressure_and_blame',
        headingAr: 'الخطأ الثاني: استجواب الناجي أو لومه أو استعجال نسيان الصدمة',
        headingEn: 'Pitfall Two: Interrogating, Blaming, or Rushing a Trauma Survivor',
        epistemicTag: 'P',
        bodyAr:
          'في حالات الصدمة قد ترتكب الأسرة أخطاء قاسية دون قصد، مثل سؤال الناجي لماذا لم تدافع عن نفسك؟، أو الإصرار على سرد تفاصيل الحادث أمام الأقارب بدعوى التنفيس، أو مطالبته بقول خلاص مرّ وقت كافٍ ويجب أن تنسى، أو محاولة إسكات الحديث حفاظًا على السمعة. وتؤدي هذه المواقف إلى تعميق الخجل وإعادة تنشيط التهديد العصبي. أما البديل الأمين فهو حماية الأمان والخصوصية، وتأكيد أن اللوم يقع على المعتدي لا الضحية، وترك زمام توقيت الحديث وتفاصيله للمصاب ولمعالجه المختص.',
        bodyEn:
          'Around trauma, families can hurt deeply without meaning to: asking why didn’t you fight back, pushing survivors to recount graphic details for curious relatives, urging them to move on already, or silencing talk to protect family image. Those reactions deepen shame and reignite nervous-system alarm. Trustworthy support protects physical safety and privacy, places blame strictly on harm rather than victims, and lets the survivor and licensed clinician pace disclosure.',
        citationIds: ['REF-E-001', 'REF-P-008', 'REF-P-002'],
      },
      {
        key: 'mockery_and_spiritual_shaming',
        headingAr: 'الخطأ الثالث: السخرية أو الغضب أو اتهام المصاب بقلة الإيمان',
        headingEn: 'Pitfall Three: Mockery, Anger, or Equating Illness With Weak Faith',
        epistemicTag: 'T',
        bodyAr:
          'تتعارض السخرية من تصرفات المصاب أو نعته بالوسوسة السخيفة أو اتهامه بضعف الإيمان تعارضًا صريحًا مع الرحمة والستر وحفظ الكرامة في التصور الإسلامي، ومع الحقائق الطبية الراسخة. فالمصاب نفسه يتعذب من تكرار أفكاره أو ذكرياته أكثر من غيره بأضعاف، وأي إهانة تزيد انعزاله وتبعده عن طلب المساعدة الطبية والشرعية الصائبة.',
        bodyEn:
          'Mocking rituals, barking snapped commands, or accusing sufferers of weak faith clashes squarely with Islamic mercy and clinical reality alike. Nobody aches under obsessive doubts or traumatic echoes more fiercely than the person enduring them; ridicule simply drives them deeper into secrecy and delays recovery.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'safe_boundaries_and_help',
        headingAr: 'الاتفاق الأسري الهادئ ومتى نطلب إرشادًا عاجلًا؟',
        headingEn: 'Unified Family Approach and Urgent Safety Cues',
        epistemicTag: 'I',
        bodyAr:
          'ينجح الدعم عندما يتفق أفراد الأسرة على أسلوب هادئ متسق مع الخطة التي يضعها المعالج المرخص، مع حفظ راحة مقدمي الرعاية أنفسهم من الاستنزاف. وفي حال ظهور خطر وشيك لإيذاء النفس أو عنف منزلي أو تهديد أمني للناجي، تصبح الأولوية القصوى هي الحماية الفورية والتواصل مع الطوارئ أو خطوط الدعم الرسمية المختصة. وهذا المحتوى التوعوي لا يُغني أبدًا عن الاستشارة الإكلينيكية الفردية.',
        bodyEn:
          'Support thrives when relatives align calmly with one licensed treatment plan while honoring their own rest and limits. Whenever imminent self-harm risk, ongoing abuse, or safety danger surfaces, immediate protection and emergency or official support lines come first. Educational guidance always complements rather than replaces individualized clinical care.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تكرار الحلف وإرضاء طلبات الوسواس يقلل قلق المصاب مستقبلًا.',
      'الظن بأن سؤال الضحية عن أسباب بقائها أو عدم مقاومتها يحميها من الخطأ لاحقًا.',
      'الاعتقاد بأن الصمت والتستر على الصدمة لحفظ سمعة البيت يساعد على النسيان.',
    ],
    misconceptionsEn: [
      'Assuming reassuring obsessive doubts repeatedly quiets them over time.',
      'Believing questioning why a survivor did not resist helps them stay safe later.',
      'Thinking silence to guard family image speeds emotional healing.',
    ],
    faqsAr: [
      { q: 'كيف نتوقف عن المشاركة في طقوس قريبنا دون أن يظن أننا نتخلى عنه؟', a: 'التوضيح المسبق في لحظة هدوء وبالتنسيق مع معالجه بأن الامتناع عن تكرار التحقق يأتي محبةً فيه ودعمًا لتعافيه لا قسوة عليه.' },
      { q: 'ماذا نفعل إذا رفض المصاب بالصدمة التحدث معنا أصلًا؟', a: 'احترام حدوده ومساحته دون ضغط، وتأكيد وجودنا الدافئ المتاح متى أراد الحديث أو الذهاب لمختص موثوق.' },
    ],
    faqsEn: [
      { q: 'How do families step back from reassurance rituals kindly?', a: 'Agree calmly ahead of time—ideally guided by the therapist—stating clearly that declining to re-check reflects care for long-term freedom rather than coldness.' },
      { q: 'What helps if a trauma survivor declines to talk with relatives?', a: 'Honor their boundary without pressure, keeping calm warmth available whenever they choose to speak or connect with a trusted professional.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-002', 'REF-P-008', 'REF-E-001', 'REF-Q-001', 'REF-E-002'],
  },

  'M05.B05.C01.S01.A03': {
    articleId: 'M05.B05.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يقدم الرؤية السريرية والتشخيصية لاضطرابات التعلم المحددة استكمالًا للمدخل التربوي.',
      importanceEn: 'Provides the clinical perspective on specific learning disorders complementing the educational overview.',
      scopeAr: 'المعايير السريرية الأساسية، الاستبعاد التفريقي، الأثر النفسي المصاحب كالقلق، وأهمية التقييم المهني والتدخل المنظم.',
      scopeEn: 'Clinical criteria, differential checks, co-occurring anxiety risks, and structured evaluation and remediation.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي يربط التشخيص الإكلينيكي بالدعم الأسري والتربوي دون تكرار.',
      sizeRationaleEn: 'Focused clinical subtopic complementing school-facing support without repetition.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'clinical_sld_scope',
        headingAr: 'المنظور السريري لاضطرابات التعلم المحددة',
        headingEn: 'Clinical View of Specific Learning Disorders',
        epistemicTag: 'I',
        bodyAr:
          'في التصنيف الإكلينيكي تُعرَّف اضطرابات التعلم المحددة بوصفها حالات عصبية نمائية تؤثر بصورة ثابتة ومستمرة في اكتساب مهارات القراءة أو التعبير الكتابي أو الحساب الرياضي وتوظيفها، بدرجة أقل بوضوح من المتوقع بالنسبة للعمر والذكاء العام رغم توفر تعليم مناسب. ولا يهدف هذا التصنيف إلى وصم الطفل أو تقييد مستقبله، بل إلى تفسير الفجوة الغامضة بين ذكائه الظاهر وصعوبته الورقية وفتح باب الدعم العلمي المحدد بدل اللوم العقيم.',
        bodyEn:
          'Clinically, specific learning disorders denote persistent neurodevelopmental challenges impairing acquisition or use of reading, written expression, or mathematics well below age expectations despite ordinary intelligence and schooling. Proper identification exists not to stamp a ceiling on a child future, but to explain the puzzling gap between bright comprehension and struggling print—unlocking targeted help instead of unfair blame.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'differential_checks',
        headingAr: 'شروط الاستبعاد التفريقي في المرجعيات التشخيصية الدولية',
        headingEn: 'Differential Screening in International Diagnostic Guides',
        epistemicTag: 'P',
        bodyAr:
          'يشدد الدليل التشخيصي الخامس والتصنيف الدولي الحادي عشر على عدم التسرع في التشخيص؛ إذ يجب استبعاد ضعف السمع أو البصر غير المصحح، وانقطاع التعليم، وعدم إتقان لغة التدريس، والضغوط العائلية الحادة، والإعاقة الذهنية العامة. كما يتحرى المختص احتمالات التزامن الشائع مع اضطرابات أخرى مثل نقص الانتباه وفرط الحركة أو اضطرابات النطق واللغة لتصميم خطة مساندة متكاملة.',
        bodyEn:
          'Both DSM-5-TR and ICD-11 guard against hasty labeling by requiring clinicians to rule out uncorrected sensory loss, interrupted instruction, second-language barriers, acute household distress, or broader intellectual disability. Evaluations also screen for common co-occurring needs such as attention or language differences so support fits the whole learner.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004'],
      },
      {
        key: 'cognitive_pathways',
        headingAr: 'المعالجة الصوتية والذاكرة العاملة والنضج المعرفي',
        headingEn: 'Phonological Processing, Working Memory, and Skill Building',
        epistemicTag: 'P',
        bodyAr:
          'تربط أبحاث علم النفس المعرفي والتطور عند بياجيه وفيجوتسكي صعوبات القراءة غالبًا بضعف كفاءة المعالجة الصوتية، وصعوبات الحساب بخلل إدراك الكمية والترتيب والذاكرة العاملة، مما يعني أن تكثيف التوبيخ لا يصلح المسار العصبي، بينما يصنع التدريب المنظم متعدد الحواس والمنفّذ عبر أخصائي مؤهل فارقًا ملموسًا خاصة في الصفوف الأولى.',
        bodyEn:
          'Cognitive science highlights links between reading difficulties and phonological processing, and between math struggles and number-sense or working-memory limits—confirming scolding fixes nothing while structured, multisensory coaching delivered early drives meaningful progress.',
        citationIds: ['REF-P-004', 'REF-P-013', 'REF-P-014'],
      },
      {
        key: 'emotional_comorbidity',
        headingAr: 'مراقبة القلق والاكتئاب الثانويين وصون احترام الذات',
        headingEn: 'Monitoring Co-Occurring Anxiety and Protecting Self-Worth',
        epistemicTag: 'I',
        bodyAr:
          'يُعد القلق المدرسي والانسحاب وتدني تقدير الذات من أخطر المضاعفات الثانوية عند إهمال التشخيص؛ لذا يُعنى الفريق المعالج بمرافقة الطفل نفسيًا وبإشراك الأسرة في إبراز قدراته الأخرى، وتأكيد أن الصعوبة المحددة جزء من طريقة تعلمه وليست تعريفًا لقيمته.',
        bodyEn:
          'School dread, withdrawal, and eroded self-esteem rank among the heaviest secondary tolls when learning differences go missed. Sound care pairs academic coaching with emotional reassurance, honoring strengths outside paper tests.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'lifelong_support',
        headingAr: 'التعايش الناجح والتسهيلات في المراحل الجامعية والمهنية',
        headingEn: 'Thriving Across Higher Education and Work With Smart Tools',
        epistemicTag: 'I',
        bodyAr:
          'لا تختفي اضطرابات التعلم المحددة كليًا عند البلوغ، لكن الإنسان يكتسب مع الدعم المبكر وأدوات التقنية المساندة كقارئات النصوص وبرامج التنظيم مهارات تعويضية ذكية تفتح له أبواب الجامعة والعمل والإبداع على مصراعيها.',
        bodyEn:
          'Though underlying processing traits persist into adulthood, early support combined with assistive tools—text-to-speech, structured planners, and tailored strategies—empowers learners to thrive across university and career paths.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن اضطراب التعلم المحدد مجرد مشكلة بصرية تُحل بنظارة أو تمرين عيون فقط.',
      'توقع اختفاء الصعوبة تمامًا بمجرد انتقال الطالب للمرحلة الثانوية.',
      'الظن بأن قبول الدعم المختص يقلل فرص الطالب في العمل المتميز.',
    ],
    misconceptionsEn: [
      'Assuming dyslexia is simply an eyesight flaw cured by tinted lenses alone.',
      'Expecting learning disorders to vanish automatically by high school.',
      'Fearing official accommodations hurt long-term career prospects.',
    ],
    faqsAr: [
      { q: 'ما الفرق بين صعوبة تعلم عابرة واضطراب تعلم محدد؟', a: 'الصعوبة العابرة تتحسن سريعًا بتوضيح المفهوم أو تعويض غياب مدرسي، بينما يستمر الاضطراب المحدد أشهرًا رغم التدريس المنظم ويحتاج تقييمًا متخصصًا.' },
      { q: 'هل يحتاج الراشد الذي لم يُشخَّص صغيرًا لتقييم إن عانى نفس الصعوبة؟', a: 'نعم؛ يمنح التقييم في الرشد فهمًا شافيًا لسنوات الحيرة ويفتح باب استراتيجيات وتسهيلات جامعية ومهنية عادلة.' },
    ],
    faqsEn: [
      { q: 'How does a temporary learning gap differ from a specific learning disorder?', a: 'Gaps close quickly with clear review or missed-lesson catch-up, while specific disorders persist despite targeted teaching and benefit from formal evaluation.' },
      { q: 'Is adult evaluation worthwhile for someone missed in childhood?', a: 'Yes; adult assessment often brings deep relief from years of self-blame and unlocks practical tools and workplace or university accommodations.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-013', 'REF-P-014'],
  },

  'M05.B05.C01.S01.A05': {
    articleId: 'M05.B05.C01.S01.A05',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'مدخل عالي الحساسية يتناول الاضطرابات العصبية والمعرفية المرتبطة بالتقدم في العمر برحمة ودقة طبية.',
      importanceEn: 'High-sensitivity guide covering age-related cognitive disorders with dignity, medical accuracy, and family safety.',
      scopeAr: 'التمييز بين التقدم الطبيعي والهذيان والاكتئاب والخرف، حفظ كرامة المريض، التواصل الهادئ، السلامة البيئية، ودعم مقدمي الرعاية.',
      scopeEn: 'Separating normal aging from delirium, depression, and dementia; preserving dignity; calm communication; home safety; and caregiver support.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع بالغ الحساسية يمس كبار السن وأسرهم ويتطلب دقة تشخيصية ورعاية إنسانية.',
      sizeRationaleEn: 'High-sensitivity geriatric topic uniting diagnostic clarity with dignified safety-first care.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'age_related_disorders_scope',
        headingAr: 'التمييز الحاسم بين النسيان الطبيعي واضطرابات التقدم في العمر',
        headingEn: 'Separating Normal Aging From Age-Related Neurocognitive Disorders',
        epistemicTag: 'I',
        bodyAr:
          'لا يُعد التدهور المعرفي الشديد جزءًا حتميًا من الشيخوخة الطبيعية؛ بل يظل كثير من كبار السن متمتعين بذاكرة مستقرة وحكمة نافذة طوال حياتهم. أما الاضطرابات العصبية المعرفية المرتبطة بالعمر—كمرض ألزهايمر والخرف الوعائي وغيرهما—فتشير إلى تراجع تدريجي واضح في الذاكرة أو اللغة أو الحكم أو القدرة على إنجاز المهام اليومية المستقلة يفوق المعتاد للسن. وتقتضي الأمانة العلمية التمييز الفوري بين ثلاث حالات يختلط أمرها كثيرًا: الخرف المزمن التدريجي، والهذيان الحاد المفاجئ الذي قد ينتج عن عدوى أو جفاف أو تداخل دوائي ويمثل حالة طبية عاجلة، والاكتئاب لدى كبار السن الذي قد يتخفى أحيانًا في صورة بطء ونسيان ويقبل العلاج بفاعلية.',
        bodyEn:
          'Severe cognitive decline is never an inevitable cost of aging; many elders retain clear judgment and steady memory across late life. Age-related neurocognitive disorders—including Alzheimer disease, vascular dementia, and related conditions—involve progressive decline in memory, language, reasoning, or daily independence exceeding normal age expectations. Accurate care demands separating three commonly confused pictures: gradual chronic dementia, sudden acute delirium triggered by infection, dehydration, or medication effects requiring urgent medical triage, and late-life depression mimicking fog yet responding well to treatment.',
        citationIds: ['REF-I-001', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'medical_evaluation_urgent',
        headingAr: 'أولوية الفحص الطبي المتخصص وعلامات التغير المفاجئ',
        headingEn: 'Priority of Medical Evaluation and Sudden-Change Red Flags',
        epistemicTag: 'P',
        bodyAr:
          'توضح المرجعيات الطبية الدولية في الدليل التشخيصي والتصنيف الدولي وأبحاث علم الأعصاب المعرفي أن أي تدهور ملحوظ في الذاكرة أو الشخصية يستدعي فحصًا طبيًا شاملًا لاستبعاد الأسباب القابلة للعلاج كفقر الدم الشديد أو نقص فيتامين ب، أو اضطراب الغدة الدرقية، أو التهابات المسالك البولية التي تسبب تشوشًا مفاجئًا لدى المسنين. وإذا ظهر تخليط حاد أو هذيان أو تغير وعي مفاجئ خلال ساعات أو أيام قليلة، فيلزم التوجه فورًا للطوارئ. ولا يقدم هذا المدخل أي تشخيص فردي أو وصفة دوائية أو تعديل لجرعة.',
        bodyEn:
          'International guides (DSM-5-TR, ICD-11) and cognitive neuroscience stress comprehensive medical workup for noticeable memory or personality shifts—screening treatable culprits such as vitamin deficiencies, thyroid imbalance, or urinary infections that commonly provoke confusion in older adults. Any abrupt confusion, hallucinations, or altered alertness appearing over hours or days warrants urgent emergency evaluation. This guide never diagnoses or prescribes or adjusts medications.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005'],
      },
      {
        key: 'dignity_and_communication',
        headingAr: 'حفظ الكرامة وفن التواصل الهادئ مع مريض التدهور المعرفي',
        headingEn: 'Preserving Dignity and Gentle Communication',
        epistemicTag: 'P',
        bodyAr:
          'يُخطئ كثير من ذوي المرضى حين يدخلون في جدال عقيم مع مريض الخرف لإقناعه بأن زوجته قد توفيت أو أنه أخطأ في السنة، مما يثير الذعر والحزن وكأن الفقد وقع للتو. وينصح المختصون بالتواصل القائم على الرفق والاحترام: استخدام جمل قصيرة وواضحة، والحديث الهادئ مع تواصل بصري لطيف، ومراعاة المشاعر الكامنة خلف السؤال المتكرر بدل تصحيحه بقسوة، وتوظيف الموسيقى الهادئة أو القصص المألوفة أو الصور القديمة التي تبعث الأنس والطمأنينة.',
        bodyEn:
          'Arguing logically with someone living with dementia—correcting repeated questions harshly or abruptly reminding them of painful old losses—triggers fresh grief and agitation. Compassionate practice uses short calm sentences, warm eye contact, gentle reassurance addressing the feeling beneath the question, and soothing familiar routines, photographs, or cherished stories anchoring calm.',
        citationIds: ['REF-P-004', 'REF-E-001', 'REF-P-008'],
      },
      {
        key: 'home_safety_and_legal_care',
        headingAr: 'ترتيبات السلامة المنزلية وحماية المريض من الاستغلال',
        headingEn: 'Home Safety Adjustments and Protecting Against Exploitation',
        epistemicTag: 'I',
        bodyAr:
          'تتطلب الرعاية الآمنة تعديلات بيئية مدروسة تقلل المخاطر دون إحساس المريض بالسجن: تأمين الموقد والأدوية والمواد الكيميائية، وإزالة عوائق السقوط، وتنظيم الإضاءة الليلية، وتوفير بطاقة تعريفية تحمل رقم التواصل عند احتمال الضياع. كما تقتضي الأمانة الأخلاقية والشرعية حماية أموال المريض وكرامته من أي استغلال أو إهمال، وإشراك الأسرة والقانون والطبيب بوضوح عند تراجع الأهلية القرارية.',
        bodyEn:
          'Practical home adjustments guard safety respectfully: securing stoves, medications, and cleaners, clearing trip hazards, adding gentle nightlights, and preparing discreet ID contact cards where wandering is a risk. Ethical stewardship equally safeguards finances and dignity against exploitation or neglect, coordinating transparent family, medical, and lawful support as decision capacity shifts.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
      {
        key: 'caregiver_protection',
        headingAr: 'حماية مقدمي الرعاية وتقاسم الحمل برحمة وإنصاف',
        headingEn: 'Supporting Family Caregivers Fairly',
        epistemicTag: 'I',
        bodyAr:
          'تُعد رعاية مريض التدهور المعرفي من أثقل مهام الرعاية الإنسانية عاطفيًا وجسديًا؛ لذا لا ينبغي أبدًا أن يتحملها فرد واحد بصمت. فالتناوب العادل بين الإخوة والأقارب، والاستعانة برعاية منزلية أو تمريضية متخصصة عند الحاجة، وحفظ فترات نوم وراحة ودعم نفسي لمقدم الرعاية، كلها شروط لبقاء الرحمة متدفقة دون انهيار.',
        bodyEn:
          'Caring for someone with progressive cognitive decline ranks among humanity most demanding labors. Sharing duties fairly across family members, bringing in qualified nursing or respite care when needed, and defending caregiver sleep and emotional support keep compassion sustainable without silent collapse.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'اعتبار أي تشوش أو نسيان مفاجئ في الكبر خرفًا طبيعيًا لا يستلزم مراجعة الطوارئ.',
      'الإصرار على مجادلة مريض الخرف وتصحيح أخطائه الزمنية بالقوة لإعادة ذاكرته.',
      'الظن بأن إحساس مقدم الرعاية بالتعب أو الحزن عقوق أو قلة وفاء.',
    ],
    misconceptionsEn: [
      'Brushing off sudden confusion in an older adult as ordinary aging instead of checking urgently for delirium.',
      'Insisting on arguing facts with a dementia patient expecting memory to snap back.',
      'Shaming weary caregivers for feeling grief, fatigue, or needing respite.',
    ],
    faqsAr: [
      { q: 'ما أهم علامة تفرّق بين الهذيان والخرف؟', a: 'الهذيان يبدأ فجأة خلال ساعات أو أيام مع تذبذب واضح في الوعي والانتباه وغالبًا له سبب طبي طارئ قابل للعلاج، أما الخرف فيتطور تدريجيًا عبر أشهر وسنوات.' },
      { q: 'هل الوقاية وتقوية الذاكرة في منتصف العمر تفيد فعلًا؟', a: 'نعم؛ تشير الأبحاث إلى أن ضبط ضغط الدم والسكري والحركة البدنية والنوم وحماية السمع والروابط الاجتماعية تقلل مخاطر التدهور الوعائي وتدعم صحة الدماغ.' },
    ],
    faqsEn: [
      { q: 'What key cue separates delirium from dementia?', a: 'Delirium strikes abruptly over hours or days with fluctuating alertness and often stems from a treatable medical emergency; dementia unfolds gradually over months and years.' },
      { q: 'Do midlife health habits genuinely lower late-life risk?', a: 'Yes; managing blood pressure, diabetes, exercise, sleep, sensory health, and social connection strongly supports brain resilience.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-004', 'REF-E-001', 'REF-P-008'],
  },
};
