import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B04 (Part A: A01–A05)
 * Children Within the Family — Emotional Holding, Safety at Home, Love & Affirmation, Fairness, Sibling Jealousy.
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع مراعاة الرحمة والعدل والكرامة الإنسانية وحماية الأطفال دون تبرير القسوة أو الأذى.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, centering children’s safety, mercy, fairness, and dignity without ever excusing abuse or harsh coercion.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو التربوية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and parenting specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M07_B04_A: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B04.C01.S01.A01': {
    articleId: 'M07.B04.C01.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسي مفهوم الاحتواء العاطفي كحاضنة آمنة تساعد الطفل على تهدئة مشاعره القوية وتعلّم التنظيم الذاتي.',
      importanceEn: 'Grounds emotional holding as the safe container teaching children to understand and regulate intense feelings.',
      scopeAr: 'التهدئة المشتركة، التعلق والأمان، الرفق النبوي بالصغار، والفرق بين الاحتواء والتدليل المفرط.',
      scopeEn: 'Co-regulation, secure attachment, Prophetic gentleness toward children, and separating holding from permissiveness.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تأسيسي لكتاب تربية الأطفال داخل الأسرة في المجلد السابع.',
      sizeRationaleEn: 'Opening parenting subtopic within Volume VII.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'holding_and_coregulation',
        headingAr: 'الاحتواء العاطفي جسر يتعلم عبره الطفل تهدئة نفسه تدريجيًا',
        headingEn: 'Emotional Holding as the Bridge Toward Self-Regulation',
        epistemicTag: 'E',
        bodyAr:
          'لا يولد الطفل بقدرة مكتملة على ضبط خوفه أو غضبه أو إحباطه، بل يحتاج خلال سنواته الأولى إلى بالغ هادئ يستقبل مشاعره القوية دون ذعر أو سخرية ويستعير منه الطفل طمأنينته حتى ينضج نظامه العصبي. وتُعرَف هذه العملية نفسيًا بـ«التنظيم المشترك»؛ إذ يعلم الحضور الهادئ الطفل أن المشاعر العاصفة مؤقتة ومفهومة وقابلة للتهدئة.\n\nوحين يُترك الطفل وحيدًا في نوبة بكاء أو يُقابَل بصراخ أشد، يتعلم إما كبت مشاعره بذعر أو التصعيد المفرط بحثًا عن أي استجابة.',
        bodyEn:
          'Children do not enter the world possessing mature control over fear, frustration, or rage; they borrow calm from a steady adult whose presence says intense feelings are survivable and understood. Developmental science calls this co-regulation—the gradual scaffolding through which a child’s nervous system learns to settle itself.\n\nLeaving a distressed child entirely alone or shouting over tears teaches either fearful suppression or sharper escalation.',
        citationIds: ['REF-E-001', 'REF-P-013'],
      },
      {
        key: 'prophetic_tenderness_holding',
        headingAr: 'رحمة السنة النبوية في استيعاب براءة الطفل ومشاعره',
        headingEn: 'Prophetic Gentleness in Receiving Children’s Raw Feelings',
        epistemicTag: 'S',
        bodyAr:
          'تحفظ السنة النبوية الصحيحة صورًا بالغة الدفء لاستيعاب الصغار وتفهم ضعفهم ومرحهم وعدم محاسبتهم بقسوة على ما يصدر منهم عفويًا من حركة أو بكاء، وتأكيد الرفق والرحمة قاعدةً أصليةً في معاملة الأطفال. فالقسوة والعبوس الدائم لا يربيان هيبة صالحة بل يخفيان الحب ويزرعان الرهبة والكتمان في قلب الصغير.',
        bodyEn:
          'Authentic Prophetic guidance showcases deep patience with childhood spontaneity—holding children close, softening tone, and placing mercy at the center of care. Harshness and perpetual sternness fail to build healthy character; they hide affection and sow quiet fear.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'naming_feelings_without_shame',
        headingAr: 'تسمية الشعور بلطف لمساعدة الطفل على فهم عالمه الداخلي',
        headingEn: 'Naming Feelings Gently to Expand Emotional Literacy',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث النمو العاطفي أن مساعدة الطفل على ترجمة توتره الجسدي إلى كلمات بسيطة — أرى أنك غاضب لأن اللعبة انكسرت أو خائف من الظلام — تخفض حدة الانفعال فورًا وتدربه على طلب المساعدة بالكلام بدل الضرب أو الرمي. كما يحمي تجنب الجمل النافية للمشاعر مثل لا يوجد سبب للبكاء ثقة الطفل بصدق إحساسه الداخلي.',
        bodyEn:
          'Developmental research confirms that helping children put plain names to bodily agitation—you feel frustrated because the tower fell—visibly lowers distress and replaces hitting or throwing with words. Avoiding dismissive lines like there is nothing to cry about teaches children to trust their inner signals.',
        citationIds: ['REF-P-013', 'REF-P-034'],
      },
      {
        key: 'holding_vs_permissiveness',
        headingAr: 'التمييز العملي بين الاحتواء الدافئ وبين إلغاء القواعد والحدود',
        headingEn: 'Separating Warm Holding from Permissive Absence of Limits',
        epistemicTag: 'I',
        bodyAr:
          'يخشى بعض الآباء أن قبول مشاعر الطفل يعني إقرار سلوكه الخاطئ كالضرب أو التكسير. غير أن القاعدة الذهبية تجمع الأمرين معًا بوضوح: كل شعور مسموح ومفهوم، وليس كل سلوك مقبولًا. فيقول الوالد بهدوء وحزم: أفهم أنك غاضب جدًا، لكن لا نضرب إخوتنا؛ دعنا نجد طريقة أخرى تهدّئك.',
        bodyEn:
          'Warm holding never erases clear boundaries. One steady guideline holds both truths together: every feeling is welcome and understood, while hurtful actions stop calmly. I see you are furious, yet hitting is never okay; let’s pause and calm down together.',
        citationIds: ['REF-I-001', 'REF-P-013'],
      },
      {
        key: 'shielding_from_adult_storm',
        headingAr: 'كيف يغدو الوالد الهادئ مرفأً يحمي الطفل من توتر الكبار',
        headingEn: 'Steady Adults as Calm Harbors Amid Household Tension',
        epistemicTag: 'P',
        bodyAr:
          'تشير مراجعات هارولد وسيلرز حول الصراع بين الوالدين إلى أن احتواء الطفل يتضاعف أثره حين يبقى بعيدًا عن نوبات الصراخ العنيف بين الكبار، وحين يتعلم الوالد الاعتذار لطفله ببساطة عند ارتفاع صوته دون قصد. هذه الشجاعة الصغيرة تثبت للصغير أن العلاقات الآمنة تعرف كيف تعود إلى السكينة بعد أي هزة.',
        bodyEn:
          'Harold and Sellers’ findings reinforce how strongly calm parents shield children from chronic arousal. Equally healing is a parent’s brief sincere apology after accidentally snapping—proving trusted bonds restore peace after imperfect moments.',
        citationIds: ['REF-P-034', 'REF-E-001'],
      },
      {
        key: 'building_self_calming_habits',
        headingAr: 'خطوات بسيطة يتمرن بها الطفل على الهدوء المتدرج',
        headingEn: 'Everyday Co-Regulation Rituals Children Internalize',
        epistemicTag: 'I',
        bodyAr:
          'ينتقل الطفل من الاعتماد الكلي إلى التنظيم الذاتي عبر عادات لطيفة متكررة: ركن هادئ غير عقابي يأخذ فيه أنفاسًا بطيئة مع كوب ماء، وحضن قصير بعد المواقف المربكة، وقصة هادئة قبل النوم، واللعب الحركي الذي يفرغ التوتر المتراكم بأمان.',
        bodyEn:
          'Simple habits slowly grow into self-calming: a cozy non-punitive pause corner, slow breathing together, a brief hug after frustration, bedtime stories, and joyful physical play releasing bottled energy.',
        citationIds: ['REF-I-001', 'REF-S-002'],
      },
      {
        key: 'long_term_resilience_fruit',
        headingAr: 'ثمرة الاحتواء المبكر في بناء شخصية واثقة وقادرة على التعاطف',
        headingEn: 'How Early Holding Cultivates Resilient, Compassionate Adults',
        epistemicTag: 'I',
        bodyAr:
          'الأطفال الذين اختبروا الاحتواء الدافئ والثابت يكبرون غالبًا أكثر قدرة على ضبط انفعالاتهم ومواجهة الإحباط الدراسي والاجتماعي وطلب الدعم عند الأزمات، وأكثر رحمة بالآخرين لأنهم عرفوا طعم الأمان أولًا داخل بيوتهم.',
        bodyEn:
          'Children raised inside warm, steady containment tend to grow into adults better able to weather setbacks, ask for help safely, and extend genuine mercy to others because safety lived at home first.',
        citationIds: ['REF-E-001', 'REF-I-001'],
      },
    ],
    refIds: ['REF-E-001', 'REF-P-013', 'REF-P-034', 'REF-S-001', 'REF-S-002', 'REF-I-001'],
  },

  'M07.B04.C01.S01.A02': {
    articleId: 'M07.B04.C01.S01.A02',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجعل الأمان الجسدي والنفسي داخل البيت أولوية مطلقة غير قابلة للمساومة، ويحذر من آثار الإساءة والإهمال.',
      importanceEn: 'Establishes physical and emotional home safety as non-negotiable child protection grounded in evidence.',
      scopeAr: 'الوقاية من الإساءة الجسدية والعاطفية، مراجعة نورمان التلوية، الصدمة وحماية الخصوصية، ومسؤولية الإبلاغ عند الخطر.',
      scopeEn: 'Preventing physical/emotional maltreatment, Norman et al. meta-analysis, trauma impact, and safe reporting.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية لحماية الأطفال من كل صور الأذى.',
      sizeRationaleEn: 'High-sensitivity child-safety subtopic anchoring Volume VII.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'home_as_sanctuary',
        headingAr: 'البيت أول ملاذ للأمان الجسدي والنفسي في حياة الطفل',
        headingEn: 'Home as a Child’s First Sanctuary of Physical and Emotional Safety',
        epistemicTag: 'Q',
        bodyAr:
          'لا يستطيع دماغ الطفل أن ينمو ويتعلم ويبدع حين ينشغل طوال اليوم بالترقب والخوف داخل بيته. ومن ثم فإن الأمان المنزلي ليس ميزة تكميلية، بل الحق الأساسي الأول الذي تتفرع عنه سائر حقوق التربية والتعليم والكرامة. ويقرر القرآن الكريم ومقاصد حفظ النفس والعقل تحريم كل صور الترويع أو الإيذاء البدني واللفظي أو الإهمال الذي يعرض الصغير للهلاك النفسي أو الجسدي.\n\nفالطفل الذي يخاف من أصوات الخطوات في الممر أو من صراخ مفاجئ يحمل جرحًا صامتًا يتغلغل في نومه وصحته وثقته بنفسه.',
        bodyEn:
          'A developing brain cannot learn, play, or trust fully while bracing for sudden fear inside its own home. Safety stands as the non-negotiable foundation beneath every other childhood right. Moral and scriptural mandates protecting life, mind, and dignity unequivocally reject terrorizing, beating, humiliating, or neglecting vulnerable young ones.\n\nChildren who flinch at footsteps down a hallway absorb quiet dread into sleep, health, and self-worth.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'long_term_maltreatment_evidence',
        headingAr: 'الآثار الصحية والنفسية بعيدة المدى للإساءة والإهمال في المراجعات التلوية',
        headingEn: 'Long-Term Health Toll Documented by Norman et al.',
        epistemicTag: 'P',
        bodyAr:
          'وثقت المراجعة المنهجية والتلوية الكبرى لروزانا نورمان وزملائها ارتباط الإساءة الجسدية والعاطفية والإهمال في الطفولة بارتفاع واضح ومستدام في مخاطر الاكتئاب واضطرابات القلق والسلوكيات الخطرة والأمراض الجسدية المزمنة لاحقًا في الرشد. وتؤكد هذه البيانات أن الجراح النفسية المبكرة ليست أمورًا عابرة تُنسى بسهولة لمجرد كبر الجسد، بل تترك بصمة حيوية عميقة في أنظمة الضغط والتكيف.',
        bodyEn:
          'Rosana Norman and colleagues’ major systematic review and meta-analysis links childhood physical abuse, emotional abuse, and neglect directly with substantially elevated risks for depression, anxiety, risky behavior, and chronic illness extending deep into adulthood. Early injury does not vanish effortlessly as children grow taller; it imprints deeply on stress biology and relational trust.',
        citationIds: ['REF-P-037'],
      },
      {
        key: 'emotional_and_conflict_safety',
        headingAr: 'الأمان النفسي يعني التحرر من التهديد والصراخ والإذلال المستمر',
        headingEn: 'Emotional Safety Beyond Physical Harm Alone',
        epistemicTag: 'P',
        bodyAr:
          'قد يخلو بيت من الضرب الظاهر بينما يغيب عنه الأمان تمامًا بسبب السخرية الجارحة، أو التهديد بالطرد والحرمان من الحب، أو تعريض الطفل لصراعات الوالدين الحادة المتكررة. وتشير مراجعات هارولد وسيلرز وجووديث هيرمان إلى أن هذا التوتر المزمن يفرض على الطفل حالة استنفار عصبي تشبه آثار الصدمات الحادة وتضر بالتركيز والمناعة والثقة.',
        bodyEn:
          'A home can contain zero visible bruises while remaining deeply unsafe through mocking contempt, threats of abandonment, or relentless parental warfare. Harold, Sellers, and Herman confirm that chronic threat holds developing nervous systems in traumatic high alert.',
        citationIds: ['REF-P-034', 'REF-P-026'],
      },
      {
        key: 'body_safety_and_abuse_prevention',
        headingAr: 'التربية الوقائية لسلامة الجسد وتعليم الطفل حق قول لا أمام أي اعتداء',
        headingEn: 'Teaching Body Boundaries and Safe Help-Seeking Early',
        epistemicTag: 'I',
        bodyAr:
          'يمثّل تعليم الطفل بلغة عمرية لطيفة وواضحة حدود خصوصية جسده، والفرق بين اللمسة الآمنة المريحة وبين السرية المخيفة غير المريحة، وبأن لا يحق لأحد — قريبًا كان أو غريبًا — أن يؤذيه أو يجبره على كتمان أمر يخيفه، واحدًا من أهم دروع الوقاية ضد الاستغلال والتحرش. كما يضمن تصديق الطفل فورًا وطمأنته أنه ليس مخطئًا عدم خوفه من اللجوء إلى والديه أو معلمه.',
        bodyEn:
          'Age-appropriate conversations teaching clear body boundaries, separating warm safe care from unsettling secrets, and affirming nobody—relative or stranger—may frighten or touch a child inappropriately form vital protection against abuse. Assuring children they will always be believed and never blamed keeps vital help channels open.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'protecting_from_household_hazards',
        headingAr: 'الأمان البيئي والرقمي واليقظة الهادئة في الحياة اليومية',
        headingEn: 'Everyday Physical and Digital Safety Stewardship',
        epistemicTag: 'I',
        bodyAr:
          'يشمل الأمان المنزلي كذلك حفظ الأدوية والمنظفات والمواد الخطرة بعيدًا عن متناول الصغار، ومراقبة أمان النوافذ والكهرباء والماء الساخن، والإشراف الواعي المناسب للعمر على الأجهزة والشبكات الرقمية لمنع التعرض للمحتوى المؤذي أو التواصل مع غرباء قد يستغلون براءة الأطفال.',
        bodyEn:
          'Practical care secures medicines, cleaners, windows, and hot surfaces out of reach while pairing age-calibrated digital oversight to prevent distressing content or exploitative strangers from reaching vulnerable kids.',
        citationIds: ['REF-I-001', 'REF-E-003'],
      },
      {
        key: 'mandatory_action_when_harm_occurs',
        headingAr: 'واجبات التدخل والحماية الطبية والقانونية عند وقوع إساءة',
        headingEn: 'Urgent Protection and Reporting When Harm Is Suspected',
        epistemicTag: 'P',
        bodyAr:
          'لا يُغَطَّى الاعتداء على الطفل بدعوى الستر أو سمعة العائلة أو صلة القرابة. فمتى ظهرت علامات إصابة غير مفسرة أو تغير سلوكي حاد أو إفصاح واضح من الطفل عن أذى أو تحرش، يتوجب تأمين سلامته الفورية وإبعاده عن مصدر الخطر والاستعانة بالخدمات الطبية والاجتماعية وحماية الطفل الرسمية والتقييم النفسي المختص.',
        bodyEn:
          'Child abuse must never be hidden to shield family reputation or kinship pride. Unexplained injuries, sudden stark behavioral shifts, or a child’s disclosure of harm require immediate physical protection, medical attention, trauma-informed care, and official child-protection reporting.',
        citationIds: ['REF-P-037', 'REF-E-003'],
      },
      {
        key: 'repair_after_past_instability',
        headingAr: 'أمل التعافي حين يتبدّل البيت نحو السكينة والرعاية',
        headingEn: 'Hope and Healing When Safety Returns Early',
        epistemicTag: 'I',
        bodyAr:
          'يثبت الواقع العلاجي مرونة الدماغ البشري وقدرة الأطفال على التعافي الرائع متى توقف الأذى مبكرًا وحلّ مكانه أمان ثابت ورحمة متواصلة ومرافقة مهنية عند الحاجة. فكل يوم أمان جديد يُمنح للطفل يبني أثرًا حاميًا يستمر طوال حياته.',
        bodyEn:
          'When harm stops early and consistent safety, steady affection, and skilled support step in, developing minds show remarkable resilience—turning every safe day into lifelong protective strength.',
        citationIds: ['REF-P-026', 'REF-I-001'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-037', 'REF-P-034', 'REF-P-026', 'REF-I-001', 'REF-E-003'],
  },

  'M07.B04.C01.S01.A03': {
    articleId: 'M07.B04.C01.S01.A03',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسخ الحب غير المشروط والتقدير المتزن للجهد كغذاء نفسي يحصّن الطفل ضد الهشاشة والشعور بالرفض.',
      importanceEn: 'Grounds unconditional love and honest affirmation of effort to build steady self-worth without fragility.',
      scopeAr: 'الرفق النبوي، أساليب غرولنيك ورايان، التمييز بين مدح الجهد والتضخيم الوهمي، ومخاطر الحب المشروط بالإنجاز.',
      scopeEn: 'Prophetic warmth, Grolnick & Ryan autonomy support, praising effort over inflated ego, and rejecting conditional love.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل وجداني وتربوي مهم لبناء الثقة الصحية في الطفولة.',
      sizeRationaleEn: 'Warm developmental subtopic fostering durable childhood self-worth.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'unconditional_worth_foundation',
        headingAr: 'الحب غير المشروط يعني قبول قيمة الطفل بمعزل عن درجاته وكماله',
        headingEn: 'Unconditional Worth Free of Grades or Performance Strings',
        epistemicTag: 'E',
        bodyAr:
          'يتشكل الإحساس العميق بالاستحقاق والأمان لدى الطفل حين يطمئن إلى أن حب والديه ثابت لا يُسحَب عند إخفاق في امتحان أو خطأ سلوكي عابر. أما «الحب المشروط» — الذي يشعر الصغير بأنه مقبول فقط حين يكون الأول أو هادئًا تمامًا — فيورث قلقًا مزمنًا وكذبًا دفاعيًا وهشاشة نفسية تجعله يرتعب من المحاولة خوفًا من الفشل وفقدان القبول.\n\nفالمحبة الصادقة تحتضن الطفل نفسه دائمًا بينما تصوّب سلوكه بلطف وحكمة عند الحاجة.',
        bodyEn:
          'Durable self-worth takes root when a child trusts that parental love stands rock-steady after a failed quiz or clumsy mistake. Conditional affection—smiling only when marks soar or kids stay spotless—breeds chronic anxiety, hiding mistakes, and brittle dread of ever trying something hard.\n\nHealthy love anchors the child’s worth unconditionally while guiding unwanted behavior calmly.',
        citationIds: ['REF-E-001', 'REF-P-038'],
      },
      {
        key: 'prophetic_affection_expression',
        headingAr: 'التصريح بالحب والتقدير وإشعار الصغير بمكانته في السنة النبوية',
        headingEn: 'Openly Expressing Love and Dignity in Authentic Sunnah',
        epistemicTag: 'S',
        bodyAr:
          'تحفظ السنة النبوية الصحيحة توجيهًا صريحًا للتعبير اللفظي والعملي عن المحبة، وتحتضن الصغار بالتقبيل والملاطفة والسؤال عن أخبارهم الصغيرة دون حرج. فكثير من الآباء يحبون أبناءهم بشدة لكنهم يبقون هذه المحبة حبيسة القلوب، بينما يحتاج الطفل أن يسمعها صريحةً وأن يراها في نظرة الفرح والاحتضان اليومي.',
        bodyEn:
          'Authentic Prophetic practice welcomes open warmth—hugging, smiling, speaking affection plainly, and honoring children’s modest concerns. Silent hidden love often leaves young hearts guessing; hearing and feeling tenderness regularly nourishes deep inner security.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'autonomy_support_evidence',
        headingAr: 'أثر الدفء المدعوم بالتنظيم في أبحاث غرولنيك ورايان',
        headingEn: 'Warmth, Structure, and Autonomy in Grolnick and Ryan’s Research',
        epistemicTag: 'P',
        bodyAr:
          'تثبت بحوث ويندي غرولنيك وريتشارد رايان أن الجمع بين الدفء العاطفي والهيكل الواضح ودعم استقلالية الطفل يعزز دافعيته الداخلية وكفاءته الدراسية وتنظيمه الذاتي بصورة أوضح بكثير من التقييم القائم على الضغط والمقارنة واللوم. فالطفل المقدَّر يتجشّم التحديات بحماس أكبر ويتعلم المثابرة لأنه يشعر بدعم حقيقي لا بمحاكمة مستمرة.',
        bodyEn:
          'Wendy Grolnick and Richard Ryan’s empirical work shows that pairing emotional warmth with steady structure and autonomy support dramatically strengthens self-regulation, intrinsic motivation, and school competence compared with pressure or comparison.',
        citationIds: ['REF-P-038'],
      },
      {
        key: 'praising_effort_over_labels',
        headingAr: 'المدح المتوازن للجهد والخلق بدل الأوصاف المطلقة المربكة',
        headingEn: 'Affirming Honest Effort and Character Over Inflated Labels',
        epistemicTag: 'I',
        bodyAr:
          'يساعد الثناء المحدد الصادق — أحببت مثابرتك في حل المسألة رغم صعوبتها أو صدقك حين أخبرتني بما حدث — على ترسيخ عقلية النمو والشجاعة. وعلى العكس من ذلك قد يخلق التضخيم الوهمي مثل أنت أذكى طفل في العالم قلقًا خفيًا من انكشاف النقص عند أول اختبار حقيقي أو غرورًا هشًا ينكسر عند النقد.',
        bodyEn:
          'Specific, grounded affirmation—I admired how patiently you stuck with that puzzle or how honestly you told me—builds real grit and integrity. Sweeping flattery like calling a child flawless or the smartest anywhere ironically fosters fragile fear of looking ordinary.',
        citationIds: ['REF-I-001', 'REF-P-038'],
      },
      {
        key: 'everyday_affirmation_habits',
        headingAr: 'إشارات يومية بسيطة تُشعر الطفل بأنه مرئي ومحبوب',
        headingEn: 'Modest Everyday Signals That Children Are Truly Seen',
        epistemicTag: 'I',
        bodyAr:
          'تترك التفاصيل العفوية بصمة عميقة في ذاكرة الطفل: إشراقة الوجه حين يدخل الغرفة، والإنصات لحكايته البسيطة بتركيز دون تفقد الهاتف، وحفظ تفاصيل اهتماماته وأصدقائه، وترك كلمة تقدير دافئة دون مناسبة كبيرة.',
        bodyEn:
          'Unforgettable memories grow from modest habits: eyes lighting up when a child enters the room, setting screens down to hear a small story, remembering favorite games, and offering quiet praise on ordinary Tuesdays.',
        citationIds: ['REF-I-001', 'REF-S-002'],
      },
      {
        key: 'affirmation_without_comparison',
        headingAr: 'تقدير كل طفل في مساره الخاص دون مقارنة مهينة بأقرانه',
        headingEn: 'Honoring Each Child’s Own Pace Without Stingy Comparisons',
        epistemicTag: 'I',
        bodyAr:
          'يتطور الأطفال في القراءة والنطق والحركة والثقة الاجتماعية بوتائر متنوعة تمامًا. وحين يُقاس الطفل الصادق الجاد بإخوته أو زملائه تتبخر فرحته بإنجازه الخاص ويحمل في قلبه شعورًا مؤلمًا بالنقص. والمقارنة الوحيدة العادلة هي مقارنة تقدم الطفل اليوم بنفسه أمس.',
        bodyEn:
          'Children blossom across speech, reading, coordination, and confidence on delightfully varied timelines. Comparing one child against siblings or classmates washes away joy in real progress; the fairest yardstick compares today’s effort against yesterday’s step.',
        citationIds: ['REF-E-001', 'REF-I-001'],
      },
      {
        key: 'roots_of_lasting_confidence',
        headingAr: 'الحصاد المستقبلي للتقدير المتزن في مواجهة ضغوط الحياة',
        headingEn: 'How Steady Affirmation Buffers Future Pressures',
        epistemicTag: 'I',
        bodyAr:
          'حين يمتلئ خزان الحب والتقدير المتوازن داخل الأسرة مبكرًا، يخرج الشاب والفتاة إلى العالم بصلابة هادئة تمنعهما من البحث اليائس عن القبول بأي ثمن في علاقات مؤذية أو جماعات ضاغطة.',
        bodyEn:
          'Children whose hearts fill steadily with calm, honest affection step into youth far less hungry to chase approval inside unsafe crowds or manipulative relationships.',
        citationIds: ['REF-P-038', 'REF-S-001'],
      },
    ],
    refIds: ['REF-E-001', 'REF-P-038', 'REF-S-001', 'REF-S-002', 'REF-I-001'],
  },

  'M07.B04.C01.S01.A04': {
    articleId: 'M07.B04.C01.S01.A04',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجعل العدل بين الأبناء والبنات ركنًا وقائيًا أساسيًا يمنع زرع الغيرة والخصومة والصراع الأخوي المزمن.',
      importanceEn: 'Establishes fairness among sons and daughters as core prevention against lifelong rivalry and resentment.',
      scopeAr: 'التوجيه النبوي الصريح بالعدل، التفرقة بين العدل والتطابق الآلي، نبذ التمييز بالجنس أو الترتيب، وأثر التحولات الأسرية.',
      scopeEn: 'Prophetic mandate of equity, fairness versus mechanical sameness, rejecting gender favoritism, and sibling transition research.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل أخلاقي وتطبيقي حساس لحفظ سلام الإخوة وعدالة البيت.',
      sizeRationaleEn: 'Ethical family subtopic securing fairness across sons and daughters.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'justice_among_children_mandate',
        headingAr: 'العدل بين الأبناء فريضة أخلاقية ووقاية مباشرة من العداوة',
        headingEn: 'Fairness Among Children as Ethical Duty and Prevention of Resentment',
        epistemicTag: 'S',
        bodyAr:
          'تؤكد السنة النبوية الصحيحة الأمر الصريح بالعدل بين الأبناء والبنات في العطية والمعاملة، وعدم تمييز أحدهم على حساب إخوته؛ لأن قلب الطفل بالغ الحساسية تجاه أي انحياز، وقد يُورِث تفضيلٌ مادي أو عاطفي ظاهر شرخًا عميقًا بين الإخوة يستمر عشرات السنين حتى بعد وفاة الوالدين.\n\nولا يقتصر العدل على المال والهدايا فحسب، بل يمتد إلى الابتسامة، والاستماع، والاحترام، والوقت الفردي، والإنصاف عند الخلاف، وتكافؤ الفرص في التعليم والرعاية.',
        bodyEn:
          'Authentic Prophetic guidance commands strict fairness among sons and daughters in gifts and treatment, cautioning against favoritism that sows deep division among siblings lasting decades past parents’ lifetimes. Children possess razor-sharp radar for bias.\n\nFairness reaches well beyond allowances or presents into smiles, attentive listening, respectful tone, one-on-one time, even-handed dispute handling, and equal backing for education and health.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-009'],
      },
      {
        key: 'fairness_vs_sameness',
        headingAr: 'الفرق الدقيق بين العدل الحي وبين المساواة الحرفية الآلية',
        headingEn: 'Living Fairness Versus Rigid Identical Sameness',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر بعض الآباء ظنًّا بأن العدل يعني شراء الحذاء نفسه والكتاب نفسه وتحديد موعد النوم نفسه للابن ذي السادسة عشرة ولأخيه ذي السادسة. والحقيقة التربوية أن العدل يعني إعطاء كل طفل ما يناسب عمره وحاجته الفعلية بإنصاف وشفافية؛ كدعم إضافي لابن يعاني صعوبة تعلم أو حالة صحية خاصة مع شرح السبب بلطف للبقية وإبقاء تقديرهم جميعًا مصونًا.',
        bodyEn:
          'True fairness never demands identical shoes, bedtimes, or rules for a sixteen-year-old and a six-year-old. Equity matches actual age and real need transparently—providing extra tutoring or medical care where required while explaining the reason warmly so siblings never mistake care for favoritism.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'rejecting_gender_favoritism',
        headingAr: 'رفض التمييز القائم على الجنس أو الترتيب أو الشبه بالشخصية',
        headingEn: 'Rejecting Bias Based on Gender, Birth Order, or Likeness',
        epistemicTag: 'I',
        bodyAr:
          'يقع ظلم قاسٍ داخل بعض البيوت حين يُفضَّل الذكر على الأنثى في التعليم والمال والثقة والحرية، أو يُدلل الأصغر بلا حدود بينما يُحمَّل الأكبر أعباءً قسرية تفوق طفولته، أو يُقرَّب الطفل الهادئ المطيع ويُهمَل الطفل الحركي أو المختلف في الميول. وهذه التفرقة تطفئ ثقة المظلوم بنفسه وتفسد شخصية المفضَّل معًا عبر الغرور والاتكال.',
        bodyEn:
          'Harsh inequity persists whenever sons outrank daughters in opportunity and trust, youngest kids receive endless slack while eldest bear premature adult loads, or quiet compliant children win praise while lively temperaments face constant scolding. Favoritism harms both sides—bruising the overlooked child while spoiling the favored one.',
        citationIds: ['REF-I-001', 'REF-S-002'],
      },
      {
        key: 'empirical_family_transitions',
        headingAr: 'رصد حساسية الأطفال للتفاوت في أبحاث بريندا فولينغ',
        headingEn: 'Research on Shifting Attention and Fairness in Sibling Dynamics',
        epistemicTag: 'P',
        bodyAr:
          'توضح مراجعة بريندا فولينغ حول انتقالات الأسرة عند قدوم مولود جديد أن مشاعر الإزاحة والتنافس تتضاعف حين يتراجع وقت الوالدين الدافئ مع الطفل الأكبر فجأة وتنحصر التوقعات في مطالبته بأن يكون كبيرًا وعاقلًا. ويخفّ هذا التوتر كثيرًا حين يظل للطفل الأكبر وقت ثابت ومكانة مرئية وشراكة لطيفة تتناسب مع عمره.',
        bodyEn:
          'Brenda Volling’s empirical review of family shifts after a new sibling arrives shows adjustment strains sharpest when older children abruptly lose warm routines and face instant pressure to act grown-up. Keeping modest protected time and visible pride softens jealousy noticeably.',
        citationIds: ['REF-P-039', 'REF-P-020'],
      },
      {
        key: 'fair_conflict_investigation',
        headingAr: 'العدل في الحكم عند مشاجرات الأبناء وتجنب الافتراض التلقائي',
        headingEn: 'Fair Listening During Sibling Disputes Instead of Assumptions',
        epistemicTag: 'I',
        bodyAr:
          'يغرس إلقاء اللوم الدائم على الطفل الأكبر أو على الأكثر انفعالًا شعورًا بالمرارة والقهر. فالعدل العملي يبدأ بالهدوء والاستماع المنفصل لرواية كل طرف دون انحياز مسبق، ثم تطبيق القاعدة الأخلاقية نفسها على الجميع دون استثناءات عشوائية.',
        bodyEn:
          'Blaming the eldest or loudest child by reflex fuels deep bitterness. Even-handed parents hear each side calmly and apply consistent household rules equally across everyone.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
      {
        key: 'communicating_reasons_openly',
        headingAr: 'أهمية الشفافية والشرح اللطيف عند اختلاف الظروف أو العطايا',
        headingEn: 'Warm Transparency Whenever Needs Require Unequal Support',
        epistemicTag: 'I',
        bodyAr:
          'كثير من شعور الظلم يتبدد فورًا حين يوضح الأب أو الأم سبب القرار بصدق بدل الغموض والسرية. فالطفل يمتلك حسًا أخلاقيًا متقدمًا يتقبل اختلاف الحاجة متى شعر بالصدق والاحترام ولم يشعر بأنه مخدوع أو مُهمَل.',
        bodyEn:
          'Much perceived unfairness dissolves when parents explain reasoning candidly instead of hiding choices. Even young kids grasp genuine fairness quickly once they feel respected and told the truth.',
        citationIds: ['REF-I-001', 'REF-P-039'],
      },
      {
        key: 'fruit_of_fair_home',
        headingAr: 'ثمرة البيت العادل في ترسيخ الأخوّة والضمير الحي',
        headingEn: 'Lasting Fruits of Fairness in Sibling Loyalty and Conscience',
        epistemicTag: 'S',
        bodyAr:
          'البيت الذي يُحترم فيه الصغير كما يُحترم الكبير، والابنة كما يُحترم الابن، ينتج إخوة مترابطين يحفظون الود والرحمة مدى الحياة ويحملون معهم ميزانًا نقيًا للعدل في مجتمعهم وأسرهم المستقبلية.',
        bodyEn:
          'Households honoring daughter and son, eldest and youngest with steady equity raise siblings who stand loyal through decades and carry living fairness into every community they join.',
        citationIds: ['REF-S-001', 'REF-T-009'],
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-I-001', 'REF-P-039', 'REF-P-020'],
  },

  'M07.B04.C01.S01.A05': {
    articleId: 'M07.B04.C01.S01.A05',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يتعامل مع الغيرة بين الأطفال كإشارة لحاجة غير مسددة للأمان والمكانة لا كرذيلة تُعاقَب بقسوة.',
      importanceEn: 'Treats sibling jealousy as a normal signal of longing for security and visibility rather than a punishable vice.',
      scopeAr: 'الاستعداد لمولود جديد، مراجعة فولينغ، لغة الاعتراف بالمشاعر، ومنع إذكاء التنافس والمقارنة.',
      scopeEn: 'Preparing for a new sibling, Volling review, emotional validation, and ending comparison loops.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تربوي تطبيقي لتخفيف التنافس وحماية دفء الأخوة.',
      sizeRationaleEn: 'Applied parenting subtopic easing sibling rivalry constructively.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'jealousy_as_attachment_signal',
        headingAr: 'غيرة الطفل خوف مفهوم من فقدان المكانة لا شر خالص',
        headingEn: 'Childhood Jealousy as Fear of Losing One’s Place, Not Malice',
        epistemicTag: 'E',
        bodyAr:
          'يتفاجأ كثير من الآباء بتصرفات غيرة أو تراجع سلوكي لدى طفلهم الهادئ بعد ولادة أخ جديد أو عند تفوق قريب أو اهتمام الزوار بطفل أصغر. غير أن الغيرة الطفولية هنا ليست عداوة أخلاقية متأصلة، بل سؤال قلق صامت يقول: هل ما زلت محبوبًا ومهمًا في قلبكما؟\n\nوحين يُواجَه هذا السؤال بالزجر والتخويف والعقاب يشتد التهديد الداخلي وتتعمق الغيرة، بينما تهدأ تدريجيًا متى قوبلت بالطمأنينة والثبات والحدود الهادئة.',
        bodyEn:
          'Parents often feel stunned when a gentle child turns prickly or regresses after a new baby arrives or visitors fuss over a cousin. Childhood jealousy rarely stems from malice; it speaks one anxious silent question: do I still hold my safe place in your hearts?\n\nScolding or shaming that worry deepens dread, whereas steady reassurance paired with calm boundaries eases it reliably.',
        citationIds: ['REF-E-001', 'REF-P-039'],
      },
      {
        key: 'volling_transition_findings',
        headingAr: 'ما توضحه مراجعة بريندا فولينغ حول تكيف الطفل الأول بعد المولود',
        headingEn: 'Volling’s Findings on Firstborn Adjustment After a New Sibling',
        epistemicTag: 'P',
        bodyAr:
          'تكشف المراجعة البحثية الشاملة لبريندا فولينغ حول قدوم مولود جديد أن استجابة الطفل الأول تتنوع بقوة وفق مزاجه وعمره واستقرار العلاقة الزوجية ونوع الدعم الأسري، وأن التغييرات البسيطة في النوم أو التشبث أو الانفعال غالبًا ما تكون مؤقتة وتخف خلال أشهر حين يبقى الروتين اليومي متوقعًا وتُحفظ للطفل الأول مساحة حنان مستقلة.\n\nوتشير البيانات كذلك إلى أن إقحام الضغوط المادية أو توتر الوالدين يضاعف حدة التفاعل التنافسي داخل البيت.',
        bodyEn:
          'Brenda Volling’s empirical review of family transitions shows firstborn responses vary widely with temperament, age, and marital steadiness—and mild shifts in clinginess, sleep, or irritability are usually temporary when routines hold steady and older children retain dedicated warmth.\n\nHigh parental stress and chaotic shifts magnify competitive tension sharply.',
        citationIds: ['REF-P-039', 'REF-P-020'],
      },
      {
        key: 'preparing_before_change',
        headingAr: 'التهيئة التدريجية اللطيفة قبل التغيير الأسري الكبير',
        headingEn: 'Gentle Preparation Before a New Sibling Arrives',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ الوقاية الذكية قبل ولادة المولود بأسابيع وأشهر عبر إشراك الطفل الأكبر بحديث صادق ومبهج يناسب عمره عن أن الرضيع يحتاج إلى رعاية لكنه لن يأخذ مكانه أبدًا، وعدم ربط نقل سرير الطفل أو فطامه أو دخوله الحضانة بنفس يوم قدوم الرضيع كي لا يفسر التغيير على أنه إبعاد عقابي.',
        bodyEn:
          'Smart preparation starts well before birth—speaking truthfully about how babies need help without replacing anyone, and spacing big transitions like a new bed or preschool apart from the baby’s arrival so nothing feels like eviction.',
        citationIds: ['REF-I-001', 'REF-P-039'],
      },
      {
        key: 'validating_while_protecting',
        headingAr: 'تقبل مشاعر الضيق مع حماية الرضيع ومنع الأذى بحزم رحيم',
        headingEn: 'Validating Discomfort While Protecting Younger Siblings Firmly',
        epistemicTag: 'I',
        bodyAr:
          'يجمع الموقف التربوي السليم بين احتضان مشاعر الطفل الأكبر ومنع أي إيذاء جسدي: أعلم أنك مشتاق أن نلعب كما كنا قبل وصول أخيك وهذا أمر مفهوم، لكن لا نضرب الرضيع أو ندفع يده. وهذه الثنائية الواضحة تحرر الطفل من الخجل وتمنع تطور العدوان.',
        bodyEn:
          'Balanced parenting welcomes awkward feelings while halting hurtful actions smoothly: I know it feels hard sharing my lap right now, and I keep both you and baby safe so no pinching or pushing. Honesty paired with calm limits shrinks aggression quickly.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'stopping_rivalry_triggers',
        headingAr: 'الكفّ عن المقارنة والسباقات المصطنعة داخل المنزل',
        headingEn: 'Stopping Comparisons and Artificial Contests at Home',
        epistemicTag: 'I',
        bodyAr:
          'تشتعل الغيرة حين يحوّل الكبار كل موقف إلى سباق: من يأكل أسرع؟ من يرتدي ملابسه قبل الآخر؟ لماذا أختك أذكى منك في الحساب؟ واستبدال المنافسة الفردية بالتعاون الجماعي والمدح المخصوص لكل طفل يخفف التوتر ويغذي فرحة الإخوة بنجاح بعضهم البعض.',
        bodyEn:
          'Everyday contests—who finishes dinner first, why can’t you read like your sister— pour fuel straight onto jealousy. Swapping ranking games for teamwork and tailored praise turns rivalry toward shared cheer.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
      {
        key: 'protected_one_on_one_time',
        headingAr: 'سحر الوقت الفردي القصير اليومي لإعادة ملء الأمان',
        headingEn: 'Daily Fifteen-Minute One-on-One Anchors',
        epistemicTag: 'I',
        bodyAr:
          'خصص عشر إلى خمس عشرة دقيقة يوميًا للطفل الأكبر بمفرده دون مقاطعة هاتف أو انشغال برضيع، يختار فيها هو النشاط البسيط الذي يحبه. هذه الدقائق المنتظمة تبعث في قلبه اطمئنانًا أعمق من الهدايا الباهظة وتقضي على كثير من السلوكيات الاستفزازية الباحثة عن الانتباه.',
        bodyEn:
          'Carving out ten to fifteen uninterrupted daily minutes led by the older child sends louder reassurance than expensive gifts, steadily dissolving attention-seeking friction.',
        citationIds: ['REF-P-039', 'REF-Q-001'],
      },
      {
        key: 'compassionate_perspective',
        headingAr: 'الترفق بمزاج الوالدين وطلب المساندة عند تداخل الأعباء',
        headingEn: 'Mercy Toward Parents Navigating Exhausting Transitions',
        epistemicTag: 'Q',
        bodyAr:
          'مع قلة النوم وكثرة طلبات الصغار يحتاج الوالدان أنفسهما إلى رحمة وصبر ودعم عائلي عملي يتيح لهما الحفاظ على الهدوء. وحين يستوعب البيت أن الغيرة مرحلة نمائية مؤقتة تعبر بالأمان والعدل، تنبت مكانها محبة أخوية عميقة وممتدة.',
        bodyEn:
          'Sleepless parenting seasons call for practical help and kindness toward exhausted adults too. Held with steadiness and fairness, brief jealousy gives way to enduring sibling affection.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    refIds: ['REF-E-001', 'REF-P-039', 'REF-P-020', 'REF-I-001', 'REF-Q-001'],
  },
};
