import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M04.B01 (Part B: A06–A09 + C02.S01.A01)
 * Lifespan Developmental Psychology — Young Adulthood through Older Adults.
 * NOTE: M04.B01.C01.S01.A07 (Adulthood) explicitly cites legacy REF-T-009 and REF-T-014
 * to bring global legacy uncited references from 2 down to 0.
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

export const REAUTHORED_V40_M04_B01_B: Record<string, FullArticleContent> = {
  'M04.B01.C01.S01.A06': {
    articleId: 'M04.B01.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يرسم ملامح مرحلة الشباب التي تجتمع فيها ذروة الطاقة مع القرارات التأسيسية للدراسة والعمل والزواج والهوية.',
      importanceEn: 'Charts young adulthood where peak vitality meets defining decisions in education, vocation, marriage, and values.',
      scopeAr: 'الانتقال للاستقلال، التمايز بين التدرج الواقعي وضغط الكمال، الشباب في التراث الإسلامي، النضج العصبي المتأخر، وبناء العلاقات المهنية والأسرية.',
      scopeEn: 'Transition to independence, realistic pacing versus perfectionism, youth in Islamic heritage, late prefrontal maturation, and relational foundations.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مرحلة كبرى متعددة الأبعاد النفسية والاقتصادية والاجتماعية والروحية.',
      sizeRationaleEn: 'Major stage combining psychological, vocational, relational, and spiritual milestones.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'young_adulthood_landscape',
        headingAr: 'الشباب بوصفه فصل القرارات التأسيسية وإعادة تشكيل الاستقلال',
        headingEn: 'Young Adulthood as the Season of Foundational Choices',
        epistemicTag: 'I',
        bodyAr:
          'تُعد مرحلة الشباب نقطة التحول الفاصلة التي ينتقل فيها الإنسان من مسارات محددة سلفًا داخل الأسرة والمدرسة إلى فضاء مفتوح يتطلب اختيارات شخصية في التخصص والمهنة والصحبة والاستقلال المالي وبناء الأسرة. ولا تمثل هذه المرحلة لحظة اكتمال فوري كما قد توحي بعض التوقعات الاجتماعية المتسرعة، بل هي طور استكشاف جاد وتجريب منضبط تتسع فيه الآفاق وتتشابك مع ضغوط المنافسة وعدم اليقين الاقتصادي. ومن ثم يحتاج الشاب إلى توازن دقيق بين الجرأة على المبادرة وبين الصبر على بناء الخبرة التراكمية دون أن يقيس قيمته بأسرع إنجاز يظهر على منصات العرض العام.',
        bodyEn:
          'Young adulthood marks the decisive turning point where predetermined family and school paths open onto personal choices in study, vocation, friendships, financial independence, and family life. Rather than representing instant mastery as impatient cultural scripts imply, these years form a serious season of exploration and disciplined testing amid real competition and economic uncertainty. Thriving here calls for balancing initiative with patient skill-building, refusing to measure human worth against the fastest curated milestone flashing across public feeds.',
        citationIds: ['REF-I-001', 'REF-P-090'],
      },
      {
        key: 'youth_in_islamic_vision',
        headingAr: 'مكانة الشباب ومسؤولية الوقت والقوة في الهداية الإسلامية',
        headingEn: 'Dignity of Youth and Stewardship of Time in Islamic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'يحظى الشباب في التصور الإسلامي بعناية خاصة لا بوصفه مرحلة لهو مباح ولا عبئًا ثقيلًا، بل لأنه موسم القوة الواعية والقدرة على المبادرة والإعمار. فقد نُبّه الإنسان في السنة النبوية إلى اغتنام شبابه قبل هرمه وفراغه قبل شغله، وإلى أنه سيُسأل عن عمره وشبابه فيما أبلاهما. ولا يرمي هذا التوجيه إلى بث الذعر من الخطأ أو تحميل الشباب همًّا يخنق حيويتهم، بل إلى إشعارهم بأن طاقاتهم وأوقاتهم أمانة نفيسة تُستثمر في العلم النافع، والعمل الصادق، وبناء العلاقات الطيبة، وحفظ العفة والكرامة، وخدمة الناس دون تكبر أو استخفاف.',
        bodyEn:
          'Islamic guidance places special trust in youth—neither excusing aimlessness nor crushing vitality under gloom, because these years unite strength, adaptability, and capacity for contribution. Prophetic reminders urge stewardship of youth before old age and free time before busyness, highlighting how energy and choices shape a meaningful legacy. Rather than inducing anxiety over every imperfection, this ethos treats youthful vigor as a precious trust invested in sound learning, honest work, healthy relationships, moral restraint, and generous service.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-008'],
      },
      {
        key: 'maturation_and_psychology',
        headingAr: 'اكتمال النضج التنفيذي واتجاه الشخصية نحو الاتزان والضمير العملي',
        headingEn: 'Executive Maturation and Longitudinal Personality Growth',
        epistemicTag: 'P',
        bodyAr:
          'تشير الدراسات الطولية الكبرى في علم نفس الشخصية إلى أن عقد العشرينيات يشهد واحدًا من أوسع التحولات إيجابية في السمات النفسية؛ إذ تبرز فيه زيادات منتظمة في الضمير العملي والالتزام والاستقرار الانفعالي مع تراجع نسبي في التسرع والحدة مع تراكم المسؤوليات الحقيقية. وفي التوقيت ذاته يكتمل تدريجيًا نضج الشبكات الجبهية الأمامية في الدماغ الداعمة للتخطيط الاستراتيجي، وتقدير العواقب طويلة الأمد، وضبط الانفعال تحت الضغط. ويعني ذلك أن التعثر المهني أو الدراسي في بداية الطريق لا يعكس عجزًا ثابتًا، بل قد يكون جزءًا طبيعيًا من عملية التموضع والتعلم وبناء المرونة.',
        bodyEn:
          'Large longitudinal analyses of personality reveal that the twenties host some of the most positive shifts in human traits across the lifespan, including steady gains in conscientiousness, reliability, and emotional stability as real-world roles deepen. Concurrently, prefrontal networks governing long-range planning, consequence evaluation, and composure under pressure approach fuller maturation. Early career detours or academic recalibrations therefore rarely signal permanent failure; more often they belong to genuine self-knowledge, adaptation, and durable resilience.',
        citationIds: ['REF-P-090', 'REF-P-005', 'REF-P-098'],
      },
      {
        key: 'relationships_and_pressure',
        headingAr: 'الصحبة والزواج والتوازن بين الطموح والعافية النفسية',
        headingEn: 'Friendship, Marriage Choices, and Protecting Wellbeing',
        epistemicTag: 'P',
        bodyAr:
          'تنطوي مرحلة الشباب على تحدٍ اجتماعي دقيق يتمثل في إعادة فرز العلاقات وبناء صحبة واعية تعين على النضج لا على الانجراف والاستنزاف. كما يشكّل اختيار شريك الحياة وبناء التوافق الأسري قرارًا محوريًا يتطلب وعيًا بالطباع والقيم والحدود ومهارات التواصل أكثر من الانسياق وراء المثاليات السينمائية أو الضغوط الأسرية المتسرعة. وفي موازاة ذلك تتزايد في هذه المرحلة احتمالات القلق المزمن وأعراض الاحتراق المبكر حين يتعرض الشاب لإيقاع عمل مرهق ومقارنات مستمرة. ومن ثم تمثل الرعاية الذاتية المنضبطة، والنوم المنتظم، والحفاظ على روابط واقعية صادقة، ركائز علمية لحماية الإنتاجية والسلامة الوجدانية معًا.',
        bodyEn:
          'Young adulthood entails thoughtful sorting of social ties, cultivating friendships that support growth rather than exhaustion or drift. Choosing a life partner likewise benefits far more from honest insight into temperament, values, communication habits, and boundaries than from cinematic fantasies or rushed social pressure. Simultaneously, relentless hustle culture and constant comparison heighten vulnerability to chronic anxiety and early burnout. Steady sleep, realistic pacing, meaningful offline bonds, and measured reflection safeguard both creative contribution and mental health.',
        citationIds: ['REF-P-097', 'REF-P-099', 'REF-P-008'],
      },
      {
        key: 'mentorship_and_direction',
        headingAr: 'قيمة الإرشاد الحكيم وحماية الأمل عند تأخر النتائج',
        headingEn: 'Value of Wise Mentorship and Sustaining Hope Amid Delays',
        epistemicTag: 'I',
        bodyAr:
          'لا يُبنى الشباب الرشيد في عزلة عن خبرات الأجيال السابقة؛ فوجود مرشد أو مصلح أو معلم أمين يختصر كثيرًا من الدروس المكلفة ويمنح الشاب مرآة صادقة تعينه على قراءة مواهبه ونقاط ضعفه من غير تحقير أو تملق. كما يساعد الإدراك العميق بأن المسارات الإنسانية الصادقة لا تتشابه في توقيتها على تهدئة القلق المقارن؛ فبعض المواهب تحتاج سنوات من التهيئة الصامتة قبل أن تؤتي ثمرها. وحين يلتقي السعي العملي المنضبط بالتوكل المطمئن وبالقدرة على طلب المساعدة المتخصصة عند تعثر المزاج أو القلق، تتحول هذه السنوات إلى قاعدة متينة لرشد ناضج ونافع.',
        bodyEn:
          'Sound adulthood rarely forms in isolation from older wisdom; trustworthy mentors, teachers, and fair friends spare young people costly detours while mirroring both strengths and blind spots with honesty and respect. Accepting that meaningful human paths unfold on varied timelines quiets comparison anxiety, since deep crafts often ripen quietly for years before visible reward arrives. Paired with practical effort, calm trust in God, and willingness to seek skilled help when distress persists, these years lay steady ground for mature and generous adulthood.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن على الشاب حسم كامل مستقبله المهني والأسري بصورة نهائية قبل سن الخامسة والعشرين.',
      'قياس النجاح الشخصي بالمقارنة المباشرة مع الصور الانتقائية لنجاحات الآخرين في الفضاء الرقمي.',
      'الظن بأن القوة تعني إخفاء القلق أو الحزن وعدم طلب مشورة أو دعم متخصص.',
    ],
    misconceptionsEn: [
      'Assuming every career and life path must be permanently finalized before age twenty-five.',
      'Measuring personal worth against selective digital highlights of peers achievements.',
      'Equating strength with hiding anxiety or sadness and refusing skilled counsel.',
    ],
    faqsAr: [
      { q: 'هل طبيعي أن يشعر الشاب بالحيرة عند تغيير تخصص أو مسار مهني؟', a: 'نعم؛ فالمراجعة الهادئة المبنية على التجربة والقدرة والفرص الواقعية علامة وعي ونضج وليست فشلًا، طالما تترافق مع تخطيط مسؤول لا هروب متكرر.' },
      { q: 'ما أجدى طريقة لحماية النفس من احتراق البدايات المهنية؟', a: 'ترتيب الأولويات بواقعية، ووضع حدود واضحة لساعات العمل والراحة، والحفاظ على النوم والعلاقات الداعمة، وتقبل التدرج في بناء الخبرة.' },
    ],
    faqsEn: [
      { q: 'Is uncertainty during an early career or study change normal?', a: 'Yes; calm reassessment informed by real experience, aptitude, and opportunity reflects mature self-awareness rather than failure when coupled with steady planning.' },
      { q: 'How can young adults guard against early-career burnout?', a: 'Set realistic priorities, hold clear boundaries around rest and working hours, protect sleep and genuine friendships, and accept gradual mastery over instant perfection.' },
    ],
    refIds: ['REF-I-001', 'REF-P-090', 'REF-S-001', 'REF-S-002', 'REF-T-008', 'REF-P-005', 'REF-P-098', 'REF-P-097', 'REF-P-099', 'REF-P-008'],
  },

  'M04.B01.C01.S01.A07': {
    articleId: 'M04.B01.C01.S01.A07',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يتناول مرحلة الرشد بوصفها عماد الأداء الأسري والمجتمعي والأخلاقي وتوازن المسؤوليات الكبرى.',
      importanceEn: 'Examines adulthood as the anchor of family stewardship, civic responsibility, and balanced moral agency.',
      scopeAr: 'تعريف الرشد النفسي والاجتماعي، مقاصد الرعاية والمسؤولية عند الشاطبي وابن خلدون، نضج الشخصية والأدوار، إدارة الضغوط المزمنة، وحفظ المعنى والتجدد.',
      scopeEn: 'Defining psychological and social adulthood, stewardship and social role perspectives in Al-Shatibi and Ibn Khaldun, trait maturation, chronic stress management, and sustaining meaning.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'أطول مراحل الحياة وأكثرها تأثيرًا مباشرًا في استقرار الأسر والمجتمعات وتوريث القيم.',
      sizeRationaleEn: 'Longest life stage carrying primary responsibility for family stability, community cohesion, and generational values.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'adulthood_meaning',
        headingAr: 'معنى الرشد بوصفه نضجًا متوازنًا لا مجرد تجاوز للعمر',
        headingEn: 'Meaning of Adulthood as Balanced Maturity Beyond Age',
        epistemicTag: 'I',
        bodyAr:
          'لا يختزل الرشد في رقم السنين أو في امتلاك وظيفة ودخل مستقل فحسب، بل يشير في العمق النفسي والأخلاقي إلى بلوغ قدرة عملية متزنة على تحمل التبعات، وتنظيم الانفعالات، والموازنة بين حاجات الذات وحقوق الآخرين، واتخاذ القرارات المتعقلة في قلب ضغوط الحياة اليومية. وفي هذه المرحلة يتحمل الإنسان غالبًا أدوارًا متعددة متداخلة بوصفه زوجًا أو والدًا أو موظفًا أو راعيًا لكبير سن أو مسهمًا في مجتمعه، مما يجعل النضج الحقيقي متمثلًا في المرونة والاتساق الداخلي لا في القسوة أو التصلب. كما تبرز فيها أهمية التمييز بين المسؤولية الواعية التي تبعث الإنجاز وبين المثالية المستنزِفة التي تفرض على الراشد أن يكون كاملًا في كل دور في آن واحد.',
        bodyEn:
          'Adulthood cannot be reduced merely to chronological age or holding an independent income; psychologically and ethically it signifies a steady capacity to bear consequences, regulate emotions, balance personal needs with the rights of others, and make sound judgments amid daily pressures. Adults frequently shoulder overlapping roles—spouse, parent, worker, caregiver for aging parents, and neighbor—so genuine maturity shows up as steadiness and flexibility rather than rigidity or harshness. A vital distinction separates healthy stewardship, which nourishes dignity and contribution, from exhausting perfectionism demanding flawless performance across every arena at once.',
        citationIds: ['REF-I-001', 'REF-P-098'],
      },
      {
        key: 'shatibi_ibn_khaldun_stewardship',
        headingAr: 'مقاصد الرشد والمسؤولية العمرانية عند الشاطبي وابن خلدون',
        headingEn: 'Stewardship, Purpose, and Social Responsibility in Al-Shatibi and Ibn Khaldun',
        epistemicTag: 'T',
        bodyAr:
          'يتجلّى نضج الفهم الإسلامي للرشد حين يُقرأ من خلال مقاصد الشريعة التي أصّلها الإمام الشاطبي في الموافقات؛ إذ يقوم حفظ الدين والنفس والعقل والنسل والمال على عمل الراشدين الراسخ وموازنتهم الدقيقة بين المصالح والمفاسد وتقديم الأولويات على الهوى العابر. ولا يُقاس صلاح الراشد بحماس لحظي بل بقدرته على رعاية الأمانة في السعة والضيق وتحمل كلفة الصدق والعدل في بيته ومهنته. كما يضيف ابن خلدون في مقدمته بعدًا اجتماعيًا وتاريخيًا لافتًا حين يبرز أن عمران المجتمعات وتماسكها يعتمدان على توازن العصبية الخيّرة والعمل المنظم والملكات المهنية والخلقية التي يورثها جيل الراشدين لمن بعده، مؤكدًا أن استقامة الفرد في الرشد ثمرة تفاعل حي بين استعداده الخلقي وبين أحوال المعيشة والبيئة الاجتماعية.',
        bodyEn:
          'Classical Islamic insight illuminates adulthood richly through the higher objectives of law articulated by Al-Shatibi in Al-Muwafaqat: safeguarding faith, life, intellect, lineage, and livelihood rests squarely on mature adult judgment weighing real benefits against harms and holding steady priorities above passing impulse. Maturity is proven less by dramatic bursts of enthusiasm than by faithful stewardship in ease and hardship alike. Ibn Khaldun adds a compelling social and historical lens in the Muqaddimah, showing that civic cohesion and sustainable prosperity rely on organized work, honed crafts, fair governance, and moral habits passed from adult generations to the young—reminding us that adult character grows through living interaction between ethical commitment and social realities.',
        citationIds: ['REF-T-009', 'REF-T-014', 'REF-Q-001'],
      },
      {
        key: 'lifespan_growth_and_stress',
        headingAr: 'نضج السمات عبر الرشد وإدارة الضغوط المزمنة المتراكمة',
        headingEn: 'Trait Maturation Across Adulthood and Managing Chronic Stress',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد الدراسات الطولية التي جمعها روبرتس والتون وفيختباور أن الرشد ليس هضبة راكدة تنعدم فيها فرص النمو؛ بل تستمر الشخصية في الارتقاء التدريجي نحو قدر أكبر من الضمير العملي والاتزان الوجداني والميل إلى التوافق والمسؤولية الاجتماعية. وفي مقابل هذا المكسب النمائي يواجه الراشدون أخطر تحديات الصحة النفسية المرتبطة بتراكم الضغوط المزمنة: أعباء مالية، ونزاعات عمل، ومشكلات أسرية، وتوقعات غير منتهية. وتبرز أدوات قياس الضغط المدرك التي طورها كوهين وزملاؤه أن أثر الحدث الضاغط لا يتوقف على حجمه المادي وحده، بل يتوقف أيضًا على مدى شعور الفرد بالسيطرة والتنبؤ وتوافر الدعم الاجتماعي حوله.',
        bodyEn:
          'Longitudinal syntheses by Roberts, Walton, and Viechtbauer demonstrate that adulthood is far from a stagnant plateau; personality keeps maturing gradually toward stronger conscientiousness, emotional balance, and prosocial reliability. Alongside those gains, however, adults face substantial mental-health strain from accumulated chronic stressors—financial burdens, workplace demands, caregiving duties, and relentless expectations. Perceived-stress research led by Cohen and colleagues confirms that how heavily stress wears down body and mind depends not only on external events alone but crucially on perceived predictability, personal agency, and reliable social support.',
        citationIds: ['REF-P-090', 'REF-P-099', 'REF-P-098'],
      },
      {
        key: 'values_work_family_harmony',
        headingAr: 'التوفيق بين القيم والعمل والأسرة وحماية العلاقات العميقة',
        headingEn: 'Aligning Values, Work, and Family While Protecting Core Bonds',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث القيم الإنسانية لدى شوارتز أن الصراعات النفسية الداخلية في الرشد كثيرًا ما تنشأ عندما يصطدم السعي نحو الإنجاز والسيطرة بقيم الرحمة والأمان والوفاء الأسري دون ترتيب واعٍ للأولويات. وحين تتفوق التزامات العمل المادية باستمرار على الحضور الوجداني داخل البيت وعلى حق الجسد في الراحة، تتآكل جودة الحياة تدريجيًا وإن ارتفع الدخل. ولذلك تساعد المراجعة الدورية الهادئة لجدول الوقت وميزانية الجهد، وحفظ مساحات صادقة للصداقة والتزكية والرحمة بالذات، على تحويل الرشد من دوامة استنزاف إلى حياة متماسكة ذات معنى واضح.',
        bodyEn:
          'Human-values research pioneered by Schwartz reveals that many quiet mid-adulthood tensions surface when achievement and control compete unexamined against benevolence, family security, and integrity. Whenever work demands chronically crowd out emotional presence at home or bodily rest, life quality erodes even while outward metrics climb. Periodic, honest reviews of time, energy, and spending—combined with protected space for genuine friendship, spiritual reflection, and measured self-compassion—help turn adulthood from an exhausting treadmill into a coherent, purposeful life.',
        citationIds: ['REF-P-092', 'REF-P-097'],
      },
      {
        key: 'renewal_and_seeking_help',
        headingAr: 'قابلية المراجعة وطلب العون المتخصص كعلامة رشد',
        headingEn: 'Capacity for Self-Renewal and Seeking Help as Maturity',
        epistemicTag: 'I',
        bodyAr:
          'تتمثل إحدى أبرز علامات الرشد الحقيقي في التخلي عن أوهام الاستغناء المطلق وتقبل أن الإنسان يحتاج بين الحين والآخر إلى نصيحة أمينة أو تقييم طبي أو استشارة نفسية أو أسرية متخصصة. فالانتظار حتى يتفاقم الإنهاك إلى اضطراب اكتئابي أو قطيعة زوجية أو أزمة صحية يضاعف الكلفة على الفرد ومن يعولهم. كما يبقى باب التوبة وإعادة الترتيب وتعلم مهارات جديدة مفتوحًا في كل عام من أعوام الرشد، إذ لا تنتهي قيمة الإنسان بإخفاق مهني أو خطأ عابر متى صاحبه صدق في المراجعة وإصلاح ما يمكن إصلاحه.',
        bodyEn:
          'One truest sign of mature adulthood lies in outgrowing the illusion of self-sufficiency and accepting timely counsel, medical checkups, or psychological and family support when strain mounts. Waiting until exhaustion deepens into depression, marital rupture, or chronic illness compounds the cost for everyone depending on that adult. Renewal, repentance, skill-building, and course correction remain open throughout every decade of adult life; no single setback exhausts human dignity when met with honest reflection and steady repair.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين النضج والقدرة على التحمل الصامت بلا حدود وبلا حق في الراحة أو الشكوى.',
      'الاعتقاد بأن الشخصية تتصلب تمامًا في الرشد ولا يبقى مجال لتعديل العادات أو إصلاح العلاقات.',
      'اعتبار طلب المساعدة النفسية أو الأسرية ضعفًا يخل بمكانة الراشد وهيبته.',
    ],
    misconceptionsEn: [
      'Confusing maturity with silent endurance without limits, rest, or honest expression.',
      'Assuming personality freezes completely in adulthood with no room to amend habits or relationships.',
      'Viewing psychological or family counseling as a sign of weakness undermining adult dignity.',
    ],
    faqsAr: [
      { q: 'كيف يوازن الراشد بين التزامات العمل ومسؤوليات الأسرة دون استنزاف؟', a: 'بتحديد الأولويات القيمية بوضوح، ووضع حدود عملية لوقت العمل والإشعارات، وتقاسم الأعباء بالشورى داخل البيت، وحفظ وقت أسبوعي للراحة الحقيقية.' },
      { q: 'هل يعني نجاح الشخص مهنيًا أنه يتمتع بصحة نفسية مزدهرة؟', a: 'كلا؛ فالصحة النفسية المزدهرة تشمل المعنى الداخلي والاتزان الانفعالي وجودة العلاقات والراحة الجسدية لا الإنجاز الخارجي وحده.' },
    ],
    faqsEn: [
      { q: 'How can adults balance work duties and family life without burning out?', a: 'Clarify core values, hold practical boundaries around working hours and alerts, share household tasks through calm consultation, and protect weekly restorative rest.' },
      { q: 'Does outward career success guarantee flourishing mental health?', a: 'No; genuine psychological flourishing unites inner meaning, emotional steadiness, healthy relationships, and physical rest alongside external accomplishment.' },
    ],
    refIds: ['REF-I-001', 'REF-P-098', 'REF-T-009', 'REF-T-014', 'REF-Q-001', 'REF-P-090', 'REF-P-099', 'REF-P-092', 'REF-P-097', 'REF-P-008'],
  },

  'M04.B01.C01.S01.A08': {
    articleId: 'M04.B01.C01.S01.A08',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يفكك أسطورة أزمة منتصف العمر الحتمية ويقدم قراءة متزنة لإعادة التقييم وتغير الأولويات.',
      importanceEn: 'Replaces the inevitable midlife crisis cliché with an evidence-based view of reassessment and shifting priorities.',
      scopeAr: 'حقيقة المراجعة في الأربعينيات والخمسينيات، التغيرات الجسدية والهرمونية والأسرية، البعد القرآني لسن الأربعين، وانتقائية العلاقات ذات المعنى.',
      scopeEn: 'Empirical picture of midlife reassessment, physiological and caregiving shifts, Quranic reflection on maturity at forty, and selective socioemotional focus.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي محدد يفيد في تصحيح التصورات الشائعة حول مراجعة منتصف العمر.',
      sizeRationaleEn: 'Focused subtopic correcting widespread cultural stereotypes about midlife transition.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'midlife_myth_vs_reality',
        headingAr: 'منتصف العمر بين وهم الأزمة الحتمية وحقيقة المراجعة الناضجة',
        headingEn: 'Midlife Between Crisis Myth and Mature Reassessment',
        epistemicTag: 'I',
        bodyAr:
          'رسّخت الدراما المعاصرة صورة نمطية لأزمة منتصف العمر بوصفها انفجارًا مفاجئًا يدفع الإنسان إلى هدم أسرته أو قراراته السابقة بحثًا عن شباب زائل. غير أن البحوث النفسية الرصينة لا تؤيد حتمية هذه الصورة؛ بل تُظهر أن أغلب الناس في الأربعينيات والخمسينيات يمرون بمرحلة تقييم هادئ وعميق يعيدون فيها النظر في معنى الوقت المتبقي، وأولويات الصحة والعلاقات، وحصاد السنوات الماضية. وهذه المراجعة، وإن حملت أحيانًا مسحة من الحزن الواقعي على فرص فاتت أو طاقة جسدية تبدلت، تمثل في جوهرها فرصة ذهبية للتجديد الرشيد وتخفيف الأعباء المصطنعة والانتقال إلى حياة أكثر صدقًا ورسوخًا.',
        bodyEn:
          'Popular culture routinely caricatures midlife crisis as a sudden breakdown prompting adults to wreck stable marriages or careers chasing vanished youth. Careful empirical research finds little support for such inevitability; most people in their forties and fifties instead pass through thoughtful reassessment, weighing remaining time, physical health, closest ties, and lessons harvested from earlier decades. Even when honest grief arises for missed roads or changing stamina, midlife reassessment typically offers a remarkable chance to prune superficial pressures and step into steadier, truer priorities.',
        citationIds: ['REF-I-001', 'REF-P-090'],
      },
      {
        key: 'age_forty_reflection',
        headingAr: 'وقفة الأربعين والشكر والإصلاح في التصور القرآني',
        headingEn: 'Maturity, Gratitude, and Legacy in Quranic Reflection',
        epistemicTag: 'T',
        bodyAr:
          'يلفت القرآن الكريم الانتباه إلى لحظة بلوغ الأشد والأربعين بوصفها مقامًا تتأكد فيه اليقظة والامتنان، حيث يرفع الإنسان بصره شكرًا على النعم التي حفت به وبوالديه، ويطلب التوفيق للعمل الصالح والإصلاح في الذرية والتوبة النصوح. ويعكس هذا الدعاء بنية نفسية راقية للغاية تتسم بقبول محدودية الزمن، وتحويل الوعي بانصرام العمر من فزع عدمي إلى سكينة عاملة، وإعطاء العلاقة بالوالدين والأبناء مركزًا أعمق يتجاوز مجرد السعي المادي. وبذلك تقدم الرؤية الإيمانية إطارًا شافيًا لمرحلة منتصف العمر يربط العافية الروحية برعاية الأجيال التي سبقت وتلك التي تلي.',
        bodyEn:
          'Quranic reflection highlights reaching full maturity and forty as a moment calling for gratitude and clarity of purpose: acknowledging blessings bestowed upon oneself and one parents, seeking steadiness in good work, praying for righteousness in children, and renewing sincere return to God. This prayer embodies remarkably mature psychological posture—facing finite time without despair, transforming awareness of passing years into calm stewardship, and centering ties across both older and younger generations ahead of pure material accumulation.',
        citationIds: ['REF-Q-001', 'REF-T-008'],
      },
      {
        key: 'socioemotional_selectivity',
        headingAr: 'تبدل الأولويات الزمنية وجودة العلاقات في ضوء البحث العلمي',
        headingEn: 'Shifting Time Horizons and Relationship Quality in Research',
        epistemicTag: 'P',
        bodyAr:
          'تقدم نظرية الانتقائية الاجتماعية الانفعالية التي صاغتها كارستنسن وزملاؤها تفسيرًا علميًا دقيقًا لتحول المزاج والأولويات مع تقدم العمر. فحين يبدأ الإنسان في إدراك أن الزمن المتبقي ليس مفتوحًا بلا نهاية، يميل تلقائيًا إلى تقليص الاستثمار في الصراعات العابرة والعلاقات السطحية المرهقة، ويوجه طاقته نحو الروابط الدافئة ذات المعنى والقيم التي تمنحه رضا حقيقيًا في الحاضر. ويترافق ذلك في أحيان كثيرة مع انضغاط أدوار يُعرف بجيل الشطيرة، حيث يجمع الراشد بين رعاية أبناء في طور الشباب أو المراهقة وبين خدمة والدين مسنين تزداد حاجتهما الصحية، مما يرفع احتمالات الإجهاد إن غابت المساندة العائلية المنظمة.',
        bodyEn:
          'Carstensen socioemotional selectivity theory illuminates why emotional priorities shift organically across midlife and beyond. As remaining time feels increasingly finite rather than boundless, people tend to invest less energy in status friction or hollow contacts and more in deeply meaningful bonds and present emotional fulfillment. Yet midlife also brings sandwich-generation compression for many adults caring simultaneously for growing children and aging parents—creating tangible fatigue unless extended relatives, siblings, and community supports share the load fairly.',
        citationIds: ['REF-P-097', 'REF-P-099'],
      },
      {
        key: 'health_transitions_and_care',
        headingAr: 'تغيرات الجسد والوقاية الصحية وتمييز التبدل الطبيعي من الاكتئاب',
        headingEn: 'Physical Transitions and Distinguishing Adjustment from Depression',
        epistemicTag: 'P',
        bodyAr:
          'تشهد سنوات منتصف العمر تبدلات جسدية وهرمونية طبيعية لدى النساء والرجال على السواء تؤثر أحيانًا في النوم والنشاط والتركيز والمزاج. ولذلك تبرز أهمية الفحص الطبي الدوري، والنشاط البدني المعتدل، والتغذية المتوازنة، وإعادة ضبط توقعات الأداء الجسدي بدل إنكار التغير أو الدخول في سباقات مجازفة لإثبات الشباب. كما ينبغي التمييز بدقة بين الحزن المؤقت الناتج عن مراجعة طبيعية وبين نوبات الاكتئاب أو اليأس الممتدة أو تآكل الوظيفة اليومية، لأن التدخل الطبي والنفسي المبكر يخفف المعاناة بفعالية عالية ويحفظ استقرار الأسرة والعمل.',
        bodyEn:
          'Midlife brings natural physiological and hormonal transitions for both women and men that can influence sleep, stamina, concentration, and mood. Routine medical screening, moderate exercise, nourishing diets, and compassionate adjustment of physical expectations outperform denial or risky attempts to prove unchanged youth. It also remains crucial to distinguish ordinary reflective sadness from persistent clinical depression or impaired daily functioning; timely medical and psychological care relieves distress effectively and preserves family stability.',
        citationIds: ['REF-P-005', 'REF-P-008'],
      },
      {
        key: 'wise_redesign',
        headingAr: 'إعادة تصميم الإيقاع اليومي واستثمار الحكمة المتراكمة',
        headingEn: 'Redesigning Daily Rhythm and Sharing Earned Wisdom',
        epistemicTag: 'I',
        bodyAr:
          'يمكن تحويل منتصف العمر إلى أخصب فصول العطاء عبر توجيه الخبرة العملية والأخلاقية نحو التوجيه والتكافل وبناء إرث علمي أو اجتماعي أو أسري نافع. كما يفيد تخفيف الالتزامات الاجتماعية الشكلية، وإعطاء الصحة والروحانية وقتًا محجوزًا لا يزاحمه العمل، وتجديد الحوار الهادئ مع شريك الحياة بعد تبدل أدوار الأبناء. فالقيمة الأسمى لمنتصف العمر ليست العودة إلى الوراء، بل التقدم بصفاء ووعي نحو نضج يصنع فرقًا هادئًا وباقيًا في حياة الآخرين.',
        bodyEn:
          'Midlife becomes one of life richest chapters when accumulated insight turns toward mentoring, community stewardship, and building a lasting ethical or family legacy. Scaling back hollow social obligations, carving protected time for health and spiritual reflection, and renewing warm dialogue with a spouse as children grow independent all sustain vitality. The truest gift of midlife is never turning back the clock, but walking forward with clearer eyes and calmer strength.',
        citationIds: ['REF-I-001', 'REF-P-098'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن كل إنسان في الأربعينيات لا بد أن يمر بأزمة انهيار وتهور.',
      'التعامل مع تغيرات النوم والطاقة والمزاج بوصفها ضعف إرادة يستحق اللوم بدل الفحص الطبي والنفسي.',
      'إهمال حاجة القائم برعاية الوالدين والأبناء معًا إلى الراحة وتقاسم العبء.',
    ],
    misconceptionsEn: [
      'Assuming every adult in their forties inevitably undergoes a reckless crisis.',
      'Treating sleep, energy, or mood shifts as moral laziness rather than matters warranting medical or psychological review.',
      'Overlooking the rest and support needed by midlife adults caring simultaneously for children and aging parents.',
    ],
    faqsAr: [
      { q: 'كيف يتعامل الإنسان مع إحساسه بانقضاء نصف العمر دون حزن معطِّل؟', a: 'بتحويل الوعي بالزمن إلى شكر على ما أنجز وتحديد قليل من الأولويات الصادقة للسنوات المقبلة بدل جلد الذات على قرارات الماضي.' },
      { q: 'متى تستدعي مشاعر فتور المعنى أو الإرهاق في منتصف العمر استشارة مختص؟', a: 'عندما تستمر أسابيع طويلة مصحوبة بفقدان الرغبة، أو اضطراب حاد في النوم، أو صعوبة أداء المهام اليومية المعتادة.' },
    ],
    faqsEn: [
      { q: 'How can adults face passing decades without paralyzing regret?', a: 'Turn awareness of time into gratitude for what was built and select a few heartfelt priorities for the years ahead rather than relentlessly judging past chapters.' },
      { q: 'When does midlife fatigue or low mood warrant professional evaluation?', a: 'Whenever it lasts for weeks alongside loss of pleasure, major sleep disruption, or difficulty managing ordinary daily responsibilities.' },
    ],
    refIds: ['REF-I-001', 'REF-P-090', 'REF-Q-001', 'REF-T-008', 'REF-P-097', 'REF-P-099', 'REF-P-005', 'REF-P-008', 'REF-P-098'],
  },

  'M04.B01.C01.S01.A09': {
    articleId: 'M04.B01.C01.S01.A09',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يعالج مرحلة الشيخوخة بعيدًا عن النظرة التهميشية أو الطبية المختزلة، مبرزًا الكرامة والمعنى والتكيف.',
      importanceEn: 'Examines aging beyond marginalization or narrow deficit views, highlighting dignity, meaning, and adaptation.',
      scopeAr: 'مفاهيم الشيخوخة الصحية، مكانة الكبير في الإسلام، المرونة المعرفية والانتقائية الانفعالية، التمييز بين التغير الطبيعي والمرض، ومواجهة العزلة.',
      scopeEn: 'Healthy aging concepts, honor of elders in Islam, cognitive reserve and socioemotional selectivity, distinguishing normal aging from illness, and preventing isolation.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مرحلة كبرى ذات أبعاد وجودية واجتماعية وطبية وروحية عميقة.',
      sizeRationaleEn: 'Major stage uniting existential, social, healthcare, and spiritual dimensions.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'aging_dignity',
        headingAr: 'الشيخوخة بوصفها فصل الحكمة والكرامة لا فصل الهامش',
        headingEn: 'Aging as a Season of Wisdom and Dignity Rather Than Marginalization',
        epistemicTag: 'I',
        bodyAr:
          'تقدم الثقافات الاستهلاكية المهووسة بالسرعة والشباب صورة قاتمة عن الشيخوخة تختزلها في الضعف والفقدان والعبء. غير أن القراءة العلمية والإنسانية الرصينة تكشف أن التقدم في العمر مسار متنوع للغاية تتجاور فيه تحديات جسدية حقيقية مع مكاسب نفسية واجتماعية أصيلة، مثل اتساع الحكمة العملية، والقدرة على تمييز الجوهري من التافه، وتراجع كثير من الانفعالات السريعة المضطربة. وتؤكد كرامة الإنسان الثابتة في كل طور من أطوار عمره أن قيمة الكبير لا تُقاس بقدرته على الإنتاج الاقتصادي المباشر، بل بإنسانيته وتاريخه وعطائه ومكانته المحفوظة في قلب الأسرة والمجتمع.',
        bodyEn:
          'Consumer cultures obsessed with speed and youth often caricature aging solely as decline, loss, and burden. Sound human and scientific study reveals a far richer, highly varied journey where real physical adjustments sit alongside genuine psychological gains—including accumulated practical wisdom, sharper distinction between what matters and what does not, and calmer emotional balance. Enduring human dignity ensures an elder worth never hinges on raw economic output; it rests in personhood, history, relational presence, and honored place inside family and community.',
        citationIds: ['REF-I-001', 'REF-P-097'],
      },
      {
        key: 'islamic_honor_elders',
        headingAr: 'توقير ذي الشيبة ومقام البر في الهداية النبوية',
        headingEn: 'Revering Elders and Dutiful Care in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'رفع الإسلام مكانة الكبير وجعل توقيره جزءًا من تمام الإيمان والأدب الاجتماعي، إذ تقرر السنة النبوية إجلال ذي الشيبة المسلم وحفظ حقه وتقديمه في الاحترام والخطاب والجلوس. وفي القرآن الكريم وصية محكمة بلطف القول وخفض الجناح والتواضع أمام ضعف الوالدين في كبرهما، والامتناع عن أدنى عبارات التأفف والضجر التي تجرح الإحساس بالكرامة. ويؤسس هذا المنهج لمعيار أخلاقي رفيع يجعل رعاية كبار السن شرفًا وبركة متبادلة تُزكي قلوب الأبناء والأحفاد، وليس مهمة ثقيلة تُؤدى على مضض أو تُدفع بالكامل إلى مؤسسات معزولة حين يتيسر الاحتواء الأسري الكريم.',
        bodyEn:
          'Islam elevates older adults to a place of honored reverence embedded in faith and civic courtesy, with Prophetic guidance explicitly dignifying the elder in speech, seating, and mutual respect. The Quran pairs aging with firm counsel on speaking gently, practicing humility, and avoiding even a sigh of exasperation that bruises an elder dignity during frailty. This ethic frames eldercare as mutual blessing and moral refinement nurturing younger hearts—never a grudging chore outsourced by default when dignified family warmth remains possible.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'cognitive_and_emotional_aging',
        headingAr: 'الذاكرة والمعرفة والرضا الوجداني في السنوات المتأخرة',
        headingEn: 'Memory, Knowledge, and Emotional Fulfillment in Later Life',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم النفس المعرفي أن التقدم الطبيعي في العمر يصحبه غالبًا بطء طفيف في سرعة المعالجة واسترجاع بعض الأسماء العابرة، بينما تبقى الخبرات اللغوية والمعارف المتراكمة والحكمة الاجتماعية راسخة أو حتى نامية لدى كثير من الأصحاء. كما تبرز دراسات كارستنسن وزملائها ظاهرة إيجابية لافتة مفادها أن كبار السن كثيرًا ما يظهرون انتقاءً أذكى للمثيرات الإيجابية والروابط العاطفية الدافئة، فيبلغ الرضا الانفعالي عندهم مستويات مستقرة تفوق أحيانًا ذروة ضغوط الشباب. ومن ثم يجب التفريق الصارم بين النسيان الطبيعي البسيط وبين علامات التدهور المعرفي المرضي كالخرف أو الهذيان أو الاكتئاب المتخفي في صورة خمول ذهني.',
        bodyEn:
          'Cognitive aging research distinguishes normal adjustments—such as slightly slower processing speed or occasional trouble retrieving an isolated name—from accumulated language, practical expertise, and social wisdom, which remain sturdy or even grow among healthy older adults. Carstensen socioemotional research likewise highlights a notable late-life strength: older adults frequently prioritize meaningful ties and positive emotional balance, achieving greater steadiness than stressed younger cohorts. Careful evaluation must therefore separate benign everyday forgetfulness from pathological decline such as dementia, acute delirium, or depression masking itself as mental fog.',
        citationIds: ['REF-P-097', 'REF-P-096', 'REF-P-004'],
      },
      {
        key: 'healthy_aging_factors',
        headingAr: 'عوامل الشيخوخة الصحية ومواجهة العزلة والاكتئاب الصامت',
        headingEn: 'Determinants of Healthy Aging and Guarding Against Isolation',
        epistemicTag: 'P',
        bodyAr:
          'تشير الأدبيات الصحية والنفسية إلى أن استمرار الحركة البدنية المناسبة للسن، وجودة النوم، والتغذية، والنشاط الذهني، وضبط الأمراض المزمنة، والأهم من ذلك كله بقاء روابط اجتماعية حقيقية، تشكل معًا أبرز عوامل حماية الوظيفة الذهنية والوجدانية في الكبر. وعلى العكس تمثل العزلة المزمنة وفقدان الشعور بالجدوى وتراجع السمع أو البصر دون علاج أسبابًا صامتة لتسارع الحزن والتدهور المعرفي. لذا يُعد تشخيص ضعف السمع وتوفيره بوسيلة مناسبة وإشراك الكبير في أحاديث الأسرة وقراراتها الصغيرة تدخلًا وقائيًا عميق الأثر.',
        bodyEn:
          'Health psychology identifies sustained age-appropriate movement, restorative sleep, balanced nutrition, mental engagement, chronic-illness care, and—above all—living social bonds as major safeguards for late-life cognition and mood. Conversely, chronic isolation, loss of felt purpose, and untreated hearing or vision loss silently accelerate sadness and cognitive decline. Checking sensory health, fitting hearing support where helpful, and actively including elders in family conversations therefore act as powerful, practical prevention.',
        citationIds: ['REF-P-005', 'REF-P-098', 'REF-P-008'],
      },
      {
        key: 'stewardship_and_end_of_life',
        headingAr: 'الرعاية الطبية والأخلاقية وتأصيل السكينة في ختام العمر',
        headingEn: 'Ethical Healthcare and Cultivating Peace in Later Chapters',
        epistemicTag: 'I',
        bodyAr:
          'تقتضي أمانة الرعاية المتكاملة متابعة الطبيب المختص عند أي تغير مفاجئ في الذاكرة أو الوعي أو المزاج، مع احترام استقلالية الكبير ما دام متمتعًا بأهليته وإشراكه بلطف في ترتيبات علاجه اليومي. كما يغدو البعد الروحي والتصالح مع مسار الحياة ومشاركة القصص والوصايا الطيبة مع الأحفاد رافدًا عميقًا للطمأنينة يبدد رهبة الوحدة. وتبقى أفضل خلاصة أخلاقية لهذه المرحلة هي معاملة الكبير اليوم بالرفق والعدل والإنصات الذي يأمله كل إنسان لنفسه غدًا.',
        bodyEn:
          'Comprehensive eldercare calls for prompt medical evaluation whenever sudden shifts in memory, alertness, or mood arise, paired with respecting an elder autonomy and dignity in care choices for as long as capacity endures. Spiritual peace, reconciled reflection over one life story, and sharing family wisdom with grandchildren powerfully counter fear and loneliness. The guiding ethic remains simple and timeless: offering elders today the tenderness, patience, and listening ear every person hopes to receive tomorrow.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
    ],
    misconceptionsAr: [
      'اعتبار كل نسيان بسيط في الكبر دليلًا حتميًا على الخرف أو فقدان الأهلية.',
      'الظن بأن الاكتئاب والحزن العميق حالة طبيعية لا علاج لها في الشيخوخة.',
      'إعفاء الكبير من كل دور وحوار بحجة إراحته مما يعمّق شعوره بالتهميش وانعدام الجدوى.',
    ],
    misconceptionsEn: [
      'Treating every minor slip of memory in later life as certain proof of dementia.',
      'Assuming persistent sadness or depression is an untreatable norm of old age.',
      'Removing elders from all decisions and conversations under the guise of resting them, deepening isolation.',
    ],
    faqsAr: [
      { q: 'كيف نفرق مبدئيًا بين النسيان الطبيعي والتدهور الذي يستلزم فحصًا؟', a: 'النسيان الطبيعي عارض ولا يعيق الاستقلال اليومي، بينما يستدعي الفحص الطبي تكرار ضياع الوقت أو المكان المألوف أو صعوبة إنجاز المهام اليومية المعتادة أو التبدل المفاجئ في السلوك.' },
      { q: 'ما أثر ضعف السمع في نفسية كبير السن؟', a: 'قد يدفع ضعف السمع غير المعالج إلى الانسحاب من المجالس والالتباس في الفهم والحزن، لذا يمثل تقييمه وعلاجه خطوة مهمة لحماية الصحة النفسية.' },
    ],
    faqsEn: [
      { q: 'How can families distinguish normal forgetfulness from decline needing medical review?', a: 'Normal lapses stay occasional and leave daily independence intact; medical evaluation is warranted when someone loses track of familiar places, struggles with routine tasks, or shifts suddenly in behavior.' },
      { q: 'Does untreated hearing loss affect an elder emotional wellbeing?', a: 'Yes; unaddressed hearing loss often fuels misunderstanding, withdrawal, and loneliness, making early screening a high-value emotional safeguard.' },
    ],
    refIds: ['REF-I-001', 'REF-P-097', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-096', 'REF-P-004', 'REF-P-005', 'REF-P-098', 'REF-P-008', 'REF-P-002'],
  },

  'M04.B01.C02.S01.A01': {
    articleId: 'M04.B01.C02.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يترجم فهم الشيخوخة إلى احتياجات نفسية واجتماعية عملية تحمي كرامة كبار السن وترشد الأسر والمؤسسات.',
      importanceEn: 'Translates aging knowledge into concrete psychological and social needs guiding dignified family and community care.',
      scopeAr: 'الحاجة إلى الانتماء والكرامة والإنصات، الأمان البيئي والروحي، حماية مقدمي الرعاية من الاحتراق، والتكامل بين الأسرة والمجتمع.',
      scopeEn: 'Needs for belonging, dignity, listening, safe environments, spiritual ease, caregiver burnout prevention, and community partnership.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تطبيقي فرعي يربط التأصيل العلمي بخطوات رعاية عملية متزنة.',
      sizeRationaleEn: 'Applied subtopic translating developmental insight into practical, humane eldercare principles.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'core_elder_needs',
        headingAr: 'احتياجات كبار السن تتجاوز الغذاء والدواء إلى الكرامة والمعنى',
        headingEn: 'Elder Needs Beyond Nutrition and Medication: Dignity and Meaning',
        epistemicTag: 'I',
        bodyAr:
          'تختصر كثير من الأسر رعاية الكبير في توفير المأكل والملبس ومواعيد الدواء، فتغفل عن جوع نفسي واجتماعي لا يقل خطورة عن الاحتياجات الجسدية. فالإنسان المتقدم في العمر يحتاج إلى أن يُسمَع رأيه، وأن يُنادَى بلطف واحترام، وأن يشعر بأن حضوره يضيف بركة ومعنى للمكان لا أنه عبء ينتظر الآخرون انقضاء وقته. وتشمل الاحتياجات النفسية المركزية الشعور بالأمان والقدرة على التوقع، والحفاظ على أكبر قدر ممكن من الاستقلالية اليومية في التفاصيل الصغيرة، واستمرار التواصل البشري المتوازن الذي يجمع بين الألفة والهدوء دون ضجيج مرهق.',
        bodyEn:
          'Families often narrow eldercare down to meals, clothing, and medication schedules while missing psychological and social hunger just as urgent as physical care. Older adults need their voices genuinely heard, respectful address, and a lived sense that their presence enriches the room rather than weighing it down. Core emotional needs encompass predictable safety, preserved autonomy across everyday choices wherever safe, and calm, steady human companionship free of overwhelming noise.',
        citationIds: ['REF-I-001', 'REF-P-015'],
      },
      {
        key: 'belonging_and_respect',
        headingAr: 'حفظ الهيبة والصحبة في القيم الإسلامية والمروءة الاجتماعية',
        headingEn: 'Preserving Honor and Companionship in Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يكفل الأدب الإسلامي لكبير السن مكانة رفيعة تتجلى في الإكرام اللفظي، وتخصيصه بالتحية والزيارة، وحفظ خصوصيته وأسراره، وعدم التحدث عنه بحضوره كأنه غائب لا يعقل. كما تؤكد القيم النبوية على صلة الرحم ومواصلة أصدقاء الوالدين بعد رحيلهما، مما يبين أن الوفاء للجيل السابق شبكة اجتماعية حية تحمي المسن من الانقطاع وتؤلف بين قلوب المجتمع. ولا يتحقق البر الأعمق بالأوامر الصارمة بل بالرفق الذي يشعر الكبير بأنه ما زال محل تقدير واستشارة وصحبة طيبة.',
        bodyEn:
          'Islamic courtesy preserves an elder standing through gracious address, faithful visits, safeguarding privacy and confidences, and never speaking about an older person in their presence as though invisible. Prophetic tradition even extends honor to maintaining ties with one parents lifelong friends—embedding older generations within a living web of loyalty protecting against sudden isolation. Genuine devotion flows through gentle respect ensuring elders still feel sought after for warmth, counsel, and company.',
        citationIds: ['REF-S-001', 'REF-Q-001'],
      },
      {
        key: 'social_connection_research',
        headingAr: 'قيمة الروابط القريبة وحماية الكبير من العزلة المقنّعة',
        headingEn: 'Value of Close Ties and Addressing Hidden Loneliness',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث العلاقات الاجتماعية في مراحل العمر المتأخرة أن نوعية الروابط الدافئة القريبة تفوق أهميتها مجرد عدد المعارف، وأن الكبير قد يعيش داخل بيت مكتظ ويشعر رغم ذلك بعزلة عميقة إذا انصرف الجميع إلى شاشاتهم وانشغالاتهم ولم يخصص له أحد حديثًا صادقًا ونظرًا متفرغًا. وتدعم نظرية الانتقائية الاجتماعية الانفعالية أهمية الزيارات القصيرة المنتظمة التي تمنح الكبير حضورًا موثوقًا وفرصة لاسترجاع ذكرياته المضيئة وتمرير خبرته للأصغر سنًا، مما يعزز الرضا الوجداني ويقلل مشاعر الحزن والانسحاب.',
        bodyEn:
          'Late-life relationship research confirms that warmth and reliability matter far more than sheer contact counts; an elder can live inside a crowded home yet endure acute loneliness if everyone retreats into screens and errands without offering unhurried conversation. Socioemotional selectivity highlights the quiet healing power of brief, dependable visits inviting elders to share cherished memories and wisdom with younger listeners—lifting emotional wellbeing and easing withdrawal.',
        citationIds: ['REF-P-097', 'REF-P-098'],
      },
      {
        key: 'preventing_caregiver_burnout',
        headingAr: 'حماية مقدم الرعاية من الاحتراق وصون العدل بين أفراد الأسرة',
        headingEn: 'Preventing Caregiver Burnout and Sharing Responsibility Fairly',
        epistemicTag: 'P',
        bodyAr:
          'لا تدوم الرعاية الرحيمة لكبار السن حين تُلقى كاملة على عاتق ابن واحد أو ابنة واحدة أو زوجة مرهقة بلا راحة ولا تقسيم عادل. إذ يؤدي الاستنزاف المزمن لمقدم الرعاية إلى الإجهاد الجسدي واضطراب النوم والحزن وتوتر العلاقة بينه وبين الكبير نفسه رغم صدق نيته. لذا تقتضي الحكمة الأسرية توزيع المهام والزيارات والنفقات بوضوح، وتأمين فترات راحة متناوبة لمقدم الرعاية الرئيسي، والاستفادة من الخدمات الصحية أو التطوعية المساندة عند تعقّد الحالة الطبية، فالعناية براحة الراعي جزء أساسي من صون كرامة المُراعى.',
        bodyEn:
          'Compassionate eldercare rarely survives when placed solely on one son, daughter, or spouse without respite or fair division. Chronic caregiver depletion drains sleep, health, and patience, straining even the most loving bond over time. Wise family stewardship distributes tasks, visits, and expenses transparently, arranges scheduled respite breaks, and welcomes qualified home-health or community support when medical needs grow complex. Protecting the caregiver directly protects the elder dignity.',
        citationIds: ['REF-P-099', 'REF-P-008'],
      },
      {
        key: 'community_accessibility',
        headingAr: 'تهيئة البيئة اليومية والشراكة المجتمعية الكريمة',
        headingEn: 'Accessible Daily Environments and Community Partnership',
        epistemicTag: 'I',
        bodyAr:
          'تمتد الرعاية الذكية إلى تفاصيل البيئة المنزلية والمجتمعية: إضاءة مريحة، وممرات خالية من عوائق السقوط، ومقاعد آمنة، ومواعيد طبية واضحة مكتوبة، ومساحات في المساجد والمراكز المجتمعية تيسر حضور الكبير دون مشقة أو إحراج. كما يسهم احترام إيقاع حركته البطيء وإعطاؤه وقتًا كافيًا لاتخاذ قراره أو إتمام حديثه في تعزيز شعوره بالأمان والفاعلية. وبذلك يصير المجتمع كله بيئة حاضنة تحفظ للمتقدمين في العمر مكانتهم المضيئة وتغرس في قلوب الأجيال الجديدة معنى الوفاء العملي.',
        bodyEn:
          'Thoughtful care also shows up in everyday surroundings: comfortable lighting, uncluttered walkways reducing fall risk, supportive seating, clear written medical reminders, and welcoming mosques and civic spaces enabling elders to participate without hardship or embarrassment. Matching our pace to theirs—allowing unhurried time to speak, walk, or decide—reinforces agency and belonging. Through such shared design, a society honors its elders openly and teaches younger generations faithful, lived gratitude.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن تلبية الاحتياجات الجسدية والدوائية تغني عن الإنصات والصحبة اليومية.',
      'تحميل شخص واحد في الأسرة عبء الرعاية الكاملة دون تناوب أو إسناد مالي ومعنوي.',
      'مقاطعة حديث الكبير أو التحدث عنه في وجوده وكأنه غير قادر على المشاركة أو الفهم.',
    ],
    misconceptionsEn: [
      'Assuming meals and medication alone substitute for daily conversation and companionship.',
      'Expecting one family member to carry full caregiving alone without respite or shared support.',
      'Speaking over elders or about them in their presence as though unable to understand or contribute.',
    ],
    faqsAr: [
      { q: 'ما أبسط خطوة يومية تحسن نفسية كبير السن داخل البيت؟', a: 'جلسة يومية قصيرة ومتفرغة بلا هواتف تشمل التحية اللطيفة والاستماع الصادق وطلب رأيه أو الدعاء منه مما يشعره بالتقدير والارتباط.' },
      { q: 'متى يصبح الاستعانة برعاية مهنية مساعدة قرارًا مسؤولًا؟', a: 'عندما تتجاوز الاحتياجات الطبية أو التمريضية طاقة الأسرة أو سلامة الكبير، مع استمرار الزيارة اليومية والاحتواء الأسري الدافئ.' },
    ],
    faqsEn: [
      { q: 'What simple daily habit most lifts an elder wellbeing at home?', a: 'A brief, phone-free daily visit offering warm greeting, genuine listening, and inviting their perspective reinforces worth and connection.' },
      { q: 'When is professional caregiving assistance a responsible choice?', a: 'Whenever medical or nursing demands exceed safe family capacity—paired with steady family visits and ongoing emotional warmth.' },
    ],
    refIds: ['REF-I-001', 'REF-P-015', 'REF-S-001', 'REF-Q-001', 'REF-P-097', 'REF-P-098', 'REF-P-099', 'REF-P-008', 'REF-P-006'],
  },
};
