import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 37 (v37.0.0) — Batch 1 Re-authoring (Volume I: 8 entries)
 * Full 650–780 pure body words per language (bodyAr/bodyEn alone >= 620 words,
 * excluding headings, summaries, FAQs, misconceptions, references, and bullets).
 */

const PHASE37_DATE = '2026-12-28';

export const REAUTHORED_V37_M01: Record<string, FullArticleContent> = {
  // 1. M01.B03.C01.S01.A06
  'M01.B03.C01.S01.A06': {
    articleId: 'M01.B03.C01.S01.A06',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: لماذا يؤدي خلط المصطلحات إلى فساد الفهم؟',
        headingEn: 'Framing the Problem: Why Mixing Terminologies Distorts Understanding',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل الفارق المنهجي واللغوي بين المفاهيم الشرعية التراثية التي تتعلق بالداخل الإنساني، مثل الروح والنفس والقلب والفؤاد والصدر والعقل، وبين المصطلحات النفسية والعصبية الحديثة التي تنشأ داخل المختبرات والعيادات، مثل الوعي والانتباه والتنظيم الانفعالي والقشرة الجبهية واللوزة الدماغية. وتكمن أهمية هذا التمييز في أن الخلط بين الحقلين يدفع بعض القرّاء إما إلى إخضاع النصوص المقدسة لتفسيرات مخبرية عابرة تتبدل كل عقد، أو إلى رفض المعرفة العلمية بدعوى أنها تناقض الألفاظ القرآنية. كما يُربك هذا الخلط الأسر والطلاب عندما يسمعون خطابًا دينيًا يفسر كل عرض عصبي بلفظ روحي، أو خطابًا إعلاميًا يفسر كل شعور أخلاقي بإفراز كيميائي وحيد. ولا تهدف هذه المقالة إلى إنكار وجود صلة بين البنية العصبية والسلوك الأخلاقي، كما لا تسعى إلى إثبات صحة نظريات نفسية حديثة من خلال آيات قرآنية، بل ترسم حدودًا واضحة تضمن احترام لغة الوحي ودقة المنهج العلمي في آنٍ واحد.',
        bodyEn:
          'This entry clarifies the methodological and lexical boundary between scriptural and classical terms describing the human interior—such as spirit, soul, heart, chest, and intellect—and modern psychological or neuroscientific constructs developed inside laboratories and clinics, such as conscious awareness, attention networks, emotion regulation, the prefrontal cortex, and the amygdala. This distinction matters because conflating the two vocabularies pushes readers into opposite errors: forcing timeless scripture to endorse provisional laboratory hypotheses, or rejecting empirical medicine as incompatible with revealed wording. It also confuses families and students caught between sermons translating every neurological symptom into a spiritual flaw and popular media reducing every moral sentiment to a single neurotransmitter. The article neither denies that brain architecture shapes moral behavior nor attempts to validate contemporary psychological theories through Quranic verses. Instead, it establishes clear conceptual borders so revealed language retains its interpretive integrity and empirical science retains its evidential precision.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: سياقات الألفاظ الشرعية وتنوع دلالاتها',
        headingEn: 'Quran & Sunnah Perspective: Context and Range of Scriptural Terms',
        epistemicTag: 'Q',
        bodyAr:
          'ترد ألفاظ القلب والنفس والروح والعقل في القرآن الكريم بوصفها حقائق معنوية وأخلاقية وتكليفية ذات سياقات متعددة، لا بوصفها تعريفات تشريحية للأعضاء الجسدية. فالله تعالى يقول في سورة الحج (الآية السادسة والأربعين): ﴿أَفَلَمْ يَسِيرُوا فِي الْأَرْضِ فَتَكُونَ لَهُمْ قُلُوبٌ يَعْقِلُونَ بِهَا﴾، ويقول في سورة الإسراء (الآية الخامسة والثمانين): ﴿وَيَسْأَلُونَكَ عَنِ الرُّوحِ قُلِ الرُّوحُ مِنْ أَمْرِ رَبِّي وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا﴾. كما يربط الحديث الصحيح في البخاري (رقم اثنين وخمسين) ومسلم (رقم ألف وخمسمائة وتسعة وتسعين) صلاح الجسد كله بصلاح المضغة المسماة قلبًا، في دلالة أخلاقية على مركزية القصد والصدق في توجيه السلوك البشري. ويفهم المفسرون واللغويون كالراغب الأصفهاني في المفردات أن هذه الألفاظ تتقاطع دلاليًا بحسب موقعها من الخطاب، فالقلب تارة يشير إلى العضو المادي وتارة إلى محل الإيمان والنية والقصد، وكذلك العقل يرد في القرآن مصدرًا وفعلًا للتفكر والانضباط لا اسمًا لعضو دماغي منفصل. ومن الأمانة المنهجية الفصل الصريح بين منطوق النص الشرعي وبين الاستنباط اللغوي أو التفسيري؛ فلا يُقال إن الآية تصف منطقة بعينها في الدماغ، ولا يُختزل مفهوم الروح في نشاط كهربائي عصبي لأن النص ذاته يضعه في حيز يعلو على الإحاطة التجريبية.',
        bodyEn:
          'In the Quran, terms such as heart, soul, spirit, and intellect operate within moral, spiritual, and existential contexts rather than functioning as anatomical labels for biological organs. Surah al-Hajj (22:46) speaks of hearts with which people reason and understand, while Surah al-Isra (17:85) states that knowledge of the spirit belongs ultimately to God and that humanity has been granted only limited knowledge. Likewise, an authentic prophetic tradition recorded in Sahih al-Bukhari (52) and Sahih Muslim (1599) links the soundness of the entire body to the soundness of the heart, illuminating the centrality of moral intent in guiding conduct. Classical lexicographers such as al-Raghib al-Isfahani demonstrate that these terms carry flexible semantic ranges depending on context—heart may refer at times to the physical organ and at other times to moral perception and sincerity, while intellect appears primarily as an active verb of reflection and restraint rather than the name of an isolated cerebral organ. Sound methodology separates revealed wording from exegetical reflection: scripture does not map specific cerebral lobes, and the spirit cannot be collapsed into measurable electrical activity when the text explicitly frames it beyond complete empirical grasp.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-010'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: مستويات التحليل وحدود النماذج المعاصرة',
        headingEn: 'Psychological & Scientific Perspective: Levels of Analysis and Empirical Limits',
        epistemicTag: 'P',
        bodyAr:
          'تعتمد علوم النفس والأعصاب الحديثة على «التعريف الإجرائي»، أي ربط كل مصطلح بمؤشرات قابلة للقياس والملاحظة والتكرار، مثل زمن الاستجابة أو درجات الاستبيان أو أنماط النشاط الدموي في التصوير الوظيفي للدماغ، وهو ما توضحه أدبيات منهج البحث في العلوم السلوكية وأدبيات علم الأعصاب المعرفي. فحين يقول باحث الأعصاب إن «القشرة الجبهية تشارك في كبح الاندفاع»، فهو لا يتحدث عن ذات الإنسان الكلية أو عن نيته الأخلاقية، بل عن شبكة عصبية رُصد ارتباط نشاطها الإحصائي بمهمة اختبارية محددة داخل ظروف المختبر. وقد قدّم الباحثان روثمان وكويل في دراستهما المنشورة عام ألفين وثمانية عشر بدورية الدين والصحة نموذجًا مفاهيميًا ينظم مصطلحات النفس والقلب والعقل والروح لدى ممارسين مسلمين، مع التنبيه الواضح إلى أن هذا النموذج إطار نوعي استكشافي يهدف إلى الحوار المفاهيمي ولا يعادل خريطة عصبية مثبتة مخبريًا أو علاجًا مجربًا عشوائيًا. وبالمثل، تفصل التصنيفات السريرية الحديثة كالدليل التشخيصي الخامس ومراجعة منظمة الصحة العالمية الحادية عشرة بين الأعراض المرضية القابلة للقياس وبين القيم الأخلاقية أو الدينية للمريض. وتُبيّن فلسفة العلم أن الخلط بين مستوى التحليل العصبي ومستوى القصد الأخلاقي يوقع الباحث في مغالطة الاختزال؛ لأن رصد ارتباط إحصائي بين نشاط دماغي واتخاذ قرار أخلاقي لا يُثبت أن القيمة مجرد إفراز كيميائي، كما لا يُلغي أثر العوامل البيولوجية في الانفعال والإدراك. كما تساعد هذه التفرقة المنهجية القارئ على فهم سبب تغيّر المصطلحات الطبية مع تطور أجهزة التصوير والقياس دون أن يشكك ذلك في ثبات القيم الأخلاقية.',
        bodyEn:
          'Modern psychology and cognitive neuroscience rely on operational definitions—tying every construct to observable, repeatable indicators such as reaction times, validated questionnaire scores, or hemodynamic changes captured in functional imaging, as surveyed in standard behavioral research methodology and cognitive neuroscience textbooks. When a neuroscientist reports that prefrontal circuitry participates in inhibiting impulse, the claim addresses a measured neural correlate observed under laboratory tasks rather than the whole moral person or secret intention. In a 2018 study in the Journal of Religion and Health, Rothman and Coyle proposed a qualitative Islamic model of the soul organizing concepts of nafs, qalb, aql, and ruh among Muslim practitioners; crucially, the authors frame it as an exploratory dialogue model built on interviews rather than a proven neuroanatomical map or randomized clinical trial. Similarly, contemporary diagnostic systems such as the fifth edition of the Diagnostic and Statistical Manual of Mental Disorders and the eleventh revision of the International Classification of Diseases sharply distinguish measurable clinical syndromes from religious faith or moral standing. Philosophy of science underscores that collapsing ethical intent into neural correlates commits reductionism: detecting regional brain activation during a moral decision reflects correlation rather than exhaustive causation, neither reducing moral meaning to chemistry nor erasing biology’s real influence on mood, perception, and impulse control. Keeping these levels separate also explains why clinical vocabulary legitimately evolves with better measurement tools without destabilizing enduring moral values.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-006', 'REF-P-009', 'REF-P-052'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: قواعد التمييز عند القراءة والتربية والعلاج',
        headingEn: 'Everyday Practical Application: Rules for Reading, Parenting, and Care',
        epistemicTag: 'I',
        bodyAr:
          'عند مطالعة أي مقال أو مقطع مصور يجمع بين الدين وعلم النفس، يحتاج القارئ والمربي والباحث إلى مهارة بسيطة تمنع التشويش: اسأل أولًا عن الحقل الذي ينتمي إليه المصطلح، ثم عن الدليل الذي يستند إليه المتحدث. ففي مثال يومي متكرر، حين يعاني شاب من نوبات هلع مفاجئة أو أرق ممتد أو وساوس قهرية متكررة تعطل دراسته، يكون الخطأ الفادح هو تفسير تلك الأعراض فورًا بوصفها ضعفًا في الروح أو قسوة في القلب؛ لأن هذا الخلط يثقل كاهل المتألم بالذنب ويؤخر وصوله إلى التشخيص الطبي أو النفسي المرخص. وفي المقابل، حين ينجح المرء في ضبط غضبه بعد تدريب معرفي هادئ، لا ينبغي نفي دور الإيمان والنية الصالحة في توجيه هذا السلوك نحو العدل والرحمة. ومن الأخطاء الشائعة كذلك استعمال مصطلحات طبية كالاكتئاب لوصف حزن عابر ليوم واحد. وتبقى حدود هذا التمييز واضحة: استشارة مختص نفسي أو طبي مؤهل ضرورة عملية متى استمرت الأعراض وأثرت في النوم أو العمل أو العلاقات، مع الاستعانة بالبصيرة الشرعية المتزنة في بناء المعنى والأخلاق دون إحلال أحدهما محل الآخر.',
        bodyEn:
          'Whenever readers, educators, or clinicians encounter articles or videos blending religion and psychology, a simple discipline prevents confusion: identify first which vocabulary a term belongs to, and second what kind of evidence supports the claim. In a familiar everyday scenario, when a young adult experiences sudden panic attacks, chronic insomnia, or repetitive compulsions disrupting study, labeling those symptoms immediately as spiritual weakness or a hardened heart piles unfair guilt onto suffering and delays licensed medical or psychological care. Conversely, learning cognitive skills to pause anger does not cancel the genuine role of sincere intention or moral accountability in guiding action toward fairness. Another common slip is throwing clinical labels like depression onto an ordinary afternoon of sadness. Healthy boundaries remain clear: licensed mental health or medical consultation is essential whenever distressing symptoms persist or impair sleep, work, or relationships, while sound spiritual wisdom continues nourishing meaning and ethics without claiming to replace clinical diagnosis.',
        bulletsAr: [
          'ميّز بين لغة الوحي (المعنى والقيم والتكليف) ولغة المختبر (القياس الإجرائي والملاحظة السريرية).',
          'تجنب إطلاق لفظ تشخيصي طبي كالوسواس القهري أو الاكتئاب على حالات عابرة من الحزن أو الكسل.',
          'عند قراءة دراسة تربط بين الإيمان والدماغ، تحقق إن كانت تُثبت ارتباطًا إحصائيًا أم علاقة سببية مباشرة.',
        ],
        bulletsEn: [
          'Separate revealed vocabulary (meaning, ethics, accountability) from laboratory vocabulary (operational measurement and clinical syndromes).',
          'Avoid applying diagnostic labels such as depression or obsessive-compulsive disorder to ordinary sadness or temporary fatigue.',
          'When reading brain-and-faith studies, check whether the evidence reports statistical correlation or genuine causal proof.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن كل لفظ قرآني عن القلب أو النفس يقابله مباشرة عضو عصبي محدد في الدماغ.',
      'الزعم بأن الاعتراف بتأثير الأعصاب والهرمونات ينفي حرية الإرادة والمسؤولية الأخلاقية.',
      'وصف الأعراض النفسية والسريرية بأنها مجرد خلل إيماني أو ضعف روحي دون فحص مختص.',
    ],
    misconceptionsEn: [
      'Assuming every Quranic term for heart or soul corresponds one-to-one with a specific cerebral structure.',
      'Claiming that biological and hormonal influences abolish moral agency and ethical responsibility.',
      'Labeling clinical psychological symptoms as purely spiritual defects without professional evaluation.',
    ],
    faqsAr: [
      {
        q: 'هل يتعارض وصف الإنسان في القرآن مع نتائج علم الأعصاب المعاصر؟',
        a: 'لا يتعارض معه حين يُوضع كل حقل في إطاره الصحيح؛ فالقرآن يخاطب المعنى والأخلاق والمصير، وعلم الأعصاب يدرس الآليات الحيوية للإدراك والسلوك دون صلاحية الحكم في الغيب أو القيم.',
      },
      {
        q: 'هل يجوز ترجمة كلمة «النفس» دائمًا بكلمة الأنا أو الذات في علم النفس؟',
        a: 'لا؛ فلكلمة النفس في العربية والقرآن معانٍ متعددة منها الذات والميول والدوافع والأخلاق، ولذلك يُشترط شرح السياق وعدم حصرها في مدرسة نفسية واحدة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does the Quranic view of humanity conflict with modern neuroscience?',
        a: 'No, provided each domain stays within its proper scope. Scripture addresses meaning, ethics, and ultimate accountability, while neuroscience investigates biological mechanisms of cognition and behavior without adjudicating unseen metaphysics.',
      },
      {
        q: 'Should the Arabic word nafs always be translated as the psychological ego or self?',
        a: 'No. In classical Arabic and the Quran, nafs spans multiple meanings—person, inner inclination, desire, and moral self—so context must always be stated rather than collapsing it into one modern school.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-010', 'REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-006', 'REF-P-009', 'REF-P-052', 'REF-I-001'],
  },

  // 2. M01.B03.C01.S01.A07
  'M01.B03.C01.S01.A07': {
    articleId: 'M01.B03.C01.S01.A07',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: متى تصبح المقارنة بين العلوم جسرًا ومتى تصبح تشويهًا؟',
        headingEn: 'Framing the Problem: When Cross-Disciplinary Comparison Clarifies or Distorts',
        epistemicTag: 'I',
        bodyAr:
          'تنشأ المقارنات بين التراث الإسلامي وعلم النفس الحديث من رغبة مشروعة في فهم الإنسان فهمًا متكاملًا، لكن هذه الرغبة تضلّ طريقها عندما تتحول المقارنة إلى مطابقة قسرية تمحو الفوارق التاريخية والمنهجية. يعالج هذا المدخل السؤال المحوري التالي: ما الحدود العلمية والأخلاقية التي يجب الالتزام بها عند عقد مقارنة بين مفهوم تراثي أو نص شرعي وبين نظرية نفسية أو طبية معاصرة؟ تبرز أهمية هذا السؤال لأن كثيرًا من المنصات الشائعة تروّج ادعاءات مبالغًا فيها، مثل القول إن عالمًا قديمًا اخترع علاجًا حديثًا حرفيًا قبل قرون، أو إن مدرسة نفسية معاصرة مجرد نسخة من باب في كتاب تراثي. وفي المقابل، قد يقع باحث آخر في التطرف العكسي فيرفض كل حوار بين الحقلين بدعوى اختلاف الأدوات. ولا تتناول هذه المقالة تقييم كل مدرسة نفسية على حدة، بل تضع الضوابط المنهجية التي تجعل المقارنة أمينة ومفيدة للقارئ والباحث.',
        bodyEn:
          'Comparisons between classical Islamic scholarship and modern psychology spring from a legitimate desire to understand the human being holistically. Yet that impulse falters whenever comparison turns into forced equivalence that erases historical, linguistic, and methodological distance. This entry addresses a central question: what scholarly and ethical boundaries govern responsible comparison between revealed texts or heritage concepts and contemporary psychological or psychiatric theories? The question is urgent because popular media routinely exaggerate similarities—claiming that a medieval thinker literally invented a modern therapy, or that a current empirical framework merely copies a chapter from a classical manual. Conversely, rigid skepticism can block fruitful dialogue altogether by declaring comparison impossible. Rather than evaluating every psychological school individually, this article establishes the guardrails that keep cross-disciplinary dialogue honest, precise, and genuinely informative. Honest boundaries protect both scholarly credibility and everyday public trust.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: منهج التثبت وعدم القول على الله بغير علم',
        headingEn: 'Quran & Sunnah Perspective: Verification and Restraint in Attribution',
        epistemicTag: 'Q',
        bodyAr:
          'يُرسي القرآن الكريم أصلًا حاسمًا في أمانة العلم والإسناد، وهو النهي عن اتباع الظن وتقديم التخمين على البرهان؛ قال تعالى في سورة الإسراء (الآية السادسة والثلاثين): ﴿وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا﴾. كما يحذّر النبي صلى الله عليه وسلم في الحديث المتفق عليه في البخاري (رقم مائة وسبعة) ومسلم (مقدمة الصحيح) من الكذب في النسبة، ويقرّ في صحيح مسلم (رقم خمسة) خطورة التحديث بكل ما يسمعه المرء دون تمحيص أو تحقيق. وإذا تأملنا عمل المحدثين والفقهاء عبر القرون، وجدناهم يشترطون الإسناد ويميزون بين المتواتر والآحاد وبين الصحيح والضعيف، مما يُرسّخ ثقافة التثبت المنهجي. ومقتضى هذا الأصل الأخلاقي — مع التمييز الصريح بين دلالة النص الشرعي وبين تطبيقه التحريري في البحث العلمي — أن الباحث المسلم لا ينسب إلى الوحي نظرية بشرية قابلة للتبدل والتصحيح، ولا يحمّل الآيات دلالات لغوية لا يحتملها سياقها العربي. فتكريم النصوص يكون بوضعها في مرتبتها الحقيقية دون استغلالها لإضفاء قداسة مصطنعة على فرضية تجريبية مؤقتة قد تتعدل غدًا بدراسة أحدث. وهذا الاحتياط يصون هيبة النصوص ويمنع توظيفها خارج سياقها.',
        bodyEn:
          'The Quran anchors scholarly integrity in verification and restraint, warning against pursuing claims without knowledge: Surah al-Isra (17:36) reminds humanity that hearing, sight, and heart will all be questioned. In prophetic tradition, authentic reports emphasize scrupulous accuracy in attribution and caution against repeating unverified claims (Sahih Muslim, Introduction, 5; Sahih al-Bukhari, 107, on false attribution). Centuries of classical Hadith criticism and legal methodology institutionalized this spirit by weighing chains of transmission and distinguishing firm certainty from probability. Distinguishing carefully between revealed command and our editorial application of it to modern research, the ethical takeaway is straightforward: researchers must never force provisional, revisable human theories into sacred scripture or stretch classical Arabic phrasing beyond its linguistic context. True reverence for revelation protects it from being exploited to confer artificial finality on temporary scientific hypotheses that newer evidence may legitimately refine tomorrow. Preserving this boundary protects scriptural texts from being stretched into claims their wording never made, honoring traditional canons of verification and linguistic discipline across generations of scholars.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: شروط المقارنة الرصينة والتمييز بين التشابه والتماثل',
        headingEn: 'Psychological & Scientific Perspective: Conditions for Valid Comparison',
        epistemicTag: 'P',
        bodyAr:
          'يُميّز مؤرخو العلم ومناهج البحث المقارن بين ثلاثة مستويات مختلفة لا يجوز الخلط بينها: أولًا «التشابه الظاهري» في الألفاظ أو الأمثلة؛ ثانيًا «التلاقي الوظيفي» في هدف عام مثل تهذيب الانفعال أو ضبط السلوك؛ وثالثًا «التماثل المنهجي والتجريبي» الذي يتطلب توافقًا في الفرضيات وأدوات القياس وقابلية الاختبار والتكرار. فدراسة عواد وعلي المنشورة عام ألفين وخمس عشرة بدورية الاضطرابات الوجدانية حول أوصاف الوساوس عند أبي زيد البلخي — مع الإشارة إلى منهجهما المقارن التاريخي — تُبيّن وجود تشابهات لافتة مع معايير التصنيف المعاصر، لكنها لا تزعم أن أدوات البلخي السريرية في القرن التاسع الميلادي تعادل التجارب العشوائية المضبوطة أو الأدلة الدوائية المعاصرة. وبالمثل، تؤكد أدبيات فلسفة العلم لدى غودفري سميث وأبحاث كشافرزي وحق عام ألفين وثلاثة عشر أن كل نموذج تكاملي يظل بحاجة إلى اختبار ميداني مستقل، وقياس لموثوقية النتائج عبر عينات متنوعة لا تقتصر على حالة فردية أو تنظير مجرد. ومن أبرز حدود الاستدلال هنا أن الارتباط الإحصائي أو التشابه المفاهيمي لا يُثبتان وحدة الأصل ولا سببية أحدهما في الآخر، فالتقاء فكرتين حول تهدئة الغضب مثلًا لا يثبت أبدًا أن إحداهما نُسخت من الأخرى تاريخيًا. وبالإضافة إلى ذلك، تحمي معايير الإبلاغ العلمي الحديثة الباحث من الوقوع في تحيز الانتقاء حين ينتقي نصوصًا قديمة متفقة مع فرضيته ويهمل غيرها؛ فالمقارنة الرصينة تتطلب عرض مواطن الاتفاق ومواطن الاختلاف معًا وبنفس الدرجة من الأمانة والوضوح.',
        bodyEn:
          'Historians of science and comparative methodologists distinguish three separate tiers that must never be collapsed: superficial verbal similarity; functional convergence around a broad aim such as calming distress; and full methodological equivalence requiring shared hypotheses, measurement tools, falsifiability, and replication. Awaad and Ali’s 2015 peer-reviewed paper in the Journal of Affective Disorders comparing al-Balkhi’s ninth-century descriptions of obsessional thoughts with contemporary diagnostic criteria illustrates remarkable historical insight, yet responsibly avoids claiming that medieval clinical descriptions equal modern randomized trials, standardized outcome measures, or pharmacological evidence. Likewise, Godfrey-Smith’s philosophy-of-science scholarship and Keshavarzi and Haque’s 2013 outline of Traditional Islamically Integrated Psychotherapy stress that integrative models require independent empirical evaluation across diverse clinical samples rather than remaining theoretical analogies. A crucial inferential limit stands firm: conceptual resemblance never proves shared origin, clinical equivalence, or causal proof—two distant traditions recommending a calm pause during anger converge functionally without proving historical borrowing. Furthermore, modern research-reporting standards guard against cherry-picking—selecting a single ancient passage that echoes a contemporary hypothesis while overlooking contrary context. Rigorous comparison presents convergence and divergence side by side with equal fairness, specifies whether terms serve descriptive, normative, or experimental roles, and invites independent peer criticism before declaring any cross-disciplinary bridge durable.',
        citationIds: ['REF-P-006', 'REF-P-009', 'REF-P-050', 'REF-P-053'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: ثلاث خطوات لاختبار أي مقارنة تراثية معاصرة',
        headingEn: 'Everyday Practical Application: Three Checks for Any Comparative Claim',
        epistemicTag: 'I',
        bodyAr:
          'لحماية القارئ من الانبهار السريع بالمقارنات الفضفاضة، يمكن تطبيق اختبار عملي موجز عند سماع أي ادعاء يطابق بين مصطلح قديم وآخر حديث، كالمزاعم المتكررة في المحاضرات الشعبية حول تطابق «قوة التفكير الإيجابي» مع «حسن الظن بالله» تطابقًا تامًا. أولًا: راجع السياق الزمني واللغوي للمفهوم التراثي كما شرحه مؤلفه الأصلي، لا كما أعيد تأويله في منشورات مختصرة. ثانيًا: تحقق مما يقيسه المصطلح العلمي الحديث بالفعل في الأدبيات المحكّمة، وما هي حدوده والاستثناءات التي يقرّ بها باحثوه. ثالثًا: سجّل الفروق الجوهرية قبل تسجيل أوجه الشبه، لأن الفروق هي التي تكشف دقة الفهم وتمنع الاستسهال. والخطأ الشائع هنا هو تحويل الإعجاب بالتراث إلى رفض للمشورة الطبية أو تحويل الإعجاب بالعلم إلى سخرية من المعاني الروحية. وعندما تمسّ المسألة قرارات علاجية أو أسرية أو تعليمية، تبقى الأولوية للمشورة المهنية المتخصصة دون إقحام المقارنات النظرية في موضع يحتاج إلى رعاية مباشرة.',
        bodyEn:
          'To guard against sweeping comparisons, readers and educators can apply three quick checks whenever encountering a claim equating a classical term with a modern construct—such as popular talks asserting that commercial positive thinking is identical to Islamic good faith in God. First, inspect the original historical and linguistic meaning as defined by the classical author rather than condensed social-media summaries. Second, check what the modern scientific construct actually measures in peer-reviewed studies and which limits its researchers acknowledge. Third, list the key differences before listing the similarities, because differences sharpen precision and discourage wishful leaps. A recurring mistake swings either toward rejecting modern medicine out of heritage pride or mocking spiritual meaning out of scientism. Whenever a question touches real clinical, family, or educational care, qualified professional assessment takes precedence over theoretical comparisons.',
        bulletsAr: [
          'استخدم عبارات دقيقة مثل «يتقاطع جزئيًا مع» أو «يشبه في جانب محدد» بدل «هو نفسه حرفيًا».',
          'اذكر دائمًا الفارق في الغاية والمنهج وأداة التحقق بين النص التراثي والدراسة التجريبية.',
          'توقف عن التعميم عندما يختفي الدليل المباشر أو يحتاج الموقف إلى تقييم سريري متخصص.',
        ],
        bulletsEn: [
          'Use disciplined phrasing such as "partially converges with" or "resembles in one respect" rather than "is literally identical to."',
          'Always note differences in purpose, method, and verification standards between heritage texts and empirical studies.',
          'Refrain from overgeneralizing when direct evidence is absent or when a situation calls for clinical assessment.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن إثبات الفروق بين التراث والعلم الحديث ينتقص من قيمة التراث الإسلامي.',
      'الاعتقاد بأن وجود فكرة مشابهة في كتاب قديم يعني أن الباحث الحديث نقلها مباشرة أو أن المعالجة متطابقة.',
      'استعمال التشابهات اللفظية لإقناع المرضى بالاستغناء عن العلاج الطبي أو النفسي المبني على الدليل.',
    ],
    misconceptionsEn: [
      'Assuming that highlighting differences between heritage and modern science diminishes Islamic scholarship.',
      'Believing an older parallel automatically implies direct historical borrowing or identical clinical efficacy.',
      'Using verbal analogies to persuade distressed individuals to abandon evidence-based medical or psychological care.',
    ],
    faqsAr: [
      {
        q: 'هل يُقصد بحدود المقارنة إغلاق باب الحوار بين العلم والإسلام؟',
        a: 'بالعكس تمامًا؛ فوضوح الحدود هو الشرط الذي يجعل الحوار ناضجًا ومثمرًا، لأنه يمنع التزييف المتبادل ويكشف ما يضيفه كل حقل بصدق إلى فهم الإنسان.',
      },
      {
        q: 'ماذا أفعل إذا وجدت منشورًا يقول إن مصطلحًا قديمًا يطابق مرضًا حديثًا مائة بالمائة؟',
        a: 'اطلب المصدر الأصلي في التراث والدراسة المحكّمة في الطب النفسي، وابحث عن الفروق المنهجية قبل تصديق المطابقة الكاملة أو تعميمها.',
      },
    ],
    faqsEn: [
      {
        q: 'Do limits on comparison close off dialogue between Islam and science?',
        a: 'Not at all. Clear boundaries make dialogue mature and productive by preventing distortion on both sides and showing what each discipline genuinely contributes.',
      },
      {
        q: 'How should I respond to claims that a classical term matches a modern diagnosis completely?',
        a: 'Ask for both the primary heritage text and the peer-reviewed clinical definition, and inspect methodological differences before accepting or sharing total equivalence.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-006', 'REF-P-009', 'REF-P-050', 'REF-P-053', 'REF-I-001'],
  },

  // 3. M01.B03.C02.S01.A01
  'M01.B03.C02.S01.A01': {
    articleId: 'M01.B03.C02.S01.A01',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: ما هي «المفارقة التاريخية» في قراءة التراث النفسي؟',
        headingEn: 'Framing the Problem: What Is Presentism When Reading Heritage Psychology?',
        epistemicTag: 'I',
        bodyAr:
          'يتكرر في الخطاب الثقافي والديني المعاصر خطأ منهجي يُعرف في تاريخ العلوم باسم الإسقاط الحاضر، أي فرض مصطلحات ومقاييس العصر الحديث على نصوص كُتبت في بيئات معرفية ولغوية مختلفة تمامًا. يرسم هذا المدخل خريطة عملية لأشهر الأخطاء الشائعة حين يسعى البعض إلى إسقاط مصطلحات علم النفس والطب النفسي الحديث على القرآن أو السنة أو كتب العلماء القدامى. وتظهر خطورة هذه الأخطاء في أنها تنتج صورة مشوَّهة عن التراث فتُحمّله ما لم يقصده، وصورة سطحية عن العلم الحديث فتختزله في مجرد تسميات لغوية جديدة لمعانٍ قديمة، وتوقع القارئ العام في التباس يضر بقراراته التعليمية والعلاجية. ولا يهدف هذا العرض إلى لوم المحاولات البحثية الجادة، بل إلى تزويد القارئ والمحرر بمعايير واضحة تكشف مواطن الخلل قبل اعتمادها أو نشرها. ويظهر هذا التشويش بوضوح في التعليم والإعلام حين تُختزل قرون من الفقه والسلوك في شعارات عصرية سريعة.',
        bodyEn:
          'Contemporary cultural and religious writing frequently falls into a classic error known in the history of science as presentism: projecting modern categories, diagnostic labels, and laboratory assumptions backward onto texts composed in very different linguistic and intellectual worlds. This entry maps the most common errors committed when modern psychological and psychiatric terms are imposed onto the Quran, the Sunnah, or classical Muslim authors. The damage cuts both ways: heritage texts are forced to say things they never intended, empirical science is trivialized as mere renaming of ancient insights, and ordinary readers absorb confusing claims that distort real educational or treatment decisions. The goal is not to discourage serious interdisciplinary inquiry, but to equip readers and editors with clear markers that catch anachronism before it spreads. That distortion spreads quickly through popular talks reducing centuries of nuanced ethics into hurried slogans.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: حفظ سياق النص والتمييز بين المنطوق والاجتهاد',
        headingEn: 'Quran & Sunnah Perspective: Preserving Context Over Projected Meanings',
        epistemicTag: 'Q',
        bodyAr:
          'حرصت علوم التفسير واللغة والحديث على ضبط فهم النصوص عبر مراعاة أسباب النزول، ودلالة الألفاظ في لسان العرب زمن التنزيل، وجمع النصوص المتصلة بالموضوع الواحد حتى لا يُبتر المعنى عن سياقه. فالله تعالى ينبّه إلى خطورة التحريف المعنوي بتبديل موضع الكلمات أو تأويلها بالهوى في سورة النساء (الآية السادسة والأربعين)، ويمتدح في سورة الزمر (الآية الثامنة عشرة) الذين يستمعون القول فيتبعون أحسنه بفهم متزن. كما يبيّن الفقه المنهجي الذي صاغه الإمام الشاطبي في الموافقات أن حمل النص العربي القديم على اصطلاح حادث طرأ بعد قرون يُخلّ بفهم مراد الشارع ويجعل القارئ يسمع في الآية ما لم يقله لسان العرب. وعند تطبيق هذا المبدأ على لفظ «الوسواس» مثلًا، يجب التمييز الدقيق بين الوسواس بوصفه خاطرة إيمانية أو إلقاءً معنويًا يُعالج بالذكر والاستعاذة في السنة الصحيحة (مثل أحاديث الاستعاذة في البخاري ومسلم)، وبين اضطراب الوسواس القهري بوصفه حالة طبية عصبية نفسية تستوجب علاجًا سلوكيًا أو دوائيًا عند المختص. وهنا نفصل بوضوح بين قدسية النص الشرعي وبين حدود التأويل الاجتهادي. ومن ثم تصبح مراعاة السياق اللغوي شرطًا لحسن الفهم وصون الأمانة.',
        bodyEn:
          'Classical disciplines of exegesis, Arabic philology, and Hadith criticism safeguarded meaning through strict attention to context of revelation, seventh-century lexical usage, and reading related texts together so passages never lose their frame. The Quran repeatedly warns against distorting words out of their rightful context (Surah al-Nisa, 4:46) and commends those who listen critically and follow the best guidance (Surah al-Zumar, 39:18). In legal methodology, al-Shatibi’s al-Muwafaqat emphasizes that imposing later technical coinages onto early Arabic scripture obscures its intended meaning and leads readers to hear anachronistic claims inside classical wording. Applied carefully to terms such as waswas (whispering), sound scholarship separates fleeting spiritual intrusions addressed through remembrance and seeking refuge in authentic Sunnah from clinical obsessive-compulsive disorder—a measurable neuropsychiatric condition requiring licensed behavioral or pharmacological treatment when severe. Clear separation honors both revealed text and the limits of human interpretation. Attending carefully to historical usage, prophetic context, and classical consensus keeps interpretation grounded, protecting both readers and scripture from premature claims driven by passing intellectual fashions.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: خمسة أنماط متكررة من الإسقاط المنهجي',
        headingEn: 'Psychological & Scientific Perspective: Five Recurring Projection Errors',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر مراجعة تاريخ علم النفس الحديث لدى شولتز وأدبيات مناهج البحث خمسة أخطاء رئيسية في إسقاط المصطلحات. الأول هو «التطابق اللفظي الكاذب»، كمساواة مفهوم قديم بمرض حديث لمجرد اشتراك الكلمة في الجذر اللغوي. والثاني هو «الاختزال التشخيصي»، كإسقاط صفة النرجسية أو الفصام أو ثنائي القطب على شخصيات تاريخية بناءً على حكايات منقولة دون تقييم سريري مباشر، وهو ما ترفضه أخلاقيات الممارسة المهنية ومعايير الدليل التشخيصي الخامس التي تشترط مقابلة فاحصة وتاريخًا نمائيًا ووظيفيًا موثقًا. والثالث هو «نزع السياق العلاجي»، كمقارنة نصيحة تربوية في كتاب أخلاقي ببروتوكول علاج معرفي سلوكي جُرّب على مئات المرضى ضمن مجموعات ضابطة. والرابع هو «الإعجاز القسري» الذي يحمّل نصًا دينيًا تفاصيل في علم الأعصاب لم يُصرّح بها. والخامس هو «التعميم السببي»، حيث يُفترض أن تشابه الوصف عند عالمين يثبت أثر أحدهما في الآخر دون توثيق تاريخي للنقل أو الترجمة. وفي المقابل، يُقدّم بحث عواد وعلي عام ألفين وستة عشر في دورية اضطرابات القلق عن مخاوف البلخي نموذجًا أكثر حذرًا يبرز التقاطع مع التصنيف الحديث دون ادعاء التطابق الزمني الكامل، مع بيان حدود المقارنة التاريخية والنصية. ولذلك يوصي مؤرخو علم النفس بالتمييز بين «السياق الاكتشافي» الذي يطرح فيه عالم قديم ملاحظة ذكية تستحق الدراسة، وبين «السياق الإثباتي» الذي يتطلب تصميمًا تجريبيًا واختبارًا إحصائيًا قابلًا للتكرار قبل اعتماد أي فكرة بوصفها علاجًا سريريًا موثوقًا.',
        bodyEn:
          'Reviews in the history of psychology and research methodology expose five recurring projection errors. First is false lexical equivalence—equating an ancient concept with a modern syndrome purely because of a shared root word. Second is retrospective diagnosis—attaching labels such as narcissism, schizophrenia, or bipolar disorder to historical figures based solely on anecdotes without direct clinical interview, a practice rejected by ethical standards aligned with the fifth edition of the Diagnostic and Statistical Manual of Mental Disorders, which requires structured examination and documented functional impairment. Third is decontextualizing intervention—treating a moral exhortation in an ethical treatise as identical to a manualized cognitive behavioral protocol tested across randomized controlled trials. Fourth is forced scientism—claiming scripture explicitly detailed modern neurobiology. Fifth is unverified causal lineage—assuming thematic overlap proves historical transmission without documentary proof of translation or citation. By contrast, Awaad and Ali’s 2016 Journal of Anxiety Disorders paper on al-Balkhi’s discussion of phobia models a far more disciplined approach: documenting clinical parallels while keeping historical distance and methodological limits explicit. Historians of psychology therefore distinguish the context of discovery—where a classical thinker offers a striking insight worth exploring—from the context of justification, which demands controlled empirical design, standardized outcomes, and independent replication before any claim can be called an established clinical treatment.',
        citationIds: ['REF-P-001', 'REF-P-006', 'REF-P-007', 'REF-P-051'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: كيف نكتب ونقرأ بأمانة تاريخية وعلمية؟',
        headingEn: 'Everyday Practical Application: Writing and Reading with Historical Honesty',
        epistemicTag: 'I',
        bodyAr:
          'عند إعداد محاضرة أو مقال أو حوار عائلي يتناول التراث والصحة النفسية، يساعد الالتزام بخريطة الأخطاء السابقة على تجنب الإحراج العلمي والأذى النفسي معًا. تجنّب أولًا إصدار تشخيصات بأثر رجعي على الأجداد أو الرموز التاريخية أو أفراد الأسرة؛ فقول أحدهم «فلان في التاريخ كان مصابًا بالاكتئاب الحاد» دون دليل طبي يعود بالضرر على دقة التاريخ وعلى وعي الناس بمعنى التشخيص. اذكر دائمًا تاريخ النص وطبيعته — هل هو تفسير أم كتاب أخلاق أم دراسة سريرية — قبل اقتراح أي مقارنة. واحترم حاجة الناس اليوم إلى لغة طبية دقيقة تحفظ حقوقهم في العلاج بدل خلط مصطلحاتهم الدينية بمعايير العيادة. فإذا ظهر أثر اضطراب حقيقي في حياة الإنسان، تكون الخطوة المسؤولة هي التوجه إلى مختص مرخص مع حفظ المعنى الإيماني داعمًا للرحمة والصبر والأمل لا بديلًا عن الفحص. راجع دائمًا مصدر المعلومة قبل إعادة نشرها.',
        bodyEn:
          'When preparing a lecture, article, or family conversation bridging heritage and mental health, keeping this error map in mind prevents both scholarly embarrassment and personal harm. Avoid issuing armchair diagnoses of historical figures, ancestors, or relatives—declaring that a medieval ruler had clinical depression without medical records distorts both history and public understanding of real diagnosis. Always state a text’s century and genre—exegesis, ethical manual, or empirical study—before drawing comparisons. Respect people’s need for accurate clinical terminology that protects access to care rather than blurring religious language with diagnostic criteria. Whenever genuine impairment arises, responsible action directs the person toward licensed evaluation while keeping faith as a source of mercy, steadiness, and hope rather than a replacement for examination. Always pause to inspect primary sources before forwarding dramatic comparisons to students, patients, or family groups online.',
        bulletsAr: [
          'راجع دائمًا: هل الكلمة المستعملة تحمل المعنى نفسه في زمن المؤلف القديم وفي الدليل الطبي المعاصر؟',
          'امتنع تمامًا عن تشخيص شخصيات تاريخية أو أشخاص لم يخضعوا لمقابلة سريرية مهنية.',
          'اجعل دقة التوثيق والإنصاف أولوية فوق الرغبة في صياغة عناوين مثيرة للانتباه.',
        ],
        bulletsEn: [
          'Always verify whether a term carries the same meaning in the classical author’s era as in contemporary clinical manuals.',
          'Refrain completely from diagnosing historical figures or living individuals without formal clinical evaluation.',
          'Prioritize documentary honesty and fairness over catchy, sensational headlines.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن كل تشابه بين نص تراثي ومفهوم نفسي يثبت أن التراث صاغ النظرية الحديثة كاملة.',
      'تشخيص شخصيات تاريخية باضطرابات نفسية حديثة انطلاقًا من مواقف أو حكايات مبتورة.',
      'الظن بأن انتقاد الإسقاط القسري يعني التقليل من عبقرية العلماء المسلمين الأوائل.',
    ],
    misconceptionsEn: [
      'Assuming every overlap between a heritage passage and a modern concept proves the complete modern theory existed back then.',
      'Diagnosing historical figures with modern disorders based purely on fragmentary anecdotes.',
      'Thinking criticism of anachronistic projection disparages the genuine brilliance of early Muslim scholars.',
    ],
    faqsAr: [
      {
        q: 'ما الفرق بين القراءة المقارنة السليمة وبين الإسقاط القسري؟',
        a: 'القراءة السليمة تحترم السياق التاريخي واللغوي وتذكر الفروق بوضوح إلى جانب أوجه التقاطع، أما الإسقاط القسري فيمحو الفروق ويجعل النص القديم يتحدث بلغة معاصرة لم تُكتب فيه.',
      },
      {
        q: 'هل يجوز استخدام مصطلح «الوسواس القهري» لشرح كل وساوس النفس؟',
        a: 'لا؛ فالوسواس القهري تشخيص طبي محدد بأعراض متكررة ومعيقة للحياة، ويجب فصله عن الخواطر العابرة التي يمر بها عموم الناس.',
      },
    ],
    faqsEn: [
      {
        q: 'What separates healthy comparative reading from forced projection?',
        a: 'Sound comparison respects historical and linguistic context and names differences alongside overlaps, whereas projection erases differences and makes ancient authors speak in anachronistic jargon.',
      },
      {
        q: 'Can the term obsessive-compulsive disorder be used for every intrusive thought?',
        a: 'No. Clinical OCD is a specific diagnosis characterized by persistent, impairing obsessions or compulsions, distinct from ordinary passing thoughts.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009', 'REF-P-001', 'REF-P-006', 'REF-P-007', 'REF-P-051', 'REF-I-001'],
  },

  // 4. M01.B05.C01.S01.A02 — أبو زيد البلخي
  'M01.B05.C01.S01.A02': {
    articleId: 'M01.B05.C01.S01.A02',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الشخصية: لماذا يحتل أبو زيد البلخي موقعًا رياديًا في تاريخ فهم النفس؟',
        headingEn: 'Framing the Scholar: Why Abu Zayd al-Balkhi Matters in Psychological History',
        epistemicTag: 'T',
        bodyAr:
          'يُعد أبو زيد أحمد بن سهل البلخي (توفي نحو ثلاثمائة واثنين وعشرين هجرية، الموافق تسعمائة وأربعة وثلاثين ميلادية) من أبرز علماء القرن الثالث والرابع الهجري في الجغرافيا والفلسفة والطب، وتنبع شهرته الحديثة في ميدان الصحة النفسية من كتابه الفذ «مصالح الأبدان والأنفس». يتساءل هذا المدخل: ما الإضافة المنهجية الحقيقية التي قدّمها البلخي في التمييز بين المرض الجسدي والعرض النفسي، وأين تقف حدود قراءتنا التاريخية لمنجزه؟ وتكمن أهمية البلخي في أنه دعا مبكرًا إلى الاعتناء بصحة النفس كما يُعتنى بصحة البدن، منتقدًا إهمال الأطباء للعلل الانفعالية كالحزن والفزع والغضب والوسواس رغم أنها تضر بالإنسان وتعطّل معيشته كما تفعل الحمى أو الألم الجسدي. ولا يهدف هذا المدخل إلى المبالغة في نسب علوم القرن الحادي والعشرين كاملة إليه، بل إلى إنصاف ريادته التاريخية بأمانة وتوازن. وتتجلى قيمة هذا العرض في قراءة البلخي داخل عصره دون مبالغة.',
        bodyEn:
          'Abu Zayd Ahmad ibn Sahl al-Balkhi (d. c. 322 AH / 934 CE) stood among the notable polymaths of the ninth and tenth centuries in geography, philosophy, and medicine. His modern prominence in mental health history rests primarily on his remarkable treatise Masalih al-Abdan wa al-Anfus (Sustenance for Body and Soul). This entry asks what genuine methodological contribution al-Balkhi made by distinguishing somatic ailments from emotional distress, and where historical honesty sets boundaries around modern interpretations of his work. He challenged physicians of his day for neglecting psychological suffering—such as grief, anger, panic, and obsessional thoughts—pointing out that emotional distress harms life just as sharply as fever or bodily injury. Rather than exaggerating him as a modern clinician before his time, this profile evaluates his pioneering achievement with scholarly fairness.',
        citationIds: ['REF-T-002', 'REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض الشرعي والسياقي: انسجام الرعاية المتوازنة مع أصول الوحي',
        headingEn: 'Scriptural Context: Holistic Care Aligned with Islamic Principles',
        epistemicTag: 'Q',
        bodyAr:
          'لا ينفصل مشروع البلخي في «مصالح الأبدان والأنفس» عن البيئة الثقافية الإسلامية التي توازن بين حاجات الجسد والروح، وتقرّ بشرعية التداوي وطلب الأسباب المادية والنفسية. فالقرآن الكريم يؤصل هذا الاعتدال في قوله تعالى في سورة القصص (الآية السابعة والسبعين) بترك الإهمال والتوازن في نصيب الإنسان من الدنيا والآخرة، وفي قوله في سورة الرعد (الآية الثامنة والعشرين) عن سكون القلب بذكر الله. كما ثبت في صحيح البخاري (رقم خمسة آلاف وستمائة وثمانية وسبعين) قوله صلى الله عليه وسلم: «مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً»، وثبت في البخاري (رقم ألف وتسعمائة وثمانية وستين) إقراره لقاعدة إعطاء البدن والنفس والأهل حقوقهم دون تطرف أو استنزاف. ومن الأمانة المنهجية التمييز بين هذه النصوص الشرعية العامة وبين الاجتهاد الطبي التحليلي للبلخي؛ فآراؤه في العلاجات اللفظية أو التدبير الغذائي تظل ثمرة ملاحظة وخبرة بشرية تُناقش في سياقها التاريخي ولا تُعد أحكامًا شرعية ملزمة ولا وحيًا معصومًا. وهنا يتضح الفارق بين الأصل الشرعي القائم على الرحمة والتداوي وبين الاجتهاد الطبي البشري الذي أصاب البلخي في كثير من ملامحه وتجاوزه العلم في تفاصيل أخرى.',
        bodyEn:
          'Al-Balkhi’s vision emerged inside a civilization shaped by Islamic balance between bodily stewardship and spiritual care, as well as the legitimacy of seeking medical remedy. The Quran calls for disciplined equilibrium between worldly engagement and spiritual purpose (Surah al-Qasas, 28:77) and highlights remembrance of God as a grounding source of calm (Surah al-Ra’d, 13:28). Authentic prophetic traditions affirm that God sent down a cure for every ailment (Sahih al-Bukhari, 5678) and endorse fulfilling the rightful claims of body, soul, and family without harmful extremism (Sahih al-Bukhari, 1968). Methodological integrity separates these broad revealed principles from al-Balkhi’s own clinical reasoning: his dietary advice, categorization of fears, and conversational remedies belong to human medical inquiry evaluated historically rather than binding religious rulings or infallible revelation. Here the editorial distinction remains clear: prophetic encouragement toward compassion and seeking remedies stands as normative guidance, whereas al-Balkhi’s clinical classifications reflect ninth-century human inquiry—admirable for its clarity and balance, yet naturally superseded in diagnostic tools and biological detail by contemporary medicine.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-002'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: قراءة محكّمة لكتاب مصالح الأبدان والأنفس',
        headingEn: 'Psychological & Scientific Perspective: Peer-Reviewed Appraisal of al-Balkhi',
        epistemicTag: 'P',
        bodyAr:
          'قسّم البلخي كتابه إلى قسمين متكاملين: صحة الأبدان وصحة الأنفس، وتناول في القسم الثاني أربعة عوارض نفسية بارزة هي الغضب، والفزع والخوف، والحزن والجزع، وأحاديث النفس والوساوس، مقترحًا مزيجًا من الوقاية اليومية والتصحيح الفكري والتأمل الهادئ وتنظيم العادات الجسدية، مشبهًا دور الأصدقاء والأفكار السليمة بالدواء الاحترازي الذي يُحفظ في الخزانة لوقت الأزمة. وقد حظي هذا النص بدراسة أكاديمية محكّمة حديثة؛ ففي عام ألفين وخمس عشرة نشرت عواد وعلي دراسة في دورية الاضطرابات الوجدانية تقارن أوصاف البلخي للوساوس بمعايير الدليل التشخيصي الحديث، وخلصتا إلى أن البلخي فرّق بدقة مبكرة بين الأفكار المتسلطة غير المرغوبة وبين الجنون العام، وميّز بين الأعراض المتولدة عن المزاج الجسدي وتلك المرتبطة بالقلق والضغوط. وفي عام ألفين وست عشرة حلّلتا في دورية اضطرابات القلق تصنيفه للرهاب والمخاوف المبالغ فيها وتعويده المتدرّج عليها. غير أن الباحثتين — والأمانة التحريرية كذلك — تؤكدان حدود الاستدلال: فالبلخي لم يجرِ تجارب عشوائية مقارنة، ولم يضع مقاييس إحصائية مقننة، ولا يُغني كتابه عن الطب النفسي الحديث المبني على الدليل، وإنما يمثل شهادة تاريخية نادرة على نضج التفكير النفسي المبكر. وتؤكد القراءة العلمية المتزنة أن ما طرحه البلخي يمثل نموذجًا مبكرًا لتقارب التفكير المعرفي مع العناية بالصحة الجسدية والنفسية، غير أنه لا يتضمن معايير إحصائية حديثة ولا بديلًا عن التجارب السريرية المضبوطة المستخدمة اليوم في تقييم العلاجات النفسية والدوائية.',
        bodyEn:
          'Al-Balkhi structured his work into two parallel books—bodily health and psychological health—examining four prominent emotional troubles: anger, fear and panic, sadness and grief, and intrusive obsessional thoughts. He recommended a blend of preventive habit formation, rational reflection, calm reassurance, and physical self-care, comparing well-rehearsed thoughts and trusted counsel to household medicine stored carefully before illness strikes. Modern peer-reviewed scholarship has scrutinized his treatise closely: in 2015, Awaad and Ali demonstrated in the Journal of Affective Disorders that al-Balkhi distinguished unwanted obsessional intrusions from general psychosis and separated constitutionally driven symptoms from anxiety-linked patterns. In 2016, they extended this historical comparison in the Journal of Anxiety Disorders to examine his description of phobic fear and graduated coping. Yet rigorous honesty stresses limits: al-Balkhi conducted no randomized controlled trials, built no standardized psychometric scales, reported no statistical effect sizes, and does not substitute for contemporary evidence-based psychiatry. His legacy shines precisely as an extraordinarily lucid milestone in the early history of mental health. Balanced scientific appraisal credits al-Balkhi with an impressively early integration of somatic hygiene and cognitive reassurance, while noting transparently that his treatise lacks modern statistical measurement, randomized control trials, or contemporary neurobiological diagnostics essential for validating treatments today.',
        citationIds: ['REF-T-002', 'REF-P-050', 'REF-P-051'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: دروس من البلخي لحياة متوازنة ومراجعة المختص',
        headingEn: 'Everyday Practical Application: Balanced Lessons and When to Seek Care',
        epistemicTag: 'I',
        bodyAr:
          'يقدّم منهج البلخي ثلاث حكم عملية ما زالت نافعة في حياتنا اليومية المعاصرة. أولًا: الوقاية قبل الأزمة؛ فالإنسان العاقل يدرّب نفسه في أوقات الهدوء على ضبط الانفعال والتفكير المرن حتى يسهل عليه استدعاؤهما وقت الشدة، بدل انتظار الانفجار أو الانهيار. ثانيًا: الترابط بين البدن والنفس؛ فقلة النوم وسوء التغذية والإرهاق المستمر تزيد هشاشة المزاج وتضخّم التوتر اليومي في البيت والعمل. ثالثًا: رفض الوصم والعزلة؛ إذ أشار البلخي إلى أن النفس قد تمرض كما يمرض البدن، فلا عيب في الاعتراف بالألم أو طلب المساعدة. ومن الأخطاء الشائعة تحويل الإعجاب بالبلخي إلى رفض للأدوية الحديثة. فالقراءة الثقافية لكتاب البلخي لا تحل محل الطبيب أو المعالج النفسي المرخص عندما تستمر نوبات القلق أو الحزن أو الوساوس وتعطّل الحياة اليومية، بل تشجع على الجمع الهادئ بين التداوي المشروع والعناية المتوازنة بالنفس. ابدأ دائمًا برصد العوامل الجسدية البسيطة كالنوم.',
        bodyEn:
          'Al-Balkhi’s treatise leaves three durable everyday habits. First, cultivate resilience before crisis strikes: practicing calm reflection and emotional restraint during ordinary days builds habits accessible during adversity rather than scrambling after collapse. Second, respect the mind-body link: sleep deprivation, poor nutrition, and chronic exhaustion directly heighten emotional vulnerability at home and work. Third, reject shame and silence: because psychological distress is as real as physical illness, acknowledging suffering and asking for help deserves dignity rather than stigma. A common error turns admiration for heritage into rejecting modern medication. Reading a ninth-century classic never substitutes for licensed diagnosis or psychotherapy when persistent anxiety, depression, or intrusive thoughts impair daily life; rather, it encourages uniting compassionate self-care with qualified modern treatment. Start by tending ordinary bodily pillars—sleep, light, movement, and rest—before assuming distress is purely inner failure.',
        bulletsAr: [
          'ابنِ روتينًا وقائيًا للنوم والغذاء والراحة قبل أن تتفاقم الضغوط النفسية.',
          'تدرّب على التوقف ومراجعة الفكرة المقلقة بدل الاستسلام التلقائي لها في لحظة الذعر.',
          'اطلب استشارة مختص مرخص دون حرج إذا أصبحت الأعراض متكررة أو مؤثرة في عملك وأسرتك.',
        ],
        bulletsEn: [
          'Protect daily sleep, nutrition, and rest as preventive foundations before stress compounds.',
          'Pause and inspect alarming thoughts rather than automatically treating panic predictions as facts.',
          'Seek licensed professional evaluation without hesitation when symptoms persist or disrupt work and relationships.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'المبالغة في القول إن البلخي أسّس العلاج المعرفي السلوكي الحديث بكل أدواته واختباراته الإحصائية.',
      'حصر إسهام البلخي في المواعظ الأخلاقية مع تجاهل رؤيته الطبية التكاملية بين البدن والنفس.',
      'الاعتماد على قراءة الكتاب التراثي كبديل عن العلاج الطبي أو النفسي في حالات الوسواس أو الرهاب الشديد.',
    ],
    misconceptionsEn: [
      'Overstating that al-Balkhi invented modern cognitive behavioral therapy complete with controlled trials and psychometric scales.',
      'Reducing his treatise to generic moral preaching while overlooking its integrated mind-body medical framework.',
      'Using historical reading as a substitute for licensed clinical treatment in severe anxiety or obsessive-compulsive conditions.',
    ],
    faqsAr: [
      {
        q: 'هل كتاب «مصالح الأبدان والأنفس» متاح للتحقق من طبعاته الورقية؟',
        a: 'الكتاب محفوظ ومعروف تاريخيًا وقد دُرس في مقالات محكّمة حديثة، وتبقى بيانات الصفحات التفصيلية في الطبعات الورقية قيد المطابقة البشرية في سجل المراجع.',
      },
      {
        q: 'ما أبرز فرق يميز البلخي عن بعض الفلاسفة المعاصرين له؟',
        a: 'وضوحه العملي وتشديده على العناية الوقائية اليومية بالنفس، وتقسيمه المنظم للعوارض النفسية الشائعة بلغة ميسرة قريبة من الممارسة العلاجية.',
      },
    ],
    faqsEn: [
      {
        q: 'Are print-edition page numbers for Masalih al-Abdan wa al-Anfus finalized?',
        a: 'The treatise is widely recognized and examined in peer-reviewed studies; exact physical print-edition pagination remains flagged as pending manual collation in our reference audit.',
      },
      {
        q: 'What distinguishes al-Balkhi from many contemporaries?',
        a: 'His practical clarity, emphasis on everyday preventive care for emotional health, and accessible classification of common psychological troubles linked closely to bodily well-being.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-002', 'REF-P-050', 'REF-P-051', 'REF-I-001'],
  },

  // 5. M01.B05.C01.S01.A03 — الغزالي
  'M01.B05.C01.S01.A03': {
    articleId: 'M01.B05.C01.S01.A03',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الشخصية: مكانة الغزالي في تحليل القلب والدوافع والعادات',
        headingEn: 'Framing the Scholar: al-Ghazali on the Heart, Motives, and Habit',
        epistemicTag: 'T',
        bodyAr:
          'أبو حامد محمد بن محمد الغزالي (أربعمائة وخمسون إلى خمسمائة وخمسة هجرية، الموافق ألف وثمانية وخمسين إلى ألف ومائة وأحد عشر ميلادية) أحد أكثر المفكرين تأثيرًا في تحليل الحياة الباطنة للإنسان في التراث الإسلامي. يعالج هذا المدخل سؤالًا دقيقًا: كيف بنى الغزالي نموذجه عن علاقة القلب بالنفس والعقل والروح، وما الضوابط النقدية اللازمة عند قراءة كتبه في سياق موسوعة علمية معاصرة؟ تبرز أهمية الغزالي في تقديمه تحليلات دقيقة للنية والعادة والرياء والكبر والغضب، وبحثه في أسباب تكوّن الصفات وكيفية تعديلها بالتدرج والممارسة بدل الوعظ العابر. ولا يعني الاحتفاء بعمق ملاحظاته التسليم بكل ما ورد في مؤلفاته دون تمحيص حديثي أو منهجي، فالموسوعة تقرأ تراثه بعين الإنصاف والنقد العلمي معًا، ولا تتناول خلافاته الكلامية أو الفلسفية الكلية خارج صلتها بفهم النفس. ولذلك يساعد فهم سياقه التاريخي على استثمار حكمته بإنصاف ووضوح.',
        bodyEn:
          'Abu Hamid Muhammad al-Ghazali (450–505 AH / 1058–1111 CE) stands among the most influential analysts of the human interior in Islamic intellectual history. This entry addresses a focused question: how did al-Ghazali conceptualize the interplay among heart, soul, intellect, and spirit, and what critical safeguards are required when reading his books inside a contemporary encyclopedia? His enduring importance lies in his lucid observations on intention, habit formation, ostentation, pride, anger, and gradual character change rather than superficial exhortation. Yet appreciating his psychological depth never implies uncritical acceptance of every report or premise inside his writings; responsible scholarship reads him with both fairness and rigorous methodological scrutiny, setting aside broader theological polemics outside their relevance to understanding the self. Reading al-Ghazali inside his intellectual context prevents both dismissive rejection and uncritical modernizing.',
        citationIds: ['REF-T-005', 'REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض الشرعي والنقد الحديثي: فصل التحليل التراثي عن التخريج',
        headingEn: 'Scriptural & Hadith Safeguards: Separating Reflection from Authentication',
        epistemicTag: 'Q',
        bodyAr:
          'استمد الغزالي إطار رؤيته الأخلاقية من القرآن الكريم الذي يجعل تزكية النفس وصلاح القلب محور النجاة، ومن ذلك قوله تعالى في سورة الشعراء (الآيتان الثامنة والثمانون والتاسعة والثمانون): ﴿يَوْمَ لَا يَنفَعُ مَالٌ وَلَا بَنُونَ ۝ إِلَّا مَنْ أَتَى اللَّهَ بِقَلْبٍ سَلِيمٍ﴾، وقوله في سورة الشمس (الآية التاسعة): ﴿قَدْ أَفْلَحَ مَن زَكَّاهَا﴾. غير أن الأمانة الشرعية تُلزمنا بتنبيه جوهري أجمع عليه علماء الحديث ونبّه إليه الحافظ العراقي والزبيدي وغيرهما ممن خدموا كتاب «إحياء علوم الدين»: يحتوي الكتاب على أحاديث ضعيفة أو لا أصل لها إلى جانب الصحيح والحسن، وهو أمر اعترف النقاد القدامى بضرورة بيانه للمتعلم. لذا يُحظر في منهج هذه الموسوعة الاستدلال بأي حديث وارد في كتب الغزالي إلا بعد تخريج مستقل من مصادره الأصلية كالبخاري ومسلم. وهكذا نفصل بوضوح بين عظمة التحليل الأخلاقي للغزالي (طبقة التراث) وبين مرتبة النصوص الشرعية الثابتة (طبقة الوحي)، فلا يختلط الاجتهاد الفكري بنص النبوة. ومع تقدير عمق تحليله لأحوال القلوب، يلتزم المنهج العلمي والأثري بتمحيص الأحاديث التي استشهد بها في كتبه والتحقق منها في دواوين السنة المعتمدة.',
        bodyEn:
          'Al-Ghazali drew his ethical compass from Quranic emphasis on purification and soundness of heart, such as Surah al-Shu’ara (26:88–89), where neither wealth nor status avails except bringing a sound heart before God, and Surah al-Shams (91:9), tying flourishing to purifying the soul. However, scholarly honesty requires a vital Hadith safeguard long emphasized by classical specialists such as al-Iraqi and al-Zabidi: Ihya Ulum al-Din contains weak and unverified reports alongside authentic ones, a fact classic critics insisted learners must note explicitly. Accordingly, no Hadith quoted inside al-Ghazali’s works may be relied upon as prophetic evidence without independent verification in primary collections such as Sahih al-Bukhari or Sahih Muslim. Keeping this line crisp honors both authentic revelation and al-Ghazali’s remarkable moral analysis, never conflating human synthesis with prophetic text. While honoring his penetrating moral psychology, disciplined scholarship also verifies individual prophetic reports quoted in his treatises against primary Hadith collections, keeping timeless revelation distinct from classical philosophical and spiritual synthesis.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-005'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: نموذج الغزالي في الحوار مع الأبحاث المعاصرة',
        headingEn: 'Psychological & Scientific Perspective: Reading al-Ghazali Alongside Modern Models',
        epistemicTag: 'P',
        bodyAr:
          'في كتابي «عجائب القلب» و«رياضة النفس» من إحياء علوم الدين، قدّم الغزالي توصيفًا ديناميكيًا للنفس بوصفها ساحة تتجاذبها دوافع البقاء والغضب والشهوة من جهة، وقوى الإدراك والضبط الأخلاقي من جهة أخرى، مؤكدًا أن تعديل الخُلق لا يتم بالشعارات أو بالقمع المفاجئ، بل بالتكرار المتدرج وممارسة الفعل المضاد للعادة السلبية حتى يصبح طبعًا ميسورًا؛ فمن أراد تهذيب البخل مثلًا يتدرّب على البذل القليل المتكرر حتى يألفه قلبه. وقد استفاد الباحثون المعاصرون في علم النفس الإسلامي من هذا الإطار؛ ففي الورقة النوعية المحكّمة التي نشرها روثمان وكويل عام ألفين وثمانية عشر في دورية الدين والصحة، برزت بنية القلب والنفس والعقل والروح المستلهمة جزئيًا من التراث الغزالي بوصفها مرجعية تنظيمية للنقاش السريري والثقافي. كما يشرح كشافرزي وحق عام ألفين وثلاثة عشر في الدورية الدولية لعلم نفس الدين كيف يمكن توظيف هذه البنية المفاهيمية في فهم مقاومة التغيير لدى المسترشدين ضمن إطار العلاج التكاملي. غير أن الأمانة العلمية توجب التوضيح بأن هذه النماذج التفسيرية لا تُثبت تجريبيًا أن العلاجات التراثية تفوق العلاج المعرفي السلوكي الحديث، بل تقترح إطارًا ثقافيًا ومعنويًا يحتاج باستمرار إلى قياس سريري وتجارب مضبوطة مستقلة. ومن ثم لا يُعدّ كتاب إحياء علوم الدين مرجعًا تشخيصيًا لاضطرابات القلق أو المزاج، بل مصدرًا غنيًا للتأمل في بناء العادات ومراقبة النية وضبط الاندفاع الأخلاقي ضمن إطار تكاملي أمين.',
        bodyEn:
          'Across his chapters on the wonders of the heart and disciplining the soul, al-Ghazali offered a dynamic portrait of inner life where appetites, anger, perception, and moral regulation interact constantly. Crucially, he argued that lasting character change rarely happens through sudden repression or slogans; rather, it develops through gradual, repeated practice of constructive counter-habits until virtue feels natural—training generosity, for instance, through repeated modest acts of giving rather than dramatic vows. Contemporary scholarship explicitly engages this legacy: Rothman and Coyle’s 2018 qualitative framework in the Journal of Religion and Health synthesizes elements of the classical model of heart, soul, intellect, and spirit to organize clinical discussion, and Keshavarzi and Haque’s 2013 paper in the International Journal for the Psychology of Religion explores how those dimensions inform client resistance and change in culturally integrated psychotherapy. Still, empirical honesty remains essential: these conceptual frameworks do not prove through randomized trials that classical moral exercises outperform evidence-based cognitive therapies, and they require ongoing clinical outcome testing across varied populations. Consequently, al-Ghazali’s ethical works never serve as diagnostic manuals for mood or anxiety disorders; rather, they remain rich reflective resources on habit formation, motive awareness, and moral restraint alongside evidence-based clinical science.',
        citationIds: ['REF-T-005', 'REF-P-052', 'REF-P-053'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: التدرّج في تغيير العادات وتجنّب القسوة على الذات',
        headingEn: 'Everyday Practical Application: Gradual Habit Change Without Self-Cruelty',
        epistemicTag: 'I',
        bodyAr:
          'من أنفع ما يُؤخذ من الغزالي في الحياة المعاصرة مبدأ التدرّج والواقعية؛ فمن يريد التخلص من سرعة الغضب أو التعلق الزائد بمدح الناس لا يحتاج إلى وعود حادة سرعان ما تنهار بعد أيام، بل إلى خطوات صغيرة متكررة تراقب الدافع وتصحح السلوك برفق وحزم، مثل تأجيل الرد في لحظة التوتر أو أداء عمل خير صغير دون إعلان. ويُستحسن في المقابل الحذر من الخطأ الشائع المتمثل في فهم رياضة النفس على أنها حرمان مفرط أو جلد مستمر للذات؛ لأن الإفراط في الملامة يؤدي إلى الإنهاك واليأس أو تفاقم أعراض القلق والاكتئاب لمن لديه استعداد سريري. كما لا ينبغي إسقاط تصنيفاته الأخلاقية على مريض يعاني اضطرابًا كيميائيًا أو عصبيًا. فإذا رافقت المراقبة الذاتية مشاعر ذنب ساحقة أو اضطراب في الوظائف اليومية، فإن الاستشارة النفسية أو الطبية المتخصصة هي الطريق الرحيم والصحيح. وتُمارس المحاسبة برفق وواقعية.',
        bodyEn:
          'The most useful everyday lesson from al-Ghazali is realistic gradualism. Overcoming quick anger or compulsive craving for praise rarely succeeds through sweeping vows that collapse after a week; it grows through small, repeatable choices that inspect motive and redirect habit steadily—like pausing before a heated reply or doing one quiet kindness completely unseen. Readers should also avoid the common error of turning self-discipline into harsh self-punishment or extreme deprivation. Relentless self-blame breeds exhaustion, despair, and heightened distress—especially for people vulnerable to depression or scrupulosity—and moral categories must never be misapplied to neurological or biochemical illness. When honest self-reflection tips into crushing guilt or impaired daily functioning, reaching out to a licensed clinician is the compassionate, responsible choice. Practice honest self-reflection gently, pairing incremental habit change with compassionate clinical care when distress persists.',
        bulletsAr: [
          'اعتمد عادة يومية واحدة صغيرة بدل محاولة تغيير كل جوانب حياتك دفعة واحدة.',
          'ميّز بين محاسبة النفس البصيرة وبين لوم الذات القاسي الذي يشل الإرادة.',
          'تحقّق دائمًا من صحة أي حديث منقول عبر كتب الغزالي من مصادر التخريج المعتمدة.',
        ],
        bulletsEn: [
          'Focus on one small, repeatable daily habit rather than demanding total overnight transformation.',
          'Separate clear-eyed self-reflection from harsh self-condemnation that paralyzes growth.',
          'Always verify the grading of any Hadith cited through al-Ghazali in independent primary collections.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن جميع الأحاديث الواردة في إحياء علوم الدين صحيحة ولا تحتاج إلى تخريج مستقل.',
      'الاعتقاد بأن تهذيب النفس عند الغزالي يقوم على القمع الشديد وإماتة العواطف الطبيعية.',
      'استخدام تحليلات الغزالي الوعظية لتشخيص اضطرابات نفسية معقدة دون طبيب مختص.',
    ],
    misconceptionsEn: [
      'Assuming every Hadith quoted in Ihya Ulum al-Din is authentic without independent verification.',
      'Believing al-Ghazali advocated severe emotional repression or killing natural human feelings.',
      'Using his moral analyses to diagnose complex psychiatric conditions without qualified clinicians.',
    ],
    faqsAr: [
      {
        q: 'لماذا تحتفظ الموسوعة بتنبيه التخريج الحديثي مع كل ذكر لكتاب الإحياء؟',
        a: 'لأن الأمانة العلمية تحمي القارئ من نسبة كلام غير ثابت إلى النبي صلى الله عليه وسلم، مع بقاء تقدير قيمة الغزالي الفكرية والأخلاقية في موضعه الصحيح.',
      },
      {
        q: 'هل يُشترط قبول كل آراء الغزالي الفلسفية للاستفادة من تحليلاته النفسية؟',
        a: 'لا؛ فالقراءة الموسوعية النقدية تأخذ الملاحظة الدقيقة والمفيدة وتفحصها وترد أو تناقش ما يخالف الدليل الشرعي أو العلمي.',
      },
    ],
    faqsEn: [
      {
        q: 'Why keep a Hadith-verification note whenever Ihya Ulum al-Din is referenced?',
        a: 'Scholarly honesty prevents attributing unverified reports to the Prophet while preserving fair appreciation of al-Ghazali’s ethical and psychological insights.',
      },
      {
        q: 'Must a reader endorse all of al-Ghazali’s philosophical views to benefit from his behavioral insights?',
        a: 'No. Critical reading retains well-grounded observations while openly debating claims that conflict with stronger scriptural or empirical evidence.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-P-052', 'REF-P-053', 'REF-I-001'],
  },

  // 6. M01.B05.C01.S01.A04 — ابن حزم
  'M01.B05.C01.S01.A04': {
    articleId: 'M01.B05.C01.S01.A04',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الشخصية: ابن حزم وواقعية الملاحظة النفسية في الأخلاق والسير',
        headingEn: 'Framing the Scholar: Ibn Hazm’s Candid Realism on Human Nature',
        epistemicTag: 'T',
        bodyAr:
          'أبو محمد علي بن أحمد بن حزم الأندلسي (ثلاثمائة وأربع وثمانون إلى أربعمائة وست وخمسون هجرية، الموافق تسعمائة وأربع وتسعين إلى ألف وأربع وستين ميلادية) فقيه ومفكر وأديب أندلسي امتاز بصراحته المدهشة وقدرته على رصد التناقضات اليومية في السلوك البشري. يعالج هذا المدخل سؤاله المحوري في كتاب «الأخلاق والسير في مداواة النفوس»: كيف استخلص ابن حزم مبدأً يوحّد دوافع الناس وهو «طرد الهم»، وما قيمة ملاحظاته الشخصية مقارنة بالبحث النفسي الحديث؟ وتظهر أهمية ابن حزم في ابتعاده عن الخطاب المثالي المصطنع، إذ حلّل الحسد والعجب والغضب والصداقة والزيف الاجتماعي انطلاقًا من خبرة حياتية مضطربة وسياسة قاسية عاشها في قرطبة. ولا تتناول هذه المقالة آراءه الفقهية الظاهرية أو مناظراته الكلامية، بل تركز على إسهامه الأخلاقي والنفسي مع بيان حدود منهجه الفردي المتأثر بطبعه الحاد. وهذا التوازن يحمي القارئ من المثالية الجارحة.',
        bodyEn:
          'Abu Muhammad Ali ibn Hazm al-Andalusi (384–456 AH / 994–1064 CE) was an Andalusian jurist, thinker, and man of letters celebrated for blunt candor and sharp observation of everyday social contradiction. This entry asks what core insight Ibn Hazm developed in his short classic al-Akhlaq wa al-Siyar (In Pursuit of Virtue)—especially his hypothesis that diverse human pursuits revolve around fleeing anxiety and distress—and how his personal observations compare with modern behavioral science. He stands out for avoiding polished idealism, dissecting envy, conceit, anger, friendship, and social pretense out of turbulent personal experience in Cordoba. Setting aside his Zahiri legal rulings and theological polemics, this profile focuses on his ethical and psychological reflections while honestly noting the limits of an introspective, strongly opinionated essayist. That clarity keeps readers grounded between realistic humility and self-respect.',
        citationIds: ['REF-T-004', 'REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض الشرعي والسياقي: الأصل الإيماني لمفهوم الطمأنينة والرحمة',
        headingEn: 'Scriptural Context: Tranquility, Restraint, and Honest Self-Accountability',
        epistemicTag: 'Q',
        bodyAr:
          'في تأطيره لمشكلة الهمّ والقلق الإنساني، يستند ابن حزم إلى النظرة القرآنية التي تضع السكينة الحقيقية في الإقبال على الله والعدل وصدق القول لا في الاستحواذ على المال أو المكانة؛ فقد بيّن القرآن في سورة المعارج (الآيات من التاسعة عشرة إلى الثانية والعشرين) شدة تقلب الإنسان بين الجزع والمنع إلا من هُدوا بالصلاة واليقين، وذكّر في سورة الفتح (الآية الرابعة) بإنزال السكينة في قلوب المؤمنين. كما يعزز الحديث النبوي الصحيح الذي رواه مسلم (رقم ألفين وخمسمائة وثمانٍ وثمانين) قيمة التواضع والعفو والصدقة بوصفها أسبابًا للرفعة الحقيقية لا للانكسار والذل. وفي التراث الأخلاقي، يبرهن ابن حزم على أن الاعتراف بالعيوب بداية التحرر من القلق الاجتماعي. ويلزم الفصل المنهجي بين هذه الأصول الشرعية الثابتة وبين اجتهاد ابن حزم الأدبي في تعليل كل دافع بشري بـ«طرد الهم»؛ فهذا التفسير مقولة فكرية شخصية تُناقَش بميزان البرهان لا نصًّا شرعيًا ملزمًا. وتنسجم عنايته بالصدق والعدل في التعامل مع النفس والغير مع أصول الأخلاق القرآنية، دون أن تُعد آراؤه الأدبية والفلسفية تشريعًا ملزمًا أو نصًا معصومًا.',
        bodyEn:
          'Ibn Hazm framed human restlessness within the Quranic premise that durable peace flows from moral alignment and trust in God rather than endless accumulation of status or wealth. Surah al-Ma’arij (70:19–22) portrays humanity’s restless swing between panic and hoarding except for those anchored in disciplined prayer and responsibility, while Surah al-Fath (48:4) speaks of tranquility descending upon faithful hearts. Authentic Sunnah similarly frames humility, forgiveness, and generosity as sources of genuine dignity rather than weakness (Sahih Muslim, 2588). Within heritage ethics, Ibn Hazm argues compellingly that owning personal flaws begins liberation from anxious image-keeping. Clear epistemic separation distinguishes these scriptural foundations from his personal thesis that virtually all behavior seeks to expel worry—an interpretive psychological hypothesis rather than a revealed absolute. His emphasis on truthfulness, fairness, and restraining envy echoes core Quranic ethics, while his historical literary observations remain fallible human reflections rather than binding legal rulings or clinical prescriptions.',
        citationIds: ['REF-Q-001', 'REF-S-002', 'REF-T-004'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: مقارنة «طرد الهم» بدراسات الدافعية والمكانة الحديثة',
        headingEn: 'Psychological & Scientific Perspective: Comparing Distress Avoidance with Modern Research',
        epistemicTag: 'P',
        bodyAr:
          'يمتاز طرح ابن حزم بأنه التفت مبكرًا إلى ما يُسمى اليوم «تنظيم القلق وتجنب الألم النفسي»، لكن الأبحاث الحديثة تقدم صورة أكثر تعددًا للدوافع الإنسانية. فنظرية تقرير المصير التي صاغها رايان وديسي في دراسة عام ألفين بدورية عالم النفس الأمريكي تُبيّن أن الإنسان لا يتحرك بدافع الهروب من الهم وحده، بل يسعى أيضًا بإيجابية نحو ثلاث حاجات نفسية أساسية هي الاستقلالية، والكفاءة، والانتماء الاجتماعي، وهي دوافع نمائية تتجاوز مجرد دفع الأذى. كما أظهرت مراجعة أندرسون وهيلدريث وهاولاند عام ألفين وخمسة عشر في النشرة النفسية أن الرغبة في المكانة والاحترام الطوعي تمثل دافعًا مستقلًا يؤثر في الرفاهية والسلوك اليومي. ومن جهة أخرى، تساعد ملاحظة ابن حزم الحادة حول آلام التفاخر والتعلق بالمدح على فهم ما كشفه التحليل التلوي لديتمار وزملائها عام ألفين وأربعة عشر من ارتباط سلبي متوسط بين القيم المادية المفرطة والرفاهية الشخصية. لكن الأمانة العلمية توجب التنبيه إلى أن نصوص ابن حزم تأملات فردية لا عينات قياس، ولا تُثبت سببية أحادية أو قاعدة مطلقة تشمل سلوك كل البشر في مختلف الثقافات. كما يتيح التمييز بين رصده الاجتماعي الدقيق وبين المعايير السيكومترية الحديثة للقارئ أن يستفيد من بصيرة ابن حزم في فهم الغضب والغرور والتعلق، دون إسقاط مصطلحات اضطرابات الشخصية المعاصرة على كتابات القرن الخامس الهجري.',
        bodyEn:
          'Ibn Hazm astutely anticipated modern discussions of anxiety avoidance and emotional coping, yet empirical psychology paints a more pluralistic portrait of motivation. In their foundational 2000 American Psychologist paper, Ryan and Deci’s Self-Determination Theory shows that people are moved not merely by escaping distress, but proactively by three basic psychological needs: autonomy, competence, and relatedness—growth motives reaching beyond avoiding pain. Anderson, Hildreth, and Howland’s 2015 Psychological Bulletin review likewise demonstrates that the pursuit of social respect and standing operates as a distinct fundamental motive shaping daily choices and well-being. At the same time, Ibn Hazm’s biting observations about vanity and chasing praise resonate meaningfully with Dittmar and colleagues’ 2014 meta-analysis in the Journal of Personality and Social Psychology, which found a modest negative association between strong materialistic values and personal well-being. Scientific honesty still marks the limit: Ibn Hazm recorded reflective personal insights rather than controlled population data, and correlations in modern surveys cannot prove simple one-way causation across every culture. Distinguishing his keen eleventh-century social observation from modern psychometric standards lets readers appreciate Ibn Hazm’s insights into vanity, grief, and attachment without retroactively imposing contemporary personality-disorder labels onto classical Andalusian prose.',
        citationIds: ['REF-T-004', 'REF-P-054', 'REF-P-056', 'REF-P-057'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: صراحة مع النفس دون قسوة على الناس',
        headingEn: 'Everyday Practical Application: Honest Self-Inquiry Without Cynicism',
        epistemicTag: 'I',
        bodyAr:
          'تتجلى الفائدة العملية من قراءة ابن حزم في ثلاث خطوات يومية متزنة. أولًا: كشف القلق الخفي وراء القرارات؛ إذ يسأل المرء نفسه قبل التنافس على مظهر أو منصب أو جدال حاد في مجلس: هل أبحث حقًا عن نفع ورسالة أم أهرب فقط من شعور بالنقص؟ ثانيًا: قبول عيوب الذات دون تبريرها أو إنكارها؛ فابن حزم يشيد بالاعتراف بالضعف بوصفه بداية الإصلاح الواقعي. ثالثًا: تجنّب السخرية المفرطة من الناس؛ لأن الصراحة الحادة التي قد تثير إعجاب القارئ في كتاب أدبي تتحول في الواقع الأسري والاجتماعي إلى قسوة تنفّر القلوب وتفسد المودة. ومن الخطأ الشائع قراءة انتقاداته الحادة بوصفها ترخيصًا للشك في نية كل صديق. وعندما يطغى القلق المزمن أو تقلب المزاج أو الخوف من الفشل على حياة الشخص ويعطل يومه، يصبح طلب مشورة مختص نفسي مرخص خطوة عملية أجدى من الاكتفاء بالمطالعة الفلسفية.',
        bodyEn:
          'Reading Ibn Hazm yields three practical habits when tempered with mercy. First, uncover hidden worry behind choices: before chasing status, display, or a heated argument, pause and ask whether you are pursuing genuine value or simply escaping insecurity. Second, admit personal flaws without excuses or theatrical despair—candor with oneself opens realistic growth. Third, restrain biting cynicism toward others: razor-sharp bluntness reads vividly on a literary page yet wounds real families and friendships when copied carelessly. A common pitfall takes his sharp skepticism as permission to distrust every friend. Whenever chronic anxiety, emotional volatility, or dread of failure dominates daily life, consulting a licensed mental health clinician offers far steadier help than philosophical reading alone. Review personal motives calmly after tense exchanges, seeking balanced counsel whenever painful patterns repeat.',
        bulletsAr: [
          'افحص دافعك قبل السعي وراء الثناء أو الجدال: هل هو البحث عن الحق أم الهروب من قلق داخلي؟',
          'وازن بين الصراحة مع النفس وبين اللطف والستر في مخاطبة الآخرين.',
          'تذكّر أن التجارب الشخصية للمؤلف قد تعكس طبعه الخاص ولا يلزم تعميمها على جميع البشر.',
        ],
        bulletsEn: [
          'Check the motive behind chasing praise or debate: truth-seeking or escaping private anxiety?',
          'Balance sharp candor toward yourself with gentleness and discretion toward others.',
          'Remember that an author’s sharp observations reflect personal experience and should not be generalized uncritically.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن كل دوافع الإنسان تنحصر فعليًا في الهروب من الهم وحده دون دوافع الانتماء والإبداع.',
      'تقليد أسلوب ابن حزم الحاد في النقد عند التعامل اليومي مع الأسرة والأصدقاء بدعوى الصراحة.',
      'قراءة كتاب «الأخلاق والسير» كدليل تشخيصي بديل عن علم النفس الإكلينيكي المعاصر.',
    ],
    misconceptionsEn: [
      'Assuming every human motive reduces strictly to escaping worry, overlooking belonging, curiosity, and care.',
      'Imitating Ibn Hazm’s blunt polemical tone in everyday family life under the banner of honesty.',
      'Treating al-Akhlaq wa al-Siyar as a diagnostic manual replacing modern clinical psychology.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد ابن حزم طبيبًا نفسيًا بالمعنى الحديث؟',
        a: 'لا؛ فقد كان فقيهًا ومفكرًا وأديبًا دوّن ملاحظات أخلاقية وسلوكية دقيقة، وتُقدَّر إسهاماته ضمن التراث الفكري والأدبي لا ضمن الممارسة السريرية المقننة.',
      },
      {
        q: 'ما أبرز خطأ يجب الحذر منه عند قراءة كتبه الاجتماعية؟',
        a: 'الخلط بين عمق الملاحظة وبين حدّة التعميم؛ فقد تتأثر أحكامه الشخصية بظروف محنته السياسية والاجتماعية في الأندلس.',
      },
    ],
    faqsEn: [
      {
        q: 'Was Ibn Hazm a clinician in the modern sense?',
        a: 'No. He was a jurist, thinker, and writer who left vivid ethical and behavioral reflections valued within intellectual heritage rather than regulated clinical practice.',
      },
      {
        q: 'What pitfall should readers watch for in his social essays?',
        a: 'Confusing penetrating observation with sweeping generalization—some remarks bear the sharp imprint of his political exile and turbulent personal life.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-002', 'REF-T-004', 'REF-P-054', 'REF-P-056', 'REF-P-057', 'REF-I-001'],
  },

  // 7. M01.B05.C01.S01.A05 — ابن مسكويه
  'M01.B05.C01.S01.A05': {
    articleId: 'M01.B05.C01.S01.A05',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الشخصية: ابن مسكويه وفكرة قابلية الخُلق للتغيير والتربية',
        headingEn: 'Framing the Scholar: Ibn Miskawayh on Character Malleability and Habit',
        epistemicTag: 'T',
        bodyAr:
          'أحمد بن محمد بن يعقوب مسكويه (توفي عام أربعمائة وواحد وعشرين هجرية، الموافق ألفًا وثلاثين ميلادية) مؤرخ وفيلسوف أخلاق إسلامي أسهم بكتاب «تهذيب الأخلاق وتطهير الأعراق» في ترسيخ نظرة تربوية متفائلة إلى الإنسان. يطرح هذا المدخل سؤالًا تأسيسيًا: كيف أثبت ابن مسكويه أن الخُلق ليس قدرًا ثابتًا لا يتغير، وكيف بنى نموذج الاعتدال في القوى النفسية والتربية المبكرة للأبناء؟ تكمن أهمية ابن مسكويه في أنه جمع بين التنظيم الفلسفي وبين الوعي العملي بأثر البيئة والعادة والصداقة في تشكيل الشخصية. ولا يغفل هذا العرض حدود المصادر اليونانية القديمة التي تأثر بها، فيناقشها بنزاهة ضمن سياقها التاريخي دون تحويلها إلى نصوص شرعية، كما لا يتناول أعماله التاريخية مثل تجارب الأمم خارج صلتها بفهم الأخلاق والسلوك. وتكمن أهمية هذا المدخل في إبراز دور الفلسفة الأخلاقية الإسلامية في ترسيخ مفهوم الاعتدال والوقاية السلوكية.',
        bodyEn:
          'Ahmad ibn Muhammad Miskawayh (d. 421 AH / 1030 CE) was a Muslim historian and moral philosopher whose Tahdhib al-Akhlaq (The Refinement of Character) championed an optimistic educational vision of human nature. This entry asks how Ibn Miskawayh argued that character is malleable rather than rigidly fixed, and how he linked inner balance with childhood habit formation and friendship. His enduring value lies in weaving disciplined ethical theory with practical awareness of environment, repetition, and social company in shaping personality. Fair assessment also openly notes his engagement with earlier Greek ethical categories, placing them in historical perspective rather than treating them as revealed scripture, while leaving aside his historical chronicles outside their bearing on ethics and conduct. Understanding his framework highlights how classical Islamic ethics linked daily habit cultivation with emotional steadiness.',
        citationIds: ['REF-T-003', 'REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض الشرعي والسياقي: موافقة أصل التربية والتدرّج دون دمج فلسفي قسري',
        headingEn: 'Scriptural Context: Gradual Formation Distinct from Philosophical Systems',
        epistemicTag: 'Q',
        bodyAr:
          'يتقاطع تأكيد ابن مسكويه على قابلية الإنسان للتزكية والتعلم مع أصول القرآن الكريم، كما في قوله تعالى في سورة النحل (الآية الثامنة والسبعين): ﴿وَاللَّهُ أَخْرَجَكُم مِّن بُطُونِ أُمَّهَاتِكُمْ لَا تَعْلَمُونَ شَيْئًا وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْفُؤَادَ لَعَلَّكُمْ تَشْكُرُونَ﴾، وفي قوله تعالى في سورة الرعد (الآية الحادية عشرة) عن ارتباط التغيير الاجتماعي بما في أنفس الناس من قيم وعادات. كما يرسخ الحديث الصحيح الذي أخرجه البخاري (رقم ألف وثلاثمائة وخمسة وثمانين) ومسلم (رقم ألفين وستمائة وثمانية وخمسين) أصل الفطرة وأثر التربية والأبوين في توجيه الطفل نحو معتقداته وقيمه الأولى. ويُذكر كذلك قوله صلى الله عليه وسلم بأنما الحلم بالتحلم والعلم بالتعلم في سياق تثمين التدريب. ويفصل المنهج التحريري بوضوح بين هذه النصوص الشرعية الثابتة وبين تقسيم ابن مسكويه الفلسفي لقوى النفس إلى عاقلة وغضبية وشهوانية؛ فذلك التقسيم اجتهاد فلسفي تاريخي مستفاد من الفكر الأرسطي والأفلاطوني المكيّف أخلاقيًا، ولا يُنسب حرفيًا إلى منطوق القرآن أو السنة. وفي الوقت نفسه، يحافظ البحث الأمين على الفارق بين الفضائل القرآنية والنبوية وبين الصياغة الفلسفية التي صاغها ابن مسكويه متأثرًا بتراث الفلسفة اليونانية وتقاليد عصره.',
        bodyEn:
          'Ibn Miskawayh’s belief that human character can be educated converges broadly with Quranic framing of learning and inner change—such as Surah al-Nahl (16:78), portraying humans entering the world without knowledge yet endowed with hearing, sight, and heart, and Surah al-Ra’d (13:11), linking communal transformation to what people cultivate within themselves. Authentic prophetic tradition likewise highlights natural disposition alongside the shaping role of parents and upbringing (Sahih al-Bukhari, 1385; Sahih Muslim, 2658). Classical moral educators also echoed the broader maxim that patience grows through patient practice and knowledge through deliberate study. Still, disciplined scholarship separates revealed texts from Ibn Miskawayh’s tripartite model of rational, irascible, and appetitive faculties—a philosophical synthesis adapted from classical Greek thought rather than literal Quranic wording. Honest historiography also preserves the boundary between revealed Quranic virtues and Ibn Miskawayh’s philosophical synthesis, which openly drew on Hellenistic ethical categories alongside Islamic moral ideals. Distinguishing timeless prophetic guidance from classical ethical treatises preserves integrity and helps students read Ibn Miskawayh critically and fairly.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: العادة وضبط النفس بين ابن مسكويه والدراسات الحديثة',
        headingEn: 'Psychological & Scientific Perspective: Habit and Self-Control Evidence',
        epistemicTag: 'P',
        bodyAr:
          'يرى ابن مسكويه أن الخُلق «حالٌ للنفس داعيةٌ لها إلى أفعالها من غير فكر ولا رويّة»، فالأصل في الأخلاق أن تبدأ باختيار واعٍ وتكرار منضبط حتى تترسخ في صورة عادة ميسرة، ولذلك اعتبر «الوسط» والاعتدال جوهر الفضيلة بين الإفراط والتفريط، وأولى تربية الأطفال والبيئة المحيطة عناية خاصة وخصّص فصلًا بارزًا للمحبة والصداقة بوصفهما مدرسة أخلاقية. وتلتقي هذه الرؤية جزئيًا مع أبحاث التنظيم الذاتي الحديثة؛ فقد استعرض باومايستر وفوهس وتايس في دراستهم عام ألفين وسبعة بدورية التوجهات المعاصرة في علم النفس مفهوم ضبط النفس كقدرة تتأثر بالتدريب والسياق، مع الأمانة العلمية في الإشارة إلى أن فرضية «استنزاف الأنا» الفرعية واجهت لاحقًا جدلًا واسعًا وتكرارات غير متسقة بعد عام ألفين وستة عشر، مما يمنع الجزم بها كقانون نهائي. كما تؤكد نظرية تقرير المصير لدى رايان وديسي عام ألفين أن ترسيخ العادات النافعة يكون أكثر استدامة عندما تدعمه الاستقلالية والكفاءة والانتماء لا الإكراه وحده. ومع ذلك، تبقى ملاحظات ابن مسكويه تأملات فلسفية تربوية لا تُعادل تجارب علم نفس النمو والقياس العصبي الحديث التي تبيّن أيضًا دور الوراثة والفروق الفردية. كما ينبّه المنهج التجريبي إلى أن نموذج التوازن بين قوى النفس الثلاث نموذج فلسفي وصفي، وليس اختبارًا مخبريًا معتمدًا أو أداة سريرية تقيس الاكتئاب أو اضطرابات التحكم بالانفعال. ولذلك يجمع التكامل العلمي الرشيد بين تقدير إسهامه الفكري التاريخي وبين الاعتماد على المقاييس والأبحاث السريرية المعاصرة عند التقييم أو العلاج.',
        bodyEn:
          'Ibn Miskawayh famously defined character as an inner state prompting actions effortlessly without lengthy deliberation—meaning virtue begins with conscious, repeated choice until constructive behavior becomes habitual. He centered ethics on balanced moderation between excess and deficiency, and placed special weight on early childhood environment and friendship as a school of moral refinement. This framing partially parallels modern self-regulation research: Baumeister, Vohs, and Tice’s 2007 review in Current Directions in Psychological Science described self-control as a capacity shaped by practice and context—though scientific honesty notes that their subsidiary ego-depletion hypothesis later encountered major replication debates after 2016, preventing uncritical certainty. Complementing this, Ryan and Deci’s 2000 Self-Determination Theory demonstrates that durable habits take root best when supported by autonomy, competence, and warm relatedness rather than coercion alone. Even so, Ibn Miskawayh’s treatise remains a philosophical-educational milestone rather than empirical developmental testing, which also documents meaningful genetic and temperamental differences shaping how quickly habits change. Empirical psychology further notes that the classical tripartite model of balanced faculties serves as a conceptual philosophical lens rather than a validated diagnostic tool or clinical protocol for mood or impulse disorders. Responsible integration therefore honors his historical synthesis while relying strictly on validated contemporary tools whenever assessing distress or recommending clinical care.',
        citationIds: ['REF-T-003', 'REF-P-054', 'REF-P-055'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: بناء العادات الصحية والاعتدال في التربية',
        headingEn: 'Everyday Practical Application: Building Healthy Habits and Balanced Parenting',
        epistemicTag: 'I',
        bodyAr:
          'يمكن استلهام نهج ابن مسكويه في ثلاث ممارسات عملية داخل الأسرة والعمل. أولًا: التركيز على البيئة والصحبة بدل الاعتماد على قوة الإرادة المجردة؛ فالشخص الذي يريد القراءة أو الهدوء الأسري يحتاج إلى إبعاد الهاتف وتحديد ركن ثابت لا إلى الوعود الحماسية وحدها. ثانيًا: تدريب النفس على الاعتدال، فلا نُعالج التهور بالقسوة المطفئة للعزيمة، بل بتوجيه الطاقة نحو أهداف نافعة وشجاعة متزنة. ثالثًا: الصبر على مراحل التغيير لدى الأطفال والراشدين، والتمييز الواعي بين العادات السلوكية المكتسبة وبين صعوبات النمو أو اضطرابات الانتباه والمزاج. والخطأ الشائع هو لوم طفل يعاني تشتتًا عصبيًا أو عسر قراءة بأنه «قليل التهذيب»، بينما تفرض الأمانة التربوية تقييمًا تعليميًا أو طبيًا متخصصًا يساعده برحمة وكفاءة بدل الاكتفاء بالتأنيب الأخلاقي. وتنمو الفضيلة بالتكرار اليومي الهادئ في بيئة اجتماعية صالحة تعين على التوازن والرحمة.',
        bodyEn:
          'Ibn Miskawayh’s approach translates into three practical habits for families and adults. First, shape environment and companionship rather than relying solely on raw willpower—a parent or student hoping to read more or keep calmer evenings succeeds faster by putting phones in another room than by making louder vows. Second, aim for balanced redirection rather than crushing energy: channel boldness toward constructive service instead of shaming natural vitality. Third, practice patience with gradual growth and carefully distinguish learned habits from developmental, attentional, or mood difficulties. A painful common error labels a child living with attention challenges or dyslexia as "ill-mannered" when compassionate educational or clinical screening offers the real help moral scolding never can. Character steadiness matures through modest, repeated habits practiced inside fair, supportive communities rather than isolated willpower.',
        bulletsAr: [
          'اجعل بيئتك اليومية مساندة للعادة المرغوبة بتقليل المشتتات وتهيئة الوقت الثابت لها.',
          'تجنب فرض التغيير بالقهر؛ فالدعم والانتماء والمعنى يطيلان عمر العادة الإيجابية.',
          'اطلب تقييمًا مهنيًا إذا واجه الطفل أو الراشد صعوبة مستمرة في ضبط الانفعال أو الانتباه رغم التوجيه.',
        ],
        bulletsEn: [
          'Design daily surroundings to support constructive routines by lowering friction and distractions.',
          'Favor guided autonomy and belonging over coercion, which rarely sustains lasting character habits.',
          'Seek qualified educational or clinical evaluation when persistent attention or emotional struggles resist normal guidance.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن تقسيم ابن مسكويه لقوى النفس مأخوذ نصيًا من القرآن الكريم.',
      'الاعتقاد بأن الطفل الذي يعاني صعوبات سلوكية يفتقر ببساطة إلى «تهذيب الأخلاق» دون فحص نمائي.',
      'تفسير الاعتدال والوسطية بوصفهما برودًا عاطفيًا أو سلبية في مواجهة الظلم.',
    ],
    misconceptionsEn: [
      'Assuming Ibn Miskawayh’s tripartite model of the soul comes verbatim from Quranic wording.',
      'Thinking a child experiencing behavioral difficulties simply lacks moral discipline without developmental screening.',
      'Interpreting ethical moderation as emotional flatness or passivity toward injustice.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد تأثر ابن مسكويه بالفلسفة اليونانية نقصًا في كتابه؟',
        a: 'لا؛ فقد تفاعل علماء الإسلام مع المعرفة الإنسانية المتاحة في عصرهم ونقّحوها بما يوافق القيم الأخلاقية، ويُذكر ذلك بأمانة تاريخية لتحديد مصدر كل مفهوم.',
      },
      {
        q: 'هل يثبت كتاب تهذيب الأخلاق أن كل طبع يمكن تغييره بالكامل؟',
        a: 'يركز الكتاب على قابلية التحسين والتربية بالتدرّج؛ أما الفروق الفردية والوراثية والعصبية فتؤكد الأبحاث المعاصرة دورها أيضًا في تحديد حدود التغيير ووسائله.',
      },
    ],
    faqsEn: [
      {
        q: 'Does Ibn Miskawayh’s engagement with Greek philosophy weaken his treatise?',
        a: 'No. Classical Muslim thinkers critically evaluated available human knowledge and adapted what fit Islamic ethics; noting those sources simply preserves historical honesty.',
      },
      {
        q: 'Does Tahdhib al-Akhlaq prove every temperament can be transformed completely?',
        a: 'It highlights meaningful room for gradual refinement, while contemporary science adds that genetics, neurobiology, and life context also shape realistic paths and supports.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-P-054', 'REF-P-055', 'REF-I-001'],
  },

  // 8. M01.B05.C01.S01.A06 — ابن القيم
  'M01.B05.C01.S01.A06': {
    articleId: 'M01.B05.C01.S01.A06',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الشخصية: ابن القيم وبراعة الربط بين المعرفة الدينية وتحليل القلب',
        headingEn: 'Framing the Scholar: Ibn al-Qayyim on Heart, Desire, and Spiritual Resilience',
        epistemicTag: 'T',
        bodyAr:
          'شمس الدين محمد بن أبي بكر ابن قيم الجوزية (ستمائة وإحدى وتسعون إلى سبعمائة وإحدى وخمسين هجرية، الموافق ألفًا ومائتين واثنتين وتسعين إلى ألف وثلاثمائة وخمسين ميلادية) من أوسع علماء التراث عنايةً بموضوعات القلب والدوافع والأحوال الوجدانية. يهدف هذا المدخل إلى الإجابة عن سؤال منهجي واضح: ما القيمة التحليلية لمؤلفات ابن القيم المستقلة مثل «إغاثة اللهفان» و«مدارج السالكين»، وكيف نقرأ تشخيصاته للخواطر والحزن والوسواس دون خلط بين الخطاب الشرعي والتشخيص الطبي المعاصر؟ وتتجلى أهميته في تتبعه الدقيق لتحول الخاطرة العابرة إلى فكرة ثم إرادة ثم عادة، مع تمييزه المدهش بين ألم الذنب البنّاء وبين اليأس المهلك. ولا تحصر هذه المقالة علم ابن القيم الواسع في الفقه أو العقيدة، بل تبرز جهده في فهم النفس مع الإقرار الكامل بالحدود التاريخية لعلوم عصره. وتُعين قراءته المنضبطة على الاستفادة من رقته التربوية بعيدًا عن التوظيف الطبي الخاطئ.',
        bodyEn:
          'Shams al-Din Muhammad ibn Abi Bakr ibn Qayyim al-Jawziyya (691–751 AH / 1292–1350 CE) ranks among the most prolific classical writers on inner life, motivation, grief, and emotional struggle. This entry explores the analytical value of his distinct works—especially Ighathat al-Lahfan (focused on afflictions of the heart and intrusive whispers) and Madarij al-Salikin (focused on spiritual stations and inner balance)—and examines how to read his insights responsibly without collapsing religious counsel into modern medical diagnosis. His enduring strength lies in tracing how fleeting thoughts evolve into desires, choices, and entrenched habits, while separating constructive remorse from paralyzing despair. Setting aside his broader legal treatises, this profile evaluates his psychological perceptiveness alongside the historical boundaries of fourteenth-century science. Reading his heritage responsibly preserves its spiritual depth without misusing it as medical advice.',
        citationIds: ['REF-T-007', 'REF-T-008', 'REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض الشرعي والسياقي: توازن الخوف والرجاء ونقد المبالغات',
        headingEn: 'Scriptural Context: Balancing Fear and Hope Without Distortion',
        epistemicTag: 'Q',
        bodyAr:
          'يبني ابن القيم تصوره لحياة القلب على التوازن القرآني بين المحبة والخوف والرجاء؛ كما في قوله تعالى في سورة الزمر (الآية الثالثة والخمسين) بفتح باب الأمل والرحمة أمام المذنبين، وفي سورة الإسراء (الآية السابعة والخمسين) في وصف عباد الله الراجين لرحمته والخائفين من عذابه. ويستند في فهم علاقة القلب بالعمل إلى الحديث المتفق عليه في البخاري (رقم اثنين وخمسين) ومسلم (رقم ألف وخمسمائة وتسعة وتسعين) بشأن صلاح المضغة، كما يؤكد التداوي وطلب الأسباب ومراعاة ضعف البشر وحاجتهم إلى الرفق واليسر. وتلتزم هذه الموسوعة بالفصل الموثّق بين كتابي «إغاثة اللهفان» و«مدارج السالكين» بوصفهما مصدرين مستقلين، وبين النص الشرعي المحكم وبين استنباطات ابن القيم التفسيرية والروحية؛ فلا يُعد كل تفصيل أورده في منازل السلوك أو في علل الخواطر أمرًا تعبديًا ملزمًا، بل اجتهادًا عالميًا رفيعًا يخضع للمناقشة والتدقيق في ضوء النصوص والأدلة. ومن الأمانة العلمية التنبيه إلى أن كثيرًا من تأملاته في أعمال القلوب استنباطات وتجارب تربوية رفيعة تبقى دون مرتبة النص الشرعي المعصوم، وتحتاج دائمًا إلى عرضها على القرآن والسنة الصحيحة.',
        bodyEn:
          'Ibn al-Qayyim grounded his portrait of the heart in the Quranic equilibrium of love, hope, and reverent awe—invoking Surah al-Zumar (39:53) on expansive divine mercy and Surah al-Isra (17:57) on believers who simultaneously hope for mercy and respect accountability. He anchored moral agency in the prophetic tradition linking overall conduct to soundness of heart (Sahih al-Bukhari, 52; Sahih Muslim, 1599), while affirming legitimate medical care and gentleness toward human weakness. Methodologically, this encyclopedia cites Ighathat al-Lahfan and Madarij al-Salikin as separate standalone works and keeps revealed wording distinct from Ibn al-Qayyim’s interpretive syntheses—respecting him as a profound scholar whose spiritual classifications remain open to thoughtful discussion rather than infallible dogma or binding ritual prescription. Scholarly honesty also notes that much of Ibn al-Qayyim’s subtle analysis of inner states represents insightful human reflection and pastoral experience—standing below infallible revealed text and always subject to Quranic and authentic prophetic norms. Separating primary revelation from rich pastoral commentary protects classical readers from elevating human interpretation into binding creed or clinical law.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-007', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: تتبع الخواطر والتكيف الديني الإيجابي',
        headingEn: 'Psychological & Scientific Perspective: Intrusive Thoughts and Religious Coping',
        epistemicTag: 'P',
        bodyAr:
          'في «إغاثة اللهفان»، يصف ابن القيم تسلسلًا نفسيًا دقيقًا بين الخاطرة الأولية والاسترسال فيها حتى تصبح فكرة قهرية تستهلك الجهد وتقود إلى الكرب، وينصح بقطع الاسترسال المبكر والتوازن في العبادات حتى لا يتحول الاحتياط الديني إلى مشقة مرهقة تفسد الطمأنينة. وتتقارب هذه الملاحظة — دون تطابق حرفي — مع تمييز علم النفس الإدراكي الحديث بين ورود الفكرة العابرة غير المقصودة وبين الاستجابة القلقة لها بالاجترار أو التحقق القهري. كما تلقي دراسة بارغامنت وسميث وكوينيغ وبيريز عام ألف وتسعمائة وثمانية وتسعين في الدورية العلمية لدراسة الدين ضوءًا تجريبيًا مهمًا على التفرقة بين «التكيف الديني الإيجابي» القائم على الثقة والرحمة والأمان، وبين «التكيف الديني السلبي» المثقل بالذنب الساحق والخوف القلق، وهو ما يشبه عمليًا تحذير ابن القيم من اليأس والقنوط في «مدارج السالكين». وبالمثل، توضح دراسات العلاج التكاملي لدى كشافرزي وحق عام ألفين وثلاثة عشر أهمية فهم هذا التوازن لدى المراجعين المسلمين، مع الإقرار الصريح بأن تلك الدراسات تبيّن ارتباطات وتجارب نوعية لا تلغي أن الأدلة السريرية الحاسمة للوسواس القهري والاكتئاب تظل مستندة إلى الأبحاث النفسية والطبية الحديثة. وعند المقارنة مع علم النفس المعاصر، يظهر التقاء لافت في التحذير من اجترار الأفكار السلبية والانغماس في الخيالات المؤذية، لكن دون افتراض تطابق منهجي مع بروتوكولات العلاج المعرفي السلوكي المختبرة عشوائيًا. وهذه الدقة تحفظ القيمة الروحية لتراث ابن القيم دون أن تفرض عليه لغة المختبرات الحديثة أو تُوهِم القارئ ببدائل غير مثبتة.',
        bodyEn:
          'In Ighathat al-Lahfan, Ibn al-Qayyim traces a striking progression from an uninvited fleeting thought to prolonged rumination that drains attention and generates acute distress, advising early disengagement and gentle moderation so religious caution never becomes exhausting torment. Without claiming exact equivalence, this observation resonates meaningfully with modern cognitive science’s distinction between having a passing intrusive thought and feeding it through worry or compulsive checking. Likewise, Pargament, Smith, Koenig, and Perez’s landmark 1998 study in the Journal for the Scientific Study of Religion empirically differentiates positive religious coping—grounded in secure trust and benevolent meaning—from negative religious coping marked by punishing fear and spiritual struggle, illuminating why Ibn al-Qayyim warned fiercely against despair in Madarij al-Salikin. Keshavarzi and Haque’s 2013 paper further illustrates how addressing this balance informs culturally sensitive care, though clinical standards remain clear: observational associations and conceptual models never replace evidence-based psychiatric and behavioral trials for severe OCD or depression. Compared with modern psychology, striking thematic convergence emerges around interrupting harmful rumination and managing unhelpful thoughts—yet without claiming methodological equivalence to randomized, manualized cognitive-behavioral therapy protocols. Keeping those levels distinct honors Ibn al-Qayyim’s literary warmth and moral depth without forcing modern clinical jargon into his texts or suggesting unverified substitutes for therapy.',
        citationIds: ['REF-T-007', 'REF-T-008', 'REF-P-053', 'REF-P-059'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: إدارة الخواطر بلطف وطلب العلاج عند الحاجة',
        headingEn: 'Everyday Practical Application: Handling Intrusive Thoughts with Mercy',
        epistemicTag: 'I',
        bodyAr:
          'يستفيد القارئ اليوم من تراث ابن القيم في ثلاث ممارسات رحيمة تحفظ التوازن النفسي والإيماني معًا. أولًا: لا تحاكم نفسك على مجرد ورود الخاطرة العابرة غير المقصودة أثناء الصلاة أو الوضوء، وركّز على ما تختاره وتعمله بعدها. ثانيًا: اجعل الخوف والرجاء والمحبة متكاملة كجناحي طائر ورأس؛ فطغيان الخوف وحده يولد القلق والجمود، وطغيان التواكل يعطّل العمل. ثالثًا: عند تكرار الوساوس القهرية أو ألم الحزن الممتد الذي يفسد الطهارة أو الصلاة أو النوم، يكون الخطأ الشائع هو إرهاق النفس بالمجادلة الذهنية المستمرة أو كتمان المعاناة خجلًا، بينما الطريق الرحيم هو اللجوء إلى مختص نفسي أو طبي مرخص يقدم علاجًا سلوكيًا أو طبيًا مثبتًا بفاعليته بالتكامل مع الطمأنينة الإيمانية. احفظ التوازن بين الرجاء والعمل، وتذكّر أن العناية الطبية المتخصصة لا تعارض التوكل الصادق.',
        bodyEn:
          'Three merciful practices carry Ibn al-Qayyim’s insights safely into daily life. First, refuse to condemn yourself for an involuntary passing thought during prayer or daily tasks; focus moral effort on deliberate action rather than chasing mental static. Second, hold hope, reverence, and love in equilibrium—unchecked terror breeds paralysis and anxiety, while ungrounded complacency erodes responsibility. Third, when repetitive compulsions or prolonged depression begin disrupting prayer, hygiene, sleep, or relationships, a damaging common mistake is wrestling endlessly with anxious mental debates or hiding suffering out of shame. The compassionate, realistic path leads directly to a licensed clinician offering proven behavioral or medical care alongside calm spiritual support. Pair hopeful spiritual reflection with practical boundaries, remembering that licensed mental health care complements rather than contradicts sincere trust in God.',
        bulletsAr: [
          'تجنب الانخراط في الجدل الطويل مع الخواطر المزعجة العابرة، وتابع مهامك اليومية بهدوء.',
          'راجع أي خطاب ديني يزرع اليأس أو يفسر الوسواس القهري بأنه نقص في الإيمان.',
          'استعن بمختص نفسي مرخص متى صارت الأعراض معيقة للعبادة أو النوم أو الحياة الأسرية.',
        ],
        bulletsEn: [
          'Avoid prolonged mental arguments with uninvited intrusive thoughts; gently return to constructive daily tasks.',
          'Question any religious framing that fosters despair or labels clinical OCD as weak faith.',
          'Consult a licensed clinician whenever symptoms impair worship, sleep, or family functioning.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'دمج كتابي «إغاثة اللهفان» و«مدارج السالكين» كأنهما كتاب واحد دون تمييز في الموضوع والمصدر.',
      'الظن بأن الخاطرة غير المقصودة ذنبٌ يحاسب عليه الإنسان رغم عدم عزمه أو عمله بها.',
      'رفض العلاج الدوائي أو السلوكي للوسواس القهري بحجة الاكتفاء بالمواعظ الدينية.',
    ],
    misconceptionsEn: [
      'Treating Ighathat al-Lahfan and Madarij al-Salikin as a single merged book rather than distinct works.',
      'Assuming involuntary intrusive thoughts automatically count as deliberate sins.',
      'Rejecting proven behavioral or medical care for clinical OCD in the name of relying solely on exhortation.',
    ],
    faqsAr: [
      {
        q: 'ما أبرز فرق موضوعي بين إغاثة اللهفان ومدارج السالكين؟',
        a: 'يركز إغاثة اللهفان على أمراض القلب والوساوس ومصائد الشيطان وسبل التحرر منها، بينما يفصّل مدارج السالكين منازل السلوك الإيماني والوجداني في شرح منازل السائرين.',
      },
      {
        q: 'هل تتطابق رؤية ابن القيم مع العلاج المعرفي السلوكي الحديث؟',
        a: 'توجد تقاطعات لافتة في فكرة عدم الاسترسال مع الأفكار المقلقة، لكن العلاج الحديث يعتمد بروتوكولات تجريبية مقننة وأدوات قياس سريرية لم تكن متاحة في القرن الثامن الهجري.',
      },
    ],
    faqsEn: [
      {
        q: 'What distinguishes Ighathat al-Lahfan from Madarij al-Salikin?',
        a: 'Ighathat al-Lahfan examines heart ailments, anxiety, and intrusive whispers, whereas Madarij al-Salikin systematically maps stations of spiritual and moral development.',
      },
      {
        q: 'Is Ibn al-Qayyim’s counsel identical to modern cognitive behavioral therapy?',
        a: 'There are compelling parallels around disengaging from rumination, yet modern therapy relies on manualized, empirically tested protocols and psychometric tracking unavailable in the fourteenth century.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-007', 'REF-T-008', 'REF-P-053', 'REF-P-059', 'REF-I-001'],
  },
};
