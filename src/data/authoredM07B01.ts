import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 31 — Volume VII, Book 1 (M07.B01): الرجل والمرأة (Men & Women)
 * 7/7 internally published after completing the official 16-step internal cycle.
 *
 * Immutable live structure verified from project files (BOOK_BY_ID['M07.B01']):
 *   Part 1: الباب الأول: الشراكة الزوجية وبناء العلاقة
 *   Chapter 1 (M07.B01.C01.S01 — 7 entries):
 *     - M07.B01.C01.S01.A01 — الخصائص والاحتياجات النفسية (Psychological Needs) [standard]
 *     - M07.B01.C01.S01.A02 — الفروق الفردية (Individual Variation) [standard]
 *     - M07.B01.C01.S01.A03 — التواصل (Communication) [standard]
 *     - M07.B01.C01.S01.A04 — الاحترام المتبادل (Mutual Respect) [standard]
 *     - M07.B01.C01.S01.A05 — الحقوق والواجبات (Rights & Responsibilities) [elevated]
 *     - M07.B01.C01.S01.A06 — التصورات الخاطئة عن الجنسين (Common Myths About Gender) [elevated]
 *     - M07.B01.C01.S01.A07 — التعامل مع الاختلاف (Navigating Difference) [standard]
 *
 * Editorial, epistemic & honesty invariants:
 *   - Pure Arabic prose (zero Latin letters, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic characters, zero raw IDs/epistemic tags).
 *   - Strict citationIds ⊆ refIds ⊆ REFERENCES_DB; zero REF-T-006; zero uncited extra refs.
 *   - Distinct Q / S / T / P / E / I epistemic layers; preserves scholarly diversity.
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M07_B01: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 1. M07.B01.C01.S01.A01 — الخصائص والاحتياجات النفسية
  // ---------------------------------------------------------------------------
  'M07.B01.C01.S01.A01': {
    articleId: 'M07.B01.C01.S01.A01',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-032', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والثلاثين (افتتاح المجلد السابع — علم النفس الأسري والزوجي): يرصد الاحتياجات النفسية الإنسانية المشتركة بين الرجل والمرأة كالأمان والمودة والتقدير والاستقرار العاطفي دون افتعال ثنائيات حادة أو قوالب جاهزة.',
    editorialNoteEn:
      'Phase 31 authoring (opening Volume VII — Family & Marital Psychology): examines shared human psychological needs across men and women—safety, affection, respect, and emotional stability—without caricaturing either sex into rigid templates.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, psychological, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة بشرية في علم النفس الأسري للتأكد من دقة توظيف مفاهيم التعلق في علاقات الراشدين دون تعميمات سريرية',
      'مطابقة طبعات التفسير ومصنفات التعلق الجزئية التحقق قبل أي اعتماد نهائي',
    ],
    openVerificationItemsEn: [
      'Human family-psychology review confirming accurate phrasing of attachment concepts in adult relationships',
      'Physical-edition check for partially verified tafsir and attachment references prior to final certification',
    ],
    sections: [
      {
        key: 'shared_human_core',
        headingAr: 'المشترك الإنساني في الاحتياجات النفسية قبل الحديث عن الفروق',
        headingEn: 'The Shared Human Core Before Gender Comparisons',
        epistemicTag: 'Q',
        bodyAr:
          'يبدأ التصور القرآني للعلاقة بين الرجل والمرأة من أصل إنساني جامع لا من جبهتين متنافرتين؛ إذ يصف العلاقة الزوجية والأسرية بمعاني السكن والمودة والرحمة (سورة الروم: 21)، ويجعل التكليف الأخلاقي والصلاح الإنساني معيارًا مشتركًا للذكر والأنثى على سواء (سورة النحل: 97). ويعني ذلك أن الحاجة إلى الطمأنينة النفسية، والشعور بالقيمة، والأمان من الإهانة والغدر، والانتماء إلى علاقة صادقة هي حاجات بشرية أساسية لا تنفرد بها فئة دون أخرى.\n\nوقد يُخطئ الخطاب الشعبي حين يختزل احتياج المرأة في العاطفة وحدها، واحتياج الرجل في المكانة أو الإنجاز وحده؛ فمثل هذا الاختزال يُشعر كثيرًا من الرجال بالذنب عند حاجتهم إلى الرحمة والمواساة، ويُشعر كثيرًا من النساء بالتجاهل عند حاجتهن إلى التقدير العقلي والاستقلال الكريم.',
        bodyEn:
          'The Quran frames the bond between men and women around a shared human foundation rather than opposing camps. Marital life is described through tranquility, affection, and mercy (Surah al-Rum, 30:21), while moral accountability and spiritual dignity apply equally to male and female alike (Surah al-Nahl, 16:97). Feeling safe, valued, respected, and sheltered from betrayal are core human needs rather than exclusive traits of one sex.\n\nPopular advice often oversimplifies these needs—reducing women to emotion alone and men to status or achievement alone. Such caricatures discourage men from naming their need for tenderness and empathy, while leaving women’s need for intellectual respect and dignified agency overlooked.',
        bulletsAr: [
          'الأمان النفسي والجسدي أساس كل ألفة مستقرة ولا يُستبدل بالمظاهر أو الهدايا.',
          'التقدير الصادق يشمل الاعتراف بالجهد اليومي وبالمشاعر وبالرأي معًا.',
          'المودة والرحمة تشترطان الاستمرارية في اليسر والعسر لا لحظات الحماس العابر.',
        ],
        bulletsEn: [
          'Emotional and physical safety form the bedrock of intimacy and cannot be bought with gifts.',
          'Genuine appreciation honors daily effort, inner feelings, and thoughtful judgment alike.',
          'Affection and mercy require consistency across ordinary stress, not only festive moments.',
        ],
        citationIds: ['REF-Q-001', 'REF-Q-002'],
      },
      {
        key: 'attachment_and_empirical_nuance',
        headingAr: 'قراءة الاحتياجات العاطفية في ضوء أبحاث التعلق والفروق',
        headingEn: 'Reading Emotional Needs Through Attachment & Similarity Research',
        epistemicTag: 'P',
        bodyAr:
          'تُبيّن أطر التعلق التي أسّسها بولبي، رغم كون كثير من بياناتها الأولى مرتبطًا بعلاقة الطفل بمقدم الرعاية، أن الحاجة إلى وجود شخص موثوق يستجيب عند الشدة تستمر بصور ناضجة طوال حياة الإنسان. غير أن التعبير عن هذه الحاجة قد يختلف باختلاف التنشئة والخبرة السابقة ومستوى الأمان داخل البيت؛ فالبعض يميل إلى طلب القرب مباشرة، بينما يلجأ آخرون إلى الصمت أو الانسحاب خشية الرفض أو الاستخفاف.\n\nوتؤكد مراجعة هايد للتحليلات التلوية حول فرضية التشابه بين الجنسين أن التشابه يفوق الفروق في طائفة واسعة من السمات والحاجات النفسية، مع بقاء فروق متوسطة أو سياقية في جوانب محددة لا يجوز تضخيمها لتحكم على كل فرد بعينه. ومن ثم يقتضي الإنصاف العلمي فهم الشخص الحي أمامنا لا التعامل مع صورة نمطية متخيلة.',
        bodyEn:
          'Attachment research pioneered by Bowlby—while originally grounded in infant-caregiver bonding—shows that the longing for a reliable, responsive partner persists in mature forms throughout adulthood. What differs sharply is not whether people need reassurance, but how upbringing and past wounds shape the way they express it: some reach outward directly, while others withdraw behind silence to avoid rejection or ridicule.\n\nHyde’s meta-analytic synthesis on the gender similarities hypothesis further demonstrates that men and women resemble each other on the vast majority of psychological variables, with smaller or context-dependent differences that should never be stretched to prejudge individuals. Fair understanding therefore begins with the real person in front of us rather than a generic chart.',
        citationIds: ['REF-E-001', 'REF-P-029'],
      },
      {
        key: 'zahed_ethical_integration',
        headingAr: 'الميزان الأخلاقي لتلبية الاحتياجات في موسوعة الزاهد',
        headingEn: 'Balancing Needs Without Exploitation or Self-Erasure',
        epistemicTag: 'I',
        bodyAr:
          'في منهج موسوعة الزاهد، تلبية الاحتياجات النفسية داخل العلاقة لا تعني الذوبان الكامل أو التنازل عن الكرامة، ولا تعني التمركز الأناني الذي يجعل الطرف الآخر أداة لإرضاء الرغبات. بل تقوم الشراكة السوية على الجمع بين الرحمة والعدل، والصدق في الإفصاح عن الحاجة، والقدرة على قبول كلمة التوقف أو الحاجة إلى الراحة دون تحويلها إلى اتهام أو جحود. وحين تتعثر الأسرة في تلبية هذه الاحتياجات بسبب ضغوط مزمنة أو جروح نفسية قديمة، يصبح طلب الإرشاد الأسري أو النفسي المتخصص خطوة ناضجة لا عيب فيها.',
        bodyEn:
          'Within the Zahed framework, honoring psychological needs avoids two opposite extremes: erasing one’s dignity to keep peace, and selfishly treating a partner as an emotional service desk. Mature partnership pairs mercy with fairness, clear requests with respectful boundaries, and patience with accountability. When chronic distress or older wounds repeatedly block safety, seeking qualified family or psychological care is a responsible sign of stewardship rather than failure.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الرجل السوي لا يحتاج إلى الاحتواء العاطفي أو كلمات التقدير والدعم.',
      'حصر احتياج المرأة في المديح العاطفي مع تجاهل حاجتها إلى الأمان المالي والاحترام العقلي والمشاركة في القرار.',
    ],
    misconceptionsEn: [
      'Assuming a healthy man neither needs emotional comfort nor appreciates spoken warmth and support.',
      'Reducing women’s needs to romantic praise while ignoring financial security, intellectual respect, and voice in decisions.',
    ],
    faqsAr: [
      {
        q: 'هل تختلف طريقة التعبير عن الاحتياج النفسي باختلاف الثقافة والتربية؟',
        a: 'نعم؛ فقد تتساوى الحاجة إلى الأمان والاحترام بينما تدفع التربية بعض الأشخاص إلى كبت التعبير الصريح أو الاكتفاء بالإيماءات العملية كالخدمة والإنفاق. الوعي بهذه اللغة المختلفة يمنع سوء الظن السريع.',
      },
      {
        q: 'كيف يعبّر الإنسان عن احتياجه دون أن يبدو مُلحًّا أو اتهاميًا؟',
        a: 'يُفضّل التحدث بصيغة المتكلم الواضح وتحديد سلوك واقعي ملموس يبعث على الطمأنينة، مع فتح باب الحوار للطرف الآخر لشرح طاقته وظروفه بدل إصدار أحكام عامة على شخصيته.',
      },
    ],
    faqsEn: [
      {
        q: 'Does upbringing change how people express the same emotional need?',
        a: 'Yes. The underlying need for safety and respect is shared, yet culture and family habits teach some people to speak directly and others to show care mainly through quiet practical service.',
      },
      {
        q: 'How can someone state a psychological need without sounding accusing?',
        a: 'Frame the request around your own experience and a concrete, doable gesture while inviting the other person to share their real capacity instead of attacking their character.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-E-001', 'REF-P-029', 'REF-P-008', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 2. M07.B01.C01.S01.A02 — الفروق الفردية
  // ---------------------------------------------------------------------------
  'M07.B01.C01.S01.A02': {
    articleId: 'M07.B01.C01.S01.A02',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والثلاثين: يوضح الفرق المنهجي بين «متوسط المجموعة الإحصائي» و«الفرد الواقعي»، ويحذر من إساءة استخدام الإحصاءات في التنميط القاسي على الرجال أو النساء.',
    editorialNoteEn:
      'Phase 31 authoring: distinguishes statistical group averages from real individual persons and cautions against turning research trends into rigid gender stereotypes.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الإحصائية والنفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human statistical, psychological, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة بشرية في مناهج البحث والإحصاء للتحقق من تبسيط مفاهيم التداخل التوزيعي وحجم الأثر بدقة دون إخلال',
      'مطابقة طبعة مقدمة ابن خلدون الجزئية التحقق إن استُدعيت نصوصها التفصيلية لاحقًا',
    ],
    openVerificationItemsEn: [
      'Human research-methodology review confirming accurate plain-language framing of distribution overlap and effect size',
      'Physical-edition check of Ibn Khaldun’s Muqaddimah before quoting specific page passages',
    ],
    sections: [
      {
        key: 'averages_vs_individuals',
        headingAr: 'الفرق المنهجي بين المتوسط الإحصائي والإنسان الفرد',
        headingEn: 'Why Group Averages Never Define a Single Person',
        epistemicTag: 'P',
        bodyAr:
          'من أكثر الأخطاء شيوعًا في فهم علم النفس الخلط بين «الفرق في متوسط مجموعتين كبيرتين» وبين «وجود فرق حتمي بين كل رجل وكل امرأة». فعندما ترصد دراسة علمية تباينًا صغيرًا أو متوسطًا بين متوسطَي الجنسين في سمة ما، فإن منحنيَي التوزيع يبقيان متداخلين بدرجة كبيرة؛ أي إن التنوع بين الأفراد داخل المجموعة الواحدة غالبًا ما يكون أوسع بكثير من المسافة بين متوسط المجموعتين.\n\nوتؤكد مراجعة هايد للتحليلات التلوية أن عددًا كبيرًا من الفروق المُشاعة في الثقافة اليومية يقع في نطاق الفروق الصغيرة أو القريبة من الصفر، مع بقاء بعض الفروق السياقية أو البدنية التي تتفاوت في حجمها واتجاهها باختلاف العمر والثقافة والمنهج البحثي. أما القاعدة المنهجية التي تفرضها مناهج البحث السلوكي فهي أن التنبؤ بسلوك فرد بعينه انطلاقًا من متوسط المجموعة وحده خطأ استدلالي واضح.',
        bodyEn:
          'One of the most frequent errors in public discussions of psychology is confusing a mean difference between two large populations with a fixed rule separating every individual man from every individual woman. Even when a study detects a modest average shift between sexes, the two bell curves still overlap substantially—meaning variation within men and within women typically dwarfs the gap between their averages.\n\nHyde’s meta-analytic review highlights that many widely repeated claims reflect small or near-zero effect sizes, though certain specific or context-shaped differences do emerge across life stages and measurement tools. Behavioral research methodology is unambiguous on this point: inferring one person’s personality solely from a group average is a textbook ecological fallacy.',
        bulletsAr: [
          'المتوسط يصف اتجاهًا عامًا في عينة كبيرة ولا يصوغ حكمًا على شخص واحد.',
          'التفاوت داخل الرجال أنفسهم وداخل النساء أنفسهن أوسع مما تصوره القوالب الجاهزة.',
          'السياق الاجتماعي والتربوي والاقتصادي يُعيد تشكيل كثير من الفروق السلوكية.',
        ],
        bulletsEn: [
          'A mean describes a broad sample trend, never a verdict on an individual human being.',
          'Spread within each sex is far wider than rigid cultural caricatures suggest.',
          'Social norms, schooling, and economic roles reshape many observed behavioral gaps.',
        ],
        citationIds: ['REF-P-029', 'REF-P-006'],
      },
      {
        key: 'temperament_and_environment',
        headingAr: 'تفاعل الطباع الفطرية مع البيئة والتنشئة',
        headingEn: 'How Temperament Interacts With Culture and Upbringing',
        epistemicTag: 'T',
        bodyAr:
          'أدرك التراث الاجتماعي الإسلامي مبكرًا أثر البيئة والعادة والعمران في تشكيل الطباع والسلوكيات؛ فقد أوضح ابن خلدون في مقدمته كيف تصنع التربية والمعاش والعرف أنماطًا مختلفة من الاستعداد والخشونة أو اللين والمبادرة عبر المجتمعات والأجيال، محذرًا من نسب كل صفة مكتسبة إلى الطبيعة الثابتة وحدها.\n\nوعند جمع هذه الملاحظة التاريخية مع الرؤية البحثية الحديثة، يتضح أن شخصية الفرد حصيلة تفاعل مركب بين استعدادات وراثية ومزاجية، وبيئة أسرية، وتوقعات اجتماعية، وخيارات أخلاقية راشدة؛ ولذلك يظهر رجل شديد الهدوء والحساسية مقابل رجل مندفع حاسم، كما تظهر امرأة تحليلية حاسمة مقابل امرأة عاطفية هادئة، وكلهم داخل الدائرة الإنسانية السوية.',
        bodyEn:
          'Classical Islamic social thought long noticed how environment and custom mold disposition. In his Muqaddimah, Ibn Khaldun observed that livelihoods, upbringing, and social conditions cultivate distinct habits of gentleness, firmness, and initiative across generations—warning against mistaking learned cultural patterns for unchanging nature.\n\nPaired with contemporary behavioral science, this reminds us that individual character reflects a living interplay of temperament, family climate, social expectations, and conscious moral choice. A quiet, reflective man and a bold, analytical woman stand entirely within ordinary human dignity.',
        citationIds: ['REF-T-014', 'REF-P-006'],
      },
      {
        key: 'practical_discernment',
        headingAr: 'قواعد إنصاف الفرد داخل الأسرة والعمل',
        headingEn: 'Practical Rules for Seeing the Real Person',
        epistemicTag: 'I',
        bodyAr:
          'تدعو موسوعة الزاهد إلى تحويل معرفة الفروق الفردية إلى عدالة عملية في الحياة اليومية: التوقف عن جمل التعميم مثل «الرجال جميعًا لا يفهمون» أو «النساء جميعًا مبالغات»، وتخصيص وقت حقيقي لاكتشاف نمط الشريك أو الابن أو الزميل في التواصل والراحة والتفكير. إن العلاقة الناجحة لا تُبنى على قواعد مُعلبة منسوخة لكل البيوت، بل على فهم دقيق لشخصين حقيقيين يسعيان إلى التآلف دون إلغاء خصوصية أحدهما.',
        bodyEn:
          'Understanding individual variation becomes practical wisdom when translated into daily fairness: retiring sweeping labels about what "all men" or "all women" are like, and taking real curiosity to learn how this particular spouse, child, or colleague thinks, rests, and processes stress. Strong relationships are tailored to two real people, never copied blindly from a stereotype sheet.',
        citationIds: ['REF-I-001', 'REF-P-029'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن مخالفة شخص ما للصورة النمطية الشائعة عن جنسه تعني نقصًا في رجولته أو أنوثته.',
      'تبرير السلوكيات الجارحة أو الإهمال بالقول إنها «طبيعة فطرية لا تتغير في الجنسين».',
    ],
    misconceptionsEn: [
      'Treating anyone who differs from cultural gender clichés as lacking masculinity or femininity.',
      'Excusing unkindness or neglect as "hardwired biology that cannot change."',
    ],
    faqsAr: [
      {
        q: 'هل إنكار التنميط يعني إنكار أي فروق بيولوجية أو سياقية بين الرجل والمرأة؟',
        a: 'لا؛ الفهم العلمي الرصين يثبت الفروق البيولوجية الواضحة وبعض الاتجاهات السياقية في المتوسطات، لكنه يرفض تحويلها إلى أحكام قاطعة تسلب كل فرد حقه في أن يُفهم وفق واقعه وشخصيته.',
      },
      {
        q: 'كيف نكتشف الفروق الفردية الصحية داخل العلاقة دون صراع؟',
        a: 'بالسؤال المباشر الهادئ، وملاحظة ما يُريح الطرف الآخر وما يستنزفه، والاتفاق المرن على توزيع المهام وفق القدرة والوقت والظرف لا وفق شعارات جامدة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does rejecting stereotypes deny biological or contextual differences altogether?',
        a: 'No. Balanced scholarship acknowledges real biological facts and specific context-linked average trends while refusing to turn them into rigid verdicts over unique individuals.',
      },
      {
        q: 'How can couples discover their individual differences without turning them into fights?',
        a: 'Use calm curiosity: notice what drains or restores each partner, ask openly instead of guessing, and assign household duties around real skill, time, and fairness.',
      },
    ],
    refIds: ['REF-P-029', 'REF-P-006', 'REF-T-014', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 3. M07.B01.C01.S01.A03 — التواصل
  // ---------------------------------------------------------------------------
  'M07.B01.C01.S01.A03': {
    articleId: 'M07.B01.C01.S01.A03',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: [],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والثلاثين: يتناول ديناميكيات التواصل بين الرجل والمرأة في ضوء أبحاث التفاعل الزوجي (غوتمان وليفنسون 1992) ونظرية الأنساق الأسرية (مينوتشين) وآداب الاستماع والقول السديد.',
    editorialNoteEn:
      'Phase 31 authoring: addresses communication patterns between men and women through longitudinal marital-interaction research (Gottman & Levenson, 1992), family systems awareness (Minuchin), and ethical listening.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والأسرية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychological, family-therapy, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة بشرية في الإرشاد الأسري للتأكد من عدم عرض نتائج غوتمان وليفنسون باعتبارها تنبؤًا حتميًا أو أداة تشخيص',
    ],
    openVerificationItemsEn: [
      'Human family-counseling review ensuring Gottman & Levenson findings are framed as probabilistic risk markers, not deterministic prediction',
    ],
    sections: [
      {
        key: 'listening_for_meaning',
        headingAr: 'أدب الاستماع قبل الرد والدفاع',
        headingEn: 'Listening for Intent Before Defending Position',
        epistemicTag: 'Q',
        bodyAr:
          'يتجاوز التواصل الناجح تبادل الكلمات الجافة إلى حسن الإصغاء وفهم المقصد قبل إصدار الحكم؛ وفي المنهج القرآني يتكرر ربط استقامة العلاقات بسلامة اللسان وقول الحق برحمة وأدب، والابتعاد عن السخرية والتنابز وسوء الظن. كما يُبيّن مبدأ الشورى في الحياة المشتركة (سورة الشورى: 38) أن الرأي لا يُؤخذ من طرف واحد بمنطق الإملاء، بل عبر حوار يحفظ لكل طرف حق البيان والإقناع والاعتراض المحترم.\n\nوتكمن كثير من الخلافات اليومية في أن أحد الطرفين يتكلم طلبًا للفهم والمواساة بينما يندفع الآخر فورًا لتقديم حل عملي بارد أو للدفاع عن نيته، فينتهي الحوار بشعور الاثنين معًا بأنهما غير مسموعَين.',
        bodyEn:
          'Healthy communication goes far beyond trading information; it begins with hearing the human intent behind the words before rushing to defend oneself. Quranic ethics tie sound relationships to truthful, gentle speech, restraint from mockery or suspicion, and mutual consultation (Surah al-Shura, 42:38)—treating dialogue as shared stewardship rather than top-down decree.\n\nCountless everyday arguments erupt from a simple mismatch of aims: one person speaks seeking understanding and warmth while the other jumps straight into fixing the problem or debating technical details, leaving both feeling unheard.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'empirical_risk_markers',
        headingAr: 'مؤشرات التفاعل السلبي في أبحاث التواصل الزوجي',
        headingEn: 'Communication Risk Markers From Marital Research',
        epistemicTag: 'P',
        bodyAr:
          'في دراسة طولية مرجعية، تتبّع غوتمان وليفنسون أنماط التفاعل السلوكي والفسيولوجي بين الأزواج ولاحظا أن هيمنة النقد الحاد والدفاعية المتكررة والازدراء والانسحاب الصامت البارد ارتبطت إحصائيًا بارتفاع مخاطر التوتر المزمن والانفصال اللاحق. ويجب التأكيد منهجيًا على أن هذه المؤشرات ليست «حكمًا قدريًا» ولا أداة تشخيص حتمية، بل إشارات إنذار مبكر تُظهر تآكل الأمان الحواري وتستدعي إصلاح أسلوب الحديث.\n\nكما يُبيّن منظور مينوتشين في الأنساق الأسرية أن أنماط التواصل لا تحدث في فراغ فردي معزول؛ فكثيرًا ما يُغذي صمت أحد الطرفين إلحاح الطرف الآخر، كما يُغذي الإلحاح مزيدًا من الانسحاب في حلقة متبادلة لا تنكسر إلا حين يراجع كل طرف دوره في النمط الكلي.',
        bodyEn:
          'In a landmark longitudinal study, Gottman and Levenson tracked behavioral and physiological marital interactions and found that recurring criticism, defensiveness, contempt, and stony withdrawal correlated with elevated long-term tension and dissolution risk. Crucially, these findings are probabilistic warning signs—never deterministic verdicts or diagnostic tests—signaling that conversational safety is eroding and repair habits are needed.\n\nMinuchin’s family systems view adds another vital lens: communication loops are rarely one-sided. One partner’s withdrawal can intensify the other’s pursuit, which in turn triggers deeper withdrawal; breaking the cycle requires each person to examine their own link in the loop.',
        bulletsAr: [
          'استبدال هجوم الشخصية بوصف الموقف والأثر: «شعرت بالضيق عندما...» بدل «أنت دائمًا...».',
          'الازدراء والسخرية أخطر مؤشرات تآكل الاحترام، حتى لو صيغا في قالب مزاح.',
          'طلب استراحة زمنية محددة والعودة للحوار يختلف تمامًا عن الهجر الصامت العقابي.',
        ],
        bulletsEn: [
          'Replace character attacks with concrete observations and feelings rather than "you always" labels.',
          'Contempt and sarcasm corrode trust faster than simple disagreement, even disguised as jokes.',
          'A timed pause with a promised return differs completely from punitive silent treatment.',
        ],
        citationIds: ['REF-P-030', 'REF-P-020'],
      },
      {
        key: 'practical_dialogue_protocol',
        headingAr: 'مهارات عملية للحوار الهادئ وقت التوتر',
        headingEn: 'Practical Ground Rules for Tense Conversations',
        epistemicTag: 'E',
        bodyAr:
          'يمكن لأي بيت أن يحسّن جودة تواصله عبر أربع عادات بسيطة قابلة للتدريب: أولها التثبّت من مراد الطرف الآخر بإعادة صياغة خلاصة كلامه قبل الرد؛ وثانيها تأجيل القضايا الشائكة إلى وقت هدوء وخلوّ من الإجهاد الشديد أو حضور الأطفال كحلبة صراع؛ وثالثها توقف لطيف مدته عشرون دقيقة عند ارتفاع حدة الانفعال مع الاتفاق الصريح على موعد العودة؛ ورابعها الاعتذار الواضح السريع دون تبرير يُفرغ الاعتذار من معناه.',
        bodyEn:
          'Most households can lift dialogue quality through four teachable habits: briefly summarizing what the other person meant before replying; scheduling thorny topics away from exhaustion or children’s ears; calling a calm twenty-minute cooling break with a clear return time when voices rise; and offering direct apologies without excuses that erase responsibility.',
        citationIds: ['REF-P-030', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن كثرة النقاش الصوتي الطويل دليل على تواصل صحي حتى لو خلا من الإصغاء والاحترام.',
      'تفسير طلب «الاستماع فقط» بأنه ضعف أو رفض للمساعدة العملية.',
    ],
    misconceptionsEn: [
      'Mistaking long, heated debates for healthy communication when real listening is missing.',
      'Treating a request to "just listen first" as stubbornness or refusal of practical help.',
    ],
    faqsAr: [
      {
        q: 'هل يعني الصمت وقت الغضب هروبًا من حل المشكلة؟',
        a: 'إذا كان صمتًا مؤقتًا معلنًا لاسترداد الهدوء ثم العودة للحوار، فهو حكمة وضبط نفس. أما إذا كان هجرًا عقابيًا مفتوح المدة يترك الطرف الآخر في قلق وحيرة، فهو نمط مؤذٍ يعطّل الحل.',
      },
      {
        q: 'كيف نبدأ الحوار حين يميل أحد الطرفين إلى الاختصار والآخر إلى التفصيل؟',
        a: 'يتفق الطرفان مسبقًا على هدف الجلسة ووقتها: يختار المفصّل أهم نقطة أو نقطتين في البداية، ويمنح المختصر دقائق إصغاء كاملة دون مقاطعة أو استعجال للخاتمة.',
      },
    ],
    faqsEn: [
      {
        q: 'Is stepping away during anger always avoidance?',
        a: 'Not when it is brief, transparent, and followed by a promised return—that is self-regulation. Indefinite cold silence meant to punish the other person, however, erodes safety.',
      },
      {
        q: 'How can a detailed speaker and a brief speaker meet in the middle?',
        a: 'Agree on one or two priority points and a clear window: the detailed partner leads with the core need, and the brief partner stays genuinely present without rushing to end the talk.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-030', 'REF-P-020', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 4. M07.B01.C01.S01.A04 — الاحترام المتبادل
  // ---------------------------------------------------------------------------
  'M07.B01.C01.S01.A04': {
    articleId: 'M07.B01.C01.S01.A04',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والثلاثين: يرسّخ مبدأ الكرامة المتبادلة بين الرجل والمرأة ورفض الاستعلاء والازدراء، مع توثيق صريح لحالة طبعات الحديث الجزئية التحقق.',
    editorialNoteEn:
      'Phase 31 authoring: anchors mutual dignity between men and women against dominance and contempt, with transparent status notes for partially verified hadith print editions.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والحديثية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, hadith, and psychological reviews have not started yet.',
    openVerificationItemsAr: [
      'مطابقة أرقام أحاديث البخاري (3331) ومسلم (1468) وأبي داود (236) والترمذي (113) مع الطبعات الورقية المعتمدة',
      'مراجعة شرعية بشرية لتفاصيل الاستدلال ومناقشات الشراح حول معاني حسن العشرة',
    ],
    openVerificationItemsEn: [
      'Print-edition verification of hadith numbering in Bukhari (3331), Muslim (1468), Abu Dawud (236), and Tirmidhi (113)',
      'Human Sharia review confirming commentary nuance around noble companionship',
    ],
    sections: [
      {
        key: 'quranic_dignity_and_reciprocity',
        headingAr: 'صيانة الكرامة في القرآن ورفض الاستعلاء والمنّ',
        headingEn: 'Quranic Dignity and Rejection of Contempt',
        epistemicTag: 'Q',
        bodyAr:
          'جعل القرآن الكريم كرامة بني آدم أصلًا ثابتًا لا يُسلب بسبب الجنس أو المال أو الدور الاجتماعي، ورسّخ في التعامل بين الزوجين والناس معيار «المعروف» الشامل للعدل واللطف وصيانة ماء الوجه (سورة النساء: 19؛ سورة البقرة: 187). كما نفى القرآن منطق الفوقية المطلقة بجعل ميزان التفاضل الحقيقي التقوى والخلق لا الانتماء إلى جنس بعينه (سورة الحجرات: 13)، وقرّر الولاية التعاونية في الخير والنصح بين المؤمنين والمؤمنات (سورة التوبة: 71).\n\nوبهذا المعيار تسقط كل أشكال الاستعلاء الصامت أو الصريح، سواء جاءت في صورة سخرية من الرأي، أو تعيير بالتقصير المادي، أو إفشاء أسرار البيت لإحراج الطرف الآخر أمام الأهل أو الغرباء.',
        bodyEn:
          'The Quran grounds human dignity as an inviolable baseline unaffected by sex, wealth, or status, anchoring family relations in honorable companionship (Surah al-Nisa, 4:19) and reciprocal shelter and protection (Surah al-Baqarah, 2:187). It dismantles claims of innate superiority by locating honor in moral integrity (Surah al-Hujurat, 49:13) and portraying believing men and women as allies supporting one another in goodness (Surah al-Tawbah, 9:71).\n\nMeasured against this standard, every form of belittling—mocking opinions, shaming financial limits, or exposing private faults before relatives—violates foundational dignity.',
        citationIds: ['REF-Q-001', 'REF-Q-002'],
      },
      {
        key: 'prophetic_model_of_respect',
        headingAr: 'المودة والرفق وحفظ المكانة في السنة النبوية',
        headingEn: 'Prophetic Guidance on Respect and Gentleness',
        epistemicTag: 'S',
        bodyAr:
          'أرسى الهدي النبوي قاعدة الوصية بالخير والرفق في معاملة النساء، ومن أصح النصوص وأشهرها قوله صلى الله عليه وسلم: «استوصوا بالنساء خيرًا» (رواه البخاري برقم 3331 ومسلم برقم 1468). كما قرّر قاعدة المماثلة في الكرامة والتكليف البشري في قوله صلى الله عليه وسلم: «إنما النساء شقائق الرجال» (رواه أبو داود برقم 236 والترمذي برقم 113).\n\nويمثّل هذا التوجيه توازنًا واضحًا يجمع بين حفظ المكانة وحسن الخطاب، ويرفض القسوة والانتقاص؛ وتبقى مطابقة أرقام الأحاديث والروايات مع الطبعات الورقية المعتمدة للمشروع ضمن بنود التحقق الحديثي المفتوحة.',
        bodyEn:
          'Prophetic teaching consistently ties honor and moral strength to gentle treatment, exemplified in the agreed-upon counsel to treat women well (Bukhari 3331; Muslim 1468) and the clear principle that women are the twin counterparts of men in humanity and responsibility (Abu Dawud 236; Tirmidhi 113).\n\nTogether these narrations reject harshness and belittling as signs of immaturity rather than authority. Final cross-checking of numbering against the project’s selected print editions remains transparently marked as an open verification item.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-004', 'REF-S-005'],
      },
      {
        key: 'respect_in_daily_conduct',
        headingAr: 'كيف يُقاس الاحترام المتبادل عند الخلاف والضغط؟',
        headingEn: 'Measuring Respect Under Pressure and Disagreement',
        epistemicTag: 'I',
        bodyAr:
          'الاحترام الحقيقي لا يُمتحن في لحظات الرضا فقط، بل يظهر في ساعة الغضب وضيق الرزق واختلاف الرأي. ويُقاس داخل أي علاقة بمؤشرات عملية بسيطة: خلوّ الحديث من الإهانة والشتيمة واللعن، وصون خصوصية الخلاف عن الأذى أمام الأبناء أو الغرباء، والاعتراف بفضل الطرف الآخر حين يبذل جهدًا ولو كان واجبًا، والرجوع عن الخطأ باعتذار صادق بدل العناد. كما تشدّد الموسوعة على أن المطالبة بالاحترام لا تعني التغاضي عن الأذى المستمر أو الاستغلال، إذ إن الكرامة لا تتجزأ.',
        bodyEn:
          'Real respect reveals itself less in easy seasons than under exhaustion, tight budgets, and sharp disagreement. Practical indicators remain remarkably simple: refusing insults and humiliation, shielding disputes from children’s distress and outsiders’ gossip, naming appreciation for ordinary daily effort, and owning mistakes promptly instead of nursing pride. Demanding respect never excuses enduring persistent harm or exploitation.',
        bulletsAr: [
          'النقاش الحاد حول فكرة محددة مقبول؛ أما تحقير الشخص نفسه فخط أحمر.',
          'حفظ أسرار الطرف الآخر أمانة مستمرة حتى بعد فتور العلاقة أو انتهائها.',
          'الاحترام متبادل: لا يُبنى بيت مستقر على خوف أحد الطرفين ومجاملة الآخر.',
        ],
        bulletsEn: [
          'Firmly debating an idea is healthy; attacking a person’s worth is a hard boundary.',
          'Protecting a partner’s private dignity remains a moral trust even during conflict or separation.',
          'Respect runs both ways; stability never grows out of one partner’s fear.',
        ],
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
    ],
    misconceptionsAr: [
      'ربط الاحترام بالصمت والخضوع وإلغاء الرأي الشخصي بدل الشراكة العاقلة.',
      'تبرير السبّ أو التقليل من شأن الشريك بالضغط النفسي أو العصبية العابرة دون اعتذار وإصلاح.',
    ],
    misconceptionsEn: [
      'Confusing respect with silent submission and erasing independent judgment.',
      'Excusing insults or belittling as mere stress or temper without real repair.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن استعادة الاحترام بعد تكرار الإهانة الكلامية؟',
        a: 'نعم في كثير من الحالات إذا توقفت الإهانة فعليًا، واقترن الاعتذار بتغيير سلوكي ملموس وحدود واضحة ومُتفق عليها، وقد يساعد الإرشاد الأسري المتخصص في كسر النمط المتكرر.',
      },
      {
        q: 'ما الفارق بين الهيبة الأخلاقية والتخويف؟',
        a: 'الهيبة تنبع من الصدق والعدل والرحمة فتورث ثقة وطمأنينة، أما التخويف فينبع من القسوة أو التهديد فيورث نفاقًا وكتمانًا وتآكلًا داخليًا في العلاقة.',
      },
    ],
    faqsEn: [
      {
        q: 'Can mutual respect be rebuilt after repeated verbal disrespect?',
        a: 'Often yes, provided disrespect genuinely stops, apologies are backed by measurable change, and clear boundaries hold—frequently supported by qualified family counseling.',
      },
      {
        q: 'What separates moral dignity from intimidation?',
        a: 'Moral dignity rests on honesty, fairness, and mercy, inviting trust; intimidation relies on fear and threat, breeding secrecy and quiet resentment.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002', 'REF-S-004', 'REF-S-005', 'REF-P-030', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 5. M07.B01.C01.S01.A05 — الحقوق والواجبات [ELEVATED]
  // ---------------------------------------------------------------------------
  'M07.B01.C01.S01.A05': {
    articleId: 'M07.B01.C01.S01.A05',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-016'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والثلاثين (حساسية مرتفعة): يوازن بين الحقوق والواجبات في ضوء القرآن والسنة ومقاصد الشريعة، ويعرض اختلاف المدارس الفقهية والتفسيرية بأمانة مع حظر توظيف النصوص لتبرير الظلم أو الأذى.',
    editorialNoteEn:
      'Phase 31 authoring (elevated sensitivity): balances rights and responsibilities across scripture and legal objectives (maqasid), presenting scholarly diversity honestly and rejecting any misuse of texts to justify abuse or coercion.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الفقهية والشرعية والقانونية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, legal, and psychological reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة فقهية بشرية مقارنة لضبط نطاق القوامة والإنفاق والمسؤوليات المالية وفق المذاهب المعتبرة والسياق القانوني المعاصر',
      'مطابقة طبعات التفسير والموافقات والأحاديث الجزئية التحقق',
    ],
    openVerificationItemsEn: [
      'Human comparative-fiqh review verifying scope of financial guardianship and mutual duties across recognized schools',
      'Print-edition verification of partially verified tafsir, usul, and hadith citations',
    ],
    sections: [
      {
        key: 'reciprocity_and_stewardship',
        headingAr: 'قاعدة التقابل العادل بين الحق والواجب في القرآن',
        headingEn: 'Reciprocity and Stewardship in Scriptural Framing',
        epistemicTag: 'Q',
        bodyAr:
          'تُقرّر الآية الكريمة مبدأً تأسيسيًا بالغ التوازن: ﴿وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ﴾ (سورة البقرة: 228)، أي إن لكل حق واجبًا يقابله بالعدل والعُرف الكريم، لا بامتياز يتيح لطرف أن يأخذ كل شيء ويُحمّل الآخر كل شيء. كما تناولت النصوص القرآنية مفهوم القوامة بوصفه تكليفًا بالرعاية والإنفاق وتحمّل المسؤولية المالية وحماية الأسرة (سورة النساء: 34)، لا بوصفه رخصة للتسلط أو إذلال الشريكة أو مصادرة كرامتها وعقلها.\n\nوقد تعدّدت أنظار المفسرين والفقهاء عبر التاريخ في تحديد تفاصيل بعض الحقوق والواجبات وتفاعلها مع الأعراف المتغيرة ومشاركة المرأة المعاصرة في النفقة والعمل؛ وهذا التنوع المنهجي يُوجب الأمانة في عرض الرأي ودليله وعدم تقديم فهم عرفي واحد بوصفه النص الوحيد القطعي.',
        bodyEn:
          'Quranic family ethics establish a clear rule of balanced reciprocity: women hold rights commensurate with their duties in fairness and recognized custom (Surah al-Baqarah, 2:28). Classical discussions of financial stewardship (Surah al-Nisa, 4:34) likewise frame responsibility as material provision, protection, and accountable care—never a license to dominate, humiliate, or erase a partner’s conscience and dignity.\n\nAcross Islamic history, exegetes and jurists have debated the practical contours of several spousal duties as customs, work patterns, and economic realities shifted. Intellectual honesty requires presenting those scholarly differences clearly rather than passing off one local custom as the sole timeless verdict.',
        citationIds: ['REF-Q-001', 'REF-Q-002'],
      },
      {
        key: 'maqasid_and_custom',
        headingAr: 'مقاصد الشريعة ودور العُرف السليم في توزيع الأدوار',
        headingEn: 'Higher Objectives and Fair Custom in Daily Roles',
        epistemicTag: 'T',
        bodyAr:
          'تُبرز مدرسة المقاصد التي حرّر أصولها الشاطبي في «الموافقات» أن الأحكام الشرعية في المعاملات والأسرة تهدف إلى جلب المصالح الحقيقية ودرء المفاسد وحفظ الكرامة واستقرار النسل والبيت، وتراعي قاعدة رفع الحرج والسعة والتيسير. ومن ثم لا يجوز توظيف نص شرعي في غير مقصده، ولا تحويل العادات الاجتماعية الخاصة بزمن أو إقليم إلى واجبات دينية قاطعة.\n\nوبناءً على هذا الوعي المقاصدي، تُبنى تفاصيل الحياة اليومية — كتنظيم المصروفات، وتوزيع رعاية الأبناء، وترتيب العمل داخل البيت وخارجه — على التراضي العادل والشورى والوفاء بالعهد دون إرهاق متعمد لأحد الطرفين.',
        bodyEn:
          'Higher-objectives jurisprudence articulated by al-Shatibi emphasizes that legal norms in family life aim to secure genuine well-being, prevent harm, safeguard dignity, and avoid unbearable hardship. Texts must never be weaponized against their own ethical purpose, nor should regional habits be promoted into absolute religious mandates.\n\nGuided by this balance, everyday household arrangements—budgeting, child care, and work inside or outside the home—rest on fair mutual consent, consultation, and honoring explicit agreements without overburdening either partner.',
        citationIds: ['REF-T-009', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'anti_abuse_boundary',
        headingAr: 'خط فاصل: الحقوق والواجبات لا تُبرّر الأذى أو الإكراه',
        headingEn: 'Hard Boundary: Duties Never Justify Harm or Coercion',
        epistemicTag: 'I',
        bodyAr:
          'تُعلن موسوعة الزاهد حدًّا أخلاقيًا قاطعًا: لا يوجد أي حق شرعي أو عرفي يمنح طرفًا سلطة إيذاء جسدي أو نفسي أو مالي مستمر، أو منع الطرف الآخر من الرعاية الطبية والنفسية، أو إذلاله باسم الطاعة أو القوامة. كما يُنبّه إلى أن هذا العرض تثقيفي عام ولا يُعد فتوى قانونية أو شرعية خاصة بحالة بعينها؛ فعند النزاع الجاد يُرجع إلى المفتي المؤهل والقضاء المختص وجهات الحماية القانونية في بلد الطرفين.',
        bodyEn:
          'This encyclopedia draws an unmistakable ethical line: no religious or customary role grants license for physical, emotional, or financial abuse, blocking medical or mental healthcare, or humiliation disguised as obedience. Readers should note that this overview is strictly educational—not an individualized legal or Sharia ruling—and serious disputes require qualified jurists, lawful courts, or local protective services.',
        bulletsAr: [
          'مطالبة الإنسان بحقه لا تُعفيه من أداء واجبه بعدل ووفاء.',
          'الاستدلال الانتقائي بالحقوق دون الواجبات يُفسد الثقة ويحوّل البيت إلى محكمة دائمة.',
          'القرارات الفقهية والقانونية الخاصة بكل نزاع لها جهاتها المختصة خارج النص التثقيفي العام.',
        ],
        bulletsEn: [
          'Claiming a right never cancels the duty owed in return.',
          'Selective quoting of rights while skipping duties turns a home into an adversarial courtroom.',
          'Individualized legal or juristic disputes belong before qualified authorities, not generic prose.',
        ],
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    misconceptionsAr: [
      'قصر الخطاب على واجبات المرأة وحدها أو حقوق الرجل وحده وإهمال التقابل القرآني العادل.',
      'الاعتقاد بأن استحقاق العدل والإحسان مشروط بكمال الطرف الآخر وخلوّه من كل خطأ.',
    ],
    misconceptionsEn: [
      'Teaching only one side’s duties while silently erasing the corresponding rights.',
      'Assuming fairness and kindness are only owed when the other partner is flawless.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد التفاوض حول توزيع الأعمال المنزلية خروجًا عن التقاليد؟',
        a: 'لا؛ بل هو ممارسة للشورى والتراضي بالمعروف بما يراعي ظروف العمل والصحة والقدرة، ويمنع تراكم الإجهاد والمرارة داخل الأسرة.',
      },
      {
        q: 'ماذا لو تعذّر التوفيق بين فهمَين مختلفَين للحقوق داخل البيت؟',
        a: 'يُستحسن التحكيم الهادئ عبر مختص أسري أو فقيه أمين متوازن يسمع الطرفين معًا، مع التحذير من اللجوء إلى آراء متطرفة منحازة لأحد الجانبين.',
      },
    ],
    faqsEn: [
      {
        q: 'Does negotiating household tasks violate religious tradition?',
        a: 'No. Practical negotiation embodies fair consultation and mercy, adapting routines to health, work hours, and real capacity to prevent quiet burnout.',
      },
      {
        q: 'What should a couple do when sincere views of rights clash?',
        a: 'Seek balanced mediation from a trusted family counselor or qualified jurist who hears both sides fairly, avoiding partisan advice that fuels escalation.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-T-009', 'REF-S-001', 'REF-S-002', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 6. M07.B01.C01.S01.A06 — التصورات الخاطئة عن الجنسين [ELEVATED]
  // ---------------------------------------------------------------------------
  'M07.B01.C01.S01.A06': {
    articleId: 'M07.B01.C01.S01.A06',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والثلاثين (حساسية مرتفعة): يفكّك الأوهام الثقافية المنتشرة حول الرجل والمرأة ويفصل بين ما يثبته الدليل العلمي والنص الصحيح وبين التحيزات الموروثة.',
    editorialNoteEn:
      'Phase 31 authoring (elevated sensitivity): unpacks persistent cultural myths about men and women, separating reliable evidence and authentic texts from inherited prejudice.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الاجتماعية والنفسية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human social, psychological, Sharia, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة بشرية في علم النفس الاجتماعي للتأكد من اتزان صياغة نقد الصور النمطية دون استقطاب أيديولوجي',
      'مطابقة طبعة مقدمة ابن خلدون الجزئية التحقق إن أُدرجت اقتباسات حرفية مستقبلاً',
    ],
    openVerificationItemsEn: [
      'Human social-psychology review ensuring balanced critique of stereotypes free of ideological polarization',
      'Print-edition check of Ibn Khaldun’s Muqaddimah prior to adding any verbatim quotes',
    ],
    sections: [
      {
        key: 'how_myths_form',
        headingAr: 'كيف تنشأ الصور النمطية وتتحول إلى «حقائق» مفترضة؟',
        headingEn: 'How Cultural Assumptions Harden Into "Common Sense"',
        epistemicTag: 'E',
        bodyAr:
          'تتشكّل التصورات الخاطئة عن الجنسين عبر تراكم الأمثال الشعبية، والانتقاء الإعلامي للحالات المتطرفة، وتعميم تجارب شخصية مؤلمة على نصف المجتمع. وكما لاحظ ابن خلدون في تحليله للخطأ في الأخبار والآراء، فإن الإنسان يميل إلى تصديق ما يألفه وإلى إهمال الظروف الاجتماعية التي صنعت سلوكًا معينًا، فينسب إلى «الطبيعة الأزلية» ما هو في حقيقته نتاج عادة أو ضغط أو نقص تعليم.\n\nوتزيد خطورة هذه الأوهام حين تُلبَس ثوبًا دينيًا أو علميًا زائفًا يمنع نقاشها؛ فتتحول إلى أداة لإسكات التساؤلات المشروعة، وتبرير الإقصاء أو السخرية أو انعدام التعاطف بين الرجل والمرأة.',
        bodyEn:
          'Gender myths take root through catchy proverbs, media spotlights on extreme cases, and stretching painful personal stories into indictments of half the population. Much like Ibn Khaldun warned about unexamined historical bias, familiar assumptions quickly feel like eternal laws while hiding the schooling, stress, or social habits that shaped behavior.\n\nThese myths become especially harmful when dressed up as pseudo-science or sacred doctrine—silencing fair questions and justifying disrespect, exclusion, or hardened cynicism between men and women.',
        citationIds: ['REF-T-014', 'REF-P-006'],
      },
      {
        key: 'five_common_myths',
        headingAr: 'تفكيك أبرز الأساطير المتداولة أمام الدليل البحثي والشرعي',
        headingEn: 'Testing Five Widespread Myths Against Evidence',
        epistemicTag: 'P',
        bodyAr:
          'تُبيّن الأبحاث المقارنة والمراجعات التحليلية التلوية أن عددًا من الادعاءات الحاسمة المنتشرة على منصات التواصل لا يصمد أمام التمحيص العلمي المنهجي:',
        bodyEn:
          'Comparative research and meta-analytic reviews show that several dramatic claims circulating widely online collapse under disciplined empirical scrutiny:',
        bulletsAr: [
          'خرافة «الرجل بطبعه لا يشعر ولا يحزن»: تكبت كثير من الثقافات بكاء الرجل وشكواه، فيظهر التعب في صورة غضب أو صمت أو إجهاد جسدي لا بسبب انعدام الإحساس.',
          'خرافة «المرأة عاطفية بلا قدرة على التحليل المتزن»: لا يدعم الدليل البحثي التفريق القاطع بين عقلانية الرجل وعاطفية المرأة؛ إذ تتأثر جودة القرار بالخبرة والهدوء والمعلومات لدى الجميع.',
          'خرافة «النجاح المهني للمرأة أو تعاطف الرجل يناقضان الفطرة»: لا توجد قاعدة شرعية أو علمية تساوي بين رعاية الأسرة وبين حرمان المرأة من العلم النافع أو منع الرجل من الحنان والأبوة القريبة.',
          'خرافة «الحرب الدائمة بين الجنسين قدر محتوم»: خطاب الاستقطاب يقتات على تضخيم الصراع، بينما تقوم المجتمعات المستقرة على التعاون والتكامل والعدل.',
          'خرافة «كل تجربة فاشلة تكشف جوهر الجنس الآخر»: التعميم بعد الصدمة استجابة دفاعية مفهومة نفسيًا، لكنه ليس منهجًا معرفيًا عادلًا أو صحيحًا.',
        ],
        bulletsEn: [
          'Myth: "Men do not really feel hurt." Social stigma discourages visible vulnerability, rerouting pain into irritability, silence, or physical strain.',
          'Myth: "Women cannot reason objectively under pressure." Research does not divide logic and emotion neatly by sex; sound judgment depends on skill, data, and calm.',
          'Myth: "Competent women or tender men violate nature." Neither authentic ethics nor empirical science opposes women pursuing knowledge or men practicing warm hands-on fatherhood.',
          'Myth: "Conflict between the sexes is inevitable." Polarization algorithms profit from hostility, whereas healthy families thrive on trust and shared effort.',
          'Myth: "One betrayal reveals the true nature of an entire sex." Post-hurt generalization is a human defense mechanism, not valid evidence.',
        ],
        citationIds: ['REF-P-029', 'REF-P-006'],
      },
      {
        key: 'zahed_fair_speech',
        headingAr: 'أخلاقيات الحديث عن الجنسين في خطاب الزاهد',
        headingEn: 'Fairness Standards in Public Discourse',
        epistemicTag: 'I',
        bodyAr:
          'تلتزم موسوعة الزاهد بثلاث قواعد عند تناول قضايا الرجل والمرأة: رفض لغة السخرية والتحريض التي تبيع الجدل على حساب كرامة البيوت؛ وعدم إسقاط استثناءات واقعية أو مأساوية على الكل؛ والفصل الدقيق بين التمييز الذي يُحترم لأجل العدل والرحمة وبين التمييز الذي يُوظَّف للظلم والانتقاص. كما أن الاعتراف بالتنوع الإنساني يحمي الشباب من الدخول إلى الزواج محمَّلين بصور خيالية أو مخاوف مسبقة تفسد البدايات.',
        bodyEn:
          'Zahed applies three speech standards to gender topics: refusing rage-baiting mockery that erodes household trust; refusing to extrapolate tragic outliers onto everyone; and distinguishing protective, fair accommodations from demeaning bias. Dropping caricatures helps young adults enter marriage with realistic curiosity rather than defensive cynicism.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين التحذير من التعميمات الخاطئة وبين الدعوة لإذابة الهوية أو إلغاء خصوصيات الأدوار.',
      'تصديق الاقتباسات الرقمية القصيرة التي تزعم أن علم الأعصاب أثبت اختلافًا مطلقًا في العقل أو القدرة الأخلاقية.',
    ],
    misconceptionsEn: [
      'Confusing fair critique of stereotypes with erasing personal identity or meaningful family roles.',
      'Accepting viral slogans claiming neuroscience proves absolute gaps in reasoning or moral worth.',
    ],
    faqsAr: [
      {
        q: 'لماذا ينجذب البعض إلى تعميمات قاسية ضد الرجال أو النساء؟',
        a: 'غالبًا نتيجة ألم شخصي لم يُعالَج، أو شعور بالظلم في بيئة محدودة، أو تعرض متكرر لمحتوى رقمي يستثمر في الغضب ويزيد من حدة التفاعل.',
      },
      {
        q: 'كيف نحمي الأبناء من تبني هذه الأوهام مبكرًا؟',
        a: 'بتقديم نموذج عملي محترم داخل البيت، وتعليمهم التفريق بين الفعل الفردي والتعميم، وتشجيعهم على احترام الكرامة الإنسانية في القول والمزاح.',
      },
    ],
    faqsEn: [
      {
        q: 'Why do harsh generalizations attract so much attention online?',
        a: 'They often echo unprocessed personal hurt, local injustice, or social-media incentives that reward anger over nuanced truth.',
      },
      {
        q: 'How can parents protect children from internalizing gender myths?',
        a: 'Model mutual respect at home, separate individual misconduct from group labels, and encourage kindness even in humor.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-006', 'REF-P-029', 'REF-Q-001', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 7. M07.B01.C01.S01.A07 — التعامل مع الاختلاف
  // ---------------------------------------------------------------------------
  'M07.B01.C01.S01.A07': {
    articleId: 'M07.B01.C01.S01.A07',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: [],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والثلاثين (ختام الكتاب الأول M07.B01): يقدّم إطارًا تطبيقيًا لإدارة الاختلاف اليومي في الطباع والتفضيلات وتحويله من استنزاف إلى تكامل، ممهِّدًا للكتاب الثاني (الزواج) دون البدء فيه.',
    editorialNoteEn:
      'Phase 31 authoring (closing M07.B01): offers a practical framework for navigating differing temperaments and preferences constructively, preparing cleanly for Book 2 (Marriage) without starting it.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والأسرية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychological, family-counseling, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة بشرية في علم النفس الأسري لتدقيق حدود التمييز بين الخلاف القابل للتفاوض وبين القضايا الأخلاقية والأمنية غير القابلة للمساومة',
    ],
    openVerificationItemsEn: [
      'Human family-psychology review verifying clarity between negotiable style differences and non-negotiable safety/ethical limits',
    ],
    sections: [
      {
        key: 'three_types_of_difference',
        headingAr: 'التمييز بين ثلاثة مستويات من الاختلاف',
        headingEn: 'Sorting Differences Into Three Clear Tiers',
        epistemicTag: 'I',
        bodyAr:
          'لا تُدار جميع الاختلافات بأداة واحدة؛ والخطأ الشائع أن يُعامل اختلاف الذوق اليومي بالحدة نفسها التي يُعامل بها التعدّي على الحقوق أو الأمان. وتقترح موسوعة الزاهد تصنيف الاختلاف إلى ثلاثة مستويات واضحة لتيسير الحل العاقل:',
        bodyEn:
          'Not every disagreement deserves the same intensity; treating a matter of taste like a moral betrayal exhausts everyone involved. A calm household sorts differences into three practical tiers:',
        bulletsAr: [
          'اختلافات الذوق والتفضيل والإيقاع اليومي (مثل ترتيب الوقت أو أسلوب الترفيه): تُدار بالمرونة والتبادل دون اتهام.',
          'اختلافات الإدارة والتخطيط (مثل الأولويات المالية أو تربية الأبناء): تُدار بالشورى المكتوبة الواضحة والتجربة الزمنية المحددة.',
          'انتهاكات القيم الجوهرية والسلامة والكرامة (مثل الكذب المؤذي أو العنف أو منع الرعاية): ليست «اختلاف طباع»، بل حدود أخلاقية لا تقبل المساومة أو التمييع.',
        ],
        bulletsEn: [
          'Taste, tempo, and preference gaps (such as daily routines or leisure): handled through flexibility and fair turn-taking.',
          'Planning and priority differences (such as budgets or parenting logistics): addressed through clear agreements and scheduled check-ins.',
          'Core dignity, honesty, and safety violations (such as chronic deceit or harm): never mere "personality differences," requiring firm protective limits.',
        ],
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
      {
        key: 'flexibility_and_systems',
        headingAr: 'المرونة الأسرية وتحويل الاختلاف إلى تكامل',
        headingEn: 'Systems Flexibility: Turning Contrast Into Complementarity',
        epistemicTag: 'P',
        bodyAr:
          'توضح نظرية الأنساق الأسرية عند مينوتشين أن الأسر السليمة ليست الخالية من الاختلاف، بل الأسر المرنة القادرة على التفاوض وتعديل قواعدها عند انتقالها من مرحلة حياتية إلى أخرى دون فقدان حدودها الواضحة. ويُظهر البحث التفاعلي لدى غوتمان وليفنسون أن استمرار الأمان داخل العلاقة لا يتطلب اتفاقًا كاملًا في كل رأي، بل يتطلب إبعاد النزاع عن الازدراء والانسحاب البارد والاتهام الدائم.\n\nفعندما يجتمع شخص حريص منظم بشخص مرن مبادر، قد يتحول التقابل إلى صراع مُتعب إذا حاول كل منهما استنساخ الآخر، أو يتحول إلى تكامل نافع حين يحترم كل طرف مساهمة شريكه في حفظ التوازن.',
        bodyEn:
          'Minuchin’s family systems framework emphasizes that resilient households are not conflict-free; they are adaptable units able to renegotiate rules across changing seasons without losing healthy boundaries. Longitudinal findings from Gottman and Levenson likewise underscore that relational stability hinges less on total agreement than on keeping disagreements free of contempt, stonewalling, and chronic defensiveness.\n\nWhen a cautious planner pairs with a spontaneous initiator, friction turns corrosive only if each demands a carbon copy of themselves—yet becomes a genuine asset once both value what the other contributes to balance.',
        citationIds: ['REF-P-020', 'REF-P-030'],
      },
      {
        key: 'compassionate_resolution',
        headingAr: 'أخلاق الفروسية والرحمة عند تعثّر التوافق',
        headingEn: 'Fairness and Mercy When Resolution Stalls',
        epistemicTag: 'Q',
        bodyAr:
          'يُربّي التوجيه القرآني الإنسان على أن الاختلاف سنة كونية لا تُرفع بالإكراه، وأن المعيار الأسمى هو العدل والإحسان والقول الحسن (سورة الحجرات: 13؛ سورة النساء: 19). وفي تطبيق ذلك داخل العلاقات، يعني التواضع الاعتراف بأنني قد أكون مخطئًا رغم قناعتي القوية، وتعني الرحمة التنازل الهادئ في الصغائر التي لا تمسّ مبدأً ولا كرامة، ويعني الصدق إقرار وجود مشكلة مستعصية تحتاج إلى طرف ثالث متخصص بدل كتمانها سنوات طويلة حتى تنفجر.',
        bodyEn:
          'Quranic wisdom presents human diversity as an enduring reality meant for mutual learning rather than coercion (Surah al-Hujurat, 49:13), bound by kindness and fairness (Surah al-Nisa, 4:19). Practically, humility admits I might miss something despite feeling certain; mercy yields gracefully on small matters that touch no principle; and honesty admits when a recurring impasse warrants skilled outside guidance instead of years of quiet resentment.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الحب الحقيقي يمحو كل اختلاف في الرأي أو المزاج تلقائيًا.',
      'استخدام شعار «تقبّل الاختلاف» لفرض التعايش مع الإهانة أو السلوكيات المؤذية.',
    ],
    misconceptionsEn: [
      'Expecting genuine love to erase every difference in mood, pace, or opinion automatically.',
      'Stretching the slogan "accept differences" to tolerate chronic disrespect or harm.',
    ],
    faqsAr: [
      {
        q: 'هل يُشترط حلّ كل خلاف في اللحظة نفسها قبل النوم؟',
        a: 'لا؛ فقد يُرهق الإصرار على الحسم وقت التعب الطرفين ويزيد التوتر. الأفضل الاتفاق على هدوء مؤقت وحفظ الود ثم استئناف الحل في وقت مناسب بذهن صافٍ.',
      },
      {
        q: 'متى يكون اختلاف الطباع سببًا كافيًا لطلب إرشاد أسري متخصص؟',
        a: 'حين يتكرر النزاع في الموضوع ذاته بلا تقدم لعدة أشهر، أو يبدأ في توليد نفور أو صمت عقابي أو توتر ظاهر على الأطفال.',
      },
    ],
    faqsEn: [
      {
        q: 'Must every disagreement be fully resolved before going to sleep?',
        a: 'Not always. Forcing resolution while exhausted can sharpen words; promising calm respect and resuming with a clear head often works far better.',
      },
      {
        q: 'When should recurring differences prompt professional family counseling?',
        a: 'When the same cycle stalls unresolved for months, breeds lingering contempt or cold withdrawal, or begins distressing children in the home.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-020', 'REF-P-030', 'REF-Q-001'],
  },
};
