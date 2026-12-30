import { ArticleSectionBlock } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Scholarly Enrichment for M03.B02 (A01, A03–A09)
 * Pure prose bodyNoBullets, zero filler, zero duplication, full citation sync.
 */

export const REAUTHORED_V40_ENRICH_M03_B: Record<string, ArticleSectionBlock[]> = {
  'M03.B02.C01.S01.A01': [
    {
      key: 'everyday_examples_balanced_thinking',
      headingAr: 'تطبيق التفكير المتوازن في مواقف العمل والأسرة اليومية',
      headingEn: 'Balanced Thinking in Everyday Work and Family Decisions',
      epistemicTag: 'P',
      bodyAr:
        'تظهر قيمة التفكير المتوازن بوضوح حين يتعرض الإنسان لتأخير مهني أو ملاحظة نقدية حادة أو تراجع مادي عارض. فالعقل المنجرف إلى التشاؤم الكلي يقرأ الخسارة الواحدة بوصفها برهانًا نهائيًا على العجز، فيصاب بالشلل ويضيع فرص الاستدراك؛ بينما يقرأها التفاؤل السطحي المفرط بإنكار للواقع يحجب رؤية الثغرات ويمنع التصحيح. أما النظرة المتوازنة فتتسع للحقيقتين معًا: الإقرار الصادق بحجم الخطأ أو الخسارة وتكلفتها الحالية، وفي الوقت ذاته حصرها في نطاقها الواقعي واستثمار الموارد والخبرات الباقية لوضع خطة عمل هادئة.\n\nكما يفيد هذا الاتزان في حماية العلاقات الأسرية؛ إذ يحد من النقد المطلق الذي يحول تقصيرًا جزئيًا إلى حكم شامل على وفاء الشريك أو مستقبل الابن، ويبقي لغة البيت عادلة ورحيمة ومرتبطة بالوقائع القابلة للإصلاح لا بالمشاعر المتضخمة لحظة الغضب.',
      bodyEn:
        'Balanced thinking proves its practical worth during ordinary friction—a stalled project, sharp criticism, or temporary financial squeeze. Sweeping pessimism treats one setback as final proof of defeat, freezing corrective steps; naive hype denies real flaws and blocks repair. A steady mindset holds both truths simultaneously: naming real losses honestly while confining them to their true borders and using intact resources to plan the next practical move.\n\nThe same steadiness safeguards family ties. It curbs absolute verdicts turning one missed chore into an indictment of a spouse loyalty or a child future, keeping household speech grounded, fair, and focused on fixable realities rather than heated extremes.',
      citationIds: ['REF-P-003', 'REF-P-004'],
    },
    {
      key: 'discernment_between_hope_and_denial',
      headingAr: 'التفريق بين الأمل الواقعي وإنكار المخاطر الحقيقية',
      headingEn: 'Distinguishing Realistic Hope From Risk Denial',
      epistemicTag: 'I',
      bodyAr:
        'الأمل الواقعي لا يغمض عينيه عن الخطر ولا يبشر بنتائج مضمونة بغير سبب؛ بل يعترف بصعوبة الطريق ويحفظ رغم ذلك قابلية السعي والتكيف والتوكل. وبالمقابل يُعِدّ الإنكار الساذج صاحبه للصدمات المفاجئة حين يرفض الاستشارة أو الفحص الطبي أو مراجعة الميزانية بدعوى التفاؤل. ومن ثم تصبح الشجاعة الفكرية هي الجمع بين يقظة الحذر وأدب الرجاء، بحيث يدرس الإنسان الوقائع كما هي ويسير فيها بقلب مطمئن وأسباب محكمة.',
      bodyEn:
        'Realistic hope never shuts its eyes to warning signs or promises effortless outcomes; it faces hard facts squarely while keeping effort, adaptation, and trust alive. Denial, by contrast, leaves people blindsided by dodging medical checkups, honest budgets, or sober advice under the label of staying positive. True clarity joins prudent foresight with gracious hope.',
      citationIds: ['REF-I-001', 'REF-T-008'],
    },
  ],
  'M03.B02.C01.S01.A03': [
    {
      key: 'bias_in_digital_and_social_life',
      headingAr: 'تفاقم الانحيازات المعرفية في فضاء الأخبار والخوارزميات الرقمية',
      headingEn: 'How Digital Feeds Amplify Everyday Cognitive Biases',
      epistemicTag: 'P',
      bodyAr:
        'إذا كانت الاختصارات الذهنية قد صُممت أصلًا لتسريع الفهم في بيئات بسيطة، فإن المنصات الرقمية المعاصرة تضاعف أثرها بصورة غير مسبوقة؛ إذ تغذي الخوارزميات انحياز التأكيد عبر عرض محتوى يوافق قناعات المستخدم السابقة ويثير انفعالات الغضب أو الخوف، فيبدو الرأي المألوف وكأنه إجماع عالمي لا يقبل النقاش. كما يضخم انحياز التوافر رهبة القارئ من حوادث نادرة تتكرر مقاطعها على شاشته بينما يغفل عن المخاطر اليومية الأكبر والأهدأ.\n\nولهذا أصبحت مهارة التريث قبل التعميم أو التداول—وطرح أسئلة بسيطة مثل: ما المصدر الأصلي؟ وهل يصح العكس في حالات أخرى؟ وما الذي لا أعرفه بعد؟—ضرورة أخلاقية وعلمية تحمي الإنسان من الظلم الرقمي وسرعة الحكم على الناس والأحداث.',
      bodyEn:
        'Mental shortcuts evolved for quick navigation in simpler worlds, yet algorithmic feeds supercharge them dramatically. Recommendation loops supercharge confirmation bias by feeding users steady echoes of existing views steeped in outrage or fear, making familiar opinions feel like universal consensus. Availability bias meanwhile inflates dread of vivid rare incidents looping on screens while masking quieter, larger everyday risks.\n\nPause-and-verify habits therefore rank as civic ethics today: checking primary sources, asking what strong counter-evidence would look like, and admitting plainly what remains unknown guard judgment from hasty digital injustice.',
      citationIds: ['REF-P-006', 'REF-P-004'],
    },
    {
      key: 'institutional_debiasing',
      headingAr: 'أدوات عملية للحد من الانحياز داخل القرارات الأسرية والمهنية',
      headingEn: 'Practical Debiasing Habits for Homes and Teams',
      epistemicTag: 'I',
      bodyAr:
        'لا يكفي أن يعرف المرء أسماء الانحيازات كي ينجو منها؛ لأن العقل لا يرى تحيزاته الذاتية بسهولة كما يرى تحيزات غيره. ومن أنجع الحيل المؤسسية والفردية: كتابة معايير التقييم قبل سماع الآراء، وطلب صوت مخالف أمين يلعب دور المراجع الناقد، وتأخير القرار عند الغضب أو الاستثارة العاطفية، والرجوع إلى البيانات المتراكمة بدل الاعتماد على الانطباع الأول أو القصة العاطفية الأخيرة.',
      bodyEn:
        'Memorizing bias names rarely immunizes anyone solo because minds spot blind spots far more easily in neighbors than themselves. Reliable safeguards stay procedural: writing criteria before debate opens, inviting one candid dissenting check, cooling down before consequential calls, and weighing steady aggregate facts over a vivid recent anecdote.',
      citationIds: ['REF-I-001', 'REF-P-006'],
    },
  ],
  'M03.B02.C01.S01.A04': [
    {
      key: 'emotional_reasoning_and_relationships',
      headingAr: 'آثار الاستدلال العاطفي في الحياة الزوجية والعملية وكيفية ضبطه',
      headingEn: 'How Emotional Reasoning Strains Marriages and Work—and How to Steady It',
      epistemicTag: 'P',
      bodyAr:
        'يتجلى الاستدلال العاطفي بصورة خفية شديدة الأثر في تفاصيل اليوم: حين يشعر الموظف بالتوتر أمام رسالة قصيرة من مديره فيستنتج فورًا أنه على وشك الفصل، أو حين يشعر أحد الزوجين بثقل المساء بعد نهار منهك فيفسر صمت شريكه بوصفه كراهية أو خيانة، أو حين يتولد لدى الطالب شعور عابر بالخوف فيحكم بأنه لم يذاكر شيئًا. وفي كل هذه الحالات يتسلل الشعور الصادق في ذاته—كالتوتر أو التعب—ليسرق مقعد الدليل الموضوعي ويصدر حكمًا قاطعًا لا تسنده الوقائع.\n\nوتعتمد مهارة الفصل الواعي على ثلاث خطوات بسيطة قابلة للتكرار: الاعتراف بلطف بوجود الشعور دون إنكاره أو لومه، ثم صياغته بلغة تصفه لا بلغة الحقيقة المطلقة مثل أشعر بالخوف الآن لا الأمر كارثي حتمًا، وأخيرًا اختبار الفكرة بسؤال هادئ عن القرائن المؤيدة والمعارضة قبل إرسال رسالة أو اتخاذ قرار أو إطلاق عتاب جارح.',
      bodyEn:
        'Emotional reasoning quietly steers ordinary days: reading a terse boss email as impending dismissal, interpreting a tired spouse silence as lost affection, or treating exam jitters as proof one studied nothing. In each moment a genuine feeling hijacks the bench of evidence and delivers a sweeping factual verdict.\n\nBreaking that spell takes three repeatable habits: acknowledging the feeling warmly without shaming it, translating verdict language back into feeling language (I feel anxious right now rather than disaster is certain), and weighing actual pros and cons calmly before firing off an email, argument, or snap decision.',
      citationIds: ['REF-P-003', 'REF-P-004'],
    },
  ],
  'M03.B02.C01.S01.A05': [
    {
      key: 'overgeneralization_and_self_worth',
      headingAr: 'تحرير الصورة الذاتية والعلاقات من أحكام التعميم القاسية',
      headingEn: 'Freeing Self-Worth and Relationships From Sweeping Verdicts',
      epistemicTag: 'P',
      bodyAr:
        'يُضاعف التعميم الزائد وطأة الإخفاقات العابرة حين يمحو كل سجل الخير السابق بسبب موقف واحد: فأنت دائمًا لا تهتم، وأنا أبدًا لا أنجح، وكل الناس يخذلونني. ولا يقتصر ضرر هذه العبارات على إفساد المزاج، بل يبني داخل العقل عدسة انتقائية تبحث لاشعوريًا عن أدلة تؤيد الحكم القاسي وتتجاهل أي بادرة تحسن أو تعاون حقيقي. ومع الزمن يتسرب اليأس إلى الطرفين ويغلق باب المراجعة لأنه لا أمل في إصلاح صفة وُصمت بأنها دائمة ومطلقة.\n\nويبدأ التحرر العملي بتحويل الكلمات المطلقة مثل دائمًا وأبدًا والكل إلى وصف دقيق محدد بالزمان والمكان والفعل: في هذا الموقف المحدد تأخر الرد وتضايقت وأود أن نتفق على طريقة أوضح. ويكفل هذا الانضباط اللغوي عدلًا معرفيًا وأخلاقيًا يُبقي باب الأمل مفتوحًا ويزيد احتمالات الإصلاح المتبادل.',
      bodyEn:
        'Overgeneralization magnifies passing stumbles by erasing years of good intent with one slip: you never listen, I always fail, nobody can be trusted. Beyond darkening mood, sweeping language tunes attention selectively—spotting every minor slight confirming the harsh label while overlooking quiet kindness or steady improvement. Over time hopelessness sets in because fixing a supposedly permanent flaw feels pointless.\n\nPractical relief starts with trading absolute words—always, never, everyone—for grounded specifics of time, place, and action: on Tuesday I felt hurt when the call went missed, and I would love a clearer plan. Accurate speech protects cognitive fairness and keeps real repair alive.',
      citationIds: ['REF-P-003', 'REF-P-006'],
    },
  ],
  'M03.B02.C01.S01.A06': [
    {
      key: 'de_escalating_catastrophic_loops',
      headingAr: 'تفكيك سيناريوهات الكارثة وتحويل القلق المشتت إلى خطوات واقعية',
      headingEn: 'Dismantling Worst-Case Spirals Into Concrete Next Steps',
      epistemicTag: 'P',
      bodyAr:
        'يعيش العقل أثناء التضخيم الكارثي مفارقة لافتة: إذ يقضي ساعات مرهقة في محاكاة أسوأ نهاية ممكنة وكأنها واقعة بالفعل، فتستنزف طاقة الجسد دون أن تقدم حماية حقيقية. ولتفكيك هذه الحلقة يفيد اختبار السيناريوهات المتعددة بهدوء: ما أسوأ احتمال متوقع فعلًا؟ وما أفضل احتمال؟ وما الاحتمال الأوسط الأكثر واقعية استنادًا إلى تجارب الحياة المعتادة؟ وغالبًا ما يكشف هذا التمرين البسيط أن القلق استولى على الميكروفون وأن الاحتمال الواقعي يقع بعيدًا عن الكارثة المطلقة.\n\nكما يُنصح بسؤال ثانٍ بالغ النفع: لو افترضنا وقوع جزء من هذا الموقف المقلق، ما أول خطوة عملية أو مساندة متاحة أستطيع الاستعانة بها؟ فحين ينتقل الذهن من المشاهدة العاجزة لكابوس خيالي إلى تقدير واقعي ومقدور عملي محدود، ينخفض التوتر الفسيولوجي وتعود القدرة على القرار المتزن.',
      bodyEn:
        'Catastrophizing traps minds in an exhausting illusion: burning real hours and bodily stress rehearsing an extreme worst case as though already happening while building zero actual protection. Calmly mapping three outcomes—worst realistic case, best case, and most probable middle ground rooted in ordinary experience—quickly shrinks runaway fear back to proportion.\n\nA second grounding question helps equally: even if part of this worry unfolded, what first concrete step or trusted helper could I turn to? Shifting mental gears from paralyzed movie-watching into modest practical contingency planning quiets threat circuitry and restores calm agency.',
      citationIds: ['REF-P-003', 'REF-P-100', 'REF-P-005'],
    },
  ],
  'M03.B02.C01.S01.A07': [
    {
      key: 'curbing_mind_reading_in_daily_life',
      headingAr: 'تطبيق قاعدة الفحص الهادئ بدل قراءة النيات في العلاقات اليومية',
      headingEn: 'Replacing Mind-Reading With Calm Verification in Daily Life',
      epistemicTag: 'P',
      bodyAr:
        'يتكلف الإنسان خسائر عاطفية واجتماعية باهظة بسبب اعتقاد واهم بأنه يجيد قراءة ما في رؤوس الآخرين من نبرة عابرة أو تأخير رسالة أو تغير تعبير الوجه. ففي ضغوط العصر تتداخل مئات الأسباب غير الشخصية—الإرهاق الجسدي، أو مشكلة صحية قريبة، أو تشتت ذهني، أو نسيان بسيط—غير أن العقل القلق أو المجروح يختار عادةً أشد التفسيرات عداءً وشخصنة: إنه يتعمد تجاهلي أو يستخف بي.\n\nوتفتح قاعدة التفسيرات الثلاثة نافذة عدل ورحمة سريعة: قبل التصرف أو القطيعة، اكتب ثلاث فرضيات أخرى ممكنة ومحايدة تفسر المشهد نفسه، ثم اختر عند أهمية العلاقة سؤالًا لطيفًا غير اتهامي يتحقق من الحقيقة. ويوفر هذا التريث البسيط كثيرًا من الجراح المتوهمة ويقوي ثقافة إحسان الظن والأمان المتبادل.',
      bodyEn:
        'People absorb steep relational costs from the flattering illusion that they can accurately read hidden motives from a brief tone, late reply, or tired glance. Modern days brim with impersonal causes—fatigue, sick relatives, distraction, simple forgetfulness—yet worried minds default to personalizing silence as deliberate slight or disdain.\n\nPracticing the rule of three alternative neutral explanations—followed by one gentle, non-accusatory check-in when the tie matters—dissolves countless imagined wounds and anchors real mutual fairness.',
      citationIds: ['REF-P-003', 'REF-P-006', 'REF-T-004'],
    },
  ],
  'M03.B02.C01.S01.A08': [
    {
      key: 'decision_fatigue_and_regret_calibration',
      headingAr: 'التغلب على إرهاق القرارات وتفادي شلل البحث عن الكمال المطلق',
      headingEn: 'Handling Decision Fatigue and Letting Go of Perfect Certainty',
      epistemicTag: 'P',
      bodyAr:
        'تُبيّن أبحاث الذاكرة العاملة واتخاذ القرار أن جودة الاختيار تتراجع بصورة ملحوظة عند تكدس القرارات المتلاحقة في آخر اليوم أو عند الإصرار على ضمان نتيجة خالية من أي مخاطرة. فالعقل المنهك إما يتهرب بالمماطلة الطويلة وإما يقفز إلى أيسر خيار عابر لإغلاق الإزعاج. ولذلك يُنصح بتحديد القرارات المصيرية القليلة التي تستحق دراسة متأنية ومشورة أمينة في ساعات الصفاء الذهني، مع حسم الخيارات اليومية البسيطة بسرعة ورضا بالحد المعقول.\n\nكما يساعد التمييز بين جودة القرار وجودة النتيجة على تحرير النفس من جلد الذات المرهق: فالقرار الجيد يُحكم عليه بما كان متاحًا من علم وصدق ومشورة في وقته، لا بما تكشف لاحقًا من متغيرات غيبية لم يكن بوسع أحد الإحاطة بها.',
      bodyEn:
        'Working-memory and judgment research confirms that decision quality slips noticeably after long stretches of stacked choices or under perfectionist demand for zero risk. Weary minds either stall in endless procrastination or grab impulsive shortcuts just to silence discomfort. Reserving peak morning clarity and trusted counsel for genuinely pivotal decisions while settling small daily calls briskly preserves huge mental bandwidth.\n\nEqually freeing is separating process quality from hindsight luck: a sound decision is judged fairly by the honesty, evidence, and consultation available when chosen—never by unforeseeable turns revealed only afterward.',
      citationIds: ['REF-P-096', 'REF-P-004', 'REF-P-006'],
    },
  ],
  'M03.B02.C01.S01.A09': [
    {
      key: 'limits_of_restructuring_and_acceptance',
      headingAr: 'متى تنفع إعادة البناء المعرفي ومتى تتفوق مهارة القبول المتوازن؟',
      headingEn: 'When Cognitive Restructuring Helps—and When Acceptance Serves Better',
      epistemicTag: 'P',
      bodyAr:
        'رغم فاعلية إعادة البناء المعرفي في تفنيد الأفكار المشوهة غير الواقعية، يشير الباحثون المعاصرون إلى حدود مهمة لا بد من مراعاتها: فليست كل فكرة مؤلمة خطأً منطقيًا يحتاج دحضًا، إذ توجد آلام واقعية حقيقية كالمرض المزمن أو الفقد أو الظلم الفعلي. وفي هذه الحالات قد يبدو التفتيش القسري عن بديل إيجابي كأنه إنكار مؤذٍ للمعاناة، فتتفوق حينها مهارات القبول المتوازن والتعاطف مع الذات وحل المشكلات العملية وتأمين الدعم العاطفي.\n\nكما ينبغي الحذر من الوقوع في فخ التجادل اللانهائي مع الأفكار الوسواسية المقتحمة؛ فمع الوسواس القهري يزيد الجدل المنطقي حدة الدائرة، وتغدو المهارة الأنجح هي ملاحظة الفكرة كحدث ذهني عابر وعدم الانجرار إليها بالطمأنة أو الطقوس.',
      bodyEn:
        'While cognitive restructuring reliably corrects genuine thinking distortions, contemporary clinicians recognize clear boundaries: not every painful thought is a logical error awaiting debate. Real illness, bereavement, and injustice carry authentic grief where forcing positive rewrites feels hollow; there, balanced acceptance, self-compassion, practical problem-solving, and steady support shine brighter.\n\nLikewise, arguing endlessly with intrusive obsessive thoughts feeds the very loop causing distress; recognizing passing thoughts gently without chasing reassurance often restores peace far faster—especially alongside licensed clinical guidance when symptoms persist.',
      citationIds: ['REF-P-003', 'REF-P-001', 'REF-P-008'],
    },
  ],
};
