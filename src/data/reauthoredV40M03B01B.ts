import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M03.B01 (Part B: A05–A08)
 * Flexible quality standard: major (800-1200), subtopic (600-900).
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

export const REAUTHORED_V40_M03_B01_B: Record<string, FullArticleContent> = {
  'M03.B01.C01.S01.A05': {
    articleId: 'M03.B01.C01.S01.A05',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يفسر البوصلة الداخلية التي تحكم خيارات الإنسان وثباته تحت الإغراء والضغط.',
      importanceEn: 'Explains the inner compass steering human choices under pressure and temptation.',
      scopeAr: 'الفرق بين القيمة والمعتقد والرغبة، بنية القيم عبر الثقافات عند شوارتز، الفجوة بين القول والعمل، والتزكية الإسلامية للقيم.',
      scopeEn: 'Values vs. beliefs vs. desires, Schwartz value structure, value-action gaps, and Islamic grounding of enduring virtues.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع رئيسي يرتبط بكل من تكوين الشخصية والسلوك الأخلاقي والقرارات العملية.',
      sizeRationaleEn: 'Major topic linking personality coherence, moral conduct, and everyday decision-making.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'القيم والمعتقدات: نظام التوجيه الخفي في الشخصية',
        headingEn: 'Values and Core Beliefs: The Hidden Guidance System',
        epistemicTag: 'I',
        bodyAr:
          'لا تتحرك الشخصية الإنسانية بدافع الغرائز أو ردود الفعل العابرة فحسب، بل تحكمها شبكة داخلية من المعتقدات والقيم تؤدي دور الخريطة المعيارية التي تقيّم العالم والناس والذات. فالمعتقدات هي ما يعدّه الإنسان صحيحًا أو راجحًا عن الواقع ونفسه والآخرين والغاية من الحياة، بينما القيم هي المبادئ العليا التي يرى أنها تستحق التضحية والالتزام، مثل الصدق والرحمة والعدل والأمانة والحرية والكرامة. وحين تضطرب هذه الشبكة أو يتصادم فيها القول مع الفعل، يعيش المرء توترًا داخليًا مزمنًا يضعف ثقته بنفسه ويحوّل قراراته اليومية إلى استجابات مرتبكة تتبع هوى اللحظة أو ضغط المحيط.\n\nولذلك يميّز التحليل الدقيق بين القيم المعلَنة التي يرددها الشخص أمام الآخرين لأنها محببة اجتماعيًا، وبين القيم العاملة التي تكشف عنها أوقاته وماله وأولوياته حين يشتد التزاحم أو تغيب الرقابة. فقد يرفع المرء شعار العدل والرحمة لكنه يتنازل عنهما أمام أول مصلحة أو خصومة؛ وقد يقتصد في الحديث عن المبادئ بينما يشهد سلوكه الهادئ بالوفاء والأمانة. ومن ثم فإن فحص القيم ليس ترفًا فلسفيًا، بل ضرورة نفسية وأخلاقية لحفظ تماسك الشخصية.',
        bodyEn:
          'Human personality never moves solely by impulse or passing mood; it operates under an inner web of beliefs and values acting as a normative map. Beliefs express what a person holds to be true or likely about reality, self, others, and life’s purpose, whereas values represent higher-order commitments worth sacrifice—honesty, mercy, fairness, stewardship, dignity, and freedom. When this inner system turns contradictory or splits word from deed, chronic inner friction erodes self-respect and leaves daily choices swaying with social pressure or momentary emotion.\n\nCareful analysis therefore distinguishes espoused values—ideals a person speaks about because they sound admirable—from enacted values visible in where time, money, and patience actually go when competing interests collide or nobody is watching. Someone may praise fairness yet abandon it at the first personal loss, while another rarely lectures about virtue yet quietly demonstrates loyalty and integrity. Examining values is thus not abstract philosophy; it is psychological and moral hygiene safeguarding personality coherence.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'cross_cultural_research',
        headingAr: 'بنية القيم عبر الثقافات والعلاقة مع الدافعية والرفاه',
        headingEn: 'Cross-Cultural Value Structure, Motivation, and Well-Being',
        epistemicTag: 'P',
        bodyAr:
          'في أحد أشهر البرامج البحثية المقارنة في علم النفس الاجتماعي، قدّم شالوم شوارتز نموذجًا وصفيًا لبنية القيم الأساسية اختبره عبر عشرين دولة وثقافة، موضحًا أن القيم تنتظم حول محورين متقابلين: الانفتاح على التغيير في مقابل المحافظة على النظام والاستقرار، وتجاوز الذات وخدمة الآخرين في مقابل تعظيم المصالح والمكانة الشخصية. ولا تعني هذه النتيجة الوصفية إلغاء خصوصية المرجعيات الدينية أو الأخلاقية؛ بل تكشف أن التوترات القيمية — مثل التوازن بين الطموح الشخصي والإحسان للآخرين، أو بين الحرية والانتماء — تمثل معضلات إنسانية متكررة في كل مجتمع.\n\nوعلى صعيد الرفاه النفسي، توثّق التحليلات التلوية التي قادها ديتمار وزملاؤه أن الإفراط في جعل القيم المادية والمظهر والمكانة غاية قصوى يرتبط ارتباطًا متسقًا بانخفاض الرضا عن الحياة وارتفاع القلق، بينما تتعزز الصحة النفسية حين تُبنى الأولويات حول النمو الشخصي والروابط الصادقة والمساهمة النافعة. وتؤكد نظرية تقرير المصير لرايان وديسي أن التبني الداخلي الطوعي للقيم — لا الامتثال القهري الخائف من العقاب — هو ما يولّد ثباتًا سلوكيًا هادئًا ويحمي صاحبه من النفاق الاجتماعي والإنهاك.',
        bodyEn:
          'In one of social psychology’s most influential cross-cultural programs, Shalom Schwartz mapped universal motivational value domains across twenty countries, showing how human priorities cluster along two broad axes: openness to change versus conservation, and self-transcendence versus self-enhancement. This descriptive map never flattens distinct religious or ethical traditions; rather, it reveals that tensions—between ambition and generosity, or autonomy and belonging—recur across virtually every human community.\n\nRegarding well-being, meta-analytic evidence compiled by Dittmar and colleagues shows that elevating materialism, image, and status above relational and ethical goods consistently correlates with lower satisfaction and elevated anxiety, whereas prioritizing personal growth, honest bonds, and constructive contribution supports steadier flourishing. Self-determination theory by Ryan and Deci adds that enduring consistency grows from internally endorsed values rather than fear-driven compliance, shielding people from performative hypocrisy and emotional exhaustion.',
        citationIds: ['REF-P-092', 'REF-P-056', 'REF-P-054'],
      },
      {
        key: 'scripture_and_distinction',
        headingAr: 'التأصيل الشرعي للقيم والتمييز بين الوصفي والمعياري',
        headingEn: 'Normative Grounding in Islam and Separating Fact from Value',
        epistemicTag: 'T',
        bodyAr:
          'يُميّز المنهج العلمي في هذه الموسوعة بوضوح تام بين وصف القيم كما يمارسها الناس في الواقع — وهو ميدان علم النفس والاجتماع — وبين تأسيس الحق والخير المعياري — وهو ميدان الوحي والفقه والأخلاق. فالإسلام لا يترك القيم معلقة بهوى الأغلبية أو تغير الموضة الاجتماعية، بل يثبّت أصولًا راسخة تحمي كرامة الإنسان وعقله ودينه وأسرته وماله، ويجمع في ذلك بين تعظيم الصدق والعدل والرحمة وبين نبذ الظلم والرياء والكبر. وقد فصّل الإمام الشاطبي في الموافقات كيف تخدم الأحكام الشرعية حفظ المقاصد الكلية وموازنة المصالح والمفاسد بترتيب عادل يراعي الأولويات. كما أبرز الغزالي خطورة التزاحم الخفي في النية حين يتلبّس العمل الصالح بحب الثناء والمكانة، داعيًا إلى مراجعة البواعث الداخلية بصدق وهدوء.',
        bodyEn:
          'This encyclopedia carefully separates descriptive study of what people actually value—the domain of empirical psychology and sociology—from normative grounding of truth and moral goodness rooted in revelation and ethics. Islamic tradition declines to leave core values drifting with majority mood or market fashion, anchoring enduring pillars protecting dignity, intellect, faith, family, and trust while confronting injustice, arrogance, and deceit. In al-Muwafaqat, al-Shatibi articulated how coherent ethical duties safeguard foundational human goods with disciplined priority-setting, while al-Ghazali warned of subtle drift when outwardly noble acts become entangled with vanity and applause-seeking, calling for quiet sincerity of motive.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-T-005'],
      },
      {
        key: 'practice',
        headingAr: 'تضييق الفجوة بين القيم المعلنة والحياة اليومية',
        headingEn: 'Closing the Gap Between Declared Values and Daily Life',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ البناء القيمي العملي بخطوة بسيطة وصادقة: اختيار ثلاث قيم كبرى فقط واختبارها على جدول الأسبوع الحقيقي وميزانية الوقت والعلاقات. فإذا كانت الأسرة أو الأمانة أو الصحة قيمة عليا، فما الدليل العملي الملموس على ذلك في يومياتي؟ وعند وقوع تعارض مشروع بين قيمتين نبيلتين — كالصدق والرفق مثلًا — تقتضي الحكمة الجمع بينهما بأسلوب صريح ولطيف بدل التضحية بأحدهما. أما التشدد الأعمى الذي يُكره الناس على اعتناق القيم بالقسوة أو التشهير فينتج امتثالًا هشًا ونفورًا باطنًا لا قناعة راسخة.',
        bodyEn:
          'Practical value alignment begins honestly: select three core commitments and check them directly against a real week’s calendar, spending, and attention. If family, honesty, or health truly sits at the center, what visible habit proves it? When two worthy values pull against each other—candor and gentleness, for instance—wisdom seeks truthful kindness rather than sacrificing one entirely. Harsh coercion or public shaming, by contrast, yields brittle outward conformity and inward resentment rather than grounded conviction.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار القيم مجرد شعارات فكرية محفوظة دون قياس أثرها في الوقت والمال والمواقف الصعبة.',
      'استنتاج صواب قيمة أخلاقية من مجرد انتشارها الإحصائي بين الناس.',
      'الظن بأن الخوف والإكراه يبنيان التزامًا قيميًا صادقًا ومستقرًا.',
    ],
    misconceptionsEn: [
      'Treating values as memorized slogans unexamined against time, money, and hard choices.',
      'Assuming a value is morally sound merely because a survey finds it popular.',
      'Believing fear and coercion cultivate sincere, lasting moral commitment.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن أن تتبدل بعض القيم خلال عمر الإنسان؟',
        a: 'نعم؛ تتبدل أولويات الإنسان الفرعية وتنضج رؤيته مع الخبرة والمسؤوليات، مع إمكان بقاء أصوله الأخلاقية الكبرى راسخة ومتماسكة.',
      },
      {
        q: 'لماذا يتعب الإنسان حين يعيش عكس قيمه؟',
        a: 'لأن التناقض المستمر بين القناعة والسلوك يستنزف الطاقة المعرفية، ويغذي الشعور بالذنب أو التشتت، ويضعف الاحترام الداخلي للذات.',
      },
    ],
    faqsEn: [
      {
        q: 'Can personal values shift across a lifetime?',
        a: 'Secondary priorities often mature and reorder with experience and responsibility, while core ethical anchors can remain remarkably steady.',
      },
      {
        q: 'Why does living against one’s values feel exhausting?',
        a: 'Sustained conflict between belief and action drains cognitive energy, fuels lingering guilt or fragmentation, and gradually erodes self-respect.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-054', 'REF-P-056', 'REF-P-092', 'REF-Q-001', 'REF-T-005', 'REF-T-009'],
  },

  'M03.B01.C01.S01.A06': {
    articleId: 'M03.B01.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يشرح الآلية السلوكية الصامتة التي تحوّل الأفعال المتكررة إلى بنية شخصية راسخة.',
      importanceEn: 'Explains the quiet behavioral engine converting repeated actions into stable character.',
      scopeAr: 'علم العادات والتلقائية المرتبطة بالسياق، الأثر التراكمي للأفعال الصغيرة، حدود قوة الإرادة، وبناء العادة في التراث الإسلامي.',
      scopeEn: 'Context-cued automaticity, cumulative effect of small actions, limits of willpower alone, and heritage insights on habit formation.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي عملي واضح الحدود لا يحتاج إطالة إنشائية.',
      sizeRationaleEn: 'Focused practical subtopic centered on habit science and sustainable discipline.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'العادات بوصفها اقتصادًا للجهد الذهني وبنية للسلوك',
        headingEn: 'Habits as Mental Economy and Behavioral Architecture',
        epistemicTag: 'I',
        bodyAr:
          'لو احتاج الإنسان إلى قرار واعٍ متأمل قبل كل تفصيل يومي — كيف يبدأ صباحه، ومتى يتفقد هاتفه، وكيف يرد عند المقاطعة — لانهارت طاقته التنفيذية قبل منتصف النهار. هنا تتدخل العادات بوصفها آلية طبيعية توفر الجهد العقلي عبر تحويل الأفعال المتكررة إلى استجابات شبه تلقائية. وتكتسب العادات خطورتها وقيمتها من أنها تعمل بصمت يومي متراكم؛ فلا تصنع الشخصية في خطب حماسية عارضة، بل في السلاسل اليومية الصغيرة التي ترسّخ الصدق أو المماطلة، والهدوء أو سرعة الانفعال، والبر أو الغفلة.',
        bodyEn:
          'If every small daily choice required fresh conscious debate—how to begin the morning, when to check a phone, or how to answer an interruption—executive energy would collapse before noon. Habits serve as nature’s cognitive economy, shifting repeated actions into low-effort routines. Their power and risk lie precisely in quiet accumulation: character is seldom forged in dramatic resolutions, but in ordinary loops that steadily entrench honesty or delay, patience or reactivity, care or neglect.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'habit_science',
        headingAr: 'السياق المحفّز وحدود الاعتماد على الحماس المجرد',
        headingEn: 'Contextual Cues and Limits of Raw Willpower',
        epistemicTag: 'P',
        bodyAr:
          'أوضحت مراجعة ويندي وود وديفيد نيل حول العادات وواجهة الأهداف أن العادة ليست مجرد هدف يتكرر، بل رابطة تعلمية تتكون بين إشارة سياقية محددة (مكان أو وقت أو حالة انفعالية أو وجود شخص معين) وبين استجابة سلوكية متكررة. وحين ترسخ هذه الرابطة، تنطلق الاستجابة حتى لو خفتت النية الواعية لحظة الإرهاق أو التشتت. وهذا يفسر فشل كثير من خطط التغيير التي تراهن على الحماس المؤقت أو قوة الإرادة المطلقة؛ فكما تشير أبحاث التنظيم الذاتي لدى باومايستر وزملائه، يتأثر ضبط النفس بالإرهاق وتراكم المطالب. لذا ينجح التغيير المستدام بدرجة أكبر حين يعيد الفرد هندسة بيئته: تقليل الاحتكاك أمام العادة النافعة، وزيادة الاحتكاك أمام المشتتات والعادات المؤذية.',
        bodyEn:
          'Wendy Wood and David Neal’s influential analysis of the habit-goal interface clarifies that a habit is not simply a frequently pursued goal, but an associative link tying a recurring contextual cue—a time, location, mood, or preceding action—directly to an automatic response. Once formed, that cue fires the routine even when conscious intent weakens under fatigue or distraction. This clarifies why plans relying purely on bursts of willpower or motivation repeatedly stall: as self-regulation research by Baumeister and colleagues indicates, deliberate control fluctuates with strain and competing demands. Lasting change succeeds far more reliably through environment design—lowering friction around beneficial actions and adding gentle friction around unhelpful loops.',
        citationIds: ['REF-P-085', 'REF-P-055'],
      },
      {
        key: 'scripture_and_heritage',
        headingAr: 'المداومة على القليل وتربية الملكات في التراث',
        headingEn: 'Steady Consistency and Cultivating Dispositions in Heritage',
        epistemicTag: 'T',
        bodyAr:
          'ينسجم هذا الفهم العملي انسجامًا لافتًا مع الأصل النبوي الصحيح الذي يقرر أن أحب الأعمال إلى الله أدومها وإن قلّ، مقدّمًا التدرج المستدام على الاندفاع الموسمي الذي يذبل سريعًا ويورث الإحباط. وفي التحليل الأخلاقي عند مسكويه والغزالي، تكتسب الفضيلة صفة الخُلُق الراسخ حين تُتدرَّب عليها النفس بالعمل المتكرر حتى يزول التكلف الثقيل، فيصبح الصبر أو الكرم أو كفّ اللسان طبعًا ميسورًا. أما معالجة العادات السلبية المقرونة بالهوى، فنبّه إليها ابن الجوزي حين بيّن أن قطع الطرق المبكرة على المحفز أيسر كثيرًا من مقاومة الاندفاع بعد أن يستفحل.',
        bodyEn:
          'This evidence resonates warmly with the authentic Prophetic principle affirming that the most beloved deeds are the most consistent, even if small—favoring sustainable rhythm over brief bursts that collapse into discouragement. Classical ethicists such as Miskawayh and al-Ghazali likewise observed that virtue matures into settled character through steady practice until effort gives way to natural ease. Regarding harmful impulses, Ibn al-Jawzi cautioned that intercepting early triggers proves far simpler than wrestling an entrenched craving at full strength.',
        citationIds: ['REF-S-001', 'REF-T-003', 'REF-T-005', 'REF-T-015'],
      },
      {
        key: 'practice',
        headingAr: 'منهجية عملية هادئة لبناء عادة جديدة أو تفكيك قديمة',
        headingEn: 'A Calm Protocol for Building or Unwinding Habits',
        epistemicTag: 'I',
        bodyAr:
          'لبناء عادة راسخة، اختر سلوكًا واحدًا محددًا، واربطه بمحفز يومي قائم بالفعل مثل لحظة ما بعد صلاة الفجر أو عقب الانتهاء من العمل، واجعله صغيرًا بما يكفي لأدائه حتى في الأيام المرهقة. وعند التعامل مع عادة ضارة، حدد الإشارة التي تسبقها مباشرة ثم استبدلها ببديل آمن يشبع الحاجة الحقيقية — مثل الراحة أو التواصل أو تهدئة التوتر — دون أن يحمل الضرر ذاته. ولا تنس أن الزلة العارضة لا تهدم المشروع؛ فالاستئناف الهادئ في اليوم التالي هو العلامة الحقيقية على نضج الانضباط.',
        bodyEn:
          'To anchor a lasting habit, pick one concrete behavior, attach it to an existing daily cue such as right after morning prayer or finishing work, and size it small enough to survive exhausting days. To unwind an unhelpful habit, notice the preceding cue and insert a safer substitute satisfying the underlying need—rest, connection, or stress relief—without the accompanying harm. Treat an occasional miss as ordinary feedback rather than failure; returning calmly the very next day marks mature discipline.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن العادات تتطلب رقمًا سحريًا ثابتًا مثل واحد وعشرين يومًا لكل شخص ولكل سلوك.',
      'الرهان الكامل على قوة الإرادة دون تعديل المحفزات البيئية المحيطة.',
      'اعتبار الإخفاق ليوم واحد دليلًا على بطلان المحاولة بالكامل.',
    ],
    misconceptionsEn: [
      'Believing every habit magically locks in after a fixed universal number like twenty-one days.',
      'Relying strictly on willpower while leaving tempting cues and friction untouched.',
      'Treating a single missed day as proof the entire effort has failed.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي النية الحسنة لتغيير عادة قديمة؟',
        a: 'النية شرط لازم لكنها غير كافية وحدها؛ يلزم معها رصد المحفز السياقي، وتعديل البيئة، واستبدال السلوك بخطوة صغيرة متكررة.',
      },
      {
        q: 'لماذا ينقلب الحماس المفاجئ أحيانًا إلى انتكاسة؟',
        a: 'لأن البدايات المبالغ فيها ترهق الطاقة الذهنية والجسدية سريعًا، فإذا جاء أسبوع مزدحم انهار الروتين دفعة واحدة وتولد الإحباط.',
      },
    ],
    faqsEn: [
      {
        q: 'Is sincere intention enough to change an old habit?',
        a: 'Intention is essential but rarely sufficient alone; it works best paired with cue awareness, environment adjustments, and small repeatable steps.',
      },
      {
        q: 'Why do intense bursts of motivation often backfire?',
        a: 'Overambitious routines exhaust physical and mental energy quickly, so the first crowded week collapses the entire plan into discouragement.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-055', 'REF-P-085', 'REF-S-001', 'REF-T-003', 'REF-T-005', 'REF-T-015'],
  },

  'M03.B01.C01.S01.A07': {
    articleId: 'M03.B01.C01.S01.A07',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يعالج سؤال «من أنا؟» بوصفه محور تماسك الشخصية أمام التشظي الرقمي وضغوط المقارنة.',
      importanceEn: 'Addresses the core question "Who am I?" amidst social comparison and digital fragmentation.',
      scopeAr: 'أبعاد الهوية الشخصية والاجتماعية، الفروق بين الهوية الراسخة والأدوار العارضة، الكفاءة والانتماء، والمرجعية الإيمانية المتوازنة.',
      scopeEn: 'Personal vs. social identity dimensions, core identity vs. shifting roles, efficacy and belonging, and balanced faith-anchored identity.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يتقاطع مع المراهقة والانتماء وتقدير الذات والصحة النفسية.',
      sizeRationaleEn: 'Major entry bridging adolescence, belonging, self-esteem, and mental well-being.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الهوية الشخصية: خيط المعنى الذي يصل الماضي بالحاضر والمستقبل',
        headingEn: 'Personal Identity: The Thread Connecting Past, Present, and Future',
        epistemicTag: 'I',
        bodyAr:
          'تمثل الهوية الشخصية الإجابة الحيّة والمتماسكة عن سؤال: من أنا وسط تغيّر الظروف والأدوار؟ فهي تختلف عن بطاقة التعريف الرسمية وعن الوصف الجسدي أو الوظيفي العارض؛ إذ تشير إلى ذلك الشعور المتصل بالذات الذي يجمع بين قيم الفرد وذكرياته ومواهبه وانتماءاته وأدواره الأسرية والمجتمعية والتزامه الأخلاقي. وحين تتضح الهوية، يمتلك الإنسان أرضًا ثابتة يتحرك انطلاقًا منها: يستقبل النجاح بتواضع، ويستوعب الإخفاق دون أن يشعر بسحق قيمته كاملة، ويدخل في علاقات متكافئة لا يذوب فيها ليشتري القبول ولا ينعزل فيها خوفًا من النقد.\n\nوفي المقابل تبرز أزمة الهوية اليوم بأشكال متعددة: من ربط قيمة الإنسان بعدد المتابعين أو بالمسمى الوظيفي وحده، إلى التمزق بين عدة صور مصطنعة يتقمصها المرء بحسب كل مجلس ومنصة رقمية، إلى ذوبان الاستقلال الشخصي داخل التوقعات الأسرية أو القبلية أو الأيديولوجية المغلقة. ومن ثم فإن فهم الهوية بعمق ضرورة لحماية الاتزان النفسي في عصر السيولة والصور العابرة.',
        bodyEn:
          'Personal identity represents a living, coherent answer to the question of who one is across shifting seasons and roles. Far deeper than a legal card, job title, or outward appearance, it reflects an ongoing sense of selfhood weaving together personal values, memories, abilities, cultural and family roots, and moral commitments. Clear identity gives a person steady ground: meeting success with humility, absorbing setbacks without feeling worthless, and entering relationships without dissolving oneself to purchase approval or retreating in fear of criticism.\n\nContemporary identity strain shows up in recognizable forms—anchoring self-worth exclusively in follower counts or job prestige, splintering across curated personas tailored to different audiences, or losing personal conscience inside rigid family, tribal, or ideological demands. Understanding identity calmly is therefore essential to psychological equilibrium in an era of constant performance and comparison.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychological_science',
        headingAr: 'الحاجة إلى الانتماء والكفاءة الذاتية والهوية النامية',
        headingEn: 'Belonging, Self-Efficacy, and Developing Identity in Research',
        epistemicTag: 'P',
        bodyAr:
          'تكشف الأدبيات النفسية أن الهوية السوية تنمو في التفاعل المتوازن بين حاجتين متكاملتين: حاجة الانتماء والتقدير الاجتماعي التي وثّق باومايستر وليري مركزيتها بوصفها دافعًا إنسانيًا أصيلًا لا يغني عنه الاستقلال الفردي المفرط، وحاجة الاستقلال والكفاءة الذاتية التي أوضح ألبرت باندورا دورها في ثقة الإنسان بقدرته على الفعل والتأثير ومواجهة التحديات. فإذا طغى الانتماء بلا حدود تحوّل إلى تبعية خائفة تفقد الفرد صوته وضميره، وإذا طغت الفردانية المعزولة تحوّلت إلى وحدة موجعة وهشاشة نفسية. كما يشير ليري وزملاؤه في فرضية مقياس العلاقات إلى حساسية تقدير الذات لرسائل القبول والرفض، مما يبرز أهمية بناء قاعدة هوية أوسع من حكم لحظة عابرة. وتثبت الدراسات الطولية للنمو أن الهوية لا تكتمل دفعة واحدة عند نهاية المراهقة، بل تمر بمراجعات وتصحيحات ناضجة مع انتقالات العمل والزواج والأبوة وفقدان الأحبة.',
        bodyEn:
          'Psychological research shows healthy identity matures at the balance point between two vital needs: belonging and relational care—documented by Baumeister and Leary as a fundamental human motive—and personal competence and agency, illuminated by Albert Bandura’s work on self-efficacy. When belonging overwhelms boundaries, it slides into anxious conformity silencing conscience; when isolated individualism dominates, it hardens into loneliness and fragility. Leary and colleagues’ sociometer perspective further highlights how sharply self-esteem registers cues of acceptance and rejection, underscoring why identity needs roots sturdier than passing approval. Longitudinal scholarship confirms identity is never finished at the close of adolescence; it deepens and recalibrates through work, partnership, parenthood, and loss.',
        citationIds: ['REF-P-065', 'REF-P-087', 'REF-P-077', 'REF-P-090'],
      },
      {
        key: 'islamic_perspective',
        headingAr: 'ثبات الجوهر وتعدد الأدوار في الوعي الإيماني',
        headingEn: 'Steady Core and Plural Roles in Islamic Consciousness',
        epistemicTag: 'T',
        bodyAr:
          'يعالج المنظور القرآني سؤال الهوية بترتيب بالغ السمو يحرّر الإنسان من التبعية المطلقة للألقاب والأعراف الفانية؛ فجوهر كرامة الإنسان ثابت من حيث خلقه ومسؤوليته واستخلافه، وأدواره الدنيوية من مال أو منصب أو نسب أمانات مؤقتة يُختبر فيها ولا تعرّف قيمته الوجودية النهائية. وهذا الفهم يمنح النفس مرونة عالية في الأزمات؛ فمن خسر وظيفته أو مكانته المادية لم يخسر نفسه ولا رسالته ولا كرامته. كما يؤصل القرآن مبدأ التعارف المتكافئ بين الشعوب والقبائل، ليؤكد أن الانتماء الثقافي والأسري مصدر غنى وتكامل لا جدار إقصاء واستعلاء. وفي التراث التزكوي، يحث الغزالي على تمييز جوهر القلب والنية عن القشرة الظاهرة التي يراها الناس، محذرًا من ضياع الهوية في مطاردة الوجاهة والقبول العابر.',
        bodyEn:
          'Quranic consciousness grounds identity above fragile titles, wealth, or status: human dignity rests enduringly on creation, moral responsibility, and stewardship, while worldly offices and possessions remain temporary trusts rather than a person’s final worth. This anchor fosters deep resilience during transitions—losing a role or income does not erase one’s humanity or purpose. Furthermore, the Quranic ethos of mutual acquaintance across peoples and cultures treats heritage and family identity as sources of enrichment and responsibility rather than walls of arrogance or exclusion. In classical ethics, al-Ghazali urged distinguishing sincere inner character from the outer shell built for public applause, warning against losing oneself while chasing fleeting prestige.',
        citationIds: ['REF-Q-001', 'REF-T-005'],
      },
      {
        key: 'practice',
        headingAr: 'ممارسات هادئة لترسيخ هوية متزنة',
        headingEn: 'Grounded Practices for Sustaining Balanced Identity',
        epistemicTag: 'I',
        bodyAr:
          'من أصدق التمارين لحماية الهوية أن يوسّع الإنسان دوائر تعريفه لنفسه بحيث لا تقف كلها على عمود واحد هش كالعمل وحده أو مظهر الجسد وحده أو رأي شخص بعينه؛ بل تتكامل فيها صلته الإيمانية، وعلاقاته الصادقة، ومهاراته النافعة، ومسؤوليته الأخلاقية. كما يفيد التمييز الدائم بين الخطأ في فعلٍ معين وبين وصم الذات كلها بالعجز، وبين احترام الوالدين والثقافة وبين القبول الواعي بما ينسجم مع العدل والحق. فالهوية الناضجة ليست قناعًا جامدًا يُدافع عنه بالعداء، بل شجرة حية لها جذور راسخة وأغصان مرنة تنمو مع الزمان.',
        bodyEn:
          'A dependable safeguard for identity is broadening the pillars supporting self-definition so life does not rest on a single fragile column—work alone, appearance alone, or one person’s approval—but weaves together spiritual grounding, honest relationships, useful skills, and moral stewardship. Equally stabilizing is separating a specific mistake from condemning one’s entire worth, and honoring parents and culture with discerning fidelity to truth and justice. Mature identity is never a rigid mask defended through hostility, but a living tree with deep roots and flexible branches.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'ربط كامل قيمة الذات بالمسمى الوظيفي أو الثروة أو الشهرة الرقمية.',
      'تصور الهوية القوية بوصفها انغلاقًا وعداءً للاختلاف بدل وضوح المبادئ مع حسن التعامل.',
      'اعتبار إعادة تقييم الأهداف والاختيارات في الرشد دليلًا على الضياع وضعف الشخصية.',
    ],
    misconceptionsEn: [
      'Equating full human worth with job titles, wealth, or online attention.',
      'Confusing strong identity with hostility toward difference rather than principled openness.',
      'Treating thoughtful reassessment of goals during adulthood as weakness or being lost.',
    ],
    faqsAr: [
      {
        q: 'هل تتعارض الهوية الشخصية المستقلة مع بر الوالدين والانتماء للأسرة؟',
        a: 'لا تتعارض؛ فالنضج يحفظ المودة والاحترام والوفاء للأسرة، وفي الوقت نفسه يتيح للفرد تحمّل مسؤولية قراراته واختياراته الأخلاقية دون ذوبان أو قطيعة.',
      },
      {
        q: 'ماذا أفعل إذا شعرت بأنني فقدت هويتي بعد تغير كبير في حياتي؟',
        a: 'ابدأ بفصل الدور المنتهي عن قيمتك الكلية، وأعد تثبيت ثلاث ممارسات يومية تعبر عن قيمك وعلاقاتك ومهاراتك، واطلب حوارًا مساندًا أو استشارة مختصة إذا طال الشعور بالضياع.',
      },
    ],
    faqsEn: [
      {
        q: 'Does personal identity conflict with honoring parents and family?',
        a: 'Not at all. Healthy maturity unites warmth, respect, and loyalty with honest personal responsibility—avoiding both enmeshed erasure and harsh alienation.',
      },
      {
        q: 'What helps when identity feels shaken after a major transition?',
        a: 'Separate the ended role from overall worth, restore three daily routines reflecting core values and relationships, and seek supportive counsel if disorientation lingers.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-065', 'REF-P-077', 'REF-P-087', 'REF-P-090', 'REF-Q-001', 'REF-T-005'],
  },

  'M03.B01.C01.S01.A08': {
    articleId: 'M03.B01.C01.S01.A08',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يؤصل ثقافة احترام التنوع البشري الطبيعي ومكافحة القوالب والمقارنات الجائرة.',
      importanceEn: 'Grounds respectful literacy of normal human variation against rigid comparisons.',
      scopeAr: 'الفروق في الطباع والقدرات وإيقاعات التعلم، فرضية التشابه والتباين، تجنب المقارنة السامة، والتوظيف التربوي والاجتماعي العادل.',
      scopeEn: 'Variation in temperament, pace, and strengths; similarity vs. variance nuance; avoiding unfair comparison; fair educational and social stewardship.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي محدد النطاق يركز على التنوع الطبيعي في الشخصية والقدرات.',
      sizeRationaleEn: 'Focused subtopic detailing normal variation in personality, pace, and capacities.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الفروق الفردية: سنة كونية لا عيبًا يحتاج إلى محو',
        headingEn: 'Individual Differences: A Natural Pattern, Not a Flaw to Erase',
        epistemicTag: 'I',
        bodyAr:
          'يتفاوت البشر بصورة طبيعية واسعة في سرعة التفكير وتراكم التركيز، وحرارة الانفعال، والحاجة إلى العزلة أو الصحبة، ودرجة المخاطرة أو التحفظ، والقدرات اللغوية والحركية والفنية والعملية. وحين تغفل الأسرة أو المدرسة أو بيئة العمل هذه الحقيقة البسيطة، يتحول كل إيقاع مختلف إلى تهمة جاهزة: فالطفل المتأمل يُوصم بالبطء، والطالب الحركي يُتَّهم بالإزعاج، والشخص الهادئ يُساء فهمه بالبرود أو الضعف. وهدف فهم الفروق الفردية هو إقامة عدالة هادئة تعترف بتعدد صور الكمال البشري وتفرّق بين الاختلاف المشروع وبين القصور أو الأذى الذي يستدعي المعالجة.',
        bodyEn:
          'Human beings vary naturally across processing speed, attention rhythm, emotional sensitivity, appetite for solitude or company, caution or boldness, and verbal, practical, or artistic strengths. When homes, schools, or workplaces overlook that simple fact, every unfamiliar rhythm becomes a complaint: the reflective child is called slow, the energetic student disruptive, and the quiet colleague aloof. Understanding individual differences builds calm fairness—honoring varied expressions of strength while distinguishing harmless variation from real impairment or harm requiring support.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'empirical_foundation',
        headingAr: 'الدليل القياسي وحذر العلم من التعميمات الفئوية الحادة',
        headingEn: 'Psychometric Evidence and Caution Against Rigid Stereotypes',
        epistemicTag: 'P',
        bodyAr:
          'يعتمد قياس الفروق الفردية في علم النفس الحديث على أبعاد متصلة وتوزيعات إحصائية متداخلة، كما يظهر في نموذج السمات الخمس الكبرى لدى ماكراي وكوستا. وتتجلى أهمية الدقة الإحصائية أيضًا في مراجعة جانيت شيبلي هايد للتحليلات التلوية حول الفروق بين الجنسين؛ إذ أوضحت أن التباين داخل كل فئة يكون في معظم الصفات النفسية أكبر بكثير من الفروق المتوسطة بين الفئتين، مما يثبت بطلان الأحكام الجاهزة المبنية على الجنس أو العمر أو الخلفية الثقافية وحدها. كما يذكّرنا توركهايمر بتشابك العوامل الوراثية والبيئية والفردية، فلا يوجد نمط واحد يصلح قالبًا معياريًا يُقاس عليه جميع البشر.',
        bodyEn:
          'Modern psychometric research studies individual differences through continuous dimensions and overlapping distributions, exemplified by McCrae and Costa’s five-factor trait framework. Janet Shibley Hyde’s landmark meta-analytic synthesis on gender similarities powerfully illustrates the same statistical lesson: variation within a group routinely dwarfs average gaps between groups, exposing the weakness of broad stereotypes based solely on gender, age, or background. Paired with Turkheimer’s analysis of intertwined genetic and environmental influences, the evidence firmly opposes forcing diverse human minds into a single normative mold.',
        citationIds: ['REF-P-086', 'REF-P-029', 'REF-P-091'],
      },
      {
        key: 'heritage_and_fairness',
        headingAr: 'التكامل البشري وتفاوت الطاقات في المنظور الإسلامي',
        headingEn: 'Human Complementarity and Varied Capacities in Islamic Thought',
        epistemicTag: 'T',
        bodyAr:
          'يقدّم القرآن الكريم التفاوت في المواهب والأرزاق والألسنة والألوان بوصفه آية للتكامل والتعارف والاختبار العادل، لا أساسًا للاستعلاء أو السخرية؛ فكل نفس لا تُكلَّف إلا وسعها، ولكل إنسان مدخل نفع يبرع فيه ويتقنه. وقد ربط الشاطبي تكاليف الشريعة ومشاقها بمراعاة اختلاف الوسع والقدرة عند الأفراد منعًا للحرج والضرر، في حين أبرز ابن خلدون في المقدمة حاجة العمران البشري إلى تعدد الصناعات والملكات ليكمل كل فرد نقص صاحبه. وهذا الفهم يصوغ مجتمعًا رحيمًا يضع الكفاءة والأمانة فوق التنميط السطحي.',
        bodyEn:
          'Quranic teaching presents variation in gifts, tongues, temperaments, and means as a sign inviting complementarity, mutual acquaintance, and fair stewardship—never arrogance or mockery. No soul is burdened beyond its capacity, and different people excel along different avenues of service. Al-Shatibi anchored legal and ethical balance in respecting individual capacity to prevent undue hardship, while Ibn Khaldun highlighted how flourishing societies rely on diverse crafts and aptitudes completing one another. Together these principles nurture a humane society placing trust and competence above shallow stereotyping.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-T-014'],
      },
      {
        key: 'practice',
        headingAr: 'تطبيق الفروق الفردية في البيت والمدرسة والعمل',
        headingEn: 'Applying Individual Differences Wisely at Home, School, and Work',
        epistemicTag: 'I',
        bodyAr:
          'في الأسرة، يعني احترام الفروق الفردية التوقف عن مقارنة الأخوة ببعضهم أو مطالبة الجميع بالشغف الدراسي والاجتماعي نفسه، بل توفير معايير خلقية مشتركة مع طرق تشجيع مخصصة لكل طبع. وفي العمل والتعليم، يعني الجمع بين المعايير العادلة للجودة وبين تنويع أساليب الشرح وأدوات الإنتاج والتواصل، حتى يجد المتعمق الهادئ والمتفاعل المبادر مساحة متوازنة للعطاء.',
        bodyEn:
          'Inside the family, honoring individual differences ends sibling comparisons and uniform expectations, upholding shared ethical standards while tailoring encouragement to each child’s pace and strengths. In schools and workplaces, it unites fair quality standards with flexible instruction and collaboration styles so reflective thinkers and energetic initiators can each contribute without being penalized for style.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن العدل يعني معاملة جميع الأفراد بنسخة أسلوبية واحدة متطابقة.',
      'تفسير التفاوت الفردي على أنه تراتب في الكرامة الإنسانية أو القيمة الأخلاقية.',
      'بناء أحكام قاطعة على فرد بناءً على متوسط إحصائي لجماعة ينتمي إليها.',
    ],
    misconceptionsEn: [
      'Assuming fairness means giving everyone identical style and pacing regardless of need.',
      'Reading differences in aptitude or pace as ranking human dignity or moral worth.',
      'Judging an individual strictly by a group average despite wide within-group overlap.',
    ],
    faqsAr: [
      {
        q: 'هل احترام الفروق الفردية يلغي التوجيه والانضباط؟',
        a: 'لا؛ تبقى المبادئ الأخلاقية والمسؤولية والاحترام مشتركة للجميع، بينما يختلف أسلوب الإرشاد وسرعة التدرج وطريقة التعبير عن القدرة.',
      },
      {
        q: 'كيف أميز بين فرق فردي طبيعي وصعوبة تستدعي تقييمًا مختصًا؟',
        a: 'إذا ترافق الفارق مع تعثر وظيفي واضح ومستمر في التعلم أو التواصل أو الحياة اليومية رغم الدعم المناسب، فالتقييم المهني الهادئ هو الخطوة الحكيمة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does respecting differences remove shared discipline and standards?',
        a: 'No. Core ethics, respect, and accountability remain shared for everyone, while coaching methods, pacing, and communication channels adapt thoughtfully.',
      },
      {
        q: 'How do we distinguish normal variation from a difficulty needing evaluation?',
        a: 'When a difference consistently impairs learning, communication, or daily functioning despite steady support, calm specialist assessment is the wise next step.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-029', 'REF-P-086', 'REF-P-091', 'REF-Q-001', 'REF-T-009', 'REF-T-014'],
  },
};
