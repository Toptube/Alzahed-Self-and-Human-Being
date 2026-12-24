import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 8 Authorship — Volume II, Book M02.B02 (الدوافع والشهوات — ALL 10 immutable IDs: A01–A10)
 * Strict epistemic separation (Q/S/T/P/E/I), zero fabricated citations, zero REF-T-006 usage.
 * Human specialist reviews remain strictly NOT STARTED.
 */

export const AUTHORED_M02_B02: Record<string, FullArticleContent> = {
  'M02.B02.C01.S01.A01': {
    articleId: 'M02.B02.C01.S01.A01',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-016', 'WRK-029', 'WRK-032'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B02) يربط بين مقاصد الشريعة ونظريات الحاجات الإنسانية مع نقدها المنهجي.',
    editorialNoteEn: 'Phase 8 authoring connecting Islamic maqasid with modern human-needs frameworks alongside methodological critique.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human Sharia and psychology reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لتدرج الحاجات والمقاصد'],
    openVerificationItemsEn: ['Human Sharia and psychology review of needs/maqasid mapping'],
    sections: [
      {
        key: 'scope',
        headingAr: 'تعريف الحاجات الإنسانية وحدودها (Q/T/I)',
        headingEn: 'Defining Human Needs & Their Boundaries (Q/T/I)',
        epistemicTag: 'Q',
        bodyAr:
          'الحاجات الإنسانية هي المتطلبات الأساسية التي لا يستقيم بقاء الإنسان أو اتزانه الجسدي أو النفسي أو الأخلاقي دون توازنها، ومن أبرز الإشارات القرآنية إليها اجتماع الكفاية المادية مع الطمأنينة النفسية والأمن: ﴿فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ ۝ الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ﴾ (سورة قريش: 3–4). وتميز الموسوعة بين «الحاجة» الضرورية لحفظ الحياة والكرامة، وبين «الرغبة العارضة» أو «التكالب»، وتبني على ما قرّره المجلد الأول في طبيعة الإنسان المركّبة (M01.B02) دون إعادة شرحه.',
        bodyEn:
          'Human needs are core requirements sustaining physical survival, psychological stability, and moral flourishing. Surah Quraysh (106:3–4) pairs sustenance from hunger with security from fear as foundational blessings. Within Zahed’s framework, genuine needs are distinguished carefully from transient whims or compulsive excess, building on Volume I’s account of human nature (M01.B02).',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-I-001'],
      },
      {
        key: 'heritage_modern',
        headingAr: 'بين الكليات الخمس عند الشاطبي وتصنيف ماسلو للحاجات (T/P)',
        headingEn: 'Al-Shatibi’s Five Essentials & Maslow’s Hierarchy (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'رتّب الإمام الشاطبي في «الموافقات» (REF-T-009) مصالح الإنسان على ثلاث مراتب: الضروريات (حفظ الدين والنفس والعقل والنسل والمال)، والحاجيات، والتحسينيات. وفي المقابل قدّم أبراهام ماسلو في «الدافعية والشخصية» (REF-P-015) نموذجًا تدرجيًا للحاجات يبدأ بالبقاء والأمان ثم الانتماء والتقدير وتحقيق الذات. وتنبّه أدبيات مناهج البحث (REF-P-006) إلى أن هرم ماسلو إطار تفسيري مفيد لكنه ليس قانونًا حتميًا جامدًا؛ فقد يقدّم الإنسان مبدأً أو كرامةً أو رعايةً لأسرته على راحته الجسدية، كما تؤكد أبحاث التعلق (REF-E-001) أن حاجة الأمان العاطفي أساسية منذ الطفولة الأولى.',
        bodyEn:
          'Al-Shatibi organized human welfare in al-Muwafaqat (REF-T-009) into essentials (religion, life, intellect, lineage, property), complementary needs, and refinements. Abraham Maslow proposed a developmental hierarchy of needs in Motivation and Personality (REF-P-015). Modern research methodology (REF-P-006) notes that Maslow’s pyramid is a heuristic rather than a rigid law—people frequently sacrifice physical comfort for dignity, meaning, or family—while attachment theory (REF-E-001) underscores emotional security from infancy.',
        citationIds: ['REF-T-009', 'REF-P-015', 'REF-P-006', 'REF-E-001'],
      },
      {
        key: 'compass',
        headingAr: 'الحاجة والزهد التحرري والكرامة الإنسانية (I)',
        headingEn: 'Needs, Liberating Zuhd & Human Dignity (I)',
        epistemicTag: 'I',
        bodyAr:
          'لا يُطالب الزهد في رؤية موسوعة الزاهد بحرمان الإنسان من حاجاته المشروعة أو إهانة جسده؛ بل بتلبيتها باعتدال يحفظ الكرامة (DIG-01) ويحرر القلب من أن يُستعبَد لما زاد عن الحاجة (ZUH-01). كما أن سدّ حاجات الفقير والمحتاج قبل وعظه هو ميزان الرحمة العملية (CMP-01) وصورة صريحة من الفروسية الأخلاقية في المجتمع.',
        bodyEn:
          'Within Zahed’s lens, zuhd never demands starving legitimate needs; it calls for balanced fulfillment that protects dignity (DIG-01) while keeping the heart free from enslavement to excess (ZUH-01). Addressing material and safety needs before preaching expresses practical mercy (CMP-01).',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل إشباع الحاجات الجسدية والأمان يتعارض مع التدين الصحيح؟', a: 'لا؛ بل حفظ النفس والعقل والمال من مقاصد الشريعة الأساسية، والاضطراب يقع عند التطرف في الإهمال أو عند تحويل الوسيلة إلى معبود.' },
    ],
    faqsEn: [
      { q: 'Does meeting material and safety needs conflict with spirituality?', a: 'No. Preserving life, intellect, and livelihood are core legal objectives; imbalance occurs only through neglect or idolatry of excess.' },
    ],
    misconceptionsAr: [
      'اعتبار هرم ماسلو قانونًا قطعيًا يثبت أن الإنسان لا يتحلى بالقيم إلا بعد اكتمال الثروة.',
      'تسمية الزهد المشروع تقشفًا قاسيًا يهمل الغذاء أو العلاج أو السكن الآمن.',
    ],
    misconceptionsEn: [
      'Treating Maslow’s hierarchy as a rigid law denying moral agency under hardship.',
      'Equating balanced zuhd with harsh deprivation of health, nutrition, or safety.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-009', 'REF-P-015', 'REF-P-006', 'REF-E-001', 'REF-I-001'],
  },

  'M02.B02.C01.S01.A02': {
    articleId: 'M02.B02.C01.S01.A02',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-011', 'WRK-012', 'WRK-018'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B02) يضبط دلالة الشهوة لغويًا وشرعيًا ونفسيًا بعيدًا عن الرؤية العدمية للجسد.',
    editorialNoteEn: 'Phase 8 authoring defining appetites lexically, ethically, and psychologically without demonizing bodily nature.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية بشرية لمفهوم تهذيب الشهوة مقارنة بالكبت'],
    openVerificationItemsEn: ['Human Sharia review of appetite refinement vs. suppression'],
    sections: [
      {
        key: 'definition',
        headingAr: 'المعنى اللغوي والقرآني للشهوة (Q/T)',
        headingEn: 'Lexical & Quranic Meaning of Shahwa (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'الشهوة في اللغة (REF-T-010، REF-T-011) نزوع النفس إلى ما يُستلذ ويُوافق طبع البدن. وقد أورد القرآن الكريم الشهوات بوصفها زينةً فُطِرَ الإنسان على الميل إليها لا بوصفها نجاسة ذاتية: ﴿زُيِّنَ لِلنَّاسِ حُبُّ الشَّهَوَاتِ﴾ (سورة آل عمران: 14). فالشهوة طاقة حيوية لحفظ البقاء والنسل والعمارة متى وُجهت بالعدل والعفة، وتتحول إلى أزمة عندما تفلت من الضابط الشرعي والأخلاقي أو تطغى على كرامة الآخرين.',
        bodyEn:
          'Lexically (REF-T-010, REF-T-011), shahwa denotes the soul’s natural inclination toward pleasure. The Quran frames desires as adorned inclinations embedded in human nature (Surah Ali Imran, 3:14)—vital energies supporting survival and continuity when guided by justice and restraint, turning harmful only when unrestrained.',
        citationIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011'],
      },
      {
        key: 'regulation',
        headingAr: 'التهذيب والضبط لا الاستئصال والكبت (T/P)',
        headingEn: 'Refinement & Regulation Rather Than Suppression (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'نبّه الغزالي في «إحياء علوم الدين» (REF-T-005 — مع التنبيه الدائم لوجوب تخريج أي حديث فيه مستقلًا) وابن الجوزي في «ذم الهوى» (REF-T-015) إلى أن المطلوب ليس قتل الغريزة، لأنها وقود الحياة، بل رياضة النفس على الاعتدال. وتؤكد دراسات علم النفس المعرفي والتعلم الاجتماعي (REF-P-004، REF-P-017) أن الكبت القسري المصحوب بالخجل والاحتقان يزيد من الانشغال الذهني بالموضوع، بينما ينجح التنظيم الواعي للبيئة والمحفزات والعادات البديلة في خفض الاندفاع بصورة أهدأ وأدوم.',
        bodyEn:
          'Both al-Ghazali (REF-T-005, independent Hadith grading required) and Ibn al-Jawzi (REF-T-015) stress calibrating—never eradicating—instinctive drives. Cognitive and social-learning research (REF-P-004, REF-P-017) likewise distinguishes rigid shame-based suppression, which often intensifies preoccupation, from mindful stimulus management and habit substitution.',
        citationIds: ['REF-T-005', 'REF-T-015', 'REF-P-004', 'REF-P-017'],
      },
      {
        key: 'practical',
        headingAr: 'ميزان العفة والفروسية وحفظ الحدود (I)',
        headingEn: 'Chastity, Self-Mastery & Respecting Boundaries (I)',
        epistemicTag: 'I',
        bodyAr:
          'في ميزان الزاهد ترتبط العفة بالفروسية الأخلاقية (FVR-07، FVR-12): القوة الحقيقية ليست في الانقياد لكل رغبة عاجلة ولا في الاعتداء على حدود الآخرين، بل في امتلاك الإنسان زمام نفسه. كما يحذر المدخل من وصم المراهقين أو الشباب بسبب وجود الميل الفطري، بل يوجههم إلى الفهم الهادئ وبناء البيئة الآمنة وطلب الزواج أو الصبر المنظم عند التعذر.',
        bodyEn:
          'In Zahed’s ethical compass, restraint reflects chivalric self-command (FVR-07, FVR-12): true strength lies in steering desires without violating others’ dignity, avoiding shame-laden stigmatization of natural human drives.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'ما الفرق بين الشهوة الفطرية وبين الهوى المذموم؟', a: 'الشهوة ميل طبيعي محايد إذا التزم حلاله، أما الهوى المذموم فهو الانقياد للرغبة على حساب الحق والعدل وضرر النفس أو الغير.' },
    ],
    faqsEn: [
      { q: 'How does natural appetite differ from blameworthy whim (hawa)?', a: 'Appetite is a neutral biological drive; hawa arises when desire overrides truth, fairness, and respect for oneself or others.' },
    ],
    misconceptionsAr: [
      'الظن بأن التدين يتطلب احتقار الجسد أو الشعور بالذنب من مجرد وجود الميل الفطري.',
      'الاعتقاد بأن ترك الشهوات بلا أي ضابط يحقق الحرية؛ إذ كثيرًا ما ينتهي إلى الإدمان وفقدان السيطرة.',
    ],
    misconceptionsEn: [
      'Believing piety requires hating the body or feeling guilty for natural inclinations.',
      'Assuming unrestricted indulgence produces freedom rather than compulsive dependency.',
    ],
    refIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011', 'REF-T-005', 'REF-T-015', 'REF-P-004', 'REF-P-017', 'REF-I-001'],
  },

  'M02.B02.C01.S01.A03': {
    articleId: 'M02.B02.C01.S01.A03',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-030', 'WRK-035'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B02) يحلل التمييز العصبي والمعرفي بين الحاجة والرغبة المتصاعدة.',
    editorialNoteEn: 'Phase 8 authoring analyzing cognitive and neurobehavioral dynamics behind wants and cravings.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والعصبية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة علمية دقيقة لنموذج دوائر المكافأة دون تبسيط مخل'],
    openVerificationItemsEn: ['Human neuroscience review of reward-circuit descriptions'],
    sections: [
      {
        key: 'concept',
        headingAr: 'كيف تتحول الحاجة الهادئة إلى رغبة ملِحّة؟ (P/I)',
        headingEn: 'How Calm Needs Escalate Into Cravings (P/I)',
        epistemicTag: 'P',
        bodyAr:
          'تفيد أبحاث علوم الأعصاب المعرفية (REF-P-005) وعلم النفس المعرفي (REF-P-004) أن نظام المكافأة والتوقع في الدماغ ينشط بقوة أمام «المثيرات السريعة والجديدة» والمكافآت المتقطعة، مما يولّد شعورًا بالإلحاح قد يفوق كثيرًا متعة الشيء الفعلية بعد الحصول عليه. ومن هنا تنشأ فجوة التضخم المعاصر للرغبات في التسويق والمحتوى الرقمي: شراء ما لا يُحتاج أو ملاحقة التنبيهات بحثًا عن دفعة قصيرة تنتهي بالفراغ.',
        bodyEn:
          'Cognitive neuroscience (REF-P-005) and cognitive psychology (REF-P-004) show that anticipation and reward systems respond intensely to novelty, immediacy, and variable cues—often generating craving stronger than actual satisfaction. Modern attention and consumer markets deliberately amplify this gap.',
        citationIds: ['REF-P-005', 'REF-P-004'],
      },
      {
        key: 'application',
        headingAr: 'أدوات عملية لتمحيص الرغبات اليومية (I)',
        headingEn: 'Practical Discernment of Daily Wants (I)',
        epistemicTag: 'I',
        bodyAr:
          'يقترح التحرير التربوي ثلاث أسئلة قبل الاستجابة لرغبة ملحة: (1) هل هي حاجة حقيقية أم هروب من ملل أو قلق أو إجهاد؟ (2) ما ثمنها المالي والوقتي والأخلاقي على المدى المتوسط؟ (3) هل تبقى الرغبة قائمة بعد تأجيل هادئ لأربع وعشرين ساعة؟ ويلتقي هذا الإجراء بمبدأ التوقف وإعادة التقييم المعرفي (REF-P-003) وبفلسفة الزهد العملي (ZUH-02، ZUH-05).',
        bodyEn:
          'Zahed suggests three calm checks before acting on an urgent want: Is it masking stress or boredom? What is its real cost in time, money, and values? Does it still matter after a 24-hour pause? This echoes cognitive reappraisal (REF-P-003) and grounded zuhd (ZUH-02, ZUH-05).',
        citationIds: ['REF-P-003', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل كل رغبة في الترفيه أو الجمال علامة على خلل؟', a: 'لا؛ الاستمتاع المباح والمعتدل يجدد النشاط ويُبهج النفس، وإنما الإشكال في الإلحاح القهري أو التعلق الذي يفسد الأولويات.' },
    ],
    faqsEn: [
      { q: 'Is every desire for leisure or beauty unhealthy?', a: 'No. Balanced, lawful enjoyment restores energy; concern begins with compulsive urgency or misplaced priorities.' },
    ],
    misconceptionsAr: [
      'مساواة «المتعة اللحظية» بـ «الرضا الداخلي المستقر».',
      'نسب جميع الرغبات الملحّة إلى ضعف الإيمان مع تجاهل تصميم البيئات الرقمية المحفِّزة والإجهاد المزمن.',
    ],
    misconceptionsEn: [
      'Equating fleeting dopamine-driven excitement with lasting contentment.',
      'Attributing all intense cravings to spiritual weakness while ignoring engineered digital triggers and fatigue.',
    ],
    refIds: ['REF-P-005', 'REF-P-004', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B02.C01.S01.A04': {
    articleId: 'M02.B02.C01.S01.A04',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-017', 'WRK-031'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B02) يفصل الطموح العمراني النافع عن التنافس المحموم وجشع الأنا.',
    editorialNoteEn: 'Phase 8 authoring separating constructive ambition from ego-driven rivalry.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة التربوية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة تربوية واجتماعية بشرية'],
    openVerificationItemsEn: ['Human educational and social review'],
    sections: [
      {
        key: 'distinction',
        headingAr: 'الطموح علوُّ همةٍ لا عبادةٌ للمظاهر (T/I)',
        headingEn: 'Healthy Ambition as High Resolve, Not Vanity (T/I)',
        epistemicTag: 'T',
        bodyAr:
          'احتفى التراث الإسلامي بمفهوم «علوّ الهمة»؛ فقد ربط ابن مسكويه في «تهذيب الأخلاق» (REF-T-003) بين الفضيلة والسعي إلى الكمال النافع، وحلّل ابن خلدون في «المقدمة» (REF-T-014) دور الهمة الجماعية في العمران البشري. ومن ثم فإن الطموح الصحي نقيض الكسل والاتكال؛ إنه الرغبة الصادقة في الإتقان والنفع وتطوير الذات دون سحق الآخرين أو ربط الكرامة الإنسانية بلقب عابر.',
        bodyEn:
          'Classical Islamic thought celebrated uluw al-himma (high resolve). Ibn Miskawayh (REF-T-003) tied virtue to purposeful striving, and Ibn Khaldun (REF-T-014) examined collective aspiration in building civilization. Healthy ambition rejects passivity while refusing to tie human worth strictly to status or comparison.',
        citationIds: ['REF-T-003', 'REF-T-014'],
      },
      {
        key: 'self_efficacy',
        headingAr: 'الكفاءة الذاتية والنية المخلصة (P/I)',
        headingEn: 'Self-Efficacy & Sincere Direction (P/I)',
        epistemicTag: 'P',
        bodyAr:
          'تشير نظرية ألبرت باندورا المعرفية الاجتماعية (REF-P-017) إلى أن «الكفاءة الذاتية» — أي ثقة المرء الواقعية بقدرته على التعلم والإنجاز عبر الجهد — تعزز المثابرة والصحة النفسية. وتضيف رؤية الزاهد (ZUH-04، FVR-01) بُعدًا أخلاقيًا حاسمًا: يُقاس الطموح بنفعِه للناس، وبعدالته في الوسائل، وبقدرة صاحبه على قبول الفشل دون انهيار أو حسد لمن سبقه.',
        bodyEn:
          'Albert Bandura’s social-cognitive theory (REF-P-017) links realistic self-efficacy to persistence and resilience. Zahed adds an ethical compass (ZUH-04, FVR-01): sound ambition is tested by its benefit to others, fairness of means, and composure when facing setbacks.',
        citationIds: ['REF-P-017', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل يتعارض الزهد مع بناء المشاريع والنجاح المهني؟', a: 'على العكس تمامًا؛ دستور موسوعة الزاهد ينص على أن الزهد تحرير القلب من استعباد المال والمنصب مع العمل والإنتاج والإتقان.' },
    ],
    faqsEn: [
      { q: 'Does zuhd oppose building careers or ambitious projects?', a: 'Not at all. In Zahed’s charter, zuhd frees the heart from slavery to wealth and status while encouraging excellence and stewardship.' },
    ],
    misconceptionsAr: [
      'الخلط بين التواضع وبين الخمول وترك استثمار المواهب.',
      'تسمية كل تنافس شرس أو حرق للذات «طموحًا ناجحًا».',
    ],
    misconceptionsEn: [
      'Confusing humility with apathy or wasted potential.',
      'Labeling destructive burnout or ruthless rivalry as healthy ambition.',
    ],
    refIds: ['REF-T-003', 'REF-T-014', 'REF-P-017', 'REF-I-001'],
  },

  'M02.B02.C01.S01.A05': {
    articleId: 'M02.B02.C01.S01.A05',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-012', 'WRK-016', 'WRK-019'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B02) مع ربط مباشر بمدخل فلسفة الزهد في المجلد التاسع (M09.B02.C01.S01.A01).',
    editorialNoteEn: 'Phase 8 authoring linked directly to Volume IX’s philosophy of zuhd (M09.B02.C01.S01.A01).',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية واقتصادية أخلاقية بشرية'],
    openVerificationItemsEn: ['Human Sharia and ethical-economics review'],
    sections: [
      {
        key: 'quran',
        headingAr: 'المال زينة ومسؤولية لا غاية ولا معيار كرامة (Q/T)',
        headingEn: 'Wealth as Tool & Responsibility, Not Ultimate Worth (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'وصف القرآن المال بأنه «زينة الحياة الدنيا» (سورة الكهف: 46) ونبّه إلى شدة ميل الإنسان إليه: ﴿وَتُحِبُّونَ الْمَالَ حُبًّا جَمًّا﴾ (سورة الفجر: 20). كما حفظته الشريعة كأحد المقاصد الخمسة (REF-T-009)؛ فالأصل في المال أنه وسيلة لحفظ الكرامة وإعالة الأسرة وتمويل الخير، والخلل ينشأ حين ينتقل من «اليد» إلى «القلب» فيحكم علاقات الإنسان وضميره.',
        bodyEn:
          'The Quran recognizes wealth as an adornment (18:46) and notes humanity’s intense attachment to it (89:20), while Islamic legal philosophy preserves property as one of five essential objectives (REF-T-009). Wealth serves dignity and care when held in the hand, becoming corrosive only when enthroned in the heart.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-009'],
      },
      {
        key: 'zuhd_lens',
        headingAr: 'تحرير القلب من استعباد المال (I)',
        headingEn: 'Freeing the Heart From Financial Enslavement (I)',
        epistemicTag: 'I',
        bodyAr:
          'ينظر مدخل الزهد في هذه الموسوعة (انظر المجلد التاسع M09.B02.C01.S01.A01) إلى حب المال المرضي من زاويتين: الأولى فقدان الأمان الداخلي وتضخم القلق من الفقر رغم الكفاية (ZUH-01، ZUH-06)، والثانية تسويغ الغش أو البخل أو استغلال الضعيف. أما الكسب الحلال والإدارة المالية الحكيمة والإنفاق الكريم فهي من تمام الفروسية والرحمة.',
        bodyEn:
          'Connected to Volume IX (M09.B02.C01.S01.A01), Zahed critiques unhealthy attachment to wealth when it fuels chronic scarcity anxiety (ZUH-01, ZUH-06) or rationalizes exploitation. Lawful earning, prudent stewardship, and generous giving fulfill both chivalry and mercy.',
        citationIds: ['REF-T-005', 'REF-T-016', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل الغنى المادي مذموم شرعًا؟', a: 'لا؛ ذمُّ النصوص موجَّه إلى الكسب الحرام، أو الكِبر بالمال، أو منع الحقوق الواجبة، أو طغيان التعلق القلبي على القيم.' },
    ],
    faqsEn: [
      { q: 'Is possessing wealth blameworthy in Islam?', a: 'No. Ethical warnings target unlawful gain, arrogance, withholding obligations, or allowing wealth to rule conscience.' },
    ],
    misconceptionsAr: [
      'الربط التلقائي بين الفقر والتقوى أو بين الغنى والفساد.',
      'تبرير إهمال التخطيط المالي وحقوق الأسرة باسم الزهد.',
    ],
    misconceptionsEn: [
      'Automatically equating poverty with piety or wealth with corruption.',
      'Using zuhd as an excuse for neglecting sound financial responsibility.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-009', 'REF-T-005', 'REF-T-016', 'REF-I-001'],
  },

  'M02.B02.C01.S01.A06': {
    articleId: 'M02.B02.C01.S01.A06',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-012', 'WRK-029'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B02) يفصل بين التقدير الإنساني المشروع وهوس المكانة.',
    editorialNoteEn: 'Phase 8 authoring differentiating healthy respect from status obsession.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة التربوية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية'],
    openVerificationItemsEn: ['Human Sharia and psychology review'],
    sections: [
      {
        key: 'analysis',
        headingAr: 'الحاجة إلى التقدير في مقابل أسرِ الصورة والجاه (T/P)',
        headingEn: 'Need for Respect vs. Captivity to Status (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'فرّق الحارث المحاسبي في «الرعاية لحقوق الله» (REF-T-001) والغزالي في «الإحياء» (REF-T-005 — مع لزوم تخريج الأحاديث مستقلًا) بين قبول الإنسان الطبيعي لكلمة طيبة أو حسن سمعة، وبين «حب الجاه» الذي يجعل صاحبه يتملّق الناس أو يكذب أو يظلم ليحفظ موقعه. وتقرّ أبحاث علم النفس (REF-P-015، REF-P-017) أن التقدير الاجتماعي حاجة إنسانية طبيعية، غير أن الاعتماد المفرط على آراء الآخرين لتحديد القيمة الذاتية يرفع الهشاشة والقلق والغيرة.',
        bodyEn:
          'Al-Muhasibi (REF-T-001) and al-Ghazali (REF-T-005, independent Hadith grading required) separate naturally appreciating a good reputation from status-seeking that bends truth to flatter others. Modern psychology (REF-P-015, REF-P-017) acknowledges social esteem as a normal need while noting that fragile self-worth tied strictly to approval heightens anxiety and envy.',
        citationIds: ['REF-T-001', 'REF-T-005', 'REF-P-015', 'REF-P-017'],
      },
      {
        key: 'editorial',
        headingAr: 'حفظ الهيبة بالصدق والتواضع لا بالتصنّع (I)',
        headingEn: 'Dignity Through Integrity Rather Than Performance (I)',
        epistemicTag: 'I',
        bodyAr:
          'تلتقي الفروسية (FVR-02، FVR-11) مع الزهد (ZUH-03) في جعل الميزان هو الصدق الداخلي: أن يعمل المرء ما ينفع ولو لم يُصَفَّق له، وأن يقبل النقد الصادق دون أن يشعر بأن مكانته تهدّدت، وأن يصون كرامة من دونه في السلم الاجتماعي كصيانته لكرامة من فوقه.',
        bodyEn:
          'Chivalry (FVR-02, FVR-11) and zuhd (ZUH-03) converge on quiet integrity: doing beneficial work even unseen, welcoming fair critique without defensiveness, and honoring those below oneself in social rank equally.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل السعي إلى منصب قيادي أو شهرة علمية خطأ في ذاته؟', a: 'المعيار هو النية والأهلية والعدل؛ إن كان للمصلحة العامة دون تزوير أو استعلاء، فهو تكليف يُعان صاحبه عليه.' },
    ],
    faqsEn: [
      { q: 'Is seeking leadership or academic recognition inherently wrong?', a: 'The test is intention, competence, and fairness—serving public benefit rather than inflating ego.' },
    ],
    misconceptionsAr: [
      'الخلط بين «الاحترام المتبادل» وبين «السعي للتفوق الظاهري على الجميع».',
      'اعتبار الظهور الرقمي الواسع دليلًا تلقائيًا على القيمة العلمية أو الأخلاقية.',
    ],
    misconceptionsEn: [
      'Confusing mutual respect with superiority over others.',
      'Equating digital visibility with scholarly or moral substance.',
    ],
    refIds: ['REF-T-001', 'REF-T-005', 'REF-P-015', 'REF-P-017', 'REF-I-001'],
  },

  'M02.B02.C01.S01.A07': {
    articleId: 'M02.B02.C01.S01.A07',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-007', 'WRK-030'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B02) مع تمييز الغضب كطاقة دفاعية عن العدوان وإساءة المعاملة.',
    editorialNoteEn: 'Phase 8 authoring separating protective anger from aggression and abuse.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وسريرية لإدارة الغضب المزمن وضوابط عدم تبرير العنف'],
    openVerificationItemsEn: ['Human Sharia and clinical review of anger regulation & anti-abuse guardrails'],
    sections: [
      {
        key: 'sunnah',
        headingAr: 'التوجيه النبوي الصحيح في ضبط الغضب (S)',
        headingEn: 'Prophetic Guidance on Mastering Anger (S)',
        epistemicTag: 'S',
        bodyAr:
          'وضع الحديث النبوي الصحيح قاعدة واضحة لمعنى القوة النفسية: «لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ» (صحيح البخاري، كتاب الأدب، رقم 6114؛ وصحيح مسلم، رقم 2609 — مع مراعاة فروق الترقيم بين الطبعات)، والوصية الجامعة: «لَا تَغْضَبْ» (صحيح البخاري، رقم 6116). والمقصود ليس تعطيل الإحساس بالظلم، بل امتلاك لحظة التوقف لمنع اللسان واليد من الأذى والظلم.',
        bodyEn:
          'Authentic Hadith reframes strength as emotional restraint: "The strong person is not the one who throws others down, but the one who controls himself in anger" (Sahih al-Bukhari #6114; Sahih Muslim #2609), along with the repeated counsel "Do not become angry" (al-Bukhari #6116). This trains a pause between feeling and harm rather than erasing moral sensitivity to injustice.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-003'],
      },
      {
        key: 'heritage_psychology',
        headingAr: 'الغضب كاستجابة فسيولوجية ومعرفية (T/P)',
        headingEn: 'Anger as Physiological & Cognitive Response (T/P)',
        epistemicTag: 'P',
        bodyAr:
          'خصّص أبو زيد البلخي في «مصالح الأبدان والأنفس» (REF-T-002) فصلًا مبكرًا لمعالجة الغضب بالوقاية والتبريد وتصحيح الفكر قبل اشتعال السلوك. ويتقاطع ذلك مع نماذج العلاج المعرفي لآرون بيك (REF-P-003) وأبحاث علوم الأعصاب المعرفية (REF-P-005): فالغضب يرتفع حين تُفسَّر المواقف باعتبارها «إهانة متعمدة أو تهديدًا»، ويخفّ حدّته حين يستعيد الفرد التروي التنفسي ويعيد فحص الافتراضات. تنبيه سلامة: لا يبرّر الغضب أبدًا العنف الأسري أو الاعتداء الجسدي أو اللفظي؛ وإذا تكررت النوبات الخارجة عن السيطرة يُنصح بالتقييم المتخصص.',
        bodyEn:
          'Al-Balkhi (REF-T-002) devoted an early clinical-style chapter to cooling anger before action. This resonates with Aaron Beck’s cognitive model (REF-P-003) and cognitive neuroscience (REF-P-005), showing how perceived threat or insult escalates arousal. Safety note: anger never excuses domestic violence or abuse; persistent loss of control warrants professional care.',
        citationIds: ['REF-T-002', 'REF-P-003', 'REF-P-005', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل كل غضب حرام أو سيء؟', a: 'لا؛ الغضب الهادئ المنضبط تجاه الظلم والأذى يحمي الحقوق، أما الغضب المتهور الذي يظلم الآخرين أو يحطم العلاقات فهو المذموم.' },
    ],
    faqsEn: [
      { q: 'Is all anger forbidden?', a: 'No. Measured moral indignation against injustice motivates protection of rights, whereas reckless rage causes harm.' },
    ],
    misconceptionsAr: [
      'اعتبار الصراخ والعنف دليلًا على الهيبة أو الرجولة أو القوة.',
      'تبرير الاعتداء الأسري بعبارة «خرجتُ عن طوري بسبب الغضب».',
    ],
    misconceptionsEn: [
      'Equating yelling or intimidation with strength or leadership.',
      'Excusing abuse as an uncontrollable outburst of anger.',
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-002', 'REF-P-003', 'REF-P-005', 'REF-I-001'],
  },

  'M02.B02.C01.S01.A08': {
    articleId: 'M02.B02.C01.S01.A08',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-010', 'WRK-030', 'WRK-031'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B02) يناقش وهم السيطرة الكاملة والتوازن بين الأخذ بالأسباب والتوكل.',
    editorialNoteEn: 'Phase 8 authoring exploring the illusion of total control vs. balanced agency.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية بشرية للتمييز بين التنظيم الصحي والوسواس التحكمي'],
    openVerificationItemsEn: ['Human psychology review of healthy organization vs. compulsive control'],
    sections: [
      {
        key: 'analysis',
        headingAr: 'بين المسؤولية الصحية ووهم التحكم المطلق (P/T)',
        headingEn: 'Healthy Agency vs. Illusion of Total Control (P/T)',
        epistemicTag: 'P',
        bodyAr:
          'تمثل الرغبة في التنظيم والقدرة على التنبؤ دافعًا إنسانيًا يعين على العمل وحماية الأسرة، غير أنها قد تتحول تحت وطأة القلق إلى «حاجة قهرية للسيطرة» على نتائج لا يملكها الإنسان أو على اختيارات الآخرين (REF-P-003، REF-P-001). وقد لاحظ ابن حزم في «الأخلاق والسير» (REF-T-004) أن من أعظم أسباب الشقاء مطالبة الدنيا والناس أن يجروا على وفق ما نهوى تمامًا.',
        bodyEn:
          'Desiring order and predictability supports planning and care, yet under heightened anxiety it can harden into rigid control over uncontrollable outcomes or other people’s choices (REF-P-003, REF-P-001). Ibn Hazm (REF-T-004) likewise warned that demanding life conform strictly to one’s preferences multiplies distress.',
        citationIds: ['REF-P-003', 'REF-P-001', 'REF-T-004'],
      },
      {
        key: 'compass',
        headingAr: 'دائرة السعي ودائرة التسليم والكرامة (I)',
        headingEn: 'Circle of Effort, Letting Go & Dignity (I)',
        epistemicTag: 'I',
        bodyAr:
          'تعتمد رؤية الزاهد قاعدة واضحة: «أحسن ما في وسعك بصدق، ثم اترك ما خرج عن وسعك بسلام». ففي العلاقات الأسرية والإدارية تحفظ الفروسية والرحمة (FVR-08، DIG-01) حق الآخرين في الإرادة والنمو دون تسلّط أو مراقبة خانقة، ويمهّد هذا الإدراك للحديث عن التوكل والرضا في الكتاب الرابع (`M02.B04`).',
        bodyEn:
          'Zahed frames balanced agency cleanly: fulfill what lies within your honest effort, and release what lies beyond it with composure. In families and teams, chivalry and dignity (FVR-08, DIG-01) protect others’ agency instead of suffocating them with control.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'كيف أميز بين التخطيط الجيد والسيطرة المقلقة؟', a: 'التخطيط الجيد يقبل المرونة ووجود بدائل عند تعثر السبب، بينما السيطرة المقلقة تصيب صاحبها بالذعر أو الغضب عند أبسط خروج عن السيناريو المرسوم.' },
    ],
    faqsEn: [
      { q: 'How do I tell healthy planning from anxious control?', a: 'Healthy planning adapts calmly to unexpected turns; anxious control triggers panic or hostility whenever reality diverges from the script.' },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن فرض الرأي على الأبناء أو الشريك هو السبيل الوحيد لحمايتهم.',
      'الظن بأن قبول عدم اليقين يعني اللامبالاة أو ترك الأخذ بالأسباب.',
    ],
    misconceptionsEn: [
      'Assuming micromanaging family members guarantees their safety.',
      'Confusing acceptance of uncertainty with passivity.',
    ],
    refIds: ['REF-P-003', 'REF-P-001', 'REF-T-004', 'REF-I-001'],
  },

  'M02.B02.C01.S01.A09': {
    articleId: 'M02.B02.C01.S01.A09',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-030', 'WRK-039'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B02) يفصل الخوف الوقائي الطبيعي عن اضطرابات القلق والهلع السريرية.',
    editorialNoteEn: 'Phase 8 authoring separating protective fear from clinical anxiety disorders.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة طبية نفسية لضبط لغة الإحالة للعلاج عند اضطرابات القلق'],
    openVerificationItemsEn: ['Human clinical review of anxiety-referral guidance'],
    sections: [
      {
        key: 'protective',
        headingAr: 'الخوف الفطري بوصفه جهاز إنذار لا تهمةً في الإيمان (Q/P)',
        headingEn: 'Protective Fear as an Alarm System, Not Weak Faith (Q/P)',
        epistemicTag: 'Q',
        bodyAr:
          'وثّق القرآن الكريم الخوف الطبيعي في قلوب أعظم البشر مقامًا كسيدنا موسى عليه السلام: ﴿فَأَوْجَسَ فِي نَفْسِهِ خِيفَةً مُّوسَىٰ﴾ (سورة طه: 67). وهو برهان قاطع على أن الشعور بالخوف أمام الخطر لا يتنافى مع الإيمان ولا مع الشجاعة. وفي علم الأعصاب وعلم النفس الحديث (REF-P-005، REF-P-001) يؤدي الخوف وظيفة وقائية سريعة لتجنب الأذى؛ غير أن استثارته المتكررة دون خطر فعلي قد تتطور إلى اضطرابات قلق أو هلع تحتاج تشخيصًا ورعاية متخصصة.',
        bodyEn:
          'The Quran candidly records natural fear in Prophet Moses himself (Surah Ta-Ha, 20:67)—decisively showing that feeling fear before threat never negates faith or courage. Neuroscience and clinical taxonomy (REF-P-005, REF-P-001) confirm fear’s protective design while recognizing that chronic false alarms can become anxiety disorders deserving professional care.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-P-005', 'REF-P-001'],
      },
      {
        key: 'handling',
        headingAr: 'التعامل التربوي والسريري المتزن مع الخوف (T/P/I)',
        headingEn: 'Balanced Educational & Clinical Care for Fear (T/P/I)',
        epistemicTag: 'P',
        bodyAr:
          'صنّف البلخي في «مصالح الأبدان والأنفس» (REF-T-002) الفزع والهلع ضمن الأعراض التي تُعالج بالتدرج وتبديد الأوهام ومؤازرة العقل. وتؤكد الأدلة المعرفية (REF-P-003) أهمية التمييز بين «الخوف الواقعي» الذي يدفع للوقاية، وبين «التهويل الذهني» الذي يتوسع بالتجنب الدائم. وتلتزم موسوعة الزاهد هنا بالقاعدة الصحية الصريحة: إذا أعاق القلق النوم أو العمل أو العلاقات، فمراجعة الطبيب أو المعالج النفسي المرخص خطوة رحيمة ومسؤولة لا ضعف إيمان (CMP-03، DIG-01).',
        bodyEn:
          'Al-Balkhi (REF-T-002) addressed panic and excessive dread through graded reassurance and clear thinking. Cognitive therapy (REF-P-003) distinguishes realistic caution from catastrophizing maintained by avoidance. Zahed emphasizes clearly: when fear impairs daily life, consulting a licensed clinician is a compassionate, responsible step—never a failure of faith (CMP-03, DIG-01).',
        citationIds: ['REF-T-002', 'REF-P-003', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل الشجاع هو من لا يشعر بالخوف أبدًا؟', a: 'لا؛ الشجاع يشعر بالخوف كبقية البشر، لكنه يتصرف بحكمة وعدل رغم شعوره به دون تهور أو هروب مخزٍ.' },
    ],
    faqsEn: [
      { q: 'Does courage mean never feeling fear?', a: 'No. Courage means acting with wisdom and integrity even while experiencing fear.' },
    ],
    misconceptionsAr: [
      'اعتبار نوبات الهلع أو اضطراب القلق العام علامة على ضعف التوكل أو العقيدة.',
      'الظن بأن القسوة على الطفل الخائف تصنع منه شجاعًا.',
    ],
    misconceptionsEn: [
      'Stigmatizing panic attacks or clinical anxiety as insufficient trust in God.',
      'Believing shaming a frightened child builds bravery.',
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-P-005', 'REF-P-001', 'REF-T-002', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B02.C01.S01.A10': {
    articleId: 'M02.B02.C01.S01.A10',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-026', 'WRK-032'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B02) يناقش آثار الحرمان المزمن والإشباع المفرط على النضج النفسي.',
    editorialNoteEn: 'Phase 8 authoring analyzing effects of chronic deprivation vs. unchecked excess on psychological maturity.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة التربوية والاجتماعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة تربوية ونمائية بشرية لأثر البيئات الأسرية'],
    openVerificationItemsEn: ['Human developmental and educational review'],
    sections: [
      {
        key: 'balance',
        headingAr: 'ثنائية الحرمان المدمّر والوفرة المفسدة (P/E/T)',
        headingEn: 'Deprivation & Unbounded Excess (P/E/T)',
        epistemicTag: 'E',
        bodyAr:
          'تكشف دراسات التعلق والنمو (REF-E-001، REF-P-013) أن الحرمان العاطفي أو المادي الشديد في مراحل النشأة يترك آثارًا عميقة في الإحساس بالأمان والثقة وتنظيم الانفعال. وفي المقابل رصد ابن خلدون في «المقدمة» (REF-T-014) أثر الترف المفرط والإشباع الفوري بلا جهد في إضعاف الصلابة والهمة والاعتماد على النفس. وبالتالي فإن كلا الطرفين — القسوة الماحقة والدلال بلا حدود — يضعف مرونة الإنسان وقدرته على التحمل والعطاء.',
        bodyEn:
          'Attachment and developmental studies (REF-E-001, REF-P-013) reveal how severe emotional or material deprivation compromises safety and emotional regulation. Conversely, Ibn Khaldun (REF-T-014) observed how unrestrained luxury without effort erodes resilience and self-reliance. Both extremes weaken adaptive maturity.',
        citationIds: ['REF-E-001', 'REF-P-013', 'REF-T-014'],
      },
      {
        key: 'guidance',
        headingAr: 'قاعدة الوسطية والرحمة في التربية والحياة (I)',
        headingEn: 'Balanced Stewardship & Mercy in Upbringing (I)',
        epistemicTag: 'I',
        bodyAr:
          'تعتمد موسوعة الزاهد معادلة «الدفء العاطفي مع الحدود الواضحة»: إشباع الحاجات الأساسية للطفل من حب وأمان وكرامة (DIG-01، CMP-01) دون استبدال ذلك بالهدايا المفرطة أو التلويح بالحرمان كعقاب قاسٍ. وتذكّر أن أثر الحرمان الماضي ليس قدرًا لا يُغيّر؛ فالدعم الإنساني والعلاج والبيئة الرشيدة تتيح استعادة الاتزان ونضج العادات (ZUH-02).',
        bodyEn:
          'Zahed endorses warmth paired with clear boundaries: secure attachment and dignity (DIG-01, CMP-01) without spoiling or punitive deprivation. Crucially, past deprivation is not a permanent sentence—supportive relationships, wise habits, and therapy foster real recovery.',
        citationIds: ['REF-P-006', 'REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل كل إنسان نشأ في حرمان سيعاني حتمًا في كبره؟', a: 'لا؛ فبينما يرفع الحرمان عوامل الخطر، فإن المرونة النفسية والدعم الاجتماعي والوعي الذاتي تغيّر المسار بصورة كبيرة.' },
    ],
    faqsEn: [
      { q: 'Does early deprivation permanently determine adulthood?', a: 'No. Early hardship raises risk factors, yet protective relationships, therapy, and intentional growth build resilience.' },
    ],
    misconceptionsAr: [
      'الظن بأن تلبية كل طلب للطفل فورًا هي أرقى صور المحبة.',
      'تبرير القسوة في التربية بأنها «تصنع رجالًا أقوياء» رغم أضرارها النفسية الموثقة.',
    ],
    misconceptionsEn: [
      'Assuming instant gratification of every wish equals deep love.',
      'Justifying harshness as character-building despite documented developmental harm.',
    ],
    refIds: ['REF-E-001', 'REF-P-013', 'REF-T-014', 'REF-P-006', 'REF-I-001'],
  },
};
