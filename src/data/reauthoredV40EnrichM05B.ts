import { ArticleSectionBlock } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Scholarly Enrichment for M05.B03 (3), M05.B05 (2), and M05.B06 (6)
 * Chronic Stress, Trauma Recovery, Caregiver Pitfalls, Learning & Age-Related Disorders,
 * Sleep, Addiction, Psychological Abuse, Burnout, Loneliness, and Adjustment.
 * Strictly non-diagnostic, non-prescribing, urgent medical/crisis triage aware, zero victim blame.
 */

export const REAUTHORED_V40_ENRICH_M05_B: Record<string, ArticleSectionBlock[]> = {
  'M05.B03.C01.S01.A04': [
    {
      key: 'stress_physiology_load',
      headingAr: 'الفرق بين الضغط الحاد العابر والحمل العصبي المزمن المستنزِف',
      headingEn: 'Acute Stress Versus Chronic Allostatic Load Wearing Down Body and Mind',
      epistemicTag: 'P',
      bodyAr:
        'ليس كل توتر عدوًا للإنسان؛ فالضغط القصير المعتدل قبل اختبار أو موعد مهم ينشط اليقظة والتركيز ويساعد على الإنجاز، ثم يعود الجسد بعدها إلى هدوئه الطبيعي. أما الخطورة فتبدأ حين يتحول التوتر إلى حالة مزمنة مستمرة بلا فترات استرداد كافية—كما في نزاعات عائلية يومية، أو ديون متراكمة، أو رعاية مريض دون مساعدة، أو بيئة عمل مهددة. وتصف أبحاث الإجهاد المتصل هذا التراكم بالحمل التكيفي المزمن الذي يبقي هرمونات الاستنفار ومعدل التنبيه في مستوى مرتفع يرهق القلب والمناعة والذاكرة العاملة والنوم.\n\nوتتسلل آثار الضغط المزمن أحيانًا ببطء عبر علامات جسدية وذهنية لا يربطها الإنسان فورًا بالتوتر: صداع متكرر، وشد في الكتفين والفك، واضطراب هضمي، وسرعة استثارة أمام أمور صغيرة، ونسيان متكرر، وصعوبة في اتخاذ قرارات بسيطة. ومن ثم يكون الانتباه المبكر لهذه الإنذارات خطوة وقائية تحول دون تراكم الإرهاق حتى مرحلة الاحتراق أو الانهيار الصحي.',
      bodyEn:
        'Stress is not uniformly harmful; brief manageable pressure ahead of an exam or presentation sharpens focus and readiness, followed swiftly by natural bodily recovery. Danger gathers when pressure turns continuous without real off-switches—relentless workplace threats, mounting debt, unending household conflict, or solo caregiving. Stress-physiology research terms this cumulative wear allostatic load, where prolonged alert signaling strains sleep, immunity, memory, mood steadiness, and cardiovascular health over time.\n\nChronic strain often announces itself quietly through everyday signals people miss linking to stress: lingering headaches, tight jaw or shoulders, upset digestion, snappy patience over tiny inconveniences, foggy forgetfulness, and decision fatigue. Noticing those early body alerts promptly enables calm reset long before exhaustion deepens into clinical burnout or medical breakdown.',
      citationIds: ['REF-P-099', 'REF-P-095', 'REF-P-096'],
    },
    {
      key: 'stress_appraisal_boundaries',
      headingAr: 'إعادة تقييم الضغوط والتخلي عن الكمال الوهمي والانشغال المفرط',
      headingEn: 'Cognitive Appraisal, Letting Go of Perfectionism, and Real Boundaries',
      epistemicTag: 'P',
      bodyAr:
        'تؤكد أبحاث مقياس الضغط المدرك أن أثر الحدث لا يعتمد على حجمه الموضوعي وحده، بل يتفاعل بشدة مع طريقة تفسير الإنسان له وشعوره بالمقدرة على مواجهته. فالعقل الذي يتبنى معيار الكمال الصارم—أو يعتقد أنه مسؤول وحده عن إرضاء الجميع وحل كل مشكلة فورًا—يحوّل حتى الواجبات العادية إلى تهديدات مستنزفة. وفي المقابل يخف الضغط بوضوح حين يتدرب الفرد على فرز المهام إلى ضروري عاجل، ومهم قابل للتأجيل، وغير ضروري يمكن تركه أو تفويضه دون تأنيب ضمير.\n\nكما تساعد العناية بإيقاعات صغيرة يومية—فترة مشي في ضوء النهار، ووجبات منتظمة، وانقطاع واضح عن رسائل العمل خارج أوقاته، وتحدث صريح مع صديق أمين أو مختص—على كسر حلقة الإجهاد المتصل وإعادة الجهاز العصبي إلى وتيرته المتزنة.',
      bodyEn:
        'Research behind perceived-stress measurement confirms that distress reflects not only objective event weight, but also how minds appraise demands against available resources. Rigid perfectionism—or assuming sole duty to please everyone and rescue every crisis immediately—turns ordinary obligations into relentless emergencies. Pressure eases noticeably when people sort tasks calmly into true essentials, deferrable items, and non-essentials safe to drop or delegate without lingering guilt.\n\nSmall repeatable recovery habits compound powerfully as well: brief daylight walks, regular meals, clean boundaries silencing work messages after hours, honest laughter with trusted companions, and professional guidance whenever demands outgrow personal reserves. Steadiness grows from realistic limits rather than heroic self-depletion.',
      citationIds: ['REF-P-099', 'REF-P-098', 'REF-P-015'],
    },
    {
      key: 'stress_faith_rest_stewardship',
      headingAr: 'حق النفس في الراحة والتوازن في الميزان الأخلاقي والإيماني',
      headingEn: 'Honoring Rest and Limits as Ethical Stewardship Rather Than Laziness',
      epistemicTag: 'T',
      bodyAr:
        'تخطئ بعض المفاهيم الثقافية حين تخلط بين الكسل المذموم وبين الراحة المشروعة التي تحفظ الطاقة وتصون المروءة واللطف مع الأهل. وقد رسّخ الهدي النبوي هذا التوازن الدقيق في القاعدة الجامعة التي تذكّر أن للنفس حقًا وللجسد حقًا وللأهل حقًا، فإعطاء كل ذي حق حقه هو أصل الاستقامة المستدامة. فالإنسان الذي يرهق نفسه حتى ينفجر غضبًا في بيته أو يفرّط في صحته لم يحقق إتقانًا بل أضر بأمانته.\n\nومن ثم يصبح التخطيط لأوقات الهدوء والنوم والذكر المتأمل والصحبة الطيبة جزءًا من حسن التدبير لا ترفًا هامشيًا، كما تظل مراجعة الطبيب واجبة إذا استمرت أعراض جسدية أو نفسية ثقيلة رغم تخفيف الأعباء اليومية.',
      bodyEn:
        'Cultural confusion frequently mistakes healthy restorative rest for laziness, equating constant frantic busyness with virtue. Prophetic wisdom drew a remarkably sane line instead—affirming distinct rights for body, soul, and family, and urging believers to honor each fairly so devotion and service remain sustainable. Running oneself ragged until anger spills across loved ones or health collapses serves neither excellence nor integrity.\n\nScheduling genuine sleep, calm unhurried reflection, restorative hobbies, and warm company therefore constitutes responsible stewardship rather than selfish luxury. And whenever physical fatigue, chest discomfort, insomnia, or emotional heaviness persists even after easing daily loads, consulting a licensed clinician protects health wisely and early.',
      citationIds: ['REF-S-001', 'REF-T-002', 'REF-I-001'],
    },
  ],
  'M05.B03.C01.S01.A06': [
    {
      key: 'trauma_recovery_stages_pacing',
      headingAr: 'مراحل التعافي من الصدمة ولماذا يؤدي الاستعجال إلى الانتكاس؟',
      headingEn: 'Phased Trauma Recovery and Why Rushing Processing Can Backfire',
      epistemicTag: 'P',
      bodyAr:
        'تجمع المراجع السريرية المتخصصة في علاج الصدمات النفسية على أن التعافي لا يسير في خط مستقيم سريع، بل يتدرج عبر مراحل متماسكة يبدأ أولها وأهمها بتأمين السلامة والاستقرار: استقرار الجسد والنوم، والحماية من أي تهديد مستمر، وبناء مهارات تهدئة وتثبيت تحفظ حضور الشخص في اللحظة الراهنة قبل فتح ملفات الذكريات المؤلمة. وكثيرًا ما يقع غير المختصين في خطأ حسن النية حين يضغطون على الناجي ليسرد تفاصيل الحدث الصادم مبكرًا، ظنًا أن التفريغ العنيف يداوي الجرح؛ في حين قد يثير ذلك اجترارًا موجعًا وذعرًا مضاعفًا.\n\nوفي المرحلة اللاحقة فقط—وبإشراف معالج نفسي مرخص متمرس في الصدمات—يتم التعامل المتزن مع الذكريات والمعاني المؤلمة عبر طرق مثبتة علميًا، ثم تتلو ذلك مرحلة إعادة الاندماج الآمن في الحياة والعلاقات والمشاريع المستقبلية. ومن الطبيعي تمامًا أن تمر المسيرة ببعض التراجعات المؤقتة قرب ذكرى الحدث أو عند ضغوط مفاجئة، ولا يُعد ذلك فشلًا في الشفاء بل محطة طبيعية تُعالج بلطف واستمرار.',
      bodyEn:
        'Trauma-informed clinical frameworks consistently emphasize phased, nonlinear recovery—anchored first and foremost in safety and stabilization: protecting the survivor from ongoing danger, steadying sleep and daily routines, and teaching grounding skills before revisiting painful memories. Well-meaning friends sometimes push survivors to retell traumatic details prematurely hoping forceful venting brings instant relief; in reality, rushed exposure without readiness frequently triggers overwhelming distress and fresh destabilization.\n\nOnly once reliable safety and grounding hold does trauma-focused processing—guided by a properly trained, licensed clinician—begin integrating painful memories and restoring shattered trust. Rebuilding daily relationships, purposeful routines, and gentle hopes follows steadily afterward. Brief dips around anniversaries or new stressors mark normal pacing rather than failure, inviting patience instead of harsh self-judgment.',
      citationIds: ['REF-P-095', 'REF-P-094', 'REF-E-001'],
    },
    {
      key: 'trauma_removing_shame_guilt',
      headingAr: 'إسقاط اللوم عن الناجي وفهم استجابة التجمد والدفاع الفطرية',
      headingEn: 'Removing Victim Blame and Understanding Involuntary Survival Responses',
      epistemicTag: 'P',
      bodyAr:
        'يحمل كثير من الناجين من الصدمات أو العنف جرحًا خفيًا يوازي الصدمة نفسها: جلد الذات القاسي بالسؤال المؤلم لماذا لم أدافع عن نفسي أو لماذا لم أصرخ أو أهرب؟ وتوضح أبحاث الأعصاب الفطرية أن الدماغ تحت التهديد الحاد لا يعمل كغرفة قرار هادئة، بل ينشط تلقائيًا استجابات بقاء لا إرادية قد تكون القتال أو الهرب أو التجمد أو المسايرة لتقليل الأذى. فالتجمد ليس جبنًا ولا موافقة ولا ضعفًا أخلاقيًا، بل آلية حماية بيولوجية أطلقها الجسد لحفظ الحياة في لحظة تفوق طاقة التحمل.\n\nومن أوجب الواجبات الأخلاقية والشرعية والتربوية ألا يُسأل الناجي أبدًا كيف استفز الجاني أو لماذا سكت طويلًا، بل تقع المسؤولية الكاملة على مرتكب الأذى وحده. وحين يُستقبل الناجي بالتصديق والستر والحماية المهنية والقانونية المناسبة، تبدأ عقدة العار المزيف بالانحلال وتتسع مساحة التعافي والكرامة.',
      bodyEn:
        'Many trauma and abuse survivors carry a secondary wound nearly as heavy as the event itself: relentless self-blame asking why did I not fight back, scream, or escape faster? Survival neurobiology clarifies that under overwhelming threat the nervous system bypasses deliberate reasoning, triggering automatic protective reflexes—fight, flight, freeze, or appease—to minimize harm. Freezing never equals consent, weakness, or cowardice; it is an involuntary lifesaving reflex.\n\nEthical, religious, and social duty therefore places accountability wholly upon the perpetrator and never upon the harmed person. Never interrogate survivors over how they dressed, why they stayed quiet, or why they hesitated. Offering calm belief, privacy, protective legal or medical pathways, and licensed trauma support helps false shame dissolve so dignity and safety return.',
      citationIds: ['REF-P-095', 'REF-I-001', 'REF-E-002'],
    },
    {
      key: 'trauma_spiritual_compassion_not_shame',
      headingAr: 'التكامل الهادئ بين العلاج المهني والطمأنينة الإيمانية دون تسييس للألم',
      headingEn: 'Integrating Spiritual Comfort Gently Alongside Licensed Trauma Care',
      epistemicTag: 'T',
      bodyAr:
        'تكون الطمأنينة الإيمانية ملاذًا رحيمًا للناجين حين تُقدَّم بالرفق والاختيار الحر لا بالإجبار والتأنيب. فالمؤمن المكلوم قد يشعر أحيانًا ببعد مؤقت عن الخشوع أو بغضب مكتوم وحيرة من وقوع الأذى؛ ولا يصح مطلقًا أن يُواجَه هذا التعبير الإنساني باتهام في عقيدته أو تخويف، لأن حتى الأنبياء شكوا بثّهم وحزنهم إلى الله بلطف وصدق. وعندما يتعاون المعالج النفسي الأمين مع القيم الروحية الهادئة التي يرتاح إليها المريض، يتكامل الشفاء النفسي مع أفق المعنى والأمان الإلهي دون إلغاء لضرورة الدواء أو الحماية الواقعية.\n\nوفي حالات الخطر المستمر أو العنف الأسري أو أفكار إيذاء النفس، تأتي إجراءات السلامة الفورية وخدمات الطوارئ وحماية الجهات المختصة في المقام الأول دون تأخير أو مساومة.',
      bodyEn:
        'Spiritual comfort brings deep healing to trauma survivors when offered gently by choice rather than coercion or scolding. Wounded believers occasionally wrestle with numbness in prayer, honest sorrow, or painful bewilderment; answering such humanity with accusations of weak faith adds cruelty to trauma. Prophets themselves voiced deep grief directly before God in candor and hope. When licensed trauma clinicians respect comforting personal faith practices alongside proven care, emotional healing and spiritual peace reinforce one another harmoniously.\n\nWhenever ongoing danger, domestic violence, or self-harm risk persists, immediate physical safety, emergency medical care, and protective safeguarding channels always come first without hesitation, concealment, or false promises.',
      citationIds: ['REF-Q-001', 'REF-T-002', 'REF-E-001'],
    },
  ],
  'M05.B03.C02.S01.A01': [
    {
      key: 'family_accommodation_trap',
      headingAr: 'كيف تُغذي التطمينات المتكررة والانصياع لطقوس القلق المعاناة دون قصد؟',
      headingEn: 'How Well-Meaning Reassurance and Symptom Accommodation Keep Distress Alive',
      epistemicTag: 'P',
      bodyAr:
        'كثيرًا ما تتصرف الأسرة بمحبة صادقة فتستجيب لكل طلب تطمين متكرر في الوسواس القهري أو تعدل حياة البيت بالكامل لتجنب إثارة قلق أحد أفرادها—كغسل الأيدي عشرات المرات نيابة عنه أو تكرار الإجابة عن السؤال نفسه لمنتصف الليل. وتُبيّن أبحاث الأسرة والاضطرابات القلقية أن هذه الاستجابة المسماة التكيف الأسري المفرط تخفف التوتر لدقائق معدودة لكنها ترسل للنظام الخوفي في الدماغ شهادة ضمنية بأن الخطر حقيقي ولا يمكن احتماله، مما يرفع حدة الطلبات تدريجيًا وينهك العائلة كلها.\n\nوالبديل الرحيم لا يكون بالمواجهة القاسية أو السخرية أو المنع المفاجئ العدواني، بل بالتنسيق الهادئ مع مختص نفسي مرخص يضع خطة تدريجية متفقًا عليها: كيف تتوقف الأسرة بلطف واحترام عن تغذية الطقوس مع إبقاء المحبة والاحتضان العاطفي حاضرَين بثبات، قائلة بصوت هادئ أنا أحبك وأعلم أن القلق قوي الآن، لكني لن أكرر هذا الطقس لأننا نتدرب معًا على حريتك منه.',
      bodyEn:
        'Out of genuine devotion, families often reshape entire household routines around severe anxiety or obsessive-compulsive doubts—repeating reassurance questions past midnight, disinfecting surfaces endlessly, or completing checking rituals on a loved one behalf. Clinical family research terms this pattern accommodation: it cools distress briefly for minutes yet accidentally reinforces the brain alarm message that danger truly is unbearable, gradually expanding symptoms and exhausting every relative.\n\nThe compassionate alternative never relies on sudden harsh refusal, ridicule, or punishment. Working calmly alongside a licensed clinician, families replace ritual feeding with steady emotional warmth—saying kindly I love you and know worry feels loud right now, yet I am stepping back from repeating this check because we are cheering for your freedom rather than feeding the anxiety.',
      citationIds: ['REF-P-002', 'REF-P-003', 'REF-I-001'],
    },
    {
      key: 'family_avoiding_armchair_diagnosis',
      headingAr: 'أخطار التشخيص المنزلي وفرض تفسيرات روحية أحادية أو نصائح طبية مرتجلة',
      headingEn: 'Dangers of Armchair Diagnosis, One-Dimensional Labels, and Unqualified Advice',
      epistemicTag: 'I',
      bodyAr:
        'تقع بعض الأسر تحت ضغط الخوف في مزلقين مؤذيين: التسرع في إلصاق تسميات نفسية قاطعة من قراءة منشورات عابرة على الإنترنت—مثل نعت كل مراهق متعب بالنرجسية أو الاكتئاب الحاد أو الفصام—أو القفز مباشرة إلى تفسير كل اضطراب عضوي أو نفسي بأنه أثر غيبي وحيد ومنع المريض من زيارة الطبيب. وكلا المنهجين يظلم المصاب ويحرمه من فهم دقيق لحالته الحقيقية.\n\nكما يُحذّر الأطباء بشدة من اقتراح إيقاف أدوية موصوفة أو تبادل أدوية شخص آخر داخل العائلة باعتبارها متشابهة، لأن لكل جسد وتاريخ طبي حساباته الدقيقة. فالدور الراشد للأسرة هو التحفظ المتواضع عند غير المختصين، وجمع الملاحظات بهدوء، وتشجيع التقييم العلمي المرخص.',
      bodyEn:
        'Under anxious pressure, well-meaning households often slide into two mirror mistakes: slapping alarming clinical labels learned from short social-media clips onto ordinary teenage friction, or reducing every psychiatric or medical symptom solely to unseen spiritual affliction while discouraging doctor visits. Both shortcuts distort reality and delay proper care.\n\nPhysicians also warn emphatically against pressuring relatives to stop prescribed medication suddenly or sharing someone else tablets across household members. Every body, diagnosis, and interaction carries unique safety margins. Mature family stewardship practices humility outside specialist training—recording calm observations, safeguarding privacy, and encouraging timely evaluation from licensed professionals.',
      citationIds: ['REF-I-001', 'REF-E-001', 'REF-T-002'],
    },
    {
      key: 'family_respectful_boundaries_dignity',
      headingAr: 'صناعة بيئة منزلية تحفظ الكرامة وتمنع العزل والتهديد',
      headingEn: 'Building a Home Climate That Preserves Dignity Over Threat or Isolation',
      epistemicTag: 'T',
      bodyAr:
        'يتطلب التعامل الحكيم مع اضطرابات القلق والصدمة والمزاج داخل البيت التوازن الدقيق بين الرحمة والحدود السليمة. فلا ينبغي أن يشعر المريض بأنه تحت رقابة بوليسية دائمة أو تهديد بالطرد والفضيحة بين الأقارب إن تعثّر، كما لا ينبغي أن يُفرض على إخوته الصغار أو شريك حياته الصمت عن أذى لفظي أو سلوكي خطر بحجة المرض. فالبيئة الداعمة تحترم خصوصية المتألم ولا تنشر تفاصيل جلساته وعلاجه على موائد المجالس، وفي الوقت ذاته تحمي سلامة جميع أفراد الأسرة بوضوح وعدل.\n\nوفي حال ظهور أي علامات خطر عاجل على النفس أو الآخرين، يتقدم التدخل الطبي والطوارئ وحفظ الأرواح على كل اعتبار اجتماعي آخر، لأن حفظ النفس والعدل والرحمة هي ركائز البيت المطمئن في الشريعة والأخلاق الإنسانية معًا.',
      bodyEn:
        'Living wisely alongside anxiety, trauma, or mood illness inside a household blends tender mercy with clear, fair boundaries. Patients should never feel policed, threatened with exposure among extended relatives, or stripped of confidentiality over private clinical sessions. Equally, spouses and siblings must never be asked to endure unsafe aggression or severe neglect in silent fear; love protects every member dignity and physical safety alike.\n\nWhenever acute danger toward self or others surfaces, urgent medical help and crisis services override social embarrassment immediately. Honesty, privacy, non-shaming compassion, and firm safety boundaries together anchor a home where healing can genuinely breathe.',
      citationIds: ['REF-S-001', 'REF-I-001', 'REF-E-002'],
    },
  ],
  'M05.B05.C01.S01.A03': [
    {
      key: 'sld_early_signals_school_home',
      headingAr: 'علامات صعوبات التعلم المحددة التي كثيرًا ما يُساء فهمها ككسل أو عناد',
      headingEn: 'Early Signs of Specific Learning Disorders Often Misread as Laziness',
      epistemicTag: 'P',
      bodyAr:
        'كثيرًا ما يُظلم الطفل ذو صعوبات التعلم المحددة—في القراءة أو الكتابة أو الحساب—فيوصَف بالكسل أو الاستهتار أو قلة الذكاء لمجرد أن أداءه الورقي لا يعكس قدراته العقلية الواضحة في الحديث والاستيعاب والتحليل الشفهي. وتوضّح الأدبيات التربوية والسريرية أن الفارق الجوهري يكمن في التفاوت الملحوظ بين الجهد الصادق المبذول والقدرة الذهنية العامة من جهة، وبين صعوبة محددة مستمرة في فك رموز الحروف أو التهجئة أو تنظيم العمليات الحسابية من جهة أخرى.\n\nويشمل التقييم المهني الشامل أولًا فحص السمع والبصر والصحة العامة والنوم والتأكد من كفاية وجودة التدريس السابق قبل الجزم بوجود صعوبة تعلم عصبية نمائية. كما تكتسي الملاحظة المبكرة أهمية بالغة، إذ يجنب التدخل التربوي الدقيق الطفل سنوات من الخجل المدرسي والقلق وتآكل الثقة بالنفس.',
      bodyEn:
        'Children experiencing specific learning disorders—affecting reading decoding, spelling, writing mechanics, or math reasoning—are tragically mislabeled lazy, stubborn, or unintelligent simply because test sheets lag far behind their bright verbal curiosity and reasoning. Clinical and educational consensus highlights a signature discrepancy: sustained earnest effort alongside average or strong overall intelligence, paired with stubbornly specific difficulty in targeted academic circuits despite appropriate teaching.\n\nResponsible assessment always begins by ruling out hearing loss, vision issues, poor sleep, chronic absence, or instructional gaps before concluding a neurodevelopmental learning disorder exists. Early accurate identification shields young learners from years of public humiliation, school avoidance, and eroding self-worth.',
      citationIds: ['REF-P-001', 'REF-P-096', 'REF-E-001'],
    },
    {
      key: 'sld_strengths_accommodations',
      headingAr: 'التكيفات التربوية وحفظ ثقة المتعلم وإبراز مواهبه الحقيقية',
      headingEn: 'Evidence-Based Accommodations and Protecting Learner Dignity and Strengths',
      epistemicTag: 'I',
      bodyAr:
        'لا يعني وجود صعوبة تعلم محددة عجزًا عن النجاح الأكاديمي أو المهني؛ بل يبرع كثير من أصحاب هذه الصعوبات في الفنون والتفكير البصري والهندسة والعمل التطبيقي وريادة الأعمال حين يجدون أدوات مساندة عادلة لا تهينهم. وتشمل التكيفات المثبتة علميًا منح وقت إضافي معقول في الاختبارات، وإتاحة النصوص الصوتية أو الطباعة الواضحة، وتقسيم التعليمات الطويلة إلى خطوات قصيرة، والتركيز على الفهم العميق لا على سرعة النسخ الورقي، مع تدريس علاجي منظم متعدد الحواس بيد مختص تربية خاصة.\n\nويُعد الدور النفسي للوالدين والمعلم حاسمًا؛ إذ يحتاج الطفل أن يُفصل في نظره بين درجته في الإملاء وبين قيمته الإنسانية وإبداعه، وأن يُمتدح جهده وتقدمه التدريجي بدل مقارنته القاسية بإخوته أو أقرانه. فالكلمة المنصفة في الصف والبيت تفتح للمتعلم بابًا واسعًا نحو التعافي من القلق المدرسي والاعتزاز بقدراته.',
      bodyEn:
        'A specific learning disorder never defines a ceiling on academic achievement, leadership, or lifelong contribution. Countless learners flourish in engineering, design, trades, storytelling, entrepreneurship, and scholarship once fair tools remove unnecessary bottlenecks. Proven accommodations include modest extra exam time, audio-assisted reading, uncluttered visual formatting, step-by-step instructions, grading mastery rather than raw handwriting speed, and structured multisensory tutoring delivered by trained specialists.\n\nParents and teachers hold immense psychological leverage: separating spelling errors firmly from a child human dignity, celebrating steady effort rather than sibling comparisons, and highlighting authentic strengths. Fair classrooms replace chronic school dread with pride, curiosity, and genuine lasting mastery without false pity or lowering true potential.',
      citationIds: ['REF-I-001', 'REF-P-096', 'REF-P-015'],
    },
  ],
  'M05.B05.C01.S01.A05': [
    {
      key: 'age_delirium_depression_checks',
      headingAr: 'أهمية التقييم الطبي العاجل للتمييز بين التدهور الإدراكي والهذيان والاكتئاب القابل للعلاج',
      headingEn: 'Urgent Medical Differentiation Among Dementia, Delirium, and Treatable Depression',
      epistemicTag: 'P',
      bodyAr:
        'من أخطر الأوهام الأسرية أن يُسارع البعض إلى اعتبار كل نسيان مفاجئ أو تشوش ذهن لدى كبير السن شيخوخة طبيعية لا حيلة فيها. غير أن الطب المسنّ يؤكد فروقًا جوهرية حاسمة قد تنقذ حياة المريض أو تعيد إليه وعيه كاملًا: فالهذيان الحاد يظهر بسرعة خلال ساعات أو أيام نتيجة عدوى خفية أو جفاف أو تفاعل دوائي أو خلل في الأملاح ويُعد حالة طبية طارئة، كما أن الاكتئاب الشديد أو نقص فيتامينات محددة أو اضطرابات الغدة الدرقية والسمع قد تشبه الخرف تمامًا في ظاهرها لكنها تتحسن بشكل ملموس عند تشخيصها وعلاجها طبيًا.\n\nلذا يستوجب أي تغير ملحوظ في ذاكرة المسن أو سلوكه أو يقظته أو مزاجه تقييمًا طبيًا شاملًا ودقيقًا يراجع جميع الأدوية الحالية والتحاليل المخبرية، ولا يجوز الاكتفاء بالظن المنزلي أو الانتظار السلبي.',
      bodyEn:
        'One dangerous family myth dismisses any sudden forgetfulness, confusion, or behavioral shift in an older adult as inevitable normal aging. Geriatric medicine insists on urgent differentiation because several reversible emergencies masquerade as dementia: acute delirium strikes rapidly across hours or days from hidden infection, dehydration, electrolyte shifts, or drug interactions and demands prompt emergency care, while severe depression, hearing loss, thyroid disorders, or nutritional deficiencies can closely mimic cognitive decline yet respond markedly to medical treatment.\n\nAny noticeable change in an elder memory, alertness, personality, or sleep therefore calls for thorough licensed medical evaluation reviewing every active medication and laboratory panel—never passive resignation or guesswork at home.',
      citationIds: ['REF-P-097', 'REF-E-001', 'REF-P-001'],
    },
    {
      key: 'age_communication_dignity_islam',
      headingAr: 'أدب البر وصيانة الكرامة في التواصل مع كبار السن أثناء التغير الإدراكي',
      headingEn: 'Respectful Communication and Honoring Dignity Throughout Cognitive Change',
      epistemicTag: 'T',
      bodyAr:
        'يحتل بر الوالدين وكبار السن وتوقيرهم منزلة رفيعة في القيم الإسلامية، وتتعاظم هذه الأمانة حين يضعف الإدراك أو تتكرر الأسئلة أو يتعثر النطق. ومن الأخطاء المؤلمة تصحيح كلام المسن بخشونة أمام الضيوف، أو الجدال العقيم معه حول تفصيل تاريخي بسيط يثير توتره، أو مخاطبته بأسلوب طفولي يحطّ من مكانته وخبرته التي عاش بها عقودًا. وفي المقابل توصي أبحاث الرعاية المساندة بجمل هادئة قصيرة، والجلوس بمستوى النظر مع ابتسامة دافئة، وتقليل الضجيج الخلفي، وتأكيد مشاعره بالطمأنينة والحنان قبل توجيه انتباهه بلطف نحو واقع آمن.\n\nكما يحفظ الروتين اليومي البسيط والإضاءة الجيدة والصور العائلية والمألوف من الذكريات والأناشيد أو التلاوات الهادئة قدرًا كبيرًا من الاستقرار النفسي للمسن ويقلل نوبات القلق والهياج المسائية.',
      bodyEn:
        'Honoring elders and caring tenderly for aging parents holds sacred rank in Islamic ethics—deepening all the more when memory fades, questions repeat, or words stumble. Harsher habits wound needlessly: correcting memory slips sharply before guests, arguing endlessly over minor factual mismatches, or speaking in condescending baby talk that erases decades of life wisdom. Supportive dementia-care practice favors unhurried eye-level presence, calm concise sentences, low background noise, validating felt emotion gently, and soft redirection rather than tense debate.\n\nPredictable daily rhythm, soft lighting, familiar family photographs, soothing scents, and beloved gentle recitations or memories preserve meaningful islands of calm and ease evening restlessness substantially.',
      citationIds: ['REF-S-001', 'REF-Q-001', 'REF-P-097'],
    },
    {
      key: 'age_safety_legal_caregiver',
      headingAr: 'تأمين البيئة المنزلية والتخطيط العادل وحماية مقدمي الرعاية من الانهيار',
      headingEn: 'Home Safety, Fair Legal Stewardship, and Protecting Family Caregivers',
      epistemicTag: 'I',
      bodyAr:
        'تجمع الرعاية المسؤولة للمسن بين الرحمة والتنظيم العملي المبكر: إزالة العوائق المسببة للسقوط، وتأمين الإضاءة الليلية والأدوية والمواقد، ووضع بطاقة تواصل بسيطة تحفظ الأمان عند الخروج، والتفاهم العائلي الشفاف والموثق قانونيًا وشرعيًا لحماية أموال المسن وحقوقه من أي استغلال عند ضعف الأهلية. ويشمل التخطيط العادل أيضًا إبعاد كاهل الرعاية عن فرد واحد وحيد—كالابنة غير المتزوجة أو الزوجة المسنة—بالتقاسم المنصف بين جميع الأبناء والاستعانة بالرعاية الطبية والمنزلية المتخصصة متى توفرت.\n\nولا يعد طلب المساندة أو اللجوء إلى خدمات رعاية نهارية أو طبية مؤهلة تقصيرًا في البر، بل هو عين الإحسان إذا حفظ كرامة المسن وسلامته ومنع انهيار من يقومون على خدمته.',
      bodyEn:
        'Responsible elder care unites tender affection with proactive practical protection: clearing trip hazards, adding gentle night lighting, securing stoves and medications safely, arranging discreet identification tools for outings, and preparing transparent ethical-legal stewardship safeguards protecting the elder property and wishes against exploitation if capacity declines. Fairness also demands distributing care beyond a single overloaded relative—sharing duties honestly across siblings and welcoming trained home-health assistance where available.\n\nUsing qualified nursing support or daytime respite programs never violates filial devotion; it preserves the elder safety and dignity while shielding dedicated caregivers from severe physical and emotional collapse.',
      citationIds: ['REF-I-001', 'REF-E-002', 'REF-P-097'],
    },
  ],
  'M05.B06.C01.S01.A01': [
    {
      key: 'sleep_bidirectional_mental_health',
      headingAr: 'العلاقة التبادلية بين النوم والصحة النفسية: لماذا يضاعف الأرق القلق والعكس؟',
      headingEn: 'The Two-Way Link Between Sleep and Mental Health Across Emotions and Memory',
      epistemicTag: 'P',
      bodyAr:
        'ظل الناس طويلًا يظنون أن الأرق مجرد عرض ثانوي يتبع القلق أو الاكتئاب ثم يزول وحده، غير أن أبحاث النوم والأعصاب أثبتت علاقة ثنائية الاتجاه بالغة التأثير: فقلة النوم أو تقطعه المزمن ترفع حساسية مراكز الانفعال في الدماغ وتضعف كبح القشرة الجبهية لها، مما يزيد سرعة الغضب والتشاؤم والقلق في اليوم التالي، بل يفاقم خطر الانتكاس في عدد من اضطرابات المزاج. وفي المقابل يعطّل التوتر المستمر واجترار الأفكار ليلًا هدوء الدخول في النوم العميق، فتتشكل حلقة مفرغة متبادلة.\n\nكما يضطلع النوم الليلي المنتظم بدور لا بديل له في تثبيت الذاكرة العاملة والانتباه وصيانة الجسم؛ ولذلك كثيرًا ما تتحسن مرونة الإنسان العقلية ومزاجه بوضوح بمجرد علاج مشكلات نومه الأساسية بانتظام ووعي.',
      bodyEn:
        'For decades people assumed insomnia was merely a trailing side effect of anxiety or depression destined to vanish automatically. Modern sleep neuroscience reveals a powerful two-way highway instead: chronic short or fragmented sleep heightens emotional reactivity while dimming prefrontal regulation, amplifying next-day irritability, worry, low mood, and relapse risk across several conditions. Conversely, evening worry and racing thoughts block smooth entry into restorative deep sleep, locking in a stubborn feedback loop.\n\nRegular night sleep likewise anchors working memory, decision clarity, immune defense, and bodily repair. Because sleep functions as a core biological foundation rather than optional downtime, addressing persistent sleep trouble directly frequently yields remarkable ripple gains in mood resilience and clear thinking.',
      citationIds: ['REF-P-096', 'REF-P-005', 'REF-P-098'],
    },
    {
      key: 'sleep_cbt_i_medical_causes',
      headingAr: 'أولوية العادات السلوكية المثبتة ومتى يلزم استبعاد الأسباب العضوية؟',
      headingEn: 'Behavioral Sleep Care First and When Medical Screening Becomes Necessary',
      epistemicTag: 'I',
      bodyAr:
        'يتفق المختصون على أن العلاج المعرفي السلوكي للأرق وتصحيح عادات النوم يأتيان في صدارة الحلول الآمنة طويلة الأمد قبل التفكير في المهدئات، ويشمل ذلك: تثبيت موعد الاستيقاظ يوميًا، وتقليل الضوء الأزرق الساطع والشاشات قبل النوم، وتجنب المنبهات كالكافيين في المساء، وتخصيص الفراش للنوم والراحة لا للعمل أو الجدال وتصفح الأخبار، ومغادرة السرير مؤقتًا إلى نشاط هادئ خافت إذا طال الاستيقاظ المتوتر بدل التقلب القلق.\n\nكما ينبغي استشارة طبيب لتقييم الأسباب الطبية عند وجود شخير مرتفع أو اختناقات وتوقف متقطع للتنفس أثناء النوم أو حركة متعبة متكررة في الساقين أو نعاس نهاري خطير أثناء القيادة، إذ تحتاج هذه الحالات فحصًا وتشخيصًا محددًا ولا تُعالج أبدًا بوصف منومات عشوائية دون إشراف طبي مباشر.',
      bodyEn:
        'Clinical guidelines consistently recommend cognitive-behavioral therapy for insomnia alongside steady sleep-hygiene habits as safe first-line care before reaching for sleeping pills. Core anchors include consistent daily wake times, dimming screens before bed, cutting late-day caffeine, reserving the bed strictly for rest rather than work or alarming news feeds, and gently stepping out briefly into soft quiet activity if tense wakefulness drags on.\n\nPrompt medical screening matters equally whenever warning signs appear: loud snoring paired with choking pauses in breathing, relentless leg restlessness, or hazardous daytime drowsiness behind the wheel. Such patterns require formal diagnostic sleep evaluation—never random self-medication or unmonitored sedatives borrowed from relatives or online advice.',
      citationIds: ['REF-P-005', 'REF-E-001', 'REF-I-001'],
    },
  ],
  'M05.B06.C01.S01.A03': [
    {
      key: 'addiction_brain_reward_compassion',
      headingAr: 'كيف يُعاد تشكيل دوائر المكافأة والتحكم في الإدمان ولماذا لا يكفي الوعظ؟',
      headingEn: 'How Addiction Reshapes Reward and Control Circuits Beyond Pure Willpower',
      epistemicTag: 'P',
      bodyAr:
        'أثبتت أبحاث التصوير العصبي وبيولوجيا الإدمان—التي لخصتها دراسات نورا فولكو وزملائها—أن الإدمان على المواد أو السلوكيات القهرية يمثل اضطرابًا طبيًا ونفسيًا مزمنًا قابلًا للتعافي، لا مجرد قلة حياء أو غياب إرادة. فالتعاطي المتكرر يعيد برمجة دوائر الدوبامين والمكافأة بحيث تضعف استجابة الإنسان للمتعة اليومية الطبيعية كالأسرة والطعام والهوايات، وتشتد اللهفة أمام أي مثير مرتبط بالمادة، بينما تتراجع قدرة الفصوص الأمامية على كبح الاندفاع رغم رؤية الضرر الواضح.\n\nومن ثم فإن اختزال العلاج في التوبيخ الأخلاقي أو العزل القسري أو الوعظ وحده يفشل غالبًا ويضاعف العار الذي يدفع المريض لإخفاء تعاطيه والانتكاس بصمت. بينما يجمع المسار الفعال بين التدخل الطبي والعلاج النفسي السلوكي وإعادة بناء البيئة والصحبة الداعمة وتثبيت الأمل في الرحمة الإلهية والتوبة المفتوحة الصادقة.',
      bodyEn:
        'Neuroimaging and addiction-biology syntheses—including Nora Volkow landmark reviews—demonstrate that substance and severe compulsive addictions reflect chronic, treatable brain-behavior conditions rather than mere stubbornness or moral decay. Repeated exposure recalibrates dopamine reward and stress networks, blunting ordinary joy from family, food, and hobbies while supercharging cue-triggered craving and weakening prefrontal braking capacity even in full view of real harm.\n\nReducing care solely to scolding, shame, or moral lecturing therefore backfires reliably, driving relapse underground behind secrecy. Effective recovery integrates evidence-based medical support, behavioral relapse-prevention therapy, redesigned daily environments, sober community support, and warm spiritual hope honoring honest fresh starts rather than permanent condemnation.',
      citationIds: ['REF-P-101', 'REF-P-095', 'REF-E-001'],
    },
    {
      key: 'addiction_withdrawal_medical_emergency',
      headingAr: 'تحذير طبي حاسم بشأن خطورة التوقف المفاجئ غير المراقب عن بعض المواد',
      headingEn: 'Critical Medical Safety Warning About Unsupervised Withdrawal',
      epistemicTag: 'P',
      bodyAr:
        'من أهم المعلومات المنقذة للحياة في موضوع الإدمان التنبيه الصريح إلى أن التوقف المفاجئ في المنزل دون إشراف طبي قد يشكّل خطرًا جسديًا جسيمًا أو مميتًا في بعض المواد—لا سيما الكحول والمهدئات والأدوية المنومة من فئة البنزوديازيبينات وبعض المواد الثقيلة—حيث قد تحدث تشنجات خطيرة، أو اضطراب حاد في القلب وضغط الدم، أو هذيان مرتبك، أو جفاف شديد. ولذلك يجب دائمًا طلب تقييم طبي متخصص لتقرير الحاجة إلى خطة إزالة سموم آمنة داخل مرفق طبي مرخص أو تحت مراقبة لصيقة.\n\nكذلك لا يقدّم هذا النص أي تعليمات وصفية أو خطط ذاتية لجرعات أو بدائل علاجية، ويدعو إلى التوجه الفوري للطوارئ عند ظهور علامات انسحاب شديدة مثل الارتعاش العنيف أو الهلوسة أو فقدان الوعي أو ألم الصدر أو أفكار إيذاء النفس.',
      bodyEn:
        'One of the most lifesaving truths about substance dependence is that abrupt unsupervised stopping at home can trigger severe—even fatal—medical complications for certain substances, notably alcohol and sedative-hypnotics such as benzodiazepines, alongside heavy dependence risking severe dehydration, cardiac instability, confusion, seizures, or overwhelming rebound distress. Qualified medical assessment should always determine whether supervised detoxification in a licensed facility is required.\n\nThis educational article provides zero prescribing instructions or self-tapering formulas. Seek immediate emergency medical attention whenever intense withdrawal signs arise—severe tremors, confusion, hallucinations, high fever, chest pain, fainting, seizures, or acute thoughts of self-harm.',
      citationIds: ['REF-P-101', 'REF-E-001', 'REF-E-002'],
    },
    {
      key: 'addiction_family_boundaries_dignity',
      headingAr: 'حدود الأسرة الصحية بين الرحمة المساندة ومنع التمكين المؤذي',
      headingEn: 'Healthy Family Boundaries Balancing Mercy With Ending Harm Enabling',
      epistemicTag: 'I',
      bodyAr:
        'تتمزق الأسر أحيانًا بين خيارين قاسيين غير نافعين: تغطية سلوكيات الإدمان وتسديد تبعاتها المالية والقانونية بلا حدود بدافع الخوف من الفضيحة، أو القطيعة الغاضبة القاسية والإهانة العلنية. وتؤكد برامج دعم الأسر المتخصصة أن الموقف الأرحم والأنجع هو الجمع بين المحبة الصادقة والحدود الواضحة الحازمة: إعلان رفض الإدمان وسلوكه المؤذي وحماية سلامة الأطفال والمال وكرامة البيت، مع إبقاء باب التشجيع والدعم مفتوحًا متى اختار المصاب الدخول الفعلي في خطة علاجية مرخصة.\n\nكما يُنصح بأن تحصل الأسرة ذاتها على دعم إرشادي وتأهيلي خاص بها كي تتحرر من الشعور المزمن بالذنب أو السيطرة القهرية وتتعافى من أثر العيش الطويل وسط الأزمة.',
      bodyEn:
        'Families often swing painfully between two unhelpful extremes: rescuing and concealing every financial or legal consequence indefinitely out of fear of shame, or explosive rejection and public humiliation. Evidence-based family-support approaches champion a steadier middle path uniting honest care with firm protective boundaries—protecting children, finances, and household safety clearly while keeping encouragement open the moment the loved one commits to licensed recovery care.\n\nEqually vital is dedicated family counseling or peer support so relatives step out of exhausting rescue loops, shed false guilt over causes beyond their control, and heal their own nervous systems alongside recovery.',
      citationIds: ['REF-I-001', 'REF-P-101', 'REF-T-002'],
    },
  ],
  'M05.B06.C01.S01.A04': [
    {
      key: 'psych_abuse_patterns_invisible',
      headingAr: 'ملامح الأذى النفسي الخفي الذي يتآكل معه الأمان الداخلي بالتدريج',
      headingEn: 'Patterns of Invisible Psychological Abuse Eroding Inner Safety Gradually',
      epistemicTag: 'P',
      bodyAr:
        'يكتسب الأذى النفسي والعاطفي خطورته الخاصة من كونه لا يترك كدمة ظاهرة على الجلد، فيتأخر الضحية والمحيطون طويلًا في تسميته باسمه الحقيقي. ويتخذ هذا الأذى أنماطًا متكررة لا مجرد خلاف عابر أو لحظة غضب نادرة، منها: التحقير المستمر والسخرية من العقل أو الشكل، والتشكيك المتعمد في ذاكرة الضحية وإدراكه للواقع، والتهديد بالطرد أو الفضيحة أو حرمان الأولاد، والعزل التدريجي عن الأهل والأصدقاء، والمراقبة القهرية للمال والهاتف والخطوات، وتحويل كل شكوى مشروعة إلى هجوم يتهم الضحية بالحساسية أو الجنون.\n\nوتؤكد الأدبيات السريرية أن هذا التآكل المستمر يخلّف آثارًا حقيقية على الدماغ والنفس لا تقل أحيانًا عن الأذى الجسدي، مثل فقدان الثقة بالنفس، والقلق المزمن، واضطراب النوم، والاعتماد القسري على رضا المؤذي لتجنب العقاب، والارتباك الشديد في اتخاذ أبسط القرارات اليومية.',
      bodyEn:
        'Psychological and emotional abuse carries a uniquely insidious danger: it leaves zero visible bruises, often keeping both victims and onlookers slow to name what is happening. Unlike occasional heated arguments followed by sincere repair, abuse unfolds as a recurring pattern of control and degradation: chronic belittling and mockery, deliberate reality-distortion undermining trust in one own memory, threats of abandonment, exposure, or losing children, gradual isolation from relatives and friends, rigid surveillance over money and phones, and reversing legitimate hurt into accusations that the victim is crazy or overly sensitive.\n\nClinical trauma evidence demonstrates that prolonged invisible erosion inflicts injuries every bit as tangible as physical blows—shattered self-trust, chronic hyper-vigilance, insomnia, anxious fawning to appease anger, and painful paralysis around ordinary daily decisions.',
      citationIds: ['REF-P-095', 'REF-P-094', 'REF-I-001'],
    },
    {
      key: 'psych_abuse_no_blame_islamic',
      headingAr: 'الموقف الأخلاقي والشرعي الحازم: تحريم الإيذاء وبطلان تبريره بالقوامة أو البر',
      headingEn: 'Firm Ethical and Islamic Stance Prohibiting Harm and Rejecting Misused Authority',
      epistemicTag: 'T',
      bodyAr:
        'يحرّم الإسلام الإضرار بالآخرين تحريمًا قاطعًا جامعًا في القاعدة النبوية الأصيلة لا ضرر ولا ضرار، ولا يجيز أبدًا استخدام آيات القوامة أو البر أو الطاعة غطاءً لتبرير الإهانة أو الإذلال أو الحصار أو التخويف. فالقوامة في التصور القرآني الصحيح مسؤولية رعاية وإنفاق وحماية ورفق ومودة ورحمة، لا سلطة تسلّط واستعلاء؛ وبر الوالدين يحفظ الاحترام واللطف لكنه لا يلغي كرامة الإنسان ولا يُجبره على قبول الظلم المدمر لنفسه أو أبنائه.\n\nوتقع مسؤولية الإيذاء كاملة على من يمارسه وحده، ولا يُقبل أبدًا سؤال الضحية لماذا صبرت أو ماذا فعلت حتى استفزه. فالتسمية الصريحة للظلم خطوة أخلاقية أولى نحو رفع الأذى وإقامة العدل وحفظ النفوس الضعيفة.',
      bodyEn:
        'Islamic ethics condemns harm unequivocally through the foundational Prophetic principle prohibiting both causing and reciprocating harm. Texts honoring family stewardship, guardianship, or filial respect may never be twisted to license humiliation, surveillance, terror, or isolation. Sound Quranic guardianship denotes accountable care, protection, provision, tenderness, and mutual mercy—never domination; filial respect never requires absorbing destructive cruelty or endangering children.\n\nAccountability rests entirely upon the abuser, never upon the person mistreated. Asking victims how they provoked cruelty or why they endured silently adds cruel injustice atop injury. Naming harm clearly and truthfully is the first moral duty protecting vulnerable souls.',
      citationIds: ['REF-S-001', 'REF-Q-001', 'REF-T-002'],
    },
    {
      key: 'psych_abuse_safety_planning',
      headingAr: 'أولوية التخطيط الآمن للسلامة والتعافي التدريجي بعد الخروج',
      headingEn: 'Safety Planning First and Gentle Rebuilding After Leaving Harm',
      epistemicTag: 'I',
      bodyAr:
        'عند وجود أذى نفسي متصاعد أو خطر عنف جسدي محتمل، تسبق خطط السلامة العملية كل اعتبارات المواجهة العاطفية؛ إذ قد يزيد كشف النية المفاجئ بالمغادرة خطر الانتقام أحيانًا. ولذلك توصي جهات الحماية المتخصصة بالتخطيط السري الهادئ بالتعاون مع شخص أمين أو مختص حماية مرخص أو خدمات الطوارئ والخطوط الساخنة المحلية، وتأمين نسخ من الوثائق الضرورية ووسيلة تواصل ومكان مبيت آمن عند الطوارئ.\n\nوبعد بلوغ مساحة الأمان الحقيقي، يبدأ التعافي التدريجي عبر استعادة الثقة في الإدراك الشخصي، وإعادة وصل الروابط العائلية والصديقة الداعمة، والعمل مع معالج صدمات مرخص إن أمكن. فالصبر بعد النجاة يصنع حياة متزنة مصونة الكرامة لا تُبنى على الخوف أو إرضاء الأذى.',
      bodyEn:
        'Whenever escalating emotional abuse or potential physical danger exists, practical safety planning comes well before emotional confrontation, because abruptly announcing plans to leave can sometimes heighten retaliation risk. Protective specialists recommend discreet preparation alongside a trusted ally, licensed domestic-violence or legal advocate, or local emergency and crisis hotlines—securing copies of vital documents, a safe phone option, and a secure place to stay if sudden exit becomes necessary.\n\nOnce real safety is established, gentle healing unfolds over time: rebuilding trust in personal perception, reconnecting with warm supportive community, and engaging licensed trauma therapy where accessible. Life after harm can slowly regain calm dignity anchored in respect rather than vigilance and fear.',
      citationIds: ['REF-I-001', 'REF-E-002', 'REF-P-095'],
    },
  ],
  'M05.B06.C01.S01.A06': [
    {
      key: 'burnout_three_dimensions',
      headingAr: 'أبعاد الاحتراق الوظيفي والتمييز الدقيق بينه وبين الاكتئاب السريري',
      headingEn: 'Core Dimensions of Burnout and Distinguishing It From Clinical Depression',
      epistemicTag: 'P',
      bodyAr:
        'عرّفت الأبحاث المعتمدة عالميًا الاحتراق الوظيفي بأنه متلازمة مهنية تنشأ عن إجهاد عمل مزمن غير مدار بنجاح، وتتضح في ثلاثة أبعاد مترابطة: إنهاك جسدي وعاطفي عميق يشعر معه الإنسان أنه أفرغ بطاريته تمامًا، وتباعد ذهني أو فتور وتشاؤم متزايد تجاه العمل أو المراجعين، وتراجع الإحساس بالكفاءة والجدوى الشخصية. ويمكن أن يمتد منطق مشابه إلى أعباء الرعاية الأسرية الطويلة حين تنعدم المساندة والراحة.\n\nويختلف الاحتراق مبدئيًا عن الاكتئاب السريري في أن أعراضه تتركز حول مجال العمل أو دور الرعاية وتخف جزئيًا عند أخذ راحة حقيقية أو تغيير البيئة، بينما يميل الاكتئاب للامتداد إلى كل مجالات الحياة حتى الهوايات والراحة. غير أن تواصل الاحتراق المهمل قد يتقاطع مع الاكتئاب أو يمهّد له، لذا يظل الفحص المهني ضروريًا عند استمرار الأعراض الثقيلة أو فقدان المعنى الشامل.',
      bodyEn:
        'International workplace-health frameworks define burnout as an occupational phenomenon rooted in chronic, unmanaged work stress showing three core dimensions: deep emotional and physical exhaustion, growing mental distance or cynicism toward job duties and clients, and slipping sense of efficacy or accomplishment. Parallel exhaustion also strikes long-term unpaid caregivers operating relentlessly without backup.\n\nBurnout initially differs from clinical depression in remaining tethered chiefly to the exhausting role—easing somewhat during extended rest or healthier environments—whereas depression tends to flatten pleasure and hope across nearly every domain of life. Still, prolonged untreated burnout can overlap with or trigger clinical depression; persistent heavy distress always merits formal clinical review rather than endless endurance.',
      citationIds: ['REF-P-099', 'REF-P-098', 'REF-E-001'],
    },
    {
      key: 'burnout_organizational_personal',
      headingAr: 'معالجة جذور الاحتراق بين إصلاح بيئة العمل وحدود الحماية الشخصية',
      headingEn: 'Addressing Burnout Root Causes Across Workplaces and Personal Boundaries',
      epistemicTag: 'I',
      bodyAr:
        'لا تُحل أزمة الاحتراق بإلقاء عبئها على الموظف وحده عبر دورات تنفس قصيرة بينما تستمر ساعات العمل المجحفة وغموض المهام وانعدام التقدير والعدل. وتشمل الإصلاحات المؤسسية الجادة وضوح التوقعات، وتوزيع المهام بإنصاف، ومنع الرسائل القهرية خارج الدوام، وإتاحة الإجازات الفعلية دون ابتزاز، والاعتراف الصادق بالجهد المبذول. وعلى المستوى الشخصي تساعد الحدود الواضحة، وتخفيف الكمال القهري، وفصل الهوية الذاتية عن المنصب وحده، وتغذية الروابط الأسرية والهوايات غير الإنتاجية، على استعادة التنفس الهادئ.\n\nوفي حال استمرار الخفقان أو الأرق أو الإحباط الشديد، يمثل التحدث الصريح مع طبيب أو مختص نفسي خطوة ناضجة تقي من انهيار صحي أوسع.',
      bodyEn:
        'Short mindfulness workshops alone never cure burnout when chronic overload, role ambiguity, unfair recognition, and constant after-hours messaging stay untouched. Serious institutional repair clarifies expectations, distributes loads equitably, protects genuine off-duty rest, discourages fear-driven urgency, and honors steady effort honestly. On a personal level, clear boundaries, releasing compulsive perfectionism, separating identity from job titles, and nourishing non-productive hobbies and family warmth replenish inner reserves meaningfully.\n\nWhenever insomnia, panic symptoms, or heavy emotional numbness lingers despite schedule relief, consulting a licensed clinician or physician protects health proactively before deeper breakdown takes hold.',
      citationIds: ['REF-I-001', 'REF-P-099', 'REF-T-002'],
    },
  ],
  'M05.B06.C01.S01.A07': [
    {
      key: 'loneliness_health_impact_distinction',
      headingAr: 'الفرق بين الوحدة المؤلمة والخلوة النافعة وأثر العزلة المزمنة على الجسد والنفس',
      headingEn: 'Distinguishing Painful Loneliness From Restorative Solitude and Health Risks',
      epistemicTag: 'P',
      bodyAr:
        'تخطئ كثير من المفاهيم حين تخلط بين الوحدة المؤلمة وبين الخلوة الاختيارية الهادئة؛ فالخلوة الواعية التي يختارها الإنسان للتأمل والذكر والقراءة واستجماع النفس مورد روحي ونفسي نافع، بينما الوحدة هي ذلك الشعور الذاتي الثقيل بغياب القرب والتفاهم والحضور الصادق، وقد يغرق فيها الإنسان وهو داخل بيت مزدحم أو بيئة عمل صاخبة. وقد كشفت دراسات وبائية واسعة النطاق أن العزلة والوحدة المزمنتين تمثلان عامل خطر حقيقيًا على الصحة النفسية والجسدية، يرتبط بارتفاع احتمالات الاكتئاب والقلق وتراجع جودة النوم وبعض مشكلات القلب والمناعة.\n\nكما يُنتبه إلى مفارقة التواصل الرقمي: فالتصفح السلبي والمحادثات السطحية قد تمنح تسلية سريعة لكنها تزيد أحيانًا الإحساس بالفراغ والمقارنة القاسية حين تحل محل اللقاء البشري الحقيقي والصوت الدافئ والمشاركة المباشرة في الفرح والحزن.',
      bodyEn:
        'People frequently confuse painful loneliness with healthy chosen solitude. Intentional quiet solitude—chosen briefly for prayer, reflection, reading, or creative calm—restores the soul, whereas loneliness reflects the painful inner gap between desired closeness and felt disconnection, striking even inside crowded offices or bustling family homes. Large-scale public-health research documents that chronic loneliness and isolation constitute serious risks for both psychological and physical health, correlating with elevated depression, anxiety, disrupted sleep, and cardiovascular strain.\n\nModern digital tools sharpen the paradox: passive scrolling and brief superficial chats distract momentarily yet often deepen emptiness and harsh comparison whenever they replace unhurried face-to-face warmth, shared meals, and real presence in sorrow or joy.',
      citationIds: ['REF-P-098', 'REF-P-097', 'REF-I-001'],
    },
    {
      key: 'loneliness_practical_reconnection',
      headingAr: 'خطوات متدرجة لإعادة بناء الروابط الدافئة دون تكلف أو استعجال',
      headingEn: 'Gentle Steps for Rebuilding Warm Human Connection Without Forcing It',
      epistemicTag: 'I',
      bodyAr:
        'يُشبه بناء الصحبة الصادقة في سن الرشد غرس شجرة لا تتسارع بيوم واحد؛ بل تبدأ بخطوات بسيطة قابلة للاستمرار: المبادرة بسؤال صادق عن جار أو قريب، والالتزام بحضور نشاط تطوعي أو علمي أو رياضي أو حلقة مسجد منتظمة تتيح التلاقي المتكرر، وتحويل اللقاءات الرقمية القصيرة إلى اتصال صوتي أو زيارة حقيقية عند الإمكان. وتثبت أبحاث الانتماء الاجتماعي أن العلاقات العميقة تتكون غالبًا عبر الألفة المتكررة والمشاركة في عمل مشترك ذي معنى أكثر مما تتكون عبر لحظات تعارف استعراضية.\n\nأما إذا كانت الوحدة مرتبطة بقلق اجتماعي شديد أو فقد قريب أو خوف متجذر من الخذلان، فإن البدء الهادئ مع مختص نفسي أو مجموعة دعم موثوقة ييسّر استعادة الثقة بالنفس والآخرين بتدرج رحيم وآمن.',
      bodyEn:
        'Rebuilding real friendship in adulthood resembles tending a young tree rather than flipping a light switch. Small repeatable openings matter most: checking warmly on a neighbor or relative, showing up consistently at a study circle, mosque gathering, volunteer effort, or walking group where natural familiarity grows, and turning quick text threads into voice calls or shared tea whenever possible. Belonging research affirms lasting bonds spring far more reliably from steady repeated contact around shared purpose than from dazzling first impressions.\n\nWhenever stubborn loneliness intertwines with heavy social anxiety, deep bereavement, or bruised fear of betrayal, partnering gently with a licensed clinician or safe peer community builds confidence step by steady step.',
      citationIds: ['REF-I-001', 'REF-S-001', 'REF-P-098'],
    },
  ],
  'M05.B06.C01.S01.A08': [
    {
      key: 'adjustment_normal_grief_boundary',
      headingAr: 'كيف يُفرَّق بين استجابة التكيف الصعبة وبين الحزن الطبيعي أو اضطراب آخر؟',
      headingEn: 'Distinguishing Adjustment Disorder From Normal Stress Grief and Other Conditions',
      epistemicTag: 'P',
      bodyAr:
        'يواجه كل إنسان تقريبًا أحداثًا كبرى تهز استقراره—كطلاق، أو انتقال مفاجئ إلى بلد آخر، أو تسريح من العمل، أو تشخيص مرضي ثقيل، أو رسوب غير متوقع—فينشأ توتر وحزن طبيعيان يأخذان وقتهما ثم يخفّان تدريجيًا. وفي المعايير السريرية يُميَّز اضطراب التكيف حين تكون شدة الأعراض الوجدانية أو السلوكية لافتة ومؤثرة بوضوح في النوم والعمل والعلاقات بصورة تفوق المتوقع من سياق الحدث، وتستمر عادة لبضعة أشهر بعد وقوعه دون أن تنطبق معايير اضطرابات أخرى أعمق كالاكتئاب الجسيم أو اضطراب كرب ما بعد الصدمة.\n\nولهذا يُعد هذا التشخيص محصورًا بالطبيب أو المختص النفسي المرخص وحده، لأنه يتطلب موازنة السياق الشخصي والثقافي بدقة حتى لا تُصنَّف الاستجابات الإنسانية الطبيعية مرضًا، ولا يُترك شخص يعاني تعطلًا حادًا دون رعاية في الوقت المناسب.',
      bodyEn:
        'Nearly everyone meets life jolts that shake inner balance—divorce, sudden relocation, job loss, serious medical diagnosis, or unexpected academic failure—triggering legitimate sorrow and tension that usually settle slowly over time. Clinical frameworks describe adjustment disorder when emotional or behavioral distress becomes notably disproportionate to ordinary context and impairs sleep, work, study, or relationships within months of an identifiable stressor, without meeting full criteria for deeper conditions such as major depression or post-traumatic stress disorder.\n\nOnly a licensed clinician can make that distinction fairly—weighing cultural norms, personal resources, and symptom trajectory so normal human grief is never over-pathologized while real impairing distress still receives timely support.',
      citationIds: ['REF-P-001', 'REF-P-099', 'REF-E-001'],
    },
    {
      key: 'adjustment_recovery_escalation',
      headingAr: 'دعم التعافي في مرحلة التغيير ومؤشرات الحاجة لتصعيد الرعاية الطبية',
      headingEn: 'Practical Support During Life Transitions and Red Flags to Escalate Care',
      epistemicTag: 'I',
      bodyAr:
        'يستجيب اضطراب التكيف عادة بشكل مشجع للتدخل المبكر الخفيف والرحيم: تنظيم إيقاع النوم والطعام، والحفاظ على حد أدنى من الروتين اليومي الثابت، وتفريغ المشاعر بأمان مع قريب حكيم أو معالج نفسي، وتقسيم التغييرات المطلوبة إلى خطوات يومية صغيرة لا تربك الذهن. ويساعد عدم إطلاق الأحكام القاسية على النفس—أو مطالبتها بالعودة الفورية إلى الأداء المثالي القديم—على تسريع التعافي الطبيعي واستعادة الطمأنينة.\n\nفي المقابل ينبغي عدم التأخر في تصعيد الرعاية الطبية والمراجعة العاجلة إذا طالت الأعراض وتعمّقت بعد زوال الضغط الأساسي، أو ظهر انسحاب كامل من الحياة اليومية، أو لجأ الشخص إلى سلوكيات خطرة أو مواد مسكنة غير موصوفة، أو برزت أي أفكار عن اليأس المطبق أو إيذاء النفس.',
      bodyEn:
        'Adjustment distress typically responds encouragingly to gentle early support: steadying basic sleep and meals, keeping modest predictable daily anchors, sharing feelings honestly with a wise confidant or licensed counselor, and breaking daunting life changes into manageable small decisions. Holding off harsh self-judgment—and releasing pressure to bounce back overnight to old productivity—protects genuine recovery momentum.\n\nAlways escalate promptly to licensed medical or emergency care whenever symptoms deepen or linger well past the stressor, daily functioning collapses, risky behaviors or unprescribed substances enter as coping tools, or hopeless thoughts of self-harm emerge. Prompt care reflects wisdom, dignity, and responsible hope.',
      citationIds: ['REF-I-001', 'REF-E-001', 'REF-P-098'],
    },
  ],
};
