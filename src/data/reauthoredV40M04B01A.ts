import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M04.B01 (Part A: A01–A05)
 * Lifespan Developmental Psychology — Prenatal through Adolescence.
 * Flexible quality standard: foundational (900-1200+), major (800-1200), subtopic (600-900).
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

export const REAUTHORED_V40_M04_B01_A: Record<string, FullArticleContent> = {
  'M04.B01.C01.S01.A01': {
    articleId: 'M04.B01.C01.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يؤصل للبدايات التكوينية للحياة الإنسانية والعلاقة المبكرة بين صحة الأم والبيئة الأسرية ونمو الجنين.',
      importanceEn: 'Establishes the earliest developmental foundations linking maternal wellbeing, family environment, and fetal maturation.',
      scopeAr: 'النمو العصبي والجسدي قبل الولادة، العوامل الوقائية والخطرة، التأصيل القرآني لأطوار الخلق، وحدود الإشاعة العلمية.',
      scopeEn: 'Prenatal neurobiological maturation, protective and risk factors, Quranic framing of embryonic stages, and limits of popular claims.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي محدد في مسار النمو يتطلب دقة علمية وتجنب المبالغات التربوية الرائجة حول الجنين.',
      sizeRationaleEn: 'Focused lifespan subtopic requiring scientific accuracy and caution against popular myths about fetal programming.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'prenatal_foundations',
        headingAr: 'التكوين المبكر بوصفه أساسًا حيويًا لا قدرًا حتميًا',
        headingEn: 'Early Formation as a Biological Foundation Rather Than Fatalism',
        epistemicTag: 'I',
        bodyAr:
          'تمثل مرحلة ما قبل الولادة أول فصول الرحلة الإنسانية، وفيها تتشكل الأجهزة الحيوية والجهاز العصبي المركزي بوتيرة استثنائية لا نظير لها في سائر مراحل العمر. ويكتسب الاهتمام العلمي بهذه المرحلة أهمية بالغة لأن سلامة التكوين العضوي وتوازن البيئة داخل الرحم يهيئان البنية القاعدية التي تستند إليها قدرات التنظيم الحسي والانفعالي والتعلم بعد الميلاد. غير أن الوعي الموسوعي الدقيق يرفض لغة التهويل التي تجعل كل توتر عابر تتعرض له الأم سببًا دائمًا لضرر نفسي لدى الطفل؛ فالعلاقة بين البيئة الرحمية والمسار النمائي علاقة احتمالية تتأثر بشدة التعرض وتكراره وتوقيته وبما يعقبه من رعاية تعويضية بعد الولادة.',
        bodyEn:
          'The prenatal period opens the human lifespan and hosts the most rapid construction of vital organs and central nervous system architecture in all of development. Scientific attention to these months matters deeply because healthy biological formation and a balanced intrauterine environment lay down baseline capacities for sensory processing, physiological regulation, and later learning. Yet careful scholarship rejects alarmist messaging implying that every passing maternal worry leaves irreversible psychological damage; prenatal influences operate probabilistically, shaped by timing, intensity, persistence, and the quality of buffering care after birth.',
        citationIds: ['REF-I-001', 'REF-P-005'],
      },
      {
        key: 'quranic_stages',
        headingAr: 'رعاية الحمل والأطوار الخلقية في الهداية الإسلامية',
        headingEn: 'Gestation and Developmental Dignity in Islamic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'يلفت القرآن الكريم أنظار الإنسان إلى تدرج الخلق داخل الرحم بوصفه آية من آيات الإتقان والرحمة الإلهية، مما يمنح مرحلة الحمل كرامة وجودية وأخلاقية واضحة قبل خروج المولود إلى الدنيا. وفي المنظومة التشريعية والأخلاقية الإسلامية تُراعى حاجات المرأة الحامل الجسدية والنفسية، فيُخفف عنها ما يشق، وتُعد رعايتها وحماية صحتها وحفظ سكينتها مسؤولية أسرية ومجتمعية لا تقتصر عليها وحدها. وهذا التكامل بين الإكبار الإيماني لطور التكوين وبين العناية الواقعية بالأم يؤصل لرؤية إنسانية ترى في استقرار البيت والرفق بالوالدة أسبق صور الإحسان إلى الطفل المنتظر.',
        bodyEn:
          'The Quran directs human reflection to the gradual stages of embryonic formation as a sign of divine precision and mercy, conferring moral dignity upon human life well before birth. Islamic ethical and legal frameworks recognize the physical and emotional demands placed on expectant mothers, granting easing accommodations where hardship arises and framing maternal nourishment, rest, and peace of mind as shared family and communal duties. Viewing the unborn child with reverence while caring practically for the mother establishes kindness and household stability as the earliest acts of child stewardship.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'neurobiology_risk_protection',
        headingAr: 'التطور العصبي وعوامل الوقاية والخطر المثبتة',
        headingEn: 'Neural Maturation and Evidence-Based Protective and Risk Factors',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم الأعصاب النمائي أن تكون التشابكات العصبية والهجرة الخلوية خلال الحمل تتطلب توافر التغذية المتوازنة والأوكسجين الكافي والنوم المنتظم، مع متابعة طبية دورية تكتشف المضاعفات مبكرًا. في المقابل تشمل عوامل الخطر المؤثرة والموثقة التعرض للتدخين أو المواد المسكرة أو المخدرة، وسوء التغذية المزمن، وبعض الالتهابات غير المعالجة، والتوتر الشديد والمستمر غير المسنود بدعم اجتماعي كافٍ. ويؤكد الباحثون أن الدعم الأسري للأم وتوفير الرعاية الصحية الوقائية يخففان بصورة ملموسة من هذه المخاطر دون تحميل المرأة شعورًا ظالمًا بالذنب تجاه ظروف قد تكون خارجة عن إرادتها.',
        bodyEn:
          'Developmental neuroscience shows that cell migration and early neural wiring require steady nutrition, adequate oxygenation, restorative sleep, and routine medical monitoring capable of detecting complications early. Well-documented risk factors include exposure to tobacco, alcohol, or illicit substances, chronic undernutrition, certain untreated infections, and severe sustained maternal distress lacking adequate social support. Researchers emphasize that practical family assistance and accessible prenatal healthcare substantially lower these risks while avoiding unfair guilt directed at mothers facing circumstances beyond personal control.',
        citationIds: ['REF-P-005', 'REF-P-006'],
      },
      {
        key: 'popular_myths_boundaries',
        headingAr: 'تمييز العلم الرصين من مزاعم التحفيز التجاري للجنين',
        headingEn: 'Distinguishing Sound Evidence from Commercial Prenatal Claims',
        epistemicTag: 'P',
        bodyAr:
          'انتشرت في الأسواق والمنصات الرقمية برامج تجارية تعد الأهل برفع ذكاء الجنين أو برمجة مواهبه الموسيقية واللغوية عبر تشغيل تسجيلات محددة فوق البطن. وتشير المراجعات العلمية الرصينة إلى أن الجنين يألف بالفعل إيقاع صوت الأم وبعض الأنماط الصوتية المتكررة في الأشهر الأخيرة، غير أنه لا توجد بينة محكمة تثبت أن البرامج الصوتية المكثفة تصنع تفوقًا معرفيًا استثنائيًا، بل قد تضر أحيانًا إذا عطلت نوم الأم أو عرضت الأذن النامية لمستويات صوت مرتفعة. لذا تظل أنفع رعاية معرفية للجنين هي سلامة الأم وراحتها وتهيئة أسرة متآلفة تنتظره بالدفء والواقعية.',
        bodyEn:
          'Commercial programs frequently promise parents that playing specialized audio recordings or structured curricula directly against the abdomen will raise fetal intelligence or engineer future talents. Rigorous reviews confirm that fetuses become familiar with the prosody of the mother voice and recurring sounds in late gestation, yet no reliable evidence supports claims that intensive stimulation kits produce superior cognitive achievement—and overly loud devices may disrupt sleep or comfort. The most trustworthy early support remains maternal health, calm routines, and a warm family ready to welcome the infant.',
        citationIds: ['REF-P-006', 'REF-E-001'],
      },
      {
        key: 'family_stewardship_practice',
        headingAr: 'الدعم الأسري والتهيئة النفسية لاستقبال المولود',
        headingEn: 'Family Support and Emotional Preparation for Parenthood',
        epistemicTag: 'I',
        bodyAr:
          'تشمل التهيئة المتزنة لمرحلة ما قبل الولادة تعاون الزوج والأسرة في تقاسم الأعباء اليومية، وإشراك الأب مبكرًا في المتابعة الطبية وتأمين الاحتياجات الأساسية، ومراعاة التقلبات الوجدانية الطبيعية التي تصاحب الحمل وتوقعات ما بعد الولادة. كما يساعد الوعي بعلامات الضيق النفسي أو الاكتئاب أثناء الحمل على طلب المساندة المهنية المبكرة دون خجل أو تردد. وبذلك تتحول هذه الأشهر من فترة قلق صامت أو توقعات مثالية مرهقة إلى موسم رعاية مشتركة يؤسس لبيئة آمنة يجد فيها الطفل موطئ قدم رحيم منذ لحظته الأولى.',
        bodyEn:
          'Balanced preparation for childbirth involves partners and extended relatives sharing household demands, involving fathers early in appointments and practical readiness, and honoring the ordinary emotional fluctuations that accompany pregnancy and impending parenthood. Recognizing warning signs of persistent prenatal distress or depression encourages timely consultation with qualified healthcare providers without shame. Framed this way, pregnancy moves from silent anxiety or perfectionist pressure toward shared caregiving that builds a steady, merciful welcome from the child first day.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن كل قلق عابر أو حزن طبيعي تمر به الحامل يضر الجنين ضررًا نفسيًا دائمًا.',
      'التصديق بوعود المنتجات التجارية التي تزعم رفع ذكاء الجنين عبر التسجيلات الصوتية المكثفة.',
      'حصر مسؤولية سلامة الحمل في الأم وحدها مع إهمال دور الزوج والأسرة والمجتمع.',
    ],
    misconceptionsEn: [
      'Believing that any ordinary stress or brief sadness during pregnancy causes permanent fetal harm.',
      'Accepting commercial claims that intensive prenatal audio kits guarantee higher intelligence.',
      'Treating prenatal wellbeing as the mother sole burden while overlooking partner and family support.',
    ],
    faqsAr: [
      { q: 'ما أهم عامل عملي يمكن للأسرة فعله لدعم صحة الجنين؟', a: 'المتابعة الطبية المنتظمة، والتغذية السليمة، وتجنب السموم والمواد الضارة، مع تخفيف الأعباء اليومية عن الأم وتوفير دعم عاطفي واجتماعي مستقر.' },
      { q: 'هل تؤكد الدراسات فائدة التحدث أو القراءة للجنين؟', a: 'يعتاد الجنين في الثلث الأخير إيقاع صوت أمه ومحيطها القريب، لكن القراءة الهادئة تفيد خصوصًا في تعزيز ارتباط الوالدين به وتهدئة الأم لا بوصفها أداة لرفع الذكاء.' },
    ],
    faqsEn: [
      { q: 'What is the most reliable step a family can take to support prenatal development?', a: 'Routine medical care, balanced nutrition, avoiding harmful exposures, and giving the mother consistent emotional and practical household support.' },
      { q: 'Does talking or reading to a fetus boost later intelligence?', a: 'Fetuses recognize the rhythm of maternal voice in late pregnancy, yet calm reading primarily nurtures parental bonding and maternal ease rather than guaranteeing higher IQ.' },
    ],
    refIds: ['REF-I-001', 'REF-P-005', 'REF-Q-001', 'REF-T-009', 'REF-P-006', 'REF-E-001', 'REF-P-008'],
  },

  'M04.B01.C01.S01.A02': {
    articleId: 'M04.B01.C01.S01.A02',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'المرحلة التأسيسية لتكون التعلق الآمن والثقة القاعدية وتنظيم الجهاز العصبي الانفعالي.',
      importanceEn: 'Foundational developmental phase for secure attachment, baseline trust, and co-regulated nervous system growth.',
      scopeAr: 'النمو الحسي الحركي واللغوي، نظرية التعلق وأنماطه، العناية النبوية والتربوية، التنظيم المشترك للانفعال، وتبديد خرافة إفساد الرضيع بالاستجابة.',
      scopeEn: 'Sensorimotor and language growth, attachment patterns, Prophetic tenderness toward infants, co-regulation, and dispelling spoiling myths.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع رئيسي تتفرع عنه آثار طويلة الأمد في الأمان العاطفي والصحة النفسية عبر العمر.',
      sizeRationaleEn: 'Major developmental milestone with lasting implications for emotional security and mental health across the lifespan.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'infancy_overview',
        headingAr: 'ملامح الرضاعة والطفولة المبكرة وبناء الثقة الأولى',
        headingEn: 'Contours of Infancy, Early Childhood, and First Trust',
        epistemicTag: 'I',
        bodyAr:
          'تمتد مرحلة الرضاعة والطفولة المبكرة من الميلاد حتى السنوات الأولى من العمر، وهي فترة استثنائية يتسارع فيها النمو الجسدي والحركي واللغوي بالتوازي مع تشكل البذرة الأولى لشعور الإنسان بالأمان في هذا العالم. فالمولود يدخل الحياة وهو شديد الاعتماد على من يرعاه، لا في غذائه ونظافته فحسب، بل في تهدئة جهازه العصبي غير الناضج وفك شفرة الإشارات الجسدية والانفعالية التي يعبر عنها بالبكاء والنظرة والحركة. ومن خلال الاستجابة الدافئة والمتسقة تدريجيًا، يكتسب الطفل قناعة ضمنية بأن العالم قابل للتوقع وأن احتياجاته محل احترام ورعاية، مما يؤسس للقدرة اللاحقة على الاستكشاف والهدوء وبناء العلاقات المتوازنة.\n\nولا يعني هذا الدور المحوري للسنوات الأولى أن أي قصور عابر في الطفولة يغلق أبواب النمو إلى الأبد؛ إذ يمتاز الدماغ البشري بمرونة نمائية عالية تسمح بالتعافي والتعويض عبر العلاقات الداعمة في المراحل التالية. لكن الفهم العلمي الرصين يبرز أن الوقاية الوجدانية في السنوات الأولى، وحماية الطفل من الإهمال المزمن والقسوة، واستقرار علاقة الوالدين أو مقدمي الرعاية، تمثل من أثمن الاستثمارات الإنسانية وأقلها كلفة مقارنة بمعالجة الجروح المتراكمة بعد اشتدادها.',
        bodyEn:
          'Infancy and early childhood span birth through the opening years of life, uniting rapid physical, motor, and linguistic gains with the earliest formation of a person sense of safety in the world. A newborn arrives deeply dependent on caregivers not only for feeding and hygiene but also for soothing an immature nervous system and interpreting cries, glances, and movements. Through warm, reasonably consistent responsiveness, the infant gradually builds an implicit sense that the world is predictable and that personal needs matter—grounding future exploration, calm, and trusting relationships.\n\nRecognizing the centrality of early years does not imply that an imperfect start seals a child fate forever; human neuroplasticity leaves real room for healing and growth through supportive relationships later on. Still, careful developmental evidence underscores that emotional steadiness in early life, protection from chronic neglect or harshness, and supportive caregiving arrangements rank among the most valuable and humane investments a family and community can offer.',
        citationIds: ['REF-I-001', 'REF-P-005'],
      },
      {
        key: 'prophetic_mercy_infants',
        headingAr: 'الرحمة النبوية والتكريم المبكر للرضيع في التراث الإسلامي',
        headingEn: 'Prophetic Tenderness and Early Care in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'حفل الهدي النبوي والتراث التربوي الإسلامي بمشاهد مشرقة ترسي أصل الرحمة الجسدية والوجدانية بالرضع وصغار الأطفال. ففي السنة الصحيحة شواهد معروفة على حمل الصغار وتقبيلهم وتخفيف الصلاة حين يُسمع بكاء الصبي رفقًا بأمه وبنفسية الطفل، وترك الصغار يمارسون حركتهم الطبيعية دون تعنيف أو تحقير. وفي الفقه والأدب الإسلامي اعتُبرت الرضاعة والنفقة والحضانة حقوقًا راسخة تكفل سلامة الجسد وسكينة النفس معًا. ويقدم هذا الميراث تصحيحًا واضحًا لبعض الأعراف الاجتماعية القاسية التي تظن أن الصلابة أو تجاهل البكاء يصنعان قوة مبكرة في الصغير؛ إذ تقوم القوة الحقيقية في التصور الإسلامي على الرحمة المتزنة التي تُشبع الحاجة إلى الأمان قبل تحميل الطفل مطالب الانضباط والتكليف.',
        bodyEn:
          'Prophetic guidance and classical Islamic pedagogy preserve vivid portraits of physical and emotional tenderness toward infants and toddlers. Authentic narrations describe carrying and kissing young children, shortening congregational prayer when a baby cried out of compassion for both child and mother, and accommodating natural toddler movement without humiliation or harshness. Within Islamic law and ethics, nursing, maintenance, and nurturing custody were framed as protected rights safeguarding both body and emotional calm. This heritage directly counters harsh cultural habits claiming that ignoring distress builds toughness; mature strength grows from reliable mercy long before a child can bear formal discipline or responsibility.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-009'],
      },
      {
        key: 'attachment_and_co_regulation',
        headingAr: 'التعلق والتنظيم الانفعالي المشترك وبداية التطور المعرفي',
        headingEn: 'Attachment, Co-Regulation, and Early Cognitive Growth',
        epistemicTag: 'P',
        bodyAr:
          'قدّمت أبحاث بولبي وأينسوورث إطارًا تجريبيًا دقيقًا لفهم كيف يبني الرضيع نموذجًا داخليًا عن نفسه وعن الآخرين من خلال حساسية مقدم الرعاية واستمرارية حضوره. فحين يُقابل الطفل باستجابة متعقلة ومحبّة عند الضيق، يتشكل غالبًا نمط تعلق آمن يمنحه قاعدة ينطلق منها لاستكشاف المحيط ويعود إليها للطمأنينة عند الخوف أو التعب. كما تتجلى في هذه المرحلة مهارات التنظيم الانفعالي المشترك؛ إذ لا يملك الرضيع أدوات داخلية جاهزة لتهدئة نوبات البكاء أو الإحباط، بل يستعير هدوءه من صوت الوالد ولمسته وإيقاع تنفسه قبل أن تترسخ لديه القدرة على التهدئة الذاتية بعد سنوات.\n\nوعلى الصعيد المعرفي تتوافق مشاهدات بياجيه للمرحلة الحسية الحركية مع حقيقة أن الطفل يتعلم عبر اللمس والحركة والتكرار وتجربة الأسباب والنتائج، في حين يضيف منظور فيجوتسكي بُعدًا اجتماعيًا حيويًا يوضح كيف تنمو اللغة والفهم عبر الحوار المبكر واللعب المشترك والإشارة المتبادلة إلى الأشياء. ومن ثم تمثل الأنشطة اليومية البسيطة كالغناء الهادئ والتسمية اللطيفة للأشياء وإتاحة مساحة آمنة للحركة بيئة معرفية أغنى كثيرًا من تعريض الرضيع للشاشات السريعة.',
        bodyEn:
          'Work by Bowlby and Ainsworth illuminated how infants build internal working models of self and others through caregiver sensitivity and consistency. When distress meets calm, reliable responsiveness, children typically develop secure attachment—using the caregiver as a safe haven during fear or fatigue and a secure base for active exploration. Equally vital is emotional co-regulation: infants lack ready-made internal brakes for overwhelming crying or frustration, borrowing steadiness from a parent voice, touch, and breathing long before self-soothing matures.\n\nCognitively, Piaget observations of sensorimotor learning affirm that toddlers construct understanding through movement, touch, repetition, and cause-and-effect play, while Vygotsky highlights the social channel through which language and symbolic meaning emerge via shared attention, pointing, and warm vocal exchange. Simple everyday interactions—naming objects, singing softly, responding to babbles, and offering safe floor space—provide vastly richer brain nourishment than rapid passive screen exposure.',
        citationIds: ['REF-E-001', 'REF-P-094', 'REF-P-013', 'REF-P-014'],
      },
      {
        key: 'debunking_spoiling_and_screens',
        headingAr: 'تفنيد خرافة إفساد الرضيع بالاحتضان ومخاطر الشاشات المبكرة',
        headingEn: 'Dispelling Spoiling Myths and Managing Early Screen Exposure',
        epistemicTag: 'P',
        bodyAr:
          'من أكثر المفاهيم المضللة شيوعًا تحذير الأمهات من الاستجابة لبكاء الرضيع أو حمله بحجة أن ذلك يعوّده الدلال والسيطرة. وتؤكد دراسات النمو المبكر أن الرضيع لا يملك قدرة معرفية على التلاعب الاجتماعي المتعمد في أشهره الأولى، وأن الاستجابة الرحيمة لاحتياجاته الفعلية تعزز شعوره بالأمان وتقلل نوبات البكاء المستمر لاحقًا بدل زيادتها. ومع نمو الطفل في العام الثاني والثالث تبدأ التربية التدريجية على الحدود اللطيفة والانتظار القصير المناسب لعمره، دون خلط بين إشباع الحاجة الوجدانية وبين غياب التوجيه.\n\nكما تشير الأدبيات المعاصرة إلى أن الإفراط في تعريض الأطفال الصغار للشاشات الإلكترونية يزاحم فرص اللعب الحركي والتفاعل البشري المباشر اللازمين لاكتساب اللغة والانتباه المستقر. فالتعلم في السنوات الأولى يحتاج إلى وجوه بشرية متفاعلة ترد على نظرة الطفل وصوته بإيقاع طبيعي، وليس إلى ومضات بصرية سريعة تعوّده الإثارة السلبية.',
        bodyEn:
          'One persistent myth warns parents not to comfort or hold a crying infant lest they spoil the baby or reward manipulation. Early developmental research clarifies that young infants lack the cognitive machinery for calculated manipulation; timely, compassionate care reduces chronic distress and fosters sturdier independence over time rather than fostering clinginess. As toddlers grow into the second and third years, gentle age-appropriate limits and brief waiting naturally join emotional responsiveness, distinguishing legitimate warmth from absent guidance.\n\nContemporary evidence likewise indicates that heavy screen exposure during early childhood displaces active physical play and responsive human back-and-forth essential for speech and steady attention. Young brains learn best from living faces that mirror feelings, answer sounds, and move at a humane pace rather than high-speed visual loops encouraging passive overstimulation.',
        citationIds: ['REF-P-094', 'REF-P-006'],
      },
      {
        key: 'supporting_caregivers',
        headingAr: 'رعاية القائمين على التربية وحماية صحة الأم النفسية',
        headingEn: 'Supporting Caregivers and Protecting Postpartum Wellbeing',
        epistemicTag: 'I',
        bodyAr:
          'لا ينفصل أمان الرضيع عن حال الأم ومقدمي الرعاية؛ فالسهر الطويل والوحدة الأسرية وضغوط العمل وتوقعات الكمال قد تستنزف طاقة الوالدين وتؤثر في قدرتهما على الهدوء والاستجابة. لذلك تدعو المقاربة الموسوعية المتوازنة إلى بناء شبكة دعم حقيقية حول الأسرة الشابة تتقاسم المهام العملية، وتتفهم طبيعة المرحلة دون لوم قاسٍ، وتسهل الوصول إلى الدعم النفسي والطبي عند ظهور علامات الإنهاك الشديد أو اكتئاب ما بعد الولادة. فحين يُرحم الراعي ويُسند، يجد الطفل حضورًا أكثر طمأنينة واستقرارًا دون استنزاف صامت يهدد البيت بأكمله.',
        bodyEn:
          'Infant security cannot be separated from the wellbeing of mothers and primary caregivers. Prolonged sleep deprivation, social isolation, financial strain, and perfectionist expectations quickly erode parental reserves and steadiness. A balanced framework therefore calls for practical community and extended-family networks surrounding young parents, normalizing realistic expectations without harsh criticism, and encouraging prompt medical or psychological support whenever severe exhaustion or postpartum depression surfaces. When caregivers themselves receive mercy and relief, infants inherit steadier presence and the whole household thrives.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الاستجابة السريعة لبكاء الرضيع في أشهره الأولى تفسده أو تعلمّه التلاعب.',
      'الاعتقاد بأن تشغيل البرامج التعليمية على الشاشة يعوّض التفاعل الصوتي والحوار المباشر مع الوالدين.',
      'إهمال الإرهاق النفسي والجسدي لدى الأم بعد الولادة بحجة أن التضحية الصامتة واجب مطلق.',
    ],
    misconceptionsEn: [
      'Assuming prompt comforting of a crying infant in the opening months spoils the baby or teaches manipulation.',
      'Believing educational videos can replace live human dialogue, eye contact, and play.',
      'Dismissing severe postpartum exhaustion or sadness as an expected silent sacrifice.',
    ],
    faqsAr: [
      { q: 'هل يعني التعلق الآمن أن يكون الوالد مثاليًا طوال الوقت؟', a: 'كلا؛ بل تكفي الاستجابة الدافئة والمتسقة أغلب الوقت مع الإصلاح الهادئ عند وقوع خطأ أو لحظة تعب، وهو ما يمنح الطفل ثقة مرنة وواقعية.' },
      { q: 'متى تظهر الحاجة إلى استشارة مختص في النمو المبكر؟', a: 'عند ملاحظة تأخر واضح ومستمر في التواصل البصري أو الاستجابة للأصوات أو اللغة أو الحركة مقارنة بالمدى العمر المعتاد، أو عند معاناة الأم من ضيق نفسي شديد بعد الولادة.' },
    ],
    faqsEn: [
      { q: 'Does secure attachment require flawless parenting every hour?', a: 'No; responsive warmth most of the time paired with calm repair after inevitable moments of stress builds sturdy, realistic trust.' },
      { q: 'When should families consult a specialist during early childhood?', a: 'When persistent delays appear in eye contact, vocal response, language, or movement, or when a caregiver experiences intense or lasting postpartum distress.' },
    ],
    refIds: ['REF-I-001', 'REF-P-005', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-E-001', 'REF-P-094', 'REF-P-013', 'REF-P-014', 'REF-P-006', 'REF-P-008'],
  },

  'M04.B01.C01.S01.A03': {
    articleId: 'M04.B01.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يرسم ملامح الطفولة بوصفها ساحة اتساع الخيال واكتساب المهارات الأساسية وتشكيل الهوية الاجتماعية الأولى.',
      importanceEn: 'Maps childhood as the formative arena of expanding imagination, foundational skills, and early social belonging.',
      scopeAr: 'النمو المعرفي واللغوي والاجتماعي، التوجيه التربوي النبوي، دور اللعب والاستكشاف، التعامل مع التنافس والمقارنات، والفروق الفردية بين الأطفال.',
      scopeEn: 'Cognitive, language, and social growth, Prophetic pedagogy, play and exploration, peer dynamics, and individual pacing differences.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مرحلة ممتدة ذات تعدد في الأبعاد المعرفية والوجدانية والأخلاقية والمدرسية.',
      sizeRationaleEn: 'Extended developmental stage combining cognitive, emotional, social, moral, and schooling transitions.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'childhood_scope',
        headingAr: 'الطفولة بوصفها طور التوسع اللغوي والخيال والانتماء',
        headingEn: 'Childhood as the Era of Language, Imagination, and Belonging',
        epistemicTag: 'I',
        bodyAr:
          'تمتد الطفولة الوسطى والباكرة بين سنوات الاستقلال الحركي الأولى وبدايات التمييز المنظم وما بعده، وفيها ينتقل الطفل من عالم البيت الضيق إلى دوائر أوسع تشمل الأقران والروضة والمدرسة والمحيط المجتمعي. وتتسم هذه المرحلة بفضول متقد وتفكير مجازي نشط ورغبة عميقة في تقليد الكبار واستكشاف معاني الأشياء حوله. وفيها يتعلم الصغير تدريجيًا كيف يصوغ حاجاته بالكلمات، وكيف ينتظر دوره ويشارك ألعابه، وكيف يوازن بين عفويته وبين القواعد البسيطة التي تحفظ حق الجميع.\n\nغير أن التناول التربوي الراشد للطفولة يحذر من النظر إليها مجرد جسر عابر نحو الكبار أو ساحة لسباق التحصيل المبكر. فالطفولة مرحلة ذات قيمة إنسانية مستقلة لها إيقاعها وحقوقها الخاصة في اللعب والخيال والأمان النفسي، وحرمان الطفل منها عبر الضغط الأكاديمي المفرط أو تحميله مسؤوليات تفوق طاقته يورث قلقًا مبكرًا ويضعف دافعيته الداخلية للتعلم في السنوات اللاحقة.',
        bodyEn:
          'Early and middle childhood bridge initial physical independence toward broader circles of peers, preschool, school, and neighborhood life. Children display vivid curiosity, active imaginative play, and eager imitation of admired adults as they puzzle out how objects, rules, and stories work. Gradually they learn to put feelings into words, take turns, share resources, and balance spontaneity with simple social boundaries that protect everyone fairness.\n\nMature pedagogy cautions against reducing childhood to a mere waiting room for adulthood or an early academic race. Childhood holds intrinsic human dignity with its own developmental rights to play, wonder, and emotional safety; robbing children of those spaces through relentless pressure or adult-sized burdens tends to breed premature anxiety and erode intrinsic curiosity long before secondary school arrives.',
        citationIds: ['REF-I-001', 'REF-P-013'],
      },
      {
        key: 'islamic_guidance_childhood',
        headingAr: 'المنهج النبوي والتربوي في تعليم الصغير ومراعاة إيقاعه',
        headingEn: 'Prophetic Pedagogy and Respect for Childhood Pacing',
        epistemicTag: 'T',
        bodyAr:
          'تعامل التوجيه النبوي مع الأطفال بلغة تجمع بين الرفق والوضوح وإدماج المعنى العملي في الموقف الحي. فعندما كان الطفل يخطئ في أدب المائدة أو الكلام، كان التعليم يأتي موجزًا وهادئًا دون توبيخ طويل أو فضيحة أمام الآخرين، مع منح الصغير كنية لطيفة أو مهمة صغيرة تنمي شعوره بالكرامة والمسؤولية. كما اعتنى المربون المسلمون كابن خلدون والغزالي بمراعاة التدرج في التعليم ومناسبة المادة لقدرات المتعلم، محذرين من الشدة المفرطة التي تنفر الطفل من العلم وتعلمه المراوغة والخوف بدل الصدق والمحبة. وهذه المبادئ تتسق بوضوح مع ما يقرره علم النفس التربوي المعاصر من أولوية العلاقة الآمنة على التلقين القسري.',
        bodyEn:
          'Prophetic guidance addressed children with calm clarity woven into everyday moments rather than lengthy scolding. When a youngster erred in table manners or speech, correction remained concise, gentle, and free of public shaming, often paired with affectionate nicknames or small duties strengthening dignity and belonging. Classical Muslim educators such as Al-Ghazali and Ibn Khaldun similarly emphasized gradualism and matching instruction to learner readiness, warning that harshness breeds fear, evasion, and dislike of knowledge rather than sincerity and mastery. Those principles harmonize closely with contemporary educational psychology placing relational safety ahead of coercive drilling.',
        citationIds: ['REF-S-001', 'REF-T-005', 'REF-T-014'],
      },
      {
        key: 'cognitive_social_milestones',
        headingAr: 'النمو المعرفي والاجتماعي وتفاعل البيئة مع الفروق الفردية',
        headingEn: 'Cognitive, Social Growth, and Respecting Individual Differences',
        epistemicTag: 'P',
        bodyAr:
          'في وصف بياجيه لتطور التفكير ينتقل الطفل تدريجيًا من الفهم المتمركز حول الذات والتمثيل الرمزي في اللعب الإيهامي إلى قدرات التصنيف والترتيب المنطقي المرتبط بالملموس. ويتوازى ذلك مع إبراز فيجوتسكي لأثر التفاعل الموجه مع الراشدين والأقران في توسيع منطقة النمو الممكنة للطفل، حيث ينجز مع الدعم الهادئ ما لا يقدر عليه وحده ثم يستبطن المهارة تدريجيًا. وفي الجانب الاجتماعي تزداد حساسية الطفل للانتماء والقبول والعدالة بين الأقران، ويبدأ ببناء صورة أولية عن كفاءته وقدراته.\n\nوتكشف الأبحاث عن تفاوت واسع وطبيعي بين الأطفال في سرعة النطق أو الهدوء الحركي أو الميول الفنية أو الاجتماعية. ومن ثم فإن المقارنة المستمرة بين الإخوة أو الزملاء تلحق ضررًا خفيًا بالثقة بالنفس وتؤجج الغيرة والعداوة، بينما يتيح تتبع تقدم الطفل مقارنة بذاته السابقة بيئة عادلة تشجعه على المثابرة والتعاون وتقبل نقاط القوة والتحدي.',
        bodyEn:
          'In Piaget developmental account, children advance from egocentric perspectives and symbolic pretend play toward concrete logical operations involving classification, fairness, and cause-and-effect reasoning. Vygotsky complements this picture by clarifying how guided interaction with adults and capable peers stretches a child zone of proximal development, turning supported practice into lasting independent skill. Socially, belonging, peer acceptance, and perceived fairness grow steadily sharper as children form early self-concepts around competence.\n\nResearch also underscores wide normal variation in speech timing, motor energy, artistic interests, and sociability. Constant comparisons between siblings or classmates quietly erode self-worth and ignite jealousy, whereas tracking a child progress against their own earlier baseline builds fair encouragement, persistence, and generous teamwork.',
        citationIds: ['REF-P-013', 'REF-P-014', 'REF-P-006'],
      },
      {
        key: 'play_and_emotional_regulation',
        headingAr: 'قيمة اللعب الحر ومرافقة الطفل في ضبط المشاعر القوية',
        headingEn: 'Value of Free Play and Coaching Big Emotions',
        epistemicTag: 'P',
        bodyAr:
          'لا يعد اللعب ترفًا يُؤجل لما بعد إتمام الواجبات، بل هو اللغة الطبيعية التي يختبر بها الطفل الأدوار الاجتماعية ويعالج مخاوفه ويطور المرونة التنفيذية وحل المشكلات. كما تشهد الطفولة نوبات انفعالية مفهومة كالغضب أو الغيرة أو التذمر عند الإحباط، وتلعب مرافقة الكبار دورًا جوهريًا في تسمية الشعور وتفهمه مع وضع حدود واضحة للسلوك غير المقبول. فمقولة أن الغضب مفهوم لكن الضرب غير مسموح تعلّم الطفل التمييز بين مشروعية الشعور ومسؤولية التصرف، وهو حجر أساس لصحته النفسية ومهاراته الاجتماعية في المستقبل.',
        bodyEn:
          'Play is never mere luxury left over after worksheets; it serves as childhood primary workshop for testing social roles, processing worries, building executive flexibility, and practicing negotiation. Childhood also features understandable emotional storms—frustration, jealousy, or disappointment—where steady adult coaching names the feeling with empathy while holding clear limits on behavior. Distinguishing accepted emotion from unacceptable action—communicating that anger is allowed while hitting is not—lays a durable foundation for emotional literacy and future self-regulation.',
        citationIds: ['REF-P-014', 'REF-E-001'],
      },
      {
        key: 'home_school_collaboration',
        headingAr: 'الروتين المتوازن وحماية الطفولة من القسوة الرقمية والاجتماعية',
        headingEn: 'Balanced Routines and Protecting Children from Digital and Social Harm',
        epistemicTag: 'I',
        bodyAr:
          'يزدهر الطفل حين يجتمع له روتين يومي واضح يضمن نومًا كافيًا وتغذية متزنة ومساحات للحركة في الهواء الطلق واللقاء الآمن بالأقران، مع شراكة هادئة بين البيت والمدرسة تمنع التضارب في التوقعات والأساليب. كما تقتضي أمانة العصر وضع حدود عمرية واعية لاستخدام الأجهزة الرقمية ومنصات الفيديو، وحماية الصغار من المحتوى المخيف أو المقارنات الاستهلاكية والسخرية اللفظية سواء في الواقع أو عبر الأصدقاء. فحين يُحاط الطفل بمناخ يحترم براءته ويوفر له قدوات صادقة متزنة، تنمو شخصيته على الثقة بالله ثم بالنفس وبالمجتمع المحيط.',
        bodyEn:
          'Children flourish within steady daily routines providing ample sleep, nourishing meals, outdoor movement, and safe peer contact, backed by respectful communication between home and school so expectations stay aligned. Modern stewardship likewise requires thoughtful age boundaries around digital devices and video platforms, shielding young minds from frightening content, consumer comparisons, and verbal ridicule among peers. Protected by truthful, calm role models, children grow with healthy confidence in God, themselves, and the community around them.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الهدوء المبالغ فيه والخوف وبين حسن التربية والانضباط.',
      'مقارنة الطفل بإخوته وأقرانه بحجة تحفيزه على التفوق والمنافسة.',
      'تضييق مساحات اللعب الحر واستبدالها بحفظ مبكر مرهق يفوق النضج النمائي.',
    ],
    misconceptionsEn: [
      'Mistaking fearful silence for genuine respect and healthy discipline.',
      'Comparing a child against siblings or classmates as a supposed motivator.',
      'Crowding out free play in favor of premature academic drills exceeding developmental readiness.',
    ],
    faqsAr: [
      { q: 'كيف يتصرف الأهل مع الخلافات المتكررة بين الأطفال؟', a: 'الاستماع المتوازن دون انحياز متعجل، ومنع الأذى الجسدي أو اللفظي فورًا، ثم تدريبهم تدريجيًا على التعبير عن الحاجة والتفاوض وحل المشكلة.' },
      { q: 'هل يؤثر اختلاف سرعة القراءة أو الكلام بين طفلين في ذكائهما المستقبلي؟', a: 'غالبًا ما يعكس الفروق الطبيعية في وتيرة النضج، ولكن إذا استمر التأخر بصورة لافتة أو أعاق التواصل والتعلم فيُنصح بتقييم تربوي أو نمائي متخصص.' },
    ],
    faqsEn: [
      { q: 'How should parents handle frequent sibling or peer conflicts?', a: 'Listen evenly without rushing to label a villain, stop physical or verbal harm immediately, and steadily coach children to state needs and negotiate solutions.' },
      { q: 'Does a difference in early reading or speech pace predict lower intelligence?', a: 'Usually it reflects normal variation in developmental timing, though persistent delays hindering communication or learning warrant a professional assessment.' },
    ],
    refIds: ['REF-I-001', 'REF-P-013', 'REF-S-001', 'REF-T-005', 'REF-T-014', 'REF-P-014', 'REF-P-006', 'REF-E-001', 'REF-P-017'],
  },

  'M04.B01.C01.S01.A04': {
    articleId: 'M04.B01.C01.S01.A04',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجسر الفهم بين التدرج الفقهي لسن التمييز وبين معطيات النمو المعرفي والوجداني والأخلاقي قبل البلوغ.',
      importanceEn: 'Bridges classical Islamic discernment concepts with cognitive, emotional, and moral development prior to puberty.',
      scopeAr: 'مفهوم التمييز والتدرج في المسؤولية، نمو التفكير المنطقي والضمير، التدريب العملي الرفيق على العبادة والأدب، ومراعاة الفروق الفردية دون قسر.',
      scopeEn: 'Concept of discernment and graduated responsibility, logical and moral growth, gentle habit formation, and respecting individual readiness.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي دقيق يوضح المرحلة الانتقالية بين الطفولة غير المكلّفة والمراهقة.',
      sizeRationaleEn: 'Focused transitional subtopic bridging early childhood and adolescence.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'concept_of_discernment',
        headingAr: 'معنى مرحلة التمييز بوصفها جسرًا بين الطفولة والمسؤولية',
        headingEn: 'Meaning of Discernment as a Bridge to Responsibility',
        epistemicTag: 'I',
        bodyAr:
          'تمثل مرحلة التمييز طورًا نمائيًا بالغ الأهمية تتبدل فيه علاقة الطفل بالمعنى والقواعد والواقع الاجتماعي. فبعد أن كان يتلقى التعليمات بوصفها أوامر خارجية مرتبطة بالثواب أو التجنب العاجل، يبدأ الآن بإدراك الفارق بين الصدق والكذب، وبين النفع والضرر، وبين حقه وحق الآخرين، وبين المقصود وغير المقصود في السلوك. ولا يحدث هذا التحول في يوم عيد ميلاد محدد فجأة، بل يتدرج عبر سنوات الطفولة الوسطى بالتوازي مع نضج اللغة والذاكرة العاملة والقدرة على التخطيط البسيط. ويسمح فهم هذه المرحلة للأسرة والمدرسة ببناء جسور متزنة نحو الاعتماد على النفس من دون استعجال التكليف الكامل أو إطالة التغافل عن تهيئة الإرادة.',
        bodyEn:
          'The age of discernment marks a pivotal transition in how a child relates to meaning, rules, and social reality. Moving past instructions treated merely as external commands tied to immediate praise or reprimand, the youngster begins recognizing distinctions between truth and falsehood, benefit and harm, personal rights and others rights, and accidental slips versus deliberate choices. Rather than flipping on at one fixed birthday, discernment unfolds gradually alongside stronger language, working memory, and basic planning. Understanding this bridge lets families and schools nurture responsibility steadily without imposing adult burdens too early or neglecting gentle readiness training.',
        citationIds: ['REF-I-001', 'REF-P-013'],
      },
      {
        key: 'fiqh_and_gradual_training',
        headingAr: 'التدرج التربوي في التصور الإسلامي ومقاصد الرفق قبل التكليف',
        headingEn: 'Graduated Training in Islamic Jurisprudence and Mercy Before Accountability',
        epistemicTag: 'T',
        bodyAr:
          'حفظ الفقه الإسلامي للطفل المميّز منزلة دقيقة تجمع بين التدريب المبكر على الفضائل والعبادات وبين بقاء الإثم والتكليف الكامل مرفوعًا حتى البلوغ. وفي التوجيه النبوي الشهير بتعليم الصلاة في السابعة ومراعاة المتابعة المتزنة في العاشرة دلالة واضحة على مبدأ التدرج الزمني الطويل الذي يمنح الطفل سنوات كاملة للتعود والارتياح النفسي قبل المحاسبة. وقد أكد العلماء والأصوليون كالشاطبي أن التشريع يراعي استطاعة المكلف ومصالحه وتدرجه الفطري، فلا يُقصد بالتربية المبكرة إكراه القلوب على نفور من العبادة أو إقامة الخوف مكان المحبة، بل بناء ألفة داخلية هادئة تُعين الناشئ حين يبلغ سن الرشد الشرعي.',
        bodyEn:
          'Classical Islamic jurisprudence assigns the discerning child a careful status combining early habit-building in virtue and worship while withholding full legal sin and moral liability until puberty. The well-known Prophetic timeline encouraging gentle introduction to prayer at seven and consistent guidance by ten illustrates a long, patient apprenticeship spanning years so familiarity grows naturally before accountability arrives. Legal theorists such as Al-Shatibi stressed that divine law honors capacity and gradual human development; early religious training aims to nurture warmth and belonging rather than driving young hearts into resentment through fear or harsh coercion.',
        citationIds: ['REF-S-001', 'REF-T-009'],
      },
      {
        key: 'cognitive_and_conscience_shift',
        headingAr: 'تطور المنطق الملموس وبداية تشكل الضمير الداخلي',
        headingEn: 'Concrete Logical Reasoning and Early Conscience Formation',
        epistemicTag: 'P',
        bodyAr:
          'تتقاطع مرحلة التمييز معرفيًا مع ما تصفه بحوث النمو بالتفكير العملي المنظم، حيث يصبح الطفل أقدر على تتبع النتائج، وفهم القواعد المتفق عليها في اللعب، وتذكر التعليمات متعددة الخطوات بمساعدة الذاكرة العاملة المتطورة. كما تنمو لديه القدرة على التعاطف وتخيل أثر فعله في مشاعر زميله أو أخيه، فينشأ الضمير الداخلي من مجرد الخوف من العقاب نحو الإحساس بالعدل والحياء والصدق. وتؤدي القدوة الأسرية دورًا مضاعفًا في هذه السن لأن الطفل المميّز يراقب بدقة شديدة الفجوة بين ما يقوله الكبار وما يفعلونه، ويستمد معياره الأخلاقي من اتساق السلوك أمامه أكثر من طول المواعظ.',
        bodyEn:
          'Cognitively, discernment aligns with concrete operational reasoning: children grow better at anticipating consequences, respecting shared game rules, and following multi-step instructions supported by expanding working memory. Perspective-taking likewise matures, enabling youngsters to imagine how their choices affect a sibling or classmate, shifting conscience from simple fear of punishment toward fairness, empathy, and honesty. Household modeling carries doubled weight during these years because discerning children notice gaps between adult speeches and adult actions immediately, absorbing moral standards from lived consistency far more than lectures.',
        citationIds: ['REF-P-013', 'REF-P-096', 'REF-P-017'],
      },
      {
        key: 'practical_responsibility',
        headingAr: 'تمارين عملية على الاختيار وتحمل المسؤولية في البيت والمدرسة',
        headingEn: 'Practical Exercises in Choice and Age-Appropriate Responsibility',
        epistemicTag: 'I',
        bodyAr:
          'يمكن استثمار هذه المرحلة بأسلوب رحيم عبر إسناد مهام يومية صغيرة واضحة النتائج كترتيب المكان الخاص، والمحافظة على الأدوات المدرسية، والمشاركة في مساعدة أحد أفراد الأسرة، وتدريب الطفل على إدارة مصروف يسير يعلّمه معنى الادخار والأولويات والعطاء. ومن الحكمة إشراكه في خيارات محدودة وآمنة تتناسب مع عمره، مع مناقشة نتائج اختياره دون سخرية عند الخطأ. فالمعيار الناجح ليس انعدام الأخطاء بل تحولها إلى فرص تعلم هادئة تبني ثقة الطفل بقدرته على التراجع عن الخطأ وتصحيح المسار.',
        bodyEn:
          'Families and educators can honor discernment gently through small, tangible responsibilities—tidying personal belongings, caring for school supplies, helping a relative, or managing a modest allowance that teaches saving, priorities, and generosity. Offering limited safe choices and calmly reviewing outcomes lets children rehearse judgment without harsh mockery when mistakes happen. Success in these years never means flawless execution; it means turning honest slips into calm learning moments that foster trust in one ability to apologize, adjust, and grow.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
      {
        key: 'pitfalls_and_care',
        headingAr: 'تجنب القسوة اللفظية والتوقعات المثالية المرهقة',
        headingEn: 'Avoiding Harsh Labeling and Perfectionist Expectations',
        epistemicTag: 'I',
        bodyAr:
          'من أبرز أخطاء التربية في سن التمييز معاملة الطفل أحيانًا كراشد كامل عند الغضب ثم تهميش رأيه كطفل صغير عند الحوار، مما يربك شعوره بالثقة والاتساق. كذلك تضر الوصوم السلبية المتكررة مثل وصفه بالكسول أو الكذاب بتشكل هويته النفسية؛ فالتقويم الصائب ينقد الفعل المحدد ويفصل بينه وبين قيمة الإنسان. كما ينبغي الانتباه لمؤشرات القلق المدرسي أو التراجع الاجتماعي أو الصداع المتكرر المرتبط بالضغط، فالمبادرة بالفهم والتعديل المبكر تحمي انتقال الطفل إلى المراهقة بروح متصالحة ومستقرة.',
        bodyEn:
          'A frequent parenting pitfall during discernment involves scolding a child as a full adult during conflict while dismissing their voice as merely childish during calm dialogue, creating confusing inconsistency. Repeating negative labels such as lazy or liar also cuts deeply into emerging identity; wise feedback targets a specific behavior while keeping personal dignity intact. Watching gently for school anxiety, social withdrawal, or stress-linked complaints allows timely adjustments that protect a steadier crossing into adolescence.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن سن التمييز يوجب محاسبة الطفل محاسبة الراشد الكامل على كل تقصير.',
      'استخدام التخويف الشديد لغرس الصلاة أو الأمانة ظنًا أنه يضمن الثبات.',
      'إطلاق صفات سلبية ثابتة على الطفل عند خطأ عارض كالصدق المتعثر أو النسيان.',
    ],
    misconceptionsEn: [
      'Assuming discernment justifies holding a child to full adult accountability for every slip.',
      'Relying on harsh intimidation to instill prayer or honesty.',
      'Attaching permanent negative labels to a child over occasional forgetfulness or mistakes.',
    ],
    faqsAr: [
      { q: 'كيف نعرف أن الطفل دخل فعلًا في طور التمييز؟', a: 'يظهر ذلك تدريجيًا حين يستطيع التعبير الواضح عن السبب والنتيجة، والتفريق بين الخطأ العارض والمتعمد، واستيعاب قواعد اللعب والتعامل مع الآخرين.' },
      { q: 'ما أنسب أسلوب لتصحيح كذب الطفل في هذه المرحلة؟', a: 'البحث الهادئ عن سبب الخوف الذي دفعه لإخفاء الحقيقة، وطمأنته بأن الصدق يُستقبل بمساعدة وتقويم لا بعنف، وتجسيد الأمانة في سلوك الكبار اليومي.' },
    ],
    faqsEn: [
      { q: 'How can parents tell a child is entering discernment?', a: 'It emerges gradually when children connect actions with consequences, distinguish accidental slips from intentional harm, and grasp shared rules of fairness.' },
      { q: 'What works best when a discerning child tells a lie?', a: 'Calmly explore whether fear triggered concealment, reassure the child that honesty meets guidance rather than harshness, and model truthfulness consistently.' },
    ],
    refIds: ['REF-I-001', 'REF-P-013', 'REF-S-001', 'REF-T-009', 'REF-P-096', 'REF-P-017', 'REF-P-014', 'REF-P-008'],
  },

  'M04.B01.C01.S01.A05': {
    articleId: 'M04.B01.C01.S01.A05',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يتناول أحد أكثر مفاصل الحياة الإنسانية تحولًا بين البلوغ الجسدي والنضج العصبي وبناء الهوية والقيم.',
      importanceEn: 'Addresses one of the most consequential transitions linking puberty, brain maturation, identity, and value formation.',
      scopeAr: 'التحولات الهرمونية والعصبية، بناء الهوية والاستقلال المتوازن، الرشد الأخلاقي والروحي في الإسلام، دور الأقران والشاشات، وعلامات الخطر التي تستدعي الدعم.',
      scopeEn: 'Hormonal and neural remodeling, identity and balanced autonomy, Islamic moral agency, peer and digital contexts, and warning signs.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مرحلة مفصلية متعددة التحديات النفسية والأسرية والرقمية والشرعية.',
      sizeRationaleEn: 'Major transitional stage encompassing neurodevelopmental, family, digital, and moral dimensions.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'adolescence_reframed',
        headingAr: 'إعادة قراءة المراهقة بوصفها مرحلة بناء لا أزمة حتمية',
        headingEn: 'Reframing Adolescence as Construction Rather Than Inevitable Crisis',
        epistemicTag: 'I',
        bodyAr:
          'غالبًا ما تُقدَّم المراهقة في الخطاب الشعبي بوصفها عاصفة تمرد محتومة أو فترة ضياع يتعين انتظار زوالها بصبر مرير. غير أن الأدبيات النفسية الحديثة ترى فيها مرحلة نمو ثرية وبناءة تتسع فيها القدرة على التفكير المجرد، ويتبلور البحث عن الهوية والمعنى، وتتصاعد الطاقة نحو الإبداع والمروءة والمساهمة في العالم. نعم، قد تزداد فيها الحساسية الانفعالية وتشتد الحاجة إلى الخصوصية والتفاوض مع الحدود الأسرية، لكن ذلك يعكس عملًا نمائيًا طبيعيًا لإعادة تشكيل العلاقة بين الذات والوالدين، وليس بالضرورة عداءً أو انحرافًا أخلاقيًا.\n\nوتؤكد المقاربة الموسوعية أن معظم المراهقين يعبرون هذه السنوات بسلام حين يجمع المحيط الأسري بين ثلاثة مقومات: دفء وجداني ثابت يشعرهم بأنهم محبوبون لذواتهم، وحدود أخلاقية وعملية واضحة تحمي سلامتهم، وفرص حقيقية للحوار والمشاركة في القرارات المتناسبة مع نضجهم.',
        bodyEn:
          'Popular speech routinely frames adolescence as an unavoidable storm of rebellion to be endured until it passes. Contemporary developmental research instead portrays it as a vital season of construction marked by expanding abstract reasoning, active identity exploration, and surging energy for creativity, fairness, and purposeful contribution. Emotional intensity, desires for privacy, and questioning of family rules certainly rise—yet these patterns usually signal healthy renegotiation of autonomy rather than moral hostility or inevitable crisis.\n\nMost adolescents navigate these years steadily when home life brings together three anchors: reliable emotional warmth affirming inherent worth, clear and reasonable safety boundaries, and genuine voice in age-appropriate decisions and dialogue.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
      {
        key: 'islamic_youth_honor',
        headingAr: 'الفتوة والمسؤولية والأمانة الأخلاقية في التصور الإسلامي',
        headingEn: 'Youth, Moral Agency, and Dignity in Islamic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'في التصور الإسلامي يتزامن البلوغ مع انتقال الإنسان إلى مقام التكليف والمسؤولية، وهي رسالة تكريم وثقة قبل أن تكون قائمة قيود. فقد احتفت السيرة النبوية والقرآن الكريم بنماذج مضيئة للفتيان والفتيات الذين حملوا الأمانة والوعي والمبادرة بصدق وشجاعة، ومنحتهم القيادة والمشاركة والثقة في مهام حقيقية تتجاوز اللعب والتبعية السلبية. وفي الوقت نفسه يربي القرآن الوالدين على حفظ كرامة المراهق والإنصات إليه عند الاختلاف، والتمييز بين التوجيه الحكيم وبين الملاحقة القسرية التي تدفع إلى النفاق الاجتماعي أو الكبت. وهكذا تتحول مرحلة الشباب المبكر إلى مدرسة للمروءة وضبط النفس والعفة الواعية لا ساحة للقمع أو السخرية.',
        bodyEn:
          'In Islamic understanding, puberty inaugurates moral accountability—a marker of dignity and trust before a checklist of restrictions. The Quran and Prophetic biography honor thoughtful young men and women entrusted with real service, leadership, and principled courage rather than relegated to passive silence. Equally, Islamic ethical wisdom guides parents to protect adolescent dignity, listen patiently through disagreement, and distinguish steady counsel from intrusive policing that risks breeding secrecy or resentment. Framed this way, early youth becomes a school for integrity, chivalry, and mindful self-restraint rather than humiliation.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008'],
      },
      {
        key: 'brain_remodeling_and_peers',
        headingAr: 'إعادة تنظيم الدماغ وتفسير الحساسية تجاه المكافأة والأقران',
        headingEn: 'Brain Remodeling and Heightened Reward and Peer Sensitivity',
        epistemicTag: 'P',
        bodyAr:
          'يوضح علم الأعصاب المعرفي والنّمائي أن الدماغ في المراهقة يمر بعملية إعادة بناء عميقة تستمر حتى منتصف العشرينيات. وفي هذه الفترة تنشط الدوائر الحوفية المسؤولة عن الاستثارة العاطفية والمكافأة والقبول الاجتماعي بوتيرة أسرع من استكمال نضج القشرة الجبهية الأمامية المسؤولة عن التخطيط بعيد المدى وكبح الاندفاع وتقدير المخاطر المركبة. ويفسر هذا التفاوت التوقيتي جانبًا كبيرًا من تسرع بعض القرارات عند الوجود وسط الأقران، كما يفسر في المقابل قوة الدافعية للتعلم والإقدام حين تُوجَّه إلى أنشطة هادفة ورياضات وخدمة مجتمعية.\n\nوتؤكد أبحاث النوم أن الساعة البيولوجية للمراهق تميل فطريًا إلى تأخر طفيف في وقت النعاس، وأن الحرمان المزمن من النوم يضاعف التقلب المزاجي وضعف التركيز والاندفاع، مما يجعل تنظيم النوم ليلًا ومراجعة ضغوط المنبهات والشاشات تدخلًا نفسيًا عمليًا لا مجرد نصيحة صحية عامة.',
        bodyEn:
          'Cognitive and developmental neuroscience shows that the adolescent brain undergoes extensive remodeling extending into the mid-twenties. Limbic circuitry driving emotional salience, reward seeking, and sensitivity to peer belonging matures earlier than prefrontal networks supporting long-horizon planning, impulse modulation, and weighing complex risks. This developmental timing gap helps explain why risky choices spike in peer company while simultaneously powering high capacity for bold learning, creativity, and community service when channeled well.\n\nSleep research adds another practical pillar: circadian rhythms naturally shift slightly later during puberty, and chronic sleep loss sharply heightens irritability, impulsivity, and concentration troubles. Protecting consistent rest and moderating late-night screens therefore acts as genuine emotional regulation rather than routine hygiene advice.',
        citationIds: ['REF-P-005', 'REF-P-004'],
      },
      {
        key: 'digital_culture_and_identity',
        headingAr: 'بناء الهوية وسط ضغوط المقارنة الرقمية والتنمر',
        headingEn: 'Identity Formation Amid Digital Comparisons and Peer Pressure',
        epistemicTag: 'P',
        bodyAr:
          'يتشكل وعي المراهق المعاصر في فضاء مزدوج يجمع بين الأسرة والمدرسة من جهة وبين منصات رقمية شديدة التسارع والتسليع من جهة أخرى. وتعرّض هذه المنصات الناشئ لتيار متواصل من صور النجاح والشكل المثالي المصطنعة، مما يرفع احتمالات عدم الرضا عن الجسد والمقارنة القاسية والقلق الاجتماعي، فضلًا عن مخاطر التنمر الإلكتروني والاستغلال الرقمي. ولذلك يحتاج المراهق إلى صحبة حوارية تعلّمه نقد المحتوى بذكاء بدل الاكتفاء بمصادرة الهاتف دون تفسير، وإلى انتماء واقعي في أسرة ونادٍ ومجتمع يقدر جهوده وقيمه الحقيقية بعيدًا عن عدد الإعجابات.',
        bodyEn:
          'Today adolescents build identity across dual worlds: family and school alongside rapid, commercialized digital platforms. Constant streams of curated perfection heighten body dissatisfaction, harsh social comparison, and performance anxiety, alongside risks of cyberbullying and online exploitation. Young people therefore need calm conversational guidance teaching critical media literacy rather than blunt confiscation without explanation, anchored by offline belonging in families, sports, crafts, and service communities that measure worth by character rather than algorithmic applause.',
        citationIds: ['REF-P-017', 'REF-P-006'],
      },
      {
        key: 'communication_and_warning_signs',
        headingAr: 'مفاتيح الحوار الهادئ ومؤشرات الاحتياج إلى الدعم المتخصص',
        headingEn: 'Keys to Respectful Dialogue and Signs Warranting Support',
        epistemicTag: 'I',
        bodyAr:
          'ينجح تواصل الوالدين مع المراهق حين يغلب عليه الإنصات الهادئ والأسئلة المفتوحة وإظهار الاحترام لوجهة نظره حتى عند اختلاف الموقف. فالسؤال عن رأيه قبل تقديم النصيحة يخفف الدفاعية ويحافظ على قناة الثقة مفتوحة عند المآزق الحقيقية. وفي المقابل تستدعي بعض المؤشرات انتباهًا مبكرًا واستشارة مختص نفسي أو طبي دون وصم أو تأجيل، مثل العزلة الشديدة والممتدة، والانحدار الحاد في النوم أو الشهية أو الأداء الدراسي، وفقدان الاهتمام بكل ما كان يسعده، أو التلميح إلى إيذاء النفس أو اليأس من الحياة. وتبقى الحماية الأولى للمراهق هي يقينه بأن بيته ملاذ رحيم يتسع لتعثره ويسنده للنهوض من جديد.',
        bodyEn:
          'Parent-teen dialogue thrives on patient listening, open questions, and visible respect even amid firm disagreement. Inviting a young person perspective before offering advice lowers defensiveness and keeps lines of trust open when genuine dilemmas hit. At the same time, certain signals call for prompt, non-stigmatizing professional consultation: severe prolonged withdrawal, sharp shifts in sleep, appetite, or schooling, loss of pleasure across favorite activities, or any expression of hopelessness or self-harm. Above all, the strongest safeguard remains a teen certainty that home stays a steady refuge big enough for setbacks and committed to helping them rise again.',
        citationIds: ['REF-I-001', 'REF-P-008', 'REF-E-002'],
      },
    ],
    misconceptionsAr: [
      'اعتبار كل نقاش فكري أو رغبة في الخصوصية تمردًا عدائيًا أو قلة احترام.',
      'الظن بأن تشديد المراقبة والقمع وحدهما يحميان المراهق في الفضاء الرقمي.',
      'اختزال الحزن المستمر أو الانسحاب الاجتماعي في وصفه مجرد دلع ومزاجية عابرة.',
    ],
    misconceptionsEn: [
      'Treating every thoughtful question or desire for privacy as hostile rebellion.',
      'Assuming stricter policing alone keeps adolescents safe in digital spaces.',
      'Dismissing persistent sadness or social withdrawal as ordinary teen moodiness.',
    ],
    faqsAr: [
      { q: 'كيف نوازن بين منح المراهق مساحة خصوصية وبين حمايته؟', a: 'بالاتفاق الواضح المسبق على قواعد السلامة والوقت والشفافية، مع احترام مساحته الشخصية اليومية وتفعيل الحوار بدل التجسس الصامت الذي يهدم الثقة.' },
      { q: 'ماذا نفعل إذا رفض المراهق التحدث إلينا؟', a: 'الاستمرار في إظهار الود الهادئ دون إلحاح أو استجواب، وإتاحة لحظات غير رسمية كالمشي أو ركوب السيارة، والاستعانة بقدوة راشدة يثق بها عند الحاجة.' },
    ],
    faqsEn: [
      { q: 'How do families balance adolescent privacy with genuine safety?', a: 'Establish transparent, mutually understood safety boundaries around routines and devices while honoring everyday privacy and prioritizing dialogue over covert surveillance.' },
      { q: 'What helps when a teenager shuts down and refuses to talk?', a: 'Maintain warm, low-pressure presence without interrogating, share casual moments like walks or drives, and welcome trusted mentors when appropriate.' },
    ],
    refIds: ['REF-I-001', 'REF-P-006', 'REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-P-005', 'REF-P-004', 'REF-P-017', 'REF-P-008', 'REF-E-002'],
  },
};
