import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 33 — Volume VII, Book 3 (M07.B03): الأسرة والوالدان (Family & Parents)
 *
 * Official live structure verified from BOOK_BY_ID['M07.B03'] (9 entries, 1 chapter, 1 section):
 *   Part 2 (M07.P02) — Chapter 1 (M07.B03.C01.S01 — 9 entries):
 *     - A01 العلاقة بين الأبناء والوالدين (Parent-Child Relationship) [standard]
 *     - A02 البر (Filial Kindness (Birr)) [standard]
 *     - A03 حقوق الوالدين (Rights of Parents) [elevated]
 *     - A04 مسؤولية الأب (Father’s Role) [standard]
 *     - A05 مسؤولية الأم (Mother’s Role) [standard]
 *     - A06 التربية المشتركة (Co-Parenting) [standard]
 *     - A07 التعامل مع الخلافات (Managing Family Disagreements) [high_sensitivity]
 *     - A08 الوالدان المسنان (Aging Parents) [high_sensitivity]
 *     - A09 العلاقات بين الإخوة (Sibling Relationships) [standard]
 *
 * Purity & integrity invariants:
 *   - Independent AR & EN prose (zero Latin in AR, zero Arabic in EN).
 *   - Zero raw technical IDs, zero HTML tags, zero REF-T-006.
 *   - Every refId is cited in sections[].citationIds (and vice versa).
 *   - Never justifies abuse, coercion, neglect, or humiliation under birr or obedience.
 *   - Never presents mediation or reconciliation as a precondition for safety.
 *   - No fabricated emergency hotlines or unverified links.
 *   - Human specialist review remains strictly NOT STARTED.
 */

const PHASE33_DATE = '2026-12-27';

export const AUTHORED_M07_B03: Record<string, FullArticleContent> = {
  // 1. M07.B03.C01.S01.A01 — العلاقة بين الأبناء والوالدين [standard]
  'M07.B03.C01.S01.A01': {
    articleId: 'M07.B03.C01.S01.A01',
    lastRevisedAt: PHASE33_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والثلاثين (الكتاب الثالث فقط: الأسرة والوالدان): يستعرض العلاقة بين الأبناء والوالدين بوصفها رابطة إنسانية متطورة عبر مراحل العمر، مع التمييز بين الدعم العاطفي والسيطرة، وفصل البحوث التطورية عن التوجيه الإيماني والأعراف الاجتماعية.',
    editorialNoteEn:
      'Phase 33 authoring (Book 3 only: Family & Parents): examines the parent-child relationship as an evolving human bond across life stages, distinguishing emotional support from control and separating developmental research from scriptural guidance and social custom.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الاجتماعية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, social, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'developmental_foundations',
        headingAr: 'العلاقة بوصفها رابطة متطورة عبر المراحل العمرية',
        headingEn: 'A Bond That Evolves Across Life Stages',
        epistemicTag: 'P',
        bodyAr:
          'لا تبقى العلاقة بين الوالدين والأبناء في صورة واحدة جامدة؛ فطفل الثانية يحتاج إلى رعاية جسدية واستجابة سريعة تطمئن خوفه، بينما يحتاج المراهق إلى مساحة آمنة للاستكشاف وتدرّج واضح في تحمّل المسؤولية، ويحتاج الراشد إلى احترام استقلاله الأسري مع بقاء المودة والتواصل. ويبين إطار التعلّق الذي أسّسه بولبي أن الاستقرار العاطفي للطفل يتشكل عبر تفاعل متكرر مع مقدّم رعاية يمكن الاعتماد عليه، غير أن البحوث النفسية الحديثة تؤكد تعدد العوامل المؤثرة في النمو فلا يُنسب المسار النفسي للأبناء إلى عامل وحيد أو أسلوب تربوي معزول. كما يوضح النموذج النسقي لمينوتشين أن الأسرة السوية تحافظ على حدود مرنة تسمح بالقرب والانتماء دون إلغاء الفردية أو إغراق الابن في قلق الكبار.',
        bodyEn:
          'The parent-child relationship is never static. A toddler requires steady physical care and responsive soothing; an adolescent needs structured room for exploration and graduated responsibility; and an adult child benefits from respect for independent family life alongside enduring warmth and connection. Bowlby’s attachment framework illustrates how felt security develops through consistent, dependable responsiveness, while modern developmental research emphasizes multifactorial pathways rather than attributing any single outcome to one parenting gesture alone. Minuchin’s structural family theory likewise shows that healthy families maintain flexible boundaries that protect both belonging and personal differentiation, allowing closeness without absorbing children into adult anxieties.',
        citationIds: ['REF-E-001', 'REF-P-020'],
      },
      {
        key: 'sharia_and_dignity',
        headingAr: 'الميزان الشرعي بين صيانة المودة وصيانة الكرامة',
        headingEn: 'Scriptural Balance Between Warmth and Dignity',
        epistemicTag: 'Q',
        bodyAr:
          'يقرن القرآن الكريم في سورة الإسراء وسورة لقمان الإحسان بالوالدين بآداب القول اللين وخفض الجناح بالرحمة والتواضع (سورة الإسراء: 23–24؛ سورة لقمان: 14–15)، كما يذكّر بالجهد الإنساني للحمل والفطام. وفي مقابل التوقير المستحق، تحفظ الشريعة كرامة الأبناء واعتبارهم أمانة ومسؤولية لا ملكية شخصية للوالدين. ومن المهم التحريري التمييز بين الحكم الشرعي، والاجتهاد الفقهي، والتقاليد الاجتماعية؛ فبعض العادات التي تُحيل الاحترام إلى صمت قسري أو إذلال لا تُنسب إلى أصل الدين، بل تؤدي إلى فتور المودة وانسداد الحوار بين الأجيال.',
        bodyEn:
          'In Surah al-Isra (17:23–24) and Surah Luqman (31:14–15), the Quran pairs kindness toward parents with gentle speech, humility, and gratitude for the labor of pregnancy and upbringing. Alongside that enduring honor, Islamic ethics protects the dignity of children as a sacred trust rather than parental property. Editorially, it is essential to separate scriptural rulings, juristic reasoning, and local social customs: traditions that equate respect with coerced silence or humiliation cannot be attributed to religion and frequently erode affection and intergenerational dialogue.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'practical_continuity',
        headingAr: 'بناء تواصل يحفظ القرب عبر الفجوة الجيلية',
        headingEn: 'Sustaining Connection Across Generational Differences',
        epistemicTag: 'I',
        bodyAr:
          'تتجدد العلاقة الصحية كلما أتقن الطرفان مهارات الاستماع الهادئ قبل إطلاق الأحكام، والاعتراف بالاختلاف الطبيعي في بيئة النشأة والخبرة الحياتية، وتخصيص وقت حقيقي للحوار غير المشروط بالتوجيه أو اللوم. وعندما تتعقد الفجوة بين الأجيال بسبب ضغوط مزمنة أو توتر متكرر، فإن الاستعانة بإرشاد أسري متخصص تُعد خطوة حكيمة تحفظ كرامة الجميع بدل ترك التراكمات تقود إلى القطيعة الصامتة.',
        bodyEn:
          'Healthy relationships renew themselves when both generations practice calm listening before judgment, recognize how differing life environments shape expectations, and preserve unhurried time together that is not limited to correction or interrogation. When generational tensions harden under chronic strain, consulting a qualified family specialist can offer a respectful space to rebuild communication before unspoken grievances turn into lasting estrangement.',
        bulletsAr: [
          'مراجعة طريقة الحوار مع انتقال الأبناء من الطفولة إلى الرشد.',
          'الاستماع لمشاعر الطرف الآخر قبل تصحيح رأيه أو سلوكه.',
          'رفض الإذلال والقطيعة باعتبارهما وسيلتين لتسوية الاختلاف.',
        ],
        bulletsEn: [
          'Adapting communication style as children transition into adolescence and adulthood.',
          'Listening to feelings before correcting opinions or choices.',
          'Rejecting humiliation and prolonged estrangement as tools for resolving differences.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الافتراض بأن قرب العلاقة يتطلب تطابق آراء الأبناء مع آراء الوالدين في كل تفصيل حياتي.',
      'الاعتقاد بأن استمرار التوتر في سن الرشد يثبت فشلًا نهائيًا لا يقبل الإصلاح التدريجي.',
    ],
    misconceptionsEn: [
      'Assuming closeness requires adult children to agree with parents on every life detail.',
      'Believing persistent tension in adulthood proves irreversible failure that cannot heal gradually.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد وضع مساحة شخصية للابن المتزوج قطيعة للوالدين؟',
        a: 'لا؛ الاستقلال السكني أو التنظيمي للأسرة الناشئة حاجة طبيعية لا تنافي البر والمودة متى استمر الاحترام والتواصل المعتدل.',
      },
      {
        q: 'هل تتطابق احتياجات الأبناء في مرحلة الطفولة والمراهقة؟',
        a: 'لا؛ تتدرج الرعاية من الحماية المباشرة في الطفولة إلى الإرشاد التشاركي والثقة المنضبطة في المراهقة والرشد.',
      },
    ],
    faqsEn: [
      {
        q: 'Does establishing personal space after marriage constitute cutting ties with parents?',
        a: 'No. Household independence is a normal developmental milestone and aligns fully with filial kindness when respect and steady contact remain.',
      },
      {
        q: 'Do children need the same parenting approach in early childhood and adolescence?',
        a: 'No. Care naturally shifts from direct protection in early childhood toward collaborative guidance and structured trust in adolescence and adulthood.',
      },
    ],
    refIds: ['REF-E-001', 'REF-P-020', 'REF-Q-001', 'REF-T-009', 'REF-I-001'],
  },

  // 2. M07.B03.C01.S01.A02 — البر [standard]
  'M07.B03.C01.S01.A02': {
    articleId: 'M07.B03.C01.S01.A02',
    lastRevisedAt: PHASE33_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والثلاثين (الكتاب الثالث فقط: الأسرة والوالدان): يعالج مفهوم البر بمعناه العملي والأخلاقي القائم على الرحمة والحضور والوفاء، مع منع تحريفه لتبرير الإهانة أو الصمت عن الأذى أو الاستنزاف غير العادل.',
    editorialNoteEn:
      'Phase 33 authoring (Book 3 only: Family & Parents): frames filial kindness (birr) through practical mercy, presence, and faithfulness while explicitly preventing its misuse to justify humiliation, silence under harm, or unfair burnout.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الاجتماعية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, social, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'meaning_and_texts',
        headingAr: 'المعنى الشرعي واللغوي للبر وحقيقته العملية',
        headingEn: 'Scriptural Meaning and Practical Essence of Birr',
        epistemicTag: 'S',
        bodyAr:
          'يتجاوز البر في النصوص الشرعية مجرد الامتثال الشكلي للأوامر إلى سعة الإحسان واللطف وحسن الصحبة والدعاء والوفاء في الحضور والغياب. ففي صحيح البخاري (5971) وصحيح مسلم (2548) سُئل النبي صلى الله عليه وسلم: «من أحق الناس بحسن صحابتي؟» فكرر ذكر الأم ثلاث مرات ثم ذكر الأب، مما يبرز مركزية الرفقة الطيبة والصبر الجميل والرعاية اليومية. كما يجسّد قوله تعالى: «وقل رب ارحمهما كما ربياني صغيرا» (سورة الإسراء: 24) بُعد الرحمة القلبية والتقدير العميق لعناء التربية عبر السنين.',
        bodyEn:
          'In Islamic teaching, birr reaches far beyond mechanical compliance; it encompasses generous kindness, steady companionship, gentle speech, prayer, and faithfulness in both presence and absence. In Sahih al-Bukhari (5971) and Sahih Muslim (2548), when asked who is most deserving of good companionship, the Prophet replied by emphasizing the mother three times before the father, underscoring attentive care and lived mercy. Surah al-Isra (17:24) likewise anchors filial duty in heartfelt compassion: remembering the vulnerability of childhood and praying for mercy upon one’s parents.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'birr_vs_abuse',
        headingAr: 'التمييز بين البر والقبول بالإيذاء أو إهدار الكرامة',
        headingEn: 'Distinguishing Birr From Accepting Harm or Humiliation',
        epistemicTag: 'T',
        bodyAr:
          'من أدق الأخطاء الاجتماعية الخلط بين البر وبين استباحة كرامة الأبناء أو مطالبة المتضرر بتحمل الإساءة الجسدية أو النفسية دون حدود. وتبيّن القراءة المقاصدية للشاطبي أن الشريعة جاءت لحفظ النفس والعقل والكرامة ودرء المفاسد لا لتكريس الأذى. لذلك يتحقق البر أحيانًا بالحضور اللطيف والإنفاق الكريم، ويتحقق في ظروف الإساءة المتكررة بأدب الحديث مع حماية النفس وتنظيم التواصل بحدود آمنة دون سباب أو انتقام أو قطيعة عشوائية. ولا يُشترط لصدق البر أن يشعر الإنسان بالرضا الكامل عن أخطاء والديه، بل يكفي العدل والرحمة ضمن ما يطيقه.',
        bodyEn:
          'A pervasive social distortion equates filial kindness with surrendering personal dignity or enduring ongoing emotional or physical abuse in silence. Al-Shatibi’s purposive reading of Islamic law clarifies that divine guidance aims to safeguard life, mind, and dignity while preventing harm rather than sanctifying mistreatment. In healthy homes, birr flourishes through warm presence and generous support; in households marked by repeated harm, it may take the form of respectful distance, calm speech without retaliation, and protective boundaries. Sincere birr never requires pretending that mistreatment never happened.',
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
      {
        key: 'everyday_expressions',
        headingAr: 'وجوه عملية للبر المتوازن في الحياة المعاصرة',
        headingEn: 'Everyday Expressions of Balanced Filial Kindness',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد دراسات الدعم الأسري والضغط النفسي على مقدمي الرعاية أن العطاء المستدام يعتمد على تقاسم المسؤولية بين الإخوة، والاعتراف بحدود الطاقة الجسدية والنفسية، وتنظيم الزيارات والرعاية بما يمنع الاحتراق الصامت. فالبر لا يُقاس بحجم التضحية المؤذية لصحة الابن أو استقرار أسرته، بل باستمرار الوفاء الواقعي القابل للاستمرار مع الإحسان في القول والتقدير الصادق لفضل الوالدين.',
        bodyEn:
          'Research on family caregiving and psychological strain, including Pinquart and Sörensen’s meta-analysis of caregiver health, demonstrates that sustainable care depends on realistic pacing, shared responsibility among siblings, and attention to the caregiver’s own well-being. Balanced birr is not measured by self-destructive sacrifice that breaks an adult child’s health or marriage, but by steady, realistic faithfulness expressed through respectful tone, attentive check-ins, and equitable family cooperation.',
        bulletsAr: [
          'السؤال المنتظم والمشاركة الواقعية في شؤون الوالدين لا الاكتفاء بالمناسبات.',
          'توزيع أعباء الرعاية بعدل بين الإخوة وفق القدرة والظروف.',
          'طلب المشورة المتخصصة عند تضارب واجبات البر مع الصحة النفسية أو الأمان.',
        ],
        bulletsEn: [
          'Maintaining steady check-ins and practical help rather than holiday-only gestures.',
          'Sharing caregiving responsibilities fairly among siblings according to capacity.',
          'Seeking qualified guidance when obligations feel entangled with emotional exhaustion or safety.',
        ],
        citationIds: ['REF-P-035'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن البر يتحقق حصرًا بالإنفاق المالي ويُغني عن الحضور والكلمة الطيبة.',
      'الاعتقاد بأن طلب الحماية أو التباعد الآمن عند الأذى يُعد عقوقًا مهما كانت الظروف.',
    ],
    misconceptionsEn: [
      'Thinking financial remittances alone fulfill birr without emotional presence or kindness.',
      'Claiming that seeking safety or respectful distance from repeated harm automatically equals disrespect.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز أن يضع الابن الراشد حدودًا للزيارة أو النقاش المؤذي؟',
        a: 'نعم؛ وضع حدود هادئة تحفظ الكرامة وتمنع تكرار الأذى لا ينافي البر متى بقي الخطاب محترمًا دون إساءة أو شماتة.',
      },
      {
        q: 'كيف يتصرف من تباعدت به السبل بسبب العمل أو السفر؟',
        a: 'تساعد المكالمات المنتظمة، وتقاسم الرعاية مع الإخوة أو المختصين الموثوقين، والوفاء بالدعاء وحسن التواصل في صيانة البر واقعيًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Can an adult child set limits around visits or hurtful conversations?',
        a: 'Yes. Calm boundaries that protect dignity and interrupt repeated harm are compatible with birr when speech remains respectful and free of spite.',
      },
      {
        q: 'How can someone practice birr while living far away for work?',
        a: 'Regular phone or video contact, coordinated financial or logistical support with siblings, and trustworthy local care arrangements sustain real faithfulness across distance.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-P-035', 'REF-I-001'],
  },

  // 3. M07.B03.C01.S01.A03 — حقوق الوالدين [elevated]
  'M07.B03.C01.S01.A03': {
    articleId: 'M07.B03.C01.S01.A03',
    lastRevisedAt: PHASE33_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والثلاثين (الكتاب الثالث فقط: الأسرة والوالدان) — مستوى حساسية مرتفع: يحرّر حقوق الوالدين وحدود الطاعة المشروعة، ويفصل بين التوقير الديني وبين الاستغلال أو تعطيل رشد الأبناء أو تبرير الإكراه.',
    editorialNoteEn:
      'Phase 33 authoring (Book 3 only: Family & Parents) — elevated sensitivity: clarifies parental rights and lawful boundaries of obedience, separating religious reverence from coercion, exploitation, or suppressing an adult child’s legitimate agency.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو الفقهية أو النفسية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, juristic, psychological, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'scope_of_rights',
        headingAr: 'الحقوق الثابتة للوالدين وضوابط الطاعة الشرعية',
        headingEn: 'Established Parental Rights and Limits of Obedience',
        epistemicTag: 'S',
        bodyAr:
          'تثبت للوالدين حقوق عظيمة في الاحترام، والنفقة بالمعروف عند الحاجة، والرعاية، والدعاء، وحسن الصحبة. غير أن الطاعة في الإسلام ليست مطلقة بلا قيود؛ إذ يضع الحديث المتفق عليه في صحيح البخاري (7257) وصحيح مسلم (1840) القاعدة الحاكمة: «لا طاعة في معصية الله، إنما الطاعة في المعروف». كما توضح سورة لقمان (الآية: 15) اجتماع الموقفين معًا دون تناقض: عدم الطاعة في الباطل أو ما يضر بالدين، مع استمرار المصاحبة بالمعروف في الدنيا.',
        bodyEn:
          'Parents hold substantial rights to honor, dignified support when in need, companionship, prayer, and courteous speech. Yet obedience in Islamic jurisprudence is never boundless. The agreed-upon hadith in Sahih al-Bukhari (7257) and Sahih Muslim (1840) establishes the governing rule: there is no obedience in disobedience to God; obedience exists only in what is morally sound. Surah Luqman (31:15) similarly holds both duties together without contradiction: declining wrongful demands while still accompanying parents in worldly kindness.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'fiqh_nuance_and_autonomy',
        headingAr: 'التفريق بين الحكم الشرعي والاختلاف الفقهي والأعراف',
        headingEn: 'Separating Ruling, Juristic Nuance, and Social Custom',
        epistemicTag: 'T',
        bodyAr:
          'ناقش الفقهاء عبر العصور حدود إلزام الولد البالغ بأمر والديه في المسائل الشخصية البحتة كاختيار التخصص الدراسي أو شريك الحياة أو مكان الإقامة؛ فلم يجمع العلماء على إطلاق الطاعة في كل شأن مباح، بل فرّق كثير منهم بين ما يجلب نفعًا مشروعًا أو يدفع مفسدة حقيقية وبين ما يلحق ضررًا بالغًا بالابن أو يتعارض مع رشده واستقلاله المسؤول. وتؤكد قواعد المقاصد عند الشاطبي أن دفع الضرر مقدم، فلا يُوظَّف حق الوالدين لإجبار الابن أو البنت على زواج غير مرغوب، أو حرمانهما من حقوق مشروعة، أو التحكم المستمر في أسرة الابن بعد زواجه.',
        bodyEn:
          'Classical jurists carefully debated the limits of parental command over an adult child’s personal decisions—such as career path, spouse selection, or place of residence. There is no scholarly consensus granting unconditional control over every permissible personal choice; many scholars distinguished reasonable requests rooted in care from mandates that impose genuine harm or override responsible agency. Under al-Shatibi’s purposive framework, preventing harm remains foundational, meaning parental rights cannot be used to coerce marriage, strip legitimate entitlements, or control an adult child’s household after marriage.',
        citationIds: ['REF-T-009'],
      },
      {
        key: 'healthy_refusal',
        headingAr: 'أدب الرفض الواضح عند تعارض الطلب مع الأمان أو الرشد',
        headingEn: 'Respectful Refusal When Demands Conflict With Safety or Agency',
        epistemicTag: 'P',
        bodyAr:
          'يوضح المنظور النسقي لمينوتشين أن نضج الفرد يتعزز حين يستطيع قول «لا» بوضوح وهدوء دون انفعالات عدائية أو استسلام قسري يؤدي إلى تراكم الحقد والانفجار لاحقًا. فالمسؤولية تجاه الوالدين لا تعني إلغاء الضمير الشخصي أو إهمال واجب حماية الزوجة أو الأطفال، بل تتطلب لغة صريحة وهادئة تؤكد الاحترام مع الثبات على الحدود المشروعة.',
        bodyEn:
          'Minuchin’s structural family perspective highlights that personal maturity grows when an adult can say no calmly and clearly—neither erupting in hostility nor collapsing into resentful compliance that breeds long-term bitterness. Honoring parents never requires silencing one’s conscience or neglecting responsibilities toward one’s spouse and children. It calls for steady, courteous honesty that upholds respect while maintaining legitimate personal boundaries.',
        bulletsAr: [
          'التعبير عن الرفض باختصار وهدوء دون تبرير مطوّل يفتح باب الاستنزاف.',
          'تجنب المقارنات الجارحة أو استدعاء أخطاء الماضي عند الحسم.',
          'طلب وساطة موثوقة أو توجيه فقهي ونفسي متزن عند اشتداد الخلاف.',
        ],
        bulletsEn: [
          'Communicating refusal briefly and calmly without exhaustive defensive arguments.',
          'Avoiding hurtful comparisons or dredging up old grievances during boundary conversations.',
          'Seeking qualified juristic or family counseling when expectations collide sharply.',
        ],
        citationIds: ['REF-P-020', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الدعوى بأن إجماع العلماء يفرض طاعة الوالدين في كل اختيار شخصي مباح حتى لو أضر بمستقبل الابن.',
      'الخلط بين مخالفة رأي الوالدين بأدب وبين العقوق الشرعي المذموم.',
    ],
    misconceptionsEn: [
      'Claiming scholarly consensus requires obeying parents in every personal choice even when it inflicts real harm.',
      'Equating polite disagreement over personal decisions with condemned filial ingratitude.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد رفض الزواج ممن لا يرتاح إليه الابن أو الابنة عقوقًا؟',
        a: 'لا؛ الاختيار الرشيد في الزواج حق مشروع لا يُلغيه الضغط الأسري، ويُحترم الوالدان بالحوار والوضوح دون قبول إكراه يضر بالطرفين.',
      },
      {
        q: 'كيف يتوازن حق الوالدين مع حق الزوجة والأولاد؟',
        a: 'تُعطى كل علاقة حقها بالعدل دون إهدار طرف لحساب الآخر، وتُراعى الأولويات العملية والقدرة المتاحة بتفاهم صريح.',
      },
    ],
    faqsEn: [
      {
        q: 'Is declining a marriage proposed by parents considered disobedience?',
        a: 'No. Free, informed consent is a protected personal right in marriage. Parents are honored through respectful dialogue without accepting coercion.',
      },
      {
        q: 'How are parental rights balanced against duties to a spouse and children?',
        a: 'Each relationship carries real, distinct obligations fulfilled through justice, honest pacing, and mutual respect rather than sacrificing one family role to appease another.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-P-020', 'REF-I-001'],
  },

  // 4. M07.B03.C01.S01.A04 — مسؤولية الأب [standard]
  'M07.B03.C01.S01.A04': {
    articleId: 'M07.B03.C01.S01.A04',
    lastRevisedAt: PHASE33_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والثلاثين (الكتاب الثالث فقط: الأسرة والوالدان): يعالج مسؤولية الأب بوصفها حضورًا عاطفيًا وتربويًا وقدوة أخلاقية لا تقتصر على الإنفاق المالي، مع رفض اختزال الأبوة في القسوة أو التسلط.',
    editorialNoteEn:
      'Phase 33 authoring (Book 3 only: Family & Parents): presents the father’s role as emotional presence, ethical mentorship, and active care rather than financial provision alone, rejecting equations of fatherhood with harshness or dominance.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الاجتماعية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, social, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'beyond_provision',
        headingAr: 'الأبوة بين مسؤولية الإنفاق والحضور العاطفي الحي',
        headingEn: 'Fatherhood Between Provision and Emotional Presence',
        epistemicTag: 'S',
        bodyAr:
          'يتحمّل الأب في التصور الإسلامي أمانة الرعاية الشاملة كما في الحديث المتفق عليه في صحيح البخاري (893) وصحيح مسلم (1829): «ألا كلكم راع وكلكم مسؤول عن رعيته... والرجل راع على أهل بيته وهو مسؤول عن رعيته». ولا تقتصر هذه الرعاية على الطعام والسكن، بل تشمل الحنان، والاستماع، والقدوة في الصدق والاعتذار عند الخطأ، وحفظ التوازن بين الحزم والرفق، مصداقًا لقوله تعالى: «يا أيها الذين آمنوا قوا أنفسكم وأهليكم نارا» (سورة التحريم: 6) بالتربية الواعية لا بالتخويف.',
        bodyEn:
          'In Islamic ethics, fatherhood embodies comprehensive stewardship, anchored in the agreed-upon hadith in Sahih al-Bukhari (893) and Sahih Muslim (1829): each person is a shepherd responsible for those in their care, and a man is a shepherd over his household. Stewardship extends well beyond housing and income to encompass warmth, listening, honest modeling including apologizing when wrong, and balanced firmness paired with mercy—reflecting the Quranic call to protect one’s family (Surah at-Tahrim, 66:6) through thoughtful guidance rather than intimidation.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'developmental_impact',
        headingAr: 'أثر الحضور الأبوي في الأمان النفسي وتنوع السياقات',
        headingEn: 'Psychological Contributions of Paternal Involvement',
        epistemicTag: 'P',
        bodyAr:
          'تشير بحوث التعلّق وأبحاث التربية المشتركة إلى أن مشاركة الأب المنتظمة في الرعاية اليومية، واللعب، ومتابعة التعلم، ودعم الأم تخفف الضغط على الأسرة وتعزز إحساس الطفل بالأمان وتعلّم ضبط الانفعال. وفي الوقت نفسه يلتزم التحليل العلمي بالدقة فلا يطلق أحكامًا حتمية ضد الأسر التي غاب فيها الأب بسبب الوفاة أو الظروف الخارجة عن الإرادة؛ إذ تتعدد عوامل الحماية، ويمكن لأدوار الأقارب والداعمين الموثوقين والأم المتزنة أن توفر بيئة نمو صحية ومتماسكة.',
        bodyEn:
          'Attachment research and coparenting scholarship—including Feinberg’s ecological coparenting framework—indicate that regular paternal involvement in daily care, play, school support, and partnership with the mother reduces family strain and supports children’s emotional security and self-regulation. Rigorous science also avoids deterministic verdicts about single-parent or bereaved households: protective factors are diverse, and committed mothers, extended kin, and trustworthy mentors can foster deeply healthy development when a father is absent.',
        citationIds: ['REF-E-001', 'REF-P-033'],
      },
      {
        key: 'humble_authority',
        headingAr: 'تجاوز صورة الأب القاسي إلى القدوة الرحيمة',
        headingEn: 'Moving Beyond Harsh Authority to Compassionate Leadership',
        epistemicTag: 'I',
        bodyAr:
          'تربط بعض الأعراف المحلية بين الهيبة الأبوية وبين الغضب المستمر أو كتمان المشاعر. غير أن الصرامة المنفصلة عن الرحمة تزرع الخوف والتكتم بدل الثقة والانضباط الداخلي. ويقوم الدور الأبوي الراشد على الجمع بين الثبات على القيم والقدرة على الاحتواء، والإنصات للأبناء دون سخرية، واحترام خصوصيتهم المتدرجة مع كبرهم، وتخصيص وقت مستمر يعبر فيه الأب عن حبه بالفعل والكلمة.',
        bodyEn:
          'Certain cultural habits conflate paternal respect with chronic anger or emotional stoicism. Yet firmness divorced from compassion cultivates fear and secrecy rather than integrity and inner discipline. Mature fatherhood integrates principled consistency with genuine tenderness: listening without ridicule, honoring age-appropriate privacy, acknowledging personal limitations, and offering unhurried time that communicates love in both word and action.',
        bulletsAr: [
          'ممارسة الاعتذار الصادق عند صدور غضب أو خطأ غير مقصود.',
          'تخصيص وقت فردي منتظم لكل ابن بعيدًا عن التوبيخ والدراسة.',
          'مشاركة مسؤولية المنزل ورعاية الصغار احترامًا لتعب الأم وقدوة للأبناء.',
        ],
        bulletsEn: [
          'Modeling sincere apology after moments of impatience or misjudgment.',
          'Setting aside regular one-on-one time with each child beyond academics or discipline.',
          'Sharing daily household and caregiving tasks to support the mother and model partnership.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن قيام الأب بالإنفاق المادي يعفيه من المشاركة اليومية في التربية والرعاية العاطفية.',
      'الظن بأن إظهار الحنان والتقارب مع الأبناء يُضعف هيبة الأب واحترامه.',
    ],
    misconceptionsEn: [
      'Assuming financial provision exempts a father from daily caregiving and emotional presence.',
      'Believing visible affection and warmth diminish a father’s dignity or authority.',
    ],
    faqsAr: [
      {
        q: 'كيف يحقق الأب حضورًا فعالًا رغم طول ساعات العمل؟',
        a: 'العبرة بجودة الوقت وانتظامه أكثر من طوله؛ فدقائق صادقة من الاستماع اليومي واللعب أو تناول الطعام دون هواتف تصنع أثرًا عميقًا ومستمرًا.',
      },
      {
        q: 'هل يُقصد بالحزم الأبوي استخدام التهديد أو العقاب الجسدي؟',
        a: 'لا؛ الحزم التربوي هو وضوح القواعد وثباتها بهدوء وعدل، بخلاف التهديد والعنف اللذين يقوضان الأمان النفسي والثقة.',
      },
    ],
    faqsEn: [
      {
        q: 'How can a father remain meaningfully present despite demanding work hours?',
        a: 'Consistency and presence matter more than sheer duration; brief daily routines of undistracted listening, shared meals, or play build lasting trust.',
      },
      {
        q: 'Does paternal firmness require threats or harsh punishment?',
        a: 'No. Healthy firmness means clear, steady, fair expectations delivered calmly, whereas threats and violence undermine safety and trust.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-E-001', 'REF-P-033', 'REF-I-001'],
  },

  // 5. M07.B03.C01.S01.A05 — مسؤولية الأم [standard]
  'M07.B03.C01.S01.A05': {
    articleId: 'M07.B03.C01.S01.A05',
    lastRevisedAt: PHASE33_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والثلاثين (الكتاب الثالث فقط: الأسرة والوالدان): يعالج مسؤولية الأم بوصفها قيادة ورعاية إنسانية كبرى، مع التأكيد على حق الأم الأصيل في الراحة والدعم والتقدير وعدم تحميلها وحدها عناء الأسرة أو لومها على كل خلل.',
    editorialNoteEn:
      'Phase 33 authoring (Book 3 only: Family & Parents): frames the mother’s role as vital nurturing leadership while affirming her inherent right to rest, support, and recognition, rejecting cultural scripts that load the entire family burden or blame onto mothers alone.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الاجتماعية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, social, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'nurturing_and_recognition',
        headingAr: 'مكانة الأم ومسؤوليتها في الرعاية والتنشئة',
        headingEn: 'The Mother’s Role in Nurturing and Stewardship',
        epistemicTag: 'S',
        bodyAr:
          'تحتل الأم في النصوص الشرعية مكانة عالية من التقدير والوفاء؛ ففي صحيح البخاري (5971) وصحيح مسلم (2548) قُدِّمت صحبتها على الأب ثلاث مرات، وفي حديث المسؤولية المتفق عليه (البخاري: 893؛ مسلم: 1829) ذُكرت المرأة بوصفها راعية ومسؤولة في بيتها. وتلتقي هذه المكانة مع إقرار القرآن بمشقة الحمل والوضع والإرضاع (سورة لقمان: 14؛ سورة الأحقاف: 15)، مما يوجب الاعتراف بالجهد الجسدي والنفسي الفعلي الذي تبذله الأم لا اختزاله في واجب صامت غير مرئي.',
        bodyEn:
          'Islamic texts accord motherhood profound honor and gratitude: Sahih al-Bukhari (5971) and Sahih Muslim (2548) emphasize companionship to the mother three times before the father, and the stewardship hadith (Bukhari 893; Muslim 1829) affirms her leadership and responsibility in the home. The Quran likewise explicitly acknowledges the physical and emotional labor of pregnancy, childbirth, and nursing (Surah Luqman, 31:14; Surah al-Ahqaf, 46:15), calling families to recognize real effort rather than rendering it invisible.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'wellbeing_and_equity',
        headingAr: 'حق الأم في الراحة والدعم ورفض ثقافة لوم الأم',
        headingEn: 'Maternal Well-Being and Rejecting Mother-Blame',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر الأدبيات النفسية الحديثة حول ضغط الرعاية والتشارك الوالدي أن الاستنزاف المزمن للأم، وغياب المساندة العملية من الزوج والأسرة الممتدة، يزيدان خطر الإرهاق النفسي واضطرابات المزاج، ويؤثران في جودة التفاعل داخل البيت كله. كما تؤكد البحوث متعددة العوامل رفض تحميل الأم وحدها مسؤولية كل تعثر سلوكي أو دراسي أو نفسي يصيب الأبناء؛ فالأم إنسان يحتاج إلى النوم، والخصوصية، والرعاية الصحية، والفرصة للنمو، لا آلة عطاء بلا حدود أو كبش فداء لأزمات الأسرة.',
        bodyEn:
          'Contemporary research on caregiver burden and coparenting—including Pinquart and Sörensen’s meta-analysis and Feinberg’s ecological framework—shows that chronic maternal exhaustion and unequal domestic support elevate stress and mood vulnerability while straining the entire household climate. Multifactorial developmental science also rejects mother-blaming narratives that assign every behavioral, academic, or emotional challenge solely to mothers. A mother is a full human being with legitimate needs for rest, healthcare, privacy, and support—not an endless source of unpaid endurance.',
        citationIds: ['REF-P-035', 'REF-P-033'],
      },
      {
        key: 'shared_support',
        headingAr: 'من «المثالية المرهِقة» إلى الرعاية الكافية المتوازنة',
        headingEn: 'Moving From Exhausting Perfectionism to Supported Care',
        epistemicTag: 'I',
        bodyAr:
          'تدفع المقارنات الاجتماعية والرقمية بعض الأمهات إلى شعور دائم بالتقصير والذنب، سواء كنّ عاملات خارج المنزل أو متفرغات لرعاية البيت. وتقدم الحكمة التربوية والزاهدية ميزانًا أرحم: تقديم رعاية صادقة ومستقرة بقدر الطاقة الواقعية، وتفويض المهام المشتركة دون حرج، وطلب الدعم النفسي والطبي مبكرًا عند ظهور علامات الإنهاك أو الاكتئاب بعد الولادة أو القلق المستمر.',
        bodyEn:
          'Social and digital comparisons frequently trap mothers in chronic guilt and self-criticism, whether they work outside the home or focus full-time on family care. Balanced guidance offers a more merciful standard: offering sincere, steady care within realistic limits, delegating shared household work without shame, and seeking timely medical or psychological support when signs of burnout, postpartum distress, or persistent anxiety emerge.',
        bulletsAr: [
          'تجنب تقييم جودة الأمومة وفق معايير مثالية غير واقعية.',
          'مشاركة الأب والأبناء في المسؤوليات اليومية بما يتناسب مع أعمارهم.',
          'إتاحة أوقات راحة حقيقية للأم ورعاية صحية منتظمة دون شعور بالذنب.',
        ],
        bulletsEn: [
          'Avoiding unrealistic perfectionist yardsticks when evaluating motherhood.',
          'Involving the father and age-appropriate children in daily household responsibilities.',
          'Protecting genuine rest and routine healthcare for mothers free of guilt.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الأم الجيدة لا تشعر بالتعب أو الغضب ولا تحتاج إلى استراحة أو دعم نفسي.',
      'تحميل الأم وحدها مسؤولية سلوك الأبناء وإهمال أثر الأب والبيئة والمدرسة والعوامل الوراثية.',
    ],
    misconceptionsEn: [
      'Believing a good mother never feels tired, frustrated, or in need of rest and support.',
      'Holding mothers solely responsible for children’s outcomes while ignoring fathers, peers, schools, and biology.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد طلب الأم للمساعدة في المنزل أو التربية علامة على التقصير؟',
        a: 'لا؛ توزيع المهام وطلب المساندة الأسرية أو التخصصية دليل نضج يحمي صحة الأم واستقرار البيت كله.',
      },
      {
        q: 'كيف يؤثر التوتر بعد الولادة في نظرة الأم لنفسها؟',
        a: 'قد تضخّم التغيرات الهرمونية والضغوط والسهر مشاعر الذنب؛ لذا يُنصح بتقييم طبي ونفسي مبكر دون لوم أو تهميش.',
      },
    ],
    faqsEn: [
      {
        q: 'Does asking for help with housework or parenting reflect failure as a mother?',
        a: 'No. Sharing duties and seeking family or professional support demonstrates wisdom that protects both maternal health and household stability.',
      },
      {
        q: 'How can postpartum exhaustion distort a mother’s self-evaluation?',
        a: 'Sleep deprivation, hormonal shifts, and intense demands can amplify guilt and distress; early medical and psychological evaluation helps far more than self-blame.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-035', 'REF-P-033', 'REF-I-001'],
  },

  // 6. M07.B03.C01.S01.A06 — التربية المشتركة [standard]
  'M07.B03.C01.S01.A06': {
    articleId: 'M07.B03.C01.S01.A06',
    lastRevisedAt: PHASE33_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والثلاثين (الكتاب الثالث فقط: الأسرة والوالدان): يتناول التربية المشتركة بوصفها تحالفًا تربويًا متسقًا بين الوالدين يحمي الأبناء من التناقض والانقسام، مع الإشارة إلى خصوصية ترتيبها عند الانفصال بما يصون مصلحة الطفل.',
    editorialNoteEn:
      'Phase 33 authoring (Book 3 only: Family & Parents): explores coparenting as a coordinated caregiving alliance that shields children from contradiction and triangulation, including structured arrangements following separation in the child’s best interest.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الاجتماعية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, social, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'coparenting_framework',
        headingAr: 'أركان التحالف التربوي المشترك في علم النفس الأسري',
        headingEn: 'Core Pillars of the Coparenting Alliance',
        epistemicTag: 'P',
        bodyAr:
          'لا تعني التربية المشتركة تطابق شخصيتي الأب والأم، بل اتفاقهما على إطار واضح يحفظ للطفل الثبات والأمان. ويحدد نموذج فاينبرغ للتربية المشتركة أربعة أبعاد رئيسية: الاتفاق على المبادئ التربوية، والتوزيع العادل لمهام الرعاية، والمساندة المتبادلة بدل التقويض، وإدارة الخلافات الزوجية دون تحويل الطفل إلى طرف أو وسيط. كما يوضح الإطار النسقي لمينوتشين أن كسر جبهة الوالدين بالتناقض العلني أو الاستقطاب يربك الأطفال ويدفعهم إلى القلق أو التلاعب غير الواعي بحثًا عن الاستقرار.',
        bodyEn:
          'Effective coparenting does not require parents to share identical personalities; it asks them to uphold a consistent frame that gives children predictability and emotional safety. Feinberg’s ecological coparenting framework identifies four core dimensions: agreement on childrearing values, fair division of caregiving labor, mutual support rather than undermining, and managing interparental conflict without pulling children into the middle. Minuchin’s structural theory similarly warns that public undermining or triangulation destabilizes children and increases anxiety.',
        citationIds: ['REF-P-033', 'REF-P-020'],
      },
      {
        key: 'justice_and_consultation',
        headingAr: 'الشورى والعدل والرحمة في التوجيه اليومي',
        headingEn: 'Consultation, Justice, and Mercy in Shared Parenting',
        epistemicTag: 'Q',
        bodyAr:
          'تنسجم التربية المشتركة مع مبدأ الشورى والتشاور بالمعروف بين الوالدين ومبدأ العدل في المعاملة والتوازن بين الرحمة والحزم. وعندما يتداول الأب والأم قواعد النوم والدراسة والمكافآت والهواتف في جلسة هادئة بعيدًا عن مسمع الأطفال، تنحسر المفاجآت وتقل حدة التوتر اليومي، ويدرك الأبناء أن الأسرة تحكمها قيم مشتركة عادلة لا أمزجة متقلبة.',
        bodyEn:
          'Shared parenting aligns naturally with Islamic principles of mutual consultation, justice, and balanced mercy. When parents confer privately about routines for sleep, schooling, screens, and discipline—away from children’s ears—daily surprises and friction drop sharply, and children experience household rules as principled and fair rather than arbitrary or mood-driven.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'separated_coparenting',
        headingAr: 'التربية المشتركة المتوازنة في حالات الانفصال',
        headingEn: 'Coordinated Parenting After Separation When Safe',
        epistemicTag: 'P',
        bodyAr:
          'عند وقوع الانفصال، تظل حماية الطفل من النزاع والتشويه المتبادل أولوية حاسمة. وتبيّن المراجعة التي قدمها هارولد وسيلرز حول النزاع بين الوالدين وصحة النشء أن بقاء الصراع العلني مستعرًا يشكّل عامل خطر مهمًا للاضطرابات الانفعالية والسلوكية لدى الأطفال. وعليه فإن الاتفاق المكتوب الواضح على مواعيد الرعاية والمدرسة والعلاج يوفّر استقرارًا عمليًا، مع استثناء حالات الخطر أو الإساءة حيث تُقدّم الحماية القانونية والمتخصصة على أي تواصل مباشر بين الوالدين.',
        bodyEn:
          'Following separation, shielding children from ongoing conflict and disparagement remains paramount. As Harold and Sellers show in their review of interparental conflict and youth psychopathology, persistent, hostile, unresolved conflict represents a substantial risk factor for emotional and behavioral difficulties in children. Clear, structured agreements around schedules, schooling, and healthcare create practical predictability—except in unsafe or abusive contexts, where legal and professional safeguards take priority over direct contact.',
        bulletsAr: [
          'مناقشة الخلافات التربوية على انفراد لا أمام الأبناء.',
          'تجنب تشويه صورة الطرف الآخر أو إجبار الطفل على الانحياز.',
          'اعتماد جداول واضحة ومتابعة موحّدة للشؤون الصحية والدراسية.',
        ],
        bulletsEn: [
          'Discussing parenting disagreements privately rather than in front of children.',
          'Avoiding disparaging the other parent or forcing children to take sides.',
          'Maintaining clear schedules and unified tracking for health and schooling.',
        ],
        citationIds: ['REF-P-034', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن اختلاف أسلوب اللعب أو الحديث بين الأب والأم يفسد التربية المشتركة بالضرورة.',
      'الظن بأن انتهاء الزواج يُنهي الحاجة إلى تنظيم هادئ لاحتياجات الأبناء مع مراعاة الأمان.',
    ],
    misconceptionsEn: [
      'Assuming natural differences in play style or personality automatically ruin coparenting.',
      'Believing divorce ends the responsibility to coordinate children’s care safely and respectfully.',
    ],
    faqsAr: [
      {
        q: 'كيف نتعامل مع موقف عارض أمام الطفل إذا اختلف رأينا فوريًا؟',
        a: 'إذا لم يكن في الموقف خطر، يُدعم استقرار الموقف مؤقتًا ثم يُناقَش بهدوء لاحقًا على انفراد للوصول إلى اتفاق مستقبلي واضح.',
      },
      {
        q: 'هل يجب إجبار الأم أو الأب على التواصل المباشر في وجود أذى أو تهديد؟',
        a: 'لا؛ في حالات الخطر أو الإساءة يُنصح بترتيب التواصل عبر قنوات محمية أو وسطاء مهنيين وبإشراف مختصين يحمون السلامة.',
      },
    ],
    faqsEn: [
      {
        q: 'How should parents respond in the moment when they disagree in front of a child?',
        a: 'Unless safety is at stake, pause escalation, avoid undermining each other publicly, and resolve the rule privately afterward for future consistency.',
      },
      {
        q: 'Is direct coparenting communication required when abuse or threats are present?',
        a: 'No. In unsafe situations, protective, structured channels overseen by qualified professionals should replace direct contact to keep everyone safe.',
      },
    ],
    refIds: ['REF-P-033', 'REF-P-020', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-034', 'REF-I-001'],
  },

  // 7. M07.B03.C01.S01.A07 — التعامل مع الخلافات [high_sensitivity]
  'M07.B03.C01.S01.A07': {
    articleId: 'M07.B03.C01.S01.A07',
    lastRevisedAt: PHASE33_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والثلاثين (الكتاب الثالث فقط: الأسرة والوالدان) — مستوى حساسية عالية: يتناول أثر النزاع الأسري المزمن في الأبناء، ويفرّق بدقة بين الخلاف الطبيعي والإساءة أو العنف، ويحذّر من الوساطة غير الآمنة دون اختلاق أرقام طوارئ أو تقديم تشخيصات.',
    editorialNoteEn:
      'Phase 33 authoring (Book 3 only: Family & Parents) — high sensitivity: examines the impact of chronic family conflict on children, distinguishes ordinary disagreement from abuse or violence, and warns against unsafe mediation without fabricating hotlines or offering personal diagnoses.',
    reviewNoteAr:
      'مقال عالي الحساسية منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو السريرية أو النفسية أو القانونية البشرية بعد، ولا يغني هذا المحتوى عن الحماية المتخصصة.',
    reviewNoteEn:
      'High-sensitivity article internally published only after the 16-step internal cycle; human Sharia, clinical, psychological, and legal reviews have not started yet, and this content does not replace specialized protection.',
    sections: [
      {
        key: 'conflict_vs_abuse',
        headingAr: 'التفريق بين الخلاف الأسري الطبيعي والإساءة المتكررة',
        headingEn: 'Distinguishing Normal Disagreement From Abuse and Harm',
        epistemicTag: 'P',
        bodyAr:
          'تنشأ الخلافات الطبيعية في كل بيت بسبب اختلاف الآراء أو ضغوط العيش، وتتميز بإمكانية التراجع والإنصاف وإصلاح العلاقة دون خوف دائم. أما الإساءة والعنف والإهمال المتكرر فتتسم بنمط من السيطرة، أو التهديد، أو الإهانة المستمرة، أو الحرمان القسري، أو الإيذاء الجسدي، بما يسلب الشعور بالأمان ويوقع ضررًا نفسيًا أو جسديًا متراكمًا. وتوضح المراجعة السنوية لهارولد وسيلرز أن تعرّض الأطفال والشباب لنزاع شديد متكرر ومشحون بالعداء يرتبط بزيادة القلق والاكتئاب والمشكلات السلوكية، غير أن النتائج تتباين بحسب شدة النزاع وتوافر عوامل الحماية والأمان.',
        bodyEn:
          'Ordinary disagreements arise in every family around differing priorities or daily stress, and remain repairable through fairness and calm apology without lasting fear. Abuse, violence, and chronic neglect are fundamentally different: they involve recurring patterns of intimidation, coercion, humiliation, forced deprivation, or physical harm that erode safety and inflict cumulative distress. In their annual research review, Harold and Sellers demonstrate that exposure to frequent, intense, and unresolved interparental conflict is linked to heightened risk for youth anxiety, depression, and behavioral difficulties, modulated by protective relationships and safety.',
        citationIds: ['REF-P-034', 'REF-P-026'],
      },
      {
        key: 'unsafe_mediation',
        headingAr: 'متى تصلح الوساطة الأسرية ومتى لا تكون آمنة؟',
        headingEn: 'When Family Mediation Helps—and When It Is Unsafe',
        epistemicTag: 'E',
        bodyAr:
          'تنجح الوساطة الأسرية الهادئة في الخلافات المتكافئة التي يسعى فيها الطرفان بصدق إلى الإصلاح دون خوف أو تهديد، وقد تنسجم مع مبدأ التحكيم بالعدل والإصلاح بالمعروف. لكن حين يوجد عنف جسدي، أو تهديد، أو سيطرة قسرية، أو استغلال، أو خلل حاد في موازين القوة، فإن إجبار المتضرر على جلسات مصالحة أو تحميله مسؤولية الحفاظ على تماسك الأسرة يزيد الخطر ولا يُعد إصلاحًا. فالحماية والأمان الجسدي والنفسي حق سابق على أي وساطة أو مصالحة، ولا يلوم المنهج المهني المتضرر ولا يطلب منه الصمت باسم الستر أو الصبر.',
        bodyEn:
          'Calm family mediation can be constructive when disagreements occur between roughly equal parties willing to negotiate safely and in good faith. However, whenever physical violence, threats, coercive control, exploitation, or severe power imbalances exist, pressuring a harmed person into reconciliation sessions or insisting they endure mistreatment to preserve family unity increases danger rather than healing. Under trauma-informed and World Health Organization mental health guidance, physical and emotional safety always precedes mediation or reconciliation, and the harmed person is never blamed or told to stay silent in the name of patience or secrecy.',
        citationIds: ['REF-E-003', 'REF-P-026'],
      },
      {
        key: 'ethics_and_support',
        headingAr: 'ضوابط حماية الأبناء وحدود تدخل الأقارب',
        headingEn: 'Protecting Children and Limits of Informal Intervention',
        epistemicTag: 'Q',
        bodyAr:
          'يدعو الميزان الشرعي إلى العدل وإبعاد البغي وعدم التعاون على الإثم والعدوان (سورة النساء: 135؛ سورة المائدة: 2)، مع تحريم الضرر وإيذاء المستضعفين. ويلتزم الأقارب بحدودهم فلا يُحمَّل الأطفال مسؤولية حمل الرسائل أو التحكيم بين الكبار، كما لا يُنصح غير المتخصصين بتقديم وصفات نفسية أو قرارات مصيرية في حالات الخطر. وعند تصاعد التهديد أو الأذى، يحتاج المعنيون إلى دعم مهني متخصص وخدمات حماية محلية مرخصة تناسب واقعهم القانوني والاجتماعي دون تأخير أو تعريض أنفسهم لخطوات قد تزيد الخطر.',
        bodyEn:
          'Islamic ethics commands justice even when it challenges one’s own kin (Surah an-Nisa, 4:135) and forbids cooperating in harm or aggression (Surah al-Ma’idah, 5:2). Extended relatives must honor healthy limits: children should never be pressed into carrying messages, mediating adult disputes, or keeping dangerous secrets, and non-specialists should not prescribe clinical interventions during crisis. When risk, coercion, or violence escalates, affected individuals require qualified professional support and lawful local protective services tailored to their circumstances—without taking steps that could heighten immediate danger.',
        bulletsAr: [
          'إبعاد الأبناء عن مشاهد التهديد والشتم والنقاشات الحادة.',
          'عدم جعل المصالحة أو الصمت شرطًا لحماية الشخص المتضرر.',
          'التوجه إلى مختصين نفسيين أو جهات حماية مرخصة عند وجود أذى أو خوف متكرر.',
        ],
        bulletsEn: [
          'Keeping children away from threats, verbal hostility, and escalating arguments.',
          'Never treating reconciliation or silence as a precondition for personal safety.',
          'Engaging qualified clinicians or lawful local protection services when harm or fear persists.',
        ],
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار كل خلاف أسري عنفًا، أو بالمقابل تهوين العنف المتكرر ووصفه بأنه «مجرد خلاف بسيط».',
      'الظن بأن إجبار الضحية على التسامح الفوري أو الصمت يحفظ الأسرة ويُصلح المعتدي.',
    ],
    misconceptionsEn: [
      'Treating every ordinary disagreement as abuse—or conversely minimizing repeated violence as a minor argument.',
      'Assuming immediate forced forgiveness or silence heals the family or reforms harmful behavior.',
    ],
    faqsAr: [
      {
        q: 'هل يجب التحلي بالهدوء داخل البيت دائمًا حتى عند وجود تهديد حقيقي؟',
        a: 'لا؛ في وجود خطر جسدي أو تهديد متكرر، تصبح سلامة النفس والأبناء أولوية فورية مقدمة على النقاش، وتُطلب الحماية المتخصصة الآمنة محليًا.',
      },
      {
        q: 'ما الذي ينبغي تجنبه مع الطفل بعد شجار شهده بين والديه؟',
        a: 'تجنب لوم الطفل أو دفعه للانحياز لأحد الطرفين، ومطمأنته بأن الخلاف مسؤولية الكبار لا بسببه، وإصلاح الجو العام بهدوء وأمان.',
      },
    ],
    faqsEn: [
      {
        q: 'Should someone stay quiet and keep trying to talk when there is a real threat of harm?',
        a: 'No. When physical danger or intimidation exists, immediate safety for oneself and any children comes before discussion, supported by lawful local protection and professionals.',
      },
      {
        q: 'What should parents avoid saying to a child after witnessing an adult argument?',
        a: 'Avoid blaming the child, pressuring them to choose sides, or turning them into a confidant; reassure them clearly that adult conflict is the adults’ responsibility.',
      },
    ],
    refIds: ['REF-P-034', 'REF-P-026', 'REF-E-003', 'REF-Q-001', 'REF-T-009', 'REF-I-001'],
  },

  // 8. M07.B03.C01.S01.A08 — الوالدان المسنان [high_sensitivity]
  'M07.B03.C01.S01.A08': {
    articleId: 'M07.B03.C01.S01.A08',
    lastRevisedAt: PHASE33_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والثلاثين (الكتاب الثالث فقط: الأسرة والوالدان) — مستوى حساسية عالية: يتناول رعاية الوالدين المسنين عند المرض أو التدهور المعرفي، وضغوط مقدمي الرعاية، والوقاية من الإهمال أو الإساءة للمسنين مع الإحالة للمختصين دون تقديم خطط علاجية فردية أو أرقام طوارئ مختلقة.',
    editorialNoteEn:
      'Phase 33 authoring (Book 3 only: Family & Parents) — high sensitivity: addresses caring for aging parents during illness or cognitive decline, caregiver burnout, and safeguarding against elder neglect or mistreatment while referring to qualified professionals without individual treatment plans or fabricated hotlines.',
    reviewNoteAr:
      'مقال عالي الحساسية منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو الطبية أو النفسية أو الاجتماعية البشرية بعد، ولا يغني هذا المحتوى عن الرعاية الطبية المرخصة.',
    reviewNoteEn:
      'High-sensitivity article internally published only after the 16-step internal cycle; human Sharia, medical, psychological, and social reviews have not started yet, and this content does not replace licensed medical care.',
    sections: [
      {
        key: 'dignity_and_frailty',
        headingAr: 'الكرامة الإنسانية والرحمة عند الكبر والمرض',
        headingEn: 'Dignity and Compassion in Aging and Illness',
        epistemicTag: 'Q',
        bodyAr:
          'يتوقف القرآن الكريم تحديدًا عند مرحلة الكبر حين يقول: «إما يبلغن عندك الكبر أحدهما أو كلاهما فلا تقل لهما أف ولا تنهرهما وقل لهما قولا كريما» (سورة الإسراء: 23). فالتقدّم في العمر، وتراجع السمع أو الحركة أو الذاكرة، لا ينقصان من قيمة الإنسان وكرامته. وتقتضي الأمانة الأخلاقية الجمع بين الرعاية الطبية المنتظمة وبين احترام استقلال المسن وقدرته على الاختيار في كل ما يستطيع تدبيره، وتجنب مخاطبته كطفل صغير أو السخرية من تكرار أسئلته أو بطء استجابته.',
        bodyEn:
          'The Quran singles out old age with striking tenderness: if one or both parents reach old age beside you, do not utter a word of impatience or rebuff them, but speak to them with noble courtesy (Surah al-Isra, 17:23). Advancing age, reduced mobility, hearing loss, or memory changes never diminish human worth or dignity. Ethical care pairs steady medical follow-up with respect for an older parent’s voice and remaining autonomy—avoiding infantilizing speech or irritation over repetition and slower pace.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'caregiver_burnout',
        headingAr: 'ضغوط الرعاية الأسرية وخطر الاحتراق النفسي',
        headingEn: 'Caregiver Burden and Psychological Strain',
        epistemicTag: 'P',
        bodyAr:
          'يكشف التحليل التلوي الواسع الذي أجراه بينكوارت وسورنسن، بمقارنة مقدمي الرعاية لكبار السن بغيرهم، عن ارتفاع ملحوظ في مستويات الاكتئاب والضغط النفسي وتراجع الشعور بالرفاهية العامة لدى مقدمي الرعاية، لا سيما في حالات الخرف والتدهور المعرفي الشديد. ولا يبرر الإرهاق أبدًا إهمال المسن أو الإساءة إليه، لكنه يكشف بوضوح أن ترك ابن واحد أو ابنة واحدة وحدها في مواجهة مسؤولية طبية ثقيلة لسنوات يعرض الطرفين معًا للخطر. وتعد منظومة الدعم التشاركي والخدمات التمريضية المؤقتة وتقاسم الأدوار إجراءات وقائية أساسية لحماية الجميع.',
        bodyEn:
          'In their widely cited meta-analysis comparing informal caregivers of frail older adults with noncaregivers, Pinquart and Sörensen documented significantly elevated depression and perceived stress alongside lower subjective well-being among caregivers—effects that were sharpest in dementia care. Exhaustion never excuses neglect or harshness, yet it clearly demonstrates why leaving a single son or daughter to shoulder complex medical care alone for years jeopardizes both parent and caregiver. Shared family planning, respite assistance, and professional support are vital protective measures.',
        citationIds: ['REF-P-035', 'REF-E-003'],
      },
      {
        key: 'elder_safeguarding',
        headingAr: 'الوقاية من إهمال المسنين ومتى نلجأ للمختصين',
        headingEn: 'Safeguarding Against Elder Neglect and Seeking Specialist Care',
        epistemicTag: 'T',
        bodyAr:
          'تقتضي مقاصد حفظ النفس والعقل والمال حماية كبار السن من كل صور الإهمال الطبي أو العزلة القسرية أو الاستغلال المالي أو الإيذاء اللفظي والجسدي، سواء صدر من قريب منهك أو من مرافق غير أمين. ولا يُعد الاستعانة بطبيب مسنين أو رعاية تمريضية متخصصة أو مرفق رعاية موثوق عند تعذر الرعاية المنزلية الآمنة تخلّيًا عن البر؛ بل قد يكون أصدق صور الأمانة حين تتجاوز الاحتياجات الطبية طاقة الأسرة. وعند ملاحظة علامات ارتباك حاد أو تغير مفاجئ في الذاكرة أو ظهور إصابات غير مفسرة أو فقدان الشهية والنظافة، تجب المراجعة الطبية والمتخصصة العاجلة دون تأخير.',
        bodyEn:
          'The core ethical priorities of preserving life, mind, and wealth demand protecting older adults from medical neglect, forced isolation, financial exploitation, and verbal or physical mistreatment—whether arising from exhausted relatives or unreliable helpers. Engaging geriatric physicians, licensed home nursing, or a reputable care facility when safe home care exceeds family capacity is not abandonment; it can be the most faithful expression of stewardship. Sudden confusion, rapid memory change, unexplained injuries, malnutrition, or deteriorating hygiene call for prompt medical and protective evaluation.',
        bulletsAr: [
          'تنظيم جدول عادل لتناوب الرعاية والزيارات الطبية بين الإخوة.',
          'حفظ أصول المسن ومستنداته وأدويته بشفافية وأمانة موثقة.',
          'استشارة مختصي طب المسنين والصحة النفسية عند تضاعف عبء الرعاية أو ظهور علامات خطر.',
        ],
        bulletsEn: [
          'Building a fair, written rotation among siblings for visits, errands, and appointments.',
          'Managing medications, finances, and legal documents transparently and safely.',
          'Consulting geriatric and mental health professionals promptly as care needs or distress escalate.',
        ],
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الاستعانة بتمريض متخصص أو رعاية مهنية عند الحاجة الطبية الحرجة عقوقًا تلقائيًا.',
      'تفسير التغيرات العصبية أو الذاكرية في الكبر على أنها عناد متعمّد يبرر الغضب أو العقاب.',
    ],
    misconceptionsEn: [
      'Treating licensed nursing or specialized elder care during heavy medical need as automatic abandonment.',
      'Misinterpreting neurological or memory decline in older age as deliberate stubbornness deserving anger.',
    ],
    faqsAr: [
      {
        q: 'كيف يتصرف مقدم الرعاية إذا شعر بضغط وغضب شديد يخشى معه الإساءة؟',
        a: 'يجب التوقف المؤقت وطلب التناوب الفوري من قريب أو مساعدة مرخصة، ثم استشارة مختص نفسي أو طبي لتخفيف العبء وحماية سلامة المسن وسلامته.',
      },
      {
        q: 'ماذا نفعل إذا تدهورت ذاكرة أحد الوالدين ورفض المساعدة الطبية؟',
        a: 'تساعد استشارة طبيب أعصاب أو طب مسنين بهدوء ورفق على تقييم الحالة وتنظيم الرعاية القانونية والطبية بما يحفظ كرامة المريض وأمانه.',
      },
    ],
    faqsEn: [
      {
        q: 'What should a caregiver do when exhaustion triggers intense anger or fear of losing control?',
        a: 'Step back safely, arrange immediate relief from another relative or licensed helper, and consult a healthcare or mental health professional to address burnout and protect both parties.',
      },
      {
        q: 'How should families respond if an aging parent shows memory decline yet refuses medical evaluation?',
        a: 'Seek calm guidance from a primary-care physician, neurologist, or geriatric specialist on respectful communication, assessment, and lawful safety planning.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-035', 'REF-E-003', 'REF-T-009', 'REF-I-001'],
  },

  // 9. M07.B03.C01.S01.A09 — العلاقات بين الإخوة [standard]
  'M07.B03.C01.S01.A09': {
    articleId: 'M07.B03.C01.S01.A09',
    lastRevisedAt: PHASE33_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الثالثة والثلاثين (الكتاب الثالث فقط: الأسرة والوالدان): يستعرض العلاقات بين الإخوة عبر العمر، ودور العدل الوالدي في تقليل التنافس والمقارنات، وسبل بناء سند أخوي مستدام يحترم الحدود والفروق الفردية.',
    editorialNoteEn:
      'Phase 33 authoring (Book 3 only: Family & Parents): explores sibling relationships across the lifespan, the role of parental fairness in reducing rivalry and comparison, and practical ways to nurture lifelong solidarity while respecting individuality and boundaries.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الـ 16 خطوة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الاجتماعية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, social, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'justice_among_children',
        headingAr: 'أثر العدل الوالدي في صيانة المودة بين الإخوة',
        headingEn: 'How Parental Fairness Safeguards Sibling Bonds',
        epistemicTag: 'S',
        bodyAr:
          'تعد العلاقة الأخوية غالبًا أطول علاقة إنسانية في حياة الفرد، غير أن بذور التنافر قد تُغرس مبكرًا عند غياب العدل بين الأبناء. وفي الحديث المتفق عليه في صحيح البخاري (2587) وصحيح مسلم (1623)، وجّه النبي صلى الله عليه وسلم النعمان بن بشير وأباه قائلًا: «فاتقوا الله واعدلوا بين أولادكم»، ورفض أن يشهد على عطية غير عادلة سماها جورًا. وتنبّه سورة يوسف إلى خطورة تسلل الشعور بالتفضيل والمقارنة إلى قلوب الإخوة، وأهمية الصفح الحكيم وإعادة البناء حين تسمح الظروف الآمنة (سورة يوسف: 92).',
        bodyEn:
          'Sibling ties are often the longest relationships in a human life, yet seeds of resentment are frequently planted when fairness falters. In Sahih al-Bukhari (2587) and Sahih Muslim (1623), the Prophet admonished parents to practice justice among their children and declined to witness an unequal gift, calling it unfairness. The Quranic narrative of Yusuf likewise illuminates how perceived favoritism fuels deep rivalry—while modeling dignified mercy and measured repair when safety and accountability are present (Surah Yusuf, 12:92).',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'comparison_and_roles',
        headingAr: 'تفكيك المقارنات والأدوار الجامدة داخل الأسرة',
        headingEn: 'Dismantling Comparisons and Rigid Family Roles',
        epistemicTag: 'P',
        bodyAr:
          'تشير المنظورات النسقية لمينوتشين ودراسات النزاع الأسري إلى أن لصق الألقاب الثابتة بالأبناء مثل «الذكي» و«المتعب» و«المطيع» و«العصبي»، أو تكليف الأخ الأكبر بدور الوالد البديل فوق طاقته، يُورث شعورًا مزمنًا بالظلم أو التنافس الصامت الذي قد يتفجر لاحقًا حول الميراث أو رعاية الوالدين. فلكل طفل مزاجه وقدراته وإيقاع نموه، ولا يتحقق العدل بالمساواة الحرفية في كل تفصيل، بل باحترام الحاجات المتنوعة مع صيانة المساواة في المحبة والاعتبار والكرامة.',
        bodyEn:
          'Minuchin’s structural family theory and sibling research highlight how rigid labels—“the smart one,” “the difficult one,” “the dependable one”—or casting an eldest child as an overburdened substitute parent generate chronic resentment that can resurface decades later around inheritance or elder care. Each child carries a distinct temperament, pace, and set of needs. Fairness therefore rests not on mechanical sameness in every detail, but on equal dignity, warmth, and responsiveness to legitimate individual needs.',
        citationIds: ['REF-P-020', 'REF-P-034'],
      },
      {
        key: 'adult_solidarity',
        headingAr: 'صيانة الأخوة في سن الرشد رغم اختلاف المسارات',
        headingEn: 'Sustaining Sibling Solidarity Into Adulthood',
        epistemicTag: 'I',
        bodyAr:
          'مع دخول الإخوة مراحل الزواج والعمل والمسؤوليات المالية، تتغير طبيعة القرب وتظهر فروق المعيشة والقيم. وتستمر الأخوة الطيبة حين تتواضع التوقعات على الاحترام الصادق، وعدم التدخل في خصوصيات بيوت الإخوة، والوضوح الموثّق في الشراكات المالية والميراث، والوقوف معًا بعدل عند الأزمات ورعاية الوالدين المسنين. أما إذا استُخدمت الأخوة غطاءً للتنمر أو الاستغلال، فإن وضع حدود محترمة يحمي الجميع من قطيعة أوسع.',
        bodyEn:
          'As siblings enter marriage, careers, and independent finances, closeness naturally evolves across different lifestyles and resources. Solidarity lasts when siblings practice honest respect, refrain from intruding into each other’s private households, document shared financial or inheritance matters transparently, and coordinate fairly during crises or elder care. Where sibling dynamics slip into bullying or exploitation, respectful boundaries prevent deeper harm and bitterness.',
        bulletsAr: [
          'إيقاف المقارنات العلنية والسرية بين الإخوة في الدراسة أو المظهر أو الدخل.',
          'توثيق الحقوق المالية والمواريث بوضوح مبكر درءًا للنزاعات اللاحقة.',
          'إصلاح الخلافات مباشرة بهدوء بدل نقلها عبر الوالدين أو الأطراف الجانبية.',
        ],
        bulletsEn: [
          'Ending both public and subtle comparisons in academics, appearance, or income.',
          'Documenting shared financial obligations and inheritance matters transparently early.',
          'Addressing grievances directly and calmly instead of routing them through parents or rumors.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن المقارنة بين الإخوة وسيلة ناجحة للتحفيز والتفوق دون أثر سلبي.',
      'الظن بأن الخلافات حول الميراث أو رعاية الوالدين لا يمكن منعها بالتنظيم والوضوح المبكر.',
    ],
    misconceptionsEn: [
      'Believing sibling comparison motivates excellence without damaging affection and self-worth.',
      'Assuming conflicts over inheritance or elder care cannot be reduced through early clarity and fair agreements.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد دعم أحد الأبناء ماديًا في ظرف طبي أو تعليمي خاص ظلمًا لبقية الإخوة؟',
        a: 'لا إذا كان مبنيًا على حاجة موضوعية حقيقية وشفافية صريحة تُشعر بقية الإخوة بالعدل والتقدير، دون تمييز عاطفي دائم.',
      },
      {
        q: 'كيف يتعامل الإخوة الراشدون مع جراح التفضيل القديم؟',
        a: 'يساعد الاعتراف الهادئ بالاختلاف دون لوم مستمر، وتأسيس قواعد تواصل جديدة متكافئة وعادلة، على حماية الحاضر وبناء سند متزن.',
      },
    ],
    faqsEn: [
      {
        q: 'Is supporting one sibling through a genuine medical or educational need unfair to the others?',
        a: 'Not when grounded in transparent, objective need and paired with equal love and recognition for every child rather than lasting favoritism.',
      },
      {
        q: 'How can adult siblings move past childhood memories of favoritism?',
        a: 'Acknowledging past hurts calmly without endless blame, refusing to repeat old comparisons, and establishing fair adult boundaries protect the present bond.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-020', 'REF-P-034', 'REF-I-001'],
  },
};
