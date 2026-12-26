import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 13 — Volume IV, Book 1 (M04.B01): النمو الإنساني
 * (Human Development)
 *
 * All 10 immutable topics:
 *   - Chapter C01 (Core Lifespan): A01–A09
 *   - Chapter C02 (Psychology of Aging & Dignified Elder Life): A01
 *
 * Strict epistemic and stylistic standards:
 *   - Pure Arabic prose (RTL, Arabic-Indic numerals, zero Latin tokens, zero raw IDs/tags).
 *   - Independent idiomatic English prose (LTR, zero Arabic leaks).
 *   - Developmental theories presented as flexible frameworks, not rigid universal dogma.
 *   - No fabricated verses, hadith numbers, studies, or print pages.
 *   - Internal editorial publication only; human specialist review remains NOT STARTED.
 */
export const AUTHORED_M04_B01: Record<string, FullArticleContent> = {
  'M04.B01.C01.S01.A01': {
    articleId: 'M04.B01.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-032', 'WRK-035', 'WRK-036', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة عشرة (دراسة تحليلية): يجمع بين التأصيل القرآني للخلق والتكريم وبين أدلة الصحة النفسية والجسدية للأم والجنين مع التفريق الصريح بين الارتباط والسببية.',
    editorialNoteEn:
      'Phase 13 authoring (analytical study): integrates Quranic reflection on creation with maternal-fetal health evidence while clearly separating correlation from causation.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية ونفسية وشرعية بشرية مستقلة حول الضغوط النفسية أثناء الحمل وحدود التفسير العلمي للآيات',
    ],
    openVerificationItemsEn: [
      'Independent human medical, psychological, and Sharia reviews on prenatal stress and scriptural interpretation boundaries',
    ],
    sections: [
      {
        key: 'scriptural_frame',
        headingAr: 'بداية الخلق بين العناية الإلهية وحدود الاستدلال العلمي',
        headingEn: 'The Beginning of Creation Between Divine Care and Scientific Bounds',
        epistemicTag: 'Q',
        bodyAr:
          'لا تبدأ حكاية الإنسان مع صرخة الميلاد الأولى، بل تسبقها أشهر من التكوّن الصامت داخل رحمٍ هيّأه الله لحفظ الكائن الأضعف حتى يستعد للحياة. وقد صوّر القرآن الكريم هذا الانتقال المتدرّج في سورة المؤمنون (الآيات ١٢–١٤) وسورة الزمر (الآية ٦) بوصفه مسيرةً من الإتقان والتكريم والعناية، تذكّر الإنسان بأصله المتواضع وبقيمة الحياة البشرية منذ نشأتها.\n\nويقتضي الأمان العلمي والمنهجي هنا فصلًا واضحًا: فنصّ الآية يقرّر حقيقة التدرّج والخلق المحكم لإيقاظ الوعي والرحمة والامتنان، بينما تختص علوم الأجنة والأعصاب برصد الآليات الحيوية الدقيقة عبر القياس والتجربة. ولا يجوز تحميل الآيات تفاصيل مختبرية متغيّرة ولا اختزال الرعاية الصحية في الاكتفاء بالمعاني الروحية وحدها.',
        bodyEn:
          'A human story does not begin with the first cry at birth; it unfolds across months of quiet formation inside a womb designed to shelter life at its most vulnerable. The Quran reflects on this gradual unfolding in Surah al-Mu’minun (23:12–14) and Surah al-Zumar (39:6), inviting humility, gratitude, and reverence for human life from its earliest moments.\n\nMethodological honesty requires keeping two layers distinct: scripture anchors meaning, dignity, and gradual design, whereas embryology and neuroscience investigate biological mechanisms through measurement and replication. Sound scholarship neither forces shifting laboratory hypotheses onto sacred text nor substitutes spiritual sentiment for medical prenatal care.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010'],
      },
      {
        key: 'maternal_environment',
        headingAr: 'بيئة الرحم وصحة الأم: رعاية متكاملة لا لومٌ فردي',
        headingEn: 'The Prenatal Environment and Maternal Well-Being: Care Without Blame',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث علوم الأعصاب المعرفية والصحة النمائية أن نمو الجهاز العصبي الجنيني يتأثر بسلامة البيئة الجسدية والانفعالية المحيطة بالأم، كالتغذية المتوازنة، والنوم الكافي، وتجنّب السموم والتدخين والأدوية غير الموصوفة طبيًا، ومستويات التوتر الشديد الممتد دون مساندة. غير أن منهجية البحث العلمي تفرض دقةً عالية عند قراءة هذه النتائج: فمعظم الدراسات حول الضغوط النفسية أثناء الحمل ترصد علاقات ارتباطية لا سببية حتمية، إذ تتداخل فيها عوامل الدخل والبيئة والصحة العامة والوراثة.\n\nوعمليًا، لا ينبغي أبدًا تحويل هذه المعرفة إلى سوط لتأنيب الأمهات؛ فليس كل تحدٍّ صحي أو نمائي يولد به الطفل ناتجًا عن تقصير الأم أو حزنها العابر. إن الرسالة الحقيقية للعلم هي أن حماية الأم نفسيًا وجسديًا واجبٌ أسري ومجتمعي مشترك.',
        bodyEn:
          'Developmental neuroscience highlights that early brain formation interacts with the mother’s physical and emotional ecology—adequate nutrition, restorative sleep, avoidance of tobacco, toxins, and unprescribed substances, and buffering severe prolonged stress. Rigorous research methods add a crucial caveat: most human studies linking maternal stress to child outcomes are correlational rather than deterministic proof of single-cause harm, as income, genetics, access to healthcare, and broader social conditions intertwine.\n\nIn practice, this science must never become a weapon for shaming mothers. Normal worry, grief, or unexpected complications do not make a parent responsible for congenital or developmental conditions. Its true lesson is shared family and community duty to shelter mothers with calm support and reliable clinical care.',
        citationIds: ['REF-P-005', 'REF-P-006'],
      },
      {
        key: 'early_care_ethics',
        headingAr: 'الرحمة المبكرة وتهيئة البيت قبل قدوم الطفل',
        headingEn: 'Early Mercy and Preparing the Home Before Arrival',
        epistemicTag: 'I',
        bodyAr:
          'الاستعداد للطفل في الرؤية التربوية الهادئة لا يقتصر على تجهيز الملابس والغرفة، بل يشمل تهيئة مناخٍ من السكينة والأمان حول الأم والأب قبل الولادة. حين يشارك الأب في الأعباء اليومية، وتكفّ الأسرة عن مقارنة الحمل أو تخويف الحامل بقصص مبالَغ فيها، وتنتظم المتابعة الطبية مع المختصين، يغدو البيت حاضنة رحمةٍ مبكرة تمنح العلاقة الأولى مع المولود أساسًا متينًا دون قلقٍ استعراضي أو إنفاقٍ مرهق.',
        bodyEn:
          'Thoughtful preparation for a newborn extends far beyond clothes and nursery decor; it begins with cultivating steadiness and warmth around both parents. When partners share practical burdens, relatives refrain from frightening stories or harsh comparisons, and regular clinical checkups stay on schedule, the home becomes a shelter of quiet mercy long before the infant arrives.',
        citationIds: ['REF-E-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن أي حزن أو قلق طبيعي يصيب الأم أثناء الحمل يسبّب حتمًا اضطرابًا دائمًا للطفل.',
      'الاكتفاء بالنصائح الشعبية أو الوصفات غير الموثّقة بديلًا عن المتابعة الطبية المنتظمة.',
      'إلقاء عبء صحة الحمل كاملًا على الأم مع غياب الدعم الأسري والنفسي من الزوج والمحيط.',
    ],
    misconceptionsEn: [
      'Assuming any ordinary worry or sadness during pregnancy inevitably harms the baby permanently.',
      'Relying on informal folklore remedies instead of licensed prenatal medical care.',
      'Placing the entire physical and emotional weight of pregnancy on the mother alone.',
    ],
    faqsAr: [
      {
        q: 'هل يُثبت العلم أن سماع أصوات هادئة أثناء الحمل يضمن تفوق الطفل لاحقًا؟',
        a: 'الهدوء والروتين المريح مفيدان للأم نفسها ويساعدان على استقرارها الجسدي والنفسي، لكن الادعاءات التجارية حول «برامج رفع الذكاء قبل الولادة» لا تستند إلى أدلة قاطعة.',
      },
      {
        q: 'ماذا أفعل إذا مررتِ بضغوط شديدة أو حزن ممتد خلال الحمل؟',
        a: 'اطلبي المساندة الأسرية وتحدثي بصراحة مع طبيبة المتابعة أو مختص نفسي مرخّص؛ فالعناية المبكرة بالصحة النفسية للأم خطوة حكيمة وآمنة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does science prove that special audio programs during pregnancy raise a child’s future intelligence?',
        a: 'Calm routines support the mother’s own rest and well-being, yet commercial claims promising guaranteed intelligence gains before birth lack solid causal evidence.',
      },
      {
        q: 'What if prolonged distress or grief occurs during pregnancy?',
        a: 'Lean on supportive family members and speak openly with your obstetrician or a licensed mental health clinician; early maternal care is wise and protective.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010', 'REF-P-005', 'REF-P-006', 'REF-E-001', 'REF-I-001'],
  },

  'M04.B01.C01.S01.A02': {
    articleId: 'M04.B01.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-026', 'WRK-027', 'WRK-032', 'WRK-035'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة عشرة (بحث موسوعي): يؤصل الأمان الأولي والتعلق والنمو الحسي واللغوي في الرضاعة والطفولة المبكرة دون تخويف الأسر أو تحويل النظريات النمائية إلى أحكام حتمية.',
    editorialNoteEn:
      'Phase 13 authoring (encyclopedic research): frames early security, attachment, sensory, and language growth in infancy and early childhood without rigid determinism or parental shaming.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نمائية ونفسية وشرعية بشرية مستقلة حول نظرية التعلق ومرونة النمو المبكر',
    ],
    openVerificationItemsEn: [
      'Independent human developmental, psychological, and Sharia reviews on attachment theory and early plasticity',
    ],
    sections: [
      {
        key: 'vulnerability_and_shelter',
        headingAr: 'سنوات الاعتماد الكامل: حين يصبح الدفء لغةً قبل الكلمات',
        headingEn: 'Years of Complete Dependence: When Warmth Speaks Before Words',
        epistemicTag: 'Q',
        bodyAr:
          'يخرج المولود إلى الدنيا وهو لا يملك سلاحًا سوى البكاء والحاجة، ولا يفهم الدنيا إلا عبر وجه مألوف وصوت مطمئن ولمسة دافئة تستجيب لجوعه وبرده وفزعه. وفي هذا المعنى العميق أشار القرآن الكريم إلى عناية الرضاعة والنفقة والحفظ المتبادل بين الوالدين في سورة البقرة (الآية ٢٣٣) وسورة لقمان (الآية ١٤)، مذكّرًا بعِظم هذه المرحلة وما تبذله الأم فيها من جهد مضنٍ وما تحتاجه من كفاية ومؤازرة.\n\nوتبقى الرحمة هي الميزان هنا أيضًا: فالرضاعة الطبيعية نعمةٌ وحقٌّ حين تتيسّر صحيًا، لكن الأمهات اللاتي يتعذّر عليهن ذلك لأسباب طبية أو ظروف قاهرة لا يُلامَن ولا يُشكَّك في أمومتهن؛ فجوهر الرعاية هو الدفء والانتظام والتغذية السليمة بإشراف طبي.',
        bodyEn:
          'An infant enters the world with no tool except crying and dependence, decoding life through a familiar face, a calm voice, and timely comfort. The Quran honors this demanding season in Surah al-Baqarah (2:233) and Surah Luqman (31:14), highlighting both maternal sacrifice and the parents’ shared responsibility for gentle provision and protection.\n\nMercy governs application here as well: breastfeeding brings well-documented benefits when feasible, yet mothers unable to nurse due to medical or life constraints deserve understanding rather than guilt. The heart of early care is warmth, responsiveness, and safe nourishment guided by pediatric advice.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'attachment_and_flexibility',
        headingAr: 'التعلق الآمن: إطار فهمٍ رحيم لا قدرٌ مغلق',
        headingEn: 'Secure Attachment: A Compassionate Lens, Not a Closed Fate',
        epistemicTag: 'E',
        bodyAr:
          'قدّم جون بولبي نظرية التعلق لتفسير كيف يبني الطفل الصغير خريطته الداخلية الأولى عن نفسه وعن الآخرين من خلال استجابة مقدمي الرعاية لإشاراته. فحين يجد الرضيع حضورًا متسقًا نسبيًا يُهدّئ خوفه ويحتوي بكاءه، ينمو لديه شعور هادئ بأن العالم مكان يمكن الثقة فيه، وبأن طلب العون ليس خطرًا ولا عارًا.\n\nغير أن التعامل العلمي الرصين مع هذه النظرية يمنع تحويلها إلى «شهادة مصير» نهائية: فالأمان العاطفي لا يتطلب أمًا مثالية بلا تعب أو خطأ؛ بل تكفي استجابةٌ رحيمة متكررة في معظم الأوقات، مع إصلاح العلاقة حين يقع التقصير. كما أن التجارب اللاحقة والدعم الأسري والصداقات والعلاج قد تساعد الإنسان على بناء أمانٍ جديد حتى لو كانت بدايته مضطربة.',
        bodyEn:
          'John Bowlby’s attachment framework illuminated how early caregiver responsiveness shapes an infant’s emerging expectations about trust and safety. When cries and bids for closeness are met with reasonably steady comfort, the child begins to sense that the world can hold distress and that seeking help is safe.\n\nUsed responsibly, attachment theory never demands flawless parenting or predicts a sealed destiny. Good-enough responsiveness paired with repair after tired missteps builds sturdy security—and later relationships, mentorship, and care retain genuine capacity to heal earlier gaps.',
        citationIds: ['REF-E-001'],
      },
      {
        key: 'sensory_cognitive_language',
        headingAr: 'الحواس واللعب المبكر وبدايات الفكر واللغة',
        headingEn: 'Senses, Early Play, and the Roots of Thought and Language',
        epistemicTag: 'P',
        bodyAr:
          'في السنتين إلى السنوات الخمس الأولى تتسارع الوصلات العصبية في الدماغ استجابةً للخبرة الحية. وقد وصف جان بياجيه كيف يكتشف الرضيع العالم عبر الحواس والحركة — يمسك، ويهزّ، ويرمي، ويبحث عن الشيء المخفي — ليتعلّم أن الأشياء تبقى موجودة حتى حين تغيب عن عينيه. وأبرز ليف فيغوتسكي أن اللغة والفكر ينموان داخل الحوار الاجتماعي الحيّ: حين يشير الطفل إلى طائر فيسمّيه الأب، وحين تُقرأ له قصة قصيرة بوجوه معبّرة ونبرة دافئة.\n\nوتؤكد أبحاث علوم الأعصاب المعرفية أن «المرونة الدماغية» واسعة في هذه السنوات، لكنها تميل إلى أن تكون نوافذَ تيسير لا أبوابًا تُغلَق للأبد؛ لذلك لا داعي للهلع من فروقٍ طفيفة في موعد المشي أو أول كلمة، ولا يُستعاض عن التواصل البشري المباشر بالشاشات السريعة التي تسرق فرص الحوار وتبادل النظرات.',
        bodyEn:
          'During the first five years, neural networks proliferate rapidly in dialogue with lived experience. Jean Piaget documented how infants explore reality through senses and motion—grasping, shaking, dropping, and searching for hidden objects—gradually discovering permanence and cause. Lev Vygotsky emphasized that early thought and speech blossom through live social exchange: naming what a child points toward, narrating routines, and reading short stories face to face.\n\nCognitive neuroscience reinforces wide brain plasticity here, while treating sensitive periods as windows of opportunity rather than locked doors. Modest timing differences in first steps or words reflect natural diversity—and glowing screens cannot replace responsive human eyes, voice, and shared play.',
        citationIds: ['REF-P-013', 'REF-P-014', 'REF-P-005'],
      },
      {
        key: 'practical_rhythms',
        headingAr: 'إيقاعات يومية تحمي هدوء الرضيع ووالديه',
        headingEn: 'Daily Rhythms That Protect Infant and Parent Calm',
        epistemicTag: 'I',
        bodyAr:
          'ينعم الطفل الصغير بالروتين المتوقَّع أكثر مما ينتفع بكثرة الألعاب المضيئة:',
        bodyEn: 'Young children thrive far more on gentle predictability than on piles of flashing toys:',
        bulletsAr: [
          'مناغاة وتسمية بسيطة للأشياء أثناء اللبس والأكل والنزهة؛ فالمحادثة اليومية غذاء اللغة الأول.',
          'تجنّب الشاشات المباشرة للأطفال الصغار قدر المستطاع، واستبدالها بحركة حرة ومكعبات وكتب مصوّرة.',
          'ملاحظة تأخر واضح وممتد في التواصل البصري أو الاستجابة للصوت أو النطق، ومراجعة طبيب الأطفال مبكرًا بدل الانتظار بصمت أو الوصم.',
          'تبادل الأدوار بين الأب والأم في الرعاية الليلية واليومية؛ فهناءُ المربّي جزءٌ مباشر من أمان الطفل.',
        ],
        bulletsEn: [
          'Simple back-and-forth chatter during dressing, meals, and walks—everyday speech is a child’s richest language soil.',
          'Keeping screens away from very young children whenever realistic, favoring free movement, blocks, and picture books.',
          'Consulting a pediatrician promptly for marked, persistent delays in eye contact, hearing response, or speech rather than hiding behind shame or guesswork.',
          'Sharing daily and nighttime care across parents or trusted family—a rested caregiver strengthens the child’s sense of safety.',
        ],
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن حمل الرضيع عند بكائه المتكرر «يفسده» أو يعلمه الدلال؛ بل الاستجابة الدافئة في الأشهر الأولى تبني ثقته وقدرته اللاحقة على التهدئة.',
      'مقارنة موعد المشي أو الكلام بين طفل وآخر على أنه حكم نهائي على الذكاء أو التربية.',
      'الاعتماد على الشاشات لتعليم الطفل الكلام بينما يعتمد اكتساب اللغة الحقيقي على التفاعل البشري المتبادل.',
    ],
    misconceptionsEn: [
      'Fearing that comforting a crying infant "spoils" them; timely warmth builds trust and eventual self-soothing.',
      'Treating minor differences in walking or speaking timelines as verdicts on future intelligence.',
      'Expecting screens to teach early speech when real language grows from two-way human interaction.',
    ],
    faqsAr: [
      {
        q: 'هل يُقاس نجاح هذه المرحلة بعدد الكلمات التي يحفظها الطفل في عامه الثاني؟',
        a: 'لا؛ المعيار الأعمق هو إحساس الطفل بالأمان، وفضوله لاستكشاف محيطه، وتفاعله مع أهله، ثم يتفاوت توقيت النطق الطبيعي من طفل لآخر على نحو واسع مع أهمية الفحص الطبي عند القلق الحقيقي.',
      },
    ],
    faqsEn: [
      {
        q: 'Should early childhood be measured by how early a toddler memorizes letters or counts?',
        a: 'No. Emotional security, joyful curiosity, and warm connection form the true base; language and motor milestones naturally span wide ranges, with pediatric checkups available whenever concerns persist.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-P-005', 'REF-P-013', 'REF-P-014', 'REF-E-001', 'REF-I-001'],
  },

  'M04.B01.C01.S01.A03': {
    articleId: 'M04.B01.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-017', 'WRK-026', 'WRK-027', 'WRK-031'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة عشرة (دراسة تحليلية): يقدم بانوراما نمائية للطفولة بين الفضول واللعب وتكوين العادات والقدوة التراثية والحديثة دون التعدي على تفصيلات كتاب نفسية الطفل اللاحق.',
    editorialNoteEn:
      'Phase 13 authoring (analytical study): offers a lifespan developmental overview of childhood—curiosity, play, habits, and modeling—without duplicating the later dedicated child psychology book.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية وشرعية بشرية مستقلة حول مراحل التفكير عند الأطفال وتطبيقات ابن خلدون وابن مسكويه',
    ],
    openVerificationItemsEn: [
      'Independent human educational, psychological, and Sharia reviews on childhood reasoning and classical pedagogical insights',
    ],
    sections: [
      {
        key: 'expanding_world',
        headingAr: 'حين يتسع العالم من حضن البيت إلى ساحة الأقران والأسئلة',
        headingEn: 'When the World Widens From Home to Friends and Endless Questions',
        epistemicTag: 'P',
        bodyAr:
          'في سنوات الطفولة يتسع أفق الإنسان بصورة لافتة: تتطوّر المهارات الحركية الدقيقة، ويتحوّل اللعب من تقليد منفرد إلى مشاركة لها قواعد وأدوار، وتنهال أسئلة «لماذا؟» التي تكشف جوع العقل الطبيعي لفهم الأسباب. وقد حلّل جان بياجيه انتقال الطفل من التفكير المتمركز حول الذات إلى فهم أيسر للعلاقات الملموسة وقواعد العدل الظاهرة، بينما بيّن ليف فيغوتسكي كيف يتوسّع فهم الطفل حين يعمل بجوار بالغ أو زميل يقدّم له دعمًا متدرجًا ثم يتراجع ليتيح له الاستقلال.\n\nوتظل هذه النماذج وصفًا لاتجاهات عامة مرنة لا صناديق عمرية صارمة؛ فقد يبرز طفلٌ في التعبير اللغوي بينما يحتاج وقتًا أطول في التنسيق الحركي أو ضبط الانفعال، ولا يعني هذا التفاوت تفوقًا قيميًا أو كسلًا.',
        bodyEn:
          'Childhood expands a person’s horizon rapidly: fine motor control matures, play evolves from parallel moments into rule-based teamwork, and relentless "why" questions reveal a hungry mind reaching for coherence. Jean Piaget described the gradual shift from self-centered impressions toward concrete reasoning and visible fairness, while Lev Vygotsky mapped how guided support from an attentive adult or peer stretches what a child can soon accomplish independently.\n\nBoth models map flexible developmental currents rather than rigid age boxes. One child blossoms early in storytelling while needing longer to steady emotional impulses or motor coordination—natural variation that carries no moral verdict.',
        citationIds: ['REF-P-013', 'REF-P-014'],
      },
      {
        key: 'classical_pedagogy',
        headingAr: 'حكمة التراث في العادة واللطف ومخاطر القسوة',
        headingEn: 'Classical Wisdom on Habits, Gentleness, and the Harm of Harshness',
        epistemicTag: 'T',
        bodyAr:
          'سبق التراث التربوي الإسلامي كثيرًا من النقاشات الحديثة في قراءة نفسية الطفل: فقد قرر ابن مسكويه في «تهذيب الأخلاق» أن الطفولة هي أخصب مواسم ترسيخ العادات الهادئة عبر التدرّج والصحبة الحسنة والاحترام، وأن تربية الخلق أشبه بغرس شجرة تحتاج إلى رفق واستمرار لا إلى اقتلاع عنيف. كما نبه ابن خلدون في «المقدمة» تنبيهًا نافذًا إلى أن الشدة والقهر في تعليم الصغار تُذهب نشاط النفس، وتُعلّم الكذب والخوف والحيلة هربًا من الأذى، وتُضعف الفضول والمروءة.\n\nويلتقي ذلك بوضوح مع ما تُبرزه السنة النبوية الصحيحة من رحمة النبي صلى الله عليه وسلم بالصغار، وملاعبته لهم، وتوقير مشاعرهم، وإظهار المودة لهم أمام الناس.',
        bodyEn:
          'Classical Islamic pedagogy anticipated key insights on childhood well-being. In Tahdhib al-Akhlaq, Ibn Miskawayh viewed early years as fertile soil for steady character habits formed through patience, good company, and gentle consistency. In the Muqaddimah, Ibn Khaldun warned bluntly that harshness and humiliation in teaching crush youthful vitality, breeding fear, deceit, and resentment rather than genuine learning.\n\nThis heritage harmonizes with authentic Prophetic practice—warmth, gentle humor, open affection, and respect for children’s dignity.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-014'],
      },
      {
        key: 'modeling_and_social',
        headingAr: 'كيف يتعلم الطفل القيمة قبل أن يحفظ نصيحتها؟',
        headingEn: 'How Children Absorb Values Long Before Repeating Lectures',
        epistemicTag: 'P',
        bodyAr:
          'أظهرت أبحاث ألبرت باندورا في التعلّم الاجتماعي أن الطفل يراقب الكبار بصمت أكثر مما يصغي لخطبهم؛ فهو يلتقط طريقة اعتذارهم، وطريقة غضبهم في الزحام، وطريقة حديثهم عن الغائبين. وحين يشاهد الصدق والرحمة والعدل حيةً في سلوك والديه ومعلميه، تصبح هذه المعاني جزءًا من فطرته العملية دون صراخ. وعلى العكس، حين تتعارض النصيحة مع السلوك، يصدق الطفل ما تراه عيناه.',
        bodyEn:
          'Albert Bandura’s social cognitive research confirms what observant parents already sense: children absorb actions far more deeply than lectures. They notice how adults apologize, handle traffic frustration, and speak about absent neighbors. Consistent honesty, mercy, and fair play weave themselves naturally into a child’s habits; when words contradict conduct, children trust what they witness.',
        citationIds: ['REF-P-017', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'وصف الطفل كثير الحركة أو كثير الأسئلة بأنه «مشاغب» أو «مزعج» دون فهم حاجته الطبيعية للحركة والاستكشاف.',
      'المقارنة الدائمة بين الإخوة أو الزملاء ظنًا أنها تحفّز الإنجاز، بينما تغرس في الغالب الغيرة وفقدان الأمان.',
      'تصنيف صعوبات القراءة أو التركيز المبكرة على أنها «كسل» بدل تقييمها بهدوء مع المدرسة والمختصين.',
    ],
    misconceptionsEn: [
      'Labeling an energetic or curious child as "difficult" instead of recognizing healthy needs for motion and exploration.',
      'Using constant sibling or peer comparisons as motivation when they usually seed rivalry and insecurity.',
      'Dismissing early reading or focus difficulties as laziness instead of pursuing calm educational or clinical evaluation.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد اللعب الحر إضاعةً لوقت التعليم الجاد في الطفولة؟',
        a: 'بالعكس؛ اللعب الحر هو المختبر الطبيعي لتعلّم حل المشكلات، وتنظيم الانفعال، والعمل الجماعي، وفهم القواعد دون توتر أو إكراه.',
      },
    ],
    faqsEn: [
      {
        q: 'Does unstructured play take time away from "real" learning in childhood?',
        a: 'Quite the opposite: free play is a child’s primary workshop for problem-solving, emotional regulation, cooperation, and creativity without pressure.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-014', 'REF-P-013', 'REF-P-014', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B01.C01.S01.A04': {
    articleId: 'M04.B01.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-016', 'WRK-017', 'WRK-026', 'WRK-027'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة عشرة (بحث موسوعي): يجلي مفهوم «التمييز» المميز للتراث الإسلامي بوصفه جسرًا نمائيًا مرنًا بين الطفولة البحتة والتكليف الكامل، دون خلطه بالبلوغ أو بالوصم والعقوبة.',
    editorialNoteEn:
      'Phase 13 authoring (encyclopedic research): unpacks the distinctive Islamic concept of tamyiz (discernment) as a flexible bridge between early childhood and full accountability, distinct from puberty or harshness.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة فقهية وأصولية وتربوية ونفسية بشرية مستقلة حول ضوابط سن التمييز والفروق الفردية بين الأطفال',
    ],
    openVerificationItemsEn: [
      'Independent human juristic, educational, and psychological reviews on tamyiz markers and individual child differences',
    ],
    sections: [
      {
        key: 'concept_and_distinction',
        headingAr: 'ما المقصود بالتمييز؟ ولماذا ليس هو التكليف الكامل؟',
        headingEn: 'What Is Discernment—and Why Is It Not Full Accountability?',
        epistemicTag: 'T',
        bodyAr:
          'تُفرد الحضارة الإسلامية مرحلةً نمائية شديدة الذكاء والرحمة تُسمّى «مرحلة التمييز»، وهي المرحلة التي يبدأ فيها الطفل بفهم الكلام الموجه إليه، والتمييز الإجمالي بين ما ينفع وما يضرّ، وبين الخطأ الظاهر والصواب، وبين المزاح والجد، مع إدراك مبسّط للقصد والمشاعر من حوله.\n\nويخطئ كثير من الكبار حين يخلطون بين «التمييز» و«البلوغ»: فالطفل المميّز يتهيأ تدريجيًا للفهم والأدب والعبادة لكنه ليس مكلّفًا محاسَبًا حساب البالغ الراشد، وتبقى قاعدة الوسع والطاقة التي قرّرها القرآن في سورة البقرة (الآية ٢٨٦) ومقاصد التيسير التي بسطها الشاطبي في «الموافقات» حاكمةً على كل توجيه يوجَّه إليه. فالهدف من التمييز هو التدريب اللطيف على المسؤولية، لا تحميل كتفين صغيرتين ثِقل الراشدين.',
        bodyEn:
          'Islamic civilization articulates a remarkably humane developmental bridge called tamyiz—the age of discernment. Here a child begins grasping directed conversation, telling basic benefit from harm, noticing simple fairness, and recognizing intentions and feelings around them.\n\nA crucial boundary must remain clear: discernment is not puberty or full legal accountability. A discerning child is gently introduced to manners, meaning, and worship, never judged or burdened like an adult. The Quranic principle of capacity (Surah al-Baqarah, 2:286) and al-Shatibi’s framework of measured ease in al-Muwafaqat govern every expectation placed on young shoulders.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'moral_and_cognitive_growth',
        headingAr: 'نضج الفهم الأخلاقي من الخوف من العقاب إلى احترام المعنى',
        headingEn: 'Growing Moral Understanding: From Fear of Punishment to Honoring Meaning',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث النمو المعرفي، بما فيها أطر جان بياجيه وليف فيغوتسكي بوصفها مؤشرات عامة قابلة للتكيّف، أن فهم القاعدة الأخلاقية في سنوات ما قبل المراهقة ينتقل ببطء من طاعة حرفية خوفًا من اللوم إلى إدراك القصد والأثر في الآخرين. فالطفل الذي كان يكفّ عن أخذ لعبة أخيه لأن أمه تنظر إليه، يبدأ تدريجيًا في أن يفهم: «هذا يحزن أخي كما يحزنني لو أُخذت لعبتي».\n\nغير أن توقيت هذا التحوّل ليس واحدًا عند الجميع؛ فبيئة البيت الهادئة، وكثرة الحوار الواضح، ومراعاة الفروق الفردية والظروف النمائية، كلها عوامل تجعل طفلًا يصل إلى درجة من النضج الأخلاقي مبكرًا بينما يحتاج غيره وقتًا أطول وأساليب شرحٍ أبسط دون أن يكون أحدهما أقل قيمةً أو صلاحًا.',
        bodyEn:
          'Cognitive developmental research—drawing on Jean Piaget and Lev Vygotsky as flexible maps rather than rigid formulas—traces how moral judgment gradually moves from literal rule-following out of fear toward grasping intent and impact on others. A child who once paused only when watched begins realizing, "Taking this hurts my brother the way losing my toy hurts me."\n\nThis shift arrives along diverse timelines shaped by home warmth, steady conversation, and individual neurodevelopment. Reaching a reflective milestone earlier or later never measures a child’s worth or goodness.',
        citationIds: ['REF-P-013', 'REF-P-014'],
      },
      {
        key: 'worship_and_responsibility',
        headingAr: 'التدريب المتدرّج على العبادة والمسؤولية بغير إكراهٍ ولا إهانة',
        headingEn: 'Gradual Training in Worship and Responsibility Without Coercion or Shame',
        epistemicTag: 'I',
        bodyAr:
          'حين يبدأ المربّي في تعليم الطفل المميّز الصلاة أو الصدق أو حفظ العهد أو ترتيب غرفته، تكون أنجح وسيلة هي الجمع بين الحب والتدرّج والقدوة، كما يؤكد ابن مسكويه وابن خلدون في أضرار الشدة والقهر. فالعبادة التي تدخل قلب الطفل عبر السكينة والتشجيع والقصص الحية تبقى مألوفةً ومحبوبة في شبابه، أما الأوامر القاسية والتوبيخ أمام الآخرين فتولّد النفور أو التظاهر الخائف.\n\nومن تمام الفروسية التربوية والرحمة أن يُفرَّق في هذه السن بين الخطأ الناتج عن قلة الخبرة أو النسيان وبين العناد المتعمّد، وأن يُعامَل الطفل عند الزلل بالستر والتصحيح الهادئ لا بالتشهير أو المقارنة المذلّة.',
        bodyEn:
          'When parents introduce prayer, truthfulness, promises, or small household duties during discernment, warmth paired with patience and example outperforms force. Echoing Ibn Miskawayh and Ibn Khaldun, worship introduced through calm affection and living stories becomes familiar and welcoming—whereas shouting and public shaming plant resentment or anxious performance.\n\nEducational mercy also separates forgetfulness or inexperience from deliberate defiance, responding to slips with private, dignified correction rather than humiliation.',
        citationIds: ['REF-S-001', 'REF-T-003', 'REF-T-014', 'REF-I-001'],
      },
      {
        key: 'signs_and_steps',
        headingAr: 'مؤشرات عملية تعين المربّي على ضبط التوقعات',
        headingEn: 'Practical Signposts to Keep Expectations Realistic',
        epistemicTag: 'I',
        bodyAr: 'تظهر ملامح التمييز تدريجيًا في مواقف يومية بسيطة:',
        bodyEn: 'Discernment surfaces gradually through ordinary daily moments:',
        bulletsAr: [
          'قدرة الطفل على رواية موقف حدث له بصدق، وتفريقه المبدئي بين القصد والخطأ غير المقصود.',
          'إسناد مهام منزلية صغيرة ومحددة يكتشف بها الطفل أثر جهده في راحة أسرته.',
          'الاستجابة لشرح سبب القاعدة («نخفض الصوت كي لا نؤذي النائم») بدل الاكتفاء بالأمر الجاف.',
          'الانتباه عند ملاحظة مشقة غير عادية في الفهم أو التعبير لطلب تقييم تربوي داعم لا لوم متكرر.',
        ],
        bulletsEn: [
          'Recounting everyday events coherently and beginning to separate accidents from deliberate choices.',
          'Offering small, concrete household tasks so the child experiences real contribution to family life.',
          'Explaining the reason behind rules ("we lower voices so the baby can sleep") rather than issuing bare commands.',
          'Seeking supportive educational assessment if comprehension or expression stays unusually strained, never persistent blame.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'معاملة الطفل المميّز كبالغ مكتمل المحاسبة أو مطالبته بثبات انفعالي يفوق قدرته النمائية.',
      'ربط التمييز بعمر رقمي صارم يتجاهل الفروق الفردية بين طفل وآخر.',
      'استخدام التهديد الديني القاسي لإرغام الصغير على الطاعة مما يشوّه صورة الإيمان والرحمة في قلبه.',
    ],
    misconceptionsEn: [
      'Treating a discerning child as fully accountable or expecting adult-level emotional restraint.',
      'Forcing every child onto an identical age cutoff while ignoring natural individual differences.',
      'Using harsh religious threats to secure obedience, which distorts a child’s early image of God and mercy.',
    ],
    faqsAr: [
      {
        q: 'هل يُحرم الطفل المميّز من حق الخطأ والتجربة بحجة أنه «أصبح يفهم»؟',
        a: 'لا؛ الفهم في هذه السن هو بداية الطريق لا نهايته، والخطأ مادة تعليم هادئة تُعالَج بالتوضيح والفرصة الجديدة لا بسحب المحبة أو التوبيخ القاسي.',
      },
    ],
    faqsEn: [
      {
        q: 'Once a child "knows better," should mistakes be treated harshly?',
        a: 'No. Understanding at this stage marks the start of moral learning, not mastery; mistakes remain teaching moments handled with calm guidance rather than withdrawn affection.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-003', 'REF-T-009', 'REF-T-014', 'REF-P-013', 'REF-P-014', 'REF-I-001'],
  },

  'M04.B01.C01.S01.A05': {
    articleId: 'M04.B01.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-026', 'WRK-027', 'WRK-031', 'WRK-035'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة عشرة (بحث موسوعي): يعرض المراهقة كمرحلة انتقالية غنية في سلم العمر دون اختزالها في صورة نمطية سلبية، مع إبقاء التفصيلات العميقة لكتاب المراهقة والشباب اللاحق.',
    editorialNoteEn:
      'Phase 13 authoring (encyclopedic research): frames adolescence as a rich lifespan transition free of deficit stereotypes, leaving deeper applied themes to the upcoming adolescence book.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نمائية وعصبية ونفسية وشرعية بشرية مستقلة حول نضج الدماغ المراهق وحدود تعميم الدراسات الثقافية',
    ],
    openVerificationItemsEn: [
      'Independent human developmental, neuroscientific, psychological, and Sharia reviews on adolescent maturation and cultural diversity',
    ],
    sections: [
      {
        key: 'asynchronous_growth',
        headingAr: 'مرحلة التحوّل المتسارع: حين يسبق الاندفاعُ هدوءَ التخطيط',
        headingEn: 'Rapid Transformation: When Drive Outpaces Quiet Planning',
        epistemicTag: 'P',
        bodyAr:
          'تمثّل المراهقة الجسر الفاصل بين عالم الطفولة وتكاليف الرشد، وتشهد تغيرات جسدية وهرمونية واجتماعية متلاحقة. وتبيّن أبحاث علوم الأعصاب المعرفية أن دوائر الدماغ لا تنضج بالوتيرة نفسها؛ إذ تنشط أنظمة الحساسية للمكافأة والانفعال والانتماء للأقران بوتيرة مبكرة، بينما يستمر نضج مناطق التخطيط طويل المدى وضبط الاندفاع وتقدير العواقب سنواتٍ أطول.\n\nغير أن الأمان العلمي يرفض اختزال المراهقة في صورة «دماغ معطوب» أو «سنّ جنون وحمق»؛ فهذا التوقيت النمائي يمنح الشاب في الوقت نفسه شجاعة الاستكشاف، وحيوية التعلّم، وحساسيةً عالية للعدل والكرامة. كما تختلف صورة المراهقة ومدة انتقالها اختلافًا واسعًا بين الثقافات والعصور تبعًا لحجم المسؤوليات الموكولة للشاب ومستوى الدعم حوله.',
        bodyEn:
          'Adolescence bridges childhood and adulthood across rapid physical, hormonal, and social shifts. Cognitive neuroscience finds that brain systems mature along uneven timelines: circuits sensitive to emotion, reward, and peer belonging surge early, while executive regions guiding long-term planning and impulse regulation keep refining for years longer.\n\nAccurate science rejects reducing teenagers to "broken brains" or hopeless chaos. That same energetic window powers bold learning, moral idealism, and hunger for fairness. Cultural context matters too—adolescence looks remarkably different across eras and societies depending on the real responsibility and mentoring youths receive.',
        citationIds: ['REF-P-005', 'REF-P-013'],
      },
      {
        key: 'identity_and_belonging',
        headingAr: 'البحث عن الهوية والاحترام وتبدّل لغة الوالدين',
        headingEn: 'Identity, Respect, and Shifting Parental Language',
        epistemicTag: 'P',
        bodyAr:
          'يغدو السؤال الخفي في قلب المراهق: «من أنا؟ وهل لي صوت ومكان محترم خارج قالب الطفولة؟». وفي ضوء ما أوضحه ليف فيغوتسكي حول أثر الحوار والسياق الاجتماعي، وما قرره ألبرت باندورا عن دور القدوة والنجاح الواقعي في بناء الكفاءة، يحتاج المراهق إلى علاقة تتحول تدريجيًا من الأوامر المباشرة إلى الإصغاء والشراكة والوضوح في الحدود.\n\nوتظهر هنا أهمية الزهد الإيجابي والفروسية دون وعظٍ ثقيل: فالزهد يحمي الشاب من الذوبان خلف صور الاستعراض والمقارنة الرقمية، والفروسية تمنحه معنى نبيلًا للشجاعة وضبط النفس والدفاع عن الحق والضعيف بدل تفريغ طاقته في الاستهتار أو العدوان.',
        bodyEn:
          'Beneath everyday mood shifts lives an earnest question: "Who am I, and do I have a respected voice beyond childhood?" Drawing on Lev Vygotsky’s focus on social dialogue and Albert Bandura’s insights on modeling and real competence, teenagers thrive best when adult relationships shift gradually from bare commands toward respectful listening, clear boundaries, and genuine trust.\n\nHere restraint and noble character resonate organically—protecting young people from hollow online comparison while channeling courage toward integrity, self-command, and kindness rather than recklessness.',
        citationIds: ['REF-P-014', 'REF-P-017', 'REF-T-014', 'REF-I-001'],
      },
      {
        key: 'distinction_and_safety',
        headingAr: 'متى يكون التقلّب طبيعيًا؟ ومتى يحتاج المراهق مساندة متخصصة؟',
        headingEn: 'Ordinary Fluctuations Versus Warning Signs Requiring Professional Care',
        epistemicTag: 'E',
        bodyAr:
          'تُعد الحساسية تجاه النقد، وتقلّب المزاج أحيانًا، والرغبة في قدر من الخصوصية سماتٍ مألوفة لا تستدعي الذعر ولا السخرية. غير أن التغاضي عن الضيق الحقيقي خطأ مقابل؛ فحين يستمر الانسحاب الشديد أو الحزن الكثيف أو اضطراب النوم أو تدهور الأداء المفاجئ أو اليأس أو إيذاء النفس، فهذه ليست «مرحلة وتزول وحدها» ولا دليل ضعف إيمان، بل إشارات جدية تستوجب احتواءً رحيمًا عاجلًا ومراجعة مختص نفسي أو طبي مرخّص مع حماية خصوصية الشاب وكرامته.',
        bodyEn:
          'Sensitivity to critique, occasional moodiness, and longing for privacy are familiar developmental rhythms that deserve calm steadiness rather than mockery. Yet dismissing real suffering carries serious risk: persistent withdrawal, heavy sadness, disrupted sleep, sharp functional decline, hopelessness, or any talk of self-harm are never "just a phase" or spiritual failure. They call for urgent compassionate presence and licensed mental health evaluation while protecting the youth’s dignity.',
        citationIds: ['REF-E-002', 'REF-Q-001'],
      },
    ],
    misconceptionsAr: [
      'السخرية من مشاعر المراهق أو التقليل من همومه بدعوى أنها «صغيرة» قياسًا بمشكلات الكبار.',
      'تفسير كل خلاف في الرأي أو طلب للخصوصية على أنه تمرد أو عقوق.',
      'الخلط بين احتياج المراهق للاستقلال وبين تركه دون حدود واضحة أو متابعة راشدة حكيمة.',
    ],
    misconceptionsEn: [
      'Mocking an adolescent’s feelings or minimizing worries as trivial compared with adult burdens.',
      'Interpreting every disagreement or request for privacy as rebellion or disrespect.',
      'Confusing respect for growing autonomy with abandoning clear boundaries and wise adult presence.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي النصيحة الدينية وحدها للتعامل مع غضب المراهق أو قلقه الشديد؟',
        a: 'الإيمان مصدر معنى وطمأنينة عظيم، لكنه لا يُغني عن مهارات الحوار والاحتواء، ولا يحلّ محل الطبيب أو المختص النفسي المرخّص عند وجود اضطراب أو خطر ممتد.',
      },
    ],
    faqsEn: [
      {
        q: 'Is religious advice alone enough when a teenager faces severe anxiety or despair?',
        a: 'Faith offers vital meaning and hope, yet it works alongside skilled listening and never replaces licensed psychological or medical care when persistent distress or safety risks appear.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-014', 'REF-P-005', 'REF-P-013', 'REF-P-014', 'REF-P-017', 'REF-E-002', 'REF-I-001'],
  },

  'M04.B01.C01.S01.A06': {
    articleId: 'M04.B01.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-010', 'WRK-028', 'WRK-029', 'WRK-031'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة عشرة (دراسة تحليلية): يعالج مرحلة الشباب بين الاستقلال واتخاذ القرارات الكبرى وبناء المعنى بواقعية تحمي من هوس المقارنة والاستعجال.',
    editorialNoteEn:
      'Phase 13 authoring (analytical study): examines young adulthood across independence, major commitments, and grounded ambition free from comparison panic.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية واجتماعية وشرعية بشرية مستقلة حول التحولات الاقتصادية والاجتماعية المؤثرة في الشباب المعاصر',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, social, and Sharia reviews on economic and social transitions in contemporary young adulthood',
    ],
    sections: [
      {
        key: 'crossroads_of_choices',
        headingAr: 'موسم القرارات الكبرى بين الطموح وواقعية الإمكان',
        headingEn: 'A Season of Major Choices Between Ambition and Realistic Means',
        epistemicTag: 'P',
        bodyAr:
          'يتحمّل الشاب في العشرينيات ومطلع الثلاثينيات سلسلةً من القرارات المتراكمة لم يكن يختارها وحده في طفولته: مسار الدراسة أو الحرفة، والاستقلال المالي، والزواج، واختيار الصحبة، وصياغة رؤيته للمعنى والدين والعمل. ومع تعقّد الواقع الاقتصادي المعاصر وطول مسارات التعليم، لم تعد خطوات الاستقلال تحدث عند الجميع في العمر نفسه.\n\nوقد أضاء كل من أبراهام ماسلو وكارل روجرز حاجة الإنسان في هذه السن إلى التقدير والاتساق مع قيمه الداخلية، فيما أوضح ألبرت باندورا أن الثقة الحقيقية باختياراتنا تتقوّى بالتجارب الصغيرة الناجحة والتعلّم من المحاولات غير المكتملة، لا بانتظار قرار «مثالي» خالٍ من كل مخاطرة.',
        bodyEn:
          'Through the twenties and early thirties, young adults shoulder choices others once carried: study or craft, financial footing, marriage, friendships, and personal convictions about purpose and faith. With shifting economic realities and longer training paths, independence rarely arrives on a single universal schedule.\n\nAbraham Maslow and Carl Rogers highlighted the deepening human pull toward integrity and meaningful contribution, while Albert Bandura emphasized that genuine confidence grows from concrete trials and iterative mastery rather than waiting for a risk-free "perfect" decision.',
        citationIds: ['REF-P-015', 'REF-P-016', 'REF-P-017'],
      },
      {
        key: 'counsel_and_zuhd',
        headingAr: 'الاستشارة واختيار الصحبة والتحرر من فخ المقارنة السريعة',
        headingEn: 'Wise Counsel, Companionship, and Freedom From Hurried Comparison',
        epistemicTag: 'T',
        bodyAr:
          'يُعطي التراث الإسلامي أهميةً خاصة للاستقرار القيمي والاجتهاد الجاد في مرحلة الشباب، مع التحذير من تضييع الطاقات في الهوى أو المراء أو التباهي الفارغ. وقد تناول ابن حزم في «الأخلاق والسير» قيمة الصديق الصادق الذي ينبه إلى العيوب برفق، فيما ركّز ابن مسكويه على أن الأخلاق العملية تُبنى بالتكرار والمخالطة الواعية.\n\nوفي زمن العرض الرقمي المبالَغ فيه، يصبح الزهد الإيجابي طوق نجاةٍ عمليًا للشاب: إذ يحرّره من سباق المقارنات المنهك («فلان سبقني في المال أو الشهرة أو الزواج») ليبني خطواته بإتقان وصبر ومشاورةٍ لأهل الخبرة، متذكرًا أن النجاح المبهر السريع لا يساوي دائمًا حياةً متزنة أو قلبًا مطمئنًا.',
        bodyEn:
          'Islamic heritage prizes the vitality of youth while warning against squandering it on hollow status or impulsive excess. Ibn Hazm celebrated candid, compassionate friendship in al-Akhlaq wa al-Siyar, and Ibn Miskawayh reminded readers that steady character grows through lived repetition and chosen company.\n\nIn an era saturated with highlight reels, positive restraint becomes practical wisdom: freeing young adults from exhausting comparison races so they can consult trustworthy mentors, master real skills patiently, and value peace of conscience over rushed applause.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-003', 'REF-T-004', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن التأخر عن أقرانك في الزواج أو الوظيفة أو السكن يعني فشلًا شخصيًا أو نقصًا في القيمة.',
      'تأجيل كل قرار مصيري انتظارًا ليقينٍ مطلق يزيل كل احتمال للخطأ.',
      'قياس النجاح في الشباب بسرعة الظهور والدخل مع إهمال الصحة النفسية والخلق والمهارة المستدامة.',
    ],
    misconceptionsEn: [
      'Assuming reaching marriage, housing, or career milestones later than peers signals personal failure.',
      'Freezing major life choices while waiting for absolute certainty free of all risk.',
      'Measuring youth purely by speed of income or visibility while neglecting health, character, and lasting skill.',
    ],
    faqsAr: [
      {
        q: 'كيف أوازن بين طموحي في العمل وبين طمأنينتي النفسية والدينية؟',
        a: 'الطموح الشريف عبادةٌ حين يخدم نفع الناس ويحفظ الكرامة؛ والميزان أن تسعى بأفضل جهد متاح دون أن تجعل الوظيفة أو المال معيار قيمتك الإنسانية أو سببًا لقطع رحمك وإهمال جسدك.',
      },
    ],
    faqsEn: [
      {
        q: 'How can a young adult stay ambitious without losing peace of mind?',
        a: 'Honest ambition serves others and protects dignity. Give steady effort while refusing to turn income or prestige into the verdict on your worth—or the excuse to neglect health and loved ones.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-003', 'REF-T-004', 'REF-P-015', 'REF-P-016', 'REF-P-017', 'REF-I-001'],
  },

  'M04.B01.C01.S01.A07': {
    articleId: 'M04.B01.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-016', 'WRK-017', 'WRK-024', 'WRK-029'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة عشرة (دراسة تحليلية): يدرس الرشد باعتباره طور العطاء والاستقرار والمسؤولية المتزنة مع التفريق بين النضج المعنوي وبين المواعيد العمرية الجامدة.',
    editorialNoteEn:
      'Phase 13 authoring (analytical study): explores adulthood as a season of stewardship, steady habits, and balanced duty while distinguishing moral maturity from rigid age deadlines.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تفسيرية ونفسية واجتماعية بشرية مستقلة حول دلالات بلوغ الأشد وحقوق النفس في سن الرشد',
    ],
    openVerificationItemsEn: [
      'Independent human exegetical, psychological, and social reviews on adulthood stewardship and balanced self-care',
    ],
    sections: [
      {
        key: 'maturity_and_stewardship',
        headingAr: 'طور الأشدّ: حين تتحوّل القوة إلى أمانةٍ وعطاء',
        headingEn: 'Full Maturity: When Strength Ripens Into Stewardship',
        epistemicTag: 'Q',
        bodyAr:
          'في سورة الأحقاف (الآية ١٥) يصف القرآن الكريم وصول الإنسان إلى كمال قواه العقلية والبدنية ببلوغ الأشدّ والأربعين، مقترنًا بالامتنان للنعمة وبرّ الوالدين واستحضار الذرية والمسؤولية. وليس ذكر هذا العمر حدًا علميًا جامدًا يختفي قبله النضج أو يتحقق بعده تلقائيًا؛ فالفصل المعرفي يذكّرنا بأن الآية ترسم صورةً قيميةً لمعنى الرشد الرزين: شكرٌ يتقدم على البطَر، وعطاءٌ يمتدّ إلى الأجيال السابقة واللاحقة معًا.\n\nوتتميّز سنوات الرشد في الواقع المعاصر باتساع دوائر الرعاية: أسرة وأبناء، ووالدان يتقدمان في العمر، وعمل يطلب الإتقان، ومجتمع يحتاج إلى الأمانة والثبات.',
        bodyEn:
          'Surah al-Ahqaf (46:15) portrays reaching full maturity and the age of forty alongside gratitude, honoring parents, and praying for goodness across future generations. Methodological precision reminds us that this verse illuminates a moral portrait of mature stewardship rather than a rigid scientific switch triggered on a birthday.\n\nIn lived experience, adulthood carries overlapping circles of care: growing children or commitments, aging parents, demanding work, and civic trust that depends on steadiness.',
        citationIds: ['REF-Q-001', 'REF-Q-002'],
      },
      {
        key: 'habits_and_balance',
        headingAr: 'قوة العادة المستقرة وتوازن الحقوق الأربع',
        headingEn: 'Steady Habits and Balancing Competing Duties',
        epistemicTag: 'P',
        bodyAr:
          'أبرز ويليام جيمس في «مبادئ علم النفس» أن العادات الراسخة هي عماد حياة الراشدين؛ فهي توفّر الجهد العقلي من استنزاف التفاصيل المتكررة وتتيح للإنسان أن يدّخر تركيزه للقرارات الأخلاقية والمهنية الكبرى. لكن الخطر الشائع في هذا الطور هو أحد تطرفين: إما الانغماس في العمل والإنجاز حتى تضيع الأسرة والقلب، وإما استنزاف الذات في خدمة الجميع مع نسيان حق الجسد والروح والراحة.\n\nوفي السنة النبوية الصحيحة يبرز الميزان الذهبي في قصة سلمان وأبي الدرداء وإقرار النبي صلى الله عليه وسلم بقوله: «صَدَقَ سَلْمَانُ» (صحيح البخاري، كتاب الصوم، رقم ١٩٦٨)، ترسيخًا لقاعدة إعطاء كل ذي حقٍّ حقه دون إفراطٍ ولا تفريط. كما يعين منهج الحارث المحاسبي في فحص النيات على بقاء العطاء نقيًا لا يتحوّل إلى استعباد لتوقعات الناس.',
        bodyEn:
          'In The Principles of Psychology, William James observed that reliable habits free the adult mind from constantly renegotiating routine tasks, reserving energy for deeper judgment and care. Yet adulthood frequently tilts toward one of two imbalances: consuming work that sidelines family and inner life, or relentless self-erasure that treats rest and health as selfishness.\n\nAuthentic Prophetic guidance counters both extremes in the famous balance affirmed toward Salman and Abu al-Darda—"Salman has spoken the truth" (Sahih al-Bukhari, Book of Fasting, #1968)—giving God, one’s body, one’s family, and one’s duties their rightful share. Al-Muhasibi’s quiet habit of examining motives further keeps stewardship sincere rather than performative.',
        citationIds: ['REF-P-011', 'REF-S-001', 'REF-T-001', 'REF-P-015', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الراشد المسؤول لا يحق له الشعور بالتعب أو طلب العون أو الاستراحة.',
      'قياس النضج في الرشد بحجم الممتلكات والمنصب مع إهمال الصدق والرحمة داخل البيت.',
      'إهمال الصداقات والعناية الصحية سنوات طويلة على أمل «التفرّغ لها بعد التقاعد».',
    ],
    misconceptionsEn: [
      'Believing a responsible adult should never feel exhausted, ask for help, or rest.',
      'Measuring adult maturity by status and assets while neglecting warmth and honesty at home.',
      'Postponing health and real friendships for decades in hopes of catching up after retirement.',
    ],
    faqsAr: [
      {
        q: 'كيف يتعامل الراشد مع تعدد الأدوار اليومية دون أن يشعر بالذنب الدائم؟',
        a: 'بالأولوية الواقعية والصدق في الحدود؛ لا يمكن لكل الأدوار أن تأخذ أقصى طاقتك في اليوم ذاته، وتقويم الشاطبي للتيسير يذكّرنا بأن المكلَّف به هو الوسع الحقيقي لا الكمال المستحيل.',
      },
    ],
    faqsEn: [
      {
        q: 'How can adults juggle overlapping responsibilities without living in constant guilt?',
        a: 'Through honest priorities and realistic limits. Not every role can receive maximum intensity every single day; al-Shatibi’s principle of capacity recalls that duty follows genuine means, not impossible perfection.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-T-001', 'REF-T-009', 'REF-T-014', 'REF-P-011', 'REF-P-015', 'REF-I-001'],
  },

  'M04.B01.C01.S01.A08': {
    articleId: 'M04.B01.C01.S01.A08',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-010', 'WRK-019', 'WRK-028', 'WRK-029', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة عشرة (دراسة تحليلية): يفكك أسطورة «أزمة منتصف العمر الحتمية» ويعالج إعادة التقييم والاحتراق واستثمار الحكمة بلغة إنسانية رصينة.',
    editorialNoteEn:
      'Phase 13 authoring (analytical study): unpacks the myth of a universal midlife crisis while exploring re-evaluation, burnout prevention, and ripening wisdom.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وصحية بشرية مستقلة حول الوقاية من الاحتراق المهني وضغوط الرعاية المزدوجة في منتصف العمر',
    ],
    openVerificationItemsEn: [
      'Independent human psychological and health reviews on burnout prevention and sandwich-generation caregiving in midlife',
    ],
    sections: [
      {
        key: 'reexamining_crisis_myth',
        headingAr: 'إعادة التقييم الهادئة بدل أسطورة «الأزمة الحتمية»',
        headingEn: 'Quiet Re-Evaluation Rather Than the Myth of an Inevitable Crisis',
        epistemicTag: 'P',
        bodyAr:
          'تروّج الدراما الشعبية لصورة نمطية عن «أزمة منتصف العمر» بوصفها انهيارًا مفاجئًا وتهورًا شاملًا يصيب كل إنسان في الأربعينيات أو الخمسينيات. غير أن مناهج البحث الاجتماعي والنمائي الدقيقة تكشف صورةً أهدأ بكثير وأكثر تنوعًا: فكثير من الناس يمرّون بمنتصف العمر كمرحلة اتزان وخبرة وثقة أكبر بالذات، وإنما تبرز التوترات الحادة حين تجتمع ضغوط متراكمة كإرهاق العمل، وتغيّرات الجسد، وخسارة والد أو صديق، ومسؤولية رعاية جيلين في وقت واحد.\n\nلذلك فالتسمية الأدق ليست «أزمة حتمية»، بل «وقفة مراجعة» تتسع فيها الفجوة بين ما خطّطنا له قديمًا وبين ما تعلّمنا فعلًا أنه يستحق ما تبقى من الوقت والجهد.',
        bodyEn:
          'Popular culture loves painting midlife as a dramatic crash of reckless decisions. Yet careful longitudinal research reveals a far calmer and more varied picture: many adults navigate their forties and fifties with steadier confidence and clearer perspective, while acute distress tends to arise when converging pressures stack up—chronic work fatigue, physical shifts, bereavement, or caring simultaneously for aging parents and growing children.\n\nA truer name than "inevitable crisis" is a season of honest re-evaluation: weighing earlier dreams against what lived years have actually taught matters most.',
        citationIds: ['REF-P-006', 'REF-P-015'],
      },
      {
        key: 'wisdom_and_burnout',
        headingAr: 'تحويل الخبرة إلى حكمة والوقاية من الاحتراق الصامت',
        headingEn: 'Turning Experience Into Wisdom While Preventing Quiet Burnout',
        epistemicTag: 'T',
        bodyAr:
          'كتب ابن الجوزي في «صيد الخاطر» تأملات نافذة عن تغيّر النظرة إلى الدنيا مع تقدّم السن: حين يهدأ بريق الاستعراض ويكتشف المرء كم استنزف في سباقاتٍ لم تُشبع قلبه. وفي سياق علم النفس الإنساني أشار كارل روجرز إلى أن الصدق مع الذات وقابلية التعلّم والتجدّد لا تنتهي عند عمر محدد؛ فالإنسان يظل قادرًا على تعديل مساره أو تعلم مهارة جديدة أو الاعتراف بحزنٍ مؤجّل على فرص لم تتحقق.\n\nأما الاحتراق المهني والأسري في منتصف العمر فلا يُعالَج بصفقة شراء متهورة أو بالهروب من الالتزامات، بل بتخفيف العبء الوهمي، وممارسة الزهد التحرري الذي يُسقط سباق المظاهر، وبالتفويض وتنظيم النوم والفحص الطبي الدوري، وطلب المساندة النفسية المتخصصة متى خيّم الخدر العاطفي أو اليأس الممتد.',
        bodyEn:
          'In Sayd al-Khatir, Ibn al-Jawzi observed how advancing years strip glitter from hollow contests, awakening a calmer hunger for sincerity and depth. In humanistic psychology, Carl Rogers similarly stressed that openness to learning and honest self-renewal carry no expiration date: adults remain able to adjust paths, grieve unchosen roads truthfully, and deepen meaning.\n\nQuiet burnout is never healed by impulsive escapes or vanity purchases. It heals through releasing performative pressures, delegating realistically, protecting sleep and checkups, and consulting licensed professionals whenever persistent numbness, insomnia, or despair lingers.',
        citationIds: ['REF-T-004', 'REF-T-016', 'REF-P-016', 'REF-Q-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن المرور بلحظات مراجعة أو حزن في منتصف العمر علامة فشلٍ أو ضعف في الإيمان.',
      'تأجيل التغيير المهني أو الصحي بدعوى أن «العمر قد مضى».',
      'ترك الإرهاق المزمن وأعراض الاكتئاب تتفاقم بدعوى أن «الكل متعب في هذه السن».',
    ],
    misconceptionsEn: [
      'Judging midlife reflection or quiet grief as personal failure or weak faith.',
      'Writing off healthy career, relational, or fitness adjustments because "it is too late."',
      'Ignoring chronic exhaustion or depression as "normal for this age."',
    ],
    faqsAr: [
      {
        q: 'ما الفارق بين وقفة المراجعة الصحية وبين الاحتراق النفسي أو الاكتئاب؟',
        a: 'وقفة المراجعة تُثير أسئلة صادقة ثم تدفع إلى ترتيب الأولويات مع بقاء القدرة على الأمل والتواصل؛ أما الاحتراق والاكتئاب فيُضعفان الطاقة والاهتمام والمتعة ويحتاجان راحةً مدروسة ومراجعة مختص عند استمرارهما.',
      },
    ],
    faqsEn: [
      {
        q: 'How does healthy midlife re-evaluation differ from burnout or depression?',
        a: 'Healthy reflection asks honest questions that clarify priorities while preserving hope and connection; burnout or depression steadily drains energy, pleasure, and resilience—meriting structured rest and clinical consultation when persistent.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-004', 'REF-T-016', 'REF-P-006', 'REF-P-015', 'REF-P-016', 'REF-I-001'],
  },

  'M04.B01.C01.S01.A09': {
    articleId: 'M04.B01.C01.S01.A09',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-028', 'WRK-035', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة عشرة (دراسة تحليلية): يؤصل الشيخوخة كمرحلة نمائية كاملة الكرامة مع الفصل الصريح بين التغيرات الطبيعية والتدهور الإدراكي المرضي، وإحالة متكاملة إلى مبحث احتياجات كبار السن.',
    editorialNoteEn:
      'Phase 13 authoring (analytical study): frames aging as a dignified lifespan stage while separating ordinary age shifts from cognitive pathology and linking cleanly to the dedicated elder-needs chapter.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية ونفسية مسنّين وشرعية بشرية مستقلة حول التمييز بين التغيرات الإدراكية الطبيعية والاضطرابات العصبية',
    ],
    openVerificationItemsEn: [
      'Independent human geriatric, neuropsychological, and Sharia reviews separating normal aging from neurocognitive disorders',
    ],
    sections: [
      {
        key: 'dignified_stage',
        headingAr: 'الشيخوخة طورٌ كامل من الحياة لا هامشٌ ينتظر النهاية',
        headingEn: 'Aging as a Full Chapter of Life, Not a Waiting Room',
        epistemicTag: 'Q',
        bodyAr:
          'يتعامل الذهن الاستهلاكي المعاصر أحيانًا مع تقدّم السن بوصفه عيبًا يُخفى أو عبئًا يُستعجل إبعاده عن المشهد العام. أما النظرة القرآنية والإنسانية الأصيلة فتضع هذه المرحلة في موضع توقيرٍ ورحمة واعتبار؛ ففي سورة الإسراء (الآيتين ٢٣–٢٤) يقترن الإحسان للوالدين في الكبر بخفض الجناح ولين القول، وفي سورة يس (الآية ٦٨) يذكّر الوحي بسنة التحوّل البدني من القوة إلى الضعف ليزداد الإنسان تواضعًا ورفقًا بغيره وبنفسه.\n\nوتقرّر السنة النبوية الصحيحة مكانة الكبير واحترام شيبته ومقدّميته في المجلس والكلام، مما يرسّخ أن كرامة الإنسان لا تنقص مع تباطؤ خطواته أو حاجته للعون.',
        bodyEn:
          'Modern consumer culture often treats visible aging as a flaw to hide or an inconvenience to push offstage. By contrast, scripture and humane ethics honor later life as a season of reverence and mercy: Surah al-Isra (17:23–24) ties gentleness of speech directly to aging parents, while Surah Ya-Sin (36:68) recalls the natural arc from strength toward fragility to cultivate humility and tenderness.\n\nAuthentic Prophetic ethics likewise protect the honor and voice of elders, confirming that human dignity never shrinks when footsteps slow.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-002'],
      },
      {
        key: 'normal_vs_pathological',
        headingAr: 'التمييز العلمي بين التباطؤ الطبيعي والاضطراب الإدراكي المرضي',
        headingEn: 'Distinguishing Normal Cognitive Shifts From Medical Decline',
        epistemicTag: 'P',
        bodyAr:
          'توضح علوم الأعصاب المعرفية والأدلة التشخيصية المعتمدة أن الشيخوخة الطبيعية قد يصاحبها تباطؤٌ لطيف في سرعة معالجة المعلومات أو تشتّت عابر عند تعدد المهام أو استرجاع اسم مألوف بعد دقائق، بينما تبقى الذاكرة المتراكمة والحكمة اللغوية والقدرة على التقدير الأخلاقي قوية لدى كثير من كبار السن.\n\nفي المقابل، فإن النسيان المتصاعد الذي يعطّل الحياة اليومية، أو الضياع في أماكن مألوفة، أو التبدّل الحاد في الشخصية والانفعال، لا ينبغي أبدًا تجاهله بحجة «هذا هو الكِبر» ولا إثارة الهلع بشأنه عند أول هفوة؛ بل يستلزم تقييمًا طبيًا متخصصًا لفحص الأسباب القابلة للعلاج (كاضطراب النوم أو نقص بعض الفيتامينات أو الاكتئاب أو تداخل الأدوية) قبل أي حكم.',
        bodyEn:
          'Cognitive neuroscience and contemporary diagnostic manuals distinguish normal aging from neurocognitive disease. Healthy later life often brings modest slowing in processing speed, harder multitasking, or pausing briefly for a familiar name, while accumulated knowledge, language, and sound judgment frequently remain resilient.\n\nBy contrast, progressive memory loss disrupting daily routines, getting lost in familiar streets, or sharp personality shifts should never be shrugged off as "just old age"—nor guessed at in panic. They deserve proper medical evaluation that also screens reversible causes such as sleep disruption, nutritional deficits, depression, or medication interactions.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005'],
      },
      {
        key: 'wisdom_and_continuity',
        headingAr: 'استثمار الخبرة ومراجعة السيرة بسلامٍ وامتنان',
        headingEn: 'Honoring Experience and Peaceful Life Review',
        epistemicTag: 'I',
        bodyAr:
          'يميل كثير من كبار السن إلى استحضار محطات العمر ومراجعتها؛ وحين تتاح لهم أذنٌ صاغية محترمة تساعدهم هذه المراجعة على دمج ما حققوه وما أخطأوا فيه ضمن سيرة إنسانية متماسكة تتسع للأمل والرحمة والمغفرة. ويستكمل القسم التالي مباشرةً الجانب الاجتماعي والنفسي العملي لاحتياجات كبار السن ومكانتهم في الأسرة والمجتمع، كما تتناول مباحث الرعاية الأسرية اللاحقة تفصيلات الدعم اليومي.',
        bodyEn:
          'Later life naturally invites reviewing memories across decades. With a respectful listener, this reflection weaves wins, losses, and forgiven slips into a coherent story steeped in gratitude and peace. The following chapter deepens the practical psychological and social needs of older adults within families and communities.',
        citationIds: ['REF-T-014', 'REF-P-016', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الخرَف أو التدهور الشديد في الذاكرة مصيرًا طبيعيًا يصيب كل إنسان متى تقدّم في السن.',
      'تجاهل علامات الحزن أو الارتباك عند المسن بحجة أنه «أصبح كثير الشكوى».',
      'التحدث عن كبير السن أمامه كأنه غائب أو عاجز عن الفهم رغم سلامة إدراكه.',
    ],
    misconceptionsEn: [
      'Treating severe memory loss or dementia as an inevitable part of normal aging.',
      'Brushing off sadness or sudden confusion in elders as "just complaining."',
      'Speaking about an alert older adult in the third person as if they cannot understand.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن للدماغ أن يكتسب عادات ومهارات جديدة في الشيخوخة؟',
        a: 'نعم؛ تتغيّر سرعة التعلّم، لكن القدرة على القراءة، والتأمل، والتواصل الاجتماعي، والنشاط البدني المناسب للعمر تبقى عوامل داعمة لحيوية الذهن والنفس.',
      },
    ],
    faqsEn: [
      {
        q: 'Can adults still learn and stay mentally engaged in later life?',
        a: 'Yes. Pace may shift, yet reading, reflection, social connection, and age-appropriate physical movement meaningfully support cognitive and emotional vitality.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-002', 'REF-T-014', 'REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-016', 'REF-I-001'],
  },

  'M04.B01.C02.S01.A01': {
    articleId: 'M04.B01.C02.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-028', 'WRK-029', 'WRK-032', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة عشرة (بحث موسوعي): مبحث تطبيقي مستقل في علم نفس كبار السن، يربط محور الرحمة والكرامة الإنسانية بمعالجة الوحدة وفقد الدور وصيانة الاستقلال والحماية من الإهمال.',
    editorialNoteEn:
      'Phase 13 authoring (encyclopedic research): dedicated elder-psychology chapter uniting the mercy/dignity axis with practical responses to loneliness, role loss, autonomy, and neglect.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية ونفسية مسنّين وحقوقية وشرعية بشرية مستقلة حول احتياجات كبار السن والوقاية من الإيذاء والإهمال',
    ],
    openVerificationItemsEn: [
      'Independent human geriatric, psychological, legal-rights, and Sharia reviews on elder needs and neglect prevention',
    ],
    sections: [
      {
        key: 'core_psychosocial_needs',
        headingAr: 'ما الذي يحتاجه الإنسان فعلًا حين يتقدّم به العمر؟',
        headingEn: 'What Humans Truly Need as Years Deepen',
        epistemicTag: 'Q',
        bodyAr:
          'يظن كثير من الأبناء أن حق الوالد أو المسنّ يكتمل بتوفير الدواء والطعام والفراش النظيف. غير أن النفس الإنسانية، مهما وهنت عضلاتها، تظل بحاجةٍ عميقة إلى أربعة أركان متلازمة: الكرامة واحترام الخصوصية، والانتماء الحقيقي الذي يشعره أنه محبوبٌ لوجوده لا لخدماته السابقة، والمعنى والإحساس بأن لصوته ودعائه ومشورته أثرًا في حياة الأسرة، والاستقلال المتاح ضمن حدود سلامته البدنية.\n\nوقد جمع القرآن الكريم بين الرعاية المادية والأدب القلبي في سورة الإسراء (الآيتين ٢٣–٢٤)، فلم يكتفِ بأمر البرّ بل نهى حتى عن كلمة ضيق عابرة، وأوصى بقولٍ كريم وخفض جناحٍ من الرحمة. وتتكامل هذه الصورة مع التوجيهات النبوية في إكرام ذي الشيبة المسلم وحفظ حقوق الضعفاء في المجتمع.',
        bodyEn:
          'Many devoted families assume elder care ends with meals, medication, and a clean bed. Yet even as physical strength slows, the human heart keeps needing four intertwined anchors: dignity and privacy, warm belonging for who they are rather than past utility, meaningful purpose where their voice and counsel still matter, and every safe degree of independence.\n\nSurah al-Isra (17:23–24) weaves material care and emotional tenderness together, forbidding even an impatient sigh while urging honorable words and humble mercy. Prophetic teachings reinforce this reverence, placing care for elders at the heart of communal conscience.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'loneliness_and_role_loss',
        headingAr: 'الوحدة وفقد الدور والحداد المتكرر: آلام صامتة لا تُرى',
        headingEn: 'Loneliness, Role Loss, and Repeated Grief: Quiet Invisible Pains',
        epistemicTag: 'P',
        bodyAr:
          'تُعد الوحدة المزمنة من أشدّ الأوجاع النفسية أثرًا في حياة كبار السن؛ فمع التقاعد أو تناقص القدرة على الحركة أو فقد شريك الحياة والأصدقاء القدامى، قد يشعر المسنّ فجأة بأن العالم يدور من حوله دون حاجةٍ إليه. وفي ضوء أبحاث الدافعية والإرشاد الإنساني عند أبراهام ماسلو وكارل روجرز، وتراكمات نظرية التعلق والفقد لجون بولبي، يصبح غياب السند العاطفي والانتقال من «المعطي القوي» إلى «المنتظر للزيارة» تجربة فقدٍ مركّبة قد تُولّد حزنًا عميقًا أو قلقًا على المستقبل أو استسلامًا مبكرًا.\n\nولا تُعالج هذه الحالة بالعبارات السطحية من قبيل «لا تحزن، الحمد لله على كل حال»، بل بالحضور الحقيقي المستمر، والإنصات دون استعجال، وإتاحة مساحة ليعبّر كبير السن عن شوقه لرفيق دربه أو خوفه من الضعف دون إحساس بأنه يثقل على أحد.',
        bodyEn:
          'Chronic loneliness cuts deeply in later life. Retirement, limited mobility, or losing a spouse and longtime friends can leave an older person feeling the world moves past without needing them. Viewed through Abraham Maslow’s and Carl Rogers’s insights on belonging and meaning alongside John Bowlby’s work on attachment and loss, shifting from "strong provider" to "waiting for a visit" forms a layered grief that easily feeds sadness, worry, or withdrawal.\n\nQuick platitudes never soothe that ache. Steady visits, unhurried listening, and room to mourn absent companions or fear growing frailty—without being treated as a burden—restore genuine warmth.',
        citationIds: ['REF-P-015', 'REF-P-016', 'REF-E-001'],
      },
      {
        key: 'safety_and_clinical_care',
        headingAr: 'صون الكرامة من الاستبداد اللطيف وطلب العلاج دون تردد',
        headingEn: 'Guarding Dignity From Gentle Control and Seeking Timely Care',
        epistemicTag: 'E',
        bodyAr:
          'من أدق أشكال الإيذاء غير المقصود ما يُسمّى «التحجيم اللطيف»: حين يتولى الأبناء كل قرار باسم الحرص فيجرّدون المسنّ من حرية اختيار ثيابه أو ترتيب غرفته أو لقاء أصدقائه رغم سلامة عقله. والعدل الرحيم يبقي له أوسع دائرة ممكنة من الاختيار الآمن، مع حماية ماله وخصوصيته من أي استغلال أو إهمال عاطفي أو جسدي.\n\nكما يجب التحلّي باليقظة الكاملة تجاه مؤشرات الاكتئاب أو اليأس أو تغيّر الشهية والنوم أو ترديد عبارات تمنّي الموت أو الشعور بانعدام الفائدة؛ فهذه علامات ألمٍ نفسي وطبي تستحق استجابة رحيمة فورية ومراجعة طبيب أو مختص نفسي مرخّص، لا تبريرها بتقدّم السن أو إهمالها بدعوى الصبر الصامت.',
        bodyEn:
          'A subtle, often unintended harm takes the form of overprotective control: families quietly strip alert elders of choices over daily routines, clothing, guests, or belongings "for their own safety." Compassionate fairness protects autonomy across every safe choice while safeguarding elders from financial exploitation, emotional neglect, or physical harm.\n\nFamilies must stay alert to depression, hopelessness, marked sleep or appetite shifts, or remarks wishing life would end. These signal treatable medical and psychological distress deserving urgent compassionate care and licensed clinical evaluation—never dismissed as normal aging.',
        citationIds: ['REF-E-002', 'REF-I-001'],
      },
      {
        key: 'practical_family_habits',
        headingAr: 'ممارسات يومية تحفظ للمسنّ مكانته وحضوره الحيّ',
        headingEn: 'Everyday Practices That Keep Elders Connected and Honored',
        epistemicTag: 'I',
        bodyAr: 'تتحقق الكرامة العملية في تفاصيل صغيرة منتظمة لا تكلف مالًا كثيرًا:',
        bodyEn: 'Practical dignity grows from steady, ordinary gestures:',
        bulletsAr: [
          'تخصيص أوقات منتظمة للزيارة والاتصال تُوضَع فيها الهواتف جانبًا ليكون الحضور كاملًا ومسموعًا.',
          'استشارة كبير السن في شؤون الأسرة المناسبة وإشراكه في رواية ذكريات العائلة وحكمته للأحفاد.',
          'تعديل المنزل تدريجيًا لرفع أخطار السقوط (إضاءة جيدة، ممرات خالية، أدوات مساندة) بدل فرض المنع الكامل.',
          'توزيع أعباء الرعاية بعدل بين أفراد الأسرة ومقدمي الدعم حتى لا ينهار أحد الأبناء بالاحتراق ويحفظ دفء العلاقة.',
        ],
        bulletsEn: [
          'Keeping scheduled visits and calls with phones set aside so attention is wholehearted and calm.',
          'Inviting elders’ advice on family matters and giving grandchildren time to hear their stories and experience.',
          'Adapting homes quietly to reduce fall hazards—bright lighting, clear walkways, grab bars—instead of restricting movement harshly.',
          'Sharing caregiving duties fairly across relatives and support networks so no single caregiver burns out and warmth endures.',
        ],
        citationIds: ['REF-I-001', 'REF-S-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الاكتئاب أو تمنّي الموت جزءًا طبيعيًا ومقبولًا من الشيخوخة لا يحتاج تدخلًا طبيًا.',
      'الاكتفاء بإرسال المال أو الدواء بديلًا عن التواصل الشخصي المنتظم وإشعار المسنّ بالمحبة.',
      'افتراض أن الرعاية الصالحة تعني أن يتولى ابن واحد كل العبء وحده دون مساندة إخوته أو المختصين.',
    ],
    misconceptionsEn: [
      'Accepting depression or longing for death as a normal, untreatable part of old age.',
      'Sending money or medication in place of real visits and warmth.',
      'Assuming loyal care means one relative shoulders every burden alone without family or professional support.',
    ],
    faqsAr: [
      {
        q: 'كيف نقترح على والد كبير السن زيارة طبيب نفسي أو ذاكرة دون جرح كرامته؟',
        a: 'بالحديث الهادئ الفردي بعيدًا عن إحراج الآخرين، وبربط الزيارة بحرصنا على راحته ونومه وجودة حياته، ومشاركته القرار بدل أخذه إليها على حين غرّة.',
      },
      {
        q: 'كيف يحفظ القائم على رعاية المسنّ توازنه النفسي؟',
        a: 'طلب العون من الإخوة أو خدمات الرعاية الموثوقة ليس عقوقًا؛ بل هو صيانةٌ للمودة والرحمة حتى يبقى العطاء كريمًا لا مُثقَلًا بالغضب أو الإنهاك.',
      },
    ],
    faqsEn: [
      {
        q: 'How can families suggest a memory or mental health checkup without hurting an elder’s dignity?',
        a: 'Speak privately and warmly, link the visit to comfort, sleep, and daily well-being, and involve them in deciding the appointment rather than surprising them.',
      },
      {
        q: 'How can primary family caregivers stay steady themselves?',
        a: 'Sharing duties with siblings or trustworthy care services is not neglect—it preserves patience, tenderness, and long-term dignity for both caregiver and elder.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002', 'REF-P-015', 'REF-P-016', 'REF-E-001', 'REF-E-002', 'REF-I-001'],
  },
};
