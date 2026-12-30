import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 39 (v39.0.0) — Batch 2B Re-authoring: M01.B02.C02 (5: A01..A05)
 * Flexible encyclopedic quality standard: sized by epistemic role and depth.
 * Independent AR reference prose & EN authored counterpart; zero filler, zero HTML,
 * zero raw IDs in prose, strict script purity, synced refIds <-> citationIds.
 */

const PHASE39_DATE = '2026-12-28';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية ب من المرحلة التاسعة والثلاثين وفق معيار الجودة الموسوعي المرن (بنية مكيّفة مع طبيعة الموضوع، وربط مباشر للمراجع داخل المتن، دون حشو أو تكرار).';
const NOTE_EN =
  'Re-authored in Phase 39 Batch 2B (v39.0.0) under the flexible encyclopedic quality standard (topic-adapted structure, direct in-text citation binding, zero filler).';
const REV_AR =
  'اجتاز الفحص الآلي لمعيار الجودة المرن؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated v39.0.0 flexible quality checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V39_M01_C: Record<string, FullArticleContent> = {
  'M01.B02.C02.S01.A01': {
    articleId: 'M01.B02.C02.S01.A01',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح تكامل البدن والنفس والعقل ويمنع احتقار الجسد أو الاختزال المادي المحض.',
      importanceEn: 'Integrates body, soul, and mind without despising embodiment or reducing consciousness strictly to matter.',
      scopeAr: 'مفهوم أمانة الجسد في الإسلام، التكامل النفسي الجسدي، النوم والحركة والتغذية وأثرها في المزاج والتفكير، وحدود العلاج العضوي والنفسي.',
      scopeEn: 'Bodily stewardship, psychosomatic reciprocity, sleep/nutrition/movement effects on mood and cognition, and medical care limits.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي واضح النطاق يتناول العلاقة العملية والعلمية بين الجسد والنفس دون خلط بالتشريح التفصيلي.',
      sizeRationaleEn: 'Scoped subtopic clarifying body-mind interdependence with practical health boundaries.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الجسد أمانة حية لا قفصًا مهانًا ولا صنمًا معبودًا',
        headingEn: 'The Body as a Living Trust: Neither Despised Cage Nor Idol',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر وعي الإنسان بنفسه حين ينزلق إلى إحدى نظرتين متطرفتين نحو الجسد: نظرة زهدية قاسية ترى البدن عائقًا دنيئًا يجب قهره وإرهاقه لإشراق الروح، ونظرة استهلاكية مادية تختزل الإنسان كله في المظهر الجسدي واللذة الحسية واللياقة الظاهرية. ويطرح هذا المدخل تصورًا متوازنًا ينظر إلى الجسد باعتباره أمانة إنسانية ووعاءً تتجلى عبره الإرادة والعبادة والعمل والرحمة، وشريكًا حيويًا يؤثر في المزاج والانتباه والانفعال كما يتأثر بهما باستمرار. فمن ينام مضطربًا أو يهمل غذاءه وفحوصه الطبية أو يكبت ألمه البدني المزمن لا يستطيع أن يفصل هذا الإنهاك عن حدة طباعه أو تشوش حكمه؛ وبالمثل فإن من يظل أسير القلق والحزن غير المعالَج يختبر أثر ذلك في جهازه الهضمي والقلبي والمناعي وضغط دمه. ولذا يصبح فهم العلاقة المتبادلة بين البدن والنفس شرطًا ضروريًا للزهد السليم وللرعاية الطبية والنفسية الرشيدة على السواء.',
        bodyEn:
          'Self-understanding breaks down whenever people drift toward either extreme view of embodiment: harsh asceticism treating the body as a shameful obstacle to be crushed so the spirit may soar, or consumer materialism shrinking human worth down to appearance, sensation, and fitness metrics. This entry advances a balanced perspective honoring the body as an entrusted instrument through which worship, care, work, and moral choice take visible form—a living partner that constantly shapes and responds to mood, attention, and emotion. A person enduring chronic sleep disruption, malnutrition, or untreated pain cannot cleanly isolate physical depletion from sharper irritability or foggy judgment; likewise, prolonged unaddressed anxiety and grief echo directly through sleep architecture, digestion, cardiovascular strain, and immune resilience. Grasping this two-way reciprocity underpins both healthy zuhd and sound clinical care.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'حق البدن والتوازن النبوي في التراث الإسلامي',
        headingEn: 'Rights of the Body and Classical Integrative Insight',
        epistemicTag: 'S',
        bodyAr:
          'ترسخ السنة النبوية الصحيحة مبدأ صون الجسد بوصفه واجبًا لا ترفًا؛ ففي القصة المشهورة بين سلمان وأبي الدرداء رضي الله عنهما، أقرّ النبي صلى الله عليه وسلم قول سلمان: «إن لربك عليك حقًا، ولنفسك عليك حقًا، ولأهلك عليك حقًا، فأعط كل ذي حق حقه». كما أمر بالتداوي وأرشد إلى أن لكل داء دواء، ونهى عن الوصال المرهق والرهبانية التي تهلك البنية وتُطفئ القدرة على خدمة الناس. وفي القرآن الكريم تتكرر الإشارات إلى رعاية الطيبات والاعتدال في الأكل والشرب وتقدير النوم سكنًا ولباسًا للراحة وإعادة البناء. وقد التقط أعلام التراث الإسلامي هذا الترابط بدقة؛ فألّف أبو زيد البلخي كتابه الرائد «مصالح الأبدان والأنفس» جامعًا بين حفظ الصحة العضوية وصحة المشاعر، ودرس ابن سينا قوى الإدراك وعلاقة المزاج البدني بالانفعالات في كتاب النفس، وتحدث المحاسبي والغزالي عن الاعتدال في الطعام والسهر بوصفهما أداتين لتصفية الفهم لا وسيلتين لإهلاك الجسد. ومع تقدير هذه البصائر التراثية، يبقى من الأمانة المنهجية عدم مساواة نظريات الأخلاط الطبية القديمة بعلم الفسيولوجيا والأعصاب الحديث.',
        bodyEn:
          'Authentic Prophetic guidance frames bodily stewardship as binding duty rather than luxury. Endorsing Salman’s counsel to Abu al-Darda, the Prophet affirmed that one’s Lord, one’s own body and soul, and one’s family each carry legitimate rights—rejecting exhausting deprivation and ascetic extremes that erode capacity for mercy and service. He actively encouraged seeking medical treatment and affirmed balanced nourishment, rest, and wholesome enjoyment. The Quran likewise celebrates sleep as restorative shelter and commands moderation in food and drink. Classical Muslim scholars captured this unity intuitively: Abu Zayd al-Balkhi titled his pioneering treatise Sustenance of Bodies and Souls to treat somatic and emotional wellness side by side, while Ibn Sina examined sensory perception and physiological temperament within the soul’s operations. Methodological honesty honors those historical achievements while refusing to conflate medieval humoral medicine with contemporary neurophysiology.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-T-002', 'REF-T-013'],
      },
      {
        key: 'psychology',
        headingAr: 'علم الأعصاب والنوم والعلاقة النفسية الجسدية',
        headingEn: 'Neuroscience, Sleep Health, and Psychosomatic Evidence',
        epistemicTag: 'P',
        bodyAr:
          'توضح المراجع المحكّمة في علم الأعصاب المعرفي، وفي مقدمتها كتاب غاتزانيغا وزملائه، أن الإدراك والانفعال لا يعملان في سحابة منفصلة عن الجهاز العصبي والغدد الصماء والجهاز المناعي؛ بل تقوم الذاكرة والانتباه واتخاذ القرار وتنظيم المزاج على شبكات حيوية تتأثر فورًا بالتعب والالتهاب والتغيرات الهرمونية والنشاط البدني. ويكتسب النوم موقعًا مركزيًا في هذا التفاعل؛ إذ يقدّم دانيال بويس في إطار «صحة النوم» خمسة أبعاد متكاملة هي الرضا واليقظة النهارية والتوقيت والكفاءة والمدة، مبينًا أن اضطراب النوم المزمن يرفع القابلية لتقلب المزاج والاندفاع وضعف التحمل المعرفي حتى قبل بلوغ عتبة التشخيص السريري للأرق. كما تظهر أدبيات الطب النفسي السريري أن بعض الأعراض الجسدية المتكررة كالصداع والشد العضلي وآلام المعدة قد تتفاقم مع الضغوط النفسية المزمنة، لكن الأمانة الطبية توجب فحص الأسباب العضوية أولًا قبل إرجاع أي عرض جسدي إلى التوتر النفسي. فلا يُختزل الجسد في النفس ولا تُختزل النفس في الكيمياء الحيوية وحدها.',
        bodyEn:
          'Peer-reviewed cognitive neuroscience—exemplified by Gazzaniga and colleagues—establishes that cognition and emotion never float free of the nervous, endocrine, and immune systems; memory, attention, judgment, and mood operate inside living biology acutely sensitive to fatigue, inflammation, hormonal rhythm, and physical activity. Sleep stands at the center of this exchange: Daniel Buysse’s SATED sleep-health framework defines healthy sleep through satisfaction, daytime alertness, timing, efficiency, and duration, demonstrating that poor sleep steadily elevates emotional reactivity and executive lapses well before clinical insomnia criteria are met. Clinical literature likewise notes that recurring headaches, muscle tension, and gastrointestinal complaints often intensify alongside chronic psychological stress—yet responsible medicine always rules out physical disease first rather than dismissing bodily symptoms casually as purely psychological. Neither mind nor body can be flattened completely into the other.',
        citationIds: ['REF-P-005', 'REF-P-089'],
      },
      {
        key: 'practice',
        headingAr: 'عادات عملية تحترم أمانة الجسد واتزان النفس',
        headingEn: 'Everyday Habits Honoring Bodily Stewardship',
        epistemicTag: 'I',
        bodyAr:
          'تتجسد العناية اليومية بالجسد والنفس معًا في خطوات بسيطة ومستمرة لا تتطلب كمالًا مرهقًا: تثبيت مواعيد النوم والاستيقاظ وتخفيف الشاشات ليلًا لحماية الاستعادة العصبية، والمشي أو الحركة اليومية المنتظمة لتفريغ التوتر وتحسين المزاج، وتناول طعام متوازن باعتدال بعيدًا عن الحرمان العقابي أو الأكل الانفعالي المفرط، وإجراء الفحوص الطبية الدورية كفحص الغدة الدرقية والفيتامينات والحديد عند استمرار الخمول أو الحزن غير المفهوم قبل الجزم بأن سببه نفسي صرف. كما يشمل احترام الجسد حماية كرامته من الإيذاء والتنمر والمقارنات الشكلية المؤذية، وتعليم الأبناء الإصغاء لإشارات الجوع والتعب والألم بوصفها لغة طبيعية للوقاية لا ضعفًا يستحق التوبيخ. ومن يلتزم بهذا الرفق بالبدن يجد أثره سريعًا في صفاء ذهنه وقدرته على الصبر والرحمة والعمل النافع.',
        bodyEn:
          'Balanced stewardship rests on steady, realistic practices rather than exhausting perfectionism: keeping consistent sleep and wake times while dimming nighttime screens, walking or moving daily to discharge stress and steady mood, eating moderately without punitive restriction or compulsive emotional eating, and obtaining medical evaluations—such as thyroid, iron, and vitamin checks—when unexplained fatigue or low mood persists before assuming a purely psychological origin. Respecting embodiment also protects children and adults from appearance shaming, bodily neglect, and harsh remarks about tiredness. Teaching people to listen to hunger, exhaustion, and pain as protective signals cultivates clearer focus, steadier patience, and lasting generosity.',
        citationIds: ['REF-I-001', 'REF-P-089'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد أن إرهاق البدن بالسهر والجوع المفرط هو أعلى درجات الزهد والروحانية.',
      'إرجاع كل عرض جسدي متكرر إلى التوتر النفسي دون استبعاد الأمراض العضوية بالفحص الطبي.',
      'التعامل مع المظهر الخارجي بوصفه المعيار الوحيد لقيمة الإنسان وكرامته.',
    ],
    misconceptionsEn: [
      'Assuming chronic sleep deprivation and harsh physical exhaustion express higher spirituality.',
      'Attributing every recurring physical symptom to stress without ruling out medical causes.',
      'Treating outward physical appearance as the decisive measure of personal worth.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن أن يظهر القلق النفسي في صورة ألم جسدي حقيقي؟',
        a: 'نعم؛ يتسبب التوتر المزمن في شد عضلي وتسارع قلب واضطراب هضمي وأرق حقيقي، ولكن يجب دائمًا البدء باستبعاد الأسباب الطبية العضوية لدى الطبيب.',
      },
    ],
    faqsEn: [
      {
        q: 'Can psychological anxiety produce genuinely real physical symptoms?',
        a: 'Yes. Chronic stress activates real muscular tension, palpitations, digestive upset, and disrupted sleep, though medical evaluation should always rule out organic illness first.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-005', 'REF-P-089', 'REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-T-002', 'REF-T-013'],
  },

  'M01.B02.C02.S01.A02': {
    articleId: 'M01.B02.C02.S01.A02',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يربط مفهوم الكرامة الإنسانية بالحقوق الأساسية وكرامة المريض والطفل والضعيف داخل الموسوعة.',
      importanceEn: 'Links inherent human dignity directly to foundational protections for vulnerable persons, children, and patients.',
      scopeAr: 'مقاصد الشريعة الخمسة، الحقوق الأصيلة (الحياة، السلامة، الكرامة، الخصوصية، العدل)، وأثر انتهاك الحقوق على الصحة النفسية.',
      scopeEn: 'Five classical objectives of Sharia, core protections (life, safety, dignity, privacy, fairness), and psychological toll of rights violations.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يجمع التأصيل المقاصدي وحقوق الإنسان والأثر النفسي للعنف والإذلال دون تكرار مدخل الخلق.',
      sizeRationaleEn: 'Major rights-oriented entry integrating classical objectives, human dignity, and psychological protection.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'من الكرامة النظرية إلى الحقوق المحمية واقعيًا',
        headingEn: 'From Abstract Dignity to Protected Everyday Rights',
        epistemicTag: 'I',
        bodyAr:
          'لا تساوي الكرامة الإنسانية شيئًا عمليًا إذا بقيت قصيدة تُلقى في المناسبات دون أن تحمي إنسانًا ضعيفًا من الإهانة أو العنف أو الحرمان من العلاج والعدل. وينتقل هذا المدخل من إثبات أصل التكريم الإلهي لبني آدم إلى تحديد شبكة الحقوق الأصيلة التي تضمن سلامة النفس البشرية ونموها الكريم داخل الأسرة والمدرسة ومؤسسات الرعاية والمجتمع. فالإنسان الذي يُحرم من الأمان الجسدي، أو تُنتهك خصوصيته وأسراره، أو يُعامل بعنصرية واحتقار بسبب أصله أو فقره أو مرضه النفسي، يواجه ضررًا مضاعفًا يصيب كرامته وصحته النفسية معًا. ولذلك تعد حقوق الإنسان الأصيلة في الرؤية الإسلامية شرطًا أخلاقيًا ومقاصديًا لحفظ الاتزان المجتمعي لا ترفًا قانونيًا مستوردًا أو منّة تُمنَح للمطيع وتُحجب عن المخالف.',
        bodyEn:
          'Human dignity means little in practice if it remains ceremonial rhetoric that fails to shield vulnerable people from humiliation, violence, or denial of care and justice. Moving beyond the metaphysical premise of honored creation, this entry articulates the concrete core rights that protect psychological stability and dignified development across families, schools, clinics, and civic life. Whenever a person loses physical safety, suffers chronic privacy invasion, or faces contempt over ancestry, poverty, or mental illness, harm strikes both legal standing and emotional health simultaneously. Core protections grounded in Islamic ethics function therefore as indispensable moral foundations for social balance rather than optional favors granted only to the compliant.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'حفظ الضروريات وحرمة الأعراض والأسرار في الفقه المقاصدي',
        headingEn: 'Classical Objectives of Sharia and Sanctity of Honor and Privacy',
        epistemicTag: 'T',
        bodyAr:
          'صاغ الإمام الشاطبي وغيره من أئمة المقاصد إطارًا بالغ الإحكام لحماية الإنسان عبر الضروريات الخمس: حفظ الدين، وحفظ النفس، وحفظ العقل، وحفظ النسل والكرامة الأسرية، وحفظ المال. وكل ضرورة من هذه الضروريات تنطوي على حقوق أصيلة لا يجوز انتهاكها لا بدعوى العرف ولا بدعوى السلطة الأبوية أو المهنية؛ فحفظ النفس يمنع العنف والترويع والإهمال الطبي، وحفظ العقل يدعم التعليم والتداوي النفسي ويمنع المسكرات والضغوط المؤدية إلى التلف الإدراكي، وحفظ العرض والخصوصية يحرّم التجسس والتشهير والغيبة وكشف عورات الناس في الواقع والفضاء الرقمي. وتؤكد آيات القرآن الكريم في سورة المائدة وسورة الحجرات وسورة النساء تحريم الظلم والاعتداء والسخرية والتنابز بالألقاب، كما يرسخ الحديث الصحيح حرمة دماء الناس وأموالهم وأعراضهم مطلقًا، مع التشديد على أن الكرامة حق مشترك يحمي المسلم والمخالف في الدين والضعيف والصغير على حد سواء.',
        bodyEn:
          'Classical jurists—most systematically al-Shatibi—articulated five foundational objectives of Sharia designed to shield human flourishing: protection of faith, life, intellect, family lineage and dignity, and property. Each objective generates enforceable moral duties that neither cultural habit nor abusive authority may override. Protecting life prohibits violence, intimidation, and medical neglect; protecting intellect promotes education, mental health care, and shielding minds from destructive substances; protecting honor and privacy forbids spying, defamation, mocking, and exposing personal secrets offline or online. Quranic texts in Surahs al-Maidah, al-Hujurat, and al-Nisa prohibit aggression, ridicule, and insult, while authentic Sunnah declares life, property, and honor inviolable. Crucially, core human dignity shelters Muslims and non-Muslims, adults and children, healthy and ill alike.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009'],
      },
      {
        key: 'psychology',
        headingAr: 'الكلفة النفسية والصحية لانتهاك الحقوق والأمان',
        headingEn: 'Psychological and Health Consequences of Rights Violations',
        epistemicTag: 'P',
        bodyAr:
          'تقدم المراجعات العلمية والسريرية المحكّمة أدلة صلبة على العلاقة المباشرة بين صون الحقوق الإنسانية وبين الصحة النفسية المستدامة. فالأطر الدولية لحماية الصحة النفسية، كما توثق تقارير منظمة الصحة العالمية وإسهامات التصنيف الدولي للأمراض، تؤكد أن الوصم الاجتماعي والحرمان من الخصوصية والاحتجاز غير الإنساني والعنف الأسري كلها عوامل خطر رئيسية تفاقم الاكتئاب واضطرابات القلق والصدمة وتؤخر طلب العلاج سنوات طويلة. وتثبت أبحاث الإيذاء والإهمال النفسي التي لخصها هارت وبراسارد وزملاؤهما أن التهديد المتكرر والإذلال اللفظي والنبذ الاجتماعي تُحدث تغيرات طويلة الأمد في تنظيم الانفعال والثقة بالآخرين وتقدير الذات، وتزداد حدتها في مراحل الطفولة والمراهقة. كما توثق مراجعة بومان وبريت وزملائهم لآثار العنف الجسدي والنفسي أن الشعور بالعجز أمام الظلم المستمر يولّد استنزافًا عصبيًا واضطرابًا في النوم وارتفاعًا في الأعراض الجسدية. وتؤكد هذه البيانات أن العدالة والرحمة وحماية الحقوق ليست شعارات أخلاقية منفصلة عن الطب النفسي، بل هي شروط وقائية أساسية في بيئة المجتمع.',
        bodyEn:
          'Peer-reviewed clinical and public-health literature documents direct links between rights protection and durable mental health. Global frameworks reflected in World Health Organization guidance and the International Classification of Diseases emphasize that stigma, loss of privacy, coercive mistreatment, and domestic violence sharply worsen depression, anxiety, and trauma while deterring people from seeking help for years. Empirical reviews of psychological maltreatment highlight how chronic threats, verbal humiliation, and social exclusion disrupt emotion regulation, interpersonal trust, and self-regard—especially during childhood and adolescence. Research on prolonged interpersonal abuse likewise ties trapped powerlessness to nervous-system exhaustion, sleep disruption, and somatic illness. Justice and mercy are therefore not decorative rhetoric separate from mental health; they act as measurable preventive conditions across society.',
        citationIds: ['REF-P-002', 'REF-P-041', 'REF-P-042', 'REF-E-002'],
      },
      {
        key: 'practice',
        headingAr: 'تطبيق حماية الحقوق داخل الأسرة والعمل والموسوعة',
        headingEn: 'Operationalizing Rights Protection in Homes, Workplaces, and Care',
        epistemicTag: 'I',
        bodyAr:
          'تتحقق حماية الحقوق عبر ثقافة عملية تحفظ المساحة الشخصية وتمنع الابتزاز والتشهير: احترام سرية شكاوى المرضى وأبناء الأسرة وعدم تداولها للمسامرة أو الفضول، وإعطاء كل ذي حق حقه في الأجر العادل وبيئة العمل الآمنة الخالية من التحرش والتنمر، وإتاحة حق الاعتراض والمشورة والانتصاف للضعيف دون تهديد بالانتقام. وفي سياق الموسوعة نفسها، تظهر هذه الأمانة في التزام حقوق المريض النفسي في المعلومة الصحيحة والخيارات العلاجية المرخصة وحقه في عدم التعرض للاستغلال المالي أو الديني أو الوصفات الوهمية. وعند وقوع اعتداء أو عنف أو انتهاك خطير، لا يجوز تبريره باسم الستر الزائف بل يُحمى الضحية وتُفعَّل قنوات الإبلاغ والحماية القانونية والطبية المتخصصة.',
        bodyEn:
          'Rights become tangible through everyday institutional and family habits: safeguarding confidentiality around medical and personal disclosures instead of sharing them as gossip, honoring fair wages and harassment-free workplaces, and protecting the right to voice concerns safely without fear of retaliation. Within mental health literacy, honoring rights means ensuring accurate information, licensed care options, and firm protection against financial exploitation or pseudoscientific coercion. Whenever abuse or serious violence occurs, false silence under the banner of discretion is harmful; safety requires activating trustworthy legal, medical, and protective support channels immediately.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الحديث عن حقوق الإنسان يتعارض مع الواجبات الشرعية والأسرية.',
      'تبرير إفشاء أسرار الناس أو التجسس عليهم بذريعة النصح أو السلطة الأبوية.',
      'إلزام ضحية العنف بالصمت بدعوى الستر مع ترك الأذى مستمرًا.',
    ],
    misconceptionsEn: [
      'Assuming human rights protections conflict with Sharia obligations or family harmony.',
      'Justifying privacy invasion or spying under the banner of counsel or authority.',
      'Forcing abuse victims into silence under misguided appeals to discretion while harm persists.',
    ],
    faqsAr: [
      {
        q: 'هل للمريض النفسي حقوق خاصة في السرية واتخاذ القرار؟',
        a: 'نعم؛ تحفظ الأخلاق الإسلامية والقوانين الطبية الحديثة سرية بياناته، وحقه في شرح خطة العلاج بلغة مفهومة، ومعاملته بكرامة كاملة دون إجبار غير مشروع إلا عند وجود خطر داهم على الحياة وفق ضوابط مهنية وقانونية.',
      },
    ],
    faqsEn: [
      {
        q: 'Do individuals experiencing mental illness retain rights to privacy and informed choice?',
        a: 'Yes. Both Islamic ethics and modern medical standards uphold confidentiality, clear explanation of options, and dignified participation in decisions—limiting autonomy only under strict, legally regulated risk of imminent harm.',
      },
    ],
    refIds: ['REF-E-002', 'REF-I-001', 'REF-P-002', 'REF-P-041', 'REF-P-042', 'REF-Q-001', 'REF-S-001', 'REF-T-009'],
  },

  'M01.B02.C02.S01.A03': {
    articleId: 'M01.B02.C02.S01.A03',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يصحح الفهم الانسحابي للزهد ويربط الإيمان بعمارة الأرض والعمل النافع وبناء المعنى النفسي.',
      importanceEn: 'Reframes zuhd away from withdrawal, connecting stewardship (istikhlaf) to purposeful contribution and meaning.',
      scopeAr: 'مفهوم الاستخلاف والعمارة، الأمانة البيئية والاجتماعية والمهنية، الفارق بين العمارة والإفساد، والصلة بالرفاه النفسي الناتج عن الإحسان.',
      scopeEn: 'Concept of stewardship and earth-building, ecological/social/civic responsibility, contrast with corruption, and empirical meaning of contribution.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي مهم يربط بين الرؤية التأسيسية للعمل الصالح وبين أثر العطاء في الصحة النفسية.',
      sizeRationaleEn: 'Scoped subtopic linking Islamic stewardship ethics to psychological meaning and prosocial well-being.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الإنسان معمار لا متفرج منسحب ولا مفسد مستهلك',
        headingEn: 'Steward and Builder: Neither Withdrawn Spectator Nor Reckless Exploiter',
        epistemicTag: 'I',
        bodyAr:
          'يُختزل التدين والزهد أحيانًا في صورة إنسان متقاعد عن شؤون الحياة ينظر إلى العمل والبناء والإتقان باعتباره انشغالًا بالدنيا، في حين تُختزل الفاعلية المعاصرة أحيانًا في تسابق استهلاكي يستنزف الإنسان والطبيعة بلا غاية أخلاقية. ويقدم مفهوم «الاستخلاف وعمارة الأرض» رؤية ثالثة تجعل السعي الصادق في إصلاح المعاش ونشر العلم وإغاثة الملهوف وحماية البيئة وتطوير الأدوات النافعة عبادة ومسؤولية إنسانية رفيعة. ومن جهة الصحة النفسية، يملأ هذا الأفق الحياة بمعنى متماسك يحمي الفرد من الفراغ الوجودي واللامبالاة، ويبقي الزهد في القلب تحررًا من استعباد المال والمنصب لا فرارًا من العمل والمبادرة.',
        bodyEn:
          'Spirituality is sometimes misread as retreating from ordinary life and viewing craftsmanship or enterprise as worldly distraction, while modern ambition often shrinks into reckless extraction draining both people and nature without ethical restraint. Stewardship (istikhlaf) offers a balanced third horizon: treating honest work, learning, relieving hardship, caring for ecosystems, and building useful institutions as meaningful moral service. Psychologically, that framework anchors daily effort in coherent purpose shielding people from emptiness and cynicism—keeping zuhd inside the heart as freedom from greed rather than flight from responsibility.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'الاستخلاف والإتقان وحفظ النعم في القرآن والسنة',
        headingEn: 'Stewardship, Excellence, and Care for Creation in Scripture',
        epistemicTag: 'Q',
        bodyAr:
          'تؤسس آيات القرآن الكريم في سورة البقرة وسورة هود وسورة النحل لوظيفة الإنسان الاستخلافية: أن يُنشأ من الأرض ويُستَعمر فيها — أي يُطلب منه عمارتها بالعدل والصلاح لا إفسادها بالبغي والتخريب. وقد أوضح ابن كثير في تفسيره والراغب الأصفهاني في المفردات أن الاستخلاف يعني تولية مسؤولية أمانةٍ تُختبر فيها نية الإنسان وعدله ووفاؤه، مع اقتران ذلك بالنهي الصريح عن الإفساد في الأرض والتبذير. وفي السنة النبوية الصحيحة تبلغ العناية بالإعمار والعمل حدًّا لافتًا في حديث غرس الفسيلة حتى لو قامت الساعة، وفي إعلان محبة الله لمن إذا عمل عملًا أتقنه، وفي جعل إماطة الأذى عن الطريق والرحمة بكل كبد رطبة من شعب الإيمان والإحسان.',
        bodyEn:
          'Quranic passages in Surahs al-Baqarah, Hud, and al-Nahl frame human vocation clearly around stewardship and constructive cultivation—building justly rather than corrupting or wasting resources. Ibn Kathir’s exegesis and al-Raghib al-Isfahani’s lexical analysis emphasize that vicegerency entails entrusted accountability tested through fairness, restraint, and service rather than absolute ownership. Authentic Prophetic teaching elevates constructive effort to extraordinary scope: urging the planting of a sapling even as the final hour arrives, honoring excellence in craft, praising removal of harm from roads, and counting kindness toward any living creature as charity.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-T-010'],
      },
      {
        key: 'psychology',
        headingAr: 'أثر العطاء والعمل ذي المعنى في الرفاه النفسي',
        headingEn: 'Empirical Links Between Prosocial Contribution and Well-Being',
        epistemicTag: 'P',
        bodyAr:
          'تنسجم النتائج التجريبية لعلم النفس الإيجابي والاجتماعي مع القيمة النفسية للإعمار والعطاء المسؤول. فقد أثبتت الدراسات عبر الثقافات التي قادتها أكنين وزملاؤها ودن وزملاؤها أن توجيه جزء من الموارد والجهد لنفع الآخرين يرتبط بارتفاع ملحوظ في الرضا والرفاه النفسي مقارنة بالإنفاق الأناني المحض، وهو ما يتسق مع مفهوم البذل والإحسان بوصفه حاجة إنسانية راقية لا خسارة. كما توضح نظرية تقرير المصير لرايان وديسي أن الشعور بالكفاءة المؤثرة والانتماء لقضية أكبر من الذات يغذي الدافعية الداخلية المستدامة ويقلل مشاعر العجز والاغتراب. وتضيف أبحاث ماسلاش وشاوفلي ولايتر حول الاحتراق النفسي تنبيهًا واقعيًا مهمًا: العطاء بلا حدود أو تنظيم أو عدالة قد ينقلب إلى إنهاك شديد وتبلد عاطفي، مما يؤكد أن العمارة المستدامة تحتاج راحة وتقسيم أدوار وحدودًا عادلة.',
        bodyEn:
          'Empirical findings across social and positive psychology echo the protective power of constructive contribution. Cross-cultural studies led by Aknin and colleagues and Dunn and colleagues demonstrate that directing time or resources toward benefiting others consistently yields greater well-being than purely self-focused spending. Self-determination theory by Ryan and Deci reinforces that experiencing competence and contributing to goals larger than narrow ego fuels durable intrinsic motivation and counters alienation. Crucially, Maslach, Schaufeli, and Leiter’s landmark research on burnout contributes a vital guardrail: limitless giving without rest, fair workload, or boundaries leads to exhaustion and cynicism—proving sustainable stewardship requires pacing, delegation, and rest.',
        citationIds: ['REF-P-054', 'REF-P-061', 'REF-P-074', 'REF-P-081'],
      },
      {
        key: 'practice',
        headingAr: 'ممارسة الاستخلاف في التفاصيل اليومية المتاحة',
        headingEn: 'Practicing Stewardship in Everyday Choices',
        epistemicTag: 'I',
        bodyAr:
          'لا تنتظر العمارة منصبًا كبيرًا أو ثروة طائلة كي تبدأ؛ فهي تتجلى يوميًا في إتقان المهنة والأمانة في الوقت، وتقليل هدر الماء والطعام والطاقة، وترك المكان العام أنظف مما كان، وتعليم مهارة نافعة لشخص أصغر، والمشاركة في مبادرة خيرية أو علمية متينة ومستدامة. وفي الأسرة، يُربى الأبناء على الاستخلاف عبر منحهم مهام حقيقية مناسبة لأعمارهم تشعرهم بأن لهم دورًا مؤثرًا في إصلاح البيت والمحيط لا مجرد استهلاك صامت. ومتى اجتمع الإتقان مع التواضع ومع احترام الراحة والأولويات، أصبح العمل اليومي مصدرًا للسكينة والبركة والأثر الباقي.',
        bodyEn:
          'Stewardship waits for neither high office nor vast wealth. It begins immediately in faithful craftsmanship, respecting others’ time, curbing waste of water, food, and energy, leaving shared spaces cleaner than found, mentoring someone younger, and supporting durable civic or scholarly initiatives. Inside families, assigning age-appropriate real responsibilities teaches children they are contributors rather than passive consumers. Pairing excellence with humility and healthy rest turns ordinary work into quiet peace and lasting benefit.',
        citationIds: ['REF-I-001', 'REF-P-081'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الزهد الحقيقي يستلزم ترك العمل والإنتاج والابتعاد عن إصلاح المجتمع.',
      'تبرير استنزاف الذات حتى الاحتراق بدعوى خدمة الآخرين دون راحة أو حدود.',
    ],
    misconceptionsEn: [
      'Assuming true zuhd requires abandoning productive work or civic improvement.',
      'Justifying severe burnout as devotion by neglecting rest, fairness, and boundaries.',
    ],
    faqsAr: [
      {
        q: 'هل يدخل العمل المهني المباح والبحث العلمي في عمارة الأرض؟',
        a: 'نعم؛ متى اقترن بالنية الصالحة والأمانة والإتقان وعدم الإضرار بالناس والبيئة، فهو من صميم الاستخلاف النافع.',
      },
    ],
    faqsEn: [
      {
        q: 'Do honest professions and scientific research count as stewardship?',
        a: 'Yes. Whenever conducted with sincerity, integrity, excellence, and care for people and ecosystems, ordinary work and scholarship stand at the heart of constructive stewardship.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-054', 'REF-P-061', 'REF-P-074', 'REF-P-081', 'REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-T-010'],
  },

  'M01.B02.C02.S01.A04': {
    articleId: 'M01.B02.C02.S01.A04',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يفصل مفهوم الفلاح والرضا والسعادة عن وهم السعادة الاستهلاكية أو الانبساط العاطفي الدائم.',
      importanceEn: 'Separates holistic falah and contentment from consumer happiness myths or relentless euphoria.',
      scopeAr: 'الفلاح القرآني، السعادة الممتعة مقابل السعادة المعنوية، حدود المادية، وتكامل الزهد القلبي مع السعي والعمل.',
      scopeEn: 'Quranic falah, hedonic vs eudaimonic well-being, limits of materialism, and balancing inner zuhd with active striving.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي واضح يعرض الفروق العلمية والقيمية حول السعادة والنجاح والزهد.',
      sizeRationaleEn: 'Scoped subtopic clarifying empirical and ethical differences between pleasure, success, and lasting falah.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'وهم السعادة الدائمة مقابل اتزان الفلاح والطمأنينة',
        headingEn: 'The Myth of Endless Euphoria Versus Grounded Falah',
        epistemicTag: 'I',
        bodyAr:
          'يتعرض الإنسان المعاصر لضغط مزدوج يفسد ذائقته للرضا: ثقافة إعلامية تعرّف النجاح بالثروة والشهرة والمظاهر وتعده بأن اللحظة المثالية قادمة بعد المشتري الجديد أو الإنجاز التالي، وخطاب إيجابي سطحي يوهمه بأن الشعور بأي حزن أو قلق فشل شخصي يجب إخفاؤه بابتسامة مصطنعة. غير أن الواقع يكشف أن اللذة الحسية العابرة لا تصمد طويلًا أمام الاعتياد، وأن مطاردة السعادة المباشرة غالبًا ما تورّث قلقًا وفراغًا. ويعرض هذا المدخل مفهوم «الفلاح» الإسلامي بوصفه نجاحًا كليًا يجمع بين صلاح القلب، وسلامة العلاقات، وأداء الواجب، ونفع الناس، واستقرار المعنى، بحيث يستطيع الإنسان أن يختبر الطمأنينة والرضا حتى في وسط التحديات والصبر دون تزييف لمشاعره.',
        bodyEn:
          'Modern culture pressures people with two distorted promises: advertising equating success with wealth, fame, and perpetual upgrades, and shallow positivity insisting ordinary sadness or anxiety represents personal failure to be masked with forced smiles. Reality shows fleeting pleasure quickly fades through adaptation, and obsessively chasing euphoria often deepens restlessness. Islamic falah presents a sturdier horizon uniting integrity of heart, fair relationships, faithful effort, usefulness to others, and enduring meaning—allowing quiet steadiness even amid hardship without suppressing honest human emotion.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'مفاتيح الفلاح في القرآن والسنة والتراث',
        headingEn: 'Keys to Falah in Scripture and Classical Thought',
        epistemicTag: 'Q',
        bodyAr:
          'يربط القرآن الكريم الفلاح بمعانٍ عميقة تتجاوز الظفر المادي الظاهر: تزكية النفس في سورة الشمس، والوقاية من شح النفس في سورة الحشر والتغابن، والإيمان والعمل الصالح في سورة المؤمنون والعصر، والسكينة والطمأنينة الناتجة عن الصلة الحقيقية بالله في سورة الرعد. وتوضح السنة النبوية الصحيحة أن الغنى الحقيقي غنى النفس لا كثرة العرض، وأن من أصبح آمنًا في سربه معافى في جسده عنده قوت يومه فقد حيزت له الدنيا بحذافيرها. كما بيّن الراغب الأصفهاني في المفردات أن الفلاح يشير أصلًا إلى الفوز والبقاء في الخير المستدام، وفصّل ابن القيم في مدارج السالكين أن الزهد الصحيح هو خروج تعلق القلب من الدنيا لا إفراغ اليد من العمل الحلال والنفقة النافعة.',
        bodyEn:
          'Quranic usage consistently links falah to qualities deeper than visible material gain: purifying the soul in Surah al-Shams, guarding against covetousness in Surahs al-Hashr and al-Taghabun, faithful character and constructive deeds in Surahs al-Muminun and al-Asr, and quiet steadiness of heart in Surah al-Rad. Authentic Prophetic teaching echoes that measure, declaring true richness to be richness of soul and reminding believers that safety, health, and daily sustenance encompass genuine sufficiency. Al-Raghib traced falah to lasting attainment of good, while Ibn al-Qayyim clarified that sound zuhd frees the heart from enslavement to status without emptying the hands of lawful effort or generosity.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-T-010'],
      },
      {
        key: 'psychology',
        headingAr: 'السعادة الحسية مقابل الرفاه المعنوي وأبحاث الامتنان',
        headingEn: 'Hedonic Pleasure Versus Eudaimonic Well-Being and Gratitude',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد البحوث النفسية المحكّمة التمييز الدقيق بين السعادة القائمة على المتعة اللحظية وبين الرفاه المعنوي القائم على القيم والنمو والأثر النافع. فالتحليل التجميعي لديتماير وزملائه حول المادية والرفاه يوثق بوضوح أن تعليق تقدير الذات بالثروة والمظاهر يرتبط بانخفاض الرضا عن الحياة وتصاعد القلق والاكتئاب، خاصة حين تتحول المقارنات إلى سباق لا ينتهي. وفي المقابل، تكشف الدراسات التجريبية لإيمونز وماكولو حول الامتنان وإحصاء النعم أن التوجه المنتظم للشكر يرفع التفاؤل والحيوية ويحسن العلاقات مقارنة بالتركيز المزمن على النقص والشكوى. كما توضح باربرا فريدريكسون في نظرية التوسيع والبناء أن الانفعالات الإيجابية المتزنة كالسكينة والأمل والشكر توسّع أفق التفكير والمرونة الاجتماعية وتبني موارد نفسية طويلة الأمد، دون أن تدّعي إلغاء ألم الحزن المشروع عند الفقد أو الكرب.',
        bodyEn:
          'Peer-reviewed psychology confirms the divide between fleeting hedonic pleasure and enduring eudaimonic well-being anchored in meaning, virtue, and contribution. Dittmar and colleagues’ meta-analysis establishes that centering personal worth on wealth and status correlates robustly with lower life satisfaction and heightened anxiety and depression. Conversely, experimental work by Emmons and McCullough on gratitude demonstrates that intentional appreciation enhances vitality, optimism, and interpersonal warmth compared with chronic focus on scarcity or grievance. Barbara Fredrickson’s broaden-and-build model shows that balanced positive states—serenity, hope, gratitude—expand attentional flexibility and build durable social resources without denying legitimate grief or hardship.',
        citationIds: ['REF-P-056', 'REF-P-058', 'REF-P-067'],
      },
      {
        key: 'practice',
        headingAr: 'بناء مقياس متوازن للنجاح والرضا في الحياة اليومية',
        headingEn: 'Cultivating a Balanced Daily Measure of Success and Peace',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب الفلاح اليومي مراجعة صادقة لتعريف النجاح الشخصي عبر أربع دوائر متوازنة: هل يزداد قلبي صدقًا ورحمة وتواضعًا؟ هل أحافظ على علاقاتي الأساسية بعدل وود؟ هل أنجز عملي النافع بإتقان دون أن أُرهق نفسي بما لا طاقة لي به؟ وهل أمارس الشكر الواقعي للنعم الصغيرة الملموسة بدل مطاردة الكمال المستحيل؟ وتجعل هذه المراجعة البسيطة الفرد أقدر على الفرح باللحظة الهادئة، وأقل تأثرًا بحملات المقارنة الرقمية، وأكثر استعدادًا للعطاء حين تزداد السعة وللصبر حين يضيق الحال.',
        bodyEn:
          'Daily falah matures through honest reflection across four quiet domains: Is my heart growing more truthful, merciful, and humble? Do my closest relationships reflect fairness and warmth? Am I pursuing useful work diligently without exhausting myself chasing false perfection? Do I pause to appreciate plain blessings rather than fueling endless online comparison? That simple balance anchors joy in present reality, steadies resolve during lean seasons, and frees abundance into generosity.',
        citationIds: ['REF-I-001', 'REF-P-058'],
      },
    ],
    misconceptionsAr: [
      'قياس النجاح والفلاح بحجم الدخل المالي أو الشهرة الرقمية وحدها.',
      'اعتقاد أن الإنسان السعيد أو المؤمن لا يجوز أن يشعر بالحزن أو الضيق أبدًا.',
    ],
    misconceptionsEn: [
      'Measuring personal success and falah solely by income or online visibility.',
      'Assuming a healthy or faithful person should never experience grief or heaviness.',
    ],
    faqsAr: [
      {
        q: 'هل يتعارض السعي لزيادة الدخل المشروع مع الزهد والفلاح؟',
        a: 'لا؛ السعي للكسب الطيب وحفظ كرامة الأسرة والنفقة في وجوه الخير من العمل المحمود، وإنما يُذم تعلق القلب بالطمع واستعباده للمال على حساب الحقوق والرحمة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does pursuing lawful financial stability contradict zuhd or falah?',
        a: 'No. Earning honestly, protecting family dignity, and funding good works align fully with balanced stewardship; what harms peace is enslavement to greed and status at the expense of justice and mercy.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-056', 'REF-P-058', 'REF-P-067', 'REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-T-010'],
  },

  'M01.B02.C02.S01.A05': {
    articleId: 'M01.B02.C02.S01.A05',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يوضح تفاعل الاستعداد الفطري مع البيئة والتربية والخبرة لمنع الحتمية البيئية أو الجينية.',
      importanceEn: 'Clarifies how innate predispositions interact dynamically with environment, upbringing, and experience.',
      scopeAr: 'الأسرة والمدرسة والثقافة والصحبة والخبرات المبكرة، لدونة النمو الإنساني، والتفريق بين التأثير القوي والحتمية المطلقة.',
      scopeEn: 'Family, schooling, culture, peers, early experience, developmental plasticity, and influence versus rigid determinism.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي ختامي للكتاب الثاني يمهد لمجلد الشخصية والنمو والتربية ويحتاج موازنة علمية وتراثية وافية.',
      sizeRationaleEn: 'Major closing entry for Book M01.B02 bridging anthropology toward Volume III–IV development and upbringing.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'تشكّل الإنسان بين الاستعداد الأصيل وصياغة البيئة',
        headingEn: 'Human Shaping Between Innate Readiness and Environment',
        epistemicTag: 'I',
        bodyAr:
          'يتجدد الجدل في كل جيل حول وزن «الطبع» مقابل «التطبع» في بناء شخصية الإنسان ومساره الأخلاقي والنفسي. فبعض الخطابات تبالغ في الحتمية البيئية فتجعل الفرد مجرد مرآة سلبية لأبيه أو حيه أو ثقافته وتلغي أي أمل في النمو والتغيير الذاتي بعد الطفولة، بينما تبالغ خطابات أخرى في إنكار أثر الظروف فتطالب الطفل المحروم من الأمان والتعليم والمحبة بالكمال الأخلاقي نفسه الذي يُطلب ممن نشأ في بيت آمن وميسور. وتتبنى هذه المقالة رؤية تفاعلية عادلة تعترف بقوة أثر الأسرة والبيئة والتربية والخبرة الحياتية في توجيه الاستعدادات وتشكيل العادات والمعتقدات، مع الحفاظ التام على قابلية الإنسان للتعلم والترميم وإعادة الاختيار في مختلف مراحل عمره.',
        bodyEn:
          'Every generation revisits the balance between nature and nurture in shaping human character and well-being. Extreme environmental determinism portrays adults as passive replicas of their childhood home or culture, extinguishing hope for deliberate change later in life; conversely, denying context demands identical perfection from a child raised amid neglect and scarcity as from one nurtured inside steady safety. This entry adopts a balanced interactionist perspective honoring the deep impact of family, schooling, culture, peers, and lived experience while preserving human plasticity, accountability, and capacity for healing across the lifespan.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التربية والصحبة والعمران في الوحي والتراث',
        headingEn: 'Upbringing, Companionship, and Social Context in Scripture and Heritage',
        epistemicTag: 'Q',
        bodyAr:
          'يظهر وعي الإسلام العميق بدور البيئة والتنشئة في الحديث المتفق عليه عن الفطرة وتوجيه الأبوين للمولود، وفي أمر النبي صلى الله عليه وسلم بحسن اختيار الصاحب لأن المرء يتأثر بدين خليله وعاداته، كما يوجه القرآن الكريم في سورة التوبة وسورة التحريم وسورة الكهف إلى حماية الأسرة ومجالسة الصادقين والصبر مع أهل الخير. وفي التراث التحليلي الإسلامي، قدّم ابن خلدون في «المقدمة» قراءة رائدة لتأثير العمران والبيئة الاجتماعية والقهر التربوي في تكوين الأخلاق والمَلَكات، محذرًا من أن الشدة والعنف يفسدان النفس ويزرعان الكذب والخوف بدل الفروسية والصدق. كما أولى ابن مسكويه في «تهذيب الأخلاق» عناية خاصة بالعادة والتدرج والقدوة في تشكيل الفضائل المبكرة، مؤكّدًا أن التربية الحكيمة تنمي الاستعداد السليم ولا تلغي إمكان الإصلاح بالتأديب والتعلم في الكبر.',
        bodyEn:
          'Islamic sources display acute sensitivity to environmental shaping. The agreed Hadith on fitrah highlights parental and cultural guidance in steering early beliefs, while Prophetic wisdom underscores companionship because people absorb the habits and outlooks of close peers. Quranic passages across Surahs al-Tawbah, al-Tahrim, and al-Kahf emphasize protecting households and keeping steady company with the truthful. In classical scholarship, Ibn Khaldun delivered a landmark sociological account in the Muqaddimah showing how harsh coercion and oppressive environments distort character toward fear and deceit rather than integrity and courage. Ibn Miskawayh likewise grounded moral formation in steady habit, gentle modeling, and progressive education—never assuming early conditions close the door to later growth.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-014'],
      },
      {
        key: 'psychology',
        headingAr: 'التفاعل التنموي واللدونة وأثر الصدمات المبكرة',
        headingEn: 'Developmental Interaction, Plasticity, and Early Experience',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد البحوث التنموية والسريرية المحكّمة أن العلاقة بين الاستعداد الوراثي والبيئة ليست جمعًا حسابيًا بسيطًا، بل تفاعل مستمر ثنائي الاتجاه طوال الحياة. فتُظهر دراسات التعلق المبكر وامتداداتها لدى هازان وشيفر أن خبرات الأمان أو الإهمال الأولى تبني نماذج توقع أولية تؤثر في الثقة والعلاقات لاحقًا، غير أن تلك النماذج قابلة للتحديث والتصحيح عبر علاقات آمنة وتدخلات علاجية لاحقة. وتوضح مراجعة فليتي وزملائه حول الآثار الصحية الطويلة للخبرات المؤلمة في الطفولة حجم التكلفة النفسية والجسدية التي تتركها الإساءة والإهمال المزمن، مما يبرز أولوية الوقاية وحماية الطفل. وفي المقابل، تؤكد أبحاث جورج بونانو حول المرونة وكذلك نظرية السمات لماكراي وكوستا وأعمال باندورا في النمذجة والكفاءة الذاتية أن الأفراد يختلفون في استجابتهم للبيئة نفسها، وأن الخبرة التعليمية الناجحة والقدوة المستقرة والمحيط الداعم قادرة على إحداث تحول حقيقي ومستمر في المسار الشخصي.',
        bodyEn:
          'Developmental and clinical research confirms that nature and nurture interact continuously in reciprocal loops rather than simple addition. Attachment extensions studied by Hazan and Shaver show early caregiving builds working expectations affecting adult trust and closeness—yet those templates remain open to revision through steady supportive relationships and therapy. Epidemiological evidence documented by Felitti and colleagues on adverse childhood experiences establishes the steep long-term health and emotional toll of chronic abuse and neglect, making child protection an urgent preventive priority. At the same time, George Bonanno’s resilience research, McCrae and Costa’s trait framework, and Bandura’s social learning and self-efficacy findings affirm wide individual variation and enduring capacity for growth through trustworthy modeling, education, and corrective experience.',
        citationIds: ['REF-P-037', 'REF-P-082', 'REF-P-084', 'REF-P-086', 'REF-P-087'],
      },
      {
        key: 'practice',
        headingAr: 'تحويل الوعي البيئي إلى حماية وتربية وتغيير واعٍ',
        headingEn: 'Translating Environmental Awareness Into Protective Action',
        epistemicTag: 'I',
        bodyAr:
          'في مستوى الأسرة والمدرسة، يفرض هذا الوعي مسؤولية واضحة عن جودة المناخ اليومي الذي يعيش فيه الناشئ: استقرار القواعد دون قسوة، ونقد السلوك دون تحقير الشخصية، وحماية الطفل من مشاهد العنف والتنمر والإهمال الرقمي، وتوفير قدوات عملية صادقة يتطابق قولها مع فعلها. أما على مستوى الراشد، فإن فهم أثر البيئة لا يُتخذ عذرًا لليأس أو للوم الدائم على الماضي، بل يصبح خريطة عملية للتعافي: اختيار صحبة صالحة تعين على التوازن، وتغيير البيئات الرقمية والمكانية التي تثير الغضب أو الاستنزاف، والاستعانة بمختص نفسي عند استمرار آثار التجارب المؤلمة القديمة التي تعيق العلاقات والحياة اليومية.',
        bodyEn:
          'At family and school levels, awareness of environmental influence translates into guarding daily climate: consistent boundaries without cruelty, correcting behavior without shaming identity, shielding children from violence, bullying, and unmonitored digital harm, and offering honest role models whose words match conduct. For adults, recognizing past shaping never justifies fatalism or endless blame; it becomes a practical map for change—curating trustworthy companionship, redesigning physical and digital spaces that drain peace, and seeking skilled therapy whenever unresolved childhood adversity continues disrupting present relationships and well-being.',
        citationIds: ['REF-I-001', 'REF-P-037'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تجارب الطفولة المؤلمة تحكم مصير الإنسان نهائيًا وتمنع أي تعافٍ أو تغيير.',
      'تحميل الفرد وحده مسؤولية كل أزماته مع تجاهل أثر البيئة والإهمال والظروف القاسية.',
    ],
    misconceptionsEn: [
      'Believing difficult childhood experiences seal a person’s fate forever without hope of healing.',
      'Placing total blame on individuals while ignoring severe neglect, coercion, or hostile environments.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن لشخص نشأ في بيئة قاسية أن يبني علاقات صحية ومتزنة في الكبر؟',
        a: 'نعم؛ رغم أن الأثر المبكر حقيقي وقد يحتاج جهدًا ووقتًا أطول، فإن اللدونة النفسية والعلاقات الآمنة والوعي الذاتي والعلاج المتخصص تفتح مسارات واسعة للتعافي والنضج.',
      },
    ],
    faqsEn: [
      {
        q: 'Can someone raised in a harsh environment build healthy, secure relationships later?',
        a: 'Yes. Early adversity leaves real impressions that can take patience to unwind, yet developmental plasticity, safe relationships, reflective insight, and skilled therapy genuinely foster healing and mature bonding.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-037', 'REF-P-082', 'REF-P-084', 'REF-P-086', 'REF-P-087', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-014'],
  },
};
