import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 5 Real Encyclopedic Authorship — Book M01.B01 (`source_ready` entries)
 * Entries:
 * - M01.B01.C01.S01.A03 (مصادر المعرفة النفسية)
 * - M01.B01.C01.S01.A04 (العلاقة بين الوحي والعقل والتجربة)
 * - M01.B01.C01.S01.A05 (المناهج النفسية المعاصرة)
 * - M01.B01.C01.S01.A06 (أوجه الاتفاق والاختلاف بين التصورات الإسلامية والحديثة)
 * - M01.B01.C01.S01.A07 (حدود المعرفة البشرية في دراسة النفس)
 *
 * Strict Governance:
 * - Status: Initial Draft (`draft`) — NOT approved and NOT published.
 * - Zero human Sharia/clinical/linguistic/documentation reviews claimed yet.
 * - Every `citationId` is synced strictly inside top-level `refIds` and verified against `REFERENCES_DB`.
 * - No fabricated quotes, Hadiths, statistics, studies, page numbers, or URLs.
 */

export const AUTHORED_M01_B01: Record<string, FullArticleContent> = {
  'M01.B01.C01.S01.A03': {
    articleId: 'M01.B01.C01.S01.A03',
    lastRevisedAt: '2026-12-23',
    editorialNoteAr:
      'مسودة تأسيسية أولية أُعدّت ضمن المرحلة الخامسة. جُمعت نصوص القرآن والأحاديث المتفق عليها بالكتاب والرقم العام، وتبقى أرقام الصفحات في النسخة الورقية للموافقات ومراجع البحث قيد المطابقة البشرية.',
    editorialNoteEn:
      'Initial Phase 5 foundational draft. Canonical Quran and Hadith citations verified by Surah/Ayah and standard numbering; exact print pagination for classical and academic textbooks remains pending copy verification.',
    reviewNoteAr: 'لم تبدأ المراجعة الشرعية الأصولية أو المنهجية العلمية أو اللغوية أو التوثيقية البشرية بعد.',
    reviewNoteEn: 'Human Sharia, scientific methodology, linguistic, and documentation reviews have not started yet.',
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: لماذا يفسد البحث حين تضيع مراتب المصادر؟',
        headingEn: 'Introduction: Why Inquiry Fails Without Source Hierarchy',
        epistemicTag: 'I',
        bodyAr:
          'أكثر الأخطاء شيوعًا في الخطاب النفسي والتربوي المعاصر لا تنبع من نقص المعلومات، بل من الخلط بين مراتبها. فحين يُقدَّم اجتهاد عالم أو تجربة فردية على أنه حكم شرعي قطعي، أو تُرفع دراسة استطلاعية محدودة إلى مرتبة القانون الكوني الثابت، أو يُعرض رأي المحرر الشخصي بوصفه إجماعًا علميًا، يفقد القارئ ميزان التثبت. لذلك يبني هذا المدخل خريطة واضحة لست طبقات معرفية متمايزة تعتمدها موسوعة الزاهد في جميع مجلداتها.',
        bodyEn:
          'The most persistent errors in contemporary discussions of psychology and faith stem not from a lack of information, but from collapsing distinct epistemic levels. When a scholar’s interpretation is treated as immutable scripture, a small survey as a universal law, or an editor’s preference as consensus, clarity disappears. This entry establishes the six-tier source hierarchy governing the entire Zahed encyclopedia.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'definition',
        headingAr: 'تعريف المصدر ونطاقه في دراسة الإنسان',
        headingEn: 'Defining a Source & Its Scope in Studying the Human Person',
        epistemicTag: 'I',
        bodyAr:
          'يُقصد بـ«مصدر المعرفة النفسية» كل طريق مشروع ومحدَّد الحدود يستمد منه الباحث حكمًا عن الإنسان: غايته وقيمه، أو بنيته الداخلية، أو آليات سلوكه وانفعاله، أو سبل علاجه وتربيته. وتتفاوت هذه المصادر في طبيعتها وحجيتها؛ فما يصلح لإثبات الغاية الأخلاقية والغيبية ليس بالضرورة أداة لقياس شدة الاكتئاب أو فعالية دواء، وما يصلح لقياس الارتباط الإحصائي لا يملك وحده تحديد معنى الكرامة الإنسانية أو المسؤولية أمام الله.',
        bodyEn:
          'A source of psychological knowledge is any legitimate, bounded channel through which claims about human nature, purpose, emotion, cognition, behavior, or care are derived. Sources differ in both authority and domain: what establishes moral purpose and metaphysical reality differs from what measures clinical symptom severity or medication efficacy, and statistical correlation alone cannot define human dignity or moral accountability.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'الوحي القرآني (Q): مرجعية الغاية والتثبت',
        headingEn: 'Quranic Revelation (Q): Anchor of Purpose & Verification',
        epistemicTag: 'Q',
        bodyAr:
          'يمثّل القرآن الكريم أعلى مراتب المعرفة والمرجعية العليا في بيان أصل الإنسان وتكريمه ومسؤوليته ووسائل إدراكه. ويلفت النص القرآني النظر إلى أدوات المعرفة التي زوّد الله بها البشر منذ الولادة: ﴿وَاللَّهُ أَخْرَجَكُم مِّن بُطُونِ أُمَّهَاتِكُمْ لَا تَعْلَمُونَ شَيْئًا وَجَعَلَ لَكُمُ السَّمْعَ وَالْأَبْصَارَ وَالْأَفْئِدَةَ ۙ لَعَلَّكُمْ تَشْكُرُونَ﴾ (سورة النحل: 78). كما يرسخ مبدأ التثبت وعدم التسرع في قبول الأخبار: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ فَتُصْبِحُوا عَلَىٰ مَا فَعَلْتُمْ نَادِمِينَ﴾ (سورة الحجرات: 6).',
        bodyEn:
          'The Quran holds supreme authority regarding human origin, dignity, accountability, and ultimate purpose. It explicitly highlights the God-given instruments of human learning—hearing, sight, and perceiving hearts (Surah al-Nahl, 16:78)—and commands rigorous verification before acting upon reports lest ignorance produce harm and regret (Surah al-Hujurat, 49:6).',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'sunnah',
        headingAr: 'السنة النبوية الصحيحة (S): التوجيه التطبيقي والتوثيق',
        headingEn: 'Authentic Prophetic Sunnah (S): Applied Guidance & Verification',
        epistemicTag: 'S',
        bodyAr:
          'تأتي السنة النبوية الثابتة مبيّنة ومطبّقة لهداية القرآن في حياة الإنسان اليومية، ولا يُحتجّ بها في الموسوعة إلا بعد التثبت من درجتها وعزوها للكتاب والباب والرقم المعتمد. ومن أصولها المنهجية الحاسمة في باب النية والتماس العلم والتداوي: حديث عمر بن الخطاب رضي الله عنه: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى» (صحيح البخاري، كتاب بدء الوحي، رقم 1؛ وصحيح مسلم، كتاب الإمارة، رقم 1907)، وحديث أبي هريرة رضي الله عنه: «مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً» (صحيح البخاري، كتاب الطب، رقم 5678)، وحديث: «مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ» (صحيح مسلم، رقم 2699). وتُميّز الموسوعة عند الرجوع لشروح الحديث مثل «فتح الباري» بين متن الحديث النبوي وبين فهم الشارح واجتهاده.',
        bodyEn:
          'Authenticated Prophetic tradition clarifies and embodies Quranic guidance. Entries cite Hadith strictly with book, chapter, and standard numbering—such as intention governing action (Sahih al-Bukhari #1; Sahih Muslim #1907), seeking remedy for ailments (Sahih al-Bukhari #5678), and honoring the pursuit of beneficial knowledge (Sahih Muslim #2699). Commentaries such as Fath al-Bari are explicitly separated from the Prophetic text itself.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-003'],
      },
      {
        key: 'usul_heritage',
        headingAr: 'أصول الفقه ومراتب الأدلة والتراث العلمي (T)',
        headingEn: 'Legal Epistemology, Tafsir & Classical Heritage (T)',
        epistemicTag: 'T',
        bodyAr:
          'أرسى علماء أصول الفقه — وفي مقدمتهم الإمام أبو إسحاق الشاطبي في «الموافقات» — قواعد صارمة لضبط الاستدلال: التمييز بين الأدلة القطعية والظنية، ومراعاة الاستقراء الكلي ومقاصد الشريعة (حفظ الدين والنفس والعقل والنسل والمال)، وعدم تحميل النص الجزئي ما لا يحتمله عند تعارضه الظاهري مع أصل كلي. وفي الطبقة نفسها (T) تندرج كتب التفسير التراثي ورسائل دراسة النفس عند العلماء المسلمين: فهي ثروة علمية وتأملية عظيمة تُقرأ بنقد وتحقيق لا باعتبارها نصوصًا معصومة. (أرقام المجلدات والصفحات الدقيقة لطبعة دار ابن عفان من الموافقات قيد المطابقة عند التحرير النهائي).',
        bodyEn:
          'Classical legal theorists—prominently al-Shatibi in al-Muwafaqat—established rigorous rules for evaluating evidence: distinguishing definitive from probabilistic indications, honoring inductive coherence across higher objectives (maqasid: preserving faith, life, intellect, lineage, and property), and avoiding isolated proof-texting. Classical exegesis and moral-psychological treatises belong to this heritage layer (T): deeply valuable yet human and open to critical evaluation.',
        citationIds: ['REF-T-009'],
      },
      {
        key: 'scientific_empirical',
        headingAr: 'الملاحظة والتجربة المحكمة وهرم الأدلة (P / E)',
        headingEn: 'Empirical Observation & the Hierarchy of Scientific Evidence (P / E)',
        epistemicTag: 'P',
        bodyAr:
          'في دراسة الآليات النفسية والتربوية والسلوكية، تُقدّم مناهج البحث المعاصرة أدوات منظمة لضبط الانحياز البشري: كالتصميم التجريبي، والمجموعات الضابطة، والصدق والثبات في القياس، والتمييز الحاسم بين الارتباط الإحصائي والعلاقة السببية، ومراجعة الأقران. كما تبيّن فلسفة العلم أن النظريات التجريبية نماذج تفسيرية قابلة للتنقيح والاختبار وليست عقائد نهائية؛ فلا يُختزل العلم كله في دراسة واحدة، ولا يُردّ دليل متكرر محكم لمجرد كونه صادرًا من بيئة ثقافية مغايرة.',
        bodyEn:
          'For cognitive, developmental, behavioral, and clinical mechanisms, contemporary research methods offer disciplined safeguards against bias: controlled design, psychometrics (validity and reliability), distinguishing correlation from causation, and peer review. Philosophy of science simultaneously reminds us that empirical theories remain revisable models rather than infallible dogma—neither dismissing replicated evidence nor treating a single exploratory study as settled truth.',
        citationIds: ['REF-P-006', 'REF-P-009'],
      },
      {
        key: 'editorial_layer',
        headingAr: 'الرؤية التحريرية لموسوعة الزاهد (I): شفافية لا تُعد مرجعًا خارجيًا',
        headingEn: 'Zahed Editorial Synthesis (I): Transparent & Never Counted as External',
        epistemicTag: 'I',
        bodyAr:
          'تمثل الطبقة السادسة (I) ما تقدّمه هيئة التحرير من ربط منهجي، أو صياغة تعليمية، أو تطبيق قيمي مستند إلى الركائز الثلاث للمشروع (الزهد التحرري، وأخلاق الفارس، والرحمة والكرامة الإنسانية). والتزامًا بالأمانة العلمية تُوسم هذه الطبقة بوضوح ولا تُحتسب أبدًا ضمن عدد المراجع العلمية أو الشرعية الخارجية، حتى يظل القارئ قادرًا على التمييز الفوري بين ما هو وحي، وما هو تراث، وما هو علم تجريبي، وما هو تركيب تحريري.',
        bodyEn:
          'Layer I represents Zahed’s editorial synthesis—connecting evidence across disciplines and articulating applied ethical reflections rooted in liberation from worldly enslavement (zuhd), moral chivalry, and mercy. For strict honesty, internal documents such as REF-I-001 are visibly labeled and excluded from external scholarly reference counts.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'comparison',
        headingAr: 'مقارنة تطبيقية: ما الذي يُحسم بأي مصدر؟',
        headingEn: 'Comparative Matrix: Which Question Belongs to Which Source?',
        epistemicTag: 'I',
        bodyAr: 'تظهر فائدة الفصل بين المصادر عند توزيع الأسئلة وفق نطاق كل حقل:',
        bodyEn: 'Separating sources clarifies which tool answers which kind of question:',
        bulletsAr: [
          'أسئلة الغاية الوجودية والمعنى والقيمة الأخلاقية العليا: مرجعها الأساس الوحي (Q/S) مع الفهم الأصولي المنضبط (T).',
          'أسئلة التشخيص الطبي، وتفاعلات الأدوية، وفعالية التدخلات العلاجية: مرجعها العلم السريري والتجريبي المحكم (P/E).',
          'أسئلة التاريخ الفكري وتحولات المفاهيم والألفاظ العربية: مرجعها النقد التاريخي والمعجمي والتراثي (T).',
          'أسئلة الربط اليومي بين هذه المجالات في حياة القارئ: تقدمها الصياغة التحريرية بشفافية (I) دون تجاوز حدودها.',
        ],
        bulletsEn: [
          'Questions of ultimate meaning, moral accountability, and sacred value: Revelation (Q/S) interpreted through sound Usul (T).',
          'Questions of clinical diagnosis, pharmacology, and intervention efficacy: Peer-reviewed empirical and clinical science (P/E).',
          'Questions of historical psychology and Arabic semantic shifts: Historical-critical heritage and lexicon research (T).',
          'Questions of everyday synthesis for the reader: Transparently labeled editorial framing (I).',
        ],
        citationIds: ['REF-T-009', 'REF-P-006', 'REF-I-001'],
      },
      {
        key: 'disagreements',
        headingAr: 'مواطن الخلاف العلمي والمنهجي',
        headingEn: 'Methodological Debates & Divergent Views',
        epistemicTag: 'P',
        bodyAr:
          'يتنازع في الساحة الفكرية تياران متطرفان: تيار يرفض اعتبار المعرفة التجريبية مصدرًا مستقلًا في نطاقها بدعوى الاكتفاء بالنصوص، وتيار مادي يحصر المعرفة المعتبرة فيما يُقاس مخبريًا وحده ويلغي أي دور للوحي أو الأخلاق المتعالية. كما يختلف الباحثون داخل حقل «علم النفس الإسلامي» نفسه حول درجة توظيف الفلسفة التراثية مقارنة بالمناهج الإمبريقية الحديثة. وتعتمد الموسوعة موقفًا نقديًا هادئًا يعرض الخلاف بإنصاف دون إقصاء.',
        bodyEn:
          'Two opposing extremes distort the field: one dismisses empirical inquiry as unnecessary in the presence of revelation, while strict scientism recognizes only laboratory measurement and excludes revealed meaning or transcendent ethics. Even within Islamic psychology, scholars debate how heavily to draw on classical philosophy versus modern empirical methods. Zahed documents these disagreements transparently rather than hiding them.',
        citationIds: ['REF-P-009', 'REF-I-001'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيقات العملية وحضور البوصلة الأخلاقية',
        headingEn: 'Practical Applications & Ethical Grounding',
        epistemicTag: 'I',
        bodyAr:
          'يحوّل الوعي بمراتب المصادر القارئ من مستهلك سلبي إلى إنسان متثبت يتحلى بأمانة الفارس وتواضع الزاهد ورحمة المربي:',
        bodyEn:
          'Source literacy turns a passive reader into a discerning learner practicing intellectual honesty, humility, and mercy:',
        bulletsAr: [
          'قبل مشاركة منشور نفسي أو ديني: اسأل ما نوع الدليل؟ هل هو آية أم حديث مخرَّج أم رأي عالم أم دراسة محكمة أم انطباع شخصي؟',
          'في أزمات الأسرة والتربية: لا تستعمل نصًا عامًا لقمع سؤال علمي، ولا تستخدم تسمية طبية لإهانة إنسان أو إسقاط كرامته.',
          'الزهد المعرفي: امتلاك الجرأة الأخلاقية لقول «لا أعلم» أو «يحتاج إلى تحقق» حين يغيب الدليل المعتبر.',
        ],
        bulletsEn: [
          'Before sharing psychological or religious content: ask whether it rests on scripture, verified Hadith, scholarly opinion, peer-reviewed research, or personal impression.',
          'In family and educational life: never misuse sacred texts to suppress legitimate medical care, and never weaponize diagnostic labels to demean human dignity.',
          'Intellectual zuhd: maintaining the moral courage to say "I do not know" or "needs verification" when sound evidence is absent.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار كل قول منسوب إلى عالم مشهور إجماعًا شرعيًا أو حقيقة نفسية لا تقبل المراجعة.',
      'التسوية بين درجة الثبوت في القرآن الكريم وبين الكتب التفسيرية أو الفلسفية التراثية.',
      'اعتبار أي استبيان رقمي شائع أو دراسة منفردة غير مكررة دليلًا علميًا قاطعًا.',
      'احتساب التحليل التحريري الداخلي (I) ضمن المراجع العلمية الخارجية.',
    ],
    misconceptionsEn: [
      'Treating every statement by a famous scholar as infallible consensus or settled psychological fact.',
      'Equating the certainty of the Quran with human exegesis or classical philosophy.',
      'Treating popular online quizzes or single unreplicated studies as definitive scientific proof.',
      'Counting internal editorial synthesis (Class I) as an external scholarly reference.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد ترتيب المصادر (Q/S/T/P/E/I) انتقاصًا من العلم الحديث؟',
        a: 'على العكس؛ هو يحمي العلم الحديث من توظيفه فيما لا يختص به، ويمنحه كامل احترامه وحجيته المنهجية داخل نطاق الملاحظة والتجربة والقياس السريري.',
      },
      {
        q: 'لماذا صُنّف تفسير ابن كثير (REF-Q-002) فعليًا ضمن الطبقة التراثية (T)؟',
        a: 'لأن التفسير جهد علمي بشري جليل لفهم القرآن وليس هو النص القرآني نفسه. وقد احتفظنا بالمعرّف الثابت REF-Q-002 منعًا لكسر الروابط القديمة مع إعلان تصنيفه المعرفي الفعلي (T) بوضوح.',
      },
      {
        q: 'كيف يتصرف القارئ إذا قرأ معلومة في الموسوعة تحمل عبارة «يحتاج إلى تحقق»؟',
        a: 'يعاملها باعتبارها نقطة مفتوحة لا يبني عليها حكمًا شرعيًا أو طبيًا قطعيًا، وينتظر توثيقها بالمصدر والصفحة ومراجعة المختصين.',
      },
    ],
    faqsEn: [
      {
        q: 'Does the Q/S/T/P/E/I hierarchy diminish modern science?',
        a: 'On the contrary—it protects modern science from overreach outside its domain while preserving its full rigor within empirical observation, measurement, and clinical care.',
      },
      {
        q: 'Why is Ibn Kathir’s Tafsir (REF-Q-002) effectively classified as Class T?',
        a: 'Because exegesis is dignified human scholarship interpreting the Quran, not revealed scripture itself. The immutable ID REF-Q-002 was kept to prevent broken links while transparently labeling its effective class as T.',
      },
      {
        q: 'How should readers treat items flagged "needs verification"?',
        a: 'As open scholarly items—not settled religious or medical rulings—until primary source lookup and human specialist review are completed.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-S-003', 'REF-T-009', 'REF-P-006', 'REF-P-009', 'REF-I-001'],
  },

  'M01.B01.C01.S01.A04': {
    articleId: 'M01.B01.C01.S01.A04',
    lastRevisedAt: '2026-12-23',
    editorialNoteAr:
      'مسودة تأسيسية أولية (المرحلة الخامسة). جرى التحقق من نصوص القرآن والأحاديث المستشهد بها، وتبقى مطابقة صفحات طبعتي الموافقات وتفسير ابن كثير قيد التنفيذ البشري.',
    editorialNoteEn:
      'Initial Phase 5 draft. Scriptural wording verified; exact print pagination for al-Muwafaqat and Tafsir Ibn Kathir remains pending manual copy check.',
    reviewNoteAr: 'لم تبدأ المراجعة الشرعية أو مراجعة فلسفة العلوم أو المراجعة اللغوية البشرية بعد.',
    reviewNoteEn: 'Human Sharia, philosophy-of-science, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: كسر ثنائية الصدام المصطنع',
        headingEn: 'Introduction: Moving Beyond a False Conflict',
        epistemicTag: 'I',
        bodyAr:
          'يتشكل وعي كثير من الشباب والباحثين اليوم تحت ضغط سرديتين متقابلتين: إحداهما تتصور أن الوحي يخشى العقل والتجربة العلمية، والأخرى تتصور أن العلم التجريبي وحده كافٍ لتحديد معنى الإنسان وخيره وشره. يعالج هذا المدخل العلاقة بين الوحي والعقل والتجربة بوصفها علاقة تكامل منضبط، لا علاقة تنافس ولا دمج فوضوي يذيب الفروق بينها.',
        bodyEn:
          'Many modern readers feel pulled between two polarized myths: that revelation fears rational or empirical inquiry, or that laboratory science alone can define human meaning, virtue, and dignity. This entry frames revelation, reason, and empirical experience as distinct yet mutually respectful partners rather than rivals or blurred substitutes.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'الدعوة القرآنية للنظر في الآفاق والأنفس',
        headingEn: 'The Quranic Call to Observe Horizons & Selves',
        epistemicTag: 'Q',
        bodyAr:
          'يفتح القرآن الكريم باب الملاحظة المزدوجة في الكون وفي الذات الإنسانية: ﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ ۗ أَوَلَمْ يَكْفِ بِرَبِّكَ أَنَّهُ عَلَىٰ كُلِّ شَيْءٍ شَهِيدٌ﴾ (سورة فصلت: 53). كما يعلي من شأن العلم المميّز عن الجهل: ﴿قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ ۗ إِنَّمَا يَتَذَكَّرُ أُولُو الْأَلْبَابِ﴾ (سورة الزمر: 9). وفي الفهم التفسيري لهذه الآيات (تفسير ابن كثير — تصنيف فعلي T) يتضح أن النظر في الدلائل الكونية والنفسية ليس ترفًا ذهنيًا، بل وسيلة للتبصر بحكمة الخلق وحدود الإنسان.',
        bodyEn:
          'The Quran explicitly invites observation of both external horizons and the inner self (Surah Fussilat, 41:53) and affirms the dignity of sound knowledge over ignorance (Surah al-Zumar, 39:9). Classical exegesis such as Ibn Kathir (REF-Q-002, effectively heritage class T) reads these passages as grounding rational reflection inside awe, humility, and responsibility.',
        citationIds: ['REF-Q-001', 'REF-Q-002'],
      },
      {
        key: 'sunnah',
        headingAr: 'التمييز النبوي بين التشريع والخبرة التجريبية الدنيوية',
        headingEn: 'Prophetic Distinction Between Revelation & Empirical Craft',
        epistemicTag: 'S',
        bodyAr:
          'يقدّم الحديث النبوي الصحيح نموذجًا بديعًا لاحترام الخبرة العملية المتخصصة في شؤون الدنيا. ففي حادثة تأبير النخل، روى أنس بن مالك رضي الله عنه أن النبي صلى الله عليه وسلم قال لأصحاب التجربة الزراعية بعد أن رأى أثر ترك التأبير: «أَنْتُمْ أَعْلَمُ بِأَمْرِ دُنْيَاكُمْ» (صحيح مسلم، رقم 2363). ويدلّ هذا الأصل — في ضوء سياقه النبوي — على أن الشريعة لا تحلّ محل التخصص التجريبي في آليات الزراعة أو الطب أو الفيزياء أو القياس النفسي، بل تترك ذلك لأهل الخبرة والبرهان ضمن ضوابط الصدق وعدم الإضرار.',
        bodyEn:
          'Authentic Sunnah provides a landmark precedent respecting specialized empirical expertise. In the well-known date-palm pollination incident narrated by Anas ibn Malik, the Prophet remarked: "You know best regarding the affairs of your worldly life" (Sahih Muslim #2363). In context, this honors legitimate technical and scientific specialization—including medicine and behavioral research—governed by honesty and non-harm.',
        citationIds: ['REF-S-002'],
      },
      {
        key: 'heritage_usul',
        headingAr: 'قاعدة عدم تعارض القطعيين عند الأصوليين',
        headingEn: 'Classical Epistemology: No True Contradiction Between Definitives',
        epistemicTag: 'T',
        bodyAr:
          'أوضح الشاطبي في «الموافقات» أن الاستدلال الصحيح يقوم على موازنة درجة ثبوت الدليل ودرجة وضوح دلالته؛ فالدليل قد يكون قطعي الثبوت لكنه ظني الدلالة (يحتمل أكثر من معنى)، كما قد يكون الفهم البشري لنص شرعي متأثرًا بسياق لغوي أو ثقافي معين. ومن هنا استقرّت لدى محققّي الأصول قاعدة منهجية واضحة: لا يتعارض وحي قطعي الثبوت والدلالة مع حقيقة عقلية أو تجريبية قطعية؛ فإذا بدا تعارض فالخلل إما في ظنّية أحد الفهمين أو في تسرّع أحد التقريرين.',
        bodyEn:
          'Al-Shatibi articulated in al-Muwafaqat the critical distinction between certainty of transmission and certainty of meaning: a text may be definitively authentic yet admit multiple valid interpretations. Hence a foundational principle of Islamic epistemology: definitively established revelation cannot genuinely contradict definitively proven empirical or rational reality; any apparent clash signals either a fallible interpretation or a premature scientific claim.',
        citationIds: ['REF-T-009'],
      },
      {
        key: 'philosophy_of_science',
        headingAr: 'منظور فلسفة العلم ومناهج البحث',
        headingEn: 'Insights from Philosophy of Science & Research Methodology',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أدبيات فلسفة العلم المعاصرة أن المنهج التجريبي يعمل على مستويات وصفية وتفسيرية وتنبؤية محدودة: فهو يختبر الفرضيات بالمشاهدة والتكرار والتكذيب الممكن، ويستبدل النماذج كلما ظهرت بيانات أدق. ولذلك فالمعرفة العلمية قوة عظيمة في علاج الأمراض وفهم الذاكرة والانفعال، لكنها لا تدّعي — عند المنصفين من فلاسفتها — أنها تجيب عن أسئلة الغاية المطلقة أو تأسيس المعنى الأخلاقي النهائي من فراغ.',
        bodyEn:
          'Contemporary philosophy of science underscores that empirical inquiry operates through testable, revisable models grounded in observation, replication, and disciplined inference. This gives science immense power to explain cognition, distress, and therapeutic efficacy—while serious philosophers of science openly acknowledge its boundaries regarding ultimate moral meaning and metaphysical purpose.',
        citationIds: ['REF-P-006', 'REF-P-009'],
      },
      {
        key: 'framework',
        headingAr: 'خطوات عملية عند توهم التعارض بين خبر علمي وظاهر نص',
        headingEn: 'A Disciplined Protocol for Apparent Tensions',
        epistemicTag: 'I',
        bodyAr: 'تقترح موسوعة الزاهد بروتوكولًا من أربع خطوات متزنة يمنع التسرع والانفعال:',
        bodyEn: 'Zahed applies a four-step protocol whenever apparent tension arises:',
        bulletsAr: [
          'أولًا — فحص ثبوت الخبر العلمي: هل هو حقيقة متواترة مكررة، أم فرضية أولية، أم تفسير فلسفي مضاف للبيانات؟',
          'ثانيًا — فحص ثبوت النص ودلالته: هل هو قرآن/حديث صحيح؟ وهل المعنى المقصود قطعي أم اجتهاد مفسر؟',
          'ثالثًا — التمييز بين الآلية والغاية: كثير من الخلافات تنشأ من خلط وصف الآلية البيولوجية بحكم القيمة الأخلاقية.',
          'رابعًا — التوقف الأمين عند نقص المعطيات: تعليق الجزم إلى حين اتضاح الأدلة أمانة علمية وشرعية لا ضعفًا.',
        ],
        bulletsEn: [
          'Step 1 — Audit the scientific claim: Is it replicated empirical fact, a tentative hypothesis, or an added philosophical interpretation?',
          'Step 2 — Audit the scriptural claim: Is it authentic text, and is the disputed reading definitive or interpretive?',
          'Step 3 — Separate mechanism from purpose: Many supposed clashes confuse biological description with moral value.',
          'Step 4 — Honest suspension of judgment: Withholding premature verdicts when evidence is incomplete reflects scholarly integrity.',
        ],
        citationIds: ['REF-T-009', 'REF-P-009', 'REF-I-001'],
      },
      {
        key: 'editorial_pillars',
        headingAr: 'الرؤية التحريرية والأبعاد الأخلاقية (I)',
        headingEn: 'Editorial Synthesis & Ethical Pillars (I)',
        epistemicTag: 'I',
        bodyAr:
          'في الحياة اليومية يتجلى التكامل بين الوحي والعقل والتجربة في صورة رحمة وحكمة وفروسية أخلاقية: فلا يُترك إنسان مريض بالاكتئاب أو القلق الحاد بلا علاج طبي بدعوى «قوة الإيمان»، ولا يُختزل قلقه في كيمياء الدماغ وحدها مع تجاهل حاجته للمعنى والانتماء والسكينة. كما أن التحرر من التعصب الأيديولوجي للمدارس العلمية أو التفاسير البشرية هو جزء من روح الزهد الفكري الذي يطلب الحق حيثما استقر دليله.',
        bodyEn:
          'In real life, harmony between revelation, reason, and science looks like mercy and courage: never denying a depressed or anxious person clinical care in the name of willpower, yet never reducing their suffering solely to neurochemistry while ignoring meaning, belonging, and serenity. Freedom from ideological defensiveness—whether religious or scientistic—is intellectual zuhd.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'ليّ أعناق الآيات القرآنية لإسقاط نظريات علمية عابرة لم تستقر بعد، بما يعرّض قدسية النص للاهتزاز عند تبدل النظرية.',
      'تصوير العقل والتجربة كأعداء للإيمان رغم أن القرآن يكرر الدعوة إلى التعقل والنظر والتبين.',
      'الخلط بين المنهج التجريبي المحايد وبين الفلسفة المادية التي تُضاف إليه أحيانًا كافتراض مسبق.',
    ],
    misconceptionsEn: [
      'Forcing Quranic verses to mirror tentative scientific theories that may later be revised.',
      'Portraying reason and empirical study as enemies of faith despite repeated Quranic calls to reflect and verify.',
      'Confusing empirical methodology itself with philosophical materialism attached as an unexamined assumption.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز التماس «إعجاز علمي» في كل نظرية نفسية جديدة؟',
        a: 'لا تُوصي الموسوعة بذلك. الأصل أن الوحي كتاب هداية وقيم وغاية لا نشرة دورية للنظريات المؤقتة، وتبقى الاستفادة من العلم الحديث في نطاقها التجريبي المنضبط دون إقحام قسري للنصوص.',
      },
      {
        q: 'ماذا نفعل إذا ثبتت فعالية علاج نفسي أو دوائي طوّره باحثون غير مسلمين؟',
        a: 'نستفيد منه بأمانة علمية وعزو واضح، وفق أصل احترام الخبرة العملية والتداوي، مع مراجعة أي افتراض فلسفي أو أخلاقي مصاحب لا ينسجم مع ثوابتنا أو كرامة الإنسان.',
      },
    ],
    faqsEn: [
      {
        q: 'Should we claim "scientific miracle" parallels for every new psychological theory?',
        a: 'No. Revelation primarily guides purpose, ethics, and reality—not temporary research fashions. Empirical science should be engaged honestly on its own methodological terms.',
      },
      {
        q: 'How should we view effective therapies developed by non-Muslim researchers?',
        a: 'With gratitude, accurate attribution, and discernment—benefiting from empirically validated care while critically reviewing any accompanying philosophical assumptions.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-002', 'REF-T-009', 'REF-P-006', 'REF-P-009', 'REF-I-001'],
  },

  'M01.B01.C01.S01.A05': {
    articleId: 'M01.B01.C01.S01.A05',
    lastRevisedAt: '2026-12-23',
    editorialNoteAr:
      'مسودة علمية تأسيسية (المرحلة الخامسة). هذا المدخل غير مبني على نصوص شرعية مباشرة، ويركز على محو الأمية البحثية والمنهجية وفق مراجع محكمة موثقة البيانات (REF-P-006, REF-P-004, REF-P-001, REF-P-002). تبقى أرقام الفصول والصفحات التفصيلية قيد المطابقة البشرية.',
    editorialNoteEn:
      'Initial Phase 5 scientific draft focused strictly on empirical research literacy using verified textbooks and diagnostic manuals (REF-P-006, REF-P-004, REF-P-001, REF-P-002). Specific chapter/page citations remain pending manual review.',
    reviewNoteAr: 'لم تبدأ المراجعة الإحصائية والمنهجية أو العلمية النفسية أو مراجعة الملكية الفكرية البشرية بعد.',
    reviewNoteEn: 'Human statistical/methodological, psychological, and IP reviews have not started yet.',
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: كيف نقرأ الدراسة النفسية دون مبالغة أو تشكيك؟',
        headingEn: 'Introduction: Reading Psychological Research Without Hype or Cynicism',
        epistemicTag: 'P',
        bodyAr:
          'تمتلئ المنصات الرقمية بعناوين مثيرة تبدأ بعبارة «أثبتت دراسة علمية أن...» لتبرير نصائح سلوكية أو أحكام اجتماعية أو أحاديث في التربية والعلاقات. بين التصديق الساذج لكل دراسة، والرفض الشامل للعلم النفسي، يحتاج القارئ والباحث إلى مهارات منهجية بسيطة لكنها حاسمة لفهم كيف تُصمم الدراسات النفسية، وما الذي تستطيع إثباته فعلًا، وما الذي يتجاوز حدودها.',
        bodyEn:
          'Digital feeds overflow with headlines proclaiming "a study proves..." to sell habits, parenting rules, or moral verdicts. Between naive credulity and blanket cynicism lies practical research literacy: understanding how contemporary psychological studies are designed, what they can legitimately establish, and where their conclusions stop.',
        citationIds: ['REF-P-006'],
      },
      {
        key: 'designs',
        headingAr: 'الأنواع الكبرى لتصميمات البحث النفسي',
        headingEn: 'Major Contemporary Research Designs',
        epistemicTag: 'P',
        bodyAr:
          'تتنوع المناهج المعاصرة تبعًا لطبيعة السؤال المطروح؛ ولا يوجد منهج واحد يصلح لكل الأسئلة:',
        bodyEn: 'Contemporary methods vary with the question asked; no single design answers everything:',
        bulletsAr: [
          'البحث الوصفي والمسحي: يرسم صورة للظاهرة أو تكرارها في مجتمع ما (مثل الاستبيانات والملاحظة المنظمة)، لكنه لا يثبت السبب والنتيجة.',
          'البحث الارتباطي: يقيس اتجاه العلاقة وقوتها بين متغيرين أو أكثر، لكنه يترك سؤال السببية مفتوحًا بسبب احتمال المتغير الثالث أو السببية العكسية.',
          'التصميم التجريبي وشبه التجريبي: يتحكم الباحث في متغير مستقل مع مجموعة ضابطة وتوزيع عشوائي (إن أمكن) لاختبار الأثر السببي بدقة أعلى.',
          'الدراسات الطولية والمقطعية: تتابع الطولية الأفراد عبر الزمن لفهم التغير النمائي، بينما تقارن المقطعية مجموعات في لحظة واحدة.',
          'البحث النوعي ودراسة الحالة: يغوص في عمق الخبرة الإنسانية والمعنى والسياق الثقافي، ويفيد في توليد الفرضيات لا في التعميم الإحصائي الواسع.',
        ],
        bulletsEn: [
          'Descriptive & survey designs: map prevalence and patterns via structured observation or questionnaires, without proving causation.',
          'Correlational designs: measure strength and direction of associations, leaving causality open to third variables or reverse causation.',
          'Experimental & quasi-experimental designs: manipulate variables with comparison/control conditions and random assignment (where ethical) to test causal effects.',
          'Longitudinal vs. cross-sectional designs: longitudinal tracks change within people across time; cross-sectional snapshots differences at one point.',
          'Qualitative & case-study designs: explore lived experience, meaning, and cultural context deeply—generating rich hypotheses rather than broad statistical generalizations.',
        ],
        citationIds: ['REF-P-006'],
      },
      {
        key: 'psychometrics',
        headingAr: 'القياس النفسي: الصدق والثبات',
        headingEn: 'Psychometrics: Validity & Reliability',
        epistemicTag: 'P',
        bodyAr:
          'لا تُقاس العمليات المعرفية أو الأعراض النفسية بالمسطرة المباشرة كما يُقاس الطول، بل عبر مؤشرات ومقاييس تحتاج شرطين متكاملين: «الثبات» (Reliability) أي اتساق نتائج الأداة عند تكرار القياس في ظروف مشابهة، و«الصدق» (Validity) أي مدى قياس الأداة فعلًا للظاهرة التي تدّعي قياسها لا لشيء آخر. فقد يكون استبيان ما ثابتًا في نتائجه لكنه غير صادق ثقافيًا أو مفاهيميًا. وفي علوم الإدراك والمعرفة تُجمع الأدلة السلوكية أحيانًا مع قياسات مخبرية وتجارب مضبوطة لتعزيز الثقة في التفسير.',
        bodyEn:
          'Mental constructs cannot be measured directly like physical length; they rely on operational tools requiring both reliability (consistency across repeated measurements under comparable conditions) and validity (measuring the intended construct rather than an unrelated artifact). A test can be consistent yet conceptually or culturally invalid. In cognitive psychology, behavioral experiments and multiple converging measures strengthen inferential confidence.',
        citationIds: ['REF-P-006', 'REF-P-004'],
      },
      {
        key: 'correlation_causation',
        headingAr: 'الفرق الحاسم بين الارتباط والسببية وحجم الأثر',
        headingEn: 'Correlation vs. Causation & Effect Size',
        epistemicTag: 'P',
        bodyAr:
          'إن تزامن ظاهرتين إحصائيًا لا يعني أن إحداهما سبّبت الأخرى؛ فقد يوجد عامل ثالث مشترك يفسر كلتيهما، أو قد يكون اتجاه التأثير معكوسًا. كذلك فإن عبارة «ذو دلالة إحصائية» (Statistical Significance) تعني أن النتيجة غير مرجحة بالصدفة فحسب وفق العينة المستخدمة، ولا تعني بالضرورة أن الأثر كبير أو مؤثر عمليًا في حياة الإنسان؛ ولهذا يُلزم النظر إلى «حجم الأثر» (Effect Size) وفواصل الثقة وإمكانية تكرار النتيجة في دراسات مستقلة.',
        bodyEn:
          'Two variables moving together never proves that one causes the other; confounding third variables or reversed directionality frequently explain associations. Likewise, "statistical significance" alone does not prove practical or clinical importance—readers must inspect effect size, confidence intervals, and independent replication.',
        citationIds: ['REF-P-006'],
      },
      {
        key: 'clinical_taxonomy',
        headingAr: 'موقع الأدلة التشخيصية (DSM-5-TR وICD-11) في البحث والممارسة',
        headingEn: 'Role & Limits of Diagnostic Manuals (DSM-5-TR & ICD-11)',
        epistemicTag: 'P',
        bodyAr:
          'يُعد الدليل التشخيصي والإحصائي (DSM-5-TR) والتصنيف الدولي للأمراض (ICD-11) أداتين مهنيتين لتوحيد لغة الوصف السريري وتيسير البحث والتواصل الطبي، لكنهما ليسا أداة للهواة ولا يُستعملان لتشخيص النفس ذاتيًا أو لوسم الآخرين. كما أنهما يخضعان للمراجعة والتحديث الدوري كلما تطورت الأدلة السريرية والثقافية، مما يؤكد طبيعة التصنيفات الطبية كأطر منظِّمة للرعاية لا كأحكام جوهرية على قيمة الإنسان.',
        bodyEn:
          'Clinical manuals such as DSM-5-TR (2022) and ICD-11 (2018/effective 2022; CDDR 2024) standardize clinical communication and research across practitioners. They are neither self-diagnosis checklists for lay readers nor verdicts on human worth—and their periodic revisions reflect the evolving nature of clinical science.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'sampling_ethics',
        headingAr: 'العينات، والتحيز، والتكييف الثقافي، وأخلاقيات البحث',
        headingEn: 'Sampling, Bias, Cultural Adaptation & Research Ethics',
        epistemicTag: 'P',
        bodyAr:
          'من أخطر قيود البحوث النفسية تعميم نتائج عينة صغيرة أو متجانسة (مثل طلاب جامعة في بلد واحد) على جميع البشر دون اختبار عبر ثقافات وبيئات مختلفة. كما تشمل أخلاقيات البحث الحديثة: الموافقة المستنيرة للمشاركين، وحفظ السرية والخصوصية، ومنع الإيذاء، وتجنب التلاعب بالبيانات أو إخفاء النتائج غير الموافقة للفرضية. ويؤدي تكييف المقاييس لغويًا وثقافيًا والتحقق من صدقها في البيئات الإسلامية دورًا ضروريًا قبل استخدامها محليًا.',
        bodyEn:
          'Generalizing findings from small or culturally narrow samples (for example, undergraduates in a single society) across all humanity is a major methodological error. Rigorous research ethics demand informed consent, confidentiality, harm prevention, transparent reporting, and careful cultural adaptation and re-validation before applying translated scales in Muslim societies.',
        citationIds: ['REF-P-006'],
      },
      {
        key: 'editorial_pillars',
        headingAr: 'الربط التحريري: النزاهة العلمية كأخلاق فارس ورحمة بالناس (I)',
        headingEn: 'Editorial Note: Research Integrity as Fairness & Mercy (I)',
        epistemicTag: 'I',
        bodyAr:
          'في ميزان موسوعة الزاهد، الالتزام بالصدق البحثي ليس إجراءً تقنيًا جافًا، بل تطبيق مباشر للعدل وحفظ كرامة الإنسان: لأن تضخيم إحصائية غير دقيقة قد يدفع مريضًا لترك علاج نافع، أو يصم أسرة بالتقصير ظلمًا، أو يزرع اليأس في قلب شاب بسبب اختبار إنترنت غير معتمد. ولذلك تلتزم الموسوعة بعرض الدليل بحدوده دون تهويل أو تعميم متعجل.',
        bodyEn:
          'In Zahed’s framework, methodological honesty is not dry bureaucracy—it is justice and mercy. Overstating a weak statistic can persuade a patient to abandon helpful treatment, unfairly shame parents, or push a young reader into despair via an unvalidated online quiz. Reporting evidence with its limits protects human dignity.',
        citationIds: ['REF-P-006'],
      },
    ],
    misconceptionsAr: [
      'اعتبار كل استبيان متداول على الإنترنت أداة تشخيص طبي أو نفسي صالحة.',
      'مساواة «الارتباط الإحصائي» بين ظاهرتين بوجود علاقة سببية مباشرة.',
      'ظنّ أن وجود «دلالة إحصائية» يضمن أن النتيجة ضخمة أو مضمونة لكل فرد.',
      'تجاهل الفروق الثقافية والاجتماعية عند نقل مقياس نفسي من بيئة إلى أخرى.',
    ],
    misconceptionsEn: [
      'Assuming viral online quizzes function as valid clinical diagnostic instruments.',
      'Equating statistical correlation with direct causation.',
      'Assuming "statistically significant" automatically means a large effect for every individual.',
      'Ignoring cultural and linguistic validation when importing psychological scales.',
    ],
    faqsAr: [
      {
        q: 'ما معنى أن تكون الدراسة «محكّمة» (Peer-Reviewed)؟',
        a: 'يعني أنها خضعت قبل النشر لمراجعة نقدية من باحثين متخصصين مستقلين للتحقق من سلامة التصميم والتحليل وحدود الاستنتاج؛ ومع ذلك يظل التحكيم خطوة ضرورية لكنها لا تمنع احتمال الخطأ أو الحاجة للتكرار المستقل.',
      },
      {
        q: 'هل يمكن الوثوق بنتائج DSM-5-TR وICD-11 دون طبيب مختص؟',
        a: 'لا؛ هذه الأدلة مصممة ليد الطبيب أو الأخصائي المؤهل الذي يقيّم السياق الكامل ويستبعد الأسباب العضوية والتداخلات، ولا تصلح للتشخيص الذاتي.',
      },
    ],
    faqsEn: [
      {
        q: 'What does "peer-reviewed" guarantee—and what does it not?',
        a: 'It means independent specialists evaluated the design, analysis, and claims before publication. It raises reliability significantly, yet does not render a single study infallible or remove the need for replication.',
      },
      {
        q: 'Should readers self-diagnose using DSM-5-TR or ICD-11 lists?',
        a: 'No. These manuals require trained clinicians who assess duration, impairment, cultural context, and medical rule-outs.',
      },
    ],
    refIds: ['REF-P-006', 'REF-P-004', 'REF-P-001', 'REF-P-002'],
  },

  'M01.B01.C01.S01.A06': {
    articleId: 'M01.B01.C01.S01.A06',
    lastRevisedAt: '2026-12-23',
    editorialNoteAr:
      'مسودة تأسيسية أولية (المرحلة الخامسة). تعتمد على التمييز النقدي بين الافتراضات الفلسفية وبين الأدوات العلمية الإكلينيكية النافعة. تبقى مطابقة الصفحات التفصيلية لبعض المراجع التراثية والأكاديمية قيد التنفيذ.',
    editorialNoteEn:
      'Initial Phase 5 draft critically distinguishing underlying philosophical assumptions from useful clinical tools. Specific page lookups remain pending copy check.',
    reviewNoteAr: 'لم تبدأ المراجعة الشرعية أو مراجعة علم النفس المقارن أو التوثيق البشري بعد.',
    reviewNoteEn: 'Human Sharia, comparative psychology, and documentation reviews have not started yet.',
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: لا تمجيد أعمى ولا خصومة أيديولوجية',
        headingEn: 'Introduction: Neither Blind Acceptance Nor Blanket Hostility',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر النقاش المقارن بين التصورات الإسلامية للنفس والمدارس النفسية الحديثة حين يختزل كلا الطرفين في صورة نمطية واحدة: فكثيرًا ما يُصوَّر علم النفس الحديث ككتلة مادية متجانسة معادية للدين، أو يُصوَّر التراث الإسلامي كخطاب وعظي مغلق يفتقر للملاحظة المنظمة. والواقع أكثر تنوعًا وإنصافًا؛ إذ تتفاوت المدارس الحديثة في افتراضاتها الفلسفية، كما تتنوع مناهج العلماء المسلمين عبر التاريخ.',
        bodyEn:
          'Comparisons between Islamic perspectives and modern psychology often collapse into caricatures—portraying modern psychology as a monolithic anti-religious block, or Islamic heritage as purely sermonizing without systematic observation. Reality is far richer: modern schools vary widely in their philosophical premises, and classical Muslim scholars deployed diverse analytical frameworks.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'المرجعية القرآنية في تصور الإنسان: التكريم والفطرة والتكليف',
        headingEn: 'Quranic Anthropology: Dignity, Fitra & Moral Agency',
        epistemicTag: 'Q',
        bodyAr:
          'ينطلق التصور القرآني للإنسان من أصول متوازنة تجمع بين الفطرة السوية: ﴿فَأَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًا ۚ فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا ۚ لَا تَبْدِيلَ لِخَلْقِ اللَّهِ﴾ (سورة الروم: 30)، وبين التكليف الواقعي الذي يراعي الطاقة البشرية والضعف: ﴿لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا﴾ (سورة البقرة: 286). كما يشترط العدل والإنصاف حتى مع المخالفين: ﴿وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا ۚ اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ﴾ (سورة المائدة: 8) — وهي قاعدة منهجية واجبة عند تقييم المدارس الفكرية غير الإسلامية أيضًا.',
        bodyEn:
          'Quranic anthropology pairs innate moral disposition (fitra, Surah al-Rum, 30:30) with compassionate realism about human capacity (Surah al-Baqarah, 2:286). Moreover, the command to remain just even toward those one disagrees with (Surah al-Maidah, 5:8) directly binds scholarly fairness when evaluating modern secular psychological schools.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'heritage',
        headingAr: 'مقارنة مع التراث الأخلاقي والأصولي (T)',
        headingEn: 'Heritage Anchors: Character Refinement & Higher Objectives (T)',
        epistemicTag: 'T',
        bodyAr:
          'يُبرز ابن مسكويه في «تهذيب الأخلاق» قابلية الإنسان للتغير بالتدريب والعادة والبيئة والتربية، وهو معنى يلتقي بقوة مع أبحاث التعلم وتعديل العادات المعاصرة، مع بقاء الاختلاف في أن الغاية القصوى عند المسلم تتجاوز التكيف الاجتماعي إلى تزكية النفس ورضا الله. كما تضبط مقاصد الشريعة عند الشاطبي في «الموافقات» معيار المصلحة والمفسدة، فتضع حفظ النفس والعقل ضمن الكليات الضرورية لا ضمن الكماليات.',
        bodyEn:
          'Ibn Miskawayh emphasized in Tahdhib al-Akhlaq that human character is malleable through habit, training, and supportive community—resonating strongly with modern learning and habit research, while extending the goal beyond social adjustment to moral and spiritual flourishing. Al-Shatibi’s maqasid framework similarly elevates protecting life and intellect as core imperatives.',
        citationIds: ['REF-T-003', 'REF-T-009'],
      },
      {
        key: 'convergences',
        headingAr: 'أبرز مناطق الاتفاق والتلاقي المثمر (P / E)',
        headingEn: 'Major Areas of Productive Convergence (P / E)',
        epistemicTag: 'P',
        bodyAr:
          'ثمة مساحات واسعة من التقاطع العملي بين التراث الإسلامي والأبحاث الحديثة المحكمة:',
        bodyEn: 'Substantial practical overlap connects classical insights with modern validated research:',
        bulletsAr: [
          'دور الأفكار والتصورات في توليد الانفعال: يتقاطع تأكيد العلاج المعرفي لآرون بيك على إعادة فحص الأفكار التلقائية مع عناية التراث بمحاسبة الخواطر وتصحيح الظنون.',
          'أهمية الأمان العاطفي المبكر: تلتقي نظرية التعلق لجون بولبي (بحذر من تعميماتها الثقافية المطلقة) مع التوجيه الإسلامي إلى رحمة الصغار وإشعارهم بالأمان والانتماء.',
          'أثر العادة والبيئة والقدوة: يتفق الفكر التربوي الإسلامي والبحث السلوكي الحديث على أن التغيير المستدام يُبنى بالتدرج والبيئة الداعمة لا بالصراخ أو القرارات الانفعالية.',
          'تجارب التكامل المعاصر: تسعى أطر أكاديمية حديثة مثل نموذج العلاج النفسي التكاملي الإسلامي التقليدي (TIIP) إلى الحوار المنضبط بين التراث والممارسة السريرية المعتمدة (باعتباره اجتهادًا أكاديميًا لا نصًا شرعيًا).',
        ],
        bulletsEn: [
          'Cognition shaping emotion: Beck’s cognitive therapy echoes classical attention to examining intrusive thoughts and distorted appraisals.',
          'Early emotional security: Bowlby’s attachment framework (applied with cultural nuance) aligns with Islamic emphasis on tenderness, safety, and belonging in childhood.',
          'Habit, environment, and modeling: both traditions recognize that sustainable change grows through gradual practice and supportive surroundings.',
          'Contemporary integrative models: peer-reviewed approaches such as Traditional Islamically Integrated Psychotherapy (TIIP) exemplify constructive dialogue—read as academic scholarship rather than scriptural decree.',
        ],
        citationIds: ['REF-P-003', 'REF-E-001', 'REF-P-008'],
      },
      {
        key: 'divergences',
        headingAr: 'أبرز مناطق الاختلاف الفلسفي والأنطولوجي',
        headingEn: 'Key Philosophical & Ontological Divergences',
        epistemicTag: 'I',
        bodyAr:
          'يتجلى الاختلاف الحقيقي عادةً لا في الأدوات العلاجية ولا في الملاحظات التجريبية، بل في الافتراضات الفلسفية المضمرة عن معنى الإنسان:',
        bodyEn:
          'Genuine differences rarely lie in therapeutic techniques or empirical data; they arise inside background philosophical assumptions about human purpose:',
        bulletsAr: [
          'مصدر المعنى والقيمة: تكتفي بعض النماذج العلمانية باللذة أو التكيف الوظيفي أو تحقيق الذات الفردي معيارًا أعلى، بينما يربط التصور الإسلامي السعادة بالمعنى الأخلاقي والعلاقة بالله والعدل والرحمة.',
          'الأبعاد الروحية والغيبية: تقصر المدارس المادية الإنسان على البعد البيولوجي-النفسي-الاجتماعي، بينما يضيف التصور الإسلامي البعد الروحي والأخروي دون إلغاء الأبعاد الثلاثة الأخرى.',
          'مفهوم الحرية والمسؤولية: تختلف المدارس الحتمية المتشددة مع مبدأ المسؤولية الأخلاقية المتزنة التي تُحاسب الإنسان في حدود وسعه ووعيه ولا تسلب عذر المرض أو الإكراه.',
        ],
        bulletsEn: [
          'Ultimate measure of flourishing: secular models often center subjective happiness, productivity, or self-actualization; Islamic anthropology integrates wellbeing with moral purpose, justice, mercy, and relationship with God.',
          'Spiritual & metaphysical dimension: strict materialism restricts the person to bio-psycho-social layers, whereas Islam affirms a spiritual horizon without denying biology, psychology, or society.',
          'Agency & accountability: hard determinism conflicts with Islam’s balanced view of moral responsibility—holding persons accountable strictly within capacity while excusing genuine illness or coercion.',
        ],
        citationIds: ['REF-Q-001', 'REF-P-008', 'REF-I-001'],
      },
      {
        key: 'editorial_rule',
        headingAr: 'قاعدة الاستفادة الانتقائية المنضبطة وميزان الزاهد (I)',
        headingEn: 'Zahed’s Rule for Principled Integration (I)',
        epistemicTag: 'I',
        bodyAr:
          'الحكمة ضالة المؤمن في ميزان العدل والفروسية الأخلاقية: فلا يُردّ منهج علاجي مثبت النفع لمجرد نشأته خارج السياق الإسلامي، ولا تُبلع افتراضات فلسفية تعظم الأنانية المفرطة أو التعلق المرضي بالدنيا أو تحقر القيمة الإنسانية لمجرد تغليفها بلغة علمية. هكذا يعامل مشروع الزاهد كتب التنمية الذاتية والمدارس العلاجية على السواء: تمحيص الفلسفة، واحترام البرهان، وحفظ الكرامة والرحمة.',
        bodyEn:
          'Principled fairness guides Zahed’s integration: never reject a clinically validated intervention solely for its geographic origin, and never swallow philosophical premises celebrating egoism, materialism, or contempt for human dignity merely because they wear scientific vocabulary.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن قبول فائدة العلاج المعرفي أو نظرية التعلق يعني تبنّي فلسفة مادية كاملة.',
      'دمج مفاهيم غربية متباينة وآيات قرآنية في خلط لفظي سطحي بدعوى «أسلمة العلم».',
      'الحكم الأخلاقي المسبق على كل مدرسة نفسية دون قراءة نصوصها الأساسية بإنصاف.',
    ],
    misconceptionsEn: [
      'Assuming appreciation for CBT or attachment theory requires endorsing strict materialism.',
      'Superficially stapling Quranic verses onto incompatible theories and labeling it "Islamization".',
      'Condemning entire psychological schools without fairly reading their foundational claims.',
    ],
    faqsAr: [
      {
        q: 'هل يستطيع المسلم الاستفادة من العلاج المعرفي السلوكي (CBT) بأمان؟',
        a: 'نعم، ما دام يقدَّم بواسطة مختص مؤهل يحترم قيم المريض؛ إذ يركز CBT في جوهره على فحص الأفكار التلقائية والسلوكيات المقترنة بالضيق، ويمكن تكييفه ثقافيًا وروحيًا بنجاح.',
      },
      {
        q: 'هل يُعد نموذج TIIP (REF-P-008) مرجعًا شرعيًا ملزمًا؟',
        a: 'لا. هو جهد أكاديمي سريري معاصر محكم (صنف P) يثري الحوار العلمي، لكنه ليس نصًا شرعيًا ولا فتوى ولا بديلًا عن مراجعة الفقهاء والعلماء.',
      },
    ],
    faqsEn: [
      {
        q: 'Can Muslims ethically benefit from Cognitive Behavioral Therapy (CBT)?',
        a: 'Yes, when delivered by qualified professionals respectful of client values. Examining unhelpful automatic thoughts and behavioral cycles integrates smoothly with moral-spiritual sensitivity.',
      },
      {
        q: 'Is the TIIP framework (REF-P-008) a binding religious authority?',
        a: 'No. It is peer-reviewed contemporary academic scholarship (Class P)—valuable for clinical integration, yet distinct from scriptural or legal authority.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-003', 'REF-T-009', 'REF-P-003', 'REF-P-008', 'REF-E-001', 'REF-I-001'],
  },

  'M01.B01.C01.S01.A07': {
    articleId: 'M01.B01.C01.S01.A07',
    lastRevisedAt: '2026-12-23',
    editorialNoteAr:
      'مسودة تأسيسية أولية (المرحلة الخامسة) — خاتمة الكتاب الأول M01.B01. جرى التحقق من النص القرآني، وتبقى مطابقة صفحات المفردات وتفسير ابن كثير قيد التنفيذ البشري.',
    editorialNoteEn:
      'Initial Phase 5 draft closing Book M01.B01. Scriptural wording verified; exact page numbers for al-Mufradat and Tafsir Ibn Kathir pending manual copy lookup.',
    reviewNoteAr: 'لم تبدأ المراجعة الشرعية أو العلمية النفسية أو اللغوية البشرية بعد.',
    reviewNoteEn: 'Human Sharia, psychological, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: التواضع المعرفي بوصفه ذروة العلم',
        headingEn: 'Introduction: Epistemic Humility as the Mark of Maturity',
        epistemicTag: 'I',
        bodyAr:
          'من المفارقات الجميلة في تاريخ الفكر أن اتساع المعرفة الحقيقية لا يولّد الغرور، بل يعمّق الإحساس بالحدود. وكلما تعمّق الباحث في دراسة النفس الإنسانية — عبر الوحي أو التراث أو المختبر — أدرك أن الإنسان ليس معادلة رياضية مغلقة ولا صفحة شفافة يُقرأ باطنها بنظرة عابرة. ويُعد هذا المدخل خاتمة الكتاب الأول لأنه يرسخ الحاجز الأخلاقي الذي يحمي القارئ من التسلط باسم العلم أو باسم الدين.',
        bodyEn:
          'One hallmark of mature scholarship is that deeper knowledge breeds humility rather than arrogance. Whether approaching the human person through revelation, heritage, or laboratory research, serious investigators recognize that a human being is never a closed equation or an open book read at a glance. Closing Book M01.B01, this entry establishes the ethical safeguard against overreach in the name of either religion or science.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'quran',
        headingAr: 'حدود العقل البشري أمام الغيب والروح (Q)',
        headingEn: 'Limits of Human Reason Before the Unseen & the Spirit (Q)',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم الحدّ المعرفي الصريح في أعظم أسرار الكائن الإنساني: ﴿وَيَسْأَلُونَكَ عَنِ الرُّوحِ ۖ قُلِ الرُّوحُ مِنْ أَمْرِ رَبِّي وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا﴾ (سورة الإسراء: 85). ويشير التفسير التراثي المعتمد (تفسير ابن كثير — تصنيف فعلي T) إلى أن هذا التنبيه يعلم الناس أن علمهم مهما عظم يظل قليلًا أمام حكمة الخالق وما استأثر به من غيب. وبالمثل يؤصل المعجم القرآني — ككتاب «المفردات في غريب القرآن» للراغب الأصفهاني — دقة استعمال ألفاظ النفس والروح والقلب والعقل دون خلط أو ادعاء إحاطة بماهية الروح.',
        bodyEn:
          'The Quran sets an explicit boundary around humanity’s deepest mystery: the essence of the spirit belongs to God’s command, and humanity has been granted only a small measure of knowledge (Surah al-Isra, 17:85). Classical exegesis (Ibn Kathir, REF-Q-002, Class T) and Quranic lexicography (al-Raghib al-Asfahani, REF-T-010) reinforce careful semantic humility without claiming exhaustive mastery over metaphysical essence.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-010'],
      },
      {
        key: 'hidden_intentions',
        headingAr: 'حدود قراءة النوايا والأحكام على القلوب (S / I)',
        headingEn: 'Boundaries Against Reading Hidden Intentions (S / I)',
        epistemicTag: 'S',
        bodyAr:
          'لأن العمل في أساسه مرتبط بالنية الخفية التي لا يطّلع عليها إلا الله — كما في قوله صلى الله عليه وسلم: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ» (صحيح البخاري، رقم 1؛ وصحيح مسلم، رقم 1907) — فلا يملك مفسر ولا طبيب ولا داعية أن يجزم بدافع قلب شخص لم يبح به، ولا أن يصدر حكمًا قطعيًا على إيمان إنسان انطلاقًا من انفعاله أو نبرته أو مرضه. إن التفرقة بين «السلوك الظاهر القابل للوصف والنقاش» وبين «النية الباطنة الموكولة لله» أصل شرعي ونفسي يحفظ المجتمعات من الظن والإيذاء.',
        bodyEn:
          'Because action turns on inner intention known ultimately to God alone (Sahih al-Bukhari #1; Sahih Muslim #1907), neither scholar, clinician, nor preacher may claim certainty about unspoken hearts or issue verdicts on someone’s faith from facial expressions, distress, or illness. Separating observable conduct from hidden intent protects communities from suspicion and harm.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-I-001'],
      },
      {
        key: 'clinical_limits',
        headingAr: 'حدود القياس والتصنيف والتفسير العلمي (P)',
        headingEn: 'Limits of Clinical Classification & Scientific Models (P)',
        epistemicTag: 'P',
        bodyAr:
          'حتى في أدق أدوات الطب وعلم النفس الحديث، يظل القياس تقريبيًا وسياقيًا: فالمعايير الواردة في DSM-5-TR وICD-11 تصف مجموعات من الأعراض وشدتها وأثرها الوظيفي لمساعدة المختص على وضع خطة رعاية، لا لاختصار تاريخ إنسان كامل في اسم اضطراب. كما تبيّن فلسفة العلم أن النماذج التجريبية تتطور وتتعدل باستمرار، مما يجعل الجزم الأبدي بنتيجة استقصائية أولية خطأً علميًا لا يقل عن الجزم بظنون غير موثقة.',
        bodyEn:
          'Even in modern psychiatry and psychology, measurement remains probabilistic and contextual. DSM-5-TR and ICD-11 organize symptom clusters to guide care—not to collapse a person’s whole identity into a label. Philosophy of science likewise reminds investigators that empirical models remain open to refinement, making dogmatic claims from preliminary findings scientifically unsound.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-009'],
      },
      {
        key: 'mercy_protection',
        headingAr: 'كيف يحمي التواضع العلمي كرامة الإنسان؟ (I)',
        headingEn: 'How Epistemic Humility Protects Human Dignity (I)',
        epistemicTag: 'I',
        bodyAr:
          'تتلاقى ركائز موسوعة الزاهد الثلاث — الزهد، والفروسية، والرحمة — عند هذه النقطة الحساسة بالذات: فالزاهد يتحرر من وهم «الخبير الذي يعرف كل شيء»، والفارس يمتلك الشجاعة لمراجعة رأيه والاعتذار إذا أخطأ في حق إنسان، والرحيم يتوقف عن إصدار الأحكام القاطعة التي تكسر قلوب الضعفاء والمتعبين. فكلما قلّ التواضع العلمي كثر التسرع في التشخيص والاتهام، وكلما اتسع التواضع اتسعت دائرة الأمان والإنصاف.',
        bodyEn:
          'Zahed’s three ethical pillars converge precisely here: zuhd frees the mind from the illusion of knowing everything; chivalry grants the courage to revise judgments and apologize for mistakes; and mercy refuses harsh final verdicts that crush vulnerable hearts. Where humility shrinks, premature labeling and accusation multiply; where humility grows, safety and fairness expand.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'practice',
        headingAr: 'قواعد سلوكية يومية لتطبيق التواضع المعرفي',
        headingEn: 'Everyday Rules for Practicing Epistemic Humility',
        epistemicTag: 'I',
        bodyAr: 'تستخلص هذه الصفحة أربع قواعد عملية لكل قارئ وباحث ومربٍّ:',
        bodyEn: 'Four practical disciplines follow for every reader, educator, and researcher:',
        bulletsAr: [
          'صف السلوك ولا تحاكم النية: قل «هذا الموقف آلمني» بدل «أنت تريد إذلالي أو إيمانيًا أنت ضعيف».',
          'امتنع عن تشخيص الناس بلغة الإنترنت: لا تلقب كل خلاف بأنه «نرجسية» ولا كل حزن بأنه «اكتئاب سريري» أو «ضعف إيمان».',
          'توقف عند حدود تخصصك: أحِل ما يتجاوز معرفتك لطبيب نفسي أو فقيه أو مرشد مرخّص دون تردد.',
          'اقبل المساحات الرمادية والأسئلة المفتوحة: بعض الأجوبة تنضج بالتأمل والبحث، لا بالتعجل والقطع.',
        ],
        bulletsEn: [
          'Describe conduct rather than judging intent: speak to what occurred, not unspoken motives.',
          'Refrain from armchair internet diagnosing: do not label every disagreement "narcissism" or every sorrow "weak faith."',
          'Respect domain boundaries: refer questions beyond your competence to licensed clinicians or qualified jurists.',
          'Tolerate open questions: some insights mature through patient inquiry rather than hasty certainty.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الاعتراف بحدود المعرفة البشرية يعطل البحث العلمي أو التداوي.',
      'ادعاء القدرة على تشخيص أمراض القلوب أو الاضطرابات النفسية من ملامح الوجه أو نبرة الصوت وحدها.',
      'التعامل مع أي مصطلح تشخيصي كبطاقة هوية أبدية تُلغي كرامة الإنسان وقدرته على التحسن.',
    ],
    misconceptionsEn: [
      'Supposing epistemic humility discourages scientific inquiry or medical care.',
      'Claiming to diagnose either spiritual states or psychiatric disorders solely from tone or expression.',
      'Turning a clinical diagnosis into a permanent identity that erases dignity and hope for recovery.',
    ],
    faqsAr: [
      {
        q: 'ما الفرق بين الفهم المتأني للنفس وبين التدخل في النوايا؟',
        a: 'الفهم المتأني يلاحظ السلوك الظاهر والسياق ويستمع للشخص باحترام دون جزم؛ أما التدخل في النوايا فيدّعي معرفة ما لا يُرى من مقاصد القلب ويصدر عليه أحكامًا أخلاقية أو دينية قطعية.',
      },
      {
        q: 'إذا كانت المعرفة البشرية محدودة، فكيف نثق بالطب والعلاج النفسي؟',
        a: 'الحدود لا تعني العدمية أو الشك المطلق. فالمعرفة البشرية تبلغ درجات عالية من الموثوقية العملية عند تكرار التجارب واستيفاء شروط البحث، ونستثمرها بتواضع وشكر وأمانة دون تأليهها.',
      },
    ],
    faqsEn: [
      {
        q: 'What distinguishes thoughtful understanding from judging intentions?',
        a: 'Thoughtful understanding attends to observable conduct, context, and what a person actually shares; judging intentions claims certainty over invisible inner motives.',
      },
      {
        q: 'If human knowledge is limited, why trust medicine and psychotherapy?',
        a: 'Limits do not imply nihilism. Replicated empirical science achieves high practical reliability within its scope—to be used humbly and gratefully rather than absolutized.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002', 'REF-T-010', 'REF-P-001', 'REF-P-002', 'REF-P-009', 'REF-I-001'],
  },

  'M01.B01.C01.S01.A02': {
    articleId: 'M01.B01.C01.S01.A02',
    lastRevisedAt: '2026-12-23',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-23',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-006', 'WRK-007', 'WRK-008', 'WRK-009', 'WRK-010', 'WRK-012', 'WRK-014', 'WRK-015', 'WRK-017', 'WRK-018', 'WRK-019', 'WRK-020', 'WRK-021', 'WRK-022'],
    editorialNoteAr:
      'أُلِّف هذا المدخل في المرحلة السادسة ليكتمل به الكتاب الأول (M01.B01: 7/7). أُخضع للمراجعة التحريرية الداخلية المستقلة الثانية وتُفصل فيه بدقة مراحل التراث الإسلامي عن نشأة علم النفس التجريبي الغربي الحديث، دون إسقاط مصطلحات القرن العشرين على نصوص القرون الهجرية الأولى.',
    editorialNoteEn:
      'Authored in Phase 6 to complete Book M01.B01 (7/7). Passed the independent second internal editorial review, strictly distinguishing the history of studying the self in Islamic civilization from modern Western experimental psychology without anachronistic projection.',
    reviewNoteAr:
      'منشور داخليًا داخل الموسوعة بعد اجتياز دورة التحقق التحريري الداخلي (16 خطوة) والمراجعة الداخلية الثانية. لم تبدأ المراجعة التاريخية أو الشرعية أو التوثيقية البشرية المتخصصة بعد.',
    reviewNoteEn:
      'Internally published after completing the 16-step internal editorial cycle and independent second internal review. Human historical, Sharia, and documentation specialist reviews have not started yet.',
    secondReviewSummaryAr:
      'تم تدقيق التسلسل الزمني وتواريخ وفيات الأعلام، والتحقق من عدم استخدام سجل المظلة REF-T-006، وفصل المحاسبي/البلخي/الرازي/ابن سينا/ابن حزم/ابن الجوزي/ابن تيمية/ابن القيم/ابن خلدون عن تاريخ مختبر لايبزيغ (1879).',
    secondReviewSummaryEn:
      'Verified chronological order and death dates, confirmed standalone REF-T-007/REF-T-008 usage (no legacy REF-T-006), and separated classical Islamic scholarship from the 1879 Leipzig experimental milestone.',
    secondReviewFixesAr: [
      'توثيق حالة حسم طبعات المحاسبي وابن حزم وابن سينا بوصفها «تحتاج إلى مطابقة طبعة واحدة وصفحات» دون إخفاء النقص.',
      'حذف أي مطابقة حرفية بين أوصاف البلخي الكلاسيكية وبين فئات DSM-5-TR المعاصرة.',
      'إضافة ابن الجوزي (ت 597 هـ) وابن تيمية (ت 728 هـ) لضمان عدم اختزال التراث في قائمة ضيقة.',
    ],
    secondReviewFixesEn: [
      'Transparently flagged single-edition locking needs for al-Muhasibi, Ibn Hazm, and Ibn Sina.',
      'Removed literal conflation between al-Balkhi’s classical descriptions and DSM-5-TR diagnostic labels.',
      'Added Ibn al-Jawzi (d. 597 AH) and Ibn Taymiyya (d. 728 AH) to avoid reducing Islamic heritage to a narrow list.',
    ],
    openVerificationItemsAr: [
      'حسم طبعة مرجعية واحدة وسنتها وأرقام صفحاتها لكتب المحاسبي (الرعاية)، وابن حزم (الأخلاق والسير)، وابن سينا (1959 أو 1975).',
      'التخريج الحديثي المستقل لأي حديث يُنقل مستقبلًا من «إحياء علوم الدين» أو «ذم الهوى» أو كتب ابن القيم.',
      'مراجعة تاريخية وشرعية بشرية متخصصة.',
    ],
    openVerificationItemsEn: [
      'Lock a single print edition and page numbers for al-Muhasibi, Ibn Hazm, and Ibn Sina (1959 vs. 1975).',
      'Independent Hadith grading before citing any narration embedded inside Ihya, Dhamm al-Hawa, or Ibn al-Qayyim’s works.',
      'Human historical and Sharia specialist review.',
    ],
    sections: [
      {
        key: 'intro',
        headingAr: 'تمهيد: قراءة التاريخ بعين الإنصاف لا بعين المبالغة',
        headingEn: 'Introduction: Reading History Fairly, Not Triumphantly',
        epistemicTag: 'I',
        bodyAr:
          'يتأرجح عرض تاريخ دراسة النفس في الثقافة الإسلامية المعاصرة كثيرًا بين طرفين غير علميين: طرفٌ يبدأ تاريخ علم النفس كله من مختبر فيلهلم فونت في لايبزيغ عام 1879 م وكأن قرونًا طويلة من التأمل والتصنيف والمداواة لم تقع، وطرفٌ آخر يسقط مصطلحات الطب النفسي الحديث ومناهج القياس الإحصائي على نصوص كلاسيكية فيدّعي أن كل نظرية معاصرة كانت «مكتملة» في القرن الثالث الهجري. تعتمد موسوعة الزاهد مسارًا ثالثًا أكثر أمانة: توثيق المسار الزمني الحقيقي لتأليف المسلمين في النفس والسلوك في سياقه التاريخي، مع الفصل التام بينه وبين نشأة علم النفس التجريبي الغربي الحديث.',
        bodyEn:
          'Popular accounts of the history of studying the self often swing between two distortions: starting psychology abruptly with Wilhelm Wundt’s 1879 Leipzig lab as if centuries of earlier inquiry never occurred, or projecting modern psychiatric classifications and statistical methods anachronistically onto classical Arabic texts. Zahed takes a disciplined third path: tracing Islamic civilization’s real historical writings on the self within their own intellectual context while keeping them clearly distinct from modern Western experimental psychology.',
        citationIds: ['REF-I-001', 'REF-P-007', 'REF-P-010'],
      },
      {
        key: 'foundations',
        headingAr: 'البذور التأسيسية: الوحي واللغة وتجربة السيرة (Q / S)',
        headingEn: 'Foundational Seeds: Revelation, Language & Early Practice (Q / S)',
        epistemicTag: 'Q',
        bodyAr:
          'قبل أن تنشأ الرسائل المصنّفة المستقلة، وجّه القرآن الكريم أنظار المسلمين إلى مراقبة الذات والتأمل في آيات الأنفس والآفاق: ﴿سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ﴾ (سورة فصلت: 53)، ووضع مفردات مركزية مثل النفس والروح والقلب والعقل والفطرة والسكينة والهوى والتزكية. وجاءت السنة النبوية الصحيحة لتُرسّخ الاهتمام بالنية والمحاسبة والتوازن بين حقوق البدن والنفس والأسرة (صحيح البخاري، رقم 1 ورقم 1968؛ صحيح مسلم، رقم 1907). هذه الأصول كانت المنطلق القيمي، وليست كتابًا مدرسيًا في المنهج التجريبي.',
        bodyEn:
          'Before specialized treatises appeared, the Quran directed reflection toward both horizons and human inner life (Surah Fussilat, 41:53) and introduced core vocabulary such as nafs, ruh, qalb, aql, fitra, sakina, hawa, and tazkiya. Authentic Sunnah reinforced intention, balance between duties toward body, family, and worship, and practical care (Sahih al-Bukhari #1, #1968; Sahih Muslim #1907). These formed moral and conceptual roots rather than a modern experimental textbook.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'early_moral_medical',
        headingAr: 'القرنان الثالث والرابع الهجريان: المحاسبة والطب الروحاني والوقائي (T)',
        headingEn: '3rd–4th Centuries AH: Introspection, Moral Medicine & Prevention (T)',
        epistemicTag: 'T',
        bodyAr:
          'شهد هذا الطور ثلاث محطات متمايزة منهجيًا لا ينبغي دمجها في قالب واحد: (1) مسار التزكية وتحليل الدوافع الباطنة مع الحارث بن أسد المحاسبي (ت 243 هـ) في «الرعاية لحقوق الله»، حيث حلّل خداع النفس، والرياء، وحيل الهوى عبر مراقبة داخلية دقيقة [حسم طبعة واحدة وصفحاتها لا يزال قيد المطابقة]. (2) مسار الطب الأخلاقي مع أبي بكر محمد بن زكريا الرازي (ت نحو 313 هـ) في «الطب الروحاني»، الذي عالج ضبط الغضب والحسد والهم بآليات عقلية وتدريبية (مع قراءة نقدية تفصل ملاحظاته الطبية-الأخلاقية عن مواقفه الفلسفية المغايرة للعقيدة الإسلامية). (3) مسار الصحة النفسية الوقائية مع أبي زيد البلخي (ت 322 هـ) في «مصالح الأبدان والأنفس»، الذي أفرد قسمًا مستقلًا لأنفس البشر وميّز بين العوارض البدنية والأعراض النفسية كالفزع والغضب والحزن والوسواس، مقدمًا ما يُعدّ في تاريخ الفكر الطبي سبقًا منهجيًا لافتًا دون أن يكون مطابقًا حرفيًا لأنظمة التشخيص المعاصرة.',
        bodyEn:
          'This early classical period produced three distinct streams: (1) introspective moral psychology in al-Harith al-Muhasibi’s (d. 243 AH) al-Riaya li-Huquq Allah [single print edition lock pending]; (2) rational-ethical therapy in Abu Bakr al-Razi’s (d. c. 313 AH) al-Tibb al-Ruhani, read critically while distinguishing medical-ethical insights from controversial philosophical positions; and (3) preventive mental health in Abu Zayd al-Balkhi’s (d. 322 AH) Masalih al-Abdan wa al-Anfus, dedicating a distinct treatise to emotional distress—sadness, anger, panic, and intrusive thoughts—without claiming literal equivalence to modern DSM criteria.',
        citationIds: ['REF-T-001', 'REF-T-012', 'REF-T-002'],
      },
      {
        key: 'philosophical_ethical',
        headingAr: 'القرن الخامس الهجري: الفلسفة الأخلاقية وقوى الإدراك والملاحظة السلوكية (T)',
        headingEn: '5th Century AH: Virtue Ethics, Faculties of Perception & Reflection (T)',
        epistemicTag: 'T',
        bodyAr:
          'اتسع النظر في القرن الخامس الهجري عبر ثلاثة مناهج كبرى: منهج تهذيب الأخلاق وتشكيل العادات عند ابن مسكويه (ت 421 هـ) في «تهذيب الأخلاق وتطهير الأعراق»، حيث درس علاقة الطبع بالعادة والتربية الاجتماعية. ومنهج فلسفة النفس والإدراك عند ابن سينا (ت 428 هـ) في «كتاب النفس» من موسوعة «الشفاء»، الذي قدّم تصنيفًا منظمًا للقوى الحسية والباطنة (كالخيال والوهم والذاكرة)، ويُقرأ هذا التصنيف تاريخيًا ضمن فلسفة العقل الكلاسيكية لا كبديل عن علوم الأعصاب المعاصرة [تثبيت أحد إصدارَي القاهرة 1959/1975 وصفحاته قيد الاستكمال]. ومنهج الملاحظة السلوكية الحادة في «الأخلاق والسير في مداواة النفوس» لابن حزم الأندلسي (ت 456 هـ)، حيث رصد أسباب القلق والهم والكبر والحسد وتقويمها بالتأمل والصدق [تثبيت طبعة واحدة وصفحاتها قيد الاستكمال].',
        bodyEn:
          'The 5th century AH widened inquiry through three major lenses: virtue cultivation and habituation in Ibn Miskawayh’s (d. 421 AH) Tahdhib al-Akhlaq; systematic faculty psychology and internal senses in Ibn Sina’s (d. 428 AH) Kitab al-Nafs within al-Shifa [Cairo 1959 vs. 1975 edition lock pending]; and acute behavioral observation on anxiety, pride, and envy in Ibn Hazm’s (d. 456 AH) al-Akhlaq wa al-Siyar [single edition lock pending]. Each is read historically rather than as modern neuroscience or scripture.',
        citationIds: ['REF-T-003', 'REF-T-013', 'REF-T-004'],
      },
      {
        key: 'synthesis_tazkiya',
        headingAr: 'القرون السادس إلى الثامن الهجرية: التزكية وأمراض القلوب وضبط الهوى (T)',
        headingEn: '6th–8th Centuries AH: Heart Psychology, Desire & Spiritual Ailments (T)',
        epistemicTag: 'T',
        bodyAr:
          'بلغ التأليف الإسلامي في تحليل القلب والسلوك ذروته التركيبية في هذه الحقبة عبر أعلام متعددين لا يُختزلون في اسم واحد: صاغ أبو حامد الغزالي (ت 505 هـ) بناءً واسعًا لـ«عجائب القلب» والمهلكات والمنجيات في «إحياء علوم الدين» (مع التنبيه المنهجي الملزم بعدم نقل أي حديث من الإحياء دون تخريج مستقل). وقدّم أبو الفرج ابن الجوزي (ت 597 هـ) معالجة نفسية-أخلاقية بالغة الواقعية لتقلبات الخواطر وضبط الهوى في «ذم الهوى» و«صيد الخاطر». وحرّر تقي الدين ابن تيمية (ت 728 هـ) مباحث عميقة في أمراض القلوب والشبهات والشهوات والعلاقة بين العقل الصحيح والنقل الثابت في «مجموع الفتاوى» ورسالة «أمراض القلوب وشفاؤها». ثم فصّل تلميذه ابن قيم الجوزية (ت 751 هـ) آليات الوسوسة ومنازل القلب والفرق بين الروح والنفس في أعمال مستقلة موثّقة منفردة: «إغاثة اللهفان» (REF-T-007)، و«مدارج السالكين» (REF-T-008)، و«كتاب الروح» (REF-T-019).',
        bodyEn:
          'Classical integration of inner analysis reached remarkable breadth across multiple scholars: Abu Hamid al-Ghazali’s (d. 505 AH) Ihya Ulum al-Din (with mandatory independent Hadith grading for every embedded narration); Ibn al-Jawzi’s (d. 597 AH) realistic reflections on fleeting thoughts and impulse restraint in Dhamm al-Hawa and Sayd al-Khatir; Ibn Taymiyya’s (d. 728 AH) analyses of heart ailments, desire, doubt, and reason-revelation coherence in Majmu al-Fatawa and Amrad al-Qulub; and Ibn al-Qayyim’s (d. 751 AH) standalone works on intrusive thoughts, spiritual stations, and ruh/nafs: Ighathat al-Lahfan (REF-T-007), Madarij al-Salikin (REF-T-008), and Kitab al-Ruh (REF-T-019).',
        citationIds: ['REF-T-005', 'REF-T-015', 'REF-T-016', 'REF-T-017', 'REF-T-018', 'REF-T-007', 'REF-T-008', 'REF-T-019'],
      },
      {
        key: 'social_dimension',
        headingAr: 'البعد الاجتماعي والتربوي: مقدمة ابن خلدون (ت 808 هـ) (T)',
        headingEn: 'The Social & Educational Turn: Ibn Khaldun’s Muqaddimah (T)',
        epistemicTag: 'T',
        bodyAr:
          'نقل عبد الرحمن بن خلدون (ت 808 هـ) دراسة الإنسان في «مقدمة ابن خلدون» من حيّز الفرد المنعزل إلى أفق العمران البشري والبيئة الاجتماعية؛ فأوضح كيف تُشكّل العصبية والتربية واكتساب الملكات والعادات طبائع الأفراد والمجتمعات، وحذّر من أثر القسوة والعنف في التعليم على نفسية المتعلم وشجاعته وصدقه. وتُبرز هذه المحطة أن التراث الإسلامي لم يحصر النفس في الزهد الفردي، بل ربطها بالبنية الاجتماعية والسياسية والتربوية.',
        bodyEn:
          'Ibn Khaldun (d. 808 AH) expanded inquiry beyond the solitary self to social civilization (umran) in the Muqaddimah—analyzing how environment, cohesion, habituation, and gentle versus harsh pedagogy shape human character and moral courage. His work proves Islamic heritage linked psychology directly to society and education.',
        citationIds: ['REF-T-014'],
      },
      {
        key: 'modern_separation',
        headingAr: 'فصل منهجي: نشأة علم النفس التجريبي الغربي الحديث (P)',
        headingEn: 'Methodological Separation: Rise of Modern Western Psychology (P)',
        epistemicTag: 'P',
        bodyAr:
          'في المقابل، يروي تاريخ علم النفس الحديث (كما توثقه مراجع مثل شولتز وشولتز، REF-P-007) مسارًا مؤسسيًا ومخبريًا متميزًا بدأ يتشكل في أوروبا وأمريكا الشمالية في النصف الثاني من القرن التاسع عشر: نشر فيلهلم فونت كتاب «أسس علم النفس الفسيولوجي» عام 1874 م وأسس أول مختبر مستقل لعلم النفس التجريبي في لايبزيغ عام 1879 م، ونشر ويليام جيمس «مبادئ علم النفس» عام 1890 م، وتتابعت بعدها مدارس التحليل النفسي والسلوكية والمعرفية والإنسانية وعلوم الأعصاب المعرفية. ويهدف هذا الفصل الزمني والمنهجي في الموسوعة إلى إنصاف كل تقليد معرفي بأدواته: فالتراث الإسلامي قدّم ثراءً هائلًا في الأخلاق والملاحظة الذاتية والمعنى والتربية، بينما قدّم العلم الحديث طفرة مؤسسية في التجريب المضبوط والقياس الإحصائي والتصنيف السريري.',
        bodyEn:
          'By contrast, the history of modern psychology (as surveyed in Schultz & Schultz, REF-P-007) traces an institutional, laboratory-based trajectory emerging in late 19th-century Europe and North America: Wilhelm Wundt’s Principles of Physiological Psychology (1874) and 1879 Leipzig lab, William James’s The Principles of Psychology (1890), followed by psychoanalysis, behaviorism, cognitive, humanistic, and neuroscientific schools. Keeping these two histories distinct honors each tradition accurately: classical Islamic scholarship excelled in moral psychology, meaning, and introspective insight; modern psychology built systematic experimental controls, psychometrics, and clinical classification.',
        citationIds: ['REF-P-007', 'REF-P-010', 'REF-P-011'],
      },
    ],
    misconceptionsAr: [
      'الزعم بأن دراسة النفس بدأت فجأة عام 1879 م دون أي جذور حضارية أو معرفية سابقة.',
      'الزعم المقابل بأن العلماء المسلمين أنجزوا جميع أدوات علم النفس التجريبي والسريري الحديث سلفًا.',
      'اختزال التراث الإسلامي النفسي في كتاب واحد أو عالم واحد دون إبراز تنوع المدارس (التزكية، الطب، الفلسفة، الأخلاق، العمران).',
      'نقل الأحاديث الواردة في كتب التزكية التاريخية دون تخريج مستقل من دواوين السنة المعتمدة.',
    ],
    misconceptionsEn: [
      'Claiming inquiry into the human mind began abruptly in 1879 with no prior intellectual history.',
      'Overclaiming that classical Muslim scholars already completed modern experimental and clinical psychology.',
      'Reducing Islamic psychological heritage to a single scholar instead of recognizing its diverse schools.',
      'Citing narrations embedded in classical spiritual books without independent canonical authentication.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد أبو زيد البلخي أو ابن سينا «طبيبًا نفسيًا» بالمعنى المعاصر؟',
        a: 'لا ينبغي إسقاط التراخيص أو المسميات المهنية الحديثة عليهما حرفيًا. الأصح تاريخيًا وصف البلخي برائد في الطب الوقائي والعناية بالصحة النفسية والتفريق بين الأعراض البدنية والنفسية، ووصف ابن سينا بطبيب وفيلسوف حلّل قوى الإدراك والنفس وفق إطار عصره.',
      },
      {
        q: 'لماذا تفصل الموسوعة بين تاريخ التراث الإسلامي وتاريخ علم النفس الحديث؟',
        a: 'لأن أدوات البحث والسياق المؤسسي والأسئلة الفلسفية تختلف بين التقليدين. الفصل الواضح يمنع الإسقاط التاريخي ويُمكّننا من مقارنة منصفة ومثمرة بينهما.',
      },
      {
        q: 'ما الطبعات التي لا تزال تحتاج إلى حسم نهائي ومطابقة صفحات في هذا المدخل؟',
        a: 'يلزم حسم طبعة وسنة مرجعية واحدة لكتب: المحاسبي (الرعاية لحقوق الله)، وابن حزم (الأخلاق والسير)، وابن سينا (كتاب النفس — حسم إصدار 1959 أو 1975)، وابن الجوزي (صيد الخاطر)، قبل أي اقتباس نصي حرفي برقم صفحة.',
      },
    ],
    faqsEn: [
      {
        q: 'Were al-Balkhi or Ibn Sina "psychiatrists" in the modern licensed sense?',
        a: 'Avoid anachronistic modern titles. Historically, al-Balkhi pioneered preventive mental care and distinguishing somatic from emotional distress, while Ibn Sina analyzed mind and perception as a physician-philosopher within medieval paradigms.',
      },
      {
        q: 'Why separate Islamic heritage history from modern Western psychology history?',
        a: 'Because their institutional contexts, methods, and philosophical premises differ. Separating them prevents anachronism and allows fair comparative synthesis.',
      },
      {
        q: 'Which editions in this entry still need final single-edition locking and print pagination?',
        a: 'Al-Muhasibi (al-Riaya), Ibn Hazm (al-Akhlaq wa al-Siyar), Ibn Sina (Kitab al-Nafs: 1959 vs. 1975), and Ibn al-Jawzi (Sayd al-Khatir) still require direct copy inspection prior to verbatim page citations.',
      },
    ],
    refIds: [
      'REF-Q-001',
      'REF-S-001',
      'REF-S-002',
      'REF-T-001',
      'REF-T-002',
      'REF-T-003',
      'REF-T-004',
      'REF-T-005',
      'REF-T-007',
      'REF-T-008',
      'REF-T-012',
      'REF-T-013',
      'REF-T-014',
      'REF-T-015',
      'REF-T-016',
      'REF-T-017',
      'REF-T-018',
      'REF-T-019',
      'REF-P-007',
      'REF-P-010',
      'REF-P-011',
      'REF-I-001',
    ],
  },
};

