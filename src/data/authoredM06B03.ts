import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 28 — Volume VI, Book 3 (M06.B03): مسارات التعامل مع المشكلات النفسية
 * (Practical Coping Pathways) — 9/9 internally published
 *
 * All 9 immutable topics discovered from the live M06 structure:
 *   Chapter 1 (M06.B03.C01.S01 — مباحث مسارات التعامل مع المشكلات النفسية — 9 applied entries):
 *     - M06.B03.C01.S01.A01 — التعامل مع القلق (Navigating Anxiety)
 *     - M06.B03.C01.S01.A02 — التعامل مع الحزن (Navigating Sadness)
 *     - M06.B03.C01.S01.A03 — التعامل مع الغضب (Managing Anger) [ELEVATED]
 *     - M06.B03.C01.S01.A04 — التعامل مع الوسواس (Navigating OCD & Intrusions) [ELEVATED]
 *     - M06.B03.C01.S01.A05 — التعامل مع الخوف (Working Through Fear) [ELEVATED]
 *     - M06.B03.C01.S01.A06 — التعامل مع الصدمات (Trauma Recovery) [HIGH SENSITIVITY]
 *     - M06.B03.C01.S01.A07 — التعامل مع الفقد (Healing After Loss)
 *     - M06.B03.C01.S01.A08 — التعافي من الإدمان (Addiction Recovery) [HIGH SENSITIVITY]
 *     - M06.B03.C01.S01.A09 — الوقاية من الانتكاس (Relapse Prevention) [ELEVATED]
 *
 * Editorial, epistemic & safety invariants:
 *   - Uses approved bulletsAr / bulletsEn field names only.
 *   - Pure Arabic prose (Arabic-Indic numerals, zero Latin letters/acronyms, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic characters, zero raw IDs/epistemic tags).
 *   - Strict citationIds ⊆ refIds ⊆ REFERENCES_DB; zero REF-T-006; zero uncited extra refs.
 *   - Zero medication doses/changes, zero DIY severe exposure, zero forced trauma recounting,
 *     zero unsafe unsupervised detox instructions, zero cure guarantees, zero graphic self-harm details.
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M06_B03: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 1. M06.B03.C01.S01.A01 — التعامل مع القلق
  // ---------------------------------------------------------------------------
  'M06.B03.C01.S01.A01': {
    articleId: 'M06.B03.C01.S01.A01',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-007'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة والعشرين (مدخل تطبيقي): يقدّم مسارًا عمليًا متدرجًا للتعامل مع القلق اليومي ويضع حدًا فاصلًا واضحًا بين التوتر الطبيعي وبين اضطرابات القلق التي تستدعي تقييمًا نفسيًا أو طبيًا مختصًا، مع الإحالة إلى تأصيل القلق والمدارس العلاجية في الكتب السابقة دون تكرار.',
    editorialNoteEn:
      'Phase 28 authoring (applied entry): outlines stepped, educational coping skills for everyday anxiety while demarcating clinical thresholds requiring licensed evaluation, cross-referencing prior disorder and therapy-school chapters without duplication.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية والطبية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical, medical, Sharia, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية وطبية بشرية لضبط مؤشرات الإحالة الخاصة بأعراض القلق الجسدية واستبعاد الأسباب العضوية',
      'مطابقة أرقام الصفحات الورقية لكتاب مصالح الأبدان والأنفس لأبي زيد البلخي (مصنَّف قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Independent human clinical and medical review of referral indicators ruling out somatic causes of anxiety symptoms',
      'Manual print-page verification for al-Balkhi’s Masalih al-Abdan wa al-Anfus (partially verified reference)',
    ],
    sections: [
      {
        key: 'anxiety_daily_vs_clinical',
        headingAr: 'تمييز القلق الطبيعي عن الاضطراب الذي يستدعي تقييمًا',
        headingEn: 'Distinguishing Everyday Anxiety from Clinical Thresholds',
        epistemicTag: 'P',
        bodyAr:
          'يؤدي القلق العابر وظيفة تنبيه طبيعية تساعد الإنسان على الاستعداد لقرار مهم أو تجنّب خطر حقيقي، غير أنه يتحول إلى مشكلة سريرية حين يصبح مستمرًا ومتصاعدًا ويعطّل النوم والعمل والعلاقات والعبادة. وتؤكد المعايير التصنيفية العالمية المعاصرة ضرورة فحص المدة الزمنية وشدة الضيق ودرجة تعطّل الوظيفة اليومية، إلى جانب استبعاد الأسباب العضوية مثل اضطرابات الغدة الدرقية أو القلب أو نقص النوم الشديد أو أثر المنبّهات وبعض الأدوية.\n\nولا يُعدّ استمرار القلق دليلًا على ضعف الإيمان أو هشاشة الشخصية؛ بل قد يتداخل الاستعداد الحيوي والضغوط المزمنة وخبرات الحياة. كما يرفض هذا المسار استخدام التثقيف العام لتشخيص القارئ لنفسه أو لإعطاء وصفات دوائية، ويحيل من تتشابه لديه الأعراض المنهكة إلى طبيب أو مختص نفسي مرخَّص.',
        bodyEn:
          'Passing anxiety serves a protective function, helping a person prepare for genuine responsibilities or respond to real danger. It crosses into clinical territory when worry becomes persistent, excessive, hard to control, and disruptive to sleep, work, relationships, or daily routines. Contemporary diagnostic manuals evaluate duration, distress, and functional impairment alongside medical rule-outs such as thyroid conditions, cardiac issues, severe sleep deprivation, caffeine overuse, or medication side effects.\n\nLingering anxiety never proves weak faith or flawed character; biological vulnerability, chronic stress, and life adversity routinely interact. Educational reading never serves as self-diagnosis or a substitute for physician assessment when symptoms persist.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'anxiety_stepped_grounding',
        headingAr: 'مسارات التهدئة اليومية وتفكيك دوامة التوقّعات',
        headingEn: 'Grounding Skills and Stepping Out of Worry Loops',
        epistemicTag: 'P',
        bodyAr:
          'عندما تتسارع نبضات القلب والأفكار، تفيد مهارات التهدئة الجسدية والمعرفية البسيطة في خفض حدة الاستثارة اللحظية دون ادّعاء أنها تعالج اضطرابًا مزمنًا بمفردها. وقد التفت أبو زيد البلخي في تراثه الطبي النفسي المبكر إلى أهمية كسر حلقات الجزع عبر صرف الذهن إلى ما يهدّئه وترشيد التوقعات المتسرِّعة، بينما توثّق المراجعات العلمية المعاصرة فاعلية التدريب المعرفي السلوكي في تعليم المريض رصد التهويل والتمييز بين الاحتمال واليقين.\n\nويمارس الإنسان ذلك بوقفة صادقة تحفظ كرامته دون جلد ذات: تهدئة وتيرة التنفس ببطء مريح دون حبس قسري مؤلم، وتسمية القلق كشعور عابر لا نبوءة مؤكَّدة، وتخصيص وقت قصير للنظر العملي في المشكلة القابلة للحل بدل اجترارها ليلًا، وتنظيم النوم والحركة والغذاء وتقليل المنبهات بالتدريج.',
        bodyEn:
          'When thoughts and heartbeats race, calm body-based and cognitive strategies can dial down acute arousal—though they are not presented here as standalone cures for chronic anxiety disorders. Early scholar Abu Zayd al-Balkhi observed the value of interrupting anxious agitation with steadying counter-thoughts, while modern meta-analytic reviews document strong empirical support for structured cognitive-behavioral skills that separate genuine risk from catastrophic forecasting.\n\nPractically, steady self-care starts gently without self-blame: slowing exhalations comfortably without forceful breath-holding, naming worry as a mental signal rather than a guaranteed prophecy, setting aside brief daytime problem-solving windows instead of late-night rumination, and tending to sleep, gentle movement, balanced meals, and moderate stimulant intake.',
        bulletsAr: [
          'تمييز القلق من خطر حقيقي يحتاج خطوة عملية وحماية، عن القلق الافتراضي المتكرر الذي يتغذّى بالتجنّب.',
          'حفظ روتين نوم وطعام وحركة معتدل وتقليل التعرّض المستمر للأخبار المقلقة قبل النوم.',
          'استبدال محاولة «منع الفكرة بالقوة» بتأجيلها الهادئ والعودة إلى نشاط واضح ومفيد.',
        ],
        bulletsEn: [
          'Separating practical concern over real hazards from repetitive hypothetical worry fed by avoidance.',
          'Protecting consistent sleep, movement, and lower screen or news exposure before rest.',
          'Replacing forceful thought suppression with calm redirection toward one concrete, manageable task.',
        ],
        citationIds: ['REF-P-024', 'REF-T-002'],
      },
      {
        key: 'anxiety_faith_and_dignity',
        headingAr: 'الدعاء والسكينة الإيمانية بوصفهما سندًا لا بديلًا',
        headingEn: 'Faith Practices as Supportive Ground, Never Clinical Replacement',
        epistemicTag: 'Q',
        bodyAr:
          'يُذكّر القرآن الكريم بأن الاطمئنان القلبي يقترن بذكر الله وتفويض الأمر إليه بعد الأخذ بالأسباب، غير أن تحويل هذا المعنى الجليل إلى لوم للمريض القلق بقول «لو كان إيمانك قويًا لما قلقت» خطأ أخلاقي ومهني. فالعافية النفسية تُصان حين يجمع الإنسان بشجاعة مسؤولة بين السكينة الإيمانية والدعم الأسري المريح والتقييم السريري عند الحاجة، دون اختزال قيمته في أعراضه أو تردده.',
        bodyEn:
          'The Quran links steadiness of heart to remembrance of God and humble reliance alongside wise effort. Turning that mercy into an accusation—“if your faith were stronger, you would not feel anxious”—harms sufferers and violates compassion. Responsible courage joins spiritual comfort, steady human support, and licensed clinical care whenever anxiety limits daily life.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'anxiety_referral_and_red_flags',
        headingAr: 'متى تُطلَب المساعدة المتخصصة وعلامات الخطر العاجلة؟',
        headingEn: 'When to Seek Professional Care and Urgent Warning Signs',
        epistemicTag: 'P',
        bodyAr:
          'يستلزم الأمر مراجعة مختص نفسي أو طبيب حين يستمر القلق معظم الأيام لأسابيع متواصلة، أو يمنع النوم والعمل والدراسة، أو يفرض تجنّبًا متزايدًا للأماكن والواجبات، أو يتكرر في صورة نوبات هلع مفاجئة ومخيفة. أما الأعراض الجسدية الحادة غير المفسَّرة مثل ألم الصدر الشديد أو ضيق التنفس المفاجئ فتستدعي تقييمًا طبيًا عاجلًا دون افتراض أنها «مجرد توتر». كما توجب أي أفكار لإيذاء النفس أو فقدان الرغبة في الحياة التواصل الفوري مع خدمات الطوارئ أو شخص موثوق للوصول إلى رعاية آمنة.',
        bodyEn:
          'Professional assessment is warranted when worry dominates most days for weeks, severely disrupts sleep or work, triggers expanding avoidance, or produces recurring panic surges. Sudden unexplained physical symptoms—such as chest pain or acute shortness of breath—require urgent medical evaluation rather than being dismissed as “just stress.” Any thoughts of self-harm or wanting to give up on life require immediate contact with emergency services or a trusted person who can arrange safe care.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-024'],
      },
    ],
    faqsAr: [
      {
        q: 'هل تكفي تمارين التنفس وحدها لعلاج اضطراب القلق العام أو الهلع؟',
        a: 'تساعد تمارين التنفس والتهدئة في تخفيف التوتر اللحظي، لكنها لا تُعد علاجًا كافيًا بمفردها للاضطرابات المزمنة أو الشديدة التي تستفيد عادةً من خطة علاجية متخصصة قد تشمل العلاج النفسي أو التقييم الطبي الدوائي.',
      },
      {
        q: 'متى يجب إجراء فحص طبي قبل الاكتفاء بالعلاج النفسي للقلق؟',
        a: 'يُفضَّل الفحص الطبي المبكر متى ظهرت أعراض جسدية جديدة أو متسارعة كالخفقان أو الدوار أو تغير الوزن أو اضطراب النوم الشديد، لاستبعاد الأسباب العضوية القابلة للمعالجة.',
      },
    ],
    faqsEn: [
      {
        q: 'Are breathing exercises enough to cure generalized anxiety or panic disorder?',
        a: 'Breathing and grounding ease short-term arousal, yet moderate-to-severe or chronic anxiety disorders typically require structured professional therapy and, where medically indicated, physician evaluation.',
      },
      {
        q: 'When should a medical checkup come alongside psychological support?',
        a: 'A medical review is prudent whenever new or intense physical signs appear—palpitations, dizziness, unexplained weight shifts, or persistent insomnia—to rule out treatable physical causes.',
      },
    ],
    misconceptionsAr: [
      'اعتبار القلق المزمن دليلًا على ضعف التوكل أو نقص الإيمان أو خطأ أخلاقي خفي.',
      'تأجيل زيارة المختص والاعتماد فقط على نصائح القراءة السريعة أو إيقاف دواء موصوف عند أول تحسّن.',
    ],
    misconceptionsEn: [
      'Assuming chronic anxiety proves weak faith, poor trust in God, or hidden moral failure.',
      'Relying strictly on self-help articles while delaying assessment, or stopping prescribed medication without medical guidance.',
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-024', 'REF-T-002', 'REF-Q-001'],
  },

  // ---------------------------------------------------------------------------
  // 2. M06.B03.C01.S01.A02 — التعامل مع الحزن
  // ---------------------------------------------------------------------------
  'M06.B03.C01.S01.A02': {
    articleId: 'M06.B03.C01.S01.A02',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة والعشرين (مدخل تطبيقي): يركز على التعامل المتزن مع الحزن الإنساني الطبيعي ويحذر من «الإيجابية السامة»، مع الفصل الدقيق عن الاكتئاب السريري والفقد الخاص المحالَين إلى موضوعاتهما المخصّصة دون تكرار.',
    editorialNoteEn:
      'Phase 28 authoring (applied entry): addresses constructive coping with natural human sadness while countering toxic positivity and marking clinical thresholds distinguishing sadness from major depression or bereavement-specific care.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical, Sharia, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية بشرية لتدقيق مؤشرات التفريق بين الحزن الممتد والاكتئاب السريري وإشارات الإحالة العاجلة',
    ],
    openVerificationItemsEn: [
      'Independent human clinical review of differentiation thresholds between prolonged sadness and major depressive episodes',
    ],
    sections: [
      {
        key: 'honoring_natural_sadness',
        headingAr: 'الاعتراف بالحزن الإنساني المشروع ورفض القسوة المقنَّعة بالتفاؤل',
        headingEn: 'Honoring Natural Sadness and Rejecting Forced Cheerfulness',
        epistemicTag: 'Q',
        bodyAr:
          'الحزن استجابة بشرية طبيعية للخيبة والفراق والأذى والرحمة تجاه آلام الناس، وليس عيبًا ينبغي إخفاؤه أو سحقُه بشعارات تفاؤل قسرية. وفي القرآن الكريم يتحدّث يعقوب عليه السلام عن بَثّ حزنه إلى الله دون أن يُذمَّ على صدق ألمه، وهو ما يعكس توازنًا إنسانيًا كريمًا يحفظ للقلب حقّه في الشعور دون انزلاق إلى اليأس القاطع للأمل أو إنكار النعم.\n\nوتؤذي مطالبة الحزين بابتسامة فورية أو تذكيره بجفاء بأن «غيرك في مصيبة أكبر» علاقته بمشاعره وتزيده عزلة وذنبًا، بينما يبدأ المسار الصحي بتسمية الألم بهدوء وتقبّل أن استعادة التوازن تحتاج وقتًا ورحمة.',
        bodyEn:
          'Sadness is a natural human response to disappointment, hardship, and empathy—not a defect to suppress beneath forced cheerfulness. In the Quran, Prophet Jacob voices his sorrow openly to God without moral condemnation, modeling dignified grief that honors real pain without extinguishing hope.\n\nPressuring someone to smile immediately or lecturing them that “others have it worse” deepens shame and isolation. Constructive care begins by acknowledging pain truthfully and allowing recovery to unfold at a humane pace.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'sadness_gentle_routines',
        headingAr: 'حفظ الإيقاع اليومي اللطيف وطلب المؤازرة الإنسانية',
        headingEn: 'Preserving Gentle Routines and Leaning on Supportive Community',
        epistemicTag: 'P',
        bodyAr:
          'حين يثقل الحزن، يغري الألم بالانسحاب الكامل من الحركة والنوم المنتظم والطعام والتواصل، وهو ما يضاعف الإرهاق الجسدي والعزلة. وتوضح الأدلة المعرفية السلوكية والعلاج النفسي الداعم أن الحفاظ على حدّ أدنى واقعي من الروتين اليومي—مثل وجبات خفيفة منتظمة، وضوء النهار، ومهمة قصيرة ميسورة، وحديث صادق مع شخص موثوق—يعمل كشبكة أمان تحمي النفس دون الضغط عليها بإنجازات ثقيلة.\n\nولكن ينبغي حفظ الحدّ الفاصل بوضوح: المؤازرة الأسرية والرفقة الطيبة ركيزة إنسانية ثمينة تخفف الوحشة، غير أنها لا تُغني عن المختص النفسي أو الطبيب إذا انقلبت الحالة إلى اكتئاب سريري يعوق القدرة على النهوض بالحياة اليومية.',
        bodyEn:
          'Heavy sadness tempts people to withdraw completely from daylight, regular meals, rest, and contact—gradually magnifying exhaustion. Evidence from supportive psychotherapy and cognitive-behavioral research highlights how a gentle, minimal routine—steady nourishment, brief walks, manageable daily tasks, and candid conversation with a trusted confidant—protects stability without demanding heroic productivity.\n\nClear boundaries remain vital: warm family presence and friendship offer genuine comfort, yet they never substitute for licensed clinical or medical evaluation if sadness deepens into major depression.',
        bulletsAr: [
          'السماح بمساحة محدودة للحديث الصادق عن الحزن دون انحباس دائم في الاجترار واللوم.',
          'تجزئة المسؤوليات اليومية إلى خطوات صغيرة ميسورة بدل الحكم القاسي على انخفاض الطاقة المؤقت.',
          'التمييز بين الترويح الهادئ الصحي وبين الهروب المضر عبر العزلة التامة أو الإفراط في المخدِّرات النفسية غير المشروعة.',
        ],
        bulletsEn: [
          'Making calm room to express sorrow without trapping the day in endless rumination.',
          'Breaking everyday duties into smaller, kinder steps instead of punishing temporary low energy.',
          'Distinguishing restful recovery from harmful escape through total isolation or substance misuse.',
        ],
        citationIds: ['REF-P-019', 'REF-P-024'],
      },
      {
        key: 'sadness_vs_depression_boundary',
        headingAr: 'متى يتجاوز الحزن حدوده الطبيعية نحو الاكتئاب؟',
        headingEn: 'When Sadness Crosses Toward Clinical Depression',
        epistemicTag: 'P',
        bodyAr:
          'تفرّق الأدلة التصنيفية الحديثة بين الحزن المرتبط بسبب واضح والذي يتخلّله تحسّن متقطّع واحتفاظ بتقدير الذات، وبين نوبة الاكتئاب التي تستمر فيها كآبة طاغية أو فقدان شبه كامل للمتعة والأمل لأكثر من أسبوعين مصحوبة باضطراب واضح في النوم أو الشهية أو التركيز أو شعور قاسٍ بانعدام القيمة. ولا يتيح هذا الشرح إطلاق تشخيص ذاتي، بل ينبّه القارئ إلى أخذ الأمر بجدية ومراجعة مختص نفسي أو طبيب دون خجل.',
        bodyEn:
          'Diagnostic frameworks differentiate situational sadness—which tends to ebb and flow while leaving basic self-worth intact—from clinical depression, marked by persistent low mood or pervasive loss of interest lasting weeks alongside significant shifts in sleep, appetite, concentration, or harsh feelings of worthlessness. This distinction guides timely consultation rather than self-labeling.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'sadness_safety_alerts',
        headingAr: 'مؤشرات المساعدة العاجلة ورفض الوصم',
        headingEn: 'Urgent Safety Indicators and Rejecting Stigma',
        epistemicTag: 'P',
        bodyAr:
          'تستوجب الحالة تدخلًا مهنيًا عاجلًا متى ظهر عجز متواصل عن رعاية النفس أو العمل أو الأطفال، أو تزايدت أفكار اليأس وتمنّي الموت أو إيذاء النفس. إن طلب المساعدة الطبية أو النفسية ليس استسلامًا ولا ضعفًا، بل أخذ كريم ومسؤول بحفظ النفس الإنسانية التي لا تُختزل قيمتها في لحظة انكسار عابرة أو مرض قابل للعلاج.',
        bodyEn:
          'Immediate clinical support is essential whenever someone can no longer manage basic self-care, experiences deepening hopelessness, or has thoughts of death or self-harm. Seeking professional help is an act of dignified stewardship—recognizing that human worth is never diminished by temporary heartbreak or treatable illness.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يعارض الحزن الطويل أو البكاء صدقَ الإيمان والصبر؟',
        a: 'لا. البكاء والحزن الصادق رحمة فطرية إنسانية؛ وإنما المذموم هو الجزع الذي يدفع إلى الاعتراض المؤذي أو إيذاء النفس أو اليأس المطلق من رحمة الله.',
      },
      {
        q: 'هل ينبغي إجبار الشخص الحزين على الخروج والاحتفالات حتى ينسى؟',
        a: 'لا. يُستحسن تقديم دعوات لطيفة وخيارات مرنة دون ضغط أو لوم؛ فالحضور الإنساني الهادئ أجدى من الإكراه على إخفاء الألم.',
      },
    ],
    faqsEn: [
      {
        q: 'Does prolonged sadness or crying contradict faith and patience?',
        a: 'No. Honest grief and tears belong to human mercy. What harms recovery is despair that rejects help or pressure to perform unfelt cheerfulness.',
      },
      {
        q: 'Should loved ones push a grieving or sad person into crowded events to “cheer up”?',
        a: 'No. Warm, low-pressure invitations and patient company support recovery far better than forcing someone to mask pain.',
      },
    ],
    misconceptionsAr: [
      'مساواة كل حزن إنساني عميق بالاكتئاب السريري أو العكس، وإنكار الحاجة إلى التفريق المهني الدقيق.',
      'توظيف عبارات «تجاهل حزنك وابتسم» بوصفها علاجًا سحريًا يزيل الألم أو المرض.',
    ],
    misconceptionsEn: [
      'Assuming all deep sadness is clinical depression—or denying that persistent sadness can become one.',
      'Treating slogans like “just smile and forget it” as valid emotional care.',
    ],
    refIds: ['REF-Q-001', 'REF-P-001', 'REF-P-002', 'REF-P-019', 'REF-P-024'],
  },

  // ---------------------------------------------------------------------------
  // 3. M06.B03.C01.S01.A03 — التعامل مع الغضب
  // ---------------------------------------------------------------------------
  'M06.B03.C01.S01.A03': {
    articleId: 'M06.B03.C01.S01.A03',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة والعشرين (مدخل تطبيقي — حساسية مرتفعة): يتناول مهارات ضبط الغضب وحفظ كرامة الأطراف، مع التنصيص القاطع على حرمة العنف والتهديد، والتمييز الشفاف بين أحاديث الصحيحين وبين المأثور في سنن أبي داود (قيد التحقق الجزئي).',
    editorialNoteEn:
      'Phase 28 authoring (applied entry — elevated sensitivity): focuses on safe anger de-escalation, boundary communication, and repair, strictly condemning violence/intimidation and transparently noting grading/print checks for narrations in Sunan Abi Dawud.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الحديثية والشرعية والنفسية السريرية والحقوقية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Hadith, Sharia, clinical psychology, and safeguarding reviews have not started yet.',
    openVerificationItemsAr: [
      'تحقيق حديثي بشري لدرجة إسناد ومطابقة أرقام الصفحات لروايات الجلوس والاضطجاع والوضوء عند الغضب في سنن أبي داود (مصنَّف قيد التحقق الجزئي)',
      'مراجعة سريرية وحقوقية بشرية لضوابط التدخل المتخصص عند الغضب المصحوب بعدوان أو خطر على الأسرة',
    ],
    openVerificationItemsEn: [
      'Human Hadith verification of chain gradings and print pagination for posture/wudu anger narrations in Sunan Abi Dawud (partially verified)',
      'Independent human clinical and safeguarding review of pathways for anger involving aggression or domestic harm',
    ],
    sections: [
      {
        key: 'anger_early_warning_and_pause',
        headingAr: 'قراءة إشارات التصاعد المبكر وقاعدة الوقفة الآمنة',
        headingEn: 'Spotting Early Escalation Cues and the Protective Pause',
        epistemicTag: 'S',
        bodyAr:
          'يتناول هذا المدخل مسارات إدارة الغضب وتبريد التصاعد، محيلًا إلى تعريف الغضب كدافع وانفعال في المجلدين الثاني والثالث دون إعادة سرده. وتبدأ السلامة من لحظة وعي مبكرة بإشارات الجسد—كشدّ الفك وارتفاع الصوت وتسارع النبض—قبل انزلاق اللسان أو اليد إلى ما يُندَم عليه. وفي السنة النبوية الصحيحة المتفق عليها يقدّم الحديث قاعدة القوة الحقيقية بأن الشديد ليس بالصَّرعة، بل الذي يملك نفسه عند الغضب، وفي الصحيح كذلك الوصية المكرّرة الهادئة: «لا تغضب».\n\nوترد في سنن أبي داود مرويات معروفة في تغيير وضعية الجسد بالجلوس أو الاضطجاع والاستعانة بالماء البارد والوضوء لتسكين فورة الانفعال، غير أن الأمانة التوثيقية تقتضي عرضها بوصفها توجيهات تهدئة مساندة مع بقاء مطابقة درجتها الإسنادية وأرقام طبعتها الورقية قيد المراجعة الحديثية البشرية، وعدم ادّعاء أنها تغني عن العلاج المتخصص في حالات الغضب العنيف أو المرضي.',
        bodyEn:
          'Building on prior chapters that examined anger as a drive and emotion, this entry centers on practical de-escalation and accountability. Safe regulation starts before words or hands cross boundaries—noticing early bodily cues such as clenched jaws, rising volume, heat, and narrowed thinking. Canonical Prophetic reports in Sahih al-Bukhari and Sahih Muslim redefine true strength as self-restraint in anger, alongside the concise, repeated counsel not to act inside rage.\n\nClassical narrations recorded in Sunan Abi Dawud also advise changing posture (sitting or reclining) and cooling down through ablution; transparently, their individual chain gradings and print pages remain pending human Hadith review, and they are presented as calming aids rather than standalone cures for violent or clinical anger.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-004'],
      },
      {
        key: 'anger_body_cognitive_repair',
        headingAr: 'تبريد الجسد ومراجعة التفسير وإصلاح ما بعد التوتر',
        headingEn: 'De-escalation Skills, Appraisal Checks, and Post-Rupture Repair',
        epistemicTag: 'P',
        bodyAr:
          'توثّق المراجعات المعرفية السلوكية وأطر الممارسة القائمة على الدليل أهمية الانسحاب المؤقّت المتفق عليه من النقاش المحتدم مع الإخبار المحترم بموعد العودة الهادئة، لأن استمرار الجدل في ذروة الاستثارة الجسدية يضاعف التهديد وسوء الفهم. وبعد أن يهدأ الجسد، تساعد المراجعة الهادئة للفرضيات—هل قصد الطرف الآخر الإهانة فعلًا أم ثمة ضغط أو سوء تواصل؟—على استبدال الانفجار بحوار حازم وواضح يعبّر عن الحق والحدّ دون تجريح.\n\nوحين تقع هفوة أو قسوة غير مبرَّرة، تقتضي الفروسية الشجاعة الاعتراف الصادق دون تبريرٍ يُلقي اللوم على الضحية، مع خطة عملية تمنع تكرار الأذى في المستقبل.',
        bodyEn:
          'Cognitive-behavioral and evidence-based practice frameworks emphasize respectful, time-limited pauses during escalating arguments—stating clearly when calm dialogue will resume rather than storming out destructively. Once physiological arousal drops, reviewing automatic interpretations (“Was harm intentional, or am I reading exhaustion and pressure as contempt?”) opens the door to firm, respectful assertion instead of explosive blame.\n\nWhen someone crosses the line verbally, responsible courage calls for honest apology without shifting blame onto the hurt party, paired with concrete steps that prevent repeat harm.',
        bulletsAr: [
          'إيقاف الحوار المؤقت فور ارتفاع النبرة أو ظهور شعور فقدان السيطرة والعودة بعد الهدوء الفعلي.',
          'الفصل الصريح بين الحزم المحترم في حفظ الحقوق وبين الإهانة أو الصراخ أو الترهيب.',
          'ملاحظة أثر الحرمان من النوم والإجهاد المزمن والألم الجسدي في خفض عتبة التحمّل اليومي.',
        ],
        bulletsEn: [
          'Calling a respectful pause when voices rise or self-control feels strained, then returning once calm.',
          'Separating firm boundary-setting from insults, shouting, or intimidation.',
          'Recognizing how sleep deprivation, chronic stress, and physical pain lower frustration tolerance.',
        ],
        citationIds: ['REF-P-024', 'REF-P-021'],
      },
      {
        key: 'anger_zero_tolerance_for_violence',
        headingAr: 'حدّ السلامة القاطع: الغضب لا يبرّر العنف أو الإيذاء أبدًا',
        headingEn: 'Non-Negotiable Safety Rule: Anger Never Justifies Violence',
        epistemicTag: 'P',
        bodyAr:
          'لا يمنح الغضب الشديد ولا الاستفزاز أي عذر شرعي أو أخلاقي أو قانوني للعنف الجسدي أو التهديد أو التكسير أو الإذلال النفسي. وإذا اقترن الغضب بتهديد سلامة الزوج أو الأطفال أو الذات، أو تكررت نوبات فقدان السيطرة، أو ارتبط بتعاطي مواد أو اضطراب مزاجي أو صدمة سابقة، فيجب التحوّل فورًا من القراءة الذاتية إلى تقييم نفسي وطبي متخصص وحماية الأعضاء المعرَّضين للخطر عبر الجهات الآمنة والقانونية.',
        bodyEn:
          'Neither intense anger nor provocation excuses physical violence, property destruction, threats, or humiliation—morally, religiously, or legally. Whenever anger threatens the safety of a spouse, child, bystander, or oneself—or coincides with substance misuse, mood instability, or trauma—self-help tips are no longer enough; urgent safeguarding and licensed clinical evaluation must take priority.',
        citationIds: ['REF-P-021', 'REF-P-024'],
      },
      {
        key: 'anger_constructive_meaning',
        headingAr: 'توجيه طاقة الغضب نحو العدل لا الانتقام',
        headingEn: 'Channeling Protective Concern Toward Fairness, Not Revenge',
        epistemicTag: 'S',
        bodyAr:
          'الرحمة بالآخرين والعدل مع النفس يوجِّهان الطاقة التي يثيرها الظلم إلى حماية الحقوق بالمعروف والقانون لا إلى التشفي. كما تشمل المسيرة الصادقة أن يتفهّم المرء متى يكون غضبه المتكرر علامة استنزاف عميق أو حزن مكتوم أو مرض قابل للمعالجة يستحق الرعاية المختصة بدل الوصم.',
        bodyEn:
          'Mercy and justice redirect righteous indignation toward lawful protection of rights rather than personal vengeance. Honest self-care also asks whether chronic irritability masks exhaustion, unspoken grief, or a treatable medical or mood condition warranting care rather than shame.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يُنصح بتفريغ الغضب عبر الصراخ أو ضرب الوسائد؟',
        a: 'لا تُوصي المراجعات العلمية السائدة بتأجيج العدوان الجسدي أو الصراخ كوسيلة للتنفيس؛ لأن ذلك قد يبقي الاستثارة مرتفعة ويعزّز عادة الانفعال العنيف بدل تهدئتها.',
      },
      {
        q: 'متى يكون الغضب إشارة تستلزم استشارة طبيب أو معالج نفسي؟',
        a: 'عندما يتكرر بصورة لا تتناسب مع المواقف، أو يعقب نوباته ندم مستمر، أو يهدد العلاقات والعمل، أو يصحبه أي تهديد بالأذى الجسدي أو اللفظي الشديد.',
      },
    ],
    faqsEn: [
      {
        q: 'Does “letting anger out” by shouting or hitting pillows actually help?',
        a: 'No. Clinical evidence cautions that rehearsing aggression or yelling tends to maintain arousal and reinforce aggressive habits rather than resolving anger calmly.',
      },
      {
        q: 'When should chronic anger prompt clinical evaluation?',
        a: 'Seek specialized assessment whenever reactions feel disproportionate, recur with persistent regret, damage relationships or work, or carry any risk of intimidation or harm.',
      },
    ],
    misconceptionsAr: [
      'اعتبار القسوة والصراخ علامة هيبة أو قوة شخصية بدل أن يكون ضبط النفس هو الشجاعة الحقيقية.',
      'الاكتفاء بالتنبيهات الدينية أو الوضوء وحده لإدارة عنف منزلي متكرر دون حماية الضحايا وتدخل مهني وقانوني.',
    ],
    misconceptionsEn: [
      'Mistaking harshness and shouting for authority when steady self-restraint is the truer strength.',
      'Relying on brief calming advice alone in recurring domestic violence without safeguarding and specialist care.',
    ],
    refIds: ['REF-S-004', 'REF-S-001', 'REF-S-002', 'REF-P-024', 'REF-P-021'],
  },

  // ---------------------------------------------------------------------------
  // 4. M06.B03.C01.S01.A04 — التعامل مع الوسواس
  // ---------------------------------------------------------------------------
  'M06.B03.C01.S01.A04': {
    articleId: 'M06.B03.C01.S01.A04',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-007'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة والعشرين (مدخل تطبيقي — حساسية مرتفعة): يركز على كسر دائرة الطمأنة القهرية والتوجيه الآمن نحو العلاج المعرفي السلوكي والتعريض ومنع الاستجابة، مع حماية المصابين بالوساوس الدينية من إعادة العبادات أو تأنيب الضمير دون تكرار عرض الاضطراب في المجلد الخامس.',
    editorialNoteEn:
      'Phase 28 authoring (applied entry — elevated sensitivity): focuses on breaking reassurance/compulsion loops and pointing toward qualified CBT/ERP care, shielding scrupulosity sufferers from repeated worship and misplaced guilt while linking to Volume V.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical psychology and Sharia reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية وشرعية بشرية مستقلة لضبط إرشادات الوسواس الديني وتلافي أي وصفة تعريض ذاتي غير آمنة',
      'مطابقة أرقام الصفحات الورقية لمرجع أبي زيد البلخي (مصنَّف قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Independent human clinical and Sharia review of religious scrupulosity guidance and exposure safety boundaries',
      'Manual print-page verification for al-Balkhi (partially verified reference)',
    ],
    sections: [
      {
        key: 'intrusive_thoughts_vs_intent',
        headingAr: 'الفصل الحاسم بين الفكرة الدخيلة وبين الإرادة والقيمة الأخلاقية',
        headingEn: 'Separating Intrusive Thoughts from Moral Intent',
        epistemicTag: 'P',
        bodyAr:
          'لا تعني الفكرة الدخيلة المزعجة أو المفاجئة أن صاحبها يرغب فيها أو يعتقد بها؛ بل يوثّق التصنيف السريري أن الوساوس القهرية تهاجم غالبًا أقدس القيم وأغلى الأشخاص لدى المصاب، فتولّد ذعرًا وذنبًا شديدين. وقد رصد أبو زيد البلخي في كتاباته المبكرة هذا البُعد المؤلم لحديث النفس القهري، داعيًا إلى الرفق بالمتألم وعدم منازعة الخاطر المرهق كأنه إقرار فعلي.\n\nويمثّل هذا الفهم بوابة رحمة أساسية: إن المصاب بالوسواس الديني أو غيره ليس فاسد النية ولا مذنبًا بحضور فكرة قسرية لم يخترها، وتحوّل الألم إلى اتهام إيماني يفاقم المعاناة ويطيل الطريق إلى التعافي.',
        bodyEn:
          'An unwanted, distressing intrusive thought does not reveal secret desire or moral corruption. Clinical diagnostic manuals clarify that obsessive intrusions frequently target the exact values, loved ones, or beliefs a person treasures most—triggering intense alarm and guilt. Centuries earlier, Abu Zayd al-Balkhi likewise recognized the torment of repetitive intrusive distress, counseling gentle realism rather than harsh accusation.\n\nCompassionate clarity is foundational: a person troubled by religious or harm-related intrusions is not guilty for having an unchosen thought, and shaming language only deepens the cycle.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-T-002'],
      },
      {
        key: 'breaking_reassurance_cycle',
        headingAr: 'لماذا تزيد الطمأنة المتكررة وإعادة الفعل من قسوة الحلقة؟',
        headingEn: 'How Reassurance Loops and Compulsions Keep Intrusions Alive',
        epistemicTag: 'P',
        bodyAr:
          'حين يشتد القلق بعد خاطر مزعج، يبحث الدماغ عن يقين كامل عبر طقس قهري أو غسل متكرر أو إعادة وضوء وصلاة أو سؤال متواصل للأهل والمفتين: «هل قبلت عبادتي؟ هل أذنبت؟». تمنح هذه الطمأنة ارتياحًا سريعًا دقائق معدودة، لكنها تدرّب العقل عمليًا على تصديق أن الخاطر خطير فعلًا وأن الاحتمال الضئيل لا يُحتمل، فتعود الفكرة أقوى وأشد إلحاحًا.\n\nلذلك يقدّم الإرشاد القائم على الدليل مسارًا يختلف عن المسايرة اليومية: مساعدة الأسرة على إيقاف المشاركة القهرية بلطف وشفقة—لا بقسوة أو استهزاء—وتحويل السؤال من طلب يقين لا ينتهي إلى طلب علاج متخصص يعلّم الدماغ تحمّل الشك العابر بأمان.',
        bodyEn:
          'When an intrusion spikes anxiety, the mind urges immediate certainty through rituals—repeated washing, checking, re-praying, or asking family and scholars over and over for reassurance. Reassurance grants brief relief, yet accidentally reinforces the brain’s alarm: treating a harmless uncertainty as genuine danger so the next intrusion returns even louder.\n\nEvidence-based guidance gently redirects families away from feeding compulsion loops—with warmth and clarity, never ridicule—toward licensed care that builds safe tolerance of ordinary uncertainty.',
        bulletsAr: [
          'تمييز السؤال الشرعي الواحد الواضح للفهم، عن تكرار السؤال نفسه بحثًا عن ارتياح عاطفي لحظي.',
          'حفظ أثر التعاطف في الأسرة: توضيح أن عدم تكرار الطمأنة هو لمساندة التعافي لا للتخلّي عن المصاب.',
          'رفض إلزام المريض بإثبات طهارته أو صدق إيمانه عبر استعراض تفاصيل الخواطر المؤذية.',
        ],
        bulletsEn: [
          'Distinguishing one clear informational question from repetitive reassurance-seeking driven by panic.',
          'Communicating kindly within families that stepping back from rituals supports healing rather than rejecting the sufferer.',
          'Refusing to demand that a sufferer confess every intrusive thought or “prove” sincerity.',
        ],
        citationIds: ['REF-P-024', 'REF-P-023'],
      },
      {
        key: 'cbt_erp_referral_boundary',
        headingAr: 'التوجيه نحو العلاج المعرفي السلوكي والتعريض ومنع الاستجابة دون مجازفة ذاتية',
        headingEn: 'Directing Toward Qualified CBT and ERP—Without Unsafe Self-Protocols',
        epistemicTag: 'P',
        bodyAr:
          'تُبرز مراجعات التحليلات التلوية ومقاربة التعلّم الكابح أن العلاج المعرفي السلوكي المتخصص—وخصوصًا التعريض المتدرج ومنع الاستجابة—يعدّ من أقوى التدخلات المدعومة تجريبيًا للوسواس القهري، كما قد يوصي الطبيب النفسي المختص بخطة دوائية مساعدة في الحالات المتوسطة أو الشديدة. ولا يقدّم هذا المدخل جدول تعريض ذاتي للحالات المنهكة؛ لأن تنفيذ التمارين القاسية دون إشراف سريري قد يفجّر نوبة ذعر شديدة أو يعزّز التجنّب بدل كسره.',
        bodyEn:
          'Meta-analytic reviews and inhibitory-learning research rank specialized cognitive-behavioral care—specifically Exposure and Response Prevention (ERP)—among the most strongly supported interventions for OCD, alongside physician-monitored pharmacotherapy where clinically appropriate. This article deliberately avoids prescribing a DIY exposure schedule; forcing intense rituals off unguided can overwhelm severe cases and deepen avoidance.',
        citationIds: ['REF-P-024', 'REF-P-023'],
      },
      {
        key: 'ocd_mercy_and_worship_relief',
        headingAr: 'تيسير العبادة ورفض جلد الذات',
        headingEn: 'Ease in Religious Practice and Ending Self-Condemnation',
        epistemicTag: 'T',
        bodyAr:
          'أجمع العلماء على قواعد رفع الحرج والتيسير في شأن الموسوس حتى لا تتحوّل العبادة إلى سجن من الإعادة والشقاء، ويستحسن التنسيق بين مفتٍ واعٍ بطبيعة الاضطراب وبين معالج نفسي مختص لئلا يتعارض النصح الديني مع خطة التعافي. فالكرامة الإنسانية لا تُقاس بخلوّ الذهن من الخواطر العابرة، بل بالرفق بالنفس والأخذ الصادق بأسباب العلاج.',
        bodyEn:
          'Classical jurisprudence upholds ease and relief from hardship for those afflicted by compulsive doubt, preventing worship from becoming an exhausting cycle of repetition. Collaboration between a trauma- and OCD-literate religious advisor and a licensed clinician prevents conflicting advice and protects dignity.',
        citationIds: ['REF-T-002', 'REF-P-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يجب على المصاب بالوسواس الديني إعادة الوضوء والصلاة كلما شعر بشك؟',
        a: 'لا تُوجب قواعد التيسير الفقهية المتابعةَ القهرية للشكوك الوسواسية؛ والأصل البناء على اليقين والرجوع إلى أهل العلم الواعيين بهذا الاضطراب بالتوازي مع خطة العلاج النفسي المختص.',
      },
      {
        q: 'هل تساعد قراءة عشرات الفتاوى يوميًا على تهدئة الوسواس؟',
        a: 'في الغالب لا؛ إذ تتحول الفتاوى المتكررة إلى نوع من الطمأنة القهرية التي تطيل دورة القلق بدل إنهائها.',
      },
    ],
    faqsEn: [
      {
        q: 'Should someone with religious scrupulosity keep repeating washing or prayers at every doubt?',
        a: 'No. Established principles of religious ease discourage acting on compulsive doubt; pairing sound, OCD-aware pastoral counsel with licensed clinical therapy is far healthier.',
      },
      {
        q: 'Does searching dozens of rulings daily calm obsessive guilt?',
        a: 'Usually not. Rapidly checking multiple rulings often functions as reassurance-seeking that keeps the compulsion cycle running.',
      },
    ],
    misconceptionsAr: [
      'اعتقاد المصاب أو من حوله أن الفكرة القهرية دليل كفر أو سوء خلق أو ضعف نية.',
      'ممارسة الرقية أو الطمأنة العائلية المتكررة كبديل وحيد عن العلاج السلوكي المعرفي والتقييم الطبي.',
    ],
    misconceptionsEn: [
      'Assuming distressing intrusive thoughts signify evil character or ruined faith.',
      'Using endless family reassurance or unguided rituals instead of specialized OCD treatment.',
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-023', 'REF-P-024', 'REF-T-002'],
  },

  // ---------------------------------------------------------------------------
  // 5. M06.B03.C01.S01.A05 — التعامل مع الخوف
  // ---------------------------------------------------------------------------
  'M06.B03.C01.S01.A05': {
    articleId: 'M06.B03.C01.S01.A05',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-031', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة والعشرين (مدخل تطبيقي — حساسية مرتفعة): يشرح الفارق بين الخوف الوقائي السليم والتجنّب المزمن المعيق، ويعرض مبدأ التدرّج الواقعي دون تشجيع أي تعريض قسري أو مواجهة أخطار حقيقية.',
    editorialNoteEn:
      'Phase 28 authoring (applied entry — elevated sensitivity): distinguishes protective fear from chronic avoidance and outlines gentle, realistic pacing without endorsing unsafe self-flooding or exposure to real hazards.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical psychology and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية بشرية لتدقيق حدود التدرّج الذاتي في المخاوف الخفيفة مقابل الرهاب السريري الذي يستلزم مختصًا',
      'مطابقة أرقام الصفحات الورقية لمرجع ألبرت باندورا (مصنَّف قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Independent human clinical review separating mild realistic pacing from phobic disorders requiring licensed therapy',
      'Manual print-page verification for Albert Bandura (partially verified reference)',
    ],
    sections: [
      {
        key: 'protective_fear_vs_avoidance',
        headingAr: 'الخوف الحامي للحياة مقابل التجنّب الذي يضيّق العالم',
        headingEn: 'Protective Fear vs. Avoidance That Shrinks Life',
        epistemicTag: 'P',
        bodyAr:
          'يتخذ الخوف صورتين مختلفتين تمامًا: خوف وقائي واقعي يصون الإنسان من خطر حقيقي كالعبور المتهور أو العلاقة العنيفة أو الإهمال الصحي، وخوف مبالغ فيه أو رهابي يطلق الإنذار الكامل أمام موقف آمن نسبيًا فيدفعه إلى التجنّب الدائم. وتوضّح المعايير السريرية الحديثة أن المشكلة لا تكمن في وجود لحظة خوف، بل في أن الهروب المستمر يمنع العقل من اختبار الواقع ويبقي دائرة التضييق تتسع عامًا بعد عام.',
        bodyEn:
          'Fear wears two very different faces: protective caution that keeps a person out of real danger—traffic hazards, unsafe relationships, or ignored medical emergencies—and excessive or phobic alarm that sounds loudly in objectively safe situations. Modern diagnostic criteria highlight that persistent avoidance, rather than a passing wave of fear, keeps the world steadily smaller.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'gentle_gradation_and_self_efficacy',
        headingAr: 'مبدأ التدرّج الواقعي وبناء الكفاءة الذاتية بدل الإغراق القاسي',
        headingEn: 'Gentle Realistic Pacing and Self-Efficacy Over Harsh Flooding',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث ألبرت باندورا في الكفاءة الذاتية ومقاربة التعلّم الكابح الحديثة أن الثقة تُبنى عبر خطوات صغيرة متكررة ومحتملة، تثبت للشخص تدريجيًا قدرته على الصمود مع الشعور المؤقّت بعدم الارتياح حتى يخبو التوقع الكارثي تلقائيًا. أما دفع النفس أو الطفل دفعة واحدة إلى أشد المخاوف تحت شعار «اكتساب الشجاعة بالقوة»، فقد ينقلب إلى صدمة جديدة ويزيد التجنّب شراسة.\n\nوفي المخاوف البسيطة اليومية—مثل التردد أمام حديث علني قصير أو قيادة سيارة بعد توقف طويل—يناسب التدرج الهادئ ضمن أمان واضح مع تقدير كل خطوة صغيرة دون مقارنة قاسية بالآخرين.',
        bodyEn:
          'Albert Bandura’s research on self-efficacy and contemporary inhibitory-learning science converge on a humane lesson: lasting confidence grows through small, repeatable, tolerable steps showing a person they can remain safe amid temporary discomfort—allowing catastrophic predictions to fade naturally. Forcing oneself or a child straight into peak terror under slogans of “toughening up” risks re-sensitizing fear and hardening avoidance.\n\nFor everyday mild fears—such as brief public speaking or resuming driving after a break—gentle pacing within objective safety supports steady growth without harsh comparisons.',
        bulletsAr: [
          'التحقق أولًا من أن الموقف آمن موضوعيًا؛ فالحذر من خطر حقيقي حكمة لا جُبن.',
          'تجنّب التحدّي المفاجئ القاسي والاكتفاء بخطوة صغيرة يمكن تحملها وتكرارها.',
          'الاعتراف بالتقدّم الجزئي الواقعي بدل انتظار زوال كل أثر للتوتر قبل المحاولة.',
        ],
        bulletsEn: [
          'Confirming objective safety first—stepping away from genuine hazard is wisdom, not cowardice.',
          'Choosing manageable, repeatable steps over sudden, overwhelming self-challenges.',
          'Crediting partial progress rather than waiting for zero nervousness before acting.',
        ],
        citationIds: ['REF-P-017', 'REF-P-023'],
      },
      {
        key: 'fear_when_specialist_needed',
        headingAr: 'متى يلزم مختص وتجنّب المجازفة بالصدمات أو الذعر الحاد؟',
        headingEn: 'When Specialist Guidance Replaces Self-Directed Steps',
        epistemicTag: 'P',
        bodyAr:
          'يتحوّل التعامل مع الخوف إلى شأن علاجي متخصص إذا تسبّب في منع الفحوص الطبية الضرورية أو الدراسة أو العمل أو الخروج من المنزل، أو إذا كان الخوف ناتجًا عن حادثة صادمة أو عنف سابق أو نوبات هلع حادة. في هذه المواضع يُعدّ إشراف المعالج المختص شرطًا لسلامة التدرّج وتجنّب تفاقم الذعر، ولا يُعدّ التوجّه إليه ضعفًا بل فروسية مسؤولة.',
        bodyEn:
          'Licensed therapy is strongly indicated whenever fear blocks essential medical care, schooling, employment, or leaving home—or stems from trauma, prior abuse, or severe panic. Clinician-guided pacing protects emotional safety and reflects responsible courage rather than weakness.',
        citationIds: ['REF-P-023', 'REF-P-001'],
      },
      {
        key: 'fear_compassion_and_context',
        headingAr: 'احترام وتيرة كل إنسان وحرمة التخويف',
        headingEn: 'Respecting Individual Pace and Rejecting Scare Tactics',
        epistemicTag: 'P',
        bodyAr:
          'تتضرر النفس بشدة من ثقافة السخرية من الخائفين أو استخدام التخويف التربوي والديني المذعر في الطفولة والمجتمع. وحين تُحفَظ كرامة الإنسان ويُمنح الأمان قبل التشجيع على الخطوة التالية، يتسع مجال التعافي وتقلّ مساحة الخجل المعيق.',
        bodyEn:
          'Mocking fearful individuals or deploying scare tactics in parenting or community speech intensifies distress. When safety and dignity precede every nudge forward, genuine courage has room to grow.',
        citationIds: ['REF-P-017', 'REF-P-002'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يجب أن أختفي عن كل شيء يثير خوفي لأشعر بالأمان؟',
        a: 'إن كان الشيء خطرًا حقيقيًا فالتوقّي منه حكمة واجبة. أما إذا كان الموقف آمنًا موضوعيًا ولكن الخوف منه يعطّل حياتك، فالتجنّب المستمر يطيل الأزمة؛ والأفضل التدرّج الهادئ أو مراجعة مختص.',
      },
      {
        q: 'هل السخرية من مخاوف الطفل أو دفعه بقوة تساعده على تجاوزها؟',
        a: 'لا. السخرية والإرغام يزرعان الخجل والهلع، بينما يعزّز الأمان والتفهم والتدرج الصبور الثقة الحقيقية.',
      },
    ],
    faqsEn: [
      {
        q: 'Should I simply avoid everything that triggers fear?',
        a: 'Avoiding real danger is sound protection. Avoiding objectively safe, meaningful parts of life tends to strengthen fear; gentle pacing or professional care offers a safer path forward.',
      },
      {
        q: 'Do teasing or forcing a frightened child help them “get over it”?',
        a: 'No. Shaming and forced confrontation deepen panic and mistrust, whereas steady safety and patient pacing cultivate real confidence.',
      },
    ],
    misconceptionsAr: [
      'الخلط بين الشجاعة وبين غياب الخوف تمامًا، والصحيح أن الشجاعة خطوة واعية آمنة رغم بقاء التوتر الخفيف.',
      'تطبيق تمارين التعريض القاسي ذاتيًا على مخاوف مرتبطة بصدمة حادة أو نوبات اختناق وهلع شديد.',
    ],
    misconceptionsEn: [
      'Equating courage with feeling zero fear, rather than taking wise, safe steps despite mild tension.',
      'Applying harsh self-exposure to fears rooted in severe trauma or acute panic.',
    ],
    refIds: ['REF-P-023', 'REF-P-001', 'REF-P-002', 'REF-P-017'],
  },

  // ---------------------------------------------------------------------------
  // 6. M06.B03.C01.S01.A06 — التعامل مع الصدمات [HIGH SENSITIVITY]
  // ---------------------------------------------------------------------------
  'M06.B03.C01.S01.A06': {
    articleId: 'M06.B03.C01.S01.A06',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة والعشرين (مدخل تطبيقي — حساسية مرتفعة جدًا): يعتمد نموذج الأمان أولًا في التعافي من الصدمات، ويحظر بشدة استعجال السرد المؤلم أو تطبيق التعريض الذاتي أو إعادة الضحية إلى بيئة غير آمنة، مع صفر تفاصيل صادمة وإحالة عاجلة عند الخطر.',
    editorialNoteEn:
      'Phase 28 authoring (applied entry — HIGH SENSITIVITY): establishes safety-and-stabilization-first trauma principles, strictly prohibiting forced recounting, graphic details, DIY exposure, or returning victims to unsafe environments, with clear crisis referral guidance.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية النفسية المتخصصة بالصدمات والحقوقية والشرعية البشرية إلزامية ولم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; mandatory independent human trauma-clinical, medical, safeguarding, and Sharia reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية وطبية نفسية متخصصة بالصدمات البشرية لضبط مؤشرات الإحالة العاجلة والتفريق بين الصدمة الحادة والمعقدة',
      'مراجعة حقوقية وقانونية وشرعية لمسارات الحماية في حالات الإيذاء المستمر والعنف الأسري',
    ],
    openVerificationItemsEn: [
      'Mandatory independent human trauma-psychiatry and clinical psychology review of acute vs. complex trauma pathways',
      'Human safeguarding, legal, and Sharia review of protection channels for ongoing abuse',
    ],
    sections: [
      {
        key: 'trauma_safety_first_principle',
        headingAr: 'المبدأ الحاكم: الأمان والاستقرار قبل أي سرد مؤلم',
        headingEn: 'The Governing Rule: Safety and Stabilization Before Any Story',
        epistemicTag: 'P',
        bodyAr:
          'يتعافى الإنسان من الصدمات النفسية عبر مسار متدرّج لا يبدأ بتفريغ الذكريات القاسية، بل يبدأ بتأمين الجسد والبيئة وبناء الإحساس بالسيطرة والقدرة على الهدوء. ويوضّح النموذج المرجعي الذي بلورته جوديث هيرمان أن التعافي الآمن يمرّ بمراحل مرنة تتقدّمها مرحلة الأمان والاستقرار، تليها—متى أصبحت النفس جاهزة وتحت إشراف مختص—المعالجة الواعية للفقد والصدمة، ثم إعادة الاتصال بالحياة والعلاقات الآمنة.\n\nولا يقتصر الأمان على المكان الخارجي فحسب، بل يشمل الأمان الداخلي والعلائقي: حق المتعافي في قول «لا أستطيع التحدث اليوم»، وحقه في التوقف عن استحضار المشهد المؤلم متى شعر بالانهيار أو التبلّد، وعدم إجباره من أي قريب أو مرشد على سرد التفاصيل.',
        bodyEn:
          'Trauma recovery follows a phased path that never begins with forcing out painful memories; it begins with physical, relational, and emotional safety. In Judith Lewis Herman’s foundational framework, durable healing moves flexibly through safety and stabilization first, careful processing only when readiness and qualified clinical support exist, and reconnection with safe everyday life.\n\nSafety means more than a locked door: it honors a survivor’s right to say “I cannot talk about this today,” to pause whenever panic or numbness rises, and never to be pressured by relatives, interviewers, or untrained advisors into recounting details.',
        citationIds: ['REF-P-026'],
      },
      {
        key: 'trauma_no_forced_recounting',
        headingAr: 'تحذير قاطع من استعجال السرد أو التمارين الذاتية القاسية',
        headingEn: 'Strict Caution Against Forced Recounting or Unguided Techniques',
        epistemicTag: 'P',
        bodyAr:
          'تنتشر أخطاء جسيمة باسم الفضفضة أو «تطهير الذاكرة السريع»؛ إذ يضغط بعض المحيطين على الناجي لاستعادة تفاصيل الحادثة ظنًا أن البوح المتكرر وحده يشفي. غير أن الأدلة السريرية والتصنيفية الحديثة تنبّه إلى أن الإجبار على الاستدعاء قبل توفر مهارات التهدئة والبيئة الآمنة قد يعيد إثارة الجراح ويضاعف الكوابيس والتشتّت والتبلّد.\n\nويحظر هذا المسار تمامًا تشجيع القارئ على ممارسة تمارين تعريض ذاتية للذكريات الصادمة أو تصفّح مقاطع مثيرة للذعر أو الدخول في جلسات غير مرخَّصة تعد بمحو الصدمة في جلسة واحدة. كما يميّز بدقة بين التثقيف الهادئ هنا وبين العلاجات النفسية المتخصصة بالصدمات التي يجريها مختص مؤهَّل ومقيَّد بمعايير السلامة.',
        bodyEn:
          'Harmful myths circulate under banners like “just get it all out” or instant memory-erasure sessions. Contemporary diagnostic and clinical literature cautions that forcing vivid recall before safety and grounding skills exist can re-trigger acute overwhelm, nightmares, dissociation, or severe emotional shutdown.\n\nThis encyclopedia explicitly rejects unguided self-exposure to traumatic memories, graphic trigger-hunting online, and unlicensed promises to “erase trauma in one session.” Calm educational awareness cannot substitute for licensed, trauma-informed therapy.',
        bulletsAr: [
          'إيقاف أي نقاش أو سؤال يستحضر تفاصيل مؤلمة إذا ظهر تسارع حاد في الذعر أو إحساس بالانفصال عن الواقع.',
          'حماية حق المتعافي في الخصوصية التامة وعدم مطالبته بإقناع الآخرين بشدة ألمه.',
          'تقديم الرعاية الطبية والحماية القانونية أولًا في حال استمرار أي عنف أو تهديد نشط.',
        ],
        bulletsEn: [
          'Pausing immediately if distressing questioning triggers acute panic, shutdown, or disconnection.',
          'Protecting full privacy—never pressuring survivors to prove the severity of their pain.',
          'Securing medical care and legal protection first whenever threat or abuse remains ongoing.',
        ],
        citationIds: ['REF-P-026', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'trauma_supportive_grounding',
        headingAr: 'مهارات التثبيت اللطيف وحفظ الكرامة الإنسانية',
        headingEn: 'Gentle Stabilization and Preserving Dignity',
        epistemicTag: 'P',
        bodyAr:
          'إلى حين الوصول إلى رعاية متخصصة، تركّز المبادئ الداعمة على خطوات لطيفة تحفظ التوازن الحاضر: توجيه الانتباه بهدوء إلى ما هو آمن وملموس في الغرفة، والحفاظ على وجبات ونوم منتظمين قدر الإمكان، والتقليل من المنبّهات والأخبار القاسية، وإحاطة النفس بشخص موثوق يصغي باحترام دون استجواب أو إصدار أحكام.\n\nومن تمام الرحمة والزهد التحرري رفض وصم الناجي بالضعف أو إلقاء اللوم عليه في وقوع الصدمة أو بطء التعافي، ورفض مطالبته بالتسامح الفوري أو الصلح القسري مع مؤذٍ ما يزال يهدد سلامته.',
        bodyEn:
          'While arranging specialist care, supportive stabilization centers on simple present-moment anchors: noticing safe surroundings in the room, preserving modest sleep and meal rhythms, lowering exposure to harsh news or triggers, and spending time with a calm, respectful listener who never interrogates or judges.\n\nTrue compassion refuses to blame survivors for what happened or for the time healing takes, and never pressures anyone into premature forgiveness or unsafe reconciliation while danger remains.',
        citationIds: ['REF-P-019', 'REF-I-001'],
      },
      {
        key: 'trauma_urgent_safety_and_crisis',
        headingAr: 'متى يلزم تدخّل فوري وعاجل؟',
        headingEn: 'When Urgent Safety and Crisis Care Are Essential',
        epistemicTag: 'E',
        bodyAr:
          'تُعدّ استشارة طبيب أو معالج متخصص في الصدمات ضرورية متى استمرت الكوابيس أو فرط اليقظة أو التبلّد أو تجنّب الحياة لأسابيع وأعاقت الأداء اليومي. أما عند استمرار خطر العنف أو التهديد، أو ظهور فقدان حاد للاتصال بالواقع، أو نشوء أفكار لإيذاء النفس أو الآخرين، فتجب المبادرة الفورية للوصول إلى خدمات الطوارئ أو مسارات الحماية المحلية أو مختص موثوق؛ وتلتزم هذه الصفحة بإرشادات التواصل الآمن الدولية التي تتجنب التفاصيل المؤذية وتبرز إمكانية الدعم والتعافي.',
        bodyEn:
          'Specialized trauma assessment is vital when nightmares, hypervigilance, numbness, or avoidance disrupt life for weeks. Whenever ongoing violence, severe disconnection from reality, or thoughts of harming oneself or others arise, immediate connection to local emergency services, safeguarding channels, or a trusted clinician is essential. Consistent with international safe-messaging guidance, this entry avoids graphic descriptions and emphasizes that safe, dignified help exists.',
        citationIds: ['REF-E-002', 'REF-P-001', 'REF-P-002'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يجب أن أحكي كل تفاصيل الصدمة لشخص مقرب حتى أرتاح؟',
        a: 'لا. ليس السرد التفصيلي واجبًا ولا آمنًا لكل إنسان في كل وقت؛ ويمكن بناء الأمان والتثبيت أولًا، وترك معالجة الذاكرة المؤلمة لقرار واعٍ مع معالج متخصص عندما تصبح الظروف آمنة.',
      },
      {
        q: 'هل الصمت عن الأذى أو قبول العودة لمؤذٍ جزء من الصبر؟',
        a: 'لا. لا يُسوِّغ الصبر البقاء في خطر نشط أو التستر على إيذاء يهدد النفس أو الأطفال؛ حفظ الكرامة والسلامة مقدّم.',
      },
    ],
    faqsEn: [
      {
        q: 'Do I have to tell a loved one every detail of a traumatic event to heal?',
        a: 'No. Detailed recounting is neither mandatory nor always safe; stabilization comes first, and deeper processing belongs in paced, voluntary work with a trauma-trained clinician.',
      },
      {
        q: 'Does patience require staying silent about ongoing harm?',
        a: 'No. Patience never mandates enduring active danger or shielding abuse; safety and dignity come first.',
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تكرار سؤال الضحية عن تفاصيل ما جرى يساعدها على النسيان والتعافي.',
      'لوم الناجي على ردود فعله الجسدية أو النفسية أثناء الصدمة كالتجمّد أو التبلّد المؤقت.',
    ],
    misconceptionsEn: [
      'Believing repeated questioning about graphic details speeds up trauma healing.',
      'Blaming survivors for involuntary survival responses such as freezing or temporary numbness.',
    ],
    refIds: ['REF-P-026', 'REF-P-001', 'REF-P-002', 'REF-P-019', 'REF-E-002', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 7. M06.B03.C01.S01.A07 — التعامل مع الفقد
  // ---------------------------------------------------------------------------
  'M06.B03.C01.S01.A07': {
    articleId: 'M06.B03.C01.S01.A07',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة والعشرين (مدخل تطبيقي): يستعرض مسار التكيّف مع الفقد بمرونة زمنية وثقافية ويربط الصبر الجميل بالرحمة الأسرية، محيلًا إلى التفريق السريري عن الاكتئاب والفقد المطوّل في المجلد الخامس دون تكرار.',
    editorialNoteEn:
      'Phase 28 authoring (applied entry): frames grieving after loss as a flexible, culturally rooted process honoring dignified patience and compassionate support, linking to Volume V’s distinction from depression and prolonged grief.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical, Sharia, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية وشرعية بشرية لتدقيق معايير اضطراب الحزن المطوّل ومواءمتها مع أعراف الحداد الثقافية المتنوعة',
      'مطابقة أرقام الصفحات لرواية «تدمع العين ويحزن القلب» في نسخة صحيح البخاري المعتمدة',
    ],
    openVerificationItemsEn: [
      'Independent human clinical and Sharia review aligning prolonged-grief indicators with diverse cultural mourning norms',
      'Print-copy verification for the Sahih al-Bukhari narration on grief and tears',
    ],
    sections: [
      {
        key: 'loss_flexible_tasks_not_rigid_stages',
        headingAr: 'التكيّف مع الفقد: مسار متموج لا مراحل جامدة بمواعيد صارمة',
        headingEn: 'Adapting to Loss: Flexible Tasks Rather Than Rigid Stages',
        epistemicTag: 'P',
        bodyAr:
          'يتصور كثير من الناس أن الحداد يمضي في خط مستقيم صارم ينتهي بتاريخ محدّد، فيشعر المفجوع بالذنب حين تعود موجة الشوق بعد شهور أو في ذكرى سنوية. وتقدّم أدبيات ووردن المعاصرة في إرشاد الفقد إطارًا أكثر واقعية ورحمة يقوم على مهام متدرّجة ومرنة: استيعاب حقيقة الفقد، ومعايشة ألم الحزن بالقدر المحتمل، والتكيّف التدريجي مع تفاصيل الحياة بعد غياب الفقيد، وإيجاد صلة وفاء صحية بالذكرى دون تجمّد عن الحاضر.\n\nولا يشمل الفقد وفاة الأحبة وحدها، بل قد يمتد إلى فقدان الصحة أو الوطن أو الوظيفة أو العلاقة أو الإحساس بالأمان، ولكل خسارة وزنها ووقتها المستحق من الرعاية والصبر.',
        bodyEn:
          'Many people imagine grief runs along a neat straight line with a strict deadline, leaving mourners ashamed when longing surges back months later or around anniversaries. J. William Worden’s clinical handbook replaces rigid stage expectations with flexible, revisited tasks: accepting the reality of the loss, processing grief’s pain safely, adjusting to life without what was lost, and carrying an enduring, healthy bond with memory while remaining open to ongoing life.\n\nLoss extends beyond bereavement to include health, home, livelihood, safety, or cherished relationships—each deserving gentle acknowledgment.',
        citationIds: ['REF-P-027'],
      },
      {
        key: 'sabr_jamil_and_mercy',
        headingAr: 'الصبر الجميل في الهدي الشرعي وحق الدموع',
        headingEn: 'Dignified Patience and the Right to Weep',
        epistemicTag: 'Q',
        bodyAr:
          'يقدّم القرآن الكريم معنى الصبر الجميل بوصفه ثباتًا كريمًا يخلو من السخط المؤذي والشكوى الظالمة للناس، دون أن يصادر ألم القلب أو يمنع الدمعة. وفي صحيح البخاري يُنقل عند فقد النبي صلى الله عليه وسلم لابنه إبراهيم قوله الهادئ الرحيم: إن العين تدمع والقلب يحزن ولا نقول إلا ما يرضي الرب.\n\nإن هذا النموذج يبطل كل خطاب جاف يلوم المفجوع على البكاء أو يدفعه لتجاوز مصابه بسرعة مزيّفة؛ فالحزن الصادق دليل محبة ووفاء، والرحمة تقضي بإكرام المفجوع وحفظ مساحة له كي يتنفس ألمه بصدق.',
        bodyEn:
          'The Quran introduces dignified patience (*sabr jamil*) as steady composure free of destructive resentment—never forbidding sorrow itself. In Sahih al-Bukhari, upon losing his young son Ibrahim, the Prophet affirmed that the eyes weep and the heart grieves while words stay anchored in gratitude and grace.\n\nThat precedent refutes cold rebukes that shame mourners for crying or demand rushed closure. Honest grief honors love and memory.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'compassionate_community_support',
        headingAr: 'الدعم الأسري والمجتمعي المفيد مقابل المواساة المؤذية',
        headingEn: 'Helpful Community Care vs. Painful Platitudes',
        epistemicTag: 'P',
        bodyAr:
          'غالبًا ما تكون المساعدة العملية الصامتة—إعداد وجبة، أو رعاية شؤون الأبناء مؤقتًا، أو الجلوس الهادئ دون استعجال الكلام—أبلغ أثرًا من عشرات العبارات الجاهزة. وتنصح إرشادات الدعم بتجنّب الجمل التي تقارن المصائب أو تعد بأن «الألم سيزول فورًا»، وإتاحة الفرصة للمفجوع ليتذكّر فقيده أو يسكت كما يشاء مع استمرار التواصل اللطيف بعد انقضاء الأيام الأولى للعزاء حين يبدأ الشعور الحقيقي بالفراغ.',
        bodyEn:
          'Quiet practical kindness—sharing meals, helping with errands, or sitting calmly without forcing advice—often comforts far more than scripted speeches. Helpful companions avoid minimizing comparisons or promising instant relief, invite stories if welcomed, and keep showing up weeks after early condolences fade and silence sets in.',
        bulletsAr: [
          'تجنّب فرض توقيت نهائي للحداد أو مقارنة حزن شخص بقدرة شخص آخر.',
          'حماية حقوق الأرملة واليتيم والكبير في الأسرة من العزلة والقرارات المالية المتعجلة.',
          'السؤال المباشر عن نوع المساندة المرغوبة بدل افتراض ما يحتاج إليه المفجوع.',
        ],
        bulletsEn: [
          'Refusing to impose rigid mourning deadlines or compare one person’s sorrow to another’s.',
          'Shielding bereaved elders, spouses, and children from isolation and rushed decisions.',
          'Asking gently what kind of practical help feels welcome instead of guessing.',
        ],
        citationIds: ['REF-P-027'],
      },
      {
        key: 'prolonged_grief_referral',
        headingAr: 'متى يُستدعى دعم مختص في الفقد؟',
        headingEn: 'When Specialized Grief Support Is Warranted',
        epistemicTag: 'P',
        bodyAr:
          'بينما يتكيّف معظم الناس تدريجيًا بدعم الأسرة والمجتمع، توضّح الأدلة التصنيفية الحديثة أن بقاء الألم شديدًا ومُشلًّا لشهور طويلة دون أي خفوت في الحنين المؤلم أو القدرة على أداء مهام الحياة—أو اقتران الفقد بصدمة عنيفة أو اكتئاب عميق أو أفكار إيذاء النفس—يستدعي تقييمًا نفسيًا أو طبيًا متخصصًا. فالمتابعة المهنية تحفظ الوفاء للفقيد ولا تهدف إلى محو ذكراه، بل إلى تمكين الحي من مواصلة حياته بكرامة وأمان.',
        bodyEn:
          'Although many mourners gradually adapt with family and community care, contemporary diagnostic manuals note that unremitting, incapacitating grief lasting many months—especially alongside traumatic loss, major depression, or thoughts of self-harm—calls for specialized grief or clinical evaluation. Professional support never erases memory; it helps the living carry love forward safely.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-027'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يعود الحزن بعد أشهر دليلًا على أنني لم أتعافَ؟',
        a: 'لا. من الطبيعي تمامًا أن تتجدد موجات الشوق في المناسبات والذكريات؛ والمهم أن تظل الحياة اليومية قابلة للاستمرار تدريجيًا.',
      },
      {
        q: 'هل يتعارض إرشاد الفقد النفسي مع الإيمان بالقدر؟',
        a: 'لا؛ بل يعين المتألم على التعامل الرحيم مع ألمه الإنساني وتقبّل الدعم المناسب دون إنكار المعنى الإيماني للوفاء والصبر.',
      },
    ],
    faqsEn: [
      {
        q: 'Does feeling a wave of grief months later mean I have not healed?',
        a: 'No. Returning waves around anniversaries and milestones are entirely ordinary as long as daily life remains gradually livable.',
      },
      {
        q: 'Does grief counseling contradict religious acceptance of loss?',
        a: 'No. Skilled grief care supports the emotional pain of bereavement while honoring the mourner’s faith, memories, and values.',
      },
    ],
    misconceptionsAr: [
      'إلزام المفجوع بتجاوز حزنه خلال أسابيع معدودة واعتبار طول الحداد ضعفًا في الصبر.',
      'الاكتفاء بمواساة الأيام الأولى وترك المفجوع وحيدًا بعد ذلك.',
    ],
    misconceptionsEn: [
      'Expecting grief to vanish within a few weeks and shaming lingering longing as impatience.',
      'Showing up only during the first days of condolences and disappearing once silence arrives.',
    ],
    refIds: ['REF-P-027', 'REF-Q-001', 'REF-S-001', 'REF-P-001', 'REF-P-002'],
  },

  // ---------------------------------------------------------------------------
  // 8. M06.B03.C01.S01.A08 — التعافي من الإدمان [HIGH SENSITIVITY]
  // ---------------------------------------------------------------------------
  'M06.B03.C01.S01.A08': {
    articleId: 'M06.B03.C01.S01.A08',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة والعشرين (مدخل تطبيقي — حساسية مرتفعة جدًا): يرسّخ أن التعافي من الإدمان مسار طبي ونفسي واجتماعي متكامل، ويحذّر بصرامة من خطورة الانسحاب المفاجئ غير المراقَب طبيًا، مع صفر جرعات أو وصفات دوائية، وصفر وصم أو شماتة.',
    editorialNoteEn:
      'Phase 28 authoring (applied entry — HIGH SENSITIVITY): frames addiction recovery as structured medical, psychological, and social care, issuing a strict warning against unsafe unsupervised withdrawal/detox, with zero dosing guidance and zero shaming.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية في طب الإدمان والنفسية والشرعية البشرية إلزامية ولم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; mandatory independent human addiction-medicine, clinical psychology, and Sharia reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية بشرية متخصصة في طب الإدمان لتدقيق تحذيرات أعراض الانسحاب الخطرة ومسارات الإحالة للطوارئ',
      'مراجعة شرعية وحقوقية لضوابط حماية كرامة المتعافي وأسرته ورفض الوصم والشماتة',
    ],
    openVerificationItemsEn: [
      'Mandatory human addiction-medicine review of dangerous withdrawal warnings and emergency referral pathways',
      'Human Sharia and rights review reinforcing dignity, confidentiality, and anti-stigma ethics',
    ],
    sections: [
      {
        key: 'addiction_recovery_structured_care',
        headingAr: 'التعافي مسار طبي ونفسي واجتماعي لا اختبار قوة إرادة',
        headingEn: 'Recovery Is Structured Biopsychosocial Care, Not Mere Willpower',
        epistemicTag: 'P',
        bodyAr:
          'يتعذّر اختزال الإدمان—سواء تعلّق بمواد كيميائية أو سلوكيات قهرية مدمّرة—في ضعف خلق أو قلة توبة؛ إذ توثّق المعايير التشخيصية المعاصرة تغيّرات فعلية في دوائر المكافأة وضبط الاندفاع والاستجابة للتوتر تجعل الإقلاع المنفرد محفوفًا بالمعاناة والانتكاس. ومن هنا لا يتحقق التعافي الراسخ بالشعارات أو الوعود الحماسية وحدها، بل عبر خطة علاجية متكاملة تجمع بين التقييم الطبي والنفسي المتخصص، وبيئة آمنة تقلّل التعرّض للمثيرات، وشبكة دعم حقيقية، وإعادة بناء المعنى والمسؤولية اليومية.\n\nولا يقلّل هذا الفهم من المسؤولية الأخلاقية عن اتخاذ خطوة العلاج، بل يوجّهها إلى المكان الصحيح: طلب المساعدة المهنية بصدق وشجاعة بدل الكتمان المدمّر.',
        bodyEn:
          'Addiction—whether involving psychoactive substances or severe compulsive behaviors—cannot be reduced to weak morality or lack of repentance. Modern diagnostic frameworks document lasting changes in reward, stress, and impulse-control pathways that make isolated willpower struggles grueling. Durable recovery relies on structured care integrating medical and psychological treatment, safer environments, trustworthy support, and renewed daily meaning.\n\nThis clinical lens never erases agency; it directs responsibility wisely—toward honest, courageous help-seeking rather than isolating secrecy.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-025'],
      },
      {
        key: 'addiction_medical_withdrawal_warning',
        headingAr: 'تحذير طبي حاسم: خطورة الانسحاب المفاجئ دون إشراف',
        headingEn: 'Critical Medical Safety Warning: Unsupervised Withdrawal Risks',
        epistemicTag: 'P',
        bodyAr:
          'لا يجوز التوقّف المفاجئ غير المراقَب طبيًا عن بعض المواد المسببة للإدمان—لا سيما الكحول أو المهدّئات المنوِّمة أو المواد الثقيلة—لأن أعراض الانسحاب قد تتطور إلى مضاعفات جسدية ونفسية خطرة تهدّد الحياة. ولا يقدّم هذا المدخل أي خطط لإزالة السموم المنزلية أو أي أسماء أو جرعات أدوية أو تعليمات لتعديل علاج طبي؛ بل يؤكّد أن الخطوة الأولى الآمنة هي استشارة طبيب أو مركز علاج إدمان مرخَّص لتقييم درجة الخطورة ووضع برنامج إشراف مناسب.',
        bodyEn:
          'Stopping certain substances abruptly without medical oversight—especially alcohol, sedatives, or heavy depressants—can precipitate severe, potentially life-threatening withdrawal complications. This article provides no home-detox recipes, drug names, dosages, or instructions to alter prescriptions. The safest first step is direct evaluation by a licensed physician or accredited addiction-treatment team.',
        bulletsAr: [
          'التوجّه الفوري للطوارئ أو الطبيب عند ظهور هياج شديد أو ارتباك أو حمّى أو تشنّجات أو تدهور حاد في التنفس والوعي.',
          'حفظ حق المريض في الخصوصية التامة داخل المنشآت العلاجية وعدم التشهير به أو بأسرته.',
          'تقييم الاضطرابات المصاحبة كالقلق والاكتئاب أو الصدمة التي كثيرًا ما تغذّي الحلقة الإدمانية.',
        ],
        bulletsEn: [
          'Seeking emergency medical help immediately for severe agitation, confusion, fever, seizures, or breathing/consciousness shifts.',
          'Protecting strict confidentiality and shielding recovering individuals and families from public shaming.',
          'Screening for co-occurring depression, anxiety, or trauma that frequently drives addictive cycles.',
        ],
        citationIds: ['REF-P-021', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'addiction_environment_and_purpose',
        headingAr: 'إعادة تصميم البيئة وبناء المعنى البديل والعلاقات الصحية',
        headingEn: 'Safe Environments, Purpose, and Renewed Social Bonds',
        epistemicTag: 'P',
        bodyAr:
          'تشير أدبيات مارلات ودونوفان في التعافي واستمراره إلى أن التوقف عن المادة أو السلوك ليس سوى البداية، وأن الثبات يحتاج تغييرًا واقعيًا في الروتين والصحبة ومصادر الإجهاد. ويشمل ذلك إبعاد المثيرات الميسورة الوصول، والانخراط في مجموعات دعم منظّمة أو متابعة علاجية مستمرة، واستثمار الفراغ في عمل نافع أو رياضة معتدلة أو علاقات صادقة تعيد الإحساس بالكرامة والانتماء.\n\nوفي الإطار الأخلاقي للموسوعة يتجلّى الزهد والرحمة في عدم اختزال الإنسان في ماضيه المؤلم، وعدم ربط كرامته بمكانته المالية أو المظهرية، بل إبقاء باب التوبة والأمل والإصلاح مفتوحًا دون شماتة أو يأس.',
        bodyEn:
          'Marlatt and Donovan’s recovery literature emphasizes that halting substance or compulsive behavior marks the beginning—not the finish line—of healing. Long-term stability depends on realistic shifts in routines, triggers, peer circles, and stress habits, supported by structured counseling or accredited recovery communities, purposeful work, and dignified relationships.\n\nWithin the encyclopedia’s ethical horizon, Zuhd and mercy refuse to define a human life solely by its hardest chapter, keeping hope and honest renewal wide open without gloating or despair.',
        citationIds: ['REF-P-025', 'REF-I-001'],
      },
      {
        key: 'addiction_family_and_crisis',
        headingAr: 'دور الأسرة المتوازن وعلامات الخطر العاجلة',
        headingEn: 'Healthy Family Support and Urgent Crisis Indicators',
        epistemicTag: 'E',
        bodyAr:
          'تحتاج الأسرة بدورها إلى إرشاد يحفظ حدودها وأمانها النفسي والمادي، فلا تغرق في التغطية السلبية المُمكِّنة للإدمان ولا تنحدر إلى العنف والطرد والشماتة. وتلزم الاستعانة العاجلة بالطوارئ أو المختصين إذا رافق الإدمان خطر جرعة زائدة أو عنف أسري أو أفكار إيذاء النفس، مع الالتزام التام بخطاب التواصل الآمن الخالي من التوصيفات الصادمة أو المؤذية.',
        bodyEn:
          'Families also deserve guidance on healthy boundaries—neither enabling destructive patterns out of fear nor resorting to violence, humiliation, or abandonment. Immediate emergency or specialist care is mandatory whenever overdose risk, domestic danger, or self-harm thoughts appear, guided by respectful safe-messaging standards.',
        citationIds: ['REF-E-002', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يكفي حبس الشخص في المنزل لإجباره على التعافي؟',
        a: 'لا. الاحتجاز المنزلي غير الطبي يفتقر إلى الأمان وقد يعرّض المصاب لمضاعفات انسحابية خطرة ولا يعالج الجذور النفسية والبيئية أو خطر الانتكاس. المسار الصحيح هو الرعاية المهنية المرخصة.',
      },
      {
        q: 'هل تعني الحاجة إلى علاج دوائي أو سريري ضعف التوبة؟',
        a: 'لا على الإطلاق. التوبة الصادقة تنسجم مع الأخذ بالأسباب الطبية والنفسية المشروعة لحفظ النفس والعقل.',
      },
    ],
    faqsEn: [
      {
        q: 'Is locking someone at home enough to force recovery?',
        a: 'No. Non-medical confinement lacks safety, risks dangerous withdrawal complications, and fails to address underlying triggers or relapse prevention. Accredited professional care is the safe path.',
      },
      {
        q: 'Does needing medical or clinical addiction care weaken repentance?',
        a: 'Not at all. Sincere moral renewal aligns fully with seeking lawful medical and psychological help to protect life and mind.',
      },
    ],
    misconceptionsAr: [
      'إهانة المتعافي وتعييره بماضيه بدعوى الردع، والصحيح أن الخزي المفرط يزيد خطر الكتمان والانتكاس.',
      'محاولة التوقّف المنزلي المفاجئ عن المواد الخطرة دون إشراف طبي.',
    ],
    misconceptionsEn: [
      'Shaming recovering people as “deterrence,” when harsh stigma actually fuels secrecy and relapse.',
      'Attempting abrupt home detox from high-risk substances without physician supervision.',
    ],
    refIds: ['REF-P-025', 'REF-P-001', 'REF-P-002', 'REF-P-021', 'REF-E-002', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 9. M06.B03.C01.S01.A09 — الوقاية من الانتكاس
  // ---------------------------------------------------------------------------
  'M06.B03.C01.S01.A09': {
    articleId: 'M06.B03.C01.S01.A09',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثامنة والعشرين (مدخل تطبيقي — حساسية مرتفعة): يختم الكتاب الثالث بخطة علمية عملية للوقاية من الانتكاس في الإدمان وفي التعافي النفسي العام، مع التمييز الحاسم بين الزلة العابرة والانتكاس الكامل، وتأكيد الاستجابة السريعة الرحيمة دون يأس.',
    editorialNoteEn:
      'Phase 28 authoring (applied entry — elevated sensitivity): closes Book 3 with an evidence-informed relapse-prevention framework covering addiction and broader mental-health recovery, separating a single lapse from full relapse and urging swift, compassionate re-engagement.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية وطبية الإدمان واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical psychology, addiction-medicine, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية بشرية لتدقيق مؤشرات الانتكاس في الاضطرابات النفسية المتكررة مقارنةً بالإدمان',
    ],
    openVerificationItemsEn: [
      'Independent human clinical review tailoring relapse indicators across substance recovery and recurrent mood/anxiety conditions',
    ],
    sections: [
      {
        key: 'relapse_as_gradual_process',
        headingAr: 'الانتكاس مسار تدريجي يبدأ قبل السلوك الظاهر',
        headingEn: 'Relapse Often Unfolds Gradually Before Visible Return',
        epistemicTag: 'P',
        bodyAr:
          'لا يقع الانتكاس عادةً فجأة بلا مقدمات؛ بل يبدأ في كثير من الأحيان بسلسلة إشارات مبكرة متراكمة: إهمال النوم والوجبات، أو الانسحاب الصامت من الجلسات والداعمين، أو تضخّم التوتر دون تعبير، أو عودة الثقة المفرطة بالقدرة على «الاختبار الآمن» قرب المثيرات القديمة. وقد أوضح نموذج مارلات ودونوفان أن الوعي بهذه المواقف عالية الخطورة قبل الوصول إليها يمكّن المتعافي من التصرف بهدوء بينما تكون الخيارات أسهل وأوسع.',
        bodyEn:
          'Relapse rarely strikes out of thin air; it typically builds through subtle early warnings—neglected sleep or meals, pulling back from appointments and supportive people, bottled-up stress, or overconfident testing of old triggers. Marlatt and Donovan’s prevention model clarifies that spotting high-risk situations early lets a recovering person adjust course while calm, safe options are still wide open.',
        citationIds: ['REF-P-025'],
      },
      {
        key: 'lapse_vs_full_relapse',
        headingAr: 'التمييز المنقذ بين الزلة العابرة والانتكاس الكامل',
        headingEn: 'The Protective Distinction Between a Lapse and Full Relapse',
        epistemicTag: 'P',
        bodyAr:
          'من أخطر الأفخاخ المعرفية ما يصفه الباحثون بـ«أثر خرق الامتناع»؛ أي تحوّل هفوة واحدة عابرة إلى حكم قاطع بالانهيار: «ضاع كل جهدي فلا فائدة من الاستمرار». وتدعم المراجعات المعرفية السلوكية والعلاج بالقبول والالتزام إعادة تأطير الزلة كإنذار تعليمي يستلزم التوقف الفوري وإعادة الاتصال بالمختص والداعمين، لا كحكم إعدام يفتح الباب للغرق الكامل.\n\nويمتد هذا المنطق الرحيم إلى التعافي من القلق والاكتئاب والوسواس كذلك؛ فعودة أسبوع متعب بعد تحسّن أشهر لا تعني العودة إلى نقطة الصفر، ولا تبرر التوقف الذاتي عن أي علاج أو دواء يتابعه الطبيب.',
        bodyEn:
          'A pivotal trap highlighted in relapse research is the abstinence violation effect—turning one brief slip into sweeping despair: “Everything is ruined, so why stop now?” Cognitive-behavioral and ACT-informed frameworks teach people to view a lapse as an urgent cue to pause, review what happened, and re-engage clinical support immediately—never as proof of total failure.\n\nThe same merciful framing applies beyond addiction to anxiety, depression, or OCD recovery: a rough week after months of progress is not starting from zero, and never justifies stopping prescribed care without a physician.',
        bulletsAr: [
          'إعداد بطاقة شخصية مختصرة تضم أبرز الإشارات المبكرة وأرقام المختص والشخص الموثوق.',
          'تحديد خطوات استجابة فورية خلال أول أربع وعشرين ساعة عند ظهور توتر حاد أو زلة.',
          'مراجعة سبب الثغرة بأمانة هادئة بدل الخجل الصامت الذي يحوّل العثرة إلى عزلة خطيرة.',
        ],
        bulletsEn: [
          'Keeping a brief written plan listing early warning cues alongside clinician and trusted-contact numbers.',
          'Committing to clear 24-hour re-engagement steps if acute stress or a slip occurs.',
          'Reviewing what triggered the gap honestly instead of retreating into silent shame.',
        ],
        citationIds: ['REF-P-025', 'REF-P-024', 'REF-P-018'],
      },
      {
        key: 'sustaining_recovery_habits',
        headingAr: 'المتابعة المستمرة وبناء حياة تتجاوز مجرد الامتناع',
        headingEn: 'Ongoing Monitoring and Life Beyond Mere Abstinence',
        epistemicTag: 'P',
        bodyAr:
          'لا تحمي الوقاية من الانتكاس عبر الحراسة الخائفة فقط، بل عبر بناء بدائل حقيقية تغذي الكرامة والسكينة: متابعة طبية ونفسية منتظمة وفق التقييم المهني، وعلاقات أمينة لا تساير الخطر، وأوقات راحة متزنة تحمي من الاحتراق، وأنشطة تمنح اليوم معنى متجددًا. كما تستند هذه الخطة إلى الممارسة القائمة على الدليل التي تكيّف وتيرة المتابعة مع ظروف كل فرد وقيمه.',
        bodyEn:
          'Sustainable recovery does not rely on fearful vigilance alone; it flourishes through regular follow-up scaled to clinical need, trustworthy relationships, balanced rest guarding against burnout, and purposeful daily commitments—consistent with evidence-based practice tailored to each person’s values and context.',
        citationIds: ['REF-P-021', 'REF-P-025'],
      },
      {
        key: 'relapse_hope_and_dignity',
        headingAr: 'الأمانة والشجاعة في العودة دون يأس',
        headingEn: 'Courageous Return Without Despair',
        epistemicTag: 'I',
        bodyAr:
          'يعكس إقرار العثرة والرجوع السريع إلى الرعاية روح الفروسية والرحمة معًا؛ فالمعيار ليس عصمة مصطنعة من التعثر، بل سرعة الاستدراك والصدق مع المختص والأهل، وعدم إغلاق باب الأمل مهما تكررت المحاولات. ومع إتمام هذا الكتاب الثالث يظل مسار التكامل المؤسسي والإحالة العاجلة مفصَّلًا في الكتاب الرابع القادم دون استباق.',
        bodyEn:
          'Admitting a stumble promptly and returning to care unites responsible courage and mercy. Maturity is never measured by flawless perfection, but by honest, swift re-engagement and refusing to shut the door on hope. Broader institutional faith-clinical integration and urgent referral governance remain reserved for Book 4.',
        citationIds: ['REF-I-001', 'REF-P-021'],
      },
    ],
    faqsAr: [
      {
        q: 'هل تعني الزلة الواحدة أن كل ما بذلته في التعافي قد ضاع؟',
        a: 'لا. تظل المهارات والمعارف والخطوات التي بُنيت رصيدًا قائمًا؛ والأهم هو إيقاف الاسترسال والعودة فورًا إلى خطة المتابعة والمختص.',
      },
      {
        q: 'متى يُفضّل مراجعة الطبيب عند عودة أعراض القلق أو الاكتئاب بعد التحسّن؟',
        a: 'فور ملاحظة استمرار الأعراض لعدة أيام أو عودة اضطراب النوم والوظيفة اليومية؛ لأن التدخل المبكر يجعل التعديل أيسر وأكثر أمانًا، مع تجنّب تغيير أي دواء ذاتيًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Does a single slip erase all previous recovery progress?',
        a: 'No. Every skill, insight, and sober day remains part of your foundation; stopping the spiral promptly and re-engaging support protects long-term recovery.',
      },
      {
        q: 'When should someone contact their clinician if anxiety or depression symptoms return?',
        a: 'Early—as soon as sleep, mood, or functioning shifts persistently for days—since early adjustment is safer and easier, without ever changing prescriptions on one’s own.',
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن استكمال برنامج علاجي أولي يعني انتهاء الحاجة إلى المتابعة والوقاية إلى الأبد.',
      'تفسير أي تراجع مؤقت كفشل شخصي دائم يبرر الاستسلام الكامل أو إخفاء الأمر عن المختص.',
    ],
    misconceptionsEn: [
      'Assuming finishing an initial treatment block guarantees permanent immunity without maintenance.',
      'Interpreting any temporary setback as total personal failure justifying secrecy or giving up.',
    ],
    refIds: ['REF-P-025', 'REF-P-024', 'REF-P-021', 'REF-P-018', 'REF-I-001'],
  },
};
