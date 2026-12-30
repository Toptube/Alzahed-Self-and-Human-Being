import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M06.B03 (Part B: A06–A09)
 * Trauma Recovery, Healing After Loss, Addiction Recovery, Relapse Prevention.
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع فصل معرفي صارم بين التأصيل الشرعي والرؤية النفسية والدليل الطبي والتوجيه الروحي.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, enforcing strict separation across scriptural framing, psychology, clinical evidence, and spiritual care.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو الطبية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and clinical specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M06_B03_B: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M06.B03.C01.S01.A06': {
    articleId: 'M06.B03.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يعرض مراحل التعافي الآمن من الصدمات النفسية بحساسية عالية، ويدين إجبار الناجي على المواجهة المبكرة أو لوم نفسه.',
      importanceEn: 'Maps staged, trauma-informed recovery with deep dignity, condemning forced retelling or survivor blame.',
      scopeAr: 'تأثير الصدمة في الجهاز العصبي والذاكرة، مراحل الأمان والاستقرار، التمييز عن الصبر السلبي، والعلاج المتخصص والطوارئ.',
      scopeEn: 'Trauma effects on memory and nervous system, staged safety and stabilization, ethical anti-blame framing, and specialized care.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي عالي الحساسية في كتاب التعامل مع الأزمات والاضطرابات.',
      sizeRationaleEn: 'Major high-sensitivity clinical subtopic on trauma stabilization and recovery.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'understanding_trauma_impact',
        headingAr: 'كيف تؤثر الصدمة النفسية في الإحساس بالأمان والذاكرة والجسد',
        headingEn: 'How Psychological Trauma Disrupts Safety, Memory, and Body',
        epistemicTag: 'P',
        bodyAr:
          'تحدث الصدمة النفسية حين يتعرض الإنسان لحدث شديد يتجاوز قدرته اللحظية على الاحتمال أو الحماية — كالعنف أو الاعتداء أو الحوادث المروعة أو الفقد الصادم أو النزوح والحروب — فينغرس في الجهاز العصبي انطباع عميق بأن الخطر ما زال حاضرًا حتى بعد انتهاء الحادث فعليًا. ومن ثم تتنوع الاستجابات الطبيعية بعد الصدمة بين استعادة مفاجئة للذكريات المؤلمة أو الكوابيس، وبين اليقظة المفرطة وسرعة الفزع، وبين الخدر العاطفي أو التباعد الصامت عن الناس والأماكن المذكِّرة.\n\nولا تعني هذه الأعراض ضعفًا في الإرادة ولا عطبًا دائمًا في الإنسان؛ بل هي محاولات اضطرارية من منظومة البقاء لحماية صاحبها وسط هول شديد. وتبدأ الرحلة الشافية حين يجد الناجي من يقرّ بثقل ما مرّ به دون استصغار أو إنكار أو تعجيل.',
        bodyEn:
          'Psychological trauma arises when an overwhelming event—violence, abuse, severe accident, sudden bereavement, disaster, or conflict—exceeds a person’s capacity for protection in that moment, leaving the nervous system wired as though danger remains active long after the event ends. Resulting reactions span intrusive memories and nightmares, constant hypervigilance and startle responses, emotional numbness, irritability, and quiet avoidance of reminders.\n\nNone of these responses signal weak character, moral failure, or permanent ruin; they reflect involuntary survival adaptations forged under extreme threat. Real healing starts when survivors meet steady acknowledgment of what happened without minimization, skepticism, or hurried slogans.',
        citationIds: ['REF-P-026', 'REF-P-001'],
      },
      {
        key: 'dignity_and_anti_blame',
        headingAr: 'حفظ كرامة الناجي ورفض ثقافة لوم الضحية باسم الدين أو العرف',
        headingEn: 'Protecting Survivor Dignity and Rejecting Blame in Any Name',
        epistemicTag: 'I',
        bodyAr:
          'يُضاعف لوم الناجي أو إلقاء مسؤولية الأذى عليه — أو الضغط عليه لمسامحة المعتدي قسرًا قبل تحقيق الأمان والعدل — عمق الجرح الصدمي ويعطل مسار الشفاء. ويقرر المنظور الأخلاقي والشرعي لهذه الموسوعة بوضوح تام أن المسؤولية عن الاعتداء والظلم تقع على عاتق المعتدي وحده لا على من تعرض للأذى، وأن الصبر المشروع لا يعني الصمت عن الخطر أو القبول باستمرار الإساءة.\n\nولذلك تُحمى خصوصية قصة الناجي، ويُحترم حقه المطلق في تحديد ما يشاركه ومع من ومتى، كما يُحظر تداول تفاصيل معاناته مادةً للفضول أو الموعظة العامة.',
        bodyEn:
          'Blaming a survivor, implying they invited harm, or pressuring premature forgiveness before safety and accountability exist compounds traumatic injury and stalls recovery. Zahed’s ethical and Islamic compass states unambiguously that responsibility for abuse rests solely with the perpetrator—never the injured person—and that noble patience never commands silent endurance of ongoing danger.\n\nSurvivors retain full dignity over their story, deciding strictly what to disclose, to whom, and on what timeline, shielded from gossip, spectacle, or unsolicited sermons.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
      {
        key: 'stage_one_safety_stabilization',
        headingAr: 'المرحلة الأولى من التعافي: ترسيخ الأمان والاستقرار قبل أي استعادة',
        headingEn: 'Stage One: Establishing Safety and Stabilization First',
        epistemicTag: 'P',
        bodyAr:
          'تتفق المراجع السريرية الرائدة في علاج الصدمات — ومنها نموذج جوديث هيرمان الثلاثي — على أن أولى خطوات التعافي وأكثرها أهمية هي بناء الأمان الجسدي والنفسي واستقرار الحياة اليومية قبل الخوض في تفاصيل الحدث المؤلم. ويشمل ذلك الخروج من بيئة الخطر القائم، وحماية انتظام النوم والغذاء، وتعلم مهارات تهدئة الاستثارة الحادة والتثبيت الحسي عند هجمات الاسترجاع، وتحديد دائرة صغيرة موثوقة من الداعمين.\n\nأما إجبار الناجي على سرد تفاصيل الصدمة كاملة أمام أقارب أو غير مختصين بدعوى التنفيس السريع، فقد يعيد تنشيط الألم ويعرضه لإعادة صدمة مؤذية كان يمكن تفاديها تمامًا.',
        bodyEn:
          'Foundational trauma scholarship—including Judith Herman’s influential three-stage model—establishes physical and emotional safety as the mandatory first phase before exploring painful memories. Stabilization encompasses securing distance from ongoing threat, protecting sleep and nourishment, building practical grounding tools to calm sudden flashbacks, and identifying a small circle of genuinely trustworthy allies.\n\nPressuring a survivor to recount graphic details prematurely before untrained relatives or audiences risks triggering acute overwhelm and re-traumatization rather than genuine release.',
        citationIds: ['REF-P-026', 'REF-P-019'],
      },
      {
        key: 'stage_two_and_three_integration',
        headingAr: 'المعالجة المتخصصة وإعادة بناء المعنى والانتماء التدريجي',
        headingEn: 'Specialized Processing and Gradual Reconnection',
        epistemicTag: 'P',
        bodyAr:
          'متى استقرت أرضية الأمان والقدرة على تنظيم الانفعال، ينتقل التعافي مع اختصاصي نفسي مدرب في علاجات الصدمات إلى معالجة الذكريات المؤلمة بوتيرة متدرجة تحترم طاقة المراجع وتدمج الحدث ضمن تاريخ مضى وانتهى بدل أن يظل حاضرًا مسيطرًا على اللحظة. وتساعد المناهج المبنية على الدليل في تخفيف وطأة اللوم الذاتي والانفصال الوجداني واستعادة القدرة على الاختيار والثقة.\n\nوفي المرحلة اللاحقة تتسع دائرة الحياة مجددًا عبر إعادة الاتصال الآمن بالعمل والهوايات والعلاقات الصحية، مع استحضار البعد الروحي الرحيمي الذي يربط القلب بالأمل والعدالة والسكينة دون تسرع في التجميل الزائف للألم.',
        bodyEn:
          'Only once reliable stabilization holds does work move—with a clinician trained in trauma-focused modalities—toward paced processing that integrates the event into finished past history rather than a relentless present ambush. Evidence-based therapies gently loosen distorted self-blame, emotional constriction, and chronic vigilance, restoring capacity for choice and steady trust.\n\nIn the concluding stage of reconnection, daily life expands again through chosen work, restorative routines, and healthy relationships. Honest spiritual meaning supports hope, justice, and peace alongside—never glossing over—the real weight of what occurred.',
        citationIds: ['REF-P-026', 'REF-P-002'],
      },
      {
        key: 'clinical_evaluation_and_ptsd',
        headingAr: 'مؤشرات اضطراب ما بعد الصدمة ومتى نلجأ للطبيب النفسي',
        headingEn: 'Signs of Post-Traumatic Stress and Psychiatric Support',
        epistemicTag: 'P',
        bodyAr:
          'من الطبيعي أن تظهر ردود فعل قوية خلال الأيام والأسابيع الأولى عقب حادث جسيم، ثم تهدأ تدريجيًا بمرور الوقت والدعم الهادئ. غير أن استمرار الكوابيس والاسترجاع القسري والتوتر الشديد والتجنب المعطِّل للعمل والعلاقات لأكثر من شهر، أو تفاقم الأرق والاكتئاب وتعاطي المهدئات غير الموصوفة، يشير إلى أهمية التقييم المتخصص لاستقصاء اضطراب ما بعد الصدمة.\n\nوقد يُسهم الطبيب النفسي عند الاقتضاء في تخفيف شدة الأرق والكوابيس والقلق المستنزف عبر خطة دوائية مدروسة بالتكامل مع العلاج النفسي، مع مراقبة واضحة لأي إشارات لليأس الشديد أو إيذاء النفس تستلزم تدخلًا عاجلًا.',
        bodyEn:
          'Intense reactions are normal during the initial days and weeks after severe trauma, often softening gradually alongside calm support and safety. However, when flashbacks, nightmares, hyperarousal, numbing, or disabling avoidance persist beyond a month—or collide with worsening depression, sleeplessness, or unprescribed substance use—specialist assessment for post-traumatic stress disorder becomes essential.\n\nWhen appropriate, a psychiatrist can coordinate carefully monitored medication alongside trauma psychotherapy to ease relentless anxiety, nightmares, or mood collapse, while staying alert to any despair or self-harm risk needing urgent protection.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'family_and_spiritual_compassion',
        headingAr: 'دور الأسرة الواعية والمساندة الروحية غير الضاغطة',
        headingEn: 'Steady Family Care and Unpressured Spiritual Comfort',
        epistemicTag: 'I',
        bodyAr:
          'تقدم الأسرة أعظم هدية للناجي حين توفر له بيئة متوقعة وهادئة تخلو من الصراخ والمفاجآت والضغط لاستعادة طبيعته السابقة بسرعة مصطنعة. ويكفي في كثير من اللحظات قول عبارة بسيطة صادقة تؤكد الحضور والثبات دون تطفل على التفاصيل: أنا بجانبك ولست مضطرًا لشرح شيء الآن.\n\nوعلى الصعيد الروحي يظل الدعاء بالطمأنينة والعافية والرجاء المتزن في رحمة الله وعدله سندًا لطيفًا حين يُقدَّم برفق وصدق، وبعيدًا تمامًا عن خطاب العقوبة أو الإجبار على شعائر قد يعجز عنها المصاب مؤقتًا بسبب إنهاك الصدمة.',
        bodyEn:
          'Families give survivors an immense gift by keeping home life predictable, gentle, and free from sudden shouting or impatience to snap back to normal. Often the most healing words carry no interrogation at all—simply steady reassurance that you are safe here and never owe graphic explanations before you feel ready.\n\nQuiet prayer, mercy, and balanced trust in God’s justice similarly offer deep consolation when offered softly and free of guilt, punishment framing, or pressure to perform demanding routines while trauma exhaustion lingers.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
    ],
    refIds: ['REF-P-026', 'REF-P-001', 'REF-I-001', 'REF-E-002', 'REF-P-019', 'REF-P-002'],
  },

  'M06.B03.C01.S01.A07': {
    articleId: 'M06.B03.C01.S01.A07',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم معالم التكيف الصحي مع الفقد والموت بعيدًا عن القوالب الجامدة واللوم على الحزن الإنساني.',
      importanceEn: 'Guides compassionate adaptation to bereavement beyond rigid stages or shaming sorrow.',
      scopeAr: 'مهام الحداد المرنة عند ووردن، الهدي النبوي في الرحمة عند الفقد، الفقد المعقد، ومساندة الثكالى.',
      scopeEn: 'Worden tasks of mourning, Prophetic mercy in grief, prolonged grief indicators, and respectful support.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل إنساني تطبيقي لاحتواء الفقد ومراحل التكيف معه.',
      sizeRationaleEn: 'Compassionate applied care subtopic supporting healthy bereavement.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'grief_not_linear_formula',
        headingAr: 'الفقد لا يتبع جدولًا زمنيًا جامدًا ولا ينتهي بنسيان الفقيد',
        headingEn: 'Grief Follows No Rigid Clock and Never Demands Forgetting',
        epistemicTag: 'P',
        bodyAr:
          'يتصور كثيرون أن الحزن بعد فقد عزيز يسير في خط مستقيم من خمس مراحل مرتبة ينتهي بعدها الإنسان إلى النسيان التام. غير أن الأبحاث المعاصرة في الإرشاد بعد الفقد تؤكد أن الحداد تجربة فردية مرنة تتحرك على هيئة موجات متقلبة تتجدد في المناسبات والروائح والأماكن المألوفة، ولا تعني العودة إلى لحظة بكاء بعد أشهر من التماسك أي انتكاسة في الإيمان أو التعافي.\n\nفالمقصود الصحي من التكيف ليس محو محبة الفقيد أو طرد ذكراه، بل إيجاد مكان كريم ومستقر لها داخل الحياة المستمرة مع استرداد القدرة على الاهتمام بالنفس وبالأحياء من حولنا.',
        bodyEn:
          'Popular culture often portrays bereavement as a neat five-step assembly line ending in total closure. Contemporary grief research refutes that rigidity: mourning moves in unpredictable waves that swell around anniversaries, places, or quiet memories, and feeling a sudden rush of tears months later signifies love rather than failed recovery.\n\nHealthy adaptation never asks someone to erase the person lost; it weaves enduring affection respectfully into ongoing life while gradually restoring capacity to care for oneself and the living.',
        citationIds: ['REF-P-027', 'REF-P-001'],
      },
      {
        key: 'quran_sunnah_mercy_in_loss',
        headingAr: 'رحمة السنة النبوية والسكينة القرآنية عند المصيبة',
        headingEn: 'Prophetic Compassion and Quranic Peace in Bereavement',
        epistemicTag: 'S',
        bodyAr:
          'رسم النبي صلى الله عليه وسلم نموذجًا إنسانيًا بالغ الرقة عند فقد ابنه إبراهيم؛ فدمعت عيناه وقال إن العين تدمع والقلب يحزن ولا نقول إلا ما يرضي ربنا، وقرّر أمام استنكار البعض أن هذه الدمعة رحمة جعلها الله في قلوب عباده. ويجتمع هذا المشهد مع الهداية القرآنية للاسترجاع والصبر الواثق ليكوّن توازنًا نادرًا يحترم حرارة الفقد ويبعد القلب عن السخط أو اليأس المدمر.\n\nولذلك لا يُلام المكلوم على دموعه ولا يُجبر على التماسك المصطنع أمام الناس إثباتًا لرضاه، إذ يجمع الصبر الحق بين التسليم الإيماني والصدق الإنساني.',
        bodyEn:
          'The Prophet offered an unforgettable portrait of tender grief upon losing his son Ibrahim: eyes brimming with tears while affirming that the eye weeps, the heart aches, and only words pleasing to God are spoken—calling such tears mercy placed in human hearts. Paired with Quranic expressions of return and hope, revealed guidance unites honest sorrow with anchored trust.\n\nBereaved individuals must therefore never be shamed for weeping or pressured into brittle composure to prove faith; authentic patience honors both surrender and heartfelt grief.',
        citationIds: ['REF-S-001', 'REF-Q-001'],
      },
      {
        key: 'worden_tasks_of_mourning',
        headingAr: 'المهام الأربعة للتأقلم الصحي مع الفقد في الأدبيات السريرية',
        headingEn: 'Four Active Tasks of Mourning in Clinical Guidance',
        epistemicTag: 'P',
        bodyAr:
          'يقترح جيه ويليام ووردن في دليله المرجعي إطارًا عمليًا مرنًا يصف أربع مهام متدرجة يعود إليها المفجوع وفق إيقاعه الخاص: قبول واقعية الفقد عقليًا وعاطفيًا لا بمجرد الخبر النظري، ومعالجة ألم الحزن بدل تخديره بالإنكار المستمر، والتكيف مع البيئة الجديدة وما تغير فيها من أدوار ومسؤوليات يومية، ثم إعادة صياغة الرابطة المعنوية مع الفقيد بطريقة تسمح باستئناف الحياة بحب وأمل.\n\nويتيح هذا التصور فهمًا أرحم لتعثر بعض الأشخاص مؤقتًا، إذ تكمن الصعوبة غالبًا في مهمة محددة يمكن دعمها بهدوء دون استعجال أو لوم.',
        bodyEn:
          'In his landmark handbook, J. William Worden outlines four fluid tasks people revisit at their own pace: accepting the full reality of the loss, working honestly through the pain of grief instead of permanently numbing it, adjusting to daily life and shifted roles without the deceased, and finding an enduring inner connection while stepping forward into living.\n\nViewing bereavement as gentle tasks rather than rigid deadlines helps explain why certain seasons feel heavier and reveals specific areas where patient support helps most.',
        citationIds: ['REF-P-027'],
      },
      {
        key: 'varieties_of_loss',
        headingAr: 'اتساع معنى الفقد ليشمل ما يتجاوز الموت أيضًا',
        headingEn: 'Recognizing Losses Beyond Bereavement Alone',
        epistemicTag: 'I',
        bodyAr:
          'يُعد فقدان الأحبة بالموت أقسى صور الفقد وأوضحها، غير أن الإنسان يختبر أيضًا أنواعًا أخرى من الخسارة الصامتة تستحق الاعتراف ذاته، مثل فقد الصحة والقدرة الجسدية بعد مرض مزمن، أو انتهاء الزواج بالطلاق، أو ضياع وطن أو عمل ومصدر رزق. وكثيرًا ما تتفاقم المعاناة حين لا يعترف المحيط الاجتماعي بحق الشخص في الحزن على هذه الخسائر غير المرئية.\n\nوالإقرار العادل بقيمة ما فُقد — مع تجنب التهوين — يفتح باب التعافي الهادئ ويعين الإنسان على التدرج نحو فصل جديد أكثر واقعية.',
        bodyEn:
          'Losing a loved one to death remains grief’s starkest form, yet people also endure quiet losses deserving honest recognition: declining health or mobility, divorce, displacement, or sudden loss of livelihood. Pain sharpens whenever surrounding communities overlook these disenfranchised losses and expect effortless cheerfulness.\n\nNaming what vanished with fairness and warmth validates real sorrow and clears room for realistic steps toward a renewed chapter.',
        citationIds: ['REF-P-027', 'REF-Q-001'],
      },
      {
        key: 'respectful_support_after_loss',
        headingAr: 'أدب مساندة المكلومين وتجنب العبارات المرهقة',
        headingEn: 'Thoughtful Accompaniment Without Exhausting Platitudes',
        epistemicTag: 'I',
        bodyAr:
          'تتضاعف عزلة الفاقد حين تنقطع الزيارات والاهتمام بعد الأيام الأولى، لأن الثقل الحقيقي يبدأ غالبًا بعد هدوء مراسم العزاء وعودة الجميع إلى أعمالهم المعتادة. وتتجلى المساندة الصادقة في الاستمرار بالاتصال اللطيف، وذكر الفقيد بالخير دون تحرّج مصطنع، وتقديم مساعدة عملية محددة كإحضار طعام أو قضاء مشوار أو مرافقة الأبناء بدل السؤال العام الفضفاض إن احتجت شيئًا فاتصل.\n\nويُفضَّل تجنب الإلحاح على اتخاذ قرارات مالية أو سكنية مصيرية في الأشهر الأولى ريثما يستعيد الذهن صفاءه واتزانه.',
        bodyEn:
          'Isolation often deepens after initial ceremonies fade and everyone else returns to ordinary routines—precisely when emptiness grows loudest. Loyal support keeps showing up weeks and months later, remembers the deceased warmly without awkward silence, and offers concrete help—bringing a meal, running an errand, watching children—rather than vague lines like call if you need anything.\n\nFamilies likewise protect bereaved loved ones by discouraging rushed financial or housing upheavals during early fog whenever delay is possible.',
        citationIds: ['REF-S-001', 'REF-P-027'],
      },
      {
        key: 'prolonged_grief_and_referral',
        headingAr: 'متى يتحول الحداد إلى فقد معقد أو اكتئاب يستلزم رعاية متخصصة',
        headingEn: 'When Grief Calls for Specialized Psychological or Medical Care',
        epistemicTag: 'P',
        bodyAr:
          'تظل مشاعر الحزن قابلة للحياة والتجدد طويلًا، لكن حين يستمر الإنكار الكامل أو الشعور بأن الحياة فقدت أي معنى أو العجز شبه التام عن أداء المهام الأساسية أشهرًا طويلة دون أي بوادر تكيف، أو حين يغلب لوم الذات الشديد أو الرغبة في الالتحاق بالميت بإيذاء النفس، يصبح استشارة مختص نفسي أو طبيب خطوة رحيمة وضرورية.\n\nولا يقلل العلاج المتخصص من قيمة المحبة للفقيد؛ بل يساعد المكلوم على حمل ذكراه بسلام بدل أن يتحطم هو تحت ثقل الألم.',
        bodyEn:
          'Loving remembrance lasts a lifetime, yet when crushing disbelief, utter loss of meaning, or inability to sustain basic daily care stays frozen for months without gentle thawing—or gives way to punishing self-blame or wishes to harm oneself—consulting a licensed clinician or physician becomes an act of mercy.\n\nSpecialized grief care never diminishes devotion to the one lost; it helps the living carry memory peacefully rather than collapsing beneath unbearable weight.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
    ],
    refIds: ['REF-P-027', 'REF-P-001', 'REF-S-001', 'REF-Q-001', 'REF-P-002'],
  },

  'M06.B03.C01.S01.A08': {
    articleId: 'M06.B03.C01.S01.A08',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يرسي فهمًا علميًا وأخلاقيًا وإنسانيًا للإدمان بوصفه حالة طبية سلوكية قابلة للعلاج والتعافي لا وصمة أخلاقية أبدية.',
      importanceEn: 'Grounds addiction as a treatable biopsychosocial condition requiring compassionate medical and behavioral recovery.',
      scopeAr: 'علم الدماغ والتعافي، الكرامة ومناهضة الوصمة، التمييز عن مجرد ضعف الإرادة، خطة العلاج المتعددة، ومخاطر الانسحاب المفاجئ.',
      scopeEn: 'Biopsychosocial mechanisms, anti-stigma dignity, medical detox safety, integrated care layers, and family recovery roles.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي عالي الحساسية يتطلب فصلًا معرفيًا صارمًا بين الوعظ والعلاج الطبي.',
      sizeRationaleEn: 'Major high-sensitivity entry requiring strict clinical and ethical separation.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'biopsychosocial_addiction_reality',
        headingAr: 'فهم الإدمان بوصفه اضطرابًا معقدًا لا مجرد ضعف إرادة أو فساد أخلاقي',
        headingEn: 'Understanding Addiction Beyond Simple Willpower Blame',
        epistemicTag: 'P',
        bodyAr:
          'يتشكل الإدمان — سواء ارتبط بمواد كيميائية أو بأنماط سلوكية قهرية كالمقامرة والمحتوى الإباحي أو الألعاب القهرية — عبر تداخل عوامل بيولوجية ونفسية واجتماعية تعيد تشكيل دوائر المكافأة والتحفيز وضبط الاندفاع في الدماغ. ومع مرور الوقت ينتقل الاستخدام من بحث عن متعة عابرة إلى سعي مضطر لتخفيف ألم التوتر أو أعراض الانسحاب، رغم الوعي الكامل بالخسائر الصحية والأسرية والمهنية.\n\nولهذا فإن اختزال الإدمان في عبارة قرّر أن تتوقف وكفى يخطئ فهم الطبيعة المرضية للآلية الاعتمادية، ويدفع المصاب إلى دوامة من العار والعزلة تجعل طلب العلاج أكثر صعوبة وخطورة.',
        bodyEn:
          'Addiction—whether involving psychoactive substances or compulsive behavioral loops such as gambling—develops through intertwined biological, psychological, and social forces that remodel brain reward, stress, and impulse-control circuitry. Over time, use shifts away from chasing pleasure toward urgently easing distress, craving, or withdrawal even while health, family, and work suffer visibly.\n\nReducing that entrenched condition to a dismissive command to just stop misrepresents reality and traps sufferers inside shame and secrecy that directly delay life-saving care.',
        citationIds: ['REF-P-025', 'REF-P-001'],
      },
      {
        key: 'dignity_mercy_and_accountability',
        headingAr: 'الجمع المتزن بين كرامة المريض والمسؤولية الأخلاقية دون تشهير',
        headingEn: 'Balancing Patient Dignity, Mercy, and Constructive Accountability',
        epistemicTag: 'I',
        bodyAr:
          'تحمي الأخلاقيات الإسلامية والإنسانية حق المصاب بالإدمان في الستر والرحمة والفرصة الحقيقية للتعافي، وتدين تحويل معاناته إلى مادة للشماتة أو التشهير الاجتماعي أو الطرد العنيف من أسرته. وفي المقابل لا يُقصد بالرحمة تغطية العواقب الواقعية أو تمويل المادة الضارة أو تبرير الأذى الواقع على الأسرة؛ بل تقوم الرعاية الناضجة على الجمع بين رفض السلوك الضار بوضوح وبين احتضان الإنسان نفسه بصدق وتشجيعه على تحمّل مسؤولية دخوله مسار العلاج.\n\nوهذا التوازن يحفظ كرامة المبتلى ويصون سلامة الزوجة والأبناء والمحيطين في آن واحد.',
        bodyEn:
          'Compassionate ethics protect an addicted person’s right to privacy, dignity, and a genuine chance at recovery, rejecting public shaming, cruelty, or sudden abandonment. Yet real mercy never means shielding destructive behavior from reality, funding harmful use, or excusing harm inflicted on household members. Mature care separates clear limits around damaging actions from unwavering respect for the person’s humanity—inviting them steadily into accountable treatment.\n\nHolding both mercy and firm boundaries protects both the recovering individual and vulnerable relatives sharing the home.',
        citationIds: ['REF-I-001', 'REF-E-002'],
      },
      {
        key: 'withdrawal_safety_warning',
        headingAr: 'تحذير طبي حاسم: مخاطر الإقلاع المفاجئ والاحتجاز المنزلي غير الطبي',
        headingEn: 'Critical Medical Safety: Risks of Unsupervised Withdrawal',
        epistemicTag: 'P',
        bodyAr:
          'تلجأ بعض الأسر بدافع الخوف واليأس إلى إغلاق الأبواب على المصاب لإجباره على التوقف الفوري دون إشراف طبي، وهو تصرف يحمل مخاطر جسيمة وقد يكون مهددًا للحياة في حالات الاعتماد على الكحول أو المهدئات المنومة وبعض المواد الأفيونية، حيث قد تحدث نوبات تشنج أو هبوط حاد أو هذيان وارتفاع خطير في الضغط والنبض. كما يرفع الانقطاع القسري دون خطة تأهيل احتمالات الانتكاس السريع بجرعات أخطر نتيجة انخفاض التحمل الجسدي.\n\nلذلك يبدأ المسار الآمن في الإدمان الكيميائي المتوسط والشديد بتقييم طبي متخصص لإدارة مرحلة إزالة السموم بأمان وكرامة.',
        bodyEn:
          'Desperate families sometimes lock a relative inside a bedroom hoping forced cold-turkey abstinence will cure addiction. Unsupervised withdrawal carries grave—and potentially fatal—medical hazards for heavy alcohol, sedative, or certain opioid dependencies, risking seizures, delirium, dangerous blood-pressure spikes, or cardiac strain. Forced abstinence without follow-up rehabilitation also sharply elevates overdose risk during relapse because bodily tolerance drops rapidly.\n\nSafe recovery from moderate or severe substance dependence begins with licensed medical assessment and supervised detoxification conducted with clinical care and basic dignity.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'integrated_treatment_layers',
        headingAr: 'ركائز العلاج المتكامل: الدواء والعلاج النفسي ومجموعات التعافي',
        headingEn: 'Layers of Integrated Care: Medical, Behavioral, and Peer Support',
        epistemicTag: 'P',
        bodyAr:
          'تكشف المراجعات العلمية في طب الإدمان أن النجاح المستدام نادرًا ما يتحقق بحل منفرد سحري، بل عبر خطة متكاملة تلائم شدة الحالة ونوعها. وتشمل هذه الخطة عند الحاجة: التقييم العضوي وإدارة الأعراض الانسحابية والأدوية المساعدة لتقليل الرغبة القهرية، والعلاج المعرفي السلوكي لفهم المحفزات الداخلية والخارجية وتطوير استبدال صحي للتوتر والملل والوحدة، وعلاج الاضطرابات المصاحبة كالاكتئاب أو القلق أو الصدمات السابقة التي قد تغذي اللجوء للتخدير السلوكي.\n\nكما تثبت مجموعات الدعم المهنية المنضبطة أثرًا قويًا في كسر الشعور بالوحدة وتوفير قدوات واقعية تحافظ على الثبات خطوة بخطوة.',
        bodyEn:
          'Addiction medicine reviews confirm that durable recovery rarely rests on one dramatic intervention; it builds through coordinated layers matched to severity. Depending on need, plans combine supervised detox and evidence-based medications that dampen cravings, cognitive behavioral therapy mapping triggers and healthier coping for stress or loneliness, and concurrent treatment of co-occurring depression, anxiety, or trauma that often drives self-medication.\n\nStructured recovery peer groups further dismantle isolation by offering living proof that steady abstinence and renewed purpose remain genuinely reachable.',
        citationIds: ['REF-P-025', 'REF-P-021'],
      },
      {
        key: 'spiritual_and_meaning_support',
        headingAr: 'مكانة المعنى والرجاء والتوبة الواعية في مساندة التعافي',
        headingEn: 'Hope, Purpose, and Constructive Spiritual Renewal',
        epistemicTag: 'I',
        bodyAr:
          'يمثل البعد الروحي المرن موردًا ثمينًا يمنح المتعافي سببًا أعمق للبقاء صامدًا حين تضعف الحوافز العاجلة؛ فالإحساس بأن باب التوبة والرحمة مفتوح بلا قنوط يكسر شعور الهلاك الأبدي، كما تساعد العبادات المتوازنة والصحبة الصالحة على ملء الفراغ الزمني والعاطفي الذي يخلفه ترك العادة المدمرة. غير أن التوجيه الديني الحكيم يقرن الدعاء دائمًا بالأخذ الكامل بالأسباب العلاجية، ولا يدّعي أبدًا أن التوبة القلبية وحدها تغني عن العيادة أو متابعة الطبيب.',
        bodyEn:
          'Balanced spiritual grounding offers a powerful anchor once short-term willpower flags: knowing mercy and fresh beginnings remain open breaks fatalistic despair, while gentle worship routines and healthy companionship help fill the time and emotional void left behind by addictive habits. Responsible religious guidance always pairs prayer with full participation in clinical care—never claiming sincere repentance alone replaces supervised detox, therapy, or ongoing medical follow-up.',
        citationIds: ['REF-I-001', 'REF-P-025'],
      },
      {
        key: 'family_boundaries_and_healing',
        headingAr: 'صحة الأسرة وحدودها أثناء رحلة تعافي أحد أفرادها',
        headingEn: 'Protecting Family Health and Boundaries Throughout Recovery',
        epistemicTag: 'P',
        bodyAr:
          'لا يمر الإدمان داخل البيت دون استنزاف الزوجة والأبناء والوالدين، ولذلك تحتاج الأسرة نفسها إلى إرشاد ودعم نفسي مستقل يساعدها على مغادرة دور المراقب المنهك أو المنقذ الدائم الذي يتحمل كذب المصاب وأخطاءه نيابة عنه. فوضع حدود واضحة ومعلنة حول الأمان المالي والاحترام المنزلي — مع إبقاء باب التشجيع على العلاج مفتوحًا — يخدم مصلحة الجميع ويقلص الاستياء المتبادل.\n\nوتذكّر الموسوعة دائمًا أن التعافي مسيرة متدرجة تتطلب صبرًا واقعيًا واستعانة بالمختصين، وأن العثرة إن وقعت تُعالج بمراجعة الخطة لا بهدم كل ما بُني.',
        bodyEn:
          'Addiction strains spouses, children, and parents deeply, leaving relatives themselves in need of independent guidance and emotional support so they can step out of exhausting roles as detectives or rescuers constantly absorbing consequences. Clear, calm boundaries guarding household safety and finances—while keeping encouragement for genuine treatment visibly open—protect everyone and soften mutual bitterness.\n\nRecovery unfolds steadily rather than overnight; patience paired with professional accountability keeps families resilient and turns occasional setbacks into prompts for stronger support rather than total collapse.',
        citationIds: ['REF-P-025', 'REF-E-002'],
      },
    ],
    refIds: ['REF-P-025', 'REF-P-001', 'REF-I-001', 'REF-E-002', 'REF-P-002', 'REF-P-021'],
  },

  'M06.B03.C01.S01.A09': {
    articleId: 'M06.B03.C01.S01.A09',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم خطة علمية وعملية لحماية مكتسبات التعافي والتعامل المتزن مع الزلات العابرة دون استسلام أو يأس.',
      importanceEn: 'Provides a practical, evidence-based roadmap to safeguard recovery gains and respond calmly to high-risk slips.',
      scopeAr: 'نموذج مارلات، المحفزات الخفية، أثر خرق الامتناع، إعادة ضبط البيئة، وخطة استجابة مبكرة.',
      scopeEn: 'Marlatt relapse model, subtle early warning cues, abstinence violation effect, routine design, and recovery action plans.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل وقائي وتطبيقي مكمل لمسار التعافي في المجلد السادس.',
      sizeRationaleEn: 'Applied relapse-prevention subtopic complementing Volume VI recovery care.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'relapse_as_process',
        headingAr: 'الانتكاس مسار تدريجي يبدأ قبل لحظة العودة الفعلية للسلوك',
        headingEn: 'Relapse as a Gradual Process Starting Well Before Action',
        epistemicTag: 'P',
        bodyAr:
          'توضح النماذج العلمية الرائدة في الوقاية من الانتكاس — وفي مقدمتها إطار آلان مارلات ودونوفان — أن العودة إلى السلوك الإدماني أو العادة القهرية نادرًا ما تقع فجأة من العدم، بل تبدأ غالبًا بسلسلة هادئة من الإشارات المبكرة: كإهمال النوم أو مواعيد المتابعة، والانسحاب الصامت من دائرة الدعم، وتضخم الغضب أو الوحدة، والحنين الانتقائي للذة اللحظية مع نسيان الأضرار.\n\nويمنح هذا الفهم المتعافي قدرة ثمينة على رصد الخطر والتدخل في مراحل مبكرة ويسيرة، بدل انتظار لحظة الانفجار التي يضعف فيها التقدير المتزن.',
        bodyEn:
          'Landmark relapse-prevention models pioneered by Marlatt and Donovan demonstrate that returning to addictive or compulsive habits rarely erupts out of thin air. Instead, warning signs accumulate quietly in advance: slipping sleep or missed support check-ins, drifting away from trusted people, brooding resentment or loneliness, and nostalgic recall of short-term relief while forgetting real consequences.\n\nSeeing relapse as a gradual drift equips individuals to intervene calmly early on—when course correction stays straightforward—rather than waiting until overwhelm peaks.',
        citationIds: ['REF-P-025', 'REF-P-024'],
      },
      {
        key: 'high_risk_triggers',
        headingAr: 'خريطة المواقف عالية الخطورة والمشاعر المستثيرة للرغبة',
        headingEn: 'Mapping High-Risk Triggers and Emotional Vulnerability',
        epistemicTag: 'P',
        bodyAr:
          'تتكرر أربعة مصادر رئيسية للمحفزات التي توقظ الرغبة القهرية في الانتكاس: المشاعر السلبية الثقيلة مثل القلق والملل والحزن والإحساس بالظلم، والصراعات المتكررة مع الأسرة أو الزملاء، والضغط الاجتماعي داخل رفقة قديمة ما زالت تمارس السلوك نفسه، والإرهاق الجسدي البسيط الناتج عن الجوع وقلة النوم وتراكم العمل.\n\nوتنصح خطط الوقاية بكتابة هذه المحفزات الخاصة بكل فرد بوضوح واقعي، مع ربط كل موقف بخطوة استجابة محددة وجاهزة كالاتصال بصديق داعم أو مغادرة المكان أو ممارسة نشاط بدني سريع.',
        bodyEn:
          'Empirical monitoring highlights four recurring families of high-risk cues: heavy negative states such as boredom, loneliness, shame, or anger; unresolved conflict with family or coworkers; social settings linked to old habits or peers still engaging in them; and ordinary physical depletion from poor sleep, hunger, or overwork.\n\nEffective plans map each person’s actual trigger patterns on paper and pair every cue with a pre-rehearsed response—texting a recovery ally, stepping outdoors, delaying ten minutes, or shifting directly into a restorative activity.',
        citationIds: ['REF-P-025', 'REF-P-018'],
      },
      {
        key: 'abstinence_violation_effect',
        headingAr: 'خطر فكرة خربت كل شيء والفرق بين الزلة العابرة والانتكاس الكامل',
        headingEn: 'Defusing the All-or-Nothing Trap Between Lapse and Relapse',
        epistemicTag: 'P',
        bodyAr:
          'يمثّل «أثر خرق الامتناع» أحد أخطر المزالق النفسية في طريق التعافي؛ فحين يقع الشخص في زلة واحدة قصيرة، قد يهجم عليه صوت قاسٍ يهمس بأن كل مجهود الأشهر الماضية ضاع وأنه فاشل بلا أمل، فيستسلم لليأس ويحول الزلة المحدودة إلى عودة كاملة ومستمرة للسلوك الضار. ويسمى ذلك في الأدبيات السلوكية فخ التفكير الكلي أو الصفري.\n\nوتتطلب الحماية العلمية الفصل الصارم بين الخطوة الخاطئة الواحدة التي يمكن وقفها وتحليلها فورًا وبين الهزيمة الكاملة، إذ يصبح التوقف السريع والصدق مع المختص أو الداعم أكبر دليل على نضج التعافي.',
        bodyEn:
          'One of recovery’s sharpest traps is the abstinence violation effect: after a single brief slip, harsh all-or-nothing thoughts erupt insisting months of progress are ruined and resistance is pointless—fueling despair that turns a contained lapse into full-scale relapse.\n\nSound relapse prevention separates an isolated misstep that can be stopped and examined honestly from total defeat. Halting rapidly, sharing truthfully with a clinician or trusted ally, and tightening weak spots proves recovery strength rather than erasing prior growth.',
        citationIds: ['REF-P-025', 'REF-P-024'],
      },
      {
        key: 'environmental_and_habit_design',
        headingAr: 'تعديل البيئة اليومية وتقوية العادات الحامية من العودة',
        headingEn: 'Redesigning Daily Environments and Protective Routines',
        epistemicTag: 'I',
        bodyAr:
          'لا يعتمد الصمود طويل الأمد على قوة الإرادة المتوترة وحدها، بل على تقليل الاحتكاك المباشر بالمحفزات وإغلاق منافذ الوصول السهل كلما أمكن، بالتوازي مع ملء اليوم بعادات مريحة ومشبعة كالرياضة المنتظمة وتنظيم ساعات النوم وتطوير مهارات مهنية وتطوعية تمنح معنى وكفاءة. وحين يتحسن إيقاع الحياة اليومية تتراجع جاذبية الهروب القديم تدريجيًا.\n\nكما يساعد التخطيط المسبق لعطلات نهاية الأسبوع والإجازات الطويلة — حيث يرتفع الملل والفراغ — على تحصين المساحات الأشد هشاشة في جدول المتعافي.',
        bodyEn:
          'Lasting stability never rests on white-knuckle willpower alone; it lowers friction by clearing easy access to old cues wherever practical while filling everyday rhythm with genuinely nourishing replacements—consistent movement, protected sleep, meaningful work, and restorative friendships. As daily life grows richer, the pull of destructive escape weakens.\n\nPlanning intentionally for unstructured weekends, travel, or stressful holidays—times when boredom and isolation peak—further guards recovery’s most vulnerable stretches.',
        citationIds: ['REF-I-001', 'REF-P-018'],
      },
      {
        key: 'hope_and_spiritual_steadiness',
        headingAr: 'الرجاء المتزن والصحبة الصادقة دون جلد ذاتي مدمر',
        headingEn: 'Balanced Hope and Honest Companionship Without Self-Hatred',
        epistemicTag: 'I',
        bodyAr:
          'يدمّر الخجل المفرط وجلد الذات المستمر القدرة على المواصلة، بينما تحفظ القراءة الروحية المتزنة للإنسان وعيه بأنه محل رحمة وتجديد كلما أصلح وأقبل بصدق. وتتكامل هذه السكينة الداخلية مع وجود صحبة حقيقية متواضعة يمكن للمرء أن يبوح لها بتعبه دون تصنّع الكمال أو الخوف من الفضح.\n\nوتظل القاعدة الذهبية ثابتة: استبدل الصمت المتألم بطلب دعم مبكر قبل أن تكبر الفكرة في الخفاء.',
        bodyEn:
          'Crushing shame erodes perseverance, whereas grounded spiritual hope reminds a recovering person that honest renewal remains possible at every turn. Inner steadiness pairs best with humble, trustworthy companions before whom one can admit fatigue or temptation without pretending perfection or fearing gossip.\n\nOne enduring rule anchors resilience: trade silent strain for early outreach before small urges grow unchecked in isolation.',
        citationIds: ['REF-I-001', 'REF-P-021'],
      },
      {
        key: 'written_emergency_plan',
        headingAr: 'بناء خطة استجابة مكتوبة ومتابعة طبية نفسية مستمرة',
        headingEn: 'Written Safety Plans and Ongoing Clinical Continuity',
        epistemicTag: 'P',
        bodyAr:
          'من أنفع الممارسات الوقائية إعداد بطاقة خطة شخصية مختصرة تضم أرقام المختص أو الطبيب والداعمين الموثوقين، وأهم ثلاث إشارات تحذيرية مبكرة تخص الشخص، وأبسط خطوتين عمليتين لتجاوز موجة الرغبة دون تهور، والتزامًا بمراجعة العلاج النفسي أو الدوائي دون انقطاع مفاجئ. وتُستحضر هذه البطاقة في لحظات الضعف حين يقلّ وضوح التفكير، لتقدم مسارًا جاهزًا يحفظ الثبات ويعود بالمصاب سريعًا إلى برّ الأمان.',
        bodyEn:
          'One practical safeguard is keeping a concise written recovery card listing clinician and trusted-ally contacts, a person’s top three early warning signs, two concrete steps to ride out intense urges, and scheduled clinical follow-ups maintained without abrupt stops. Reaching for a prepared plan when judgment feels foggy replaces guesswork with calm structure and keeps recovery firmly on course.',
        citationIds: ['REF-P-025', 'REF-P-021'],
      },
    ],
    refIds: ['REF-P-025', 'REF-P-024', 'REF-P-018', 'REF-I-001', 'REF-P-021'],
  },
};
