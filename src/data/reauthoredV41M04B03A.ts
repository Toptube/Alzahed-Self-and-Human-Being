import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M04.B03 (Part A: A01–A05)
 * Adolescence & Youth — Psychological Transitions, Identity, Parents, Friendships, Affection.
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع الحفاظ على تاريخ البصمات السابقة وتحديث البنية العلمية والتوثيقية.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, preserving prior baseline history while upgrading scholarly depth and citation alignment.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M04_B03_A: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M04.B03.C01.S01.A01': {
    articleId: 'M04.B03.C01.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح طبيعة التحولات النفسية والوجدانية في المراهقة والشباب بعيدًا عن التهويل أو الاستخفاف.',
      importanceEn: 'Clarifies emotional and psychological shifts in adolescence and youth without panic or dismissal.',
      scopeAr: 'النضج العصبي والانفعالي، الحساسية الاجتماعية، الفهم التراثي والشرعي للمرحلة، وضوابط التمييز عن الاضطراب السريري.',
      scopeEn: 'Neuro-emotional maturation, social sensitivity, scriptural and classical framing, and boundaries with clinical disorders.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تأسيسي لكتاب المراهقة والشباب في المجلد الرابع.',
      sizeRationaleEn: 'Opening subtopic for Adolescence and Youth within Volume IV.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'developmental_landscape',
        headingAr: 'المراهقة بوصفها مرحلة انتقال متدرج لا أزمة حتمية',
        headingEn: 'Adolescence as Gradual Transition Rather Than Inevitable Crisis',
        epistemicTag: 'I',
        bodyAr:
          'يتعجل كثير من المربين إلى اختزال المراهقة في صورة نمطية واحدة تقوم على التمرد الدائم وتقلب المزاج غير المفهوم، غير أن الفهم العلمي الرصين يضعها في إطارها الطبيعي بوصفها جسرًا نمائيًا يتكامل فيه الجسد والعقل والوجدان بوتائر غير متساوية. فالنمو الجسدي والهرموني يسبق غالبًا اكتمال أنظمة الضبط التنفيذي والتنظيم الانفعالي، مما يفسر ارتفاع حدة الشعور، وسرعة التأثر بالنقد أو المديح، والتذبذب الظاهري بين الرغبة في الاستقلال والحاجة العميقة إلى الأمان والاحتواء. وهذا الفهم المتزن لا يبرر إهمال التوجيه أو التهاون مع الأخطاء السلوكية، لكنه يبدّل لغة الأسرة من المواجهة المتشنجة إلى القراءة الهادئة لطبيعة المرحلة واحتياجاتها الحقيقية، بحيث يُبنى الحوار على البصيرة والرحمة لا على الاتهام والهلع.',
        bodyEn:
          'Popular stereotypes often reduce adolescence to a single image of relentless rebellion and inexplicable mood swings. Careful developmental science reframes this period as a normal bridge in which physical, cognitive, and emotional systems mature along uneven timelines. Hormonal and bodily growth frequently accelerates ahead of executive control and emotion-regulation networks, helping explain heightened affective intensity, sharper sensitivity to praise or criticism, and shifting impulses between independence and reassurance. Viewing these shifts accurately never excuses neglect or unguided behavior; instead, it moves families away from reactive alarm toward calm interpretation and structured guidance. When adults recognize maturational asymmetry as part of human growth, they can respond with steady empathy and clear expectations rather than anger or panic.',
        citationIds: ['REF-I-001', 'REF-P-005'],
      },
      {
        key: 'quranic_sunnah_framing',
        headingAr: 'مكانة مرحلة القوة الفتية في المنظور القرآني والنبوي',
        headingEn: 'Strength and Formation in Quranic and Prophetic Perspectives',
        epistemicTag: 'Q',
        bodyAr:
          'يتعامل النص القرآني مع مرحلة الانتقال من الطفولة إلى الرشد بوصفها طورًا جوهريًا من أطوار البناء والكرامة الإنسانية، إذ يبيّن القرآن تدرّج الإنسان من ضعف الطفولة إلى قوة الشباب ثم شيخوخة الضعف، ويثني على نماذج الفتوة الواعية مثل فتية الكهف الذين جمعوا بين صفاء القصد والوعي العقلي وتحمل المسؤولية. كما تبرز السنة النبوية الصحيحة عناية خاصة ببناء الشاب والفتاة على القوة المعنوية والاتزان العملي، فتغرس في وعي الناشئ أن طاقته الانفعالية العالية ليست عيبًا يجب قمعه، بل أمانة وقوة قابلة للتوجيه نحو الخير والعمل النافع وبناء الذات. ويفصل التفسير التحريري المنضبط بين دلالة النص التربوية العامة وبين النتائج التجريبية الحديثة لوظائف الدماغ والسلوك، فلا يحمّل الآيات مصطلحات تشريحية معاصرة ولا ينزع عن المرحلة بعدها الأخلاقي والروحي.',
        bodyEn:
          'The Quran frames youth as a pivotal season of vitality, dignity, and moral awakening rather than a nuisance to be waited out. It traces human life from early vulnerability through the vigor of youth toward later maturity, honoring young figures who combined clarity of conviction with disciplined resolve. Authentic Prophetic guidance likewise addresses young people as capable stewards whose intense energy should be cultivated toward virtue, learning, and constructive service instead of crushed through harshness. Rigorous editorial framing keeps scriptural guidance clearly distinct from contemporary neuroscience: revealed texts articulate moral horizon, purpose, and responsibility, while empirical research maps biological and behavioral correlates without forcing modern technical terminology back into revelation.',
        citationIds: ['REF-Q-001', 'REF-E-002'],
      },
      {
        key: 'social_sensitivity_and_identity',
        headingAr: 'الحساسية الاجتماعية وصورة الذات لدى اليافعين',
        headingEn: 'Social Sensitivity and Emerging Self-Image',
        epistemicTag: 'P',
        bodyAr:
          'يشهد اليافعون توسعًا ملحوظًا في الوعي بكيفية نظر الآخرين إليهم، فتصبح نظرة الأقران وتعليقات الأسرة ونبرات المعلمين بالغة الأثر في تقدير الذات. ويسهم هذا الوعي المتصاعد في تنمية التعاطف والقدرة على قراءة الإشارات الاجتماعية، لكنه قد يتحول عند غياب المساندة الآمنة إلى خوف مفرط من الإحراج، أو مقارنة قاسية بالمحيطين، أو انسحاب صامت من المشاركة خوفًا من الخطأ. كما تتراكم في هذه المرحلة التغيرات المعرفية التي تمكّن الشاب من التفكير التجريدي ومساءلة القيم والمبادئ بصورة أعمق؛ ومن ثم فقد يظهر اعتراضه أحيانًا بمثابة اختبار عقلي لصحة الأفكار لا رفضًا شخصيًا لوالديه. وتكشف الأدبيات النفسية أن استقرار الروابط الدافئة ووضوح القواعد داخل المنزل يقيان اليافع من التطرف العاطفي ويدعمان بناء صورة ذات متماسكة ومرنة.',
        bodyEn:
          'Young people experience a pronounced expansion in awareness of how others perceive them. Remarks from peers, parents, and teachers carry amplified weight in shaping self-evaluation. This heightened social attunement nourishes empathy and perspective-taking, yet without a secure emotional base it can also tilt into fear of embarrassment, harsh upward comparisons, or quiet withdrawal to avoid making visible mistakes. At the same time, emerging abstract reasoning allows adolescents to interrogate values and rules more deeply than before; apparent pushback often signals cognitive testing of ideas rather than personal rejection of caregivers. Psychological literature indicates that warm, consistent relationships paired with clear household standards buffer against emotional volatility and support resilient self-understanding.',
        citationIds: ['REF-P-005', 'REF-P-016'],
      },
      {
        key: 'guidance_and_clinical_boundary',
        headingAr: 'التمييز بين التقلب النمائي الطبيعي والحاجة إلى تقييم متخصص',
        headingEn: 'Distinguishing Normal Shifts from Clinical Need',
        epistemicTag: 'P',
        bodyAr:
          'يحتاج الأهل والمربون إلى معيار واضح يفرق بين التذبذب العاطفي العابر الذي يرافق النمو الطبيعي وبين الأعراض المستمرة التي تستدعي تقييمًا نفسيًا أو طبيًا متخصصًا. فالمزاج المتغير الذي يرتبط بموقف محدد ويستجيب للاحتواء والحوار ويحافظ معه الشاب على دراسته ونومه وعلاقاته الأساسية يقع غالبًا ضمن النطاق النمائي المعتاد. أما الحزن العميق الممتد لأسابيع طويلة، أو الانقطاع الحاد عن الدراسة والأصدقاء، أو اضطرابات النوم والأكل الملحوظة، أو نوبات الهلع المتكررة، أو أي إشارات إلى إيذاء النفس واليأس الشديد، فلا يجوز اختزالها في عبارة مرحلة مؤقتة ستمر، ولا يُكتفى فيها بالوعظ الفردي؛ بل تتطلب استشارة طبيب أو اختصاصي صحة نفسية مرخّص بسرية ورحمة ووعي يحفظ كرامة اليافع.',
        bodyEn:
          'Caregivers and educators benefit from a clear threshold separating ordinary developmental fluctuations from sustained distress requiring specialist evaluation. Shifting moods tied to recognizable events that soften through supportive dialogue—while sleep, study, and core friendships remain broadly intact—usually reflect typical growth. By contrast, persistent sadness lasting weeks, abrupt withdrawal from school or companions, pronounced sleep or appetite disruption, recurring panic, or any hint of hopelessness or self-harm must never be waved away as a passing phase or handled solely through moral exhortation. Timely, confidential referral to a licensed physician or mental health clinician safeguards both health and dignity while honoring the seriousness of emerging distress.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'practical_family_posture',
        headingAr: 'أدب الاحتواء وتنظيم البيئة اليومية للمراهق',
        headingEn: 'Daily Habits of Calm Holding and Practical Structure',
        epistemicTag: 'I',
        bodyAr:
          'لا تتطلب مساعدة اليافع على عبور تقلباته النفسية خطابًا مثاليًا أو رقابة خانقة، بل ممارسات يومية ثابتة تبني الأمان الداخلي بهدوء. ويأتي في مقدمتها حفظ انتظام النوم والغذاء والنشاط البدني، إذ تضاعف الإرهاق المزمن والسهر الطويل حدة التوتر وسرعة الانفعال. يلي ذلك تخصيص أوقات غير مشحونة للاستماع دون مقاطعة أو محاكمة فورية، بحيث يطمئن المراهق إلى أن الاعتراف بالضعف أو الخطأ لن يقابَل بالفضيحة أو السخرية. كما تسهم إتاحة مساحات منضبطة لتحمل المسؤولية والمشاركة المجتمعية أو الرياضية أو التطوعية في تحويل الطاقة النفسية الزائدة إلى إحساس ناضج بالكفاءة والانتماء. وبذلك تتضافر السكينة الأسرية مع الفهم العلمي والتربية الروحية المتزنة لتأسيس انتقال صحي نحو الرشد.',
        bodyEn:
          'Helping an adolescent navigate emotional transitions rarely calls for dramatic speeches or intrusive policing; steady everyday habits build interior stability far more effectively. Protecting regular sleep, nourishment, and physical movement comes first, because chronic exhaustion magnifies irritability and stress reactivity. Equally essential are unhurried windows for listening without interruption or instant judgment, reassuring the youth that admitting confusion or failure will not draw ridicule. Offering calibrated responsibilities through athletics, service, or practical household roles channels surplus emotional energy into genuine competence and belonging. Together, calm family structure, accurate psychological insight, and balanced spiritual guidance anchor a healthy passage into adulthood.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-005', 'REF-Q-001', 'REF-E-002', 'REF-P-016', 'REF-P-001', 'REF-P-002'],
  },

  'M04.B03.C01.S01.A02': {
    articleId: 'M04.B03.C01.S01.A02',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم التوازن الصحي بين ترسّخ الهوية القيمية ونمو الاستقلال المسؤول في سن الشباب.',
      importanceEn: 'Maps the healthy balance between grounded value identity and responsible autonomy in youth.',
      scopeAr: 'تشكّل الهوية، نظرية تقرير المصير، التأصيل التراثي للانتماء والتميّز، الفروق عن العزلة أو التبعية.',
      scopeEn: 'Identity formation, self-determination theory, classical insights on character, and distinction from isolation or dependency.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل محوري ضمن نمو الشباب وتكوين الشخصية في المجلد الرابع.',
      sizeRationaleEn: 'Core developmental subtopic on identity and autonomy within Volume IV.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'concept_and_balance',
        headingAr: 'معنى الهوية والاستقلال المتوازن في مطلع الرشد',
        headingEn: 'Defining Balanced Identity and Autonomy in Early Adulthood',
        epistemicTag: 'I',
        bodyAr:
          'تتشكل الهوية حين يبدأ الشاب في الإجابة المتدرجة عن أسئلة جوهرية تتصل بمن يكون، وما الذي يؤمن به، وأين يجد معناه ودوره بين الناس. غير أن هذا المسار يتعثر غالبًا أمام تصورين متطرفين: تصور يساوي الاستقلال بالقطيعة التامة مع الأسرة والثوابت القيمية بدعوى التحرر، وتصور مقابل يخشى أي مساحة للاختيار الشخصي فيستنسخ الشاب كصورة صامتة لا تملك رأيًا ولا مبادرة. والرشد المتزن يجمع بين جذور راسخة تعطي الانتماء والوضوح، وأجنحة عملية تمكّن الإنسان من الاختيار المسؤول والتعلم من الخطأ والتكيّف مع المستجدات دون فقدان بوصلته الداخلية.',
        bodyEn:
          'Identity takes shape as a young person gradually works through fundamental questions about selfhood, core convictions, and meaningful contribution within society. Two polarized distortions frequently derail this work: equating autonomy with severing family bonds and moral anchors under the banner of freedom, or treating personal choice as a threat and demanding passive imitation. Mature adulthood unites deep roots with capable wings—steady belonging and ethical clarity paired with the practical freedom to deliberate, choose responsibly, learn from missteps, and adapt to changing circumstances without losing one’s inner compass.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
      {
        key: 'self_determination_evidence',
        headingAr: 'دعم الاستقلالية والكفاءة والانتماء في البحث النفسي',
        headingEn: 'Autonomy, Competence, and Relatedness in Research',
        epistemicTag: 'P',
        bodyAr:
          'توضح نظرية تقرير المصير أن الدافعية الداخلية والصحة النفسية في الشباب تزدهران عند تلبية ثلاث حاجات إنسانية مترابطة: الشعور بالاستقلال الواعي في اتخاذ القرار، والإحساس بالكفاءة والقدرة على الإنجاز، والارتباط الدافئ بشبكة داعمة من الأسرة والأقران. ولا يعني الاستقلال هنا أن يُترك الشاب وحيدًا بلا توجيه أو حدود، بل يعني أن يفهم سبب القواعد، ويُشرك في مناقشة الخيارات المتاحة، ويُمنح مجالًا حقيقيًا للاختيار المتدرج مع تحمّل التبعات. كما تشير الدراسات الطولية لنمو الشخصية عبر مراحل العمر إلى أن السمات الأساسية كالاتزان والضمير الحي والمقبولية تظل قابلة للتنقيح والتطور بالتجربة الواعية والبيئة الداعمة، مما ينفي النظرة القدرية التي تحصر الشاب في قالب ثابت مبكر.',
        bodyEn:
          'Self-determination theory demonstrates that intrinsic motivation and psychological flourishing strengthen when three basic needs operate together: autonomous agency, felt competence, and warm relatedness. Autonomy does not imply abandoning youth to sink or swim without boundaries; it means explaining the reasons behind rules, inviting input on viable choices, and expanding decision authority proportionally as accountability grows. Longitudinal personality research further confirms that traits such as conscientiousness, agreeableness, and emotional steadiness continue maturing across young adulthood through purposeful experience and supportive environments, challenging fatalistic claims that youthful temperament is permanently locked in place.',
        citationIds: ['REF-P-054', 'REF-P-090'],
      },
      {
        key: 'heritage_character_insight',
        headingAr: 'بناء الشخصية المتوازنة في الموروث التربوي والفكري',
        headingEn: 'Balanced Character Formation in Classical Heritage',
        epistemicTag: 'T',
        bodyAr:
          'عنيت الكتابات التربوية الكلاسيكية بتمييز الإنسان ذي الهوية الواضحة من المقلّد التائه أو المتمرد الأعمى. فالنظر التراثي إلى التدرج في التعليم والعمل والصحبة يؤكد أن الشخصية القوية تتكوّن بالثبات على المبادئ الكلية مع مرونة الوسائل واستشارة أهل الخبرة. ويبرز مفهوم الأمانة والمسؤولية الفردية في الفكر الأخلاقي الإسلامي بوصفه الضامن الحقيقي لئلا يتحول الاستقلال إلى أنانية مفرطة؛ فكل مساحة حرية أوسع يكتسبها الشاب تقابلها مساحة أوسع من حفظ الحقوق والوفاء بالالتزامات وتقدير أثر القرارات في المحيطين. كما يقرأ التراث الفروق الفردية بين الطباع والميول بقدر من السعة، فلا يجبر كل شاب على مسار مهني أو اجتماعي واحد طالما بقي ضمن دائرة النفع والكرامة.',
        bodyEn:
          'Classical educational writings drew a careful line between principled selfhood, blind conformity, and aimless defiance. Traditional pedagogy emphasized gradual growth through learning, purposeful work, and wise companionship, holding that durable character pairs steadfast core principles with flexible methods and readiness to seek counsel. Within Islamic moral thought, personal accountability protects autonomy from degenerating into selfishness: wider freedom entails deeper fidelity to duties, rights, and the consequences borne by others. Heritage sources also honor individual differences in temperament and aptitude, refusing to force every young person into one narrow vocational or social mold as long as the path remains dignified and beneficial.',
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
      {
        key: 'digital_and_social_pressures',
        headingAr: 'تحديات تشكل الهوية أمام المقارنات الرقمية والضغوط الثقافية',
        headingEn: 'Navigating Digital Comparisons and Cultural Cross-Currents',
        epistemicTag: 'P',
        bodyAr:
          'يختبر شباب اليوم بناء هوياتهم في فضاء مزدحم بالصور المنتقاة والأدوار الاستهلاكية السريعة. فكثافة التعرض لنماذج نجاح مبالغ فيها على المنصات الرقمية تخلق مقارنة دائمة تغذي عدم الرضا وتدفع بعض اليافعين إلى تقمص شخصيات مستعارة للحصول على قبول سريع. كما يواجه الشباب في البيئات متعددة الثقافات توترًا حقيقيًا بين توقعات الأسرة التقليدية وضغط الأقران أو السوق المعاصرة. وتساعد البيئات التربوية الواعية الشاب على فحص هذه الرسائل بهدوء، والتمييز بين القيم الجوهرية الثابتة وبين الأعراف الشكلية القابلة للتفاوض والتطوير، مما يبني هوية أصيلة تصمد أمام التقلبات ولا تتكئ على الهشاشة أو الصدام.',
        bodyEn:
          'Contemporary youth form identity inside an environment saturated with curated imagery and rapid consumer signaling. Constant exposure to polished highlight reels intensifies social comparison, eroding contentment and tempting young people toward borrowed personas built for instant approval. Those living across overlapping cultural worlds also navigate real tension between traditional family expectations, peer norms, and globalized media. Thoughtful mentorship helps adolescents examine such messages calmly, separating enduring moral convictions from adaptable surface customs. That discernment fosters an authentic, durable identity able to withstand changing trends without sliding into either fragility or constant culture-war confrontation.',
        citationIds: ['REF-P-015', 'REF-P-017'],
      },
      {
        key: 'practical_scaffolding_autonomy',
        headingAr: 'الخطوات العملية لترسيخ الاستقلال المسؤول في الأسرة والتعليم',
        headingEn: 'Practical Scaffolding Toward Responsible Independence',
        epistemicTag: 'I',
        bodyAr:
          'ينمو الاستقلال الصحي بالتدريج المحسوب عبر مهام واضحة تبدأ بإدارة الوقت والمصروف الشخصي وتنظيم الأولويات الدراسية، وتمتد إلى استطلاع المسارات الجامعية والمهنية والتمرّن على اتخاذ قرارات يومية وتحمل نتائجها. وعندما يتعثر الشاب في اختيار غير موفق، تصبح الاستجابة التربوية الأنجح هي تحويل الخطأ إلى فرصة للتحليل والتعلم وإصلاح المسار بدل تأنيب الشخصية نفسها أو انتزاع حرية الاختيار مجددًا. وتبقى العلاقة الأسرية المتوازنة التي تجمع بين الثقة الهادئة والحضور الجاد عند الأزمات أقوى حاضنة لهوية راسخة تجعل الشاب قادرًا على المشاركة الإيجابية في مجتمعه بكرامة واتزان.',
        bodyEn:
          'Healthy autonomy grows through calibrated practice: managing personal time and small budgets, structuring study routines, exploring academic and vocational paths, and experiencing the natural outcomes of everyday choices. When a young person stumbles into an unwise decision, the most constructive adult response turns the episode into calm reflection and course correction rather than attacking character or abruptly revoking all agency. A steady family bond that conveys quiet trust while remaining reliably present in serious crises forms the strongest shelter for mature identity—preparing young adults to contribute to society with integrity, composure, and genuine dignity.',
        citationIds: ['REF-P-054', 'REF-I-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-016', 'REF-P-054', 'REF-P-090', 'REF-T-014', 'REF-P-015', 'REF-P-017'],
  },

  'M04.B03.C01.S01.A03': {
    articleId: 'M04.B03.C01.S01.A03',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يعالج التحول الضروري في علاقة الوالدين بالشاب من الإشراف المباشر إلى الشراكة الراشدة والاحترام المتبادل.',
      importanceEn: 'Addresses the vital shift in parent-youth relationships from direct oversight to respectful, guided partnership.',
      scopeAr: 'البر مع الكرامة، التنظيم الانفعالي والأساليب الوالدية الداعمة، حل سوء الفهم اليومي، وحدود الحماية عند الضرر.',
      scopeEn: 'Filial honor with dignity, autonomy-supportive parenting, repairing everyday friction, and safety boundaries against harm.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تطبيقي مركزي لحفظ تماسك الأسرة خلال المراهقة والشباب.',
      sizeRationaleEn: 'Central applied subtopic sustaining family cohesion during youth transitions.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'shifting_bond_nature',
        headingAr: 'إعادة صياغة العلاقة مع الوالدين في مرحلة النضج المتدرج',
        headingEn: 'Reshaping the Parent-Youth Bond Across Emerging Maturity',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب انتقال الابن أو الابنة إلى مرحلة الشباب تحديثًا واعيًا لطبيعة العلاقة الوالدية؛ فالأسلوب القائم على الأوامر القصيرة والمتابعة التفصيلية قد يلائم سنوات الطفولة المبكرة، لكنه يفقد فاعليته تدريجيًا مع اتساع الإدراك وتكوّن الشخصية المستقلة. ويقع الصراع الأسري كثيرًا لا بسبب ضعف المحبة بين الطرفين، بل لأن الوالدين يشعران بالخوف من فقدان الحماية والتأثير بينما يشعر الشاب بأن خصوصيته وقدرته على التفكير غير محترمتين. وحين يدرك الطرفان أن التغيير لا يمثل هدمًا للروابط بل ترقية لها إلى صداقة وقورة قائمة على الحوار والثقة المتبادلة، تخفّ حدة التوتر وتبقى المودة جسرًا ثابتًا.',
        bodyEn:
          'Moving into youth calls for an intentional update in how parents and adolescents relate. Direct commands and granular supervision fit early childhood well enough, yet grow strained as reasoning expands and independent agency matures. Recurring friction often stems less from missing love than from colliding fears: parents worry about losing protection and guidance, while young adults feel their growing judgment and privacy are dismissed. Once both sides see this evolution not as abandonment but as upgrading the bond toward dignified dialogue and mutual respect, defensive clashes soften and enduring affection remains intact.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
      {
        key: 'quran_sunnah_birr',
        headingAr: 'البر والإحسان وحفظ الكرامة الإنسانية للطرفين',
        headingEn: 'Filial Honor, Mercy, and Mutual Dignity in Revelation',
        epistemicTag: 'Q',
        bodyAr:
          'يرفع القرآن الكريم شأن الإحسان إلى الوالدين وخفض جناح الذل والرحمة لهما إلى مقام قريب من التوحيد، ويجعل التلطف في القول وحسن المصاحبة واجبًا أخلاقيًا ثابتًا حتى عند الاختلاف في الرأي أو القناعات، وذلك ضمن ميزان صريح يمنع الطاعة في الظلم أو المعصية. وفي المقابل ترسخ السنة النبوية الصحيحة واجب الوالدين في الرفق والعدل وحفظ كرامة الأبناء وتقدير مشاعرهم وعدم تحميلهم فوق طاقتهم. وبجمع النصين يتضح أن القيم الشرعية لا تصنع سلطة أبوية مطلقة تقوم على الإذلال أو الإكراه، كما لا تسوّغ للشاب الغلظة والقطيعة تحت شعار الاستقلال، بل تؤكد علاقة متبادلة قوامها الرحمة والحق والوقار.',
        bodyEn:
          'The Quran elevates kindness, humility, and gentle speech toward parents to a towering ethical duty, preserving courteous companionship even amid genuine disagreement—while explicitly refusing to authorize obedience in injustice or wrongdoing. Authentic Prophetic guidance balances this duty by calling parents to mercy, fairness, and respect for their children’s dignity and emotional limits. Taken together, revealed texts never endorse authoritarian control or humiliation in religion’s name, nor do they excuse harshness or estrangement from youth under the banner of independence. They cultivate a reciprocal moral bond grounded in compassion, truth, and dignified restraint.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'parenting_styles_research',
        headingAr: 'دور الأساليب الوالدية الداعمة في بناء التنظيم الذاتي',
        headingEn: 'Autonomy-Supportive Parenting and Self-Regulation',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر الأبحاث التربوية والنفسية أن الأسلوب الوالدي الذي يجمع بين الدفء العاطفي والوضوح المنظم ودعم الاستقلالية الواعية يحقق أعلى مستويات التنظيم الذاتي والكفاءة الدراسية والتوافق النفسي لدى الأبناء. ويتجلى هذا الأسلوب في الاستماع الحقيقي لمبررات الشاب قبل إصدار الحكم، وتوضيح الحكمة من الضوابط الأسرية، وإشراكه في وضع الحلول عند تعارض التوقعات. وعلى النقيض، يولّد التسلط الصارم المعتمد على التخويف واللوم المتكرر إما انصياعًا ظاهريًا هشًا يصحبه كتمان ومخادعة، أو تمردًا حادًا يضعف الأثر التربوي؛ كما يولّد التسيب الخالي من الحدود قلقًا وتشتتًا لغياب المرجعية الآمنة.',
        bodyEn:
          'Empirical research consistently links autonomy-supportive parenting—marked by emotional warmth, clear structure, and genuine respect for perspective—to stronger self-regulation, academic competence, and psychological adjustment. In daily life this means hearing a young person’s reasoning before judging, articulating the purpose behind family rules, and inviting collaborative problem-solving when expectations clash. Conversely, rigid control driven by fear and repeated blame typically breeds either fragile surface compliance shadowed by secrecy or fierce defiance that erodes guidance, whereas permissive absence of limits leaves youth anxious and adrift without a reliable frame of reference.',
        citationIds: ['REF-P-038', 'REF-P-016'],
      },
      {
        key: 'repair_and_difficult_boundaries',
        headingAr: 'إدارة سوء الفهم اليومي والتوازن عند وجود توتر ممتد',
        headingEn: 'Repairing Everyday Friction and Navigating Persistent Strain',
        epistemicTag: 'T',
        bodyAr:
          'لا تخلو أسرة سليمة من لحظات احتكاك أو اختلاف في الرأي حول الدراسة والصحبة والتوقيت والمال، بل تكمن علامة الصحة في سرعة الاعتراف بالخطأ والعودة إلى الحوار الهادئ بعد فتور الانفعال. وتؤكد الممارسات التربوية المتزنة أهمية فصل السلوك الخاطئ عن قيمة الإنسان نفسها، فلا يتحول خطأ عابر إلى وصمة دائمة تهدم الثقة. وفي الحالات الأشد تعقيدًا التي يتعرض فيها الشاب لإيذاء نفسي أو جسدي متكرر داخل البيت، يصبح من الضروري الأخذ بأسباب الحماية والأمان والاستعانة بمرشد أسري مؤهل أو مختص صحة نفسية، مع الحرص على أن لا يُستعمل خطاب البر لتبرير الصمت عن الظلم أو إلحاق الأذى بالذات.',
        bodyEn:
          'No healthy household avoids moments of friction over study habits, friendships, schedules, or finances. True resilience shows up in prompt acknowledgment of missteps and calm repair once tempers cool. Balanced educational wisdom stresses separating an unwanted action from a young person’s inherent worth so that a passing mistake never hardens into a permanent label that destroys trust. In more serious situations involving sustained verbal humiliation, coercion, or physical harm at home, seeking protection and qualified family or mental health support becomes essential; the virtue of filial honor must never be distorted into silence in the face of ongoing injustice or abuse.',
        citationIds: ['REF-T-014', 'REF-E-002'],
      },
      {
        key: 'sustaining_lifelong_respect',
        headingAr: 'بناء قنوات تواصل مستدامة تتجاوز خلافات المرحلة',
        headingEn: 'Sustaining Open Channels Beyond Transitional Disagreements',
        epistemicTag: 'I',
        bodyAr:
          'من أنجح الوسائل لصيانة العلاقة بين الوالدين والشاب الحفاظ على مساحات مشتركة هادئة لا تُستهلك في المحاسبة والأسئلة الروتينية، مثل مشاركة وجبة بلا شاشات أو نزهة قصيرة أو حوار حول اهتمامات الشاب الخاصة. ويستطيع الابن من جهته أن يعبر عن آرائه بلهجة رزينة تحفظ تقدير خبرة والديه وتفصل بين اختلاف الرؤية وسوء الأدب. ومع تكرار هذه الإشارات المتبادلة من الأمان والتقدير، تتجاوز الأسرة تعثرات المراهقة وتخرج إلى مرحلة رشد متماسكة يبقى فيها بيت الوالدين ملاذًا للطمأنينة والمشورة الرشيدة مدى الحياة.',
        bodyEn:
          'One reliable safeguard for lasting parent-youth harmony is protecting ordinary shared moments free from interrogation or lecturing—a screen-free meal, a short walk, or curious conversation about the young person’s actual interests. Youth, for their part, strengthen mutual trust by voicing disagreement in composed tones that respect parental care while keeping clarity about their own developing viewpoint. As steady signals of goodwill accumulate on both sides, families move beyond adolescent tension into durable adulthood where the parental home remains a refuge of warmth, counsel, and belonging for life.',
        citationIds: ['REF-I-001', 'REF-P-038'],
      },
    ],
    refIds: ['REF-I-001', 'REF-E-002', 'REF-Q-001', 'REF-S-001', 'REF-P-038', 'REF-P-016', 'REF-T-014'],
  },

  'M04.B03.C01.S01.A04': {
    articleId: 'M04.B03.C01.S01.A04',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح الدور النفسي والتربوي للصداقة في الشباب ومعايير الصحبة النافعة والحدود الصحية.',
      importanceEn: 'Explains the developmental and moral role of youth friendships alongside criteria for healthy boundaries.',
      scopeAr: 'الحاجة للانتماء، التراث الإسلامي في آداب الصحبة، الوقاية من العلاقات المستنزفة، وتنمية مهارات الإخلاص والحوار.',
      scopeEn: 'Need to belong, classical ethics of companionship, recognizing draining ties, and cultivating loyalty and honesty.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل اجتماعي وتربوي أساسي في كتاب المراهقة والشباب.',
      sizeRationaleEn: 'Foundational relational subtopic within Adolescence and Youth.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'belonging_and_youth_ties',
        headingAr: 'الحاجة الإنسانية إلى الانتماء ومكانة الصداقة في سن الشباب',
        headingEn: 'Human Need to Belong and the Role of Youth Friendship',
        epistemicTag: 'P',
        bodyAr:
          'تمثل الحاجة إلى الانتماء والتقدير المتبادل دافعًا نفسيًا أصيلًا يتكثف أثره خلال المراهقة والشباب، حيث يبدأ الفرد بتوسيع عالمه العاطفي والاجتماعي خارج نطاق الأسرة المباشر. وتؤكد المراجعات العلمية في علم النفس الاجتماعي أن الروابط المستقرة القائمة على الثقة والقبول والدعم العملي ترتبط ارتباطًا وثيقًا بالعافية النفسية وتخفيف التوتر وحماية الشاب من الشعور القاسي بالعزلة. فالصداقة المتزنة ليست مجرد تسلية لملء وقت الفراغ، بل مدرسة حقيقية يتمرن فيها الشاب على الإصغاء والتعاطف والاعتذار وحفظ الأسرار والتفاوض حول الاختلافات الشخصية.',
        bodyEn:
          'The human need to belong operates as a core psychological motive that intensifies sharply during adolescence and young adulthood as social worlds expand beyond the immediate household. Social psychological reviews show that steady, mutually supportive ties closely predict emotional well-being, buffered stress, and protection against painful isolation. Healthy friendship is therefore far more than casual pastime; it functions as an everyday workshop where young people rehearse attentive listening, empathy, sincere apology, confidentiality, and respectful negotiation across differing temperaments and expectations.',
        citationIds: ['REF-P-065', 'REF-P-016'],
      },
      {
        key: 'prophetic_and_classical_wisdom',
        headingAr: 'ميزان الصحبة الصالحة في السنة النبوية والتراث الأخلاقي',
        headingEn: 'Discernment in Companionship in Sunnah and Classical Ethics',
        epistemicTag: 'S',
        bodyAr:
          'تنبه السنة النبوية الصحيحة إلى قوة العدوى السلوكية والقيمية بين الأصدقاء في تشبيه جليس الخير بجليس المسك وجليس السوء بنافخ الكير، وفي التوجيه العملي إلى اختيار الصحبة بعين البصيرة لأن المرء يتأثر بدين خليله وأخلاقه وعاداته اليومية. وقد فصّل العلماء المسلمون كابن مسكويه وابن حزم آداب الصداقة الدقيقة فميّزوا بين مودة المصلحة العابرة وبين الأخوّة الثابتة المبنية على الصدق والإنصاف وتجنّب الاستعلاء والمراء العقيم. وتقدم هذه القراءة التراثية ميزانًا إيجابيًا لا يدعو الشاب إلى الانغلاق أو الارتياب بالناس، بل إلى الوعي في توزيع الثقة وبناء روابط ترفع مستوى الأخلاق والهمة وتصون الكرامة.',
        bodyEn:
          'Authentic Prophetic guidance illustrates the profound ethical pull of companionship through the famous image of the perfume seller and the bellows-blower, reminding listeners how habits and moral sensibilities spread between close friends. Classical Muslim ethicists such as Ibn Miskawayh and Ibn Hazm further distinguished fleeting convenience ties from durable friendship anchored in honesty, fairness, discretion, and freedom from petty rivalry. Read constructively, this heritage invites discernment rather than suspicion or social withdrawal: young people can stay warm and welcoming toward everyone while investing deepest trust in companions who strengthen integrity, purpose, and dignity.',
        citationIds: ['REF-S-001', 'REF-T-003', 'REF-T-004'],
      },
      {
        key: 'qualities_of_healthy_friendship',
        headingAr: 'سمات الصداقة الناضجة ومهارات صيانتها',
        headingEn: 'Hallmarks of Mature Friendship and Everyday Maintenance',
        epistemicTag: 'I',
        bodyAr:
          'تُعرَف الصداقة الصحية بعلامات واضحة تتكرر في المواقف العادية والصعبة على السواء، وأهمها الأمان النفسي الذي يسمح للشاب بأن يكون على طبيعته دون خوف من السخرية أو التشهير، والتكافؤ الذي يحول دون أن يتحول أحد الطرفين إلى تابع صامت دائمًا، والصدق الرحيم الذي ينصح دون تجريح ويدعم في أوقات التعثر دون استغلال. وتتطلب صيانة هذه العلاقة مهارات عملية ملموسة: كتوضيح الحدود حول الوقت والخصوصية، ومواجهة سوء الفهم مباشرة قبل أن تتراكم الضغائن، وتقبّل التغير الطبيعي الذي تفرضه انتقالات الدراسة والعمل دون اتهام الصديق بالتخلي لمجرد تغير الظروف.',
        bodyEn:
          'Healthy friendships display dependable signs in ordinary moments and setbacks alike: emotional safety that allows candor without ridicule or gossip, rough reciprocity that prevents one partner from becoming permanently subordinate, and compassionate honesty that offers counsel without humiliation. Sustaining these bonds depends on practical skills—stating clear boundaries around time and privacy, addressing misunderstandings early instead of nursing silent resentment, and allowing friendships to adapt gracefully as school, work, or family responsibilities shift without interpreting normal distance as betrayal.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'recognizing_harmful_ties',
        headingAr: 'علامات العلاقات المستنزفة ومتى ينبغي إعادة ضبط المسافة',
        headingEn: 'Recognizing Draining Dynamics and Resetting Boundaries',
        epistemicTag: 'P',
        bodyAr:
          'يتعثر كثير من الشباب في التمييز بين الصداقة المخلصة وبين التعلّق المرهق أو الرفقة التي تستهلك القيم والصحة النفسية. ومن أبرز المؤشرات التحذيرية: الإصرار المستمر على دفع الشاب إلى سلوكيات خطرة أو مخالفة لقناعاته مقابل قبوله في المجموعة، أو إفشاء الأسرار واستعمال العيوب الشخصية أداة للضغط والإضحاك، أو الابتزاز العاطفي الذي يشعر الفرد بالذنب لمجرد اعتذاره أو ممارسة حقوقه. وفي مثل هذه الحالات لا يُعد الحفاظ على العلاقة وفاءً، بل يكون وضع حدود صريحة أو تقليص الاحتكاك بلطف وثبات خطوة ضرورية لحماية الاتزان النفسي، مع إمكانية الاستعانة بمربٍّ موثوق عند صعوبة الفكاك أو وجود تنمر ومضايقات.',
        bodyEn:
          'Young people sometimes confuse loyal friendship with exhausting attachment or peer dynamics that quietly erode character and mental health. Warning signs include persistent pressure to violate personal convictions as the price of acceptance, betraying confidences or mocking vulnerabilities for laughs, and emotional guilt-tripping whenever someone says no or protects personal limits. In such dynamics, enduring mistreatment is not loyalty; setting firm boundaries or stepping back respectfully becomes a mature act of self-protection. When entanglement, bullying, or coercion makes disengagement difficult, consulting a trusted adult mentor or counselor helps restore safety.',
        citationIds: ['REF-P-065', 'REF-P-017'],
      },
      {
        key: 'digital_friendship_realism',
        headingAr: 'التوازن بين الصداقات الواقعية والتواصل الرقمي',
        headingEn: 'Balancing Real-World Companionship and Online Connection',
        epistemicTag: 'I',
        bodyAr:
          'أتاحت الشبكات الرقمية فرصًا واسعة للتواصل والحفاظ على الروابط عن بُعد، غير أن الاعتماد الكلي على المحادثات القصيرة والإعجابات السطحية قد يخلق وهم القرب مع بقاء الشعور العميق بالوحدة قائمًا. فالإنسان يحتاج إلى لقاءات وجهاً لوجه يقرأ فيها نبرة الصوت وتعبيرات الوجه ويختبر فيها الحضور الصادق في الأفراح والشدائد. ومن الحكمة التربوية مساعدة الشاب على بناء دائرة صغيرة صلبة من العلاقات الواقعية الدافئة، واستخدام الأدوات الرقمية بوصفها جسرًا مساندًا لا بديلًا هشًا عن الصداقة الحية القائمة على المعاشرة والتجربة المشتركة.',
        bodyEn:
          'Digital platforms widen connection across distance and help maintain ties during busy transitions, yet relying solely on brief messages and public reactions can create the illusion of closeness while deep loneliness persists. Human beings still thrive on face-to-face presence where tone, posture, and dependable help in real joys and hardships anchor trust. Guiding young people to cultivate a modest circle of grounded offline friendships—treating digital channels as supportive bridges rather than fragile substitutes—protects both social depth and everyday resilience.',
        citationIds: ['REF-I-001', 'REF-T-004'],
      },
    ],
    refIds: ['REF-P-065', 'REF-P-016', 'REF-S-001', 'REF-T-003', 'REF-T-004', 'REF-I-001', 'REF-P-017'],
  },

  'M04.B03.C01.S01.A05': {
    articleId: 'M04.B03.C01.S01.A05',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يتناول المشاعر العاطفية وميل القلوب في الشباب برفق وواقعية تجمع بين صيانة الكرامة والضبط الأخلاقي والتنظيم الانفعالي.',
      importanceEn: 'Addresses youthful affection and romantic feelings with calm realism, dignity, ethical clarity, and emotion regulation.',
      scopeAr: 'الفطرة العاطفية، التمييز بين الشعور والسلوك، تنظيم الانفعال، الوقاية من التعلق المضر والاستغلال، والتأصيل الأخلاقي والتربوي.',
      scopeEn: 'Natural affection, separating feeling from conduct, emotion regulation, preventing exploitative attachment, and ethical framing.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل حساس ومهم لتقويم الفهم الوجداني والأخلاقي للشباب.',
      sizeRationaleEn: 'Sensitive developmental subtopic grounding youthful emotional maturity.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'understanding_youth_affection',
        headingAr: 'الميل العاطفي بوصفه جزءًا طبيعيًا من الفطرة لا تهمة أخلاقية',
        headingEn: 'Affection as Natural Human Capacity Rather Than Moral Defect',
        epistemicTag: 'I',
        bodyAr:
          'يتزامن الانتقال إلى مرحلة الشباب مع يقظة وجدانية قوية تشتد فيها الحاجة إلى التقدير والميل إلى الآخر والبحث عن القبول والمودة. ومن الأخطاء التربوية الشائعة التعامل مع وجود هذه المشاعر ذاتها بوصفها عيبًا أو انحرافًا ينبغي إنكاره وقمعه بالتخويف؛ لأن المشاعر العفوية التي تخطر في القلب دون اختيار ليست هي محل اللوم الأخلاقي، وإنما يبدأ التكليف والمسؤولية عند كيفية إدارتها والسلوك الذي يبنيه الشاب استجابة لها. والفصل الهادئ بين طبيعة الشعور وبين ضوابط الفعل يفتح أمام الشاب باب الصراحة والوقار، فلا يضطر إلى الكتمان القلق أو الإحساس المزمن بالذنب الذي يعيق نضجه النفسي.',
        bodyEn:
          'Young adulthood arrives alongside a vivid emotional awakening marked by stronger longing for appreciation, tenderness, and reciprocal care. A common educational mistake treats the mere emergence of these feelings as shameful deviance to be crushed through fear. Spontaneous emotions that visit the heart uninvited are not where moral blame resides; ethical responsibility begins with how a young person interprets, regulates, and acts upon them. Drawing a calm line between inward feeling and outward conduct invites honesty and dignity, sparing youth from anxious secrecy or chronic shame that distorts healthy maturation.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'quran_and_classical_temperance',
        headingAr: 'التوجيه القرآني وموازين العفة والرحمة في التراث الأخلاقي',
        headingEn: 'Scriptural Framing of Chastity, Mercy, and Emotional Balance',
        epistemicTag: 'Q',
        bodyAr:
          'يؤسس القرآن الكريم للصلة العاطفية بين الرجل والمرأة ضمن إطار السكن والمودة والرحمة والكرامة المتبادلة، ويربط صيانة النفس بالعفة وحفظ الحدود لا بالاحتقار أو الكبت القاسي. كما يدرس التراث الأخلاقي الإسلامي، ومنه ملاحظات ابن حزم في طبيعة الألفة والميل القلبي، أثر التخيّل والإغراق العاطفي في إرباك القرار العقلي، ويدعو إلى توظيف العقل والحياء والرفقة الصالحة في ضبط مسار القلوب. ويكشف هذا التوازن عن رؤية راقية لا تنكر حرارة العاطفة الإنسانية ولا تتركها بلا ضوابط، بل تؤطرها في مسار يحمي كرامة الطرفين من الخذلان والأذى النفسي.',
        bodyEn:
          'The Quran situates romantic affection within an honorable covenant of tranquility, love, and mercy, pairing emotional dignity with modesty and clear boundaries rather than contempt or harsh repression. Classical moral writers—including Ibn Hazm in his observations on attachment and longing—carefully examined how unchecked daydreaming and emotional immersion cloud practical judgment, recommending reason, modesty, and grounded companionship to steady the heart. Together, these perspectives honor the warmth of human affection while channeling it toward paths that shield both individuals from exploitation, regret, and lasting heartache.',
        citationIds: ['REF-Q-001', 'REF-T-004'],
      },
      {
        key: 'emotion_regulation_and_attachment',
        headingAr: 'تنظيم الانفعالات وفهم أنماط التعلّق في المراحل المبكرة',
        headingEn: 'Emotion Regulation and Early Attachment Dynamics',
        epistemicTag: 'P',
        bodyAr:
          'تقدم أبحاث تنظيم الانفعال والتعلق أدوات علمية نافعة تساعد الشاب على فهم تقلبات قلبه دون استسلام أو إنكار. فمن الناحية النفسية قد يمتزج الإعجاب العابر في سن الشباب بحاجات أعمق غير مسددة كالحاجة إلى الأمان الأسري أو تعويض ضعف تقدير الذات أو الهروب من ضغوط الدراسة والوحدة. ويساعد وعي الفرد بهذه الدوافع على إعادة تقييم الموقف بهدوء قبل الاندفاع في وعود مبكرة أو علاقات غير متكافئة. كما تُبيّن استراتيجيات التنظيم الانفعالي أن تهدئة التعلق المفرط تتحقق بالتركيز على الأنشطة البناءة وتوسيع شبكة الدعم الصحي والقبول المتوازن للتجربة دون اجترار مؤلم أو عزلة.',
        bodyEn:
          'Research on emotion regulation and attachment equips young people to read their inner experience clearly instead of denying or surrendering to it. Psychologically, intense youthful infatuation frequently intertwines with unmet underlying needs—longing for family security, repair of fragile self-worth, or relief from academic stress and loneliness. Recognizing those deeper motives allows calmer reappraisal before rushing into premature promises or lopsided ties. Evidence-based regulation strategies show that softening overwhelming fixation relies on constructive daily engagement, broader healthy support networks, and balanced acceptance rather than painful rumination or rigid isolation.',
        citationIds: ['REF-P-083', 'REF-P-084'],
      },
      {
        key: 'dignity_and_exploitation_prevention',
        headingAr: 'حماية الكرامة ومنع الاستغلال العاطفي في الواقع والفضاء الرقمي',
        headingEn: 'Protecting Dignity and Preventing Emotional Exploitation',
        epistemicTag: 'P',
        bodyAr:
          'يمثّل الفضاء الرقمي بيئة خصبة للتعلّق السريع والمبالغة العاطفية التي تغيب عنها الرؤية الواقعية لطباع الإنسان ومسؤولياته الفعلية. كما قد يواجه بعض الشباب ضغوطًا تتخذ صورة الوعود الزائفة أو التهديد بنشر صور ومحادثات خاصة لإجبارهم على التنازل عن حدودهم وقيمهم. ومن الواجب التربوي توعية الشاب والفتاة بحقهما الصريح في الكرامة والأمان، وبأن المحبة الصادقة لا تطلب الإذلال ولا التخفي القهري ولا المساومة على السلامة النفسية. وعند حدوث أي ابتزاز أو استغلال، يكون اللجوء المبكر إلى أسرة داعمة أو جهة حماية موثوقة قرارًا شجاعًا يصون المستقبل والكرامة.',
        bodyEn:
          'Online communication accelerates intense attachment while hiding how a person actually behaves under everyday responsibility. Some youth also encounter coercive pressure—false promises, relentless urgency, or threats to expose private messages and images to force boundary violations. Responsible education affirms each young person’s unambiguous right to dignity and safety: genuine affection never demands humiliation, compulsive secrecy, or bargaining away well-being. Whenever manipulation, coercion, or digital blackmail arises, reaching out early to trustworthy family support or protective authorities is a courageous step that safeguards future health and honor.',
        citationIds: ['REF-P-016', 'REF-E-002'],
      },
      {
        key: 'healthy_preparation_and_horizon',
        headingAr: 'تهيئة الشاب لنضج عاطفي يمهّد لمسار مستقبلي مستقر',
        headingEn: 'Cultivating Emotional Readiness for Future Commitment',
        epistemicTag: 'I',
        bodyAr:
          'تتحول الطاقة العاطفية في مرحلة الشباب إلى قوة بناءة حين تُستثمر في تهذيب الطباع وتعلم التواصل المحترم وفهم معنى الالتزام والمسؤولية الواقعية. ويستطيع المربون فتح حوارات رزينة مع الشباب حول الفروق بين الانجذاب المؤقت وبين التوافق القيمي والسلوكي الذي تقوم عليه البيوت المستقرة، وحول أهمية الصبر في بناء الكفاءة المهنية والنفسية قبل اتخاذ القرارات المصيرية. وبذلك تتضافر الفطرة المصونة مع البصيرة العلمية والتربية الأخلاقية لصناعة جيل يحترم مشاعره ويضبط سلوكه ويخطو نحو الارتباط المستقبلي بثقة واتزان.',
        bodyEn:
          'Youthful emotional energy becomes deeply constructive when redirected toward refining character, practicing respectful speech, and grasping what real commitment entails. Mentors and parents can hold composed conversations contrasting fleeting chemistry with the shared values, steadiness, and mutual care that sustain enduring households, while highlighting patience as youth build vocational and emotional readiness for major life decisions. In this way, honored human nature, empirical insight, and ethical discipline unite to nurture young adults who respect their feelings, govern their actions, and approach future partnership with composure and clarity.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-E-001', 'REF-Q-001', 'REF-T-004', 'REF-P-083', 'REF-P-084', 'REF-P-016', 'REF-E-002'],
  },
};
