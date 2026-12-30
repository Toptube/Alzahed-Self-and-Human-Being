import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M04.B02 (Part A: A01–A05)
 * Childhood Psychology — Needs, Emotional Security, Attachment, Fears, Play.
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

export const REAUTHORED_V40_M04_B02_A: Record<string, FullArticleContent> = {
  'M04.B02.C01.S01.A01': {
    articleId: 'M04.B02.C01.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يؤصل لخريطة الاحتياجات النفسية الأساسية للطفل بوصفها قاعدة الوقاية والتربية الرشيدة.',
      importanceEn: 'Maps children core psychological needs as the foundation of preventive care and healthy upbringing.',
      scopeAr: 'التمييز بين الحاجة والرغبة العابرة، الحب والقبول، الانتماء، التقدير والكفاءة، الحدود الآمنة، والأثر التربوي لإهمال الاحتياج.',
      scopeEn: 'Separating genuine needs from passing wants, unconditional warmth, belonging, competence, safe boundaries, and risks of emotional neglect.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي ترتكز عليه موضوعات الأمان والتعلق واللعب والتأديب في الكتاب.',
      sizeRationaleEn: 'Major anchoring entry underpinning security, attachment, play, and guidance entries in the book.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'needs_vs_wants',
        headingAr: 'التمييز الجوهري بين الاحتياج النفسي الأساسي والرغبة العابرة',
        headingEn: 'Distinguishing Core Psychological Needs from Passing Wants',
        epistemicTag: 'I',
        bodyAr:
          'يتعرّض المفهوم التربوي للاحتياجات النفسية لخلطين شائعين: خلط يختزل حقوق الطفل في الطعام والكسوة والمدرسة ويصف حاجته إلى الاحتواء أو الإنصات بالدلال، وخلط مقابل يظن أن إشباع الحاجة يعني تلبية كل مطلب استهلاكي أو رغبة عارضة بلا حدود. والمعيار العلمي الدقيق يفرّق بوضوح بين الأمرين؛ فالاحتياج النفسي عنصر تكويني لا غنى عنه لنمو الشخصية المتزن، كالحاجة إلى الحب غير المشروط والأمان والانتماء والكفاءة والحدود الواضحة، ويورث الحرمان المزمن منه جروحًا واضحة في الثقة والانفعال. أما الرغبة العابرة فمطلب قابل للتأجيل والتفاوض والاعتذار اللطيف دون أن يهدد سلامة الطفل أو قيمته.',
        bodyEn:
          'Public talk about children needs often slips into two opposite mistakes: reducing child welfare to food, clothes, and tuition while dismissing emotional warmth as spoiling, or assuming meeting needs means granting every consumer wish without limits. Sound developmental clarity separates the two cleanly. Psychological needs—reliable love, safety, belonging, growing competence, and steady boundaries—are structural nutrients whose chronic absence visibly harms trust and regulation. Passing wants, by contrast, can safely wait, be negotiated, or meet a gentle no without undermining dignity.',
        citationIds: ['REF-I-001', 'REF-P-015'],
      },
      {
        key: 'islamic_emotional_care',
        headingAr: 'حقوق النفس الطفولية في الهدي النبوي والتراث التربوي',
        headingEn: 'Emotional Rights of Children in Prophetic and Classical Guidance',
        epistemicTag: 'T',
        bodyAr:
          'أرسى الهدي النبوي منظومة متكاملة تشبع الاحتياجات النفسية للطفل بالعمل والمثال لا بالشعارات؛ فقد كان يظهر المحبة بالتقبيل والمداعبة، ويمنح الصغير حق التقدير بإشراكه في المجالس ومشاورته أو إلقاء السلام عليه، ويحترم مشاعر الحزن البسيطة بمواساته كما في قصة أبي عمير وطائره الصغير. كما حذر التراث الإسلامي من القهر والإذلال والمقارنة الجارحة، مؤكدًا أن حفظ كرامة الصغير ومساواته العادلة بين إخوته حق شرعي وأخلاقي يبني قلبًا مطمئنًا بريئًا من الضغينة والحقد المبكر.',
        bodyEn:
          'Prophetic guidance met children core emotional needs through visible practice rather than slogans: expressing affection through hugs and playful warmth, conferring dignity by greeting children warmly and including them in gatherings, and validating gentle childhood grief as in the tender story of a boy mourning his little bird. Classical Islamic ethics likewise warned against humiliation, crushing control, and unfair favoritism among siblings, grounding equitable warmth as a moral duty shaping peaceful, trusting hearts.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-005'],
      },
      {
        key: 'hierarchy_and_attachment',
        headingAr: 'منظومة الأمان والانتماء والكفاءة في علم النفس النمائي',
        headingEn: 'Safety, Belonging, and Competence in Developmental Research',
        epistemicTag: 'P',
        bodyAr:
          'تتلاقى أطر علم النفس الإنساني والنمائي—ومنها إسهامات ماسلو وبولبي وروجرز—حول أن الطفل يحتاج إلى قاعدة أمان عاطفي مستقرة تشعره بالقبول لذاته لا لإنجازاته وحدها. وحين يحصل الطفل على استجابة متسقة وحماية من الأذى، تنفتح طاقته الذهنية نحو التعلم والاستكشاف وتنمية الإحساس بالكفاءة الشخصية. وعلى العكس يؤدي الحب المشروط بالدرجات أو الكمال إلى نشوء قلق أداء مزمن وتشكك عميق في القيمة الذاتية، بينما تؤدي بيئة الانتماء الدافئة ذات القواعد العادلة إلى نضج التنظيم الانفعالي والضمير الداخلي.',
        bodyEn:
          'Humanistic and developmental frameworks—including contributions from Maslow, Bowlby, and Rogers—converge on a central principle: children need a dependable base of acceptance rooted in who they are rather than conditional upon flawless performance. When safety and steady responsiveness stand firm, mental energy opens naturally toward learning, curiosity, and authentic competence. Conditional affection tied narrowly to grades or perfection instead breeds chronic performance anxiety and fragile self-worth, whereas warm belonging paired with fair boundaries supports durable emotional regulation and conscience.',
        citationIds: ['REF-P-015', 'REF-E-001', 'REF-P-016'],
      },
      {
        key: 'signs_of_unmet_needs',
        headingAr: 'مؤشرات الحرمان العاطفي وقراءة السلوك بوصفه رسالة',
        headingEn: 'Reading Behavior as Communication When Needs Go Unmet',
        epistemicTag: 'P',
        bodyAr:
          'لا يملك الطفل الصغير مفردات نفسية دقيقة يقول بها إنه يشعر بالوحدة أو الخوف أو انعدام العدالة، فيعبّر عن حاجته غير المشبعة بلغة السلوك: تشبث زائد، أو نوبات غضب متكررة، أو عدوانية تجاه الإخوة، أو انسحاب صامت، أو شكاوى جسدية متكررة كألم البطن قبل المدرسة. ولا يعني فهم الرسالة خلف السلوك تبرير الأذى أو إلغاء الحدود، بل يفتح باب العلاج الجذري؛ إذ يهدأ السلوك المزعج غالبًا عندما يشعر الطفل بأن أحدًا فهم حاجته الأساسية وقدم له حضورًا صادقًا وحدًا رحيمًا في آن واحد.',
        bodyEn:
          'Young children rarely hold crisp psychological vocabulary to announce loneliness, fear, or felt unfairness, so unmet needs speak through behavior: heightened clinging, repeated tantrums, friction with siblings, quiet withdrawal, or recurring stomachaches before school. Decoding the message beneath conduct never excuses harm or removes boundaries; rather, it unlocks root-level care. Challenging behavior frequently eases once a child senses an adult understands the underlying need and brings both steady presence and kind firmness.',
        citationIds: ['REF-P-094', 'REF-P-095'],
      },
      {
        key: 'balanced_home_practices',
        headingAr: 'تطبيقات يومية ميسّرة لإشباع الاحتياجات بلا استنزاف',
        headingEn: 'Practical Daily Habits Meeting Needs Without Burnout',
        epistemicTag: 'I',
        bodyAr:
          'لا يشترط إشباع الاحتياجات النفسية تفرغًا خياليًا أو مشتريات باهظة؛ بل تكفي عادات يومية صادقة ومتكررة: وقت يومي قصير متفرغ بلا شاشات لكل طفل، واستماع حقيقي لما يشغله دون مقاطعة، ومدح الجهد والأمانة لا النتيجة وحدها، ووضوح القواعد التي تحمي الجميع، وإظهار العدل في المعاملة بين الإخوة مع مراعاة فروقهم الفردية. وحين يُخطئ الوالد بسبب التعب أو الضغوط، فإن الاعتذار الصادق الهادئ يشبع حاجة الطفل إلى الأمان والصدق ويعلّمه كيف تُصلَح العلاقات الإنسانية بواقعية ورحمة.',
        bodyEn:
          'Meeting children core needs never demands impossible perfection or expensive purchases; dependable daily gestures carry remarkable weight: brief phone-free moments with each child, attentive listening without quick interruption, praising effort and integrity rather than outcomes alone, clear rules safeguarding everyone, and equitable fairness honoring individual differences. When weary parents inevitably slip, a calm honest apology restores emotional safety and teaches children how relationships actually repair.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تلبية الاحتياجات النفسية تعني عدم رفض أي طلب مادي للطفل.',
      'الاكتفاء بتوفير الطعام والملبس والدراسة واعتبار التعبير عن المحبة والإنصات ترفًا.',
      'معاملة جميع الأطفال بالوتيرة نفسها بزعم العدل وتجاهل اختلاف احتياجاتهم الفطرية.',
    ],
    misconceptionsEn: [
      'Assuming meeting emotional needs means never saying no to a child material requests.',
      'Thinking food, clothes, and tuition alone make affection and listening unnecessary luxuries.',
      'Treating every child identically under the banner of fairness while ignoring individual needs.',
    ],
    faqsAr: [
      { q: 'كيف نحقق العدل بين إخوة تختلف أعمارهم وطباعهم؟', a: 'العدل لا يعني التماثل الحرفي بل إعطاء كل طفل ما يناسب عمره وحاجته الفعلية مع حفظ المحبة والإنصاف للجميع وتجنب التفضيل والمقارنة.' },
      { q: 'هل يؤثر انشغال الوالدين الطويل في عمل ضروري على نفسية الطفل؟', a: 'يمكن تخفيف أثره كثيرًا بجودة الحضور المتفرغ في الأوقات المتاحة، ووضوح الروتين، ووجود رعاية بديلة دافئة ومستقرة وموثوقة.' },
    ],
    faqsEn: [
      { q: 'How do parents stay fair among siblings with different ages and temperaments?', a: 'Fairness means offering each child what fits their age and genuine need while keeping affection equitable and avoiding favoritism or comparisons.' },
      { q: 'Can necessary long work hours harm a child emotional needs?', a: 'Warm, predictable presence during available windows, steady daily routines, and trustworthy alternative caregivers substantially cushion demanding work schedules.' },
    ],
    refIds: ['REF-I-001', 'REF-P-015', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-E-001', 'REF-P-016', 'REF-P-094', 'REF-P-095', 'REF-P-017'],
  },

  'M04.B02.C01.S01.A02': {
    articleId: 'M04.B02.C01.S01.A02',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يوضح كيف يتكون الأمان العاطفي بوصفه المظلة التي تسمح للطفل بالتعلم والشجاعة والتعافي.',
      importanceEn: 'Clarifies how emotional security forms the protective umbrella enabling learning, courage, and recovery.',
      scopeAr: 'تعريف الأمان العاطفي، السكينة والاستقرار الأسري، أثر التوتر والخصومات اليومية، بناء التوقع المطمئن والإصلاح بعد الخطأ، وحدود الحماية الزائدة.',
      scopeEn: 'Defining emotional security, calm households, impact of daily conflict, predictable routines and repair, and limits of overprotection.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مفهوم مركزي ينعكس على معظم جوانب الصحة النفسية والتعلم لدى الطفل.',
      sizeRationaleEn: 'Core construct affecting nearly every facet of childhood learning and emotional resilience.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'emotional_security_defined',
        headingAr: 'ما المقصود بالأمان العاطفي وكيف يختلف عن الحماية المفرطة؟',
        headingEn: 'Defining Emotional Security Versus Overprotection',
        epistemicTag: 'I',
        bodyAr:
          'الأمان العاطفي هو القناعة العميقة المستقرة لدى الطفل بأن محيطه الأسري ملاذ موثوق يتقبل مشاعره ويحميه من الأذى والإذلال، ويظل حاضرًا لمساندته حين يخطئ أو يضعف أو يخفق. وهو بذلك لا يعني عزل الطفل عن كل تحدٍ أو منعه من تجربة الإحباط البسيط كما تفعل الحماية المفرطة التي تُضعف الثقة وتُبقي الصغير هشًّا أمام الحياة. فالأمان الحقيقي يشبه المرساة القوية لا القفص المغلق: يمنح الطفل اطمئنانًا داخليًا يجرؤ بفضله على المحاولة والاستقلال واستكشاف العالم، لأنه يعرف أن هناك قلبًا رحيمًا يعود إليه إذا تعثر.',
        bodyEn:
          'Emotional security is a child deep, settled conviction that home serves as a trustworthy shelter welcoming feelings, guarding against harm or humiliation, and standing ready to help after mistakes or setbacks. It differs sharply from overprotection, which wraps children away from every ordinary frustration and quietly breeds fragility. Authentic security acts like a steady anchor rather than a locked cage: confident of a warm harbor waiting if things stumble, children gain courage to explore, try hard things, and grow independent.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'sakinah_in_family',
        headingAr: 'مبدأ السكينة والأمان في البيت المسلم وأثره في نفس الناشئ',
        headingEn: 'Tranquility and Safety in the Islamic Vision of Home',
        epistemicTag: 'T',
        bodyAr:
          'يصور القرآن الكريم البيت بوصفه موطن سكينة ومودة ورحمة، لا ساحة صراع مستمر وتوتر صامت. وحين يُشعر الوالدان طفلهما بأن الأمان والعدل وحفظ العهد قيّم مستقرة لا تنهار عند أول خلاف، تتسع لديه الطمأنينة وتترسخ بذرة حسن الظن والتوكل. كما تنهى التربية الإسلامية عن ترويع الصغير ولو مزاحًا أو التهديد بالهجر والترك عند الخطأ، لأن هذه الأساليب تصيب مركز الأمان في قلب الطفل وتورثه قلقًا غائرًا لا تزيله المواعظ اللفظية اللاحقة.',
        bodyEn:
          'The Quran portrays family life as a sanctuary of tranquility, affection, and mercy rather than a battleground of chronic tension. When parents embody steady fairness and reliable care even through ordinary disagreements, children absorb grounded trust and emotional calm. Islamic pedagogy also explicitly warns against frightening youngsters even in jest or threatening abandonment over misbehavior, recognizing that such tactics strike straight at a child sense of belonging and leave lasting unease no lecture easily erases.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'neurobiology_of_safety',
        headingAr: 'تأثير التوتر المزمن والخصومات الأسرية في الجهاز العصبي والتعلم',
        headingEn: 'How Chronic Tension and Conflict Affect the Nervous System and Learning',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم الأعصاب والخبرات الضارة المبكرة التي درسها فيليتي وزملاؤه أن تعرض الطفل لمناخ منزلي مشبع بالصراخ المزمن أو الخوف أو عدم التوقع يبقي جهاز الاستجابة للتهديد في حالة استنفار دائم، مما يستهلك الموارد المعرفية المخصصة للانتباه والذاكرة والتنظيم الذاتي. فالعقل المنشغل بمراقبة نبرة صوت الأب أو توتر الأم لا يتفرغ بسهولة لحفظ الدرس أو اللعب الإبداعي. في المقابل يسمح المناخ الهادئ المتوقع بتهدئة التوتر الفسيولوجي ويطلق دوائر التعلم والاستكشاف، كما أن الإصلاح الواضح للخصومات أمام الطفل—حين يرى والديه يعتذران ويتصالحان بهدوء—يعلّمه أن الخلاف قابل للحل الآمن.',
        bodyEn:
          'Neuroscience and landmark adverse-childhood-experience research by Felitti and colleagues illustrate how chronic shouting, fear, or unpredictability keep a child threat-response circuitry locked on high alert—draining cognitive bandwidth meant for attention, memory, and self-regulation. A mind busy tracking sharp tones or household tension struggles to focus on lessons or imaginative play. Steady, predictable calm lowers physiological strain and unlocks learning, while witnessing healthy repair—parents apologizing and resolving friction peacefully—shows children that disagreements need not shatter safety.',
        citationIds: ['REF-P-095', 'REF-P-005', 'REF-P-094'],
      },
      {
        key: 'building_predictability',
        headingAr: 'دور الروتين والاتساق وصدق الوعود في ترسيخ الطمأنينة',
        headingEn: 'Routines, Consistency, and Kept Promises as Pillars of Trust',
        epistemicTag: 'P',
        bodyAr:
          'يتنفس الأمان العاطفي عبر التفاصيل اليومية المتكررة لا عبر المناسبات الاستثنائية. فوضوح أوقات النوم والأكل واللعب، والصدق في الوعود البسيطة وعدم المماطلة فيها، والاعتذار عند الاضطرار لتغيير خطة، كلها تبني لدى الطفل إحساسًا بالنظام والقابلية للتنبؤ. كما يؤدي اتساق موقف الوالدين في القواعد الجوهرية، وترك الجدال حول الخلافات المالية أو الأسرية الكبيرة بعيدًا عن سمع الأطفال، دورًا مباشرًا في حماية الصغير من حمل هموم تفوق عمره وقدرته على الاحتمال.',
        bodyEn:
          'Emotional security breathes through ordinary, repeated reliability rather than rare grand gestures. Predictable sleep, meal, and play rhythms, keeping small promises faithfully, and explaining honestly when plans change build quiet trust in daily order. Consistent parental alignment on essential boundaries—and keeping heavy financial or adult disputes away from young ears—protects children from carrying burdens far beyond their developmental strength.',
        citationIds: ['REF-P-017', 'REF-P-006'],
      },
      {
        key: 'repair_and_seeking_support',
        headingAr: 'إصلاح الصدوع الأسرية ومؤشرات احتياج الطفل إلى دعم إضافي',
        headingEn: 'Repairing Ruptures and Recognizing When Extra Support Helps',
        epistemicTag: 'I',
        bodyAr:
          'لا يخلو أي بيت بشري من لحظات توتر أو فقدان صبر أو تغيرات كبرى مثل الانتقال أو المرض أو الانفصال. غير أن الفرق الحقيقي بين بيت يؤمّن أطفاله وبيت يترك فيهم جراحًا غائرة يكمن في سرعة الإصلاح وصدقه؛ إذ تكفي جلسة دافئة بعد الهدوء يطمئن فيها الوالد طفله بأن الخطأ كان منه هو، وأن محبته له ثابتة لا تتبدل. ومتى ظهرت على الطفل علامات مستمرة كالكوابيس المتكررة، أو الخوف الشديد من الفراق، أو التبول اللاإرادي الراجع بعد انقطاع، أو الانكماش الاجتماعي اللافت، فإن استشارة مختص نفسي للأطفال تساعد الأسرة على ترميم الأمان مبكرًا برفق ومهنية.',
        bodyEn:
          'No human home avoids occasional tension, tired voices, or major transitions such as moving, illness, or divorce. What distinguishes secure households is sincere, timely repair: a warm moment once calm returns where the parent owns their lapse and reassures the child of enduring love. Whenever lasting signals emerge—recurring nightmares, intense separation panic, renewed bedwetting, or marked withdrawal—consulting a qualified child specialist helps families rebuild steadiness early with care and skill.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'استخدام التهديد بالترك أو إخافة الطفل بالشخصيات الوهمية لضبط سلوكه سريعًا.',
      'الظن بأن الخلافات الصاخبة أمام الأطفال لا تؤثر ما دام الوالدان لا يضربانهم.',
      'الخلط بين الأمان العاطفي وبين منع الطفل من مواجهة أي إحباط بسيط أو مسؤولية.',
    ],
    misconceptionsEn: [
      'Using threats of abandonment or frightening imagery as shortcuts to manage behavior.',
      'Assuming loud conflicts leave children unaffected as long as no physical force occurs.',
      'Confusing emotional security with shielding children from every minor frustration or chore.',
    ],
    faqsAr: [
      { q: 'ماذا يفعل الوالدان إذا وقع جدال أمام الطفل بالفعل؟', a: 'المبادرة بطمأنة الطفل بلطف بعد هدوء الموقف، والقول إن الكبار يختلفون أحيانًا لكنهم يتصالحون ويحبونه، مع العمل على حل الخلافات الكبرى بعيدًا عنه مستقبلًا.' },
      { q: 'هل يؤدي انفصال الوالدين حتمًا إلى انعدام الأمان العاطفي لدى الطفل؟', a: 'ليس حتمًا؛ فما يضر الطفل أكثر هو الصراع المستمر وتحويله إلى طرف أو وسيلة ضغط، بينما يخفف التعاون الهادئ والروتين المستقر كثيرًا من أثر الانفصال.' },
    ],
    faqsEn: [
      { q: 'What helps if parents argue in front of a child?', a: 'Once calm returns, gently reassure the child that adults sometimes disagree yet work things out and love them steadily, and keep future tough talks private.' },
      { q: 'Does parental separation inevitably destroy a child sense of security?', a: 'No; ongoing bitter conflict and placing the child in the middle cause the deepest harm, whereas respectful co-parenting and steady routines meaningfully protect wellbeing.' },
    ],
    refIds: ['REF-I-001', 'REF-E-001', 'REF-Q-001', 'REF-S-001', 'REF-P-095', 'REF-P-005', 'REF-P-094', 'REF-P-017', 'REF-P-006', 'REF-P-008'],
  },

  'M04.B02.C01.S01.A03': {
    articleId: 'M04.B02.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يشرح نظرية التعلق بدقة علمية خالية من الوصم وتفكك سوء الفهم الشعبي لأنماط التعلق.',
      importanceEn: 'Explains attachment theory accurately without fatalistic labeling while clarifying common popular misunderstandings.',
      scopeAr: 'نشأة التعلق عند بولبي وأينسوورث، الأنماط الأربعة بوصفها استراتيجيات تكيف، صلتها بالمودة الإسلامية، قابلية التغير والترميم، وحدود التشخيص الذاتي.',
      scopeEn: 'Bowlby and Ainsworth foundations, attachment patterns as adaptive strategies, Islamic warmth parallels, neuroplasticity and earned security, and limits of self-labeling.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع مركزي كثير التداول والاختزال في الفضاء العام ويحتاج عرضًا رصينًا ومطئنًا.',
      sizeRationaleEn: 'Central widely discussed construct requiring accurate, compassionate, non-fatalistic exposition.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'attachment_basics',
        headingAr: 'ما هو التعلق؟ الرابط التكويني بين الرعاية ونظرة الإنسان للعلاقات',
        headingEn: 'What Is Attachment? Linking Early Care and Relational Expectations',
        epistemicTag: 'I',
        bodyAr:
          'التعلق رابط وجداني حيوي وعميق يبنيه الطفل الصغير مع مقدم الرعاية الأساسي الذي يحميه ويطمئنه عند الخوف أو التعب أو الجوع. وليس التعلق ضعفًا أو اعتمادًا مفرطًا يجب كسره مبكرًا، بل هو نظام فطري ذكي يضمن بقاء الإنسان وقربه من مصدر الحماية أثناء عجزه المبكر. ومن خلال تراكم الاستجابات اليومية، يكوّن الطفل تدريجيًا خريطة ذهنية صامتة عن سؤالين أساسيين: هل أنا مستحق للرعاية والمحبة؟ وهل يمكن الاعتماد على الآخرين عندما أحتاج إليهم؟ وتؤثر هذه الخريطة في أسلوب تعامله مع المشاعر والقرب والحدود في مراحل تالية، من غير أن تكون حكمًا أبديًا يستحيل تعديله.',
        bodyEn:
          'Attachment describes the deep, formative emotional bond a young child builds with primary caregivers who offer safety and soothing amid fear, fatigue, or distress. Rather than a weakness to be broken early, it reflects an intelligent survival system keeping vulnerable youngsters near protection. Through repeated everyday interactions, children quietly assemble inner expectations around two core questions: Am I worthy of care? And can others be trusted when I need help? Those internal models shape later comfort with closeness and boundaries without acting as an unchangeable life sentence.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'islamic_lens_bond',
        headingAr: 'الرحمة الفطرية وصلة المودة الأولى في الرؤية الإسلامية',
        headingEn: 'Natural Mercy and Early Bonding in Islamic Perspective',
        epistemicTag: 'T',
        bodyAr:
          'يتناغم المفهوم العلمي للتعلق مع تأكيد القرآن الكريم على عمق الصلة الوجدانية بين الأم ووليدها وحرصه على استبقاء الأنس الجسدي والعاطفي بالرضاعة والحضانة والعطف. وتظهر السيرة النبوية أن المودة الجسدية والابتسامة والإنصات للأطفال أصول فطرية نبيلة تسكن بها القلوب وتنمو عليها الفضيلة، في حين يتعارض القسر والغلظة مع فطرة التآلف التي فطر الله الناس عليها. كما يحمل التراث الأخلاقي رسالة أمل بالغة الأهمية: أن القلب البشري يظل قابلًا للإصلاح والترميم والاستئناس بالرفقة الصالحة مهما عانى من نقص قديم.',
        bodyEn:
          'Attachment science resonates deeply with Quranic portrayals of maternal tenderness and protective care honoring nursing, physical closeness, and attentive custody. Prophetic example treats affectionate hugs, warm smiles, and patient listening toward children as noble expressions nurturing gentle, courageous hearts—standing far apart from harshness. Islamic spiritual heritage adds profound hope as well: human hearts remain open to healing, trust, and renewal through faithful mercy and wise companionship regardless of earlier shortages.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008'],
      },
      {
        key: 'bowlby_ainsworth_patterns',
        headingAr: 'أنماط التعلق بوصفها استراتيجيات تكيف لا وصمات جامدة',
        headingEn: 'Attachment Patterns as Adaptive Strategies Rather Than Fixed Labels',
        epistemicTag: 'P',
        bodyAr:
          'طور بولبي الإطار النظري للتعلق، ثم ترجمته أينسوورث عمليًا عبر ملاحظة سلوك الرضع عند الفراق القصير والعودة، لتصف استجابات مميزة تشمل النمط الآمن الذي يطمئن فيه الطفل لعودة الراعي ويوازن بين القرب والاستكشاف، والنمط القلق المتردد الذي يشتد فيه التشبث عند عدم اتساق الاستجابة، والنمط التجنبي الذي يظهر فيه كبت ظاهري للمشاعر عندما يتكرر صدّ طلبات القرب، فضلًا عن النمط المشوش أو غير المنظم الذي يرتبط أحيانًا ببيئات يمتزج فيها مصدر الحماية بالخوف. ومن الأمانة العلمية التشديد على أن هذه الأنماط استراتيجيات تكيف ذكية حاول الطفل عبرها حماية نفسه في بيئته الأولى، وليست أمراضًا عقلية أو صفات شخصية ثابتة للأبد.',
        bodyEn:
          'Bowlby articulated attachment theory while Ainsworth mapped infant responses empirically during brief separations and reunions. Researchers distinguish secure patterns—where children trust return and balance closeness with exploration—alongside anxious-resistant patterns marked by heightened vigilance when care feels inconsistent, avoidant patterns masking distress where closeness often met dismissal, and disorganized patterns sometimes emerging when a caregiver feels simultaneously protective and frightening. Scientific honesty stresses that these are adaptive coping strategies forged in early surroundings, never psychiatric diagnoses or permanent personality prisons.',
        citationIds: ['REF-E-001', 'REF-P-094', 'REF-P-095'],
      },
      {
        key: 'earned_security_and_limits',
        headingAr: 'إمكانية الأمان المكتسب وحدود اختبارات الإنترنت الشعبية',
        headingEn: 'Earned Security and Limits of Viral Self-Labeling',
        epistemicTag: 'P',
        bodyAr:
          'من أكثر المفاهيم تحررًا وأملًا في أبحاث التعلق الحديثة مفهوم الأمان المكتسب؛ إذ تؤكد الدراسات أن الأشخاص الذين نشأوا في ظروف غير آمنة أو غير متسقة يستطيعون عبر الوعي الذاتي، والعلاقات الراشدة الموثوقة، والمساندة النفسية المهنية عند الحاجة، إعادة بناء نماذجهم الداخلية نحو قدر أكبر من الثقة والاتزان. في المقابل شاع في الإعلام الاجتماعي استخدام اختبارات سريعة تصنّف الناس والشركاء فورًا في خانات جامدة مثل التجنبي والقلق لإلقاء اللوم وقطع الحوار، وهي اختزالات غير منضبطة تتجاهل أثر السياق والظرف والعلاقة الحالية.',
        bodyEn:
          'One of the most hopeful findings in modern attachment science is earned security: people raised amid inconsistency or hardship can cultivate sturdier trust and emotional balance later through self-reflection, dependable adult relationships, and skilled therapeutic support where needed. Conversely, viral social-media quizzes flatten complex human histories into weaponized labels used to blame partners or shut down dialogue, ignoring context, current safety, and mutual capacity to grow.',
        citationIds: ['REF-P-094', 'REF-P-006'],
      },
      {
        key: 'practical_nurturing',
        headingAr: 'ممارسات يومية تبني تعلقًا آمنًا دون استنزاف أو ذنب',
        headingEn: 'Everyday Practices Nurturing Secure Bonding Without Guilt',
        epistemicTag: 'I',
        bodyAr:
          'لا يتطلب التعلق الآمن أمًا أو أبًا معصومين من الخطأ والتعب؛ بل يتأسس على حضور دافئ متاح في معظم الأوقات، والاستجابة الصادقة عند البكاء أو الضيق، والعودة الهادئة بعد الفراق اليومي، وتسمية المشاعر بوضوح، وإصلاح لحظات التوتر عند حدوثها. كما يمنح الأب وأفراد الأسرة الموثوقون دوائر أمان متعددة تثري الطفل وتخفف الضغط عن مقدم الرعاية الواحد. وتذكّر هذه المقاربة كل والد أنه لا يوجد وقت متأخر أبدًا لتحسين جودة الإصغاء وإضافة خطوة جديدة من اللطف والاتساق.',
        bodyEn:
          'Secure bonding never requires flawless parents immune to fatigue or missteps; it rests on warm availability most of the time, reliable comfort during distress, reassuring reunions after daily separations, honest naming of feelings, and calm repair after tense moments. Involved fathers and trustworthy extended relatives form reinforcing circles of safety easing strain on any single caregiver. Above all, it is never too late to deepen listening and add one more steady habit of tenderness.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'اعتبار أنماط التعلق غير الآمنة تشخيصًا مرضيًا نهائيًا لا يقبل الشفاء أو التغيير.',
      'لوم الأم وحدها عن كل صعوبة عاطفية وتجاهل دور الأب والظروف الأسرية والاجتماعية.',
      'استخدام مصطلحات مثل التجنبي أو القلق عبر مقاطع قصيرة لوصم الآخرين والحكم عليهم.',
    ],
    misconceptionsEn: [
      'Viewing insecure attachment patterns as permanent diagnoses impossible to heal.',
      'Blaming mothers alone for every emotional struggle while ignoring fathers and wider stressors.',
      'Weaponizing pop-psychology attachment labels from short videos to dismiss partners or peers.',
    ],
    faqsAr: [
      { q: 'هل يعني ترك الطفل في الحضانة أثناء العمل ضياع التعلق الآمن؟', a: 'كلا؛ إذ يبقى التعلق الآمن ممكنًا تمامًا حين تكون بيئة الرعاية البديلة دافئة ومستقرة، وحين يتاح للوالدين تواصل حنون ومتفرغ عند العودة.' },
      { q: 'هل يمكن للراشد أن يرمم آثار تعلق مضطرب في طفولته؟', a: 'نعم؛ يتيح ما يعرف بالأمان المكتسب عبر الوعي والعلاقات المستقرة والدعم النفسي المتخصص إعادة بناء الثقة والحدود الصحية بالتدريج.' },
    ],
    faqsEn: [
      { q: 'Does enrolling a child in childcare prevent secure attachment?', a: 'No; secure bonding remains well within reach when alternative care is warm and consistent and parents offer calm, attentive connection upon reunion.' },
      { q: 'Can adults heal patterns shaped by unstable early attachment?', a: 'Yes; through earned security—combining reflection, trustworthy adult bonds, and professional support where needed—healthier trust and boundaries grow over time.' },
    ],
    refIds: ['REF-I-001', 'REF-E-001', 'REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-P-094', 'REF-P-095', 'REF-P-006', 'REF-P-008'],
  },

  'M04.B02.C01.S01.A04': {
    articleId: 'M04.B02.C01.S01.A04',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح الفارق بين مخاوف الطفولة النمائية الطبيعية وبين القلق المعطِّل وسبل التهدئة الحكيمة.',
      importanceEn: 'Separates ordinary developmental childhood fears from impairing anxiety and outlines gentle soothing strategies.',
      scopeAr: 'المخاوف العمرية الشائعة كالظلام والانفصال والخيال، أخطاء السخرية والتهديد، التطمين التدريجي، ومؤشرات استشارة المختص.',
      scopeEn: 'Common age-related fears (dark, separation, imagination), harm of mockery or threats, gradual reassurance, and signs warranting specialist care.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي عملي يخدم الوالدين والمربين في التمييز الدقيق والرفق.',
      sizeRationaleEn: 'Practical subtopic helping parents and educators respond gently and accurately.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'normal_fears',
        headingAr: 'المخاوف النمائية جزء طبيعي من تطور خيال الطفل وإدراكه',
        headingEn: 'Childhood Fears as Ordinary Signs of Growing Imagination',
        epistemicTag: 'I',
        bodyAr:
          'تمر كل مرحلة من الطفولة بمجموعة مألوفة من المخاوف لا تدل على جبن الطفل أو ضعف تربيته، بل تكشف عن اتساع إدراكه وخياله مع عدم نضج قدرته بعد على فصل الواقع عن التصور. ففي الرضاعة المبكرة يظهر الفزع من الأصوات العالية وقلق الغرباء والانفصال، وفي سنوات الروضة تتصاعد مخاوف الظلام والوحوش والحيوانات الكبيرة، بينما تبرز في الطفولة المتوسطة مخاوف المرض أو الفقد أو الإخفاق الدراسي أو الرفض الاجتماعي. ويعين إدراك هذه الخريطة الطبيعية الأهل على استقبال الخوف بابتسامة مطمئنة وصبر لا بانفعال واستغراب.',
        bodyEn:
          'Every chapter of childhood brings familiar fears that signal expanding perception and imagination—never cowardice or flawed parenting—before full ability to separate fantasy from reality matures. Infants commonly startle at loud noises, unfamiliar faces, or brief separation; preschoolers often fear the dark, shadows, or imagined creatures; older children begin worrying about illness, loss, school failure, or social rejection. Recognizing this natural map lets parents greet fear with steady warmth rather than impatience or alarm.',
        citationIds: ['REF-I-001', 'REF-P-013'],
      },
      {
        key: 'gentle_guidance_heritage',
        headingAr: 'الرفق وطمأنة القلوب الصغيرة بدل الترويع والسخرية',
        headingEn: 'Reassuring Young Hearts Rather Than Mocking or Frightening',
        epistemicTag: 'T',
        bodyAr:
          'تقوم التربية الإسلامية على حماية الطفل من الفزع المصطنع وصون مروءته وكرامته حين يضعف أو يخاف. فتسخر بعض الأعراف من الولد إذا بكى أو خاف من الظلام بدعوى تعليمه الرجولة، غير أن السيرة النبوية تعلمنا أن الشجاعة الحقيقية تُغرس بالأمان والقدوة الهادئة لا بالاستهزاء الذي يعلّم الكتمان والانكسار. كما أن تعليم الطفل أذكار النوم والطمأنينة الهادئة بصوت مطمئن يورثه أنسًا روحيًا جميلًا شرط ألا يُقرن بتخويف مرعب من العقاب أو الكائنات غير المرئية.',
        bodyEn:
          'Islamic ethics safeguards children from artificial fright and protects dignity whenever young hearts feel vulnerable. Cultural habits sometimes mock a frightened boy under the banner of building toughness, yet Prophetic mercy teaches that real courage grows from security and steady example rather than ridicule teaching shame and concealment. Teaching gentle bedtime prayers in a soothing voice likewise brings serene comfort—so long as spiritual habits remain paired with hope and mercy rather than scary warnings about unseen threats or punishment.',
        citationIds: ['REF-S-001', 'REF-Q-001'],
      },
      {
        key: 'scaffolding_courage',
        headingAr: 'منهجية التدرج والتطمين دون تغذية التجنب الكامل',
        headingEn: 'Gradual Confidence Building Without Reinforcing Avoidance',
        epistemicTag: 'P',
        bodyAr:
          'تشير مبادئ علم النفس المعرفي والسلوكي إلى أن التعامل الناجح مع خوف الطفل يجمع بين التصديق الهادئ لشعوره وبين مرافقته المتدرجة لاقتحام الموقف الآمن خطوة خطوة. فالسخرية وإنكار الخوف بقول ليس هناك شيء يدعوه إلى الكتمان، بينما يؤدي الهروب التام وتجنب كل موقف مقلق إلى ترسيخ الخوف وإقناع الدماغ بأن الخطر حقيقي بالفعل. لذلك تفيد أساليب عملية لطيفة مثل استخدام مصباح ليلي خافت، وتفقد الغرفة معًا بهدوء، واللعب التمثيلي الذي يمنح الطفل دور القائد الشجاع، ومكافأة المحاولة الصغيرة بالثناء الصادق.',
        bodyEn:
          'Cognitive-behavioral research shows that helpful responses validate a child feeling without validating every imagined threat, then gently scaffold gradual steps through safe situations. Dismissing fear abruptly pushes distress underground, while total avoidance quietly teaches the brain that the feared setting truly is dangerous. Simple tools work remarkably well: a soft nightlight, calm room checks, imaginative play letting the child practice mastery, and sincere praise for each small brave step.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'filtering_media_and_adult_talk',
        headingAr: 'ضبط المحتوى المخيف وحماية الطفل من قلق الكبار',
        headingEn: 'Filtering Frightening Media and Adult Anxieties',
        epistemicTag: 'P',
        bodyAr:
          'تؤجج المشاهد السريعة والعنيفة في الألعاب الرقمية ومقاطع الفيديو ومشاهد الأخبار اليومية مخاوف الأطفال بدرجة تتجاوز قدرتهم على التفسير والمعالجة. كما يلتقط الصغار نبرة قلق الوالدين تجاه المرض أو المال أو الأخطار الاجتماعية بدقة لافتة. ومن ثم يمثل إبعاد الأخبار الصادمة والقصص المرعبة عن أوقات النوم، ومشاركة الأهل لحديث مطمئن متوازن يوضح وجود إجراءات حماية وراشدين مسؤولين، خطوة وقائية فعالة تخفف كثيرًا من الكوابيس والتشبث الليلي.',
        bodyEn:
          'Fast, frightening scenes in video clips, games, and evening news routinely overwhelm children capacity to sort fantasy from realistic danger. Young minds also absorb parental worry over illness, finances, or headlines almost instantly. Keeping disturbing media away from bedtime and sharing simple, steady reassurance highlighting the adults and routines protecting the household markedly reduces nightmares and nighttime clinging.',
        citationIds: ['REF-P-017', 'REF-P-006'],
      },
      {
        key: 'when_to_consult',
        headingAr: 'متى يتحول الخوف العادي إلى قلق يحتاج مساعدة متخصصة؟',
        headingEn: 'When Ordinary Fear Calls for Professional Evaluation',
        epistemicTag: 'I',
        bodyAr:
          'يكون الخوف طبيعيًا حين يتراجع تدريجيًا بالتطمين ويسمح للطفل بمواصلة لعبه ودراسته ونومه في معظم الأيام. أما إذا استمر الخوف شديدًا لعدة أشهر، أو منع الطفل من الذهاب إلى المدرسة، أو تسبب في نوبات هلع جسدية، أو ألم مستمر، أو أرق شديد، أو ظهر عقب حادثة صادمة لم تهدأ آثارها، فإن استشارة طبيب أطفال أو مختص نفسي مرخص تصبح خطوة حكيمة ورحيمة تساعد على حماية نمو الطفل وثقته قبل أن يترسخ القلق.',
        bodyEn:
          'Ordinary fears gradually ease with calm support while letting a child play, learn, and sleep reasonably well most days. When intense fear persists for months, blocks school attendance, triggers sharp physical panic, chronic somatic aches, or severe insomnia—or follows a frightening event without fading—consulting a pediatrician or licensed child mental-health specialist offers timely, compassionate relief before anxious loops harden.',
        citationIds: ['REF-I-001', 'REF-P-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'السخرية من خوف الطفل أو إكراهه بعنف على مواجهة الظلام بزعم تقوية شخصيته.',
      'تخويف الطفل من الكائنات الخفية أو الأطباء أو المدرسة لتحقيق طاعة سريعة.',
      'الظن بأن الخوف المستمر الذي يعطل المدرسة والنوم مجرد مرحلة ستزول وحدها دائمًا.',
    ],
    misconceptionsEn: [
      'Mocking a child fear or forcing harsh confrontation to supposedly toughen them.',
      'Using threats about unseen creatures, doctors, or school to force quick obedience.',
      'Assuming severe fear blocking school and sleep will always vanish on its own.',
    ],
    faqsAr: [
      { q: 'ماذا نقول للطفل إذا قال إنه يخاف من وحش تحت السرير؟', a: 'الاعتراف بأن الشعور بالخوف مزعج وحقيقي، ثم التوضيح بلطف أن الوحوش غير موجودة مع تفقد المكان سويًا وطمأنته ببقاء الأمان قريبًا.' },
      { q: 'كيف نتعامل مع قلق الانفصال عند دخول الروضة؟', a: 'وداع قصير ودافئ ومتكرر وواضح يخبر الطفل متى سيعود الوالد، وتجنب التسلل الخفي الذي يزيد الخوف ويهز الثقة.' },
    ],
    faqsEn: [
      { q: 'What helps when a child insists a monster is under the bed?', a: 'Validate that the fear feels uncomfortable, gently clarify monsters are not real, check the room calmly together, and reassure them you are close by.' },
      { q: 'How can parents ease separation anxiety at preschool drop-off?', a: 'Keep goodbyes brief, warm, and predictable while naming when you will return—avoiding sneaking away, which erodes trust.' },
    ],
    refIds: ['REF-I-001', 'REF-P-013', 'REF-S-001', 'REF-Q-001', 'REF-P-003', 'REF-P-004', 'REF-P-017', 'REF-P-006', 'REF-P-001', 'REF-P-008'],
  },

  'M04.B02.C01.S01.A05': {
    articleId: 'M04.B02.C01.S01.A05',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسخ قيمة اللعب بوصفه عمل الطفولة الحقيقي ومحرك النمو المعرفي والوجداني والاجتماعي.',
      importanceEn: 'Establishes play as the genuine work of childhood powering cognitive, emotional, and social growth.',
      scopeAr: 'أنواع اللعب، الهدي النبوي في مداعبة الأطفال، بناء الوظائف التنفيذية واللغة، الفرق بين اللعب الحر والرقمي، ودور الأهل.',
      scopeEn: 'Play types, Prophetic gentleness and play, executive function and language growth, free versus digital play, and supportive adult involvement.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي يصحح النظرة المختزلة للعب بوصفه إهدارًا للوقت.',
      sizeRationaleEn: 'Focused subtopic correcting views of play as wasted time.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'play_as_growth',
        headingAr: 'اللعب ليس إهدارًا للوقت بل مختبر النمو الطبيعي للطفل',
        headingEn: 'Play as Childhood Laboratory Rather Than Wasted Time',
        epistemicTag: 'I',
        bodyAr:
          'يتعامل كثير من الكبار مع اللعب بوصفه مكافأة هامشية تأتي بعد استنفاد الجهد الدراسي أو وسيلة لإلهاء الأطفال عن إزعاج الراشدين. غير أن التناول العلمي والتربوي الدقيق يرى في اللعب النشاط المحوري الذي يختبر عبره الطفل العالم، ويفهم قواعد التبادل والانتظار، ويعبر عن مخاوفه وأفكاره دون خوف من الخطأ، ويطور الإحساس بالفاعلية والإبداع. فحين يبني الصغير بيتًا من المكعبات أو يتقمص دور الطبيب أو البائع، فإنه يتدرب فعليًا على التخطيط والتخيل وحل المشكلات وفهم وجهات نظر الآخرين.',
        bodyEn:
          'Adults frequently treat play as a leftover reward after worksheets or a distraction keeping children quiet. Sound developmental understanding instead recognizes play as childhood core workshop—testing how the world works, practicing turn-taking and rules, voicing fears safely without penalty, and building creative confidence. Whether stacking blocks into a bridge or acting out doctor and patient, a playing child actively rehearses planning, symbolic thinking, problem-solving, and empathy.',
        citationIds: ['REF-I-001', 'REF-P-013'],
      },
      {
        key: 'prophetic_play_heritage',
        headingAr: 'اللعب والمداعبة في الهدي النبوي وتراث المربين المسلمين',
        headingEn: 'Play and Joyful Warmth in Prophetic and Classical Pedagogy',
        epistemicTag: 'T',
        bodyAr:
          'حفل الهدي النبوي بمساحة رحبة للملاطفة واللعب مع الصغار، بما يؤكد أن الوقار لا يناقض الفرح الطفولي ولا يفرض على الطفل صمت الكبار المتكلف. فقد نُقل عن النبي صلى الله عليه وسلم مداعبته للأطفال وتسامحه مع حركتهم أثناء العبادة وسباقه وملاعبته لمن يرعى. كما نبّه علماء التربية المسلمون، ومنهم الغزالي في إحياء علوم الدين، إلى أن منع الصبي من اللعب الجميل وإرهاقه بالتعلم المتواصل يميت قلبه ويبطل ذكاءه وينغّص عليه عيشه، داعيًا إلى إعطاء الطفل نصيبًا رحبًا من اللعب المريح بعد التعلم ليُجدد نشاطه وتعلقه بالمعرفة.',
        bodyEn:
          'Prophetic life preserved generous room for playfulness and joyful warmth with young children, demonstrating that dignity never opposes childhood laughter or requires rigid adult silence. Classical educators reinforced the same insight: Al-Ghazali warned explicitly in Ihya Ulum al-Din that depriving children of wholesome play and overburdening them with uninterrupted study dulls intelligence, dampens the heart, and turns learning sour—recommending balanced restorative play to renew curiosity and vigor.',
        citationIds: ['REF-S-001', 'REF-T-005'],
      },
      {
        key: 'play_types_and_executive_skills',
        headingAr: 'أنواع اللعب وأثره في اللغة والذاكرة العاملة وضبط الذات',
        headingEn: 'Types of Play and Gains in Language, Working Memory, and Self-Control',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث فيجوتسكي وبياجيه أن اللعب يمر بأشكال متنوعة ومتكاملة: اللعب الحركي الذي يقوي التناسق الجسدي والتفريغ الانفعالي، واللعب الإيهامي أو التمثيلي الذي يشكل تربة خصبة لنمو اللغة وتخيل الأدوار الاجتماعية، واللعب البنائي والاستكشافي الذي يغذي الفهم الرياضي والمنطقي، والألعاب الجماعية ذات القواعد التي تدرّب الطفل على كبح الاندفاع وتقبل الخسارة بروح رياضية. وتشير الأدبيات المعرفية إلى أن اللعب التفاعلي الغني يقوّي الذاكرة العاملة والمرونة الذهنية اللازمتين للنجاح المدرسي لاحقًا بأكثر مما يفعله التلقين الجاف المبكر.',
        bodyEn:
          'Research from Piaget and Vygotsky illuminates distinct, complementary forms of play: physical play strengthening coordination and emotional release, pretend play nurturing rich vocabulary and social perspective-taking, constructive play cultivating spatial and logical thinking, and rule-based group games rehearsing impulse control and gracious defeat. Cognitive studies show that lively interactive play builds working memory and mental flexibility vital for later schooling far more effectively than premature rote drilling.',
        citationIds: ['REF-P-013', 'REF-P-014', 'REF-P-096'],
      },
      {
        key: 'free_play_vs_screens',
        headingAr: 'الفارق بين اللعب الحر الحي وبين التسلية الرقمية السلبية',
        headingEn: 'Free Active Play Versus Passive Digital Entertainment',
        epistemicTag: 'P',
        bodyAr:
          'ليست كل شاشة أو لعبة رقمية لعبًا نمائيًا؛ فاللعب الحر غير المنظم في البيت أو الحديقة يترك الطفل قائدًا للفكرة وصانعًا للسيناريو، فيتعلم التعامل مع الملل العابر وتحويله إلى ابتكار جديد. أما المحتوى الرقمي السريع والمكافآت الفورية في الألعاب الإلكترونية فقد تسرق الانتباه المستمر وتقلص قدرة الطفل على التحمل والصبر واللعب التشاركي وجهًا لوجه. لذلك يُنصح بحفظ مساحة يومية محترمة للعب الحر والحركي والتخيلي البعيد عن الشاشات، واستخدام الأجهزة الرقمية ضمن حدود عمرية ووقتية واضحة تضمن بقاء الإنسان سيدًا للأداة.',
        bodyEn:
          'Not every glowing screen qualifies as developmental play; unstructured offline play lets children author the story, wrestle with mild boredom, and transform empty minutes into invention. High-speed digital feeds and rapid reward loops, by contrast, can strain sustained attention, impatience tolerance, and face-to-face cooperation. Protecting daily blocks of screen-free physical and imaginative play while holding clear age boundaries on digital media keeps technology a servant rather than a substitute.',
        citationIds: ['REF-P-006', 'REF-P-017'],
      },
      {
        key: 'adult_role_in_play',
        headingAr: 'كيف يرافق الأهل اللعب دون السيطرة عليه؟',
        headingEn: 'How Parents Can Support Play Without Taking It Over',
        epistemicTag: 'I',
        bodyAr:
          'يكون دعم الكبار للعب في أبهى صوره عندما يتهيأ المكان الآمن والمواد البسيطة القابلة لإعادة التشكيل كالمكعبات والورق والأدوات المنزلية الآمنة، ثم ينزل الوالد إلى مستوى الطفل بفضول حقيقي يتابع قصته ويشاركه وقتًا قصيرًا دون تصحيح كل خطوة أو تحويل اللعب إلى امتحان تعليمي مبطّن. كما يُعد السماح بشيء من الملل غير الضار هدية تربوية لأنه يوقظ خيال الطفل ويحفّز مبادرته المستقلة. وهكذا يتحول اللعب إلى جسر دافئ للمحبة يجد فيه الطفل راحة وبهجة وأساسًا متينًا للتعلم والحياة.',
        bodyEn:
          'Adult support shines brightest when parents offer safe spaces and simple open-ended materials—blocks, paper, art supplies, safe household props—then join briefly at the child level with genuine curiosity, resisting the urge to correct every detail or turn play into a disguised quiz. Allowing modest unscheduled boredom also proves surprisingly valuable, sparking self-directed imagination. Through this gentle balance, play remains a warm bridge connecting family joy with lifelong readiness to learn.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الألعاب الباهظة والإلكترونية أفيد تربويًا من المواد البسيطة المفتوحة للخيال.',
      'حرمان الطفل من اللعب عقابًا دائمًا على أي تقصير دراسي مما يضعف قدرته على التركيز.',
      'تدخل الكبار لتوجيه كل تفصيلة في لعب الطفل وتحويله إلى درس أكاديمي صارم.',
    ],
    misconceptionsEn: [
      'Assuming expensive or electronic toys outperform simple open-ended materials.',
      'Stripping away all play as routine punishment for academic slips, which undermines focus.',
      'Over-directing every moment of play until it loses freedom and turns into a rigid lesson.',
    ],
    faqsAr: [
      { q: 'ماذا يفعل الوالدان إذا اشتكى الطفل من الملل كثيرًا؟', a: 'التفاعل الهادئ مع شعوره دون المسارعة إلى إعطائه شاشة، واقتراح فكرة أولية بسيطة أو صندوق مواد مفتوحة ثم تركه يبتكر لعبته الخاصة.' },
      { q: 'كم يحتاج الطفل من وقت اللعب الحر يوميًا؟', a: 'يحتاج الأطفال في السنوات المبكرة والوسطى إلى مساحات يومية رحبة ومتنوعة من اللعب الحركي والتخيلي تتناسب مع جدول نومهم ودراستهم دون تكديس جدولهم بالأنشطة الإلزامية.' },
    ],
    faqsEn: [
      { q: 'How should parents respond when a child complains of boredom?', a: 'Acknowledge the feeling calmly without rushing to hand over a screen; offer one simple spark or open-ended materials and let them take ownership from there.' },
      { q: 'How much free play do young children generally need?', a: 'Early and middle-grade children benefit from generous daily stretches of active and imaginative play balanced alongside rest and school without over-scheduling every hour.' },
    ],
    refIds: ['REF-I-001', 'REF-P-013', 'REF-S-001', 'REF-T-005', 'REF-P-014', 'REF-P-096', 'REF-P-006', 'REF-P-017'],
  },
};
