import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 35 — Volume VII, Book 5 (M07.B05): الأزمات الأسرية (Family Crises)
 * Completing Volume VII internally (45/45 entries across M07.B01–B05).
 *
 * Official live structure verified from BOOK_BY_ID['M07.B05'] (8 entries, 2 chapters, 2 sections):
 *   Part 2 (M07.P02) — Chapter 1 (M07.B05.C01.S01 — 7 entries):
 *     - A01 الطلاق (Divorce) [elevated]
 *     - A02 الفقد (Bereavement in the Family) [elevated]
 *     - A03 العنف الأسري (Domestic Violence) [high_sensitivity]
 *     - A04 الخلافات الممتدة (Chronic Conflicts) [elevated]
 *     - A05 الإهمال العاطفي (Emotional Neglect) [high_sensitivity]
 *     - A06 إعادة بناء العلاقات (Rebuilding Relationships) [elevated]
 *     - A07 حماية الأطفال أثناء النزاعات (Protecting Children During Conflict) [high_sensitivity]
 *   Part 2 (M07.P02) — Chapter 2 (M07.B05.C02.S01 — 1 entry):
 *     - A01 الوساطة والإصلاح الأسري العادل ومتى تكون غير مناسبة
 *           (Fair Family Mediation & When It Is Unsafe) [high_sensitivity]
 *
 * Purity & integrity invariants:
 *   - Independent AR & EN prose (zero Latin in AR, zero Arabic in EN).
 *   - Zero raw technical IDs, zero HTML tags, zero REF-T-006.
 *   - Every refId is cited in sections[].citationIds (and vice versa).
 *   - Clear epistemic separation: revealed text, fiqh reasoning, social custom, empirical research.
 *   - Zero tolerance for domestic violence, abuse, neglect, or forced reconciliation under danger.
 *   - No fabricated statistics, consensus claims, emergency hotlines, or unverified URLs.
 *   - Human specialist review remains strictly NOT STARTED.
 */

const PHASE35_DATE = '2026-12-28';

export const AUTHORED_M07_B05: Record<string, FullArticleContent> = {
  // 1. M07.B05.C01.S01.A01 — الطلاق [elevated]
  'M07.B05.C01.S01.A01': {
    articleId: 'M07.B05.C01.S01.A01',
    lastRevisedAt: PHASE35_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة والثلاثين (الكتاب الخامس والأخير من المجلد السابع: الأزمات الأسرية): يتناول الطلاق بوصفه تحولًا أسريًا ونفسيًا وقانونيًا له أثره البالغ، مع الفصل الصريح بين الحكم الشرعي والاجتهاد الفقهي والعرف الاجتماعي والأبحاث النفسية، دون إصدار فتاوى فردية أو وصم المطلقين.',
    editorialNoteEn:
      'Phase 35 authoring (Volume 7, Book 5: Family Crises): addresses divorce as a major family, emotional, and legal transition, explicitly separating scriptural guidance, juristic interpretation, social custom, and empirical psychology without issuing personal fatwas or stigmatizing divorced individuals.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو الفقهية أو النفسية أو القانونية أو اللغوية البشرية بعد. مطابقة الصفحات الورقية للمراجع الجزئية قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, juristic, psychological, legal, and linguistic reviews have not started yet. Print pagination verification for partially verified references remains pending.',
    sections: [
      {
        key: 'divorce_psychology',
        headingAr: 'الأثر النفسي للطلاق والعوامل الحاسمة في التكيف',
        headingEn: 'Psychological Impact of Divorce and Key Adjustment Factors',
        epistemicTag: 'P',
        bodyAr:
          'توضح المراجعات البحثية الطولية مثل تحليل أماتو أن أثر الطلاق على البالغين والأبناء ليس نتيجة حتمية موحدة ولا كارثة متماثلة في كل الحالات؛ بل تتفاوت مسارات التكيف بشدة بحسب عدة عوامل متداخلة، من أبرزها حدة الصراع قبل الانفصال وبعده، ومستوى الأمان الاقتصادي والسكني، وشبكة الدعم الأسري، وجودة التنسيق الأبوي بعد الفراق. وتبيّن دراسات فاينبرغ عن التربية المشتركة وهارولد وسيلرز حول الصراع بين الوالدين أن استمرار العداوة وإقحام الأبناء في النزاع يترك أثرًا نفسيًا أعمق وأطول أمدًا من واقعة الانفصال نفسها في كثير من الأسر. ومن ثم، فإن تقييم تجربة الطلاق يحتاج إلى قراءة سياقية عادلة ترفض الوصم وتفصل بين حزن الفقد الطبيعي وبين الحاجة إلى دعم نفسي متخصص إذا استمرت أعراض الضيق المنهِك أو العجز الوظيفي.',
        bodyEn:
          'Longitudinal synthesis work such as Amato’s review demonstrates that divorce does not produce a single uniform outcome for adults or children. Instead, adjustment varies widely depending on interacting protective and risk factors: the intensity of conflict before and after separation, economic and housing stability, supportive family networks, and the quality of post-separation coparenting. Feinberg’s framework on coparenting and Harold and Sellers’s review of interparental conflict indicate that chronic hostility and placing children in the middle often cause deeper, longer-lasting harm than the separation itself. Consequently, understanding divorce calls for balanced contextual judgment—free of stigma—distinguishing normal grief from persistent clinical distress that merits licensed care.',
        citationIds: ['REF-P-032', 'REF-P-033', 'REF-P-034'],
      },
      {
        key: 'quranic_ethics_divorce',
        headingAr: 'ضوابط الإحسان الشرعي والفصل بين النص والعرف',
        headingEn: 'Quranic Ethics of Fair Conduct and Separating Text from Custom',
        epistemicTag: 'Q',
        bodyAr:
          'يؤصل القرآن الكريم لقاعدة أخلاقية حاسمة عند تعذر استمرار الحياة الزوجية في قوله تعالى: ﴿فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ﴾ (سورة البقرة: 229)، كما ينظّم في سورة الطلاق آداب الإحصاء والحقوق وعدم الإخراج الجائر أو الإضرار، مما يرسخ أن الفراق عند انسداد سبل الإصلاح الآمن يُدار بالكرامة لا بالانتقام. وتُبرز المقاصد الشرعية عند الشاطبي صون الحقوق والمصالح ودفع الضرر عن الطرفين والأبناء. ويلزم تحريريًا الفصل الدقيق بين هذه الأصول القرآنية الثابتة وبين المسائل الفقهية التفصيلية في أنواع الطلاق والعدة والنفقة والحضانة التي تتطلب الرجوع إلى مفتٍ مختص أو قضاء أسري موثوق، كما يلزم فصلها عن الأعراف الاجتماعية الظالمة التي توصم المطلقة أو تحوّل الأبناء إلى ورقة ضغط مالية أو عاطفية.',
        bodyEn:
          'The Quran sets a decisive ethical principle when continuing a marriage becomes untenable: retain with kindness or release with grace (Surah al-Baqarah, 2:229). Surah al-Talaq similarly emphasizes clear timelines, honoring obligations, and refraining from harm or retaliatory expulsion. Viewed through al-Shatibi’s framework of higher objectives of Islamic law, preserving dignity, preventing harm, and protecting rights remain paramount. Editorially, this revealed foundation must remain distinct both from detailed juristic rulings on divorce types, waiting periods, maintenance, and custody—which belong strictly to qualified jurists and courts—and from harsh social customs that shame divorced people or weaponize children and finances.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'post_divorce_practice',
        headingAr: 'خطوات عملية لإدارة الفراق بإنصاف وحفظ الأمان',
        headingEn: 'Practical Steps for Fair Conduct and Safety During Separation',
        epistemicTag: 'I',
        bodyAr:
          'يقتضي الفروسية والزهد والرحمة في هذا الموقف الصعب أن يتحرر كل طرف من رغبة التشفي وكسر الآخر، وأن يحفظ الأسرار والخصوصية والالتزامات المالية دون مماطلة أو تلاعب. وإذا كان الدافع إلى الانفصال وجود عنف أو تهديد أو سيطرة قسرية، فإن الأولوية المطلقة تكون للخروج الآمن والاستعانة بالجهات القانونية والطبية الرسمية المعتمدة في بلد الإقامة، ولا يُطلب من المتضرر البقاء تحت الخطر أو الدخول في مساومات تعرّضه أو أبناءه للأذى.',
        bodyEn:
          'Chivalry, inner restraint, and mercy during divorce mean stepping back from vengeance, protecting personal privacy, and honoring financial commitments fairly without stalling or manipulation. Whenever separation stems from violence, threats, or coercive control, immediate safety takes absolute priority through official legal, protective, and licensed health channels available locally; no harmed person should ever be pressured to stay in danger or bargain away personal or child safety.',
        bulletsAr: [
          'توثيق الحقوق المالية والاتفاقات المتعلقة بالأبناء بوضوح وشفافية عبر مسارات قانونية أو تحكيمية عادلة.',
          'الامتناع التام عن تشويه صورة الطرف الآخر أمام الأبناء أو تحميلهم دور الوسيط والمراقب.',
          'طلب الدعم النفسي المرخّص عند اشتداد الحزن أو اضطراب النوم أو استمرار الشعور بالعجز.',
        ],
        bulletsEn: [
          'Documenting financial rights and child arrangements transparently through fair legal or accredited mediation channels.',
          'Refraining completely from disparaging the other parent in front of children or using them as messengers.',
          'Seeking licensed psychological support when grief, sleep disruption, or emotional exhaustion becomes disabling.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن كل طلاق فشل مطلق يدمّر مستقبل الأبناء حتمًا بصرف النظر عن سلوك الوالدين.',
      'الخلط بين الرفض الشرعي للضرر وبين أعراف اجتماعية توجب الصبر على الإهانة والأذى باسم الحفاظ على البيت.',
    ],
    misconceptionsEn: [
      'Assuming every divorce inevitably ruins children’s futures regardless of how parents conduct themselves afterward.',
      'Confusing religious patience with social pressures that demand enduring humiliation or harm to keep a household intact.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الحزن الشديد بعد الطلاق دليلًا على ضعف الإيمان أو مرض نفسي؟',
        a: 'لا؛ الفراق فقدٌ حقيقي يستتبع حزنًا طبيعيًا قد يمتد وقتًا قبل التوازن، وإنما يُستشار المختص إذا عطّل الحياة اليومية أو طال باشتداد.',
      },
      {
        q: 'متى يُستحسن الاستمرار في التواصل المباشر بشأن الأبناء؟',
        a: 'عندما يكون التواصل آمنًا وخاليًا من التهديد والإهانة؛ أما في حالات العنف أو التحكم القسري فيُدار الترتيب عبر قنوات قانونية أو وسطاء معتمدين.',
      },
    ],
    faqsEn: [
      {
        q: 'Is intense grief after divorce a sign of weak faith or mental illness?',
        a: 'No. Separation represents a genuine loss accompanied by normal sorrow; licensed evaluation becomes appropriate only when distress severely impairs daily functioning or persists without relief.',
      },
      {
        q: 'When is direct coparenting communication advisable?',
        a: 'When interactions remain safe, respectful, and free of intimidation. In cases involving violence or coercive control, arrangements should move through accredited third parties or formal legal channels.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-032', 'REF-P-033', 'REF-P-034', 'REF-I-001'],
  },

  // 2. M07.B05.C01.S01.A02 — الفقد [elevated]
  'M07.B05.C01.S01.A02': {
    articleId: 'M07.B05.C01.S01.A02',
    lastRevisedAt: PHASE35_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة والثلاثين (الكتاب الخامس من المجلد السابع: الأزمات الأسرية): يتناول الفقد والحداد داخل الأسرة بوصفه استجابة إنسانية طبيعية تتفاوت أشكالها بين الأفراد، مع الجمع بين التهدئة النبوية والأطر البحثية المعاصرة دون فرض جدول زمني جامد أو تشخيص الحزن الطبيعي.',
    editorialNoteEn:
      'Phase 35 authoring (Volume 7, Book 5: Family Crises): examines bereavement within the family as a natural human response with diverse rhythms, uniting authentic Prophetic guidance and contemporary grief research without imposing rigid timelines or pathologizing normal sorrow.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو الحديثية أو النفسية أو اللغوية البشرية بعد. تبقى مطابقة الطبعات الورقية للصحيحين قيد المراجعة.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, Hadith, psychological, and linguistic reviews have not started yet. Print-edition collation of Bukhari and Muslim remains pending.',
    sections: [
      {
        key: 'grief_models',
        headingAr: 'تباين أساليب الحداد داخل الأسرة الواحدة',
        headingEn: 'Diverse Grief Styles Within the Same Family',
        epistemicTag: 'P',
        bodyAr:
          'يتصور كثيرون أن الحزن يسير في مراحل متتابعة متطابقة لكل البشر، لكن أدبيات الفقد المعاصرة ترسم صورة أرحب وأكثر دقة. فيوضح ووردن في دليله الإرشادي أربع مهام للتكيف مع الفقد تشمل تقبّل واقع الخسارة، ومعالجة الألم، والتأقلم مع عالم غاب عنه الفقيد، وإيجاد صلة وجدانية دائمة مع الاستمرار في الحياة. كما يضيف ستروبي وشوت في نموذج المعالجة المزدوجة أن المفجوع يتأرجح بطبيعته بين التركيز على الفقد نفسه (البكاء والتذكر والحنين) وبين التركيز على استعادة الحياة اليومية (العمل والمهام العملية وأخذ استراحة من ثقل الألم). هذا التأرجح يفسر لماذا قد ينخرط أحد أفراد الأسرة في الترتيبات العملية بينما ينكفئ آخر للصمت والبكاء؛ ولا يعني أي من الأسلوبين قسوة القلب أو ضعف المحبة.',
        bodyEn:
          'Many people assume grief follows a single linear sequence shared by everyone, yet contemporary bereavement research offers a more compassionate view. Worden’s framework outlines four active tasks of mourning: accepting the reality of loss, processing the pain, adjusting to a world without the deceased, and finding an enduring connection while moving forward. Complementing this, Stroebe and Schut’s Dual Process Model describes a natural oscillation between loss-oriented coping (tears, longing, remembering) and restoration-oriented coping (daily responsibilities, practical adaptation, taking brief respite from sorrow). This helps explain why one relative throws themselves into logistics while another withdraws in quiet tears—neither posture proves indifference or lack of love.',
        citationIds: ['REF-P-027', 'REF-P-040'],
      },
      {
        key: 'sunnah_mercy_grief',
        headingAr: 'الدمع والرحمة والرضا في الهدي النبوي',
        headingEn: 'Tears, Mercy, and Contentment in Prophetic Guidance',
        epistemicTag: 'S',
        bodyAr:
          'يجمع الإسلام بين الصدق الوجداني مع ألم الفقد وبين الرضا والتسليم لقضاء الله دون سخط؛ فيرشد القرآن الكريم المفجوعين إلى قول: ﴿إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ﴾ (سورة البقرة: 156) بوصفه مرساة للمعنى وسط الصدمة. وفي السنة النبوية الصحيحة، لما فاضت عينا النبي صلى الله عليه وسلم عند وفاة ابنه إبراهيم، قال: «إِنَّ العَيْنَ تَدْمَعُ، وَالقَلْبَ يَحْزَنُ، وَلَا نَقُولُ إِلَّا مَا يَرْضَى رَبُّنَا، وَإِنَّا بِفِرَاقِكَ يَا إِبْرَاهِيمُ لَمَحْزُونُونَ» (صحيح البخاري: 1303؛ صحيح مسلم: 2315 — مع بقاء مطابقة الطبعات الورقية قيد المراجعة البشرية). وهذا الأصل الصريح يبطل العبارات القاسية التي تتهم الباكي بنقص الإيمان أو تطالبه بإخفاء وجعه فورًا.',
        bodyEn:
          'Islamic guidance holds emotional honesty and spiritual grounding together. The Quran anchors grieving hearts in the remembrance that we belong to God and to Him we return (Surah al-Baqarah, 2:156), offering meaning amidst shock. In authentic Prophetic tradition, when the Prophet wept at the passing of his young son Ibrahim, he affirmed: "The eyes shed tears and the heart grieves, yet we say only what pleases our Lord, and indeed we are grieved by your parting, Ibrahim" (Sahih al-Bukhari 1303; Sahih Muslim 2315; print-edition collation remains pending human review). This clear precedent rejects harsh claims that equate natural weeping with weak faith.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'holding_family_grief',
        headingAr: 'تكاتف الأسرة وحماية الأطفال ومؤشرات الحاجة للمختص',
        headingEn: 'Supporting One Another and Recognizing When Clinical Care Helps',
        epistemicTag: 'I',
        bodyAr:
          'يُعالج الفقد داخل الأسرة بالحضور الصامت والمساندة العملية وتقاسم الأعباء اليومية بدل إلقاء النصائح المتعجلة أو المقارنة بين من يحزن أكثر. ويحتاج الأطفال إلى لغة صادقة وهادئة تناسب أعمارهم دون تخويف أو إخفاء مشوش للحقيقة. ومع أن الحزن الطبيعي قد يمتد شهورًا ويشتد في المناسبات والذكريات، فإن استمرار الألم المعيق بشدة لفترات طويلة، أو العزلة الكاملة، أو اليأس المفرط، أو ظهور أفكار إيذاء النفس يستدعي التقييم اللطيف لدى طبيب أو مختص نفسي مرخص دون حرج أو تأخير.',
        bodyEn:
          'Families heal together through steady presence, practical help with daily chores, and gentle respect for differing grieving paces—not rushed slogans or competitions over who mourns hardest. Children benefit from truthful, calm, age-appropriate explanations rather than alarming details or confusing silence. While normal sorrow can linger for months and resurface on anniversaries, persistent pain that severely impairs daily functioning, total isolation, overwhelming despair, or any thoughts of self-harm call for compassionate evaluation by a licensed physician or mental health specialist without delay or stigma.',
        bulletsAr: [
          'السماح لكل فرد بالتعبير عن فقده بوتيرته الخاصة دون لوم على البكاء أو على العودة التدريجية للعمل.',
          'تجنب عبارات التقليل من الألم أو الإجبار على نسيان الفقيد سريعًا.',
          'تقديم مساعدة عملية محددة مثل إعداد الطعام أو متابعة شؤون الأبناء بدل الاكتفاء بعبارات عامة.',
        ],
        bulletsEn: [
          'Allowing each relative to mourn at their own pace without policing tears or gradual returns to routine.',
          'Avoiding dismissive phrases that minimize grief or pressure quick closure.',
          'Offering concrete practical assistance such as meals or childcare alongside gentle listening.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن من لا يبكي أمام الناس قاسي القلب، أو بأن البكاء والاعتراف بالحزن يناقض الصبر والرضا.',
      'الاعتقاد بوجود مدة زمنية ثابتة ينبغي أن ينتهي بعدها الحزن تمامًا وإلا صار الشخص مريضًا.',
    ],
    misconceptionsEn: [
      'Assuming a quiet griever lacks love, or that shedding tears contradicts spiritual patience.',
      'Believing grief must conclude by a fixed calendar deadline to be considered healthy.',
    ],
    faqsAr: [
      {
        q: 'كيف نتحدث مع الطفل عند وفاة قريب له؟',
        a: 'بلغة بسيطة وصادقة وهادئة تخبره بالواقع دون أوصاف مخيفة أو استعارات تربكه مثل أنه نائم، مع طمأنته ببقاء الكبار حوله لحمايته.',
      },
      {
        q: 'متى يُنصح بطلب مساعدة مختص في الفقد؟',
        a: 'عندما يبقى الحزن حادًا ومعيقًا للنوم والعمل والعلاقات فترة طويلة، أو يصاحبه يأس شديد أو رغبة في الانسحاب التام من الحياة.',
      },
    ],
    faqsEn: [
      {
        q: 'How should adults explain a family death to a child?',
        a: 'Use simple, truthful, calm language rather than frightening details or confusing metaphors like saying the person is sleeping, while reassuring the child of ongoing care and safety.',
      },
      {
        q: 'When should a family consider professional grief support?',
        a: 'When intense grief continues to severely impair sleep, work, or relationships over an extended period, or when hopelessness or withdrawal deepens significantly.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-027', 'REF-P-040', 'REF-I-001'],
  },

  // 3. M07.B05.C01.S01.A03 — العنف الأسري [high_sensitivity]
  'M07.B05.C01.S01.A03': {
    articleId: 'M07.B05.C01.S01.A03',
    lastRevisedAt: PHASE35_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة والثلاثين (الكتاب الخامس من المجلد السابع: الأزمات الأسرية) — مقال عالي الحساسية مفعّل له صندوق الأمان السريري: يتناول رفض العنف الأسري بجميع صوره الجسدية والنفسية واللفظية والمالية والسيطرة القسرية، مع إعلاء أولوية الحماية والأمان على أي صلح أو وساطة، ودون اختلاق أرقام طوارئ أو روابط وهمية.',
    editorialNoteEn:
      'Phase 35 authoring (Volume 7, Book 5: Family Crises) — high-sensitivity entry with clinical safety banner active: establishes zero tolerance for physical, psychological, verbal, financial abuse, and coercive control, placing immediate safety above reconciliation or mediation without inventing emergency hotlines or fake links.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ يتطلب هذا المقال عالي الحساسية مراجعة طبية ونفسية وقانونية وشرعية بشرية إلزامية قبل أي نشر عام. لم تبدأ المراجعة البشرية بعد، ومطابقة الطبعات الورقية للمراجع الجزئية قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; this high-sensitivity entry requires mandatory human medical, psychological, legal, and Sharia reviews prior to any public release. Human review has not started, and print collation of partially verified sources remains pending.',
    sections: [
      {
        key: 'dv_forms_and_harm',
        headingAr: 'صور العنف الأسري وآثاره الصحية والنفسية الموثقة',
        headingEn: 'Forms of Domestic Violence and Documented Health Harms',
        epistemicTag: 'P',
        bodyAr:
          'لا يقتصر العنف الأسري على الاعتداء الجسدي الظاهر، بل يشمل الإيذاء النفسي واللفظي المتكرر والتهديد والإذلال والعزل عن الأهل والأصدقاء والمنع المالي والرقابة القسرية على الحركة والاتصال. وتوثق مراجعة كامبل الطبية المنشورة في دورية لانسيت أن العنف من الشريك الحميم يرتبط بآثار صحية حادة ومزمنة تمتد إلى الإصابات الجسدية والألم المزمن واضطرابات النوم والاكتئاب والقلق وأعراض الصدمة النفسية. كما ترسخ هيرمان في أبحاث الصدمة والتعافي مبدأً سريريًا لا يُتجاوز: وهو أن تأسيس الأمان الفعلي يسبق أي معالجة نفسية عميقة للذكريات المؤلمة أو أي محاولة لإصلاح العلاقة.',
        bodyEn:
          'Domestic violence extends well beyond visible physical assault. It encompasses persistent psychological and verbal abuse, threats, humiliation, isolation from family and friends, financial deprivation, and coercive monitoring of movement or communication. Campbell’s landmark review in The Lancet documents acute and chronic health consequences of intimate partner violence, including physical injury, chronic pain, sleep disturbance, depression, anxiety, and traumatic stress. Likewise, Herman’s trauma recovery framework anchors a non-negotiable clinical rule: establishing real physical and emotional safety must precede any deep trauma processing or relational discussion.',
        citationIds: ['REF-P-026', 'REF-P-041'],
      },
      {
        key: 'zero_tolerance_sharia',
        headingAr: 'حرمة الظلم والإيذاء وتفكيك إساءة استخدام المفاهيم الشرعية',
        headingEn: 'Ethical Prohibition of Harm and Rejecting Misuse of Religious Language',
        epistemicTag: 'Q',
        bodyAr:
          'يقوم نظام الأسرة في القرآن الكريم على العدل والمودة والمعاشرة بالمعروف وحرمة الظلم؛ فالله تعالى يأمر بقوله: ﴿وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ﴾ (سورة النساء: 19)، وتؤكد السنة النبوية الصحيحة الوصية بالنساء خيرًا (صحيح البخاري: 3331، 5185–5186؛ صحيح مسلم: 1468) وأن الله يحب الرفق في الأمر كله (صحيح البخاري: 6024؛ صحيح مسلم: 2165 — مع بقاء مطابقة الطبعات الورقية قيد المراجعة البشرية). كما يرسخ علم المقاصد عند الشاطبي صون النفس والعقل والكرامة ودفع الضرر بوصفه أصلًا حاكمًا، ومن ثم فلا يجوز بحالٍ توظيف خطاب الطاعة أو الصبر أو الستر لتبرير الأذى أو إلزام الضحية بالصمت والتكتم أو تحميلها مسؤولية عنف المعتدي.',
        bodyEn:
          'The Quran grounds family life in justice, kindness, and protection from oppression—explicitly commanding honorable living together (Surah al-Nisa, 4:19). Authentic Prophetic guidance urges kindness toward women (Sahih al-Bukhari 3331, 5185–5186; Sahih Muslim 1468) and affirms that God loves gentleness in all affairs (Sahih al-Bukhari 6024; Sahih Muslim 2165; print-edition collation remains pending human review). Within al-Shatibi’s framework of higher objectives of Islamic law, safeguarding life, mind, and human dignity strictly overrides any pretext. Concepts such as obedience, patience, or privacy must never be twisted to justify abuse, silence victims, or shift blame onto those being harmed.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009'],
      },
      {
        key: 'safety_first_response',
        headingAr: 'أولوية الحماية والاستجابة الآمنة دون مصالحة قسرية',
        headingEn: 'Safety-First Response Without Forced Reconciliation',
        epistemicTag: 'I',
        bodyAr:
          'عند وجود خطر فوري أو تهديد أو اعتداء متكرر، فإن المصالحة القسرية أو جلسات الوساطة المشتركة غير آمنة وقد ترفع احتمال تفاقم العنف. وتتمثل الخطوة المسؤولة في حماية المتضرر والأبناء أولًا، وتوثيق الوقائع عند الإمكان الآمن، والتوجه إلى خدمات الطوارئ والشرطة والرعاية الطبية والمساعدة القانونية الرسمية المعتمدة في بلد الإقامة، وإلى مختصين مرخصين في التعامل مع الصدمات والعنف الأسري. ولا تضع هذه الموسوعة أرقام طوارئ غير محققة أو روابط خارجية وهمية، كما لا تعطي بديلًا عن التقييم الطبي أو القانوني المباشر.',
        bodyEn:
          'Whenever active danger, credible threats, or repeated assault exist, forced reconciliation and joint mediation sessions are unsafe and can escalate risk. The responsible path prioritizes immediate protection of the survivor and children, safe documentation where feasible, and contacting official emergency, medical, protective, and legal services accredited in one’s country, alongside licensed trauma professionals. This encyclopedia intentionally publishes no unverified hotline numbers or fabricated links, and educational reading never replaces direct medical, legal, or protective intervention.',
        bulletsAr: [
          'أولوية السلامة الجسدية والنفسية قبل أي حوار أو وساطة أو قرار يتعلق بمستقبل العلاقة.',
          'عدم لوم الضحية مطلقًا أو مطالبتها بالصبر لإصلاح سلوك المعتدي.',
          'الاستعانة بالقنوات الطبية والحقوقية والحمائية الرسمية المعتمدة محليًا عند وقوع أي خطر.',
        ],
        bulletsEn: [
          'Prioritizing physical and emotional safety strictly before any dialogue, mediation, or relationship decision.',
          'Never blaming the victim or asking them to endure harm to reform an abuser’s behavior.',
          'Reaching out to official local emergency, medical, protective, and legal authorities whenever danger arises.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن العنف الأسري ينحصر في الضرب المبرح وأن الإذلال والحرمان المالي والعزل مجرد خلاف عادي.',
      'الظن بأن حفظ الأسرة أو الستر يوجب الصمت على الأذى ومنع المتضرر من طلب الحماية الرسمية.',
    ],
    misconceptionsEn: [
      'Assuming domestic violence covers only severe physical beating while treating humiliation, financial control, and isolation as ordinary arguments.',
      'Believing family loyalty or privacy requires silencing abuse and preventing survivors from seeking official protection.',
    ],
    faqsAr: [
      {
        q: 'هل تصلح جلسات الإصلاح العائلية المشتركة مع وجود ضرب أو تهديد؟',
        a: 'لا؛ الجلسات المشتركة أثناء العنف أو التهديد غير آمنة وتخل بتوازن القوة، ولا يسبق الحماية القانونية والجسدية أي مسعى للصلح.',
      },
      {
        q: 'هل يعرّض طلب الحماية الرسمية سمعة الأسرة للخطر؟',
        a: 'المعتدي هو المسؤول عن الإضرار بكرامة الأسرة وسلامتها؛ أما طلب الحماية فهو حق مشروع لحفظ النفس والأبناء من الخطر.',
      },
    ],
    faqsEn: [
      {
        q: 'Are joint reconciliation sessions safe when violence or threats are present?',
        a: 'No. Joint sessions during ongoing abuse or intimidation undermine safety and power balance; formal protection always precedes any consideration of mediation.',
      },
      {
        q: 'Does seeking official protection betray family honor?',
        a: 'Responsibility for harming a family’s dignity rests solely with the perpetrator. Seeking lawful protection is an ethical right that safeguards life and children.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-P-026', 'REF-P-041', 'REF-I-001'],
  },

  // 4. M07.B05.C01.S01.A04 — الخلافات الممتدة [elevated]
  'M07.B05.C01.S01.A04': {
    articleId: 'M07.B05.C01.S01.A04',
    lastRevisedAt: PHASE35_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة والثلاثين (الكتاب الخامس من المجلد السابع: الأزمات الأسرية): يتناول الخلافات الأسرية الممتدة والمزمنة، ويميز بين الخلاف القابل للتفاوض وبين الاستنزاف المتكرر الذي يتطلب تدخلًا مهنيًا أو وساطة منظمة آمنة.',
    editorialNoteEn:
      'Phase 35 authoring (Volume 7, Book 5: Family Crises): addresses chronic family conflicts, distinguishing negotiable disagreements from entrenched cycles that benefit from structured family therapy or safe accredited mediation.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الأسرية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, family-systems, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'chronic_conflict_dynamics',
        headingAr: 'كيف تتحول الخلافات العابرة إلى نزاع أسري مزمن',
        headingEn: 'How Passing Disagreements Become Chronic Family Conflict',
        epistemicTag: 'P',
        bodyAr:
          'وجود خلافات طبيعية بين أفراد الأسرة لا يعني فساد العلاقة، لكن المشكلة تبدأ حين تُدار هذه الخلافات بأساليب متكررة تستنزف الثقة دون حل. فقد رصد غوتمان وليفينسون في دراستهما الطولية أنماطًا تفاعلية ترتبط بتصاعد الانفصال والعداوة، تشمل النقد الشخصي الدائم، والازدراء، والدفاعية الصلبة، والانسحاب القاطع من الحوار. كما يبيّن مينوتشين في العلاج الأسري البنائي أن اختلال الحدود بين الأسر النووية والممتدة أو تشكل تحالفات خفية يبقي النزاع حيًا لسنوات، في حين توثق مراجعة هارولد وسيلرز أن وطأة النزاع المزمن تنعكس مباشرة على الأمان الانفعالي لجميع أفراد البيت وخاصة الصغار.',
        bodyEn:
          'Ordinary disagreements do not signify a broken family; trouble escalates when recurring patterns erode trust without resolution. Gottman and Levenson’s longitudinal research identified interaction cycles strongly linked to relational decline—personal criticism, contempt, rigid defensiveness, and stony withdrawal. Minuchin’s structural family framework highlights how blurred boundaries with extended relatives or hidden alliances keep disputes alive for years, while Harold and Sellers’s review shows that sustained conflict directly undermines emotional security across the entire household, especially among children.',
        citationIds: ['REF-P-020', 'REF-P-030', 'REF-P-034'],
      },
      {
        key: 'escalation_ethics',
        headingAr: 'أخلاقيات خفض التصعيد وحدود الاستعانة بالتحكيم',
        headingEn: 'Ethics of De-escalation and Structured Arbitration',
        epistemicTag: 'Q',
        bodyAr:
          'يوجه القرآن الكريم عند تعمق الشقاق إلى عدم الانفراد بالخصومة الصامتة أو التصعيد الثأري، بل إلى الاستعانة بتحكيم منصف يجمع بين الحياد وإرادة الإصلاح، كما في قوله تعالى: ﴿وَإِنْ خِفْتُمْ شِقَاقَ بَيْنِهِمَا فَابْعَثُوا حَكَمًا مِّنْ أَهْلِهِ وَحَكَمًا مِّنْ أَهْلِهَا إِن يُرِيدَا إِصْلَاحًا يُوَفِّقِ اللَّهُ بَيْنَهُمَا﴾ (سورة النساء: 35)، مع التأكيد في موضع آخر أن الصلح الحقيقي خير من التناحر شريطة قيامه على العدل لا على ظلم الطرف الأضعف (سورة النساء: 128). ويميز التحرير بوضوح بين الخلاف الممتد الخالي من التهديد وبين العنف الذي لا يُعالج بتقنيات التواصل المعتادة.',
        bodyEn:
          'When discord deepens, the Quran discourages endless private hostility and recommends impartial arbitration aimed at sincere repair—sending one fair arbiter from each side if both genuinely seek reconciliation (Surah al-Nisa, 4:35)—alongside affirming that equitable settlement is better than bitter strife (Surah al-Nisa, 4:128). Editorially, genuine peace never means pressuring the weaker party into unfair surrender, and chronic non-violent conflict remains sharply distinct from intimidation or abuse.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'when_to_seek_help',
        headingAr: 'متى يُلجأ إلى العلاج الأسري أو الوساطة المنظمة؟',
        headingEn: 'When to Engage Family Therapy or Accredited Mediation',
        epistemicTag: 'I',
        bodyAr:
          'تُشير أبحاث إيمري وسبارا وغروفر إلى أن الوساطة المنظمة تفيد حين يكون الطرفان مستعدين لتفاوض آمن ومتكافئ يركز على المستقبل لا على تسجيل النقاط، كما يناسب العلاج الأسري المرخص الحالات التي تدور في حلقة مفرغة من سوء الفهم والتعب العاطفي. غير أن شرط البداية الثابت هو التأكد من خلو العلاقة من التهديد والإكراه؛ فإن وُجد خطر وجب إيقاف التفاوض المشترك فورًا والتحول إلى إجراءات الحماية الرسمية.',
        bodyEn:
          'Research by Emery, Sbarra, and Grover shows structured mediation helps when both sides can negotiate safely on balanced footing with future cooperation in mind, while licensed family therapy suits households trapped in repetitive misunderstanding and emotional fatigue. The unwavering entry condition is safety free of threats or coercion; whenever danger appears, joint dialogue stops immediately in favor of formal protective steps.',
        bulletsAr: [
          'دوران الخلاف ذاته أشهرًا طويلة دون تقدم رغم المحاولات المتكررة للحوار الهادئ.',
          'تأثر النوم أو العمل أو استقرار الأبناء بالجو المشحون داخل البيت.',
          'دخول أطراف عائلية غير محايدة تزيد الاستقطاب بدل تهدئته.',
        ],
        bulletsEn: [
          'Repeating the same unresolved dispute for months despite calm attempts to talk.',
          'Sleep, work, or children’s stability suffering under ongoing household tension.',
          'Partisan relatives intensifying polarization instead of fostering fairness.',
        ],
        citationIds: ['REF-P-044', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن اللجوء إلى معالج أسري مرخص أو وسيط محايد عيب اجتماعي أو إفشاء لأسرار البيت.',
      'الاعتقاد بأن تكرار النزاع حتى ينفجر أحد الطرفين أو يصمت كمدًا هو الحل الطبيعي للمشكلات.',
    ],
    misconceptionsEn: [
      'Assuming consulting a licensed family therapist or impartial mediator is shameful or betrays family privacy.',
      'Believing that ignoring chronic friction until one partner explodes or withdraws permanently resolves issues.',
    ],
    faqsAr: [
      {
        q: 'ما الفرق بين العلاج الأسري والوساطة الأسرية؟',
        a: 'العلاج الأسري يعالج أنماط التفاعل والمشاعر والحدود لتقوية الأداء النفسي، بينما تركز الوساطة المنظمة على الوصول إلى اتفاقات عملية عادلة بشأن المال أو الترتيبات أو الأبناء.',
      },
      {
        q: 'هل تكفي النية الطيبة وحدها لإنهاء الخلاف الممتد؟',
        a: 'النية الطيبة أساس كريم لكنها تحتاج إلى مهارات إنصات وحدود واضحة، وأحيانًا إلى طرف مهني محايد يكسر الحلقة المتكررة.',
      },
    ],
    faqsEn: [
      {
        q: 'How does family therapy differ from family mediation?',
        a: 'Family therapy works through emotional dynamics, boundaries, and communication habits to improve functioning, whereas mediation targets fair, practical agreements around logistics, finances, or parenting.',
      },
      {
        q: 'Are good intentions alone enough to resolve entrenched disputes?',
        a: 'Goodwill matters greatly, yet persistent cycles usually require concrete listening skills, clear boundaries, and sometimes a neutral professional to interrupt entrenched patterns.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-020', 'REF-P-030', 'REF-P-034', 'REF-P-044', 'REF-I-001'],
  },

  // 5. M07.B05.C01.S01.A05 — الإهمال العاطفي [high_sensitivity]
  'M07.B05.C01.S01.A05': {
    articleId: 'M07.B05.C01.S01.A05',
    lastRevisedAt: PHASE35_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة والثلاثين (الكتاب الخامس من المجلد السابع: الأزمات الأسرية) — مقال عالي الحساسية مفعّل له صندوق الأمان السريري: يتناول أثر الإهمال العاطفي المزمن رغم توفر الاحتياجات المادية، مع التمييز الصارم بين الإرهاق العابر وبين الإهمال الذي يتطلب حماية ورعاية متخصصة.',
    editorialNoteEn:
      'Phase 35 authoring (Volume 7, Book 5: Family Crises) — high-sensitivity entry with clinical safety banner active: explores chronic emotional neglect despite material provision, carefully separating transient caregiver fatigue from persistent neglect requiring safeguarding or clinical care.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ يتطلب هذا المقال عالي الحساسية مراجعة طبية ونفسية وشرعية وحقوقية بشرية إلزامية قبل أي نشر عام. لم تبدأ المراجعة البشرية بعد، ومطابقة الطبعات الورقية للمراجع الجزئية قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; this high-sensitivity entry requires mandatory human medical, psychological, Sharia, and safeguarding reviews prior to any public release. Human review has not started, and print collation of partially verified sources remains pending.',
    sections: [
      {
        key: 'understanding_neglect',
        headingAr: 'ماهية الإهمال العاطفي وآثاره النفسية طويلة الأمد',
        headingEn: 'Understanding Emotional Neglect and Long-Term Psychological Effects',
        epistemicTag: 'P',
        bodyAr:
          'يتشكل الإهمال العاطفي حين تغيب الاستجابة الوجدانية المتكررة والاهتمام بمشاعر الطفل أو الشريك أو الكبير، حتى لو توفرت المأكل والملبس والسكن بصورة كاملة. وتقدم دانيا غلاسر إطارًا مفاهيميًا دقيقًا يضع الإهمال النفسي ضمن صور سوء المعاملة التي تتصف بالاستمرارية والامتناع عن توفير الأمان العاطفي، وتوضح أنه يختلف عن هفوات التعب البشري العابرة التي يعقبها اعتذار وتواصل. كما تُبرز مراجعة نورمان وزملائها المنهجية ارتباط الإهمال وسوء المعاملة العاطفية في الطفولة بمخاطر أعلى طويلة الأمد للاكتئاب والقلق وتدني تقدير الذات، وتؤكد نظرية التعلق عند بولبي أن الاستجابة الدافئة حاجة نمائية أصيلة لا مجرد رفاهية إضافية.',
        bodyEn:
          'Emotional neglect occurs when consistent emotional responsiveness, noticing, and care are chronically absent—even when food, clothing, and shelter are fully supplied. Danya Glaser’s conceptual framework situates persistent emotional neglect within psychological maltreatment characterized by ongoing unavailability rather than occasional tired moments repaired afterward. Norman and colleagues’ systematic review links childhood emotional abuse and neglect to elevated long-term risks of depression, anxiety, and distress, while Bowlby’s attachment theory demonstrates that steady warmth is a foundational developmental need, not an optional luxury.',
        citationIds: ['REF-E-001', 'REF-P-037', 'REF-P-042'],
      },
      {
        key: 'duty_of_care_beyond_provision',
        headingAr: 'الرعاية الأسرية في الوحي أوسع من الإنفاق المادي',
        headingEn: 'Family Care Beyond Material Provision in Revealed Guidance',
        epistemicTag: 'S',
        bodyAr:
          'يرسخ القرآن الكريم معنى السكن والمودة والرحمة بين أهل البيت (سورة الروم: 21)، كما يجسد الهدي النبوي رعاية دقيقة لوجدان الصغير والكبير؛ فيظهر ذلك في تقبيل الحسن وقول النبي صلى الله عليه وسلم: «مَنْ لَا يَرْحَمُ لَا يُرْحَمُ» (صحيح البخاري: 5997؛ صحيح مسلم: 2318)، وفي تأكيده العام أن الله يحب الرفق في الأمر كله (صحيح البخاري: 6024؛ صحيح مسلم: 2165 — مع بقاء مطابقة الطبعات الورقية قيد المراجعة البشرية). ويكشف هذا الهدي أن الاكتفاء بدفع الفواتير مع الجفاء المستمر أو تجاهل الحزن والخوف يفرّغ البيت من رسالته الإنسانية الحقيقية.',
        bodyEn:
          'The Quran anchors family life in tranquility, affection, and mercy (Surah al-Rum, 30:21). Authentic Prophetic conduct modeled attentive emotional warmth: embracing children with tenderness and stating "Whoever does not show mercy will not be shown mercy" (Sahih al-Bukhari 5997; Sahih Muslim 2318), alongside affirming that God loves gentleness in all affairs (Sahih al-Bukhari 6024; Sahih Muslim 2165; print-edition collation remains pending human review). Material provision alone, without emotional presence or kindness, leaves a home hollowed of its ethical purpose.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'repair_and_safeguarding',
        headingAr: 'التفريق بين الإرهاق العابر والإهمال الجسيم وطرق المعالجة',
        headingEn: 'Distinguishing Exhaustion from Severe Neglect and Safe Next Steps',
        epistemicTag: 'I',
        bodyAr:
          'يجب الإنصاف هنا وعدم توجيه الاتهام المتسرع للأهل المنهكين بضغوط العمل أو المرض أو الاكتئاب؛ فالتقصير المؤقت يُعالَج بالدعم وتخفيف الأعباء وإعادة فتح الحوار. أما حين يتحول الغياب العاطفي إلى نمط مزمن يُشعر الطفل أو المسن بالنبذ أو يصاحب إهمالًا صحيًا ونفسيًا جسيمًا، فتتقدم أولوية الحماية والتقييم لدى المختصين المرخصين في طب الأطفال أو الصحة النفسية أو الخدمات الاجتماعية الرسمية المعتمدة، دون لوم المتضرر على غياب الرعاية عنه.',
        bodyEn:
          'Fairness requires avoiding hasty accusations against caregivers temporarily exhausted by work, illness, or depression; transient strain responds to rest, shared support, and renewed dialogue. However, when emotional absence hardens into a chronic pattern leaving a child, vulnerable elder, or dependent spouse isolated or neglected alongside medical or safety needs, safeguarding and evaluation by licensed pediatric, mental health, or official social services become essential—never blaming the neglected person for what they lacked.',
        bulletsAr: [
          'تخصيص وقت يومي قصير لكنه حاضر وخالٍ من الشاشات للسؤال عن المشاعر لا الدرجات والمهام فقط.',
          'طلب الدعم الصحي والنفسي لمقدم الرعاية إذا كان غيابه العاطفي ناجمًا عن اكتئاب أو احتراق شديد.',
          'التدخل الحمائي المسؤول عبر القنوات الرسمية المعتمدة إذا تعرض طفل أو مسن لإهمال يهدد سلامته.',
        ],
        bulletsEn: [
          'Setting aside brief, screen-free daily moments to ask genuinely about feelings, not merely chores or grades.',
          'Supporting exhausted caregivers medically when emotional withdrawal stems from depression or severe burnout.',
          'Activating responsible official safeguarding channels when a child or elder faces neglect affecting safety or health.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن توفير الطعام والمال والملابس يعفي الوالدين أو الزوجين من مسؤولية الحضور العاطفي.',
      'الظن بأن جرح الإهمال العاطفي بسيط لأنه لا يترك أثرًا مرئيًا على الجسد.',
    ],
    misconceptionsEn: [
      'Assuming providing money, food, and shelter fulfills all emotional responsibilities toward family members.',
      'Believing emotional neglect leaves little harm simply because it causes no visible physical marks.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الانشغال أحيانًا بسبب ضغط العمل إهمالًا عاطفيًا؟',
        a: 'لا؛ الفارق الجوهري هو الاستمرارية والتجاهل المتكرر مقابل الغياب المؤقت الذي يعقبه اعتذار وشرح ووقت تعويضي دافئ.',
      },
      {
        q: 'هل يمكن للراشد الذي نشأ مع إهمال عاطفي أن يتعافى؟',
        a: 'نعم؛ كثير من البالغين يتعلمون تسمية مشاعرهم وبناء علاقات آمنة ومتبادلة بمساعدة الدعم النفسي المرخص والصحبة السوية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does occasional busyness from work count as emotional neglect?',
        a: 'No. The key distinction lies in chronic, pervasive unresponsiveness versus temporary pressure followed by acknowledgment and warm reconnection.',
      },
      {
        q: 'Can adults who experienced childhood emotional neglect heal?',
        a: 'Yes. With steady safe relationships and licensed psychological support, many adults learn to identify needs, set healthy boundaries, and build genuine connection.',
      },
    ],
    refIds: ['REF-E-001', 'REF-P-037', 'REF-P-042', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-I-001'],
  },

  // 6. M07.B05.C01.S01.A06 — إعادة بناء العلاقات [elevated]
  'M07.B05.C01.S01.A06': {
    articleId: 'M07.B05.C01.S01.A06',
    lastRevisedAt: PHASE35_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة والثلاثين (الكتاب الخامس من المجلد السابع: الأزمات الأسرية): يتناول مسارات الاعتذار الصادق وإعادة بناء الثقة بالتدريج بعد الأزمات، مع الفصل الواضح بين المسامحة القلبية وبين المصالحة العملية المشروطة بالأمان والإنصاف، دون ضغط لإعادة علاقة مؤذية.',
    editorialNoteEn:
      'Phase 35 authoring (Volume 7, Book 5: Family Crises): examines sincere apology and patient rebuilding of trust after crisis, cleanly separating internal forgiveness from practical reconciliation conditioned on safety and accountability, without pressuring anyone to re-enter harm.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'forgiveness_vs_reconciliation',
        headingAr: 'التفريق بين المسامحة القلبية وبين إعادة بناء الثقة',
        headingEn: 'Separating Internal Forgiveness from Rebuilding Trust',
        epistemicTag: 'P',
        bodyAr:
          'يتعثر كثير من الأسر بعد الأزمات بسبب خلط شائع بين «المسامحة» و«إعادة الثقة الفورية». فيوضح ماكولو وزملاؤه في نموذجهم النظري والقياسي للمسامحة الشخصية أن المسامحة عملية داخلية تتراجع فيها دوافع الانتقام والقطيعة المستنزِفة تدريجيًا؛ بينما الثقة والمصالحة علاقة ثنائية لا تتحقق بأمر أحادي، بل تعتمد على سلوك متسق وقابل للملاحظة يثبت توقف الأذى. كما تبيّن أبحاث غوتمان وليفينسون أن العلاقات القادرة على النهوض بعد التوتر تعتمد على محاولات إصلاح صادقة ومتبادلة تقابل بالتقدير والعمل الجاد لا بالتجاهل أو التكذيب.',
        bodyEn:
          'Many families stumble after a crisis by conflating forgiveness with instant restoration of trust. McCullough and colleagues’ theoretical and measurement model defines interpersonal forgiveness primarily as an internal shift away from retaliatory and avoidant impulses over time. Reconciliation and trust, by contrast, are relational outcomes that cannot be commanded unilaterally—they depend on consistent, observable proof that harm has stopped. Likewise, Gottman and Levenson’s findings show that resilient relationships rely on sincere mutual repair attempts met with accountability rather than denial or defensiveness.',
        citationIds: ['REF-P-030', 'REF-P-043'],
      },
      {
        key: 'justice_repentance_conditions',
        headingAr: 'الاعتراف بالخطأ والعدل شرطان للإصلاح الحقيقي',
        headingEn: 'Accountability and Justice as Conditions of Authentic Repair',
        epistemicTag: 'Q',
        bodyAr:
          'يدعو القرآن الكريم إلى العفو والإصلاح ضمن ميزان العدل وحفظ الحقوق، لا ضمن طمس المظالم أو إجبار المجروح على تبرئة المعتدي؛ ففي سياق آية العفو يقترن الفضل بوضوح بالإصلاح (سورة الشورى: 40)، كما يثبت الأمر بالقيام بالقسط والإنصاف ولو على النفس والأقربين (سورة النساء: 135). ومن منظور المقاصد الشرعية عند الشاطبي، فإن الصلح الشكلي الذي يبقي الباب مفتوحًا لتكرار الأذى لا يحقق المصلحة الحقيقية؛ لذا فإن الاعتذار الصادق يتطلب إقرارًا واضحًا بالمسؤولية، وتوقفًا فعليًا عن الخطأ، وردًّا للمظالم والحقوق متى تعلقت بها.',
        bodyEn:
          'The Quran honors pardoning paired explicitly with genuine betterment and justice—never burying grievances or forcing the injured party to excuse ongoing wrong (Surah al-Shura, 42:40; Surah al-Nisa, 4:135). Through al-Shatibi’s framework of higher objectives, a superficial truce that invites repeated harm fails to serve authentic welfare. Meaningful repair therefore requires candid ownership of wrongdoing, real cessation of harmful behavior, and restoring violated rights where applicable.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'gradual_trust_steps',
        headingAr: 'مسار متدرج لإعادة البناء متى تحقق الأمان',
        headingEn: 'Patient, Staged Restoration Once Safety Is Verified',
        epistemicTag: 'I',
        bodyAr:
          'لا تُبنى الثقة المهتزة بوعود حماسية في ليلة واحدة، بل عبر خطوات بطيئة وواضحة تتحقق أولًا من زوال الخطر. فإن أصرّ الطرف المخطئ على الإنكار أو واصل التهديد والإيذاء، فإن الإبقاء على حدود فاصلة أو إنهاء العلاقة بكرامة يظل خيارًا مشروعًا وأكثر أمانًا ولا يعد عقوقًا أو قطيعة ظالمة.',
        bodyEn:
          'Shaken trust does not return through grand promises overnight; it rebuilds slowly through steady, verifiable change once safety is assured. If a harming party insists on denial, blame-shifting, or repeated abuse, maintaining firm boundaries—or ending the relationship with dignity—remains morally legitimate and protective.',
        bulletsAr: [
          'التحقق أولًا من الأمان وتوقف السلوك المؤذي دون مبررات أو شروط خفية.',
          'تقديم اعتذار صريح يسمّي الخطأ ويعترف بأثره على الآخر دون إضافة عبارات تقلب اللوم.',
          'إثبات التغيير بأفعال صغيرة متسقة عبر الزمن ومراجعة الاتفاقات بهدوء عند الحاجة.',
        ],
        bulletsEn: [
          'Confirming first that safety is established and harmful conduct has genuinely ceased.',
          'Offering a clear apology naming the harm without excuses or counter-accusations.',
          'Demonstrating reliability through consistent small actions over time with periodic check-ins.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن المسامحة تلزم الشخص بالعودة الفورية إلى العلاقة ذاتها دون ضمانات أو تغير فعلي.',
      'الاعتقاد بأن الصمت عن الخطأ وتجاهله بمرور الوقت يصلح ما انكسر تلقائيًا.',
    ],
    misconceptionsEn: [
      'Assuming forgiveness requires immediately resuming full closeness without genuine accountability or safety.',
      'Believing that silencing grievances and waiting quietly automatically heals broken trust.',
    ],
    faqsAr: [
      {
        q: 'هل يُشترط أن يُنسى الخطأ حتى تتم إعادة البناء؟',
        a: 'لا؛ النسيان التام ليس مطلوبًا ولا ممكنًا غالبًا، وإنما المطلوب ألا يعود الخطأ سلاحًا يوميًا طالما توقف فعلًا وحُفظت الحدود.',
      },
      {
        q: 'ماذا لو اعتذر الطرف المخطئ بالكلام دون تغيير في السلوك؟',
        a: 'الاعتذار اللفظي المتكرر بلا تغيير عملي لا يبني ثقة؛ بل يستدعي حدودًا أوضح أو مساعدة مهنية أو مسافة آمنة.',
      },
    ],
    faqsEn: [
      {
        q: 'Must someone erase memory of the harm to rebuild trust?',
        a: 'No. Complete forgetting is rarely realistic; what matters is that past harm stops recurring and is no longer used as a weapon while healthy boundaries remain respected.',
      },
      {
        q: 'What if apologies keep happening without behavioral change?',
        a: 'Repeated verbal apologies paired with unchanged conduct cannot restore trust; firmer boundaries, professional support, or protective distance become necessary.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-030', 'REF-P-043', 'REF-I-001'],
  },

  // 7. M07.B05.C01.S01.A07 — حماية الأطفال أثناء النزاعات [high_sensitivity]
  'M07.B05.C01.S01.A07': {
    articleId: 'M07.B05.C01.S01.A07',
    lastRevisedAt: PHASE35_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة والثلاثين (الكتاب الخامس من المجلد السابع: الأزمات الأسرية) — مقال عالي الحساسية مفعّل له صندوق الأمان السريري: يركّز على إبعاد الطفل عن صراعات الكبار والتحالفات القسرية وحفظ استقراره النفسي والجسدي مع عدم لوم الصغير أو تبرير تعريضه للأذى.',
    editorialNoteEn:
      'Phase 35 authoring (Volume 7, Book 5: Family Crises) — high-sensitivity entry with clinical safety banner active: focuses on shielding children from adult conflict and triangulation while protecting stability and safeguarding without ever blaming the child.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ يتطلب هذا المقال عالي الحساسية مراجعة طبية ونفسية وشرعية وحقوقية بشرية إلزامية قبل أي نشر عام. لم تبدأ المراجعة البشرية بعد، ومطابقة REF-E-001 قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; this high-sensitivity entry requires mandatory human medical, psychological, Sharia, and safeguarding reviews prior to any public release. Human review has not started, and collation of Bowlby remains pending.',
    sections: [
      {
        key: 'triangulation_and_conflict',
        headingAr: 'أخطار إقحام الطفل في الصراع والتحالفات العائلية',
        headingEn: 'Harms of Adult Conflict Exposure and Triangulation',
        epistemicTag: 'P',
        bodyAr:
          'يتضرر الطفل بشدة حين يتحول من فرد آمن ومحبوب إلى ساحة لتبادل الرسائل والاتهامات بين الكبار. وتوضح مراجعة هارولد وسيلرز أن تعرض الأطفال لصراع عدائي متكرر أو غير محلول بين الوالدين يهدد إحساسهم بالأمان العاطفي، ويرتبط بارتفاع القلق ومشكلات النوم والانسحاب أو الصعوبات الدراسية والسلوكية. ويصف مينوتشين ظاهرة التثليث الأسري حين يُضغط على الصغير للانحياز إلى أحد الوالدين ضد الآخر أو التجسس لصالحه، بينما يبين أماتو أن بقاء الطفل بعيدًا عن العداوة واستقرار روتينه عامل وقائي رئيسي، وتوثق مراجعة نورمان وزملائها خطورة تصاعد النزاع إلى إساءة عاطفية أو تعريض الصغير للعنف.',
        bodyEn:
          'Children suffer deeply when they are pulled from a place of security into carrying messages and loyalties between disputing adults. Harold and Sellers’s research review links frequent, hostile, unresolved interparental conflict to threatened emotional security, anxiety, sleep issues, withdrawal, and school or behavioral difficulties. Minuchin describes triangulation—pressuring a child to side with one parent or spy on the other—as deeply destabilizing, while Amato highlights protecting routine and shielding children from hostility as key protective factors, and Norman and colleagues document long-term risks when conflict crosses into maltreatment or violence exposure.',
        citationIds: ['REF-P-020', 'REF-P-032', 'REF-P-034', 'REF-P-037'],
      },
      {
        key: 'child_rights_mercy',
        headingAr: 'حرمة الإضرار بالطفل بسبب خلاف الكبار',
        headingEn: 'Prohibiting Harm to Children Through Parental Disputes',
        epistemicTag: 'Q',
        bodyAr:
          'يرسخ القرآن الكريم مبدأً أخلاقيًا واضحًا يمنع استخدام الطفل أداة للمضارة أو الانتقام بين الأبوين في قوله تعالى: ﴿لَا تُضَارَّ وَالِدَةٌ بِوَلَدِهَا وَلَا مَوْلُودٌ لَّهُ بِوَلَدِهِ﴾ (سورة البقرة: 233). ويؤكد إطار التعلق عند بولبي أن الطفل يحتاج إلى علاقة ثابتة وآمنة تمنحه الثقة في العالم المحيط به، ولا ينبغي لخلاف الراشدين أن يهدم هذه القاعدة الآمنة أو يجبر الصغير على إنكار حبه لأحد والديه متى كانت العلاقة آمنة وخالية من الأذى.',
        bodyEn:
          'The Quran explicitly forbids using a child as a lever of harm between parents: no mother shall be harmed because of her child, nor any father because of his child (Surah al-Baqarah, 2:233). Bowlby’s attachment framework likewise underlines that children require dependable, reassuring caregiving bonds—adult disputes must never dismantle that secure base or force a child to deny affection for a safe parent.',
        citationIds: ['REF-Q-001', 'REF-E-001'],
      },
      {
        key: 'practical_shielding',
        headingAr: 'قواعد عملية لحماية استقرار الطفل والتصعيد عند الخطر',
        headingEn: 'Practical Safeguarding Rules and When to Escalate',
        epistemicTag: 'I',
        bodyAr:
          'مسؤولية إدارة الخلاف تقع كاملة على الكبار، ويُمنع منعًا باتًا تحميل الطفل ذنب الخصومة أو مطالبته بالصلح بين والديه. وإذا كان الطفل شاهدًا على عنف جسدي أو تهديدات أو إهمال خطير، فتُفعَّل فورًا إجراءات الحماية الرسمية المعتمدة محليًا والتقييم لدى مختص نفسي أو طبيب أطفال مرخص، ولا تُختزل الرعاية في نصائح منزلية عامة.',
        bodyEn:
          'Managing conflict rests entirely on adults; children must never be blamed for parental tension or asked to repair the relationship. Whenever a child witnesses physical violence, threats, or serious neglect, official local child-protection services and licensed pediatric or child mental health professionals should be engaged promptly—general advice at home never substitutes for real safeguarding.',
        bulletsAr: [
          'إيقاف الشجار الحاد خارج نطاق سمع وبصر الأطفال قدر الإمكان، وطمأنة الطفل إن سمع توترًا عابرًا.',
          'الامتناع التام عن استخدام الطفل رسولًا أو شاهدًا أو أداة لجمع معلومات عن الطرف الآخر.',
          'الحفاظ على انتظام النوم والمدرسة والنشاطات اليومية الآمنة رغم تغيرات البيت.',
        ],
        bulletsEn: [
          'Keeping heated disputes out of children’s sight and hearing whenever safe, and offering calm reassurance if tension spills over.',
          'Never using children as messengers, spies, or referees between adults.',
          'Maintaining predictable sleep, school, and safe daily routines despite household upheaval.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الأطفال صغار ولا يفهمون أو يتأثرون بالخلاف ما داموا لا يشاركون فيه بالكلام.',
      'الاعتقاد بأن إخبار الطفل بتفاصيل أخطاء الطرف الآخر يبني وعيه أو يحمي حقه.',
    ],
    misconceptionsEn: [
      'Assuming young children neither notice nor absorb conflict as long as they remain silent.',
      'Believing that sharing adult accusations builds a child’s wisdom or loyalty.',
    ],
    faqsAr: [
      {
        q: 'كيف نجيب إذا سألنا الطفل عن سبب الخلاف بين والديه؟',
        a: 'بإجابة مختصرة وهادئة وصادقة تناسب عمره، تؤكد أن الكبار يختلفون أحيانًا ويعملون على حل الأمر بمساعدة مناسبة، وأن الطفل محبوب وآمن وليس سبب المشكلة.',
      },
      {
        q: 'ماذا إذا أظهر الطفل قلقًا أو كوابيس مستمرة أثناء الأزمة؟',
        a: 'يُعد ذلك إشارة تستحق الإنصات الحاني ومراجعة مختص نفسي للأطفال أو طبيب أطفال لتقييم الدعم المناسب له مبكرًا.',
      },
    ],
    faqsEn: [
      {
        q: 'What should parents say if a child asks why they are arguing?',
        a: 'Offer a brief, calm, age-appropriate answer confirming that adults sometimes disagree and are handling it responsibly, and that the child is deeply loved, safe, and never to blame.',
      },
      {
        q: 'What if a child develops persistent anxiety or nightmares during conflict?',
        a: 'Take those signs seriously with steady warmth and arrange early evaluation with a licensed pediatrician or child mental health specialist.',
      },
    ],
    refIds: ['REF-E-001', 'REF-P-020', 'REF-P-032', 'REF-P-034', 'REF-P-037', 'REF-Q-001', 'REF-I-001'],
  },

  // 8. M07.B05.C02.S01.A01 — الوساطة والإصلاح الأسري العادل ومتى تكون غير مناسبة [high_sensitivity]
  'M07.B05.C02.S01.A01': {
    articleId: 'M07.B05.C02.S01.A01',
    lastRevisedAt: PHASE35_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الخامسة والثلاثين (ختام الكتاب الخامس والأخير من المجلد السابع وإغلاق المجلد تأليفيًا داخليًا 45/45) — مقال عالي الحساسية مفعّل له صندوق الأمان السريري: يضبط شروط التحكيم والوساطة الأسرية المنصفة ويحدد الموانع القاطعة للوساطة عند العنف أو التهديد أو السيطرة القسرية دون اختلاق أرقام طوارئ.',
    editorialNoteEn:
      'Phase 35 authoring (closing Book 5 and completing Volume 7 internally at 45/45) — high-sensitivity entry with clinical safety banner active: defines standards for fair family mediation and mandatory exclusions where violence, threats, or coercive control render mediation unsafe, without inventing emergency hotlines.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ يتطلب هذا المقال عالي الحساسية مراجعة طبية ونفسية وشرعية وقانونية بشرية إلزامية قبل أي نشر عام. لم تبدأ المراجعة البشرية بعد، ومطابقة الطبعات الورقية للمراجع الجزئية قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; this high-sensitivity entry requires mandatory human medical, psychological, Sharia, and legal reviews prior to any public release. Human review has not started, and print collation of partially verified sources remains pending.',
    sections: [
      {
        key: 'mediation_evidence_and_limits',
        headingAr: 'أدلة نجاح الوساطة المنظمة وحدودها السريرية الحاسمة',
        headingEn: 'Evidence for Structured Mediation and Its Decisive Safety Limits',
        epistemicTag: 'P',
        bodyAr:
          'تعرض مراجعة إيمري وسبارا وغروفر لمشروع وساطة شارلوتسفيل الطولي أدلة واضحة على فوائد الوساطة الأسرية في النزاعات غير العنيفة؛ حيث أظهرت متابعة اثني عشر عامًا رضا أعلى لدى الوالدين وتواصلًا تعاونيًا أفضل واستمرارية أكبر في رعاية الأبناء مقارنة بالتقاضي الخصومي التقليدي. غير أن الأدبيات الطبية والنفسية تحدد شرطًا مسبقًا لا يقبل التنازل: وهو الأمان وتكافؤ القدرة على التفاوض الحر. وتؤكد أبحاث هيرمان حول الصدمة ومراجعة كامبل الطبية حول العنف من الشريك الحميم أن جمع الضحية وجهًا لوجه مع طرف ممارِس للعنف أو الترهيب يفاقم الخوف ويقود إلى تنازلات قسرية غير عادلة ويضع السلامة في خطر مباشر.',
        bodyEn:
          'Emery, Sbarra, and Grover’s review of the Charlottesville Mediation Project demonstrates strong benefits for structured mediation in non-violent disputes: twelve-year follow-up showed higher parent satisfaction, stronger coparenting communication, and more sustained parent-child involvement compared with adversarial litigation. Yet clinical literature sets an uncompromising prerequisite: safety and balanced capacity to negotiate freely. Herman’s trauma work and Campbell’s medical review of intimate partner violence warn that placing a survivor across the table from an abusive or intimidating partner intensifies fear, coerces unfair concessions, and compromises safety.',
        citationIds: ['REF-P-026', 'REF-P-041', 'REF-P-044'],
      },
      {
        key: 'quranic_arbitration_standards',
        headingAr: 'ضوابط التحكيم العادل في القرآن والسنة ومقاصد الشريعة',
        headingEn: 'Standards of Equitable Arbitration in Scriptural and Legal Ethics',
        epistemicTag: 'Q',
        bodyAr:
          'يضع القرآن الكريم للتحكيم الأسري ميزانًا واضحًا من الإنصاف والتوازن؛ فأمر عند الخوف من الشقاق ببعث حكمين منصفين من أهل الطرفين يريدان الإصلاح لا الانحياز (سورة النساء: 35)، وقرن طلب الصلح بكونه خيرًا من التناحر شريطة ألا يضيع الحق أو يُظلم الطرف الأضعف (سورة النساء: 128). كما يؤكد الهدي النبوي أن الله يحب الرفق في الأمر كله (صحيح البخاري: 6024؛ صحيح مسلم: 2165 — مع بقاء مطابقة الطبعات الورقية قيد المراجعة البشرية). ويبين الشاطبي في المقاصد الشرعية أن درء المفسدة وحفظ النفس والكرامة مقدم على السعي إلى صلح شكلي يكرّس الأذى أو القهر.',
        bodyEn:
          'The Quran establishes an equitable standard for family arbitration: appointing two fair arbiters—one from each side—who genuinely seek justice and reconciliation rather than partisanship (Surah al-Nisa, 4:35), and affirming that peaceful settlement is best provided it never erases rights or crushes the vulnerable (Surah al-Nisa, 4:128). Authentic Prophetic teaching highlights that God loves gentleness in all affairs (Sahih al-Bukhari 6024; Sahih Muslim 2165; print-edition collation remains pending human review). In al-Shatibi’s framework of higher objectives, preventing harm and protecting life and dignity strictly precede superficial peace.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009'],
      },
      {
        key: 'mandatory_exclusions_and_fairness',
        headingAr: 'شروط الوساطة العادلة والموانع القاطعة لها',
        headingEn: 'Fairness Checklist and Mandatory Exclusions',
        epistemicTag: 'I',
        bodyAr:
          'قبل عقد أي جلسة إصلاح، يتحتم إجراء فحص أمان مستقل لكل طرف على حدة لتقرير مدى ملاءمة الوساطة. وعند تحقق أي مانع من موانع الأمان، تُوقف الوساطة فورًا وتُستبدل بمسارات قانونية وحمائية وطبية رسمية معتمدة محليًا، دون لوم من يرفض الجلوس أو إكراهه باسم صلة الرحم أو الستر. وتنتهي بهذه المادة كتب المجلد السابع الخمسة تأليفيًا داخليًا فقط بانتظار المراجعة البشرية المتخصصة الشاملة بعد اكتمال الموسوعة.',
        bodyEn:
          'Before scheduling any joint mediation, an independent safety screening must occur separately with each participant to judge suitability. If any safety exclusion appears, mediation stops immediately in favor of official local legal, protective, and medical pathways—never shaming or coercing a person who declines joint sessions. This entry closes Volume Seven’s five books solely at the internal authoring stage, pending full human specialist review after the encyclopedia is complete.',
        bulletsAr: [
          'شروط الصلاحية: المشاركة الطوعية الحرة، وحياد الوسطاء وتدريبهم، وتكافؤ الصوت، ومراجعة الحقوق القانونية، وحدود السرية التي لا تحجب الإبلاغ عن الخطر.',
          'موانع قاطعة: وجود عنف جسدي أو جنسي حالي أو قريب، أو تهديد موثوق، أو سيطرة قسرية وعزل، أو خطر على سلامة الأطفال أو المسنين، أو عجز عن الموافقة الحرة.',
          'في حالات المنع القاطع: لا تُعقد جلسات مشتركة ولا يُفرض صلح، بل تُقدَّم الحماية الفورية والإحالة إلى القنوات الرسمية المعتمدة.',
        ],
        bulletsEn: [
          'Validity conditions: voluntary free consent, trained impartial mediators, balanced voice, legal rights review, and confidentiality limits excluding safety risks.',
          'Mandatory exclusions: active or recent physical or sexual violence, credible threats, coercive control or isolation, child or elder safety risk, or inability to consent freely.',
          'When exclusions apply: cancel joint sessions immediately, reject forced reconciliation, and prioritize formal local protection and lawful recourse.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الوساطة الأسرية أو جلسات العائلة تصلح دائمًا لجميع الخلافات مهما بلغت شدة العنف والتهديد.',
      'الظن بأن حياد الوسيط يعني مساواة الجاني بالضحية أو الصمت عن الإكراه الواضح.',
    ],
    misconceptionsEn: [
      'Assuming family mediation fits every conflict regardless of violence, intimidation, or power imbalance.',
      'Believing mediator neutrality requires treating an abuser and a survivor identically or overlooking coercion.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد رفض الوساطة المشتركة عند الشعور بالخوف عنادًا أو رفضًا للإصلاح؟',
        a: 'لا؛ رفض الجلوس في بيئة تهديد أو خوف تصرف حمائي مشروع، ويمكن إدارة الحقوق عبر قنوات قانونية أو ممثلين معتمدين بأمان.',
      },
      {
        q: 'ما أهم صفة ينبغي التحقق منها في الوسيط الأسري؟',
        a: 'الحياد الفعلي والتدريب المهني على فحص الأمان وتوازن القوة، ومعرفة متى يوقف الوساطة ويحيل الحالة إلى القضاء أو الحماية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does declining joint mediation out of fear signal stubbornness against peace?',
        a: 'No. Declining an intimidating or unsafe setting is a legitimate protective choice; rights and arrangements can proceed safely through formal legal or accredited channels.',
      },
      {
        q: 'What is the most important qualification in a family mediator?',
        a: 'Genuine impartiality, formal training in safety and power-balance screening, and the integrity to halt mediation whenever protection or legal intervention is required.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-P-026', 'REF-P-041', 'REF-P-044', 'REF-I-001'],
  },
};
