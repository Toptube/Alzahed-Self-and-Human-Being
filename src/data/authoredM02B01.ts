import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 7 Authorship — Volume II Entry Point: Book M02.B01 (مراتب النفس — ALL 6 immutable IDs)
 * Completes A01, A02, A03, A05, A06 and expands existing draft A04 (مراتب النفس في القرآن).
 * Strict honesty: human specialist reviews remain strictly NOT STARTED.
 */

export const AUTHORED_M02_B01: Record<string, FullArticleContent> = {
  'M02.B01.C01.S01.A01': {
    articleId: 'M02.B01.C01.S01.A01',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-004', 'WRK-014', 'WRK-018'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة السابعة كبداية فعلية للمجلد الثاني (M02.B01).',
    editorialNoteEn: 'Phase 7 authorship opening Volume II (Book M02.B01).',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية'],
    openVerificationItemsEn: ['Human Sharia and psychology review'],
    sections: [
      {
        key: 'quran',
        headingAr: 'النص القرآني والسياق الدقيق (Q/T)',
        headingEn: 'Quranic Text & Context (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'جاء هذا الوصف في سورة يوسف على لسان التصريح بالضعف البشري أمام الرغبة العاجلة: ﴿وَمَا أُبَرِّئُ نَفْسِي ۚ إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ إِلَّا مَا رَحِمَ رَبِّي﴾ (سورة يوسف: 53). وتبيّن كتب التفسير (REF-Q-002 — تصنيف فعلي T) أن الاستثناء «إلا ما رحم ربي» يفتح باب الأمل واللجوء إلى التوفيق الإلهي والمجاهدة الواعية.',
        bodyEn:
          'Surah Yusuf (12:53) describes the impulse-driven soul while pairing realism with divine mercy: "Indeed, the soul is a persistent enjoiner of evil, except those upon which my Lord has mercy."',
        citationIds: ['REF-Q-001', 'REF-Q-002'],
      },
      {
        key: 'analysis',
        headingAr: 'قراءة سلوكية ونفسية دون وصم أو يأس (T/I)',
        headingEn: 'Behavioral Reading Free of Fatalism (T/I)',
        epistemicTag: 'I',
        bodyAr:
          'تُعبّر «الأمارة بالسوء» عن لحظات تشتد فيها الرغبة الفورية، والاندفاع العاطفي، وتبرير الخطأ، وهي حالة قد يمر بها أي إنسان عند التعب أو الهوى أو غياب الضابط — وليست «وصمة دائمة» لشخصية معينة. وقد أوضح ابن الجوزي في «ذم الهوى» (REF-T-015) وابن القيم في «إغاثة اللهفان» (REF-T-007) أن ملاحظة هذه النزعة أول خطوة لضبطها وتحويلها بالزهد واليقظة إلى سلوك متزن.',
        bodyEn:
          'Nafs al-ammara names a human vulnerability—impulsive appetite and rationalization—rather than a permanent label. Classical scholars remind readers that recognizing this urge is the first step toward disciplined balance.',
        citationIds: ['REF-T-007', 'REF-T-015', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل خطور فكرة سيئة يعني أن صاحبي ذو نفس أمارة دائمًا؟', a: 'لا؛ الخاطر العابر ليس إرادة مستقرة، بل الفارق في التجاوب معه وإصرار القلب عليه أو رده والتصحيح.' },
    ],
    faqsEn: [
      { q: 'Does a passing negative urge define my entire soul?', a: 'No. Passing impulses differ sharply from deliberate, repeated choices; recognizing and redirecting them reflects maturity.' },
    ],
    misconceptionsAr: [
      'وصم الأشخاص بلفظ «نفس أمارة» كحكم نهائي قاسٍ.',
      'تبرير المعصية أو الأذى بالقول «نفسي أمارة ولا أملك أمرها».',
    ],
    misconceptionsEn: [
      'Permanently labeling people as "commanding souls."',
      'Using human impulse as an excuse to avoid repair and restraint.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-007', 'REF-T-015', 'REF-I-001'],
  },

  'M02.B01.C01.S01.A02': {
    articleId: 'M02.B01.C01.S01.A02',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-015'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة السابعة مع التمييز الصارم بين الضمير الصحي وجلد الذات المرضي.',
    editorialNoteEn: 'Phase 7 authorship distinguishing healthy conscience from toxic self-loathing.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة شرعية وسريرية للحد الفاصل مع الوسواس والذنب المرضي'],
    openVerificationItemsEn: ['Human Sharia and clinical review on toxic guilt boundary'],
    sections: [
      {
        key: 'quran',
        headingAr: 'النفس اللوامة بوصفها نعمة اليقظة الأخلاقية (Q/T)',
        headingEn: 'The Awakened Conscience in the Quran (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'أقسم الله تعالى بهذه المرتبة إشادةً بشرفها: ﴿وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ﴾ (سورة القيامة: 2). فهي النفس الحية التي تلوم صاحبها عند التقصير والزلل فتعيده إلى الصواب والتوبة، بل وتلومه أيضًا عند التهاون في الخير، وفق ما أشار إليه أهل التفسير (REF-Q-002).',
        bodyEn:
          'The Quran honors this state with an oath: "And I swear by the reproaching soul" (Surah al-Qiyamah, 75:2)—celebrating the living conscience that notices missteps and turns back toward integrity.',
        citationIds: ['REF-Q-001', 'REF-Q-002'],
      },
      {
        key: 'guardrail',
        headingAr: 'الفارق الحاسم بين «اللوم البنّاء» و«جلد الذات المرضي» (P/I)',
        headingEn: 'Constructive Accountability vs. Toxic Self-Blame (P/I)',
        epistemicTag: 'I',
        bodyAr:
          'النفس اللوامة ترحم صاحبها وتدفعه لإصلاح الخطأ والاعتذار ثم مواصلة السعي بأمل. أما الذنب السامّ والوسواس القهري فيسحبان الإنسان إلى الإهانة الذاتية واليأس والشلل. وتستحضر موسوعة الزاهد هنا ضابط الرحمة ومناهج التمييز السريري (REF-P-001، REF-P-003) لصون القارئ من إيذاء نفسه تحت لافتة «محاسبة النفس».',
        bodyEn:
          'Healthy self-reproach names a specific mistake, repairs harm, and moves forward with hope. Toxic guilt and clinical scrupulosity humiliate and paralyze—where mercy and professional care protect the person.',
        citationIds: ['REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-003', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'ماذا أفعل إذا تحوّل لوم النفس إلى قسوة متواصلة تحرمني النوم والسكينة؟', a: 'خفف من المبالغة في التفتيش القهري، واطلب حوارًا مع مختص نفسي أو مرشد حكيم متزن.' },
    ],
    faqsEn: [
      { q: 'What if self-reproach steals my sleep and peace?', a: 'Step back from compulsive monitoring and speak with a balanced counselor or licensed clinician.' },
    ],
    misconceptionsAr: [
      'الاعتقاد أن كثرة تحقير الذات علامة صلاح وخشوع.',
      'الهروب من كل محاسبة هادئة بحجة «حب الذات».',
    ],
    misconceptionsEn: [
      'Mistaking harsh self-contempt for spiritual humility.',
      'Rejecting calm accountability under slogans of unchecked self-indulgence.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B01.C01.S01.A03': {
    articleId: 'M02.B01.C01.S01.A03',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-015', 'WRK-011'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة السابعة حول معنى الطمأنينة والرضا المتزن.',
    editorialNoteEn: 'Phase 7 authorship on serene contentment (mutmainna).',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة شرعية بشرية'],
    openVerificationItemsEn: ['Human Sharia review'],
    sections: [
      {
        key: 'quran',
        headingAr: 'بشارة السكينة والرضا المتبادل (Q/T)',
        headingEn: 'Quranic Horizon of Serenity & Contentment (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'يتوج القرآن وصف مراتب النفس بالنداء الرحيم: ﴿يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ ۝ ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً ۝ فَادْخُلِي فِي عِبَادِي ۝ وَادْخُلِي جَنَّتِي﴾ (سورة الفجر: 27–30). ويبيّن الراغب (REF-T-010) وابن القيم (REF-T-008) أن الطمأنينة سكون القلب إلى الحق بعد اضطراب التقلب والقلق.',
        bodyEn:
          'Surah al-Fajr (89:27–30) honors the tranquil soul returning "well-pleased and pleasing." Classical lexicons and Madarij al-Salikin describe serenity as the heart settling calmly in truth after turmoil.',
        citationIds: ['REF-Q-001', 'REF-T-008', 'REF-T-010'],
      },
      {
        key: 'realism',
        headingAr: 'الطمأنينة ليست تبلّدًا أو خلوًا من الألم البشري (I)',
        headingEn: 'Serenity Is Not Numbness or Absence of Pain (I)',
        epistemicTag: 'I',
        bodyAr:
          'لا تعني النفس المطمئنة أن صاحبها لا يبكي عند الفقد أو لا يشعر بالتعب؛ بل تعني ثباتًا داخليًا عميقًا يمنعه من الانهيار أو الظلم أو الانتقام. وهنا يتجلى أسمى اجتماع للزهد والفروسية والرحمة: قلب خفيف التعلق بالدنيا، ثابت على العدل، واسع الرحمة للناس والخلق.',
        bodyEn:
          'Tranquility does not erase grief or fatigue; it provides an inner anchor preventing cruelty, collapse, or vengeance—uniting zuhd, chivalry, and mercy in quiet resilience.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل ادعاء بلوغ النفس المطمئنة أمر محمود؟', a: 'بل من التواضع ألا يزكي المرء نفسه بالكمال، ويسأل الله الثبات والسكينة ويسعى إليها بالتدرج.' },
    ],
    faqsEn: [
      { q: 'Should one claim to have permanently attained mutmainna?', a: 'Humility discourages self-certification; people steadily pray for and cultivate serenity without arrogance.' },
    ],
    misconceptionsAr: [
      'ظن أن النفس المطمئنة تعيش بلا حزن ولا ابتلاء ولا خوف لحظي.',
      'توظيف ادعاء «الطمأنينة» لإنكار المشاعر الإنسانية أو كبتها.',
    ],
    misconceptionsEn: [
      'Assuming serene people never grieve or feel tired.',
      'Using "serenity" language to suppress valid emotions.',
    ],
    refIds: ['REF-Q-001', 'REF-T-008', 'REF-T-010', 'REF-I-001'],
  },

  'M02.B01.C01.S01.A04': {
    articleId: 'M02.B01.C01.S01.A04',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-004', 'WRK-014', 'WRK-015', 'WRK-022'],
    editorialNoteAr: 'توسعة غير هدامة لمسودة المرحلة الأولى (101 كلمة → دراسة متكاملة وموثقة) ضمن المرحلة السابعة.',
    editorialNoteEn: 'Non-destructive Phase 7 expansion of the Phase 1 draft (101 words → full documented entry).',
    reviewNoteAr: 'نشر داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مطابقة صفحات التفسير وكتب ابن القيم ورقيًا', 'مراجعة شرعية بشرية'],
    openVerificationItemsEn: ['Print pagination check', 'Human Sharia review'],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: خريطة ديناميكية لا صناديق جامدة',
        headingEn: 'Introduction: Dynamic States, Not Rigid Boxes',
        epistemicTag: 'I',
        bodyAr:
          'فهم «مراتب النفس» يمنح الإنسان خريطة واقعية لتقلباته الداخلية؛ فلا ييأس حين تخطر له نزعة سلبية، ولا يغتر حين يمر بلحظة صفاء عابرة. بل يدرك أن النفس الإنسانية كيان ديناميكي قابل للترقي والتهذيب عبر الوعي والمجاهدة المستمرة.',
        bodyEn:
          'Understanding states of the soul provides a realistic map of inner shifts: neither despairing at a negative impulse nor growing arrogant during fleeting calm.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'المراتب الثلاث المنصوصة في القرآن الكريم (Q)',
        headingEn: 'The Three Quranic States (Q)',
        epistemicTag: 'Q',
        bodyAr: 'وردت ثلاثة أوصاف كبرى في القرآن الكريم تمثل حالات ومستويات قد يتنقل بينها الإنسان نفسه عبر مراحل حياته ومواقفه:',
        bodyEn: 'Three major descriptors appear in the Quran representing dynamic moral-emotional states:',
        bulletsAr: [
          'النفس الأمارة بالسوء (سورة يوسف: 53): ﴿إِنَّ النَّفْسَ لَأَمَّارَةٌ بِالسُّوءِ إِلَّا مَا رَحِمَ رَبِّي﴾ — غلبة الدافع العاجل مع ضعف الرقابة الأخلاقية.',
          'النفس اللوامة (سورة القيامة: 2): ﴿وَلَا أُقْسِمُ بِالنَّفْسِ اللَّوَّامَةِ﴾ — يقظة الضمير والمراجعة المتزنة عند الخطأ.',
          'النفس المطمئنة (سورة الفجر: 27): ﴿يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ﴾ — السكينة والرضا واتزان القيمة بالسلوك.',
        ],
        bulletsEn: [
          'Ammara (12:53): unchecked immediate impulse when moral restraint weakens.',
          'Lawwama (75:2): awakened conscience and balanced self-correction.',
          'Mutmainna (89:27): calm serenity aligning conscience, faith, and conduct.',
        ],
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'heritage',
        headingAr: 'التصنيفات السبعية اللاحقة: اجتهاد تراثي لا نص قطعي (T)',
        headingEn: 'Later Seven-Stage Schemes: Heritage Taxonomy, Not Scripture (T)',
        epistemicTag: 'T',
        bodyAr:
          'تفصل موسوعة الزاهد بأمانة منهجية بين «المراتب الثلاث» المنصوصة صراحة في القرآن الكريم، وبين التقسيمات التربوية الأوسع (كالسبع مراتب عند بعض السلوكيين المتأخرين) التي تُعد اجتهادات تعليمية تُعرض في طبقتها التراثية ولا تُنسب لنص قرآني صريح. كما تحيل للمقارنة بين تفصيل ابن القيم في «إغاثة اللهفان» (REF-T-007) و«مدارج السالكين» (REF-T-008).',
        bodyEn:
          'Zahed transparently distinguishes the three explicitly Quranic descriptors from later seven-stage pedagogical schemes, framing the latter as scholarly taxonomy rather than explicit scriptural enumeration.',
        citationIds: ['REF-Q-002', 'REF-T-007', 'REF-T-008', 'REF-T-019'],
      },
      {
        key: 'editorial',
        headingAr: 'التمييز بين اللوم الصحي وجلد الذات المرضي (P/I)',
        headingEn: 'Healthy Conscience vs. Clinical Scrupulosity (P/I)',
        epistemicTag: 'I',
        bodyAr:
          'اللوم البنّاء دافعه الإصلاح والرحمة بالنفس والأمل في التحسن، أما الذنب القهري السامّ أو الوسواس الديني فيشلّ الحياة ويستلزم وعيًا ودعمًا سريريًا متخصصًا عند الحاجة (REF-P-001).',
        bodyEn:
          'Constructive conscience drives repair and hope, whereas chronic scrupulosity paralyzes life and merits supportive licensed care when needed.',
        citationIds: ['REF-P-001', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل يمكن للإنسان أن ينتقل بين هذه المراتب في اليوم الواحد؟', a: 'نعم، بحسب الموقف واليقظة وضبط الانفعال وطبيعة البيئة والإجهاد البدني.' },
    ],
    faqsEn: [
      { q: 'Can one person shift across these states within a single day?', a: 'Yes—depending on context, sleep, stress, awareness, and surrounding influences.' },
    ],
    misconceptionsAr: [
      'تصنيف الناس إلى فئات جامدة بدلًا من فهمها كحالات متغيرة.',
      'تبرير القسوة المفرطة على الذات بدعوى امتلاك نفس لوامة.',
      'نسبة «مراتب النفس السبع» مباشرةً إلى نص قرآني صريح.',
    ],
    misconceptionsEn: [
      'Labeling people permanently as one state.',
      'Justifying harsh self-condemnation as spiritual humility.',
      'Attributing later seven-stage schemes directly to explicit Quranic enumeration.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-007', 'REF-T-008', 'REF-T-019', 'REF-P-001', 'REF-I-001'],
  },

  'M02.B01.C01.S01.A05': {
    articleId: 'M02.B01.C01.S01.A05',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-030', 'WRK-031'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة السابعة يربط مراتب النفس بالسلوك اليومي.',
    editorialNoteEn: 'Phase 7 authorship connecting soul states to everyday behavioral patterns.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة نفسية وشرعية بشرية'],
    openVerificationItemsEn: ['Human psychology and Sharia review'],
    sections: [
      {
        key: 'behavior',
        headingAr: 'كيف تنعكس المرتبة السائدة على القرار والعلاقات؟ (T/P/I)',
        headingEn: 'How Prevailing States Shape Choice & Relationships (T/P/I)',
        epistemicTag: 'I',
        bodyAr:
          'لا تظل حالات النفس حبيسة الباطن، بل تترجم فورًا إلى كلمات وقرارات وردود فعل: فعند غلبة الاندفاع تظهر العجلة، وتضخيم الغضب، وإلقاء اللوم على الآخرين؛ وعند حضور اللوامة المتزنة يظهر التوقف قبل الرد، والإنصاف، والاعتذار عند الخطأ؛ وعند رسوخ الطمأنينة يظهر الصبر والرفق والاتزان حتى أثناء الأزمات.',
        bodyEn:
          'Inner states manifest outwardly: impulsive states bring haste, anger, and blame; awakened conscience brings pauses, fairness, and apology; settled serenity brings patience and gentleness under pressure.',
        citationIds: ['REF-T-003', 'REF-P-003', 'REF-P-017', 'REF-I-001'],
      },
      {
        key: 'env',
        headingAr: 'دور السياق والنوم والصحبة والضغط (P/I)',
        headingEn: 'Role of Sleep, Stress & Companionship (P/I)',
        epistemicTag: 'I',
        bodyAr:
          'تُذكّر موسوعة الزاهد بقاعدة واقعية مهمة: الجوع وقلة النوم والإرهاق المزمن ترفع احتمالية الاندفاع وسوء الفهم؛ لذلك يجمع العاقل بين تزكية القلب وبين حسن رعاية الجسد وبيئة العمل والصحبة الصالحة.',
        bodyEn:
          'Sleep debt, hunger, and chronic stress sharply amplify impulsivity; wise stewardship combines inner discipline with bodily care and healthy companionship.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'ما أسرع خطوة عملية عند ملاحظة اندفاع غضب أو رغبة ضارة؟', a: 'خلق مسافة زمنية قصيرة (التوقف عن الكلام أو القرار، التنفس الهادئ، تغيير المكان) قبل التصرف.' },
    ],
    faqsEn: [
      { q: 'What is the quickest practical pause during an impulse surge?', a: 'Create brief time/space before speaking or acting—breathe slowly, delay decisions, and step aside.' },
    ],
    misconceptionsAr: ['الاعتقاد أن السلوك الظاهر منفصل تمامًا عن البنية الداخلية والنية.', 'إهمال تأثير الإرهاق الجسدي على ردود الفعل اليومية.'],
    misconceptionsEn: ['Separating outward behavior totally from inner intent.', 'Ignoring fatigue and sleep when analyzing irritability.'],
    refIds: ['REF-T-003', 'REF-P-003', 'REF-P-017', 'REF-I-001'],
  },

  'M02.B01.C01.S01.A06': {
    articleId: 'M02.B01.C01.S01.A06',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-008', 'WRK-012', 'WRK-015', 'WRK-030'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة السابعة يختم الكتاب الأول من المجلد الثاني بمنهج عملي متدرج للتزكية.',
    editorialNoteEn: 'Phase 7 authorship concluding Book M02.B01 with gradual, realistic self-refinement.',
    reviewNoteAr: 'نشر داخلي؛ المراجعة البشرية لم تبدأ.',
    reviewNoteEn: 'Internally published pending human reviews.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية'],
    openVerificationItemsEn: ['Human Sharia and psychology review'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'التزكية عملية بناء متدرجة وليست قفزة سحرية (Q/T)',
        headingEn: 'Purification as Gradual Building, Not Magic Leaps (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'جعل القرآن التزكية طريق الفلاح الحقيقي: ﴿قَدْ أَفْلَحَ مَن زَكَّاهَا﴾ (سورة الشمس: 9)، و﴿قَدْ أَفْلَحَ مَن تَزَكَّىٰ﴾ (سورة الأعلى: 14). ويؤكد ابن مسكويه (REF-T-003) والغزالي (REF-T-005) وابن القيم (REF-T-008) أن تغيير العادات القلبية والسلوكية يحتاج صبرًا وممارسة متكررة وبيئة داعمة.',
        bodyEn:
          'The Quran ties lasting success to purification (91:9; 87:14), while classical masters emphasize gradual habit building, patience, and supportive community.',
        citationIds: ['REF-Q-001', 'REF-T-003', 'REF-T-005', 'REF-T-008'],
      },
      {
        key: 'steps',
        headingAr: 'خمس ركائز عملية للتزكية المتزنة (P/I)',
        headingEn: 'Five Practical Anchors of Balanced Refinement (P/I)',
        epistemicTag: 'I',
        bodyAr: 'تقدّم موسوعة الزاهد مسارًا عمليًا بعيدًا عن التطرف والشعارات:',
        bodyEn: 'Zahed frames five sustainable practices free of extreme slogans:',
        bulletsAr: [
          'الصدق والملاحظة الهادئة: تسمية المشاعر والأخطاء بلا إنكار وبلا إذلال للنفس.',
          'الزهد العملي: التحرر التدريجي من فائض التعلق بالمقارنات والمقتنيات والتشتت الرقمي.',
          'إصلاح العادة الصغيرة: بناء خطوة يومية ثابتة بدل خطط مثالية تنهار بعد أسبوع.',
          'الفروسية وردّ الحقوق: الاعتذار لمن أخطأت في حقه وتقويم اللسان والعدل مع المخالف.',
          'الاستعانة وطلب العلم والرعاية: الجمع بين الدعاء والعلم النافع ومراجعة المختص عند وجود أعراض مرضية.',
        ],
        bulletsEn: [
          'Honest calm naming of feelings and errors without denial or humiliation.',
          'Practical zuhd easing attachment to status comparisons and digital clutter.',
          'Small consistent habits outperforming brittle perfectionist plans.',
          'Chivalry: repairing harm, guarding speech, and fairness across disagreement.',
          'Combining prayer, sound knowledge, and licensed care when clinical symptoms appear.',
        ],
        citationIds: ['REF-T-001', 'REF-P-003', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل الانتكاسة في عادة سيئة تعني فشل كل رحلة التزكية؟', a: 'لا؛ التعثر جزء طبيعي من التغير البشري، والمقياس الحقيقي هو سرعة المراجعة والرجوع بأمل دون يأس.' },
    ],
    faqsEn: [
      { q: 'Does a relapse erase all prior progress?', a: 'No. Setbacks belong to human growth; steady compassionate return defines real resilience.' },
    ],
    misconceptionsAr: [
      'ربط التزكية بالانعزال التام عن الناس والعمل والأسرة.',
      'توقع اختفاء كل الخواطر السلبية فور بداية المجاهدة.',
    ],
    misconceptionsEn: [
      'Equating inner growth with abandoning family, work, or society.',
      'Expecting every negative thought to vanish overnight.',
    ],
    refIds: ['REF-Q-001', 'REF-T-001', 'REF-T-003', 'REF-T-005', 'REF-T-008', 'REF-P-003', 'REF-I-001'],
  },
};
