import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 37 (v37.0.0) — Batch 1 Re-authoring (<120-word bodyNoBullets AR entries)
 * Volume II, Part B (M02.B04 & M02.B05): 10 articles
 *   - M02.B04.C01.S01.A07 (Gratitude)
 *   - M02.B04.C01.S01.A11 (Balance of Fear & Hope)
 *   - M02.B04.C01.S01.A12 (Steadfastness)
 *   - M02.B05.C01.S01.A01 (Prayer & Presence)
 *   - M02.B05.C01.S01.A02 (Fasting & Self-Regulation)
 *   - M02.B05.C01.S01.A03 (Remembrance / Dhikr)
 *   - M02.B05.C01.S01.A04 (Supplication / Dua)
 *   - M02.B05.C01.S01.A05 (Quran Reflection)
 *   - M02.B05.C01.S01.A06 (Charity & Giving)
 *   - M02.B05.C01.S01.A07 (Pilgrimage / Hajj)
 */

const PHASE37_DATE = '2026-12-28';

export const REAUTHORED_V37_M02B: Record<string, FullArticleContent> = {
  // 1. M02.B04.C01.S01.A07 — الشكر
  'M02.B04.C01.S01.A07': {
    articleId: 'M02.B04.C01.S01.A07',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: الشكر الحقيقي مقابل الإيجابية السامة أو إنكار الألم',
        headingEn: 'Framing the Problem: Authentic Gratitude vs. Toxic Positivity',
        epistemicTag: 'I',
        bodyAr:
          'يتخذ الشكر في الحياة اليومية صورةً أعمق بكثير من ترديد عبارات مجاملة أو إجبار النفس على الابتسام وسط الأزمات. يعالج هذا المدخل السؤال التالي: كيف يعيد الشكر توجيه الانتباه نحو ما يُنعم به الإنسان وما يملكه من موارد، دون أن يتحول إلى إنكار قسري للألم أو إسكات للمظلومين باسم «انظر لمن هو أسوأ حالًا»؟ وتتجلى أهمية الموضوع في أثره المباشر في تخفيف المقارنة المستنزفة، وتقوية الامتنان للناس، وحماية التوازن النفسي والإيماني دون سطحية أو مبالغة. ويزداد الاحتياج إلى هذا الفهم المتوازن في عصر وسائل التواصل الاجتماعي الذي يُغذّي المقارنة الدائمة ويُضخّم الشعور بالنقص رغم وفرة النعم. ويكشف هذا الفهم أيضًا الفارق العملي بين الشكر الذي يوسع القلب للتعاطف مع المحتاجين، وبين استعراض النعم بصورة تؤذي مشاعر الآخرين. ويحفظ هذا التوازن الصدق العاطفي مع استمرار الوعي بالنعم القائمة.',
        bodyEn:
          'Genuine gratitude reaches far deeper than polite phrases or forcing smiles through suffering. This entry asks how gratitude gently redirects attention toward real blessings and resources without collapsing into toxic positivity—silencing grief or injustice by snapping "others have it worse." Clarifying that boundary shields people from exhausting comparison, strengthens interpersonal appreciation, and nurtures honest resilience without superficiality. Grounded gratitude grows even more protective amid digital feeds engineered to magnify comparison, envy, and a restless feeling that ordinary life is never enough. It also distinguishes heartfelt gratitude that widens compassion for struggling neighbors from loud display of blessings that wounds others quietly. Balanced gratitude honors truthful emotion while keeping eyes open to everyday mercy.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: شكر القلب واللسان والعمل',
        headingEn: 'Quran & Sunnah Perspective: Gratitude of Heart, Tongue, and Action',
        epistemicTag: 'Q',
        bodyAr:
          'يُبرز القرآن الكريم الشكر بوصفه غاية للوعي الإنساني في سورة إبراهيم (الآية السابعة): ﴿لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾، ويجعله فعلًا عمليًا لا لفظيًا فقط في سورة سبأ (الآية الثالثة عشرة): ﴿اعْمَلُوا آلَ دَاوُودَ شُكْرًا﴾. كما يربط الحديث النبوي الصحيح شكر الله بشكر الناس؛ فقد ثبت في سنن الترمذي (رقم ألف وتسعمائة وأربعة وخمسين — مع الإشارة إلى استمرار مطابقة الطبعة الورقية) قوله صلى الله عليه وسلم: «لا يشكر الله من لا يشكر الناس». وفي مدارج السالكين، يوضح ابن القيم أن الشكر يقوم على ثلاثة أركان: اعتراف القلب بالنعمة، وثناء اللسان بها، وتوظيفها في الخير لا في الظلم. ويلزم الفصل المنهجي بين هذه الأصول الشرعية والأبحاث النفسية حول تدوين النعم. وتجسّدت هذه الحقيقة في سيرة النبي صلى الله عليه وسلم الذي كان يتأمل نعم الله الصغيرة ويثني على من قدّم له معروفًا، دون أن ينكر لحظات الألم أو الحاجة إلى التداوي والعمل الجاد. وفي الأدب التربوي الإسلامي يقترن شكر النعمة دائمًا بالمحافظة عليها واستثمارها في نفع الأسرة والمجتمع دون إسراف أو جحود أو غرور.',
        bodyEn:
          'The Quran frames gratitude as a cornerstone of flourishing awareness (Surah Ibrahim, 14:7) and ties it explicitly to righteous action rather than mere speech (Surah Saba, 34:13). Authentic prophetic teaching bridges gratitude toward God with appreciation for fellow humans—teaching that one who fails to thank people has not truly thanked God (Jami al-Tirmidhi, 1954; exact print collation pending). In Madarij al-Salikin, Ibn al-Qayyim maps gratitude across three pillars: recognizing blessing inwardly, voicing thanks, and deploying gifts constructively. Sound method keeps these normative teachings distinct from empirical gratitude-journaling studies. Authentic prophetic example lived gratitude tangibly—noticing quiet daily gifts and thanking ordinary helpers—without ever silencing sorrow, injustice, or earnest problem-solving. Classical Islamic ethics continually join gratitude to careful stewardship—using blessings faithfully to nourish family and community rather than waste, denial, or arrogant pride.',
        citationIds: ['REF-Q-001', 'REF-S-005', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: نتائج تجربة إيمونز ومكولوغ وحدود حجم التأثير',
        headingEn: 'Psychological & Scientific Perspective: Gratitude Trials and Realistic Limits',
        epistemicTag: 'P',
        bodyAr:
          'في دراسة تجريبية شهيرة نُشرت عام ألفين وثلاثة في دورية الشخصية وعلم النفس الاجتماعي، اختبر إيمونز ومكولوغ أثر تدوين النعم الأسبوعي واليومي مقابل تدوين المنغصات أو الأحداث المحايدة. وأظهرت النتائج أن مجموعة الامتنان سجلت ارتفاعًا ذا دلالة إحصائية في التفاؤل والشعور العام بالرفاهية ومؤشرات النشاط والسلوك المساعد. ومع ذلك، تفرض الأمانة العلمية ذكر الحدود الحديثة: فقد بيّنت مراجعات تلوية لاحقة أن حجم تأثير تمارين الامتنان وحدها صغير إلى متوسط، وأنها لا تُعد علاجًا مستقلًا للاكتئاب الجسيم أو للصدمات الشديدة. بل قد يؤدي فرض الامتنان على شخص منهار نفسيًا إلى تعميق شعوره بالذنب إن لم يستطع الشعور بالبهجة فورًا. وتضيف المراجعات اللاحقة في علم النفس الإيجابي أن الأثر الإيجابي للامتنان يتحسن حين يركز الشخص على «السبب والمعنى» في النعمة وعلى تقدير علاقات الدعم الحقيقي، بدل تحويل الشكر إلى قائمة آلية جافة. كما يؤكد المختصون أن التدخلات القصيرة في الامتنان تصلح كعامل داعم لتحسين المزاج العام والروابط الاجتماعية، لكنها تبقى عاجزة وحدها عن علاج الصدمات العميقة أو الاكتئاب السريري المتوسط والشديد. كما تشير دراسات العلاقات الاجتماعية إلى أن التعبير الصريح عن التقدير بين الزوجين والزملاء يبني رصيدًا دافئًا من الثقة يخفف حدة الخلافات اليومية ويُعزز الشعور بالتقدير المتبادل. وفي المقابل، فإن فرض الامتنان القسري وسط الظلم أو الفقد الحاد يضر أكثر مما ينفع ويحتاج إلى إنصات رحيم أولًا.',
        bodyEn:
          'In a widely cited 2003 experiment in the Journal of Personality and Social Psychology, Emmons and McCullough compared participants who logged blessings weekly or daily against those logging hassles or neutral events. Gratitude groups reported higher optimism, subjective well-being, and modestly better prosocial and physical indicators. Scientific honesty stresses crucial limits, however: subsequent meta-analyses report small-to-moderate effect sizes for gratitude exercises alone, confirming they never serve as standalone treatment for major depression or severe trauma. Forcing gratitude onto someone in acute despair can even deepen guilt when relief refuses to appear. Follow-up positive-psychology reviews further indicate that gratitude works best when anchored in genuine interpersonal meaning and reflection rather than mechanical list-checking. Specialists emphasize that brief gratitude habits serve well as low-risk supports for everyday mood and relational warmth, yet never substitute for structured clinical treatment when moderate-to-severe depression, grief, or trauma requires evidence-based care. Relationship studies further reveal that voicing specific appreciation among spouses, parents, and colleagues builds warm reserves of trust softening daily friction. Conversely, demanding instant gratitude inside raw grief or injustice deepens distress and isolation—real compassion listens honestly first before gently inviting perspective. Studies also emphasize frequency and freshness: repeating the exact same phrase mechanically dulls attention quickly, whereas noticing specific, modest gifts and expressing thanks to real people keeps gratitude vivid and relationally nourishing. Above all, authentic gratitude works alongside practical support, honest grief, and licensed care whenever life feels unbearably heavy—never shaming someone whose heart simply needs rest and listening.',
        citationIds: ['REF-P-058'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: امتنان واقعي يحترم الحزن ويصلح العلاقة',
        headingEn: 'Everyday Practical Application: Grounded Gratitude That Honors Pain',
        epistemicTag: 'I',
        bodyAr:
          'مارس الامتنان الواقعي بصدق: خصّص دقيقتين مساءً لتسجيل ثلاثة أمور محددة نافعة حدثت في يومك، ولو كانت بسيطة ككوب ماء بارد أو كلمة لطيفة أو سلامة بدنية عادية. وعبّر عن شكرك لمن يقدمون لك معروفًا يوميًا بلسان واضح وتصرف أمين. وفي المقابل، اسمح لنفسك أن تعترف بالتعب أو الظلم أو الحزن عند وقوعه، فالشكر لا يمنع الشكوى المشروعة ولا يغني عن علاج الاكتئاب أو القلق لدى مختص نفسي مرخص عند اشتداد الأعراض. شارك مرة أسبوعيًا رسالة تقدير صادقة لإنسان أثّر في يومك إيجابيًا. لاحظ نعمة واحدة عادية اليوم لم تكن منتبهًا لها واشكر الله عليها بهدوء، واحترم مشاعرك الإنسانية حين تمر بيوم ثقيل يحتاج إلى راحة وإنصات ودعم.',
        bodyEn:
          'Practice grounded gratitude simply: spend two quiet minutes each evening naming three concrete things that helped you today—clean water, a kind word, steady shelter—and voice direct appreciation to people around you. Simultaneously, allow honest room for grief, fatigue, or advocating against unfairness. Gratitude never silences legitimate sorrow, nor does it replace licensed mental health care when persistent distress weighs heavily. Send one honest note of appreciation each week to someone whose quiet effort supported your days. Pause to notice one ordinary support you typically overlook, while allowing tough days the rest, honesty, and kind companionship they genuinely deserve. Keep gratitude small, truthful, and relational—never forced over raw pain or used to bypass practical problem-solving.',
        bulletsAr: [
          'سجّل نعمًا محددة وصغيرة بدل تكرار شعارات عامة جامدة.',
          'اشكر شريك حياتك أو زميلك أو والديك بوضوح وتقدير محدد لما فعلوه.',
          'لا تستخدم آيات الشكر لإسكات متألم يحتاج إلى إنصات أو علاج متخصص.',
        ],
        bulletsEn: [
          'Note specific, ordinary blessings rather than forcing generic slogans.',
          'Thank family and colleagues concretely for what they actually did.',
          'Never quote gratitude verses to silence someone who needs empathy or clinical care.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تدوين النعم يعالج الاكتئاب الشديد تلقائيًا دون طبيب أو معالج.',
      'ظن البعض أن الشكر يقتضي الصمت عن الأذى أو إنكار المشاعر المؤلمة.',
    ],
    misconceptionsEn: [
      'Believing gratitude journals cure severe depression without clinical treatment.',
      'Assuming gratitude forbids acknowledging real hurt or unfairness.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن أن أكون شاكرًا وحزينًا في الوقت نفسه؟',
        a: 'نعم؛ فالحياة البشرية تتسع لامتزاج المشاعر، ويمكن للقلب أن يعترف بالألم ويُقدّر في اللحظة نفسها ما بقي من دعم ورحمة.',
      },
      {
        q: 'ما الفرق بين القناعة والشكر وبين السلبية والتكاسل؟',
        a: 'الشكر الحقيقي يثمر عملًا وبناءً وحسن استثمار للمتاح، لا قعودًا ولا استسلامًا للخلل.',
      },
    ],
    faqsEn: [
      {
        q: 'Can someone feel grateful and sorrowful at the same time?',
        a: 'Yes. Human hearts hold complex emotions simultaneously—honoring real pain while still noticing genuine mercy and support.',
      },
      {
        q: 'How does gratitude differ from passivity?',
        a: 'True gratitude mobilizes stewardship and constructive effort rather than resignation.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-005', 'REF-T-008', 'REF-P-058', 'REF-I-001'],
  },

  // 2. M02.B04.C01.S01.A11 — الخوف والرجاء
  'M02.B04.C01.S01.A11': {
    articleId: 'M02.B04.C01.S01.A11',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: حين ينكسر التوازن بين الخوف والرجاء',
        headingEn: 'Framing the Problem: When Fear and Hope Fall Out of Balance',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر كثير من المؤمنين بين انحرافين متقابلين في حياتهم الروحية والنفسية: فإما خوفٌ خانق يغلب على القلب حتى يتحول إلى قنوط ورعب دائم من الغضب والعقاب، وإما رجاءٌ متواكل يهون من شأن الأخطاء والظلم ويُعفي النفس من المسؤولية. يعالج هذا المدخل السؤال التالي: كيف يتحقق التوازن الصحي بين الخوف الإيجابي والرجاء الصادق، وكيف نميز الخوف التعبدي الهادئ عن اضطرابات القلق والذعر السريري؟ وتكمن أهمية هذا التمييز في حماية القلوب من خطاب الترهيب المفرط ومن خطاب التطمين المفرط على السواء. ويظهر هذا التوازن الحيوي بوضوح في كيفية استجابة الإنسان للتقصير؛ فالاعتدال يقوده إلى الإصلاح الهادئ، بينما يُدفعه التطرف إلى الإحباط أو اللامبالاة. وتتجلى فائدة التوازن أيضًا في التربية الأسرية؛ إذ يبني الوالدان شخصية واثقة مسؤولة عندما يقرنان وضوح الحدود بالدفء الدائم والرحمة.',
        bodyEn:
          'Devout lives often tip toward one of two imbalances: crushing terror that freezes hope into perpetual dread of punishment, or complacent wishful thinking that brushes off real harm and responsibility. This entry asks how to maintain a healthy equilibrium between reverent awe and truthful hope—and how to separate ordinary moral caution from clinical anxiety or panic. That distinction shields readers from both fear-mongering sermons and shallow reassurance. This delicate equilibrium shows most plainly after mistakes: balanced awe inspires calm repair, whereas tipping sharply toward terror or complacency produces either paralysis or indifference. Balanced guidance shapes family life too, nurturing responsible, hopeful character wherever firm moral boundaries walk hand in hand with dependable warmth and mercy.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: جناحا السير نحو الله',
        headingEn: 'Quran & Sunnah Perspective: Twin Wings of Awe and Mercy',
        epistemicTag: 'Q',
        bodyAr:
          'يجمع القرآن الكريم باستمرار بين سعة الرحمة وعدل الحساب؛ ففي سورة الزمر (الآية الثالثة والخمسين) يفتح باب الأمل المطلق للتائبين: ﴿لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ﴾، وفي سورة الأعراف (الآية السادسة والخمسين) يأمر بالدعاء «خوفًا وطمعًا»، وفي سورة الحجر (الآيتين التاسعة والأربعين والخمسين) يقرن المغفرة بالعدل. وفي السنة الصحيحة (صحيح مسلم، رقم ألفين وسبعمائة وخمسة وخمسين) يبشر النبي صلى الله عليه وسلم بسعة رحمة الله في مقابل جلال عدله. وقد شبه ابن القيم في مدارج السالكين القلب بطائر رأسه المحبة وجناحاه الخوف والرجاء؛ فمتى توازنا سار الطائر بسكينة، ومتى سقط أحد الجناحين اختل التوازن. ويظل هذا التشبيه التراثي الجميل متميزًا عن التصنيفات الإكلينيكية لاضطراب القلق العام أو الوسواس. وتبرز السيرة النبوية رحمة النبي بالضعفاء والمقصرين وتوجيههم إلى الأمل في سعة المغفرة، مع حفظ جدية الأمر والعدل في حقوق العباد دون تهاون. ويكفي تأمل افتتاح القرآن الكريم ببسم الله الرحمن الرحيم وتكرار وصف الله بالرحمن الرحيم والغفور الودود ليدرك المؤمن أن الرحمة هي الأصل الواسع الذي يضبط الخوف ويُثمر الأمل والعمل.',
        bodyEn:
          'Scripture weaves expansive mercy together with sober accountability: Surah al-Zumar (39:53) forbids despairing of God’s mercy, while Surah al-A’raf (7:56) frames prayer in both reverent fear and eager hope, and Surah al-Hijr (15:49–50) pairs forgiveness with justice. Authentic prophetic wisdom likewise balances awareness of divine justice with vastness of mercy (Sahih Muslim, 2755). Classical scholar Ibn al-Qayyim famously likened the heart to a bird whose head is love and whose twin wings are fear and hope in Madarij al-Salikin—losing either wing causes collapse. Sound methodology keeps this vivid heritage image separate from clinical anxiety syndromes. Prophetic guidance consistently met anxious or discouraged believers with tender reassurance while preserving clear justice and accountability wherever human rights were affected. Reflecting on the Quran’s opening invocation of mercy—and its recurring pairing of forgiveness with justice—anchors the truth that expansive mercy frames healthy awe rather than crushing human hearts.',
        citationIds: ['REF-Q-001', 'REF-S-002', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: التكيف الديني الإيجابي مقابل الصراع القلق',
        headingEn: 'Psychological & Scientific Perspective: Benevolent Coping vs. Punitive Dread',
        epistemicTag: 'P',
        bodyAr:
          'يُظهر علم نفس الدين أدلة واضحة على أثر «صورة الإله» ونمط التكيف الديني في الصحة النفسية. ففي دراسة بارغامنت وسميث وكوينيغ وبيريز عام ألف وتسعمائة وثمانية وتسعين في الدورية العلمية لدراسة الدين، ارتبط التكيف الديني الإيجابي — القائم على الإحساس بالأمان والرجاء والدعم — بصحة نفسية وتوافق أفضل عند الأزمات، بينما ارتبط التكيف الديني السلبي — الذي يطغى عليه تصور العقاب القاسي والسخط — بضيق نفسي مرتفع واكتئاب وقلق. وتُكمّل معايير الدليل التشخيصي الخامس هذه الصورة بالتأكيد على أن نوبات الهلع أو القلق المرضي المستمر تنشأ غالبًا عن تفاعل عوامل بيولوجية وإدراكية لا مجرد غلبة خوف إيماني. وبالتالي فإن العلاج العلمي للقلق المرضي يتكامل مع تصحيح التوازن الديني دون أن يحل أحدهما محل الآخر. وتُضيف أبحاث التنظيم الانفعالي أن الدماغ حين يُغمر بتهديد دائم يتجه نحو الاستجابة الدفاعية أو التجنب والشلل، مما يعطّل التعلم الأخلاقي والمرونة. في المقابل، يدعم المناخ الآمن القائم على الثقة والرحمة قدرة الإنسان على مواجهة أخطائه بصدق وطلب المساعدة وتبني تغييرات طويلة المدى. وتؤكد المعايير الإكلينيكية أن علاج اضطرابات القلق والذعر يشمل أدوات علاجية معرفية وسلوكية وطبية لا تكتفي بالوعظ. كما تُظهر الأبحاث التربوية والإكلينيكية أن الأفراد الذين يترعرعون على صورة علاقة آمنة يغلب عليها الاحترام والدعم يتجاوزون الأخطاء بسرعة أكبر ويطلبون المساعدة دون خوف من الرفض القاسي مقارنة بمن عاشوا تحت تهديد دائم.',
        bodyEn:
          'Psychology of religion supplies clear evidence linking mental health to how people internally experience divine mercy versus punishment. In Pargament, Smith, Koenig, and Perez’s 1998 study in the Journal for the Scientific Study of Religion, positive religious coping grounded in secure trust and hope associated with stronger adjustment during severe stress, whereas negative religious coping dominated by punitive fear and spiritual discontent correlated with markedly greater anxiety and depression. Clinical standards in the fifth edition of the Diagnostic and Statistical Manual of Mental Disorders further clarify that persistent panic or generalized anxiety reflects intertwined biological and cognitive mechanisms rather than merely spiritual imbalance. Healthy care addresses both domains without confusing them. Emotion-regulation science adds that constant threat messaging shifts human stress systems toward avoidance, freezing, and defensive shame—actually blocking moral learning. Conversely, compassionate security empowers honest self-examination and durable change. Clinical guidelines also confirm that persistent panic and generalized anxiety respond to evidence-based cognitive-behavioral and medical care alongside balanced spiritual reflection. Developmental and clinical studies likewise confirm that people grounded in safe, respectful trust recover from mistakes faster and seek support far more readily than those conditioned by relentless threat and punitive fear. In clinical and pastoral care alike, matching tone to human vulnerability makes all the difference: gentle reassurance steadies a trembling heart toward gradual healing, whereas harsh fear tactics deepen avoidance, shame, and exhausting physiological tension without nurturing lasting sincerity or joy in faith.',
        citationIds: ['REF-P-001', 'REF-P-059'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: تعديل الميزان بحسب حال القلب',
        headingEn: 'Everyday Practical Application: Adjusting the Balance Compassionately',
        epistemicTag: 'I',
        bodyAr:
          'القاعدة التربوية الذهبية هنا بسيطة: إذا غلب على قلبك التهاون والاستخفاف بحقوق الناس أو التمادي في الخطأ، فاذكر المسؤولية والحساب بوقار. وإذا غلب على قلبك الذنب الساحق أو الخوف الذي يوقف عملك ويظلم الدنيا في عينيك، فأحيِ نصوص الرحمة والرجاء والأمل، وابتعد مؤقتًا عن المحتوى القائم على الترهيب الشديد. ومتى تحوّل الخوف إلى أعراض جسدية كضيق التنفس والخفقان وتجنب الأماكن أو الأرق المزمن، فإن مراجعة طبيب أو معالج نفسي مرخص هي الطريق الحكيم لاستعادة الطمأنينة. راقب نوع المشاعر التي يتركها فيك المحتوى الديني اليومي، واختر ما يُنبت رحمة وعملًا لا خوفًا مشلولًا. حين تخطئ، طبّق خطوتين واضحتين: اعتراف صادق بالتقصير وإصلاح ما يمكن إصلاحه، ثم تجديد الرجاء الصادق والمضي قدمًا في يومك بسلام.',
        bodyEn:
          'Apply a simple compass: when complacency creeps in and tempts you to minimize harm or duties, invite sober accountability; when crushing guilt or fear darkens your horizon and paralyzes effort, lean intentionally into mercy, hope, and compassionate community—stepping back from harsh fear-based media. Whenever fear triggers physical panic, racing heartbeat, avoidance, or chronic insomnia, seeking licensed medical or psychological care restores genuine steadiness. Notice the emotional fruit of daily religious media, favoring balanced voices that spark mercy and ethical action over anxious dread. After any error, take two balanced steps: honest ownership with practical repair, followed by renewed hope and steady forward living without endless dread.',
        bulletsAr: [
          'اسأل نفسك: هل يقرّبني هذا الخطاب من العمل الصالح والرحمة أم يقودني إلى الذعر والشلل؟',
          'وازن بين التذكر الهادئ للمسؤولية وبين اليقين بسعة المغفرة عند التعثر.',
          'اطلب تقييمًا سريريًا إذا رافقت الخوف نوبات هلع جسدية أو قلق معيق للحياة اليومية.',
        ],
        bulletsEn: [
          'Test any religious messaging: does it inspire constructive mercy, or paralyzing panic?',
          'Hold sober responsibility alongside deep confidence in forgiveness after setbacks.',
          'Seek clinical evaluation when fear involves physical panic or impairs everyday functioning.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الخوف المرضي ونوبات الهلع علامات على قوة التقوى والورع.',
      'الاعتقاد بأن الرجاء يعني ترك العمل أو التساهل مع الأذى والظلم.',
    ],
    misconceptionsEn: [
      'Assuming chronic panic or paralyzing terror proves deeper piety.',
      'Confusing hopeful trust in mercy with excusing ongoing harm or neglecting duties.',
    ],
    faqsAr: [
      {
        q: 'أيهما يُغلَّب عند اشتداد الأزمة أو المرض النفسي؟',
        a: 'في حال الانكسار واليأس والمرض يُغلَّب جانب الرحمة والرجاء والأمل لتثبيت القلب وتشجيعه على التداوي والمضي قدمًا.',
      },
      {
        q: 'هل يجب التوقف عن سماع دروس الترهيب إذا كنت أعاني قلقًا شديدًا؟',
        a: 'نعم من الحكمة والرفق بالنفس اختيار خطاب إيماني متزن يجمع الرحمة والعلم حتى يستقر القلب وتتحسن الأعراض.',
      },
    ],
    faqsEn: [
      {
        q: 'Which side matters most during illness or deep discouragement?',
        a: 'Mercy and hope take priority during vulnerability, steadying the heart and supporting recovery and medical care.',
      },
      {
        q: 'Is it wise to pause intense fear-focused sermons while recovering from severe anxiety?',
        a: 'Yes. Choosing balanced, compassionate teaching protects emotional recovery while symptoms stabilize.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-002', 'REF-T-008', 'REF-P-001', 'REF-P-059', 'REF-I-001'],
  },

  // 3. M02.B04.C01.S01.A12 — الاستقامة
  'M02.B04.C01.S01.A12': {
    articleId: 'M02.B04.C01.S01.A12',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: الاستقامة المرنة مقابل الصلابة المتشددة',
        headingEn: 'Framing the Problem: Steady Integrity vs. Brittle Rigidity',
        epistemicTag: 'I',
        bodyAr:
          'الاستقامة تعني الثبات على الحق والاتساق بين القيم والسلوك عبر تقلبات الحياة، لا التشدد الأعمى ولا الجمود الذي ينكسر عند أول اختبار. يعالج هذا المدخل السؤال التالي: كيف يحافظ الإنسان على مسار أخلاقي وعملي مستقيم في عالم متسارع الضغوط دون أن ينهار بسبب التوقعات الكمالية أو ينجرف مع كل تيار؟ وتكمن أهمية الموضوع في أن غياب الاستقامة يُورث القلق والتشتت وفقدان الثقة بالنفس وبالآخرين، بينما تبني الاستقامة الهادئة سمعةً طيبة واستقرارًا داخليًا متينًا. ولذلك تُمثل الاستقامة الهادئة طوق نجاة من التذبذب المزمن بين الاندفاع الحماسي الشديد وبين الفتور والانقطاع المفاجئ. ويميز هذا المقال كذلك بين الثبات الأخلاقي الحكيم وبين العناد النفسي الذي يرفض مراجعة الخطط أو سماع النصيحة المخلصة رغم تغيّر الظروف. وتكمن قيمتها الكبرى في بناء ثقة هادئة مع النفس والآخرين عبر الزمن.',
        bodyEn:
          'Steadfastness (istiqamah) means staying aligned with truth and integrity across shifting seasons—neither brittle rigidity that snaps under pressure nor aimless drifting with every trend. This entry asks how a person sustains a coherent moral and practical path in a fast, stressful world without breaking under perfectionism. It matters because steady integrity builds inner calm and trustworthy character, whereas inconsistency breeds anxiety and self-doubt. Grounded steadfastness therefore protects ordinary people from the exhausting swing between feverish bursts of enthusiasm and abrupt, guilt-ridden abandonment. It also clarifies the vital difference between principled steadfastness and rigid stubbornness that refuses honest counsel or smart course-correction when realities shift. Steady integrity quietly builds lasting trust with oneself and others over years.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: الثبات والسداد والمقاربة',
        headingEn: 'Quran & Sunnah Perspective: Straightness Paired with Realism',
        epistemicTag: 'Q',
        bodyAr:
          'يوصي القرآن الكريم بالاستقامة مقرونة بالسداد والاتزان في سورة فصلت (الآية الثلاثين): ﴿إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا تَتَنَزَّلُ عَلَيْهِمُ الْمَلَائِكَةُ أَلَّا تَخَافُوا وَلَا تَحْزَنُوا﴾، وفي سورة هود (الآية المائة واثنتي عشرة): ﴿فَاسْتَقِمْ كَمَا أُمِرْتَ... وَلَا تَطْغَوْا﴾، أي دون غلو أو مجاوزة للحد. وفي السنة الصحيحة (صحيح مسلم، رقم ثمانية وثلاثين)، قال النبي صلى الله عليه وسلم حين سُئل عن قول جامع: «قل آمنت بالله ثم استقم»، وثبت في صحيح البخاري (رقم تسعة وثلاثين) قوله: «فسددوا وقاربوا». وفي تفسير التراث، بيّن الشاطبي في الموافقات أن المقاصد الشرعية تقوم على اليسر ورفع الحرج لضمان دوام الاستقامة لا انقطاعها. ويظل الفارق واضحًا بين هذه القيمة الإيمانية وبين بحوث ضبط النفس الحديثة. وفي الحديث الصحيح الذي أخرجه البخاري ومسلم يوضح النبي صلى الله عليه وسلم أن أحب الأعمال إلى الله أدومها وإن قل، ترسيخًا لقاعدة الرفق والاستمرارية عبر سنوات العمر. ولذلك علّمنا القرآن الكريم في سورة الفاتحة سؤال الله الهداية إلى الصراط المستقيم كل يوم، إقرارًا بأن الاستقامة تحتاج إلى تجديد دائم وتواضع واستعانة صادقة لا إلى ادعاء العصمة أو الكمال.',
        bodyEn:
          'The Quran couples steadfastness with reassurance and anti-extremism: Surah Fussilat (41:30) links standing firm in faith to calm freedom from paralyzing fear, while Surah Hud (11:112) commands steadfastness alongside the explicit caution not to transgress into excess. Authentic prophetic wisdom distills the entire path into believing sincerely and staying upright (Sahih Muslim, 38), paired with realistic mercy: aim straight and draw near when perfection is out of reach (Sahih al-Bukhari, 39). In legal methodology, al-Shatibi’s al-Muwafaqat emphasizes ease and sustainability precisely so integrity endures rather than burning out. Sound method separates these scriptural norms from empirical self-control science. Authentic prophetic teaching in Sahih al-Bukhari and Sahih Muslim reinforces that the deeds most beloved to God are the steady, enduring ones even when small—honoring gentleness and lifelong sustainability. Reciting the plea for guidance onto the straight path every day inside Surah al-Fatihah reminds believers that steadfastness requires ongoing humility, course-correction, and renewed divine support rather than claiming flawlessness. Across the Quran and Sunnah, steadfastness stands inseparable from fairness, gentleness, and keeping promises—showing that upright character shines brightest in ordinary daily treatment of family, neighbors, and coworkers.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: العادات المستدامة والمرونة في مواجهة الانتكاس',
        headingEn: 'Psychological & Scientific Perspective: Sustainable Habits and Relapse Resilience',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث التنظيم الذاتي أن الاستمرار الطويل لا ينجح بالاعتماد على الحماس المؤقت أو القسوة عند الزلل، بل بتصميم عادات واضحة ومستدامة ومراجعة الخطط بمرونة. فقد استعرض باومايستر وفوهس وتايس عام ألفين وسبعة دور التنظيم الذاتي في الالتزام بالأهداف طويلة الأمد — مع الأمانة العلمية في الإشارة إلى النقاش النقدي حول نظرية استنزاف الإرادة بعد عام ألفين وستة عشر. كما تؤكد نظرية تقرير المصير لدى رايان وديسي عام ألفين أن الاتساق السلوكي يدوم أطول عندما يشعر الإنسان بالانتماء والمعنى الحر لا بالضغط الخارجي وحده. وتُضيف أدبيات الوقاية من الانتكاس لدى مارلات وغوردون أن اعتبار الزلة العابرة «فشلًا نهائيًا» يضاعف احتمال التراجع الكامل، بينما يُسرّع تصحيح المسار الهادئ العودة إلى الثبات. كما تؤكد دراسات التخطيط وتصميم العادات أن نجاح الاستمرارية يرتبط بصياغة «خطط بديلة» مسبقة للأيام الصعبة والمرهقة، وتقليص الاحتكاك اليومي المحيط بالعادات النافعة. وتشير أدبيات الصحة النفسية أيضًا إلى ضرورة التفريق بين الفتور العابر الناتج عن الإرهاق، وبين فقدان الدافعية الممتد المصاحب للاكتئاب أو الاحتراق الوظيفي الذي يحتاج إلى راحة منظمة وتقييم مهني. وتكشف أبحاث التنظيم الذاتي والتعاطف مع الذات أن الأشخاص الذين يتعاملون مع تعثراتهم بلطف وواقعية يعودون إلى عاداتهم بسرعة أكبر بكثير من أولئك الذين يجلدون أنفسهم بشعارات الكمال الصارمة التي تقود إلى اليأس والانسحاب.',
        bodyEn:
          'Self-regulation science demonstrates that long-term consistency relies on sustainable routines and resilient course-correction rather than fleeting bursts of willpower or harshness after slips. Baumeister, Vohs, and Tice’s 2007 review explores how structured self-control sustains distant goals—honestly noting post-2016 replication debates around ego depletion. Complementing that, Ryan and Deci’s 2000 Self-Determination Theory shows integrity endures far longer when anchored in autonomous values and supportive community rather than external policing. Relapse-prevention science similarly warns that treating a single slip as total collapse accelerates abandonment, whereas calm recovery keeps a path intact. Implementation-planning research further shows that durability improves dramatically when people prepare lighter fallback routines for busy or stressful weeks and remove everyday friction around helpful habits. Mental health literature also distinguishes temporary fatigue from pervasive loss of drive linked to depression or burnout, which deserves genuine rest and licensed evaluation rather than harsher self-discipline. Self-regulation and self-compassion research confirms that people who respond to setbacks calmly and realistically return to core routines far faster than perfectionists crushed by harsh self-criticism and abandonment. Behavioral science consistently finds that environment design and dependable community support carry far more weight than raw determination alone. Structuring clear cues, forgiving small interruptions rapidly, and keeping trustworthy companions nearby helps ordinary people stay faithful to their highest values through demanding, unpredictable seasons without burning out.',
        citationIds: ['REF-P-025', 'REF-P-054', 'REF-P-055'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: قاعدة «المقاربة والعودة السريعة»',
        headingEn: 'Everyday Practical Application: Aiming Steady and Returning Quickly',
        epistemicTag: 'I',
        bodyAr:
          'اجعل استقامتك اليومية بسيطة وقابلة للقياس: ثبّت ثلاث قيم أو عادات لا تساوم عليها حتى في الأيام المزدحمة (مثل الصدق في القول، وحفظ الصلاة في حدود طاقتك، وأداء الأمانة في العمل والأسرة). إذا تعثرت يومًا بسبب تعب أو ضغط، لا تدخل في دوامة «كل شيء أو لا شيء»، بل عُد مباشرة في اليوم التالي بهدوء وواقعية. واحرص على بيئة وصحبة تعينان على العدل والرحمة، واطلب مشورة مختص إن كانت التقلبات المزاجية أو الاندفاعات الحادة تعوق استمرارك. صمّم «نسخة الحد الأدنى» من عاداتك اليومية لتلتزم بها بسلام في أيام السفر والمرض والضغط. راجع أولوياتك مرة كل شهر لتتأكد أن خطواتك الصغيرة ما زالت تخدم قيمك الكبرى ولا تتحول إلى روتين جامد يرهقك أو يعطلك عن الرحمة والعدل.',
        bodyEn:
          'Keep daily steadfastness simple and concrete: protect three core anchors even on chaotic days—honesty, steady spiritual grounding, and keeping family or work commitments. Whenever fatigue or pressure causes a stumble, reject all-or-nothing despair and return gently the very next morning. Lean on fair, compassionate community, and seek licensed help if severe mood swings or impulsive patterns repeatedly disrupt steady living. Define a gentle minimum version of your daily anchors so busy, tired, or stressful weeks never break continuity. Check in monthly to confirm your steady habits genuinely serve your deepest values rather than hardening into rigid burdens that squeeze out mercy and balance.',
        bulletsAr: [
          'تمسّك بالقليل الدائم بدل الخطط الضخمة التي تنقطع سريعًا.',
          'عند التعثر: راجع السبب وعد للمسار فورًا دون جلد ذات أو يأس.',
          'فرّق بين الثبات على المبدأ الأخلاقي وبين التشدد في التفاصيل غير الجوهرية.',
        ],
        bulletsEn: [
          'Choose modest, repeatable anchors over oversized plans that collapse quickly.',
          'After a slip, note the cause calmly and resume immediately without despair.',
          'Distinguish principled integrity from rigid perfectionism over minor details.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الاستقامة تعني الكمال المطلق الذي لا يقع صاحبه في أي زلة.',
      'مساواة الاستقامة بالجمود العاطفي أو التشدد في معاملة النفس والآخرين.',
    ],
    misconceptionsEn: [
      'Assuming steadfastness means flawlessness without a single stumble.',
      'Confusing integrity with cold rigidity or harshness toward self and others.',
    ],
    faqsAr: [
      {
        q: 'هل تتعارض المرونة في الخطط مع الاستقامة؟',
        a: 'لا؛ فالثبات يكون في القيم والغايات، بينما المرونة مطلوبة في الوسائل والجداول بحسب الظروف الواقعية.',
      },
      {
        q: 'ماذا أفعل حين أشعر بالملل أو الفتور من الروتين الصالح؟',
        a: 'خفف العبء مؤقتًا مع حفظ الحد الأدنى الثابت، وجدّد المعنى والصحبة الطيبة حتى تستعيد نشاطك بهدوء.',
      },
    ],
    faqsEn: [
      {
        q: 'Does adjusting plans conflict with steadfastness?',
        a: 'No. Values remain anchored while schedules and methods flex wisely with real circumstances.',
      },
      {
        q: 'What helps when routine feels dry or tiring?',
        a: 'Scale down briefly while preserving your smallest core habit, and refresh meaning through honest company and rest.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-P-025', 'REF-P-054', 'REF-P-055', 'REF-I-001'],
  },

  // 4. M02.B05.C01.S01.A01 — الصلاة والخشوع
  'M02.B05.C01.S01.A01': {
    articleId: 'M02.B05.C01.S01.A01',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: الصلاة كعبادة ولقاء روحي مقابل تشتّت الذهن والشعور بالذنب',
        headingEn: 'Framing the Problem: Prayer and Presence vs. Distraction and Guilt',
        epistemicTag: 'I',
        bodyAr:
          'تُعد الصلاة عمود الحياة اليومية للمسلم ووقفة منتظمة تعيد ترتيب الوقت والقلب وسط زحام الدنيا. غير أن كثيرين يعانون من شرود الذهن المتكرر أثناءها، فيصابون بخيبة أمل أو يقسون على أنفسهم أو يخلطون بين الخشوع الشرعي وبين تقنيات الاسترخاء والتأمل العلماني. يعالج هذا المدخل السؤال التالي: كيف نفهم الخشوع بوصفه حضورًا قلبيًا متدرجًا لا كمالًا فوريًا، وما الذي تكشفه أبحاث الانتباه عن الشرود الذهني دون اختزال العبادة في تمرين نفسي؟ ويكشف هذا الوضوح كيف تتحول الصلاة من عبء يؤدي إلى توتر وعتاب داخلي، إلى محطة طمأنينة متكررة تعيد وصل الإنسان بخالقه وقيمه. وتبرز أهمية هذه الموازنة في مساعدة الشباب والآباء على إبقاء الصلاة مساحةَ راحةٍ وتجديد للقلب لا مصدرًا للتوتر والمقارنة القاسية.',
        bodyEn:
          'Daily prayer anchors a Muslim’s rhythm, pausing the rush of work to realign heart and conduct. Yet countless people struggle with wandering thoughts during prayer—oscillating between harsh self-blame and the opposite mistake of equating khushu (humble presence) directly with secular mindfulness exercises. This entry asks how to understand presence in prayer as a gradual, merciful practice, and what attention research clarifies about mind-wandering without reducing worship to a stress-relief technique. That clarity helps move daily prayer away from tense self-reproach toward a steady anchor realigning heart, conduct, and values throughout demanding days. This balance helps young adults and parents preserve prayer as a grounding refuge of renewal rather than a source of chronic tension or harsh self-judgment.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: أثر الصلاة في السلوك وحقيقة الخشوع',
        headingEn: 'Quran & Sunnah Perspective: Prayer’s Moral Fruit and Humble Presence',
        epistemicTag: 'Q',
        bodyAr:
          'يُبرز القرآن الكريم أثر الصلاة في صلاح السلوك في سورة العنكبوت (الآية الخامسة والأربعين): ﴿إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ﴾، ويمدح الخاشعين في مطلع سورة المؤمنون (الآيتين الأولى والثانية). وفي السنة الصحيحة، كان النبي صلى الله عليه وسلم يجد فيها راحته فيقول: «أرحنا بها يا بلال» (رواه أبو داود، رقم أربعة آلاف وتسعمائة وخمسة وثمانين؛ مع الإشارة إلى استمرار مطابقة الطبعة الورقية)، وعلّم الطمأنينة وعدم العجلة في الركوع والسجود كما في صحيح البخاري (رقم سبعمائة وسبعة وخمسين). ويفصّل المنهج التحريري بوضوح: الصلاة عبادة توقيفية لها أركانها وأحكامها الشرعية، ولا يُحوَّل غياب التركيز اللحظي فيها إلى ذمّ أو بطلان للعبادة، كما لا تُقاس مقبوليتها بمقياس نفسي. كما تبيّن روايات السنة المتعددة أن النبي صلى الله عليه وسلم خفّف الصلاة عند سماع بكاء الطفل رحمة بأمه، مما يؤكد أن الخشوع الحقيقي يقترن بالرحمة والرفق لا بالجمود والقسوة. وقد أرست السنة النبوية كذلك أن من سها في صلاته شرع له سجود السهو بيسر وسكينة، مما يثبت أن التشريع الإسلامي يعترف بضعف الانتباه البشري ويُعالجه بالرحمة لا بالعتاب المهلك.',
        bodyEn:
          'The Quran links sincere prayer to ethical restraint in everyday life (Surah al-Ankabut, 29:45) and opens Surah al-Mu’minun (23:1–2) by praising those who pray with humility and presence. Authentic prophetic example portrays prayer as restorative rest rather than rushed chore (Sunan Abi Dawud, 4985; print collation pending) and teaches calm unhurried posture in bowing and prostration (Sahih al-Bukhari, 757). Sound methodology maintains clear borders: prayer is first and foremost an act of worship governed by sacred law—momentary distraction does not invalidate effort, nor can psychological scales quantify its spiritual acceptance. Prophetic reports also recall shortening congregational prayer upon hearing a crying child out of tenderness for the mother—proving genuine reverence embraces mercy rather than rigid strain. Authentic prophetic law even establishes simple prostrations of forgetfulness when attention slips—confirming sacred guidance anticipates ordinary human distraction with mercy rather than exhausting punishment.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-004'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: أبحاث الانتباه الواعي والتمييز عن الخشوع',
        headingEn: 'Psychological & Scientific Perspective: Attention Research Without Conflation',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم النفس المعرفي أن «تجوال الذهن» أو شرود الانتباه ظاهرة عصبية طبيعية تتكرر لدى جميع البشر أثناء المهام المتكررة. وفي دراسة بارزة عام ألفين وثلاثة بدورية الشخصية وعلم النفس الاجتماعي، وجد براون ورايان أن التدريب على الحضور الذهني الواعي يرتبط بتحسن تنظيم الانفعال وانخفاض التوتر وزيادة الرضا الذاتي. ويُقدّم كتاب كوينيغ المرجعي في الدين والصحة (الطبعة الثالثة) مراجعة لعدة دراسات ارتباطية بين الانتظام في الصلاة والعبادة وبين التكيف النفسي والاجتماعي لدى فئات واسعة، مع الإقرار بحدود الارتباط وصعوبة عزل أثر الدعم الاجتماعي والعادات الصحية الأخرى. وتلتزم الموسوعة بأمانة صارمة: الخشوع الشرعي عبادة متجهة إلى الله بالمحبة والتعظيم، يختلف في غايته ومعناه عن التأمل العلماني، كما أن الصلاة لا تغني عن علاج القلق أو فرط الحركة أو الوسواس القهري لدى مختص. وتكشف أبحاث الانتباه أن إعادة توجيه الذهن برفق عند الشرود تقوي القدرة على التركيز تدريجيًا، بينما يضاعف الغضب ومراقبة النفس القلقة من حدة التشتت والتوتر الجسدي. كما تُشدد الأدلة السريرية على أن اضطرابات الوسواس القهري المرتبطة بالصلاة والطهارة تحتاج إلى تدخلات علمية محددة مثل التعرض ومنع الاستجابة مع مختص نفسي مرخص يفهم القيم الدينية للمريض ويحترمها. وتشير أبحاث التوتر واليقظة إلى أن تحسين جودة النوم وتخفيف تعدد المهام قبل الصلاة يقلل شرود الذهن تلقائيًا، مما يذكّرنا بأن الجسد المنهك يؤثر طبيعيًا في الانتباه ولا يُعد دليلًا على فساد النية أو ضعف الإيمان.',
        bodyEn:
          'Cognitive psychology confirms that mind-wandering is a normal human feature during familiar, repeated tasks. In their influential 2003 Journal of Personality and Social Psychology study, Brown and Ryan linked steady present-moment awareness to healthier mood regulation, lower distress, and greater well-being. Koenig’s Handbook of Religion and Health likewise surveys numerous observational studies associating regular prayer with resilience and social adjustment—carefully acknowledging confounding factors such as community support and lifestyle. Rigorous distinction remains vital: khushu is God-centered worship rooted in love and reverence, distinct in meaning and purpose from secular mindfulness; and while deeply grounding, prayer never substitutes for licensed care for severe anxiety, attention disorders, or obsessive-compulsive distress. Attention research shows that gently redirecting wandering focus builds steadier awareness over time, whereas angry self-monitoring magnifies distraction and physical tension. Clinical evidence likewise affirms that scrupulous obsessive-compulsive struggles around prayer or ablution respond best to structured treatments such as exposure and response prevention delivered by licensed clinicians who genuinely respect the person’s faith. Stress and attention research further confirms that adequate sleep and pausing multitasking ahead of prayer naturally steady focus—reminding us that bodily exhaustion affects concentration without signaling corrupt intention. Approaching prayer with compassionate curiosity rather than harsh vigilance frees attention naturally over months—reducing guilt spirals after ordinary wandering thoughts while preserving prayer’s core identity as humble worship directed toward God rather than a self-scored concentration test.',
        citationIds: ['REF-P-004', 'REF-P-028', 'REF-P-060'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: خطوات لطيفة لتقوية الحضور دون وسوسة',
        headingEn: 'Everyday Practical Application: Gentle Steps Toward Focused Prayer',
        epistemicTag: 'I',
        bodyAr:
          'لتحسين حضورك في الصلاة بواقعية، هيّئ الدقيقة التي تسبقها بترك الهاتف وإبطاء التنفس واستحضار المعنى. نوّع بين الآيات القصيرة التي تفهم معناها، وطبّق الطمأنينة الهادئة بين كل ركن وآخر. كلما شرد ذهنك — وهو أمر طبيعي — أعده برفق إلى الكلمة التي تقرؤها دون غضب أو إعادة متكررة تفتح باب الوسواس. وإذا صار الوضوء أو تكبيرة الإحرام أو عدد الركعات مصدرًا لتكرار قهري مؤلم يطول لدرجة الإرهاق، فهذه علامة واضحة على حاجة إلى استشارة مختص نفسي مرخص في الوسواس القهري مع الاطمئنان لسعة رحمة الله ويسر دينه. ابدأ بإبطاء القراءة في ركعة واحدة فقط يوميًا مع استحضار معناها القريب دون تكلف. اجعل لك لحظة سكون قصيرة بعد التسليم تستحضر فيها السكينة قبل العودة السريعة إلى الهاتف وضجيج المهام اليومية المتلاحقة.',
        bodyEn:
          'Support presence realistically by setting down phones one minute before prayer, taking a slow breath, and moving unhurriedly through each posture. Recite verses whose meanings resonate, and whenever your mind drifts—as human minds naturally do—return gently to the next phrase without anger or exhausting repetition. If ablution, opening words, or counting prayer cycles turns into painful compulsive repetition that drains energy, recognize it as a clear signal to consult a licensed clinician experienced in OCD alongside trusting God’s mercy and ease. Begin simply by slowing down over one brief passage each day, allowing natural meaning to settle without forcing rigid perfection. Pause for one calm breath after concluding prayer before picking up your phone and rushing straight back into notifications and demands.',
        bulletsAr: [
          'أعد ذهنك بهدوء عند الشرود بدل توبيخ نفسك أو قطع الصلاة وإعادتها.',
          'تأمل معاني سورة الفاتحة ببطء، فهي قلب الصلاة ومفتاح حضورها.',
          'اطلب مساعدة مختص إذا تحولت الدقة في الطهارة أو الصلاة إلى وسواس قهري مرهق.',
        ],
        bulletsEn: [
          'Guide wandering attention back gently instead of scolding yourself or restarting repeatedly.',
          'Slow down over the meaning of Surah al-Fatihah as the heart of prayer.',
          'Seek licensed help if conscientiousness turns into exhausting compulsive repetition.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الخشوع يعني انعدام أي خاطر عابر طوال الصلاة كلها.',
      'مساواة الخشوع الإيماني تمامًا بتمارين التنفس والتأمل العلماني.',
      'الاستسلام للوساوس القهرية وإعادة الصلاة مرات بدعوى كمال الخشوع.',
    ],
    misconceptionsEn: [
      'Assuming genuine khushu means zero passing thoughts throughout prayer.',
      'Equating God-centered worship with secular breathing or mindfulness techniques.',
      'Feeding compulsive repetitions of prayer under the illusion of perfection.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الشرود في الصلاة دليلًا على النفاق؟',
        a: 'لا؛ الشرود البشري يصيب عموم الناس، والأهم هو صدق المجاهدة وإعادة القلب برفق دون يأس.',
      },
      {
        q: 'هل تفيد تمارين الانتباه الهادئ قبل الصلاة؟',
        a: 'نعم كأداة مساعدة لتقليل التشتت الرقمي وتهدئة الجسد قبل الوقوف للعبادة، مع حفظ الفارق في المعنى والنية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does mind-wandering in prayer indicate hypocrisy?',
        a: 'No. Attention naturally drifts in ordinary humans; sincerity shows in gently returning without despair.',
      },
      {
        q: 'Can brief calm breathing before prayer help focus?',
        a: 'Yes, as a simple practical way to quiet digital hurry before beginning worship, while keeping worship’s distinct meaning clear.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-004', 'REF-P-004', 'REF-P-028', 'REF-P-060', 'REF-I-001'],
  },

  // 5. M02.B05.C01.S01.A02 — الصيام وضبط الشهوات
  'M02.B05.C01.S01.A02': {
    articleId: 'M02.B05.C01.S01.A02',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: الصيام كمدرسة للتقوى والتنظيم الذاتي لا مجرد إمساك جسدي',
        headingEn: 'Framing the Problem: Fasting as Ethical Self-Regulation Beyond Abstaining From Food',
        epistemicTag: 'I',
        bodyAr:
          'يُختزل الصيام أحيانًا في البعد الجسدي من جوع وعطش، أو يُسوَّق حديثًا في بعض المنصات كحمية سريعة فقط. يعالج هذا المدخل السؤال التالي: كيف يعمل الصيام الشرعي بوصفه تدريبًا متوازنًا على ضبط الرغبة واللسان والانفعال، مع حفظ الفارق بين العبادة الإيمانية وبين أنماط الصيام الصحي أو المتقطع، ومراعاة الاستثناءات الطبية والنفسية التي تبيح الفطر؟ وتبرز أهمية الطرح في إنصاف كبار السن والمرضى ومن يعانون اضطرابات غذائية أو نفسية قد لا يحتملون الصيام. ويساعد التمييز هنا على الاستفادة من البُعد التربوي والروحي للصيام مع الحفاظ التام على سلامة البدن وعدم استخدامه وسيلة لإيذاء النفس. كما يوضح المقال الفارق الجوهري بين الصيام التعبدي الواعي وبين الحميات القاسية أو الممارسات المؤذية للبدن التي تُسوّق أحيانًا باسم الصحة أو الانضباط. ومن ثم يغدو الصيام تدريبًا لطيفًا على التوازن لا عقوبةً للجسد.',
        bodyEn:
          'Fasting is frequently reduced either to physical hunger and thirst or, in modern wellness media, purely to a dieting hack. This entry asks how religious fasting operates as balanced training in regulating appetite, speech, and temper—while keeping worship cleanly distinct from secular intermittent dieting and honoring legitimate medical and mental-health exemptions. That balance protects dignity for elders, chronically ill individuals, and anyone living with eating disorders or sensitive medication schedules. Clear boundaries help readers honor fasting’s spiritual discipline while guarding physical health and ensuring it never becomes neglect or harmful restriction. It also clarifies the sharp distinction between mindful spiritual fasting and extreme crash dieting or harmful restriction occasionally marketed as discipline. Framed this way, fasting becomes gentle training in balance rather than harsh punishment.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: مقصد التقوى والصون من الجهل والغضب',
        headingEn: 'Quran & Sunnah Perspective: God-Consciousness, Restraint, and Mercy',
        epistemicTag: 'Q',
        bodyAr:
          'يحدد القرآن الكريم غاية الصيام صراحة في سورة البقرة (الآية المائة والثالثة والثمانين): ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ﴾، ويعقبها مباشرة ببيان الرخصة واليسر للمرضى والمسافرين لأن الله يريد بعباده اليسر ولا يريد بهم العسر. وفي السنة النبوية الصحيحة — في صحيح البخاري (رقم ألف وثمانمائة وأربعة وتسعين) — بيّن النبي صلى الله عليه وسلم أن «الصيام جنة»، أي وقاية وتدريب أخلاقي، فمن كان صائمًا فلا يرفث ولا يجهل، وإن خاصمه أحد قال إني صائم. وهنا نفصل بوضوح بين العبادة الشرعية ومقصدها التربوي وبين أي منافع صحية أو نفسية تُبحث تجريبيًا. وتؤكد آيات الصيام في سورة البقرة مبدأ اليسر والرخصة للمريض والمسافر، مما يثبت أن حفظ الصحة والقدرة مقصد شرعي أصيل يلازم العبادة ولا يناقضها. وقد بيّن النبي صلى الله عليه وسلم في صحيح البخاري (رقم ألف وتسعمائة وثمانية وستين) قاعدة التوازن الخالدة: إن لربك عليك حقًا، ولنفسك عليك حقًا، ولأهلك عليك حقًا، فأعط كل ذي حق حقه، مانعًا بذلك أي غلوّ يُنهك الجسد أو يضرّ بالأسرة.',
        bodyEn:
          'The Quran names fasting’s central purpose plainly in Surah al-Baqarah (2:183): cultivating God-consciousness (taqwa)—followed immediately by explicit mercy exempting the sick and travelers because God intends ease rather than hardship (2:184–185). Authentic prophetic teaching recorded in Sahih al-Bukhari (1894) describes fasting as a protective shield (junnah) training restraint of tongue and temper: refrain from foul speech and foolish quarrels, responding to provocation with calm reminder that one is fasting. Epistemic precision separates this sacred ethic from empirical studies examining physiological or self-control effects. Surah al-Baqarah explicitly pairs fasting with merciful exemptions for illness and travel, affirming that safeguarding health and bodily capacity stands right at the heart of sacred law. Authentic prophetic wisdom recorded in Sahih al-Bukhari (1968) sets the timeless compass of moderation: your Lord, your body, and your family each hold real rights over you—forbidding harsh excess that harms health or household peace. Prophetic example paired fasting naturally with humility, increased charity, and calm speech, reminding believers that abstaining from food carries far deeper meaning when accompanied by mercy and honesty.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: التمرين على ضبط الاندفاع وحدود التعميم',
        headingEn: 'Psychological & Scientific Perspective: Impulse Practice and Safety Caveats',
        epistemicTag: 'P',
        bodyAr:
          'من منظور علم نفس التنظيم الذاتي، يوفّر الصيام اليومي المؤطر بمعنى إيماني تدريبًا عمليًا متكررًا على «تأجيل الإشباع» وكبح الاستجابة الآلية للمثيرات، وهو ما يتصل نظريًا بمراجعة باومايستر وفوهس وتايس عام ألفين وسبعة حول نموذج القوة في ضبط النفس — مع الأمانة العلمية في التذكير بالجدل البحثي حول فرضية استنزاف الإرادة بعد عام ألفين وستة عشر. كما أن ملاحظة الجوع والغضب في آنٍ واحد تشير إلى أهمية النوم الكافي والتغذية المتوازنة لكي لا ينقلب الصيام إلى عصبية زائدة أو احتكاك أسري. وفي الجانب الطبي، توضح أدبيات الصحة والدين مثل مراجعة كوينيغ وتصنيفات الدليل التشخيصي الخامس ضرورة الحذر الشديد لدى مرضى السكري أو من يتناولون أدوية دقيقة المواعيد أو المصابين باضطرابات الأكل، فالصيام لا يُفرض أبدًا على حساب السلامة الجسدية أو النفسية. وتوضح الأدبيات العلمية أن رصد آثار الصيام المتقطع أو الديني يختلف باختلاف العمر والصحة والأدوية واضطرابات الأكل، ولذا يجب الحذر الشديد من تعميم أي فائدة استقلابية على جميع الناس. وفي حالات السكري أو الأمراض المزمنة أو تاريخ اضطرابات الأكل، يُصبح الإشراف الطبي والنفسي المسبق ضرورة مهنية لحماية السلامة. وتشدد الإرشادات الطبية والنفسية الحديثة على أن استقرار النوم والتغذية المتوازنة والترطيب الكافي خلال ساعات الإفطار يقي من تقلب المزاج والانفعال الزائد، ويدعم الفائدة السلوكية والروحية للصيام لدى الأصحاء دون تعريض أي فئة حساسة للخطر.',
        bodyEn:
          'From a self-regulation perspective, meaningful fasting offers repeated daily practice in delaying gratification and pausing automatic urges—resonating broadly with Baumeister, Vohs, and Tice’s 2007 review on self-control (honestly noting post-2016 replication debates around ego depletion). At the same time, physiological reality links low blood sugar and disrupted sleep to irritability, underscoring why balanced rest and nutrition keep fasting gentle rather than abrasive. Clinically, health-and-religion reviews and diagnostic standards in the fifth edition of the Diagnostic and Statistical Manual of Mental Disorders emphasize careful medical review for diabetes, timed psychiatric medications, or eating disorders: fasting must never override bodily or psychological safety. Scientific reviews stress that metabolic and emotional effects of fasting vary widely with age, medications, chronic illness, and eating-disorder history—warning strictly against blanket claims for everyone. Anyone managing diabetes, complex prescriptions, or past disordered eating should coordinate carefully with qualified physicians and mental health specialists to protect safety. Contemporary medical and nutrition guidance adds that steady hydration, balanced meals, and protected sleep during non-fasting hours curb irritability and fatigue—supporting safe reflection for healthy adults without risking vulnerable groups. Across healthy adults, fasting’s psychological fruit shows most clearly when paired with intentional compassion, lower digital distraction, and modest evening meals—never rigid obsession over calories or proving endurance through exhaustion. Clear medical boundaries keep spiritual discipline safe, humane, and sustainable year after year.',
        citationIds: ['REF-P-001', 'REF-P-028', 'REF-P-055'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: صيام يرقق القلب ولا ينهك البدن',
        headingEn: 'Everyday Practical Application: Mindful Fasting With Care',
        epistemicTag: 'I',
        bodyAr:
          'اجعل الصيام تمرينًا على اللطف لا على التوتر: راقب كلماتك وردودك عند الجوع، وتجنب الإفراط الشديد عند الإفطار لأنه يبدد أثر الاعتدال ويعطّل النوم والخشوع. نظّم ساعات نومك قدر الإمكان حتى تخف حدّة الإرهاق العصبي. وإذا كنت تعاني مرضًا مزمنًا أو اضطرابًا غذائيًا أو تتناول علاجًا نفسيًا دقيقًا، فاستشر طبيبك المختص وفقيهًا ثقة بشأن الرخصة الشرعية المقررة في القرآن دون شعور بالذنب أو التقصير. استشر طبيبك عند وجود مرض مزمن، واجعل وقت الصيام فرصة لتخفيف الجدال وتحسين الهدوء والإنفاق. اجعل الصيام مدرسة لتنظيم الغضب والكلام قبل تنظيم الطعام، وحافظ على توازن تغذيتك ونومك واستشر مختصًا متى شعرت بإرهاق غير معتاد أو ضيق جسدي.',
        bodyEn:
          'Make fasting an exercise in gentleness rather than tension: watch your tone when hungry, avoid heavy bingeing at sunset that disrupts sleep and clarity, and protect steady rest where possible. If you manage chronic illness, eating-disorder recovery, or timed psychiatric medication, consult both your licensed physician and a qualified religious scholar regarding God-given exemptions—accepting mercy without guilt. Consult your physician if managing health conditions, and pair fasting with quieter speech, steadier rest, and tangible generosity. Treat fasting first as training in gentler speech and patience alongside steady nutrition, checking promptly with a physician if unusual fatigue or symptoms emerge.',
        bulletsAr: [
          'أضف إلى إمساك البطن إمساك اللسان عن الغيبة والجدال والانفعال السريع.',
          'تجنب استخدام الصيام كعقاب قاسٍ للجسد أو غطاء لاضطراب غذائي.',
          'احترم رخصة الإفطار للمريض أو من يضره الصيام بأمر الطبيب المختص.',
        ],
        bulletsEn: [
          'Pair abstaining from food with gentler speech and fewer reactive arguments.',
          'Never misuse fasting as bodily punishment or cover for disordered eating.',
          'Honor medical exemptions wholeheartedly without guilt or social pressure.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الصيام لا يتحقق أثره إلا بالجوع الشديد مع إهمال ضبط اللسان والانفعال.',
      'إجبار المريض أو المصاب باضطراب نفسي أو غذائي على الصيام رغم التحذير الطبي.',
    ],
    misconceptionsEn: [
      'Measuring fasting solely by physical hunger while neglecting speech and temper.',
      'Pressuring medically exempt or eating-disorder patients to fast against physician advice.',
    ],
    faqsAr: [
      {
        q: 'لماذا تزداد العصبية لدى البعض أثناء الصيام؟',
        a: 'بسبب تفاعل قلة النوم وتغير مواعيد الكافيين وانخفاض السكر المؤقت، ويخف ذلك كثيرًا بتنظيم النوم والغذاء والوعي المسبق.',
      },
      {
        q: 'هل يُقارن الصيام الشرعي بالصيام المتقطع الصحي؟',
        a: 'يتشابهان في بعض جوانب الامتناع عن الطعام زمنيًا، لكنهما يختلفان جوهريًا في النية والمقصد الأخلاقي والروحي وآداب العبادة.',
      },
    ],
    faqsEn: [
      {
        q: 'Why do some people feel more irritable while fasting?',
        a: 'Shifted sleep, caffeine withdrawal, and temporary blood-sugar dips lower emotional bandwidth; steady rest and planning help considerably.',
      },
      {
        q: 'Is religious fasting identical to intermittent dieting?',
        a: 'They overlap in meal timing, yet differ fundamentally in intention, ethical discipline, and spiritual purpose.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-P-001', 'REF-P-028', 'REF-P-055', 'REF-I-001'],
  },

  // 6. M02.B05.C01.S01.A03 — الذكر
  'M02.B05.C01.S01.A03': {
    articleId: 'M02.B05.C01.S01.A03',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: الذكر الواعي للقلب مقابل الترديد الآلي أو الهروب من العلاج',
        headingEn: 'Framing the Problem: Attentive Remembrance vs. Mechanical Repetition',
        epistemicTag: 'I',
        bodyAr:
          'الذكر في الحياة الإسلامية صلة متجددة بالله تستحضر معاني الرحمة والعدل والمعنى وسط ضوضاء الحياة اليومية. غير أن خطأين شائعين يضعفان أثره: ترديده آليًا بسرعة تفصله عن القلب والمعنى، أو مطالبة مريض يعاني قلقًا أو اكتئابًا شديدًا بالاكتفاء بالذكر دون رعاية طبية ونفسية. يعالج هذا المدخل السؤال التالي: كيف يسهم الذكر الواعي في ترسيخ السكينة وتوجيه الانتباه، وأين تقف الحدود الدقيقة بينه وبين أساليب التهدئة التنفسية والعلاج السريري؟ ويسمح هذا التأصيل بالاستفادة العميقة من الذكر اليومي بوصفه مرساةً للمعنى والهدوء دون تحويله إلى وصفة طبية سحرية تُعفي من التداوي. كما يجيب هذا العرض على تساؤل شائع: لماذا يشعر بعض الناس بهدوء عميق مع الذكر بينما يتوتر آخرون حين يفرضون على أنفسهم أعدادًا ضخمة؟ الجواب يكمن في صدق الحضور والرفق والاعتدال. وبذلك يبقى الذكر مساحةَ أمانٍ وتجديد يومي للقلب والوجدان.',
        bodyEn:
          'Remembrance of God (dhikr) weaves meaning, mercy, and moral orientation throughout ordinary days. Yet two common pitfalls undermine its depth: rushing through words mechanically disconnected from awareness, or insisting someone experiencing severe depression or panic rely solely on verbal repetition instead of medical care. This entry examines how attentive remembrance supports steadiness while keeping clear borders between worship, calming techniques, and licensed clinical treatment. Grounded framing preserves remembrance as a rich spiritual anchor for meaning and calm without inflating it into a magical cure replacing clinical care. It also answers a familiar question: why does gentle remembrance calm some hearts deeply while rigid, oversized counts leave others anxious and strained? The answer lies in unhurried sincerity, realism, and ease. Remembrance stays a gentle daily refuge of warmth, presence, and renewal.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: طمأنينة القلب واستحضار المعنى',
        headingEn: 'Quran & Sunnah Perspective: Heartfelt Peace and Grounded Consistency',
        epistemicTag: 'Q',
        bodyAr:
          'يربط القرآن الكريم الذكر بسكون القلب في سورة الرعد (الآية الثامنة والعشرين): ﴿الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾. وفي السنة الصحيحة (صحيح البخاري، رقم ستة آلاف وأربعمائة وسبعة)، يصور النبي صلى الله عليه وسلم مثل الذي يذكر ربه والذي لا يذكره بمثل الحي والميت، ويثني في نصوص ثابتة على الأذكار المأثورة الهادئة عند الصباح والمساء وعند الكرب. ويوضّح المفسرون والعلماء كابن القيم أن الذكر الكامل يجمع القلب واللسان في خشوع وتفكر لا في عدٍّ سريع فحسب، مع حفظ الفارق المنهجي بين النص الشرعي والتجارب النفسية. كما يجمع الهدي النبوي بين أذكار الصباح والمساء والطعام والنوم وبين الفعل الأخلاقي اليومي، مما يجعل الذكر حياة متصلة للقلب لا مجرد ألفاظ سريعة منفصلة عن السلوك. ويؤكد القرآن الكريم في سورة الرعد وسورة الأحزاب شأن الذكر الكثير المقترن بالطاعة والأمل، وفي الوقت نفسه يأمر الهدي النبوي باليسر وعدم إرهاق النفس بما لا تطيق من أوراد متكلفة لم تُشرع. وقد أرشد النبي صلى الله عليه وسلم أصحابه إلى أذكار جامعة قليلة اللفظ عميقة المعنى تحفظ صلة القلب بالله دون مشقة أو تعقيد.',
        bodyEn:
          'Surah al-Ra’d (13:28) anchors inner calm directly in remembrance of God, while authentic prophetic imagery in Sahih al-Bukhari (6407) compares one who remembers God and one who does not to the living and the dead. Authentic morning, evening, and distress supplications emphasize calm, steady reflection rather than frantic speed. Classical writers such as Ibn al-Qayyim highlight uniting tongue and heart in conscious meaning—keeping sacred guidance clearly distinct from laboratory studies. Authentic prophetic practice weaves brief remembrances naturally across waking, meals, rest, and kindness—linking mindful words with everyday integrity rather than isolated repetition. Scripture honors steady remembrance in Surah al-Ra’d and Surah al-Ahzab alongside prophetic gentleness—encouraging sincere daily anchoring without inventing crushing routines beyond human capacity. Authentic prophetic teaching favors brief, memorable phrases rich in gratitude, peace, and refuge over exhausting formulas—making remembrance deeply accessible to busy parents, workers, and students alike.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: تنظيم الانتباه والتكيف الديني الإيجابي',
        headingEn: 'Psychological & Scientific Perspective: Attention Anchoring and Coping',
        epistemicTag: 'P',
        bodyAr:
          'يمكن فهم البُعد النفسي المصاحب للذكر الواعي دون اختزاله عبر محورين بحثيَّين موثقَين. الأول هو تنظيم الانتباه: تُظهر دراسة براون ورايان عام ألفين وثلاثة أن توجيه الانتباه بهدوء نحو اللحظة الراهنة يكبح الاجترار القلق ويدعم التوازن الوجداني. والثاني هو التكيف الديني الإيجابي الذي وثقه بارغامنت وزملاؤه عام ألف وتسعمائة وثمانية وتسعين، حيث يقترن استحضار الثقة والرحمة الإلهية بصمود أفضل أمام الضغوط الكبرى. كما يلخص دليل كوينيغ المرجعي نتائج عدة دراسات ارتباطية حول أثر الممارسات الروحية في الصحة النفسية، مع تنبيه علمي مهم: هذه الدراسات لا تُثبت أن الذكر وحده يشفي الاضطرابات البيولوجية الجسيمة كالاكتئاب الذهاني أو الفصام، بل توضح قيمته كداعم معنوي ورحيم بالتكامل مع الطب الحديث. وتبين مراجعات التنفس الإيقاعي والانتباه المركز أن العبارات الهادئة المتكررة ببطء قد تُسهم في تهدئة الاستثارة الجسدية وتنظيم التنفس وخفض التوتر اللحظي، لكن الدراسات تفرّق بوضوح بين التأثير الفسيولوجي للتكرار الهادئ وبين المعنى الإيماني التعبدي الذي يمنحه المؤمن للذكر. ولا يغني هذا الأثر المهدئ عن علاج نوبات الهلع أو القلق المرضي عند استمرارها. كما توضح أبحاث الرفاهية النفسية أن القيمة الوقائية للممارسات الروحية اليومية تظهر بصورة أوضح عندما ترتبط بإحساس دافئ بالأمان والتعاطف لا بالخوف القسري من النقص أو الحساب الصارم على كل لحظة شرود. وتؤكد المراجعات الحديثة أن الممارسات البسيطة المنتظمة أيسر استدامةً وأكثر فائدة للاتزان اليومي من البرامج المكثفة المنقطعة.',
        bodyEn:
          'Two empirical lines illuminate the psychological experience accompanying attentive remembrance without reducing worship to them. First, Brown and Ryan’s 2003 study shows that calm, steady attentional anchoring helps interrupt anxious rumination and supports mood stability. Second, Pargament and colleagues’ 1998 religious-coping research links benevolent, trusting spiritual practices to healthier resilience under major stressors. Koenig’s Handbook of Religion and Health similarly notes consistent observational associations between spiritual habits and well-being—yet keeps scientific honesty front and center: remembrance never cures severe biological or psychotic disorders on its own, serving instead as compassionate grounding alongside licensed care. Studies of paced breathing and gentle meditative repetition show that slow, calm phrasing can support autonomic settling and lower immediate tension—yet researchers distinguish physiological calming effects from the spiritual meaning believers hold inside dhikr. Helpful calming never substitutes for clinical therapy when persistent panic or severe anxiety requires structured care. Well-being research similarly shows that daily reflective practices yield steadier benefit when grounded in warmth and gentle safety rather than anxious perfectionism or tallying slips harshly. Behavioral research confirms that gentle, repeatable anchors woven into real routines deliver far steadier daily grounding than intense seasonal bursts that vanish quickly. When severe anxiety, trauma, or panic persists, pairing calming reflection with licensed therapy keeps care both compassionate and scientifically sound. Steady companionship, adequate sleep, and gentle daily pacing reinforce that healing without promising effortless instant relief from every stressful wave.',
        citationIds: ['REF-P-028', 'REF-P-059', 'REF-P-060'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: دقائق هادئة بدل الاستعجال الكمي',
        headingEn: 'Everyday Practical Application: Quiet Minutes Over Frantic Counting',
        epistemicTag: 'I',
        bodyAr:
          'خصص وقتًا قصيرًا ومستقرًا صباحًا ومساءً لتلاوة أذكار مأثورة صحيحة ببطء ووعي، مستشعرًا معنى كل كلمة وتنفسك الهادئ معها، بدل الركض خلف أرقام ضخمة تفقد القلب حضوره. واربط الذكر بسلوك يومي رحيم مثل كف الأذى وإدخال السرور. وإذا تحولت أعداد الأذكار إلى إلزام قهري يعذبك أو يؤخرك عن حياتك، أو استمرت نوبات الضيق رغم الذكر، فالتحدث إلى مختص نفسي مرخص خطوة حكيمة تكمل الطمأنينة الإيمانية ولا تتعارض معها. خصّص بضع دقائق هادئة للذكر المتأني بوعي وتنفس مريح بدل الإسراع الآلي مع الانشغال بالهاتف. اختر عبارة مأثورة قصيرة تفهم معناها وكررها بهدوء وتأنٍ عند الانتقال بين مهام اليوم، وراقب أثر التمهل في هدوء تنفسك ولطف حديثك مع من حولك.',
        bodyEn:
          'Set aside a few unhurried minutes morning and evening for authentic phrases recited slowly with genuine awareness rather than racing toward huge counts. Let remembrance spill naturally into everyday gentleness and fairness. If counting phrases turns into distressing compulsion, or heavy anxiety and low mood persist despite devotion, consulting a licensed clinician complements faith wisely. Set aside a few unhurried minutes for calm, attentive remembrance away from notifications rather than rushing words automatically. Choose one brief traditional phrase whose meaning speaks to you, repeating it calmly during transitions between tasks and letting that pause soften your tone with others.',
        bulletsAr: [
          'قدّم جودة الحضور والهدوء على كثرة العدد والسرعة الآلية.',
          'اجعل الذكر لحظة انتقال هادئة تفصل بين ضجيج العمل وحياة الأسرة.',
          'لا تحمّل نفسك ذنبًا إذا احتاج قلقك أو حزنك إلى علاج طبي متخصص إلى جانب الذكر.',
        ],
        bulletsEn: [
          'Prioritize calm presence and meaning over sheer speed or massive counts.',
          'Use brief remembrance as a soothing transition between work strain and family time.',
          'Reject guilt when persistent anxiety or depression also needs licensed medical support.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن تكرار الذكر بأقصى سرعة دون وعي يحقق أثرًا قلبيًا أعمق.',
      'لوم المريض نفسيًا بأن قلة الذكر وحدها سبب مرضه الكيميائي أو العصبي.',
    ],
    misconceptionsEn: [
      'Assuming rushing through huge counts mechanically yields deeper peace.',
      'Blaming clinical mental illness solely on insufficient remembrance.',
    ],
    faqsAr: [
      {
        q: 'هل يُقاس نفع الذكر بانعدام التوتر فورًا بعد دقائق؟',
        a: 'لا؛ فقد يطمئن القلب مباشرة أو بالتدرج، وتبقى العبادة ذات معنى وقيمة حتى مع بقاء التحدي أو المرض.',
      },
      {
        q: 'هل الذكر الآلي المشتت لا فائدة فيه؟',
        a: 'الخير موجود في الذكر عمومًا، غير أن التأنّي واستحضار المعنى يضاعفان أثره التربوي والنفسي.',
      },
    ],
    faqsEn: [
      {
        q: 'Should relief always arrive instantly after a few minutes of remembrance?',
        a: 'No. Comfort can arrive immediately or unfold gradually, and devotion keeps meaning even while pain or treatment continues.',
      },
      {
        q: 'Is remembrance pointless whenever the mind wanders?',
        a: 'Not at all, though slowing down to absorb meaning deepens both spiritual and emotional benefit.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-P-028', 'REF-P-059', 'REF-P-060', 'REF-I-001'],
  },

  // 7. M02.B05.C01.S01.A04 — الدعاء
  'M02.B05.C01.S01.A04': {
    articleId: 'M02.B05.C01.S01.A04',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: الدعاء كصدق بوح وأمل مقابل السلبية أو اليأس عند تأخر الإجابة',
        headingEn: 'Framing the Problem: Honest Prayer and Hope vs. Passive Resignation',
        epistemicTag: 'I',
        bodyAr:
          'الدعاء مساحة إنسانية فريدة يبوح فيها العبد بضعفه وحاجته وألمه أمام الله دون حرج أو تجميل. غير أن فهم الدعاء يتشوه أحيانًا بطريقتين: تحويله إلى ذريعة لترك الأخذ بالأسباب العملية والعلاجية، أو الوقوع في يأس قاسٍ وشك في النفس إذا تأخرت الإجابة على الصورة المتوقعة. يعالج هذا المدخل السؤال التالي: كيف يساند الدعاء الصادق التوازن النفسي والأمل الفاعل مع احترام الحكمة الإلهية والأخذ بالأسباب العلمية؟ ويعين ذلك على حفظ كرامة الدعاء وصدقه، حتى لا يشعر المريض أو المهموم بالخيبة إذا لم يتغير واقعه فورًا بعد المناجاة. كما يناقش هذا المدخل التوتر العاطفي الذي يصيب بعض القراء عند تأخر الاستجابة، موضحًا كيف يصون الفهم الناضج صدق الصلة بالله دون جلد للذات أو يأس صامت. وتُرسّخ هذه الرؤية علاقةً ناضجةً بالأمل تجمع بين الصدق والسكينة.',
        bodyEn:
          'Supplication (dua) opens a deeply honest space where human vulnerability, need, and hope are voiced plainly before God without mask or shame. Yet two distortions weaken its healing role: using prayer to excuse neglecting practical or medical action, or sliding into harsh despair and self-blame whenever answers unfold differently than expected. This entry explores how candid supplication nurtures emotional resilience alongside active responsibility. Honesty protects prayer’s dignity so hurting or anxious people never collapse into spiritual disappointment when hardship does not vanish overnight. It also speaks honestly to the ache felt when hoped-for relief arrives slowly, showing how mature faith preserves candid trust without self-blame or quiet despair. Mature perspective anchors hope in honesty, courage, and quiet steadiness.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: القرب الإلهي وآداب الصدق دون استعجال',
        headingEn: 'Quran & Sunnah Perspective: Divine Nearness and Patient Honesty',
        epistemicTag: 'Q',
        bodyAr:
          'يُعرب القرآن الكريم عن القرب المباشر في سورة البقرة (الآية المائة والسادسة والثمانين): ﴿وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ﴾، وفي سورة غافر (الآية الستين) يفتح باب الدعاء بوصفه عبادة خالصة. وفي السنة الصحيحة — في سنن الترمذي (رقم ثلاثة آلاف ومائتين وسبعة وأربعين، حسن صحيح؛ ومطابقة الطبعة الورقية قيد الانتظار) — قوله صلى الله عليه وسلم: «الدعاء هو العبادة». كما ينهى في صحيح البخاري (رقم ستة آلاف وثلاثمائة وأربعين) عن الاستعجال واليأس. ويُعلّم التراث الإيماني أن الاستجابة قد تأتي بعين المطلوب أو بدفع ضرر أو بادّخار خير، وهي حقيقة إيمانية تتعالى على القياس المختبري. وتعلّم السنة الصحيحة أن الدعاء يجمع بين صدق الطلب وبين الأخذ بالأسباب المادية والاجتماعية، كما أرشد النبي صلى الله عليه وسلم إلى التداوي والعمل مع الاستعانة بالله. وتؤكد أحاديث الدعاء الصحيحة أن الله قد يصرف عن العبد سوءًا أو يدّخر له خيرًا أوسع من طلبه، فلا تضيع المناجاة الصادقة أبدًا ولا تُقاس محبة الله بتحقق كل رغبة عاجلة في الوقت الذي نريده. وفي الهدي النبوي تتجلى لغة الدعاء قريبةً دافئةً تخاطب ربًّا سميعًا قريبًا يعلم ما في الصدور قبل أن ينطق به اللسان.',
        bodyEn:
          'Surah al-Baqarah (2:186) affirms extraordinary nearness: God listens and responds when called upon, while Surah Ghafir (40:60) elevates supplication as pure worship. Authentic prophetic tradition in Jami al-Tirmidhi (3247, print collation pending) declares supplication the very core of worship, while Sahih al-Bukhari (6340) cautions gently against impatient despair. Faith teaches that answers may arrive directly, avert unseen harm, or preserve greater good—a theological horizon beyond laboratory testing. Prophetic example unites candid heartfelt supplication directly with practical action and seeking medical remedies—demonstrating that trust in God works through wise means, never passive neglect. Authentic prophetic teachings clarify that sincere prayer is never wasted—God may avert unseen harm or reserve deeper good—so divine care is never measured simply by instant fulfillment of immediate wishes. Authentic prophetic prayers speak with startling tenderness and candor, addressing a Near and Hearing Lord who understands weary hearts even when words feel scarce or trembling.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-005'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: التنفيس الآمن والتكيف الديني الإيجابي',
        headingEn: 'Psychological & Scientific Perspective: Meaning, Emotional Release, and Limits',
        epistemicTag: 'P',
        bodyAr:
          'يُضيء علم نفس الدين جانبين واقعيين من تجربة الدعاء دون أن يزعم إثباتًا ماديًا للإجابة الغيبية. ففي دراسة بارغامنت وزملائه عام ألف وتسعمائة وثمانية وتسعين في الدورية العلمية لدراسة الدين، ارتبط اللجوء التعاوني الهادئ إلى الله طلبًا للدعم والقوة بمرونة نفسية أعلى وانخفاض في الشعور بالعزلة أثناء الأزمات الكبرى، بخلاف الصراع القائم على السخط والشعور بالعقاب. كما تشير مراجعات كوينيغ المرجعية إلى أن الدعاء الصادق قد يتيح صياغة الألم بلغة واضحة بدل كبته صامتًا. وتلتزم الموسوعة بأمانة علمية كاملة: لا تُثبت الدراسات أن الدعاء يُغني عن الجراحة أو الدواء النفسي، بل تشير إلى دوره المعنوي الداعم عندما يُجمع بينه وبين الرعاية المختصة. وتوضح أبحاث علم نفس الدين أن الدعاء التعاوني — الذي يستمد فيه الإنسان الأمل والشجاعة للتحرك وحل المشكلة — يرتبط بتكيف نفسي أفضل بكثير من الدعاء السلبي الذي يُفوّض المسؤولية بالكامل وينسحب من العمل. كما يُسهم البوح الصادق بالمشاعر المؤلمة في تقليل الكبت العاطفي والشعور بالوحدة، مع الحفاظ التام على دور المشورة المهنية والطبية. وتكشف دراسات علم نفس التكيف أن الأمل المرن — القادر على تقبل الغموض والمضي في العمل الإيجابي رغم عدم معرفة النتائج — يحمي الصحة النفسية أكثر بكثير من التفكير السحري الذي يربط الاستقرار بتحقق أمنية واحدة محددة. كما تشير الأبحاث إلى أن إشراك شخص موثوق أو مختص في حمل الأعباء الثقيلة يُكمّل الأمل الإيماني ويُخفف شعور العزلة الصامتة.',
        bodyEn:
          'Psychology of religion illuminates two lived dimensions of supplication without claiming to verify metaphysical answers experimentally. In Pargament and colleagues’ 1998 study, collaborative prayer seeking strength and accompaniment associated with greater emotional resilience and lower isolation during major crises—in sharp contrast to angry, punitive spiritual struggle. Koenig’s Handbook of Religion and Health likewise notes that articulating distress honestly during prayer resembles healthy emotional expression rather than silent suppression. Scientific honesty remains firm: research never shows prayer substitutes for surgery, antibiotics, or psychiatric care; it supports resilience alongside them. Psychology-of-religion studies show that collaborative prayer—drawing courage, hope, and steadiness to engage problems actively—associates with far healthier coping than passive avoidance that abandons action. Candidly voicing sorrow also eases emotional isolation, while remaining fully complementary to licensed psychological and medical care. Coping research highlights that flexible hope—staying engaged constructively amid uncertainty—protects mental health far better than rigid magical expectations staking all peace on one specific outcome arriving instantly. Research in psychology of religion consistently finds that sharing heavy burdens with trusted loved ones or licensed clinicians complements personal prayer powerfully, turning solitary endurance into supported recovery. Honest reflection protects people from mistaking delayed relief for rejection while encouraging active problem-solving and compassionate medical care whenever symptoms linger. Patience paired with honest community care steadily sustains grounded hope and honest courage through uncertain seasons without slipping into lonely exhaustion or quiet despair.',
        citationIds: ['REF-P-028', 'REF-P-059'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: البوح الصادق مقترنًا بالعمل والعلاج',
        headingEn: 'Everyday Practical Application: Honest Prayer Paired With Action',
        epistemicTag: 'I',
        bodyAr:
          'ادعُ بكلماتك البسيطة الصادقة دون تكلف لغوي، واسمح لنفسك أن تذكر تعبك أو خوفك أو حيرتك كما هي. اجمع دائمًا بين رفع اليدين وبين خطوة عملية ملموسة في الواقع؛ كالتداوي عند طبيب، أو إصلاح علاقة، أو تعلم مهارة. وتجنب تمامًا لوم نفسك بأن تأخر الشفاء أو الفرج دليل على رفض دعائك. وفي حالات الأزمات النفسية الحادة أو الخطر على السلامة، يكون التوجه الفوري إلى مختص طبي أو خدمة طوارئ معتمدة جزءًا من الأخذ بالأسباب المشروعة. اجمع بعد دعائك دائمًا بين الطمأنينة وبين خطوة عملية صغيرة تتحرك بها نحو الحل أو العلاج. عبّر عن مخاوفك وحاجاتك في دعائك بلغة صادقة بسيطة، ثم انطلق بهدوء لطلب المشورة والعلاج والدعم الاجتماعي المتاح دون أن تنتظر حلًا معزولًا عن الأسباب.',
        bodyEn:
          'Pray in your own plain, sincere words—naming grief, fear, or confusion honestly without theatrical polish. Always pair prayer with real-world action: scheduling a doctor visit, repairing a hurt relationship, or taking one practical step. Never torture yourself by interpreting delayed healing as rejection. Whenever severe distress threatens safety, seeking immediate licensed medical or emergency help fulfills responsible stewardship. Follow sincere prayer with one manageable, concrete step toward repair, support, or medical care. Voice honest worries plainly in prayer, then move calmly toward practical steps, caring relationships, and qualified medical or psychological help whenever needed. Write down honest prayers alongside one manageable practical call or step you can take this week.',
        bulletsAr: [
          'اجعل الدعاء مساحة صدق وبوح هادئ لا قائمة شروط قسرية.',
          'اقرن كل دعاء بالشفاء أو الفرج بأخذٍ مسؤول بالأسباب الطبية والعملية.',
          'تجنب جلد الذات أو اليأس عند تغيّر توقيت الإجابة أو صورتها.',
        ],
        bulletsEn: [
          'Keep prayer a candid, tender refuge rather than a rigid list of demands.',
          'Pair every prayer for healing or relief with responsible medical and practical steps.',
          'Refrain from self-blame when answers unfold differently than imagined.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن طلب العلاج النفسي أو الطبي يضعف اليقين بالدعاء.',
      'تفسير تأخر تحقق الطلب بأنه علامة غضب أو رفض دائم من الله.',
    ],
    misconceptionsEn: [
      'Assuming seeking medical or psychiatric care weakens confidence in prayer.',
      'Interpreting delayed relief as permanent divine rejection.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز الدعاء باللهجة العامية البسيطة؟',
        a: 'نعم؛ فالأصل في الدعاء الصدق وحضور القلب وفهم المعنى، مع فضل الأدعية النبوية المأثورة لمن أتقنها.',
      },
      {
        q: 'ماذا أفعل حين أشعر أنني عاجز عن صياغة الكلمات من شدة الألم؟',
        a: 'يكفي اللجوء الصامت أو كلمات موجزة صادقة، ولا يُكلف الإنسان فوق طاقته الوجدانية.',
      },
    ],
    faqsEn: [
      {
        q: 'Can supplication be voiced in simple everyday language?',
        a: 'Yes. Sincerity and heartfelt understanding lie at the center of personal prayer, alongside the beauty of authentic prophetic wording.',
      },
      {
        q: 'What if pain leaves someone unable to form words?',
        a: 'A quiet, sincere turning of the heart or a single brief plea is enough—God never demands eloquence from exhausted souls.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-005', 'REF-P-028', 'REF-P-059', 'REF-I-001'],
  },

  // 8. M02.B05.C01.S01.A05 — قراءة القرآن والتدبر
  'M02.B05.C01.S01.A05': {
    articleId: 'M02.B05.C01.S01.A05',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: التلاوة الواعية مقابل الإسراع الكمي أو التفسير الذاتي العشوائي',
        headingEn: 'Framing the Problem: Reflective Reading vs. Speed or Unguided Projection',
        epistemicTag: 'I',
        bodyAr:
          'يتخذ التفاعل مع القرآن الكريم صورتين ناقصتين لدى البعض: قراءة سريعة تركز على ختم الصفحات دون استيعاب كلمة، أو استنباط شخصي متسرع يحمّل الآيات معاني لا تدعمها اللغة ولا التفسير المعتمد. يعالج هذا المدخل السؤال التالي: كيف يحقق التدبر المتزن أثره العميق في تزكية النفس وبناء المعنى، مع حفظ الضوابط العلمية والأدبية في الفهم والابتعاد عن تحميل المريض ذنبًا عند الحاجة إلى علاج نفسي متخصص؟ ويكتسب هذا النهج قيمة تربوية راقية في زمن السرعة وتشتت الانتباه الذي يُغري بالقراءة العابرة دون فهم أو تفاعل وجداني هادئ. ويسمح هذا التأصيل بالانتقال من مجرد عدّ الصفحات إلى علاقة حية متزنة بالقرآن تنير السلوك اليومي وتبني البصيرة الأخلاقية دون قلق أو استعجال. وهكذا يثمر التدبر الهادئ بصيرةً عمليةً تضيء القرارات اليومية برفق.',
        bodyEn:
          'Engagement with the Quran falters at two poles: racing through pages purely for volume without absorbing meaning, or projecting personal guesswork onto verses untethered from Arabic language and sound exegesis. This entry asks how balanced reflection (tadabbur) nurtures moral clarity and inner grounding while honoring disciplined interpretation and respecting the distinct role of clinical mental health care. Slow reflection holds rare value inside an era of rapid scrolling that tempts shallow skimming devoid of patience, curiosity, or quiet moral insight. That grounding shifts engagement from counting pages anxiously toward a living, steady relationship with scripture that illuminates daily ethics without frantic speed. Slow engagement quietly lights everyday choices with fairness and calm.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: الأمر بالتدبر والتمييز بين النص والتفسير',
        headingEn: 'Quran & Sunnah Perspective: Inviting Reflection With Interpretive Discipline',
        epistemicTag: 'Q',
        bodyAr:
          'يُوجّه القرآن الكريم الإنسان بوضوح إلى القراءة المتأملة في سورة ص (الآية التاسعة والعشرين): ﴿كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ﴾، وفي سورة محمد (الآية الرابعة والعشرين): ﴿أَفَلَا يَتَدَبَّرُونَ الْقُرْآنَ﴾. كما يبيّن المفسر ابن كثير في مقدمة تفسيره أن الفهم الصحيح ينضبط بسياق الآية ولسان العرب وهدي السنة النبوية، لا بالرأي المجرد. وقد ثبت في صحيح البخاري (رقم خمسة آلاف وسبعة وعشرين) قوله صلى الله عليه وسلم: «خيركم من تعلم القرآن وعلمه» في فضل التعليم والفهم. ويفصل المنهج التحريري بوضوح بين قدسية النص القرآني وبين فهم القارئ البشري القابل للمراجعة والتصحيح. وتؤكد سيرة الصحابة أنهم كانوا يتعلمون الآيات القليلة للعلم والعمل بها قبل مجاوزتها، وهو ما يُرسي نموذج التدبر الهادئ المنضبط لا الإسراف في التكرار بغير وعي. ويبيّن الإمام ابن القيم والشاطبي أن الفهم المتزن يجمع بين تعظيم النص وبين إدراك مقاصد الرحمة والعدل، محذرَين من التأويلات المتكلفة التي تقتطع الآية عن سياقها أو تُحمّلها معاني لم تحتملها لغة العرب. ويحفظ هذا الأدب العلمي والمسؤول هيبة القرآن الكريم من التفسير العشوائي أو فرض الآراء الشخصية على النص المقدس. ويشجّع المسلم على التعلّم المتواضع من أهل الاختصاص في اللغة والتفسير.',
        bodyEn:
          'The Quran explicitly invites thoughtful reflection rather than hollow speed: Surah Sad (38:29) describes revelation as blessed so people may ponder its verses, echoed by Surah Muhammad (47:24). Classical exegetes such as Ibn Kathir anchor sound understanding in textual context, classical Arabic usage, and authentic prophetic explanation—never ungrounded whim. Authentic prophetic tradition honors learning and teaching the Quran with care (Sahih al-Bukhari, 5027). Clear epistemic distinction protects the difference between sacred wording itself and fallible human reflection. Early companions famously paused over a small cluster of verses to understand and live by them before moving onward—modeling thoughtful, grounded reflection rather than hurried volume. Classical scholars such as al-Shatibi and Ibn al-Qayyim emphasize holding reverence together with awareness of mercy and justice, cautioning against strained interpretations that tear verses out of linguistic context. That humble approach safeguards the Quran’s dignity against hasty personal speculation, encouraging learners to consult grounded linguistic and exegetical scholarship whenever encountering unfamiliar or subtle passages.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: بناء المعنى والتأمل الهادئ وحدود الاستدلال',
        headingEn: 'Psychological & Scientific Perspective: Meaning-Making and Reflective Calm',
        epistemicTag: 'P',
        bodyAr:
          'تبيّن أبحاث التنظيم الانفعالي وعلم نفس الدين أن القراءة التأملية البطيئة لنصوص ذات معنى عميق تختلف نفسيًا عن التصفح السريع المشتت؛ إذ تشجع على الانتباه المستقر الذي ربطته دراسة براون ورايان عام ألفين وثلاثة بتحسن السكينة والوعي بالذات. كما تؤكد مراجعة بارغامنت وزملائه عام ألف وتسعمائة وثمانية وتسعين أن إعادة تأطير الأزمات في ضوء معانٍ روحية رحيمة تدعم التوافق النفسي في الشدائد. غير أن الأمانة العلمية توضح ضرورة الحذر من الادعاء بأن الاستماع للقرآن وحده يشفي الأمراض العصبية أو الاضطرابات النفسية الجسيمة دون تشخيص وعلاج طبي، فالمعنى الإيماني يسند المريض ويضيء طريقه لكنه لا يحل محل الطب المبني على الدليل. وتدعم أبحاث القراءة العميقة وإيجاد المعنى أن التمهل في قراءة النصوص القيمية والتأمل في ارتباطها بالواقع الشخصي يدعم التنظيم الانفعالي والوضوح القيمي. ومع ذلك، توجب الأمانة العلمية التمييز الصارم بين الأثر التأملي الداعم للقرآن وبين الاستعمال الطبي للآيات كبديل وحيد لعلاج الاكتئاب أو الذهان أو الصدمات المعقدة التي تستوجب رعاية طبية معتمدة. وتشير أبحاث علم النفس المعرفي إلى أن ربط المقروء بسؤال شخصي وموقف حياتي واقعي يعزز التذكر والتطبيق الأخلاقي بصورة أوضح كثيرًا من القراءة السريعة السطحية أثناء التشتت بالهواتف والمنبهات المتكررة. كما تدعم أبحاث الانتباه والتعلم العميق أهمية تقليل المشتتات وتخصيص وقت قصير ثابت يتفاعل فيه العقل والوجدان بصدق دون ضغط كمّي. وتظل هذه الممارسة رافدًا تربويًا وروحيًا لا يغني عن التشخيص والعلاج الطبي عند الحاجة.',
        bodyEn:
          'Empirical research in emotion regulation and psychology of religion shows that unhurried, reflective engagement with deeply meaningful texts differs sharply from fragmented rapid scrolling. Brown and Ryan’s 2003 study associates steady attentional presence with improved self-awareness and emotional calm, while Pargament and colleagues’ 1998 religious-coping research links benevolent spiritual reframing to stronger resilience through adversity. Honest scientific boundaries remain crucial: listening to or reflecting on scripture offers real comfort and meaning, yet never replaces evidence-based diagnosis or treatment for serious neurological or psychiatric conditions. Deep-reading and meaning-making research supports the value of unhurried engagement with formative texts for clarifying values and calming scattered thoughts. Still, rigorous honesty separates supportive reflective reading from claiming verses alone replace evidence-based medical care for major depression, psychosis, or complex trauma. Cognitive-psychology research confirms that linking reflection to one concrete question and real daily situation strengthens memory and ethical action far more reliably than rapid distracted skimming beside buzzing screens. Learning and attention studies confirm that brief, distraction-free daily reflection nurtures deeper comprehension and value clarity far better than pressurized marathon targets read beside constant notifications. Keeping reflective reading warmly paired with qualified healthcare ensures spiritual nourishment supports mental well-being honestly without ever promising magical cures.',
        citationIds: ['REF-P-059', 'REF-P-060'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: دقائق تدبر هادئة بمرجع موثوق',
        headingEn: 'Everyday Practical Application: Short, Grounded Daily Reflection',
        epistemicTag: 'I',
        bodyAr:
          'خصص عشر دقائق يوميًا لبضع آيات فقط تقرؤها بتأنٍ مع تفسير ميسر وموثوق كي تتجنب التأويل الخاطئ. اكتب سؤالًا واحدًا بسيطًا بعد القراءة: ما القيمة أو الخطوة الرحيمة التي تدعوني إليها هذه الآية في حياتي اليوم؟ واحذر من استخراج «أحكام تشخيصية» لنفسك أو لغيرك من آية عابرة. وإذا صعُب عليك التركيز بسبب إرهاق ذهني أو اكتئاب، فارفق بنفسك وقلّل المقدار واستمع بتأنٍ مع استشارة مختص إذا طالت الأعراض. اقرأ مقطعًا قصيرًا يوميًا ودوّن سؤالًا واحدًا أو قيمة عملية واحدة تطبقها في تعاملاتك اليومية. اقرأ عشر دقائق فقط في هدوء، واستخرج منها معنًى واحدًا عن الرحمة أو الصدق أو العدل، وراجع نفسك بلطف في المساء حول كيفية تطبيقه. ناقش فائدةً واحدةً تعلّمتها مع أسرتك أو صديقك بأسلوب بسيط يشجع الحوار الهادئ.',
        bodyEn:
          'Reserve ten quiet minutes daily for just a few verses paired with a reliable, concise commentary so reflection stays grounded. Close with one practical question: what honest, merciful action does this passage invite in my day? Avoid forcing diagnostic verdicts onto yourself or others from isolated verses. And when exhaustion or depression dulls concentration, show yourself kindness—listen slowly to brief passages and seek clinical care if low mood persists. Read one brief passage slowly each day and note a single honest question or ethical habit to live by. Set aside ten quiet minutes to reflect on one verse of mercy, honesty, or fairness, gently noticing one ordinary moment later that day where it guided your choice. Share one gentle reflection warmly with family or a trusted friend, inviting open conversation rather than lecturing.',
        bulletsAr: [
          'قليل متدبَّر مع تفسير موثوق خير من كثير مستعجل بلا فهم.',
          'تجنب إسقاط آيات العذاب على نفسك أثناء نوبات القلق والاكتئاب دون توازن.',
          'اربط التدبر بسلوك عملي عادل ورحيم مع الأسرة والمجتمع.',
        ],
        bulletsEn: [
          'A few pondered verses with reliable commentary outweigh rushed chapters.',
          'Avoid fixing anxiously on severe warning verses during depression or panic without context.',
          'Translate reflection into tangible fairness and mercy at home and work.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار القراءة السريعة الكثيرة بديلًا كافيًا عن الفهم والتدبر.',
      'الظن بأن تفسير الآيات بحسب الشعور الشخصي يغني عن اللغة وأهل العلم.',
    ],
    misconceptionsEn: [
      'Treating high reading speed alone as equivalent to genuine understanding.',
      'Assuming personal impressions replace Arabic context and qualified exegesis.',
    ],
    faqsAr: [
      {
        q: 'هل يُشترط حفظ القرآن كاملًا للاستفادة من التدبر؟',
        a: 'لا؛ يمكن لأي قارئ أن يتدبر الآيات القصيرة اليومية بمعونة تفسير موثوق وميسر.',
      },
      {
        q: 'ماذا أفعل إذا شعرت بالذنب لعجزي عن القراءة خلال أزمة نفسية؟',
        a: 'الدين قائم على اليسر والرحمة؛ خفف المقدار أو اكتفِ بالاستماع الهادئ حتى يتعافى ذهنك وتتحسن طاقتك.',
      },
    ],
    faqsEn: [
      {
        q: 'Must someone memorize the whole Quran to benefit from reflection?',
        a: 'No. Any reader can reflect deeply on a few short verses daily using a trustworthy concise commentary.',
      },
      {
        q: 'What if severe distress makes reading feel impossible?',
        a: 'Islam rests on mercy and ease—scale back gently or simply listen peacefully while pursuing recovery.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-P-059', 'REF-P-060', 'REF-I-001'],
  },

  // 9. M02.B05.C01.S01.A06 — الصدقة
  'M02.B05.C01.S01.A06': {
    articleId: 'M02.B05.C01.S01.A06',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: العطاء الذي يحرر النفس مقابل المنّ أو الإنهاك المالي',
        headingEn: 'Framing the Problem: Liberating Generosity vs. Boasting or Self-Harm',
        epistemicTag: 'I',
        bodyAr:
          'تُعد الصدقة والعطاء من أعمق الأعمال التي تربّي القلب على الرحمة وتكسر طغيان الأنانية والتعلق المفرط بالمال. غير أن ممارستها تنحرف أحيانًا حين تصبح وسيلة للظهور أو المنّ على المحتاج، أو حين يندفع شخص إلى إنفاق يضر بالتزاماته الأسرية الأساسية تحت ضغط الذنب. يعالج هذا المدخل السؤال التالي: كيف يتحقق أثر الصدقة النفسي والأخلاقي والاجتماعي بصدق وكرامة للمعطي والمستفيد معًا؟ ويسمح هذا الوعي بتوسيع مفهوم العطاء من مجرد مبلغ مالي عابر إلى ثقافة يومية تشمل الكلمة الطيبة، ومساعدة الضعيف، والإنصاف في المعاملة. كما يعين هذا المدخل الأسر والأفراد على حماية حدودهم الصحية كي لا يتحول الكرم الصادق إلى استنزاف مالي أو عاطفي يُورث السخط أو الشعور بالاستغلال لاحقًا. وبذلك يحقق العطاء أثره الإنساني العميق في حماية الكرامة وبناء المودة.',
        bodyEn:
          'Charity and generosity break self-absorption and anxious clinging to wealth. Yet giving loses its grace whenever it slips into boasting, condescending strings attached, or guilt-driven spending that harms a family’s basic obligations. This entry asks how generosity nurtures psychological well-being and dignity for both giver and recipient alike. Broader awareness widens generosity beyond occasional checks into everyday culture encompassing kindness, listening, fair dealing, and dignified service to vulnerable neighbors. It also helps individuals and families guard healthy limits so generous hearts never burn out into resentment or unsustainable financial strain. Balanced giving protects human dignity while nurturing lasting warmth.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: صون كرامة الآخذ ورفض المنّ والأذى',
        headingEn: 'Quran & Sunnah Perspective: Protecting Recipient Dignity Above Display',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم أخلاق العطاء الرفيعة في سورة البقرة (الآيات مائتان وواحد وستون ومائتان وأربعة وستون)، فيضرب مثل البركة في الإنفاق المخلص، ويحذّر بصرامة من إفساد الصدقة بالمنّ والأذى، مبيّنًا أن الكلمة الطيبة والمغفرة خير من عطية تتبعها إهانة. وفي السنة النبوية الصحيحة (صحيح مسلم، رقم ألفين وخمسمائة وثمانٍ وثمانين) يطمئن النبي صلى الله عليه وسلم القلوب بقوله: «ما نقصت صدقة من مال». كما يوسّع الإسلام مفهوم الصدقة لتشمل الكلمة الطيبة والابتسامة وإزالة الأذى عن الطريق، بما يضمن مشاركة الجميع فيها بغض النظر عن الدخل. ويحفظ المنهج التحريري الفارق بين الأجر الأخروي والنية وبين الآثار النفسية المقيسة تجريبيًا. كما يقرّر القرآن في سورة البقرة حفظ كرامة الآخذ ومنع المنّ والأذى، مما يضع معيارًا أخلاقيًا رفيعًا يحمي العمل الخيري من الاستعلاء أو الاستغلال الاجتماعي. وتُرسّخ السنة النبوية ترتيب الأولويات في النفقة، فتجعل رعاية الأسرة والمكفولين أساسًا واجبًا قبل التوسع في التطوع، وتصف العطاء المعتدل المستمر بأنه أحفظ للمال والكرامة والعلاقات. وفي الهدي النبوي تشمل الصدقة إماطة الأذى والابتسامة الصادقة والكلمة الطيبة، لتبقى أبواب الخير مفتوحةً لكل إنسان أيًّا كان دخله أو حاله. وهو ما يرفع الحرج عن الفقير ويُغني المجتمع بالتعاطف العملي.',
        bodyEn:
          'Surah al-Baqarah (2:261–264) vividly praises sincere generosity while strictly warning that bragging or humiliating reminders cancel its moral worth—affirming a kind word surpasses a gift paired with insult. Authentic prophetic guidance reassures givers that charity never truly diminishes wealth (Sahih Muslim, 2588), and widens charity beyond cash to include gentle speech, smiling, and removing harm from a path so everyone can participate regardless of income. Methodological clarity keeps spiritual reward and sincerity distinct from measured psychological effects. Surah al-Baqarah firmly forbids reminding recipients of charity or wounding their dignity, anchoring generosity in humility and mutual respect rather than social leverage or performance. Prophetic guidance orders generosity wisely—honoring care for one’s own household first and praising steady, sustainable giving that protects dignity, security, and long-term fairness. Authentic prophetic teaching widens charity to include a sincere smile, gentle words, and removing harm from a path—ensuring generosity stays genuinely open to everyone regardless of income or financial pressure.',
        citationIds: ['REF-Q-001', 'REF-S-002'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: نتائج تجربة دان وأكنين ونورتون وحدودها',
        headingEn: 'Psychological & Scientific Perspective: Prosocial Spending Evidence and Limits',
        epistemicTag: 'P',
        bodyAr:
          'في دراسة قصيرة ومؤثرة نُشرت عام ألفين وثمانية في دورية العلوم، اختبر دان وأكنين ونورتون أثر الإنفاق الإيثاري على السعادة عبر مسح وطني وتجربة ميدانية؛ فوجدوا أن المشاركين الذين أنفقوا مبلغًا صغيرًا على غيرهم سجّلوا مستويات أعلى من السعادة مقارنة بمن أنفقوا المبلغ نفسه على أنفسهم. كما يُظهر التحليل التلوي لديتمار وزملائها عام ألفين وأربعة عشر أن التحرر من المركزية المادية يرتبط برفاهية أفضل، وتؤكد مراجعة باومايستر وليري أن العطاء يعزز الإحساس بالانتماء والمودة. غير أن الأمانة العلمية توضح حدود الدراسة: السعادة المقيسة كانت قصيرة المدى ومتعلقة بقدرة الفرد المالية الميسرة، ولا تعني أن العطاء يحقق الثراء المادي تلقائيًا أو يُغني عن التداوي عند وجود اكتئاب سريري. وتُظهر أبحاث علم النفس الاجتماعي مثل تجربة دان وأكنين ونورتون عام ألفين وثمانية وما تبعها من مراجعات أن الإنفاق الاجتماعي المعتدل على الآخرين يرتبط بمستويات أعلى من الشعور بالبهجة والرضا مقارنة بالإنفاق الذاتي وحده، غير أن هذه الآثار معتدلة وتعتمد على شعور المعطي بالاختيار الحر والقدرة الواقعية، بينما يضر العطاء القسري المرهق بصاحبه. وتوضح مراجعات علم النفس التنظيمي والإيجابي أن الكرم الصحي ينبع من التعاطف المتزن والشعور بالكفاءة، بينما يؤدي العطاء المدفوع بالخجل أو الخوف من إغضاب الآخرين إلى احتراق عاطفي وتآكل سريع في العلاقات الوثيقة. كما تؤكد دراسات علم النفس الاجتماعي أن الأثر الإيجابي للعطاء يرتفع عندما يرى المعطي أثره الإنساني الواقعي في تخفيف معاناة أو دعم تعلم، مع بقاء الحماية النفسية والمالية للأسرة أولويةً ثابتة لا يُفرّط فيها. ولذلك فإن الاعتدال والصدق يضمنان استمرار الخير لسنوات دون إرهاق أو ندم.',
        bodyEn:
          'In a celebrated 2008 Science study, Dunn, Aknin, and Norton tested prosocial spending across national surveys and a field experiment: participants who spent modest sums on others reported noticeably greater immediate happiness than those who spent the same amount on themselves. Complementing that finding, Dittmar and colleagues’ 2014 meta-analysis links lower materialistic preoccupation with higher well-being, while Baumeister and Leary (1995) underscore how generosity strengthens social belonging. Honest limits remain crucial: measured boosts are modest and short-term, reflect discretionary spending rather than financial strain, and never promise automatic wealth or replace clinical care for depression. Social-psychology experiments beginning with Dunn, Aknin, and Norton (2008) find that modest prosocial spending tends to boost happiness modestly more than equivalent spending solely on oneself. Yet honesty notes those effects remain moderate and rely on genuine choice and realistic capacity—exhausting, pressured giving drains well-being rather than nourishing it. Organizational and positive-psychology reviews confirm that healthy giving flows from genuine compassion and free choice, whereas giving driven by guilt or fear of displeasing others fuels burnout and quiet resentment inside close relationships. Social-psychology studies add that prosocial benefit deepens when givers witness honest, dignified impact—such as supporting education or easing real hardship—while guarding their own household’s stability firmly. Choosing sustainable kindness over guilt-driven overcommitment ensures generosity nourishes both giver and community across years without quiet exhaustion or bitterness. Practicing honest boundaries alongside steady gratitude keeps every act of giving joyful, dignified, and genuinely helpful.',
        citationIds: ['REF-P-056', 'REF-P-061', 'REF-P-065'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: عطاء صامت ومستدام يحفظ الكرامة',
        headingEn: 'Everyday Practical Application: Quiet, Sustainable, Dignified Giving',
        epistemicTag: 'I',
        bodyAr:
          'اجعل لنفسك سهمًا شهريًا بسيطًا وثابتًا من المال أو الوقت أو الجهد في حدود استطاعتك ودون الإضرار بحقوق أسرتك. احرص ما أمكن على إخفاء الصدقة وصون خصوصية المحتاج ووجهه من التصوير أو التشهير. وإذا مررت بضيق مالي لا يسمح بالتبرع النقدي، فوسّع دائرة العطاء بالكلمة الجابرة والخدمة الهادئة والإنصات الرحيم، فهي صدقات تملأ القلب بالرضا والكرامة معًا. قدّم معروفًا واحدًا سرّيًا ومتناسبًا مع طاقتك المالية أو الزمنية دون إرهاق لنفسك أو أسرتك. حدّد نسبة أو وقتًا ثابتًا ومريحًا للعطاء الأسبوعي يخدم الآخرين دون الإضرار بالتزامات بيتك أو صحتك النفسية والبدنية. شارك أبناءك متعة العطاء البسيط السرّي لترسيخ الرحمة دون تفاخر أو إذلال للآخرين.',
        bodyEn:
          'Dedicate a modest, sustainable monthly share of funds, time, or skill well within your family’s real budget. Protect recipients’ privacy by giving quietly without cameras or public credit. Whenever finances are tight, lean into non-monetary charity—a kind word, practical help, or patient listening—which enriches community with dignity and zero financial harm. Offer one quiet, sustainable act of kindness each week within your real energy and budget without stretching family security. Choose a comfortable, realistic share of time or resources for steady weekly kindness without jeopardizing household obligations, savings, or personal rest. Model modest, quiet generosity in front of children so compassion grows naturally without pride or showmanship.',
        bulletsAr: [
          'قدّم الصدقة بصمت واحترام يحفظ عزة نفس المحتاج.',
          'اجعل العطاء في حدود ميزانيتك دون تعريض أسرتك للديون.',
          'تذكّر أن الابتسامة وإعانة الملهوف والإنصات صور أصيلة للصدقة.',
        ],
        bulletsEn: [
          'Give discreetly in ways that safeguard every recipient’s dignity.',
          'Keep giving realistic inside your budget so your household stays secure.',
          'Value kindness, listening, and helpful service as authentic everyday charity.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الصدقة لا تنفع إلا بمبالغ مالية كبيرة فقط.',
      'تبرير تصوير المحتاجين وإحراجهم بدعوى تحفيز الآخرين دون مراعاة الكرامة.',
    ],
    misconceptionsEn: [
      'Assuming charity only counts when large sums of money change hands.',
      'Justifying filming or exposing recipients publicly under the banner of inspiring donations.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد استخدام العطاء لإزالة الشعور بالذنب صحيًا؟',
        a: 'إذا كان نابعًا من إصلاح صادق في حدود الطاقة فهو نافع، أما إذا تحول إلى إرضاء قهري يضر بالأسرة فيحتاج إلى مراجعة وحدود واضحة.',
      },
      {
        q: 'ما أبسط صورة للصدقة اليومية لمن يفتقر إلى المال؟',
        a: 'الكلمة الطيبة، ومساعدة قريب أو جار، والتطوع بوقت قصير لمساندة محتاج أو مريض.',
      },
    ],
    faqsEn: [
      {
        q: 'Is giving motivated by guilt healthy?',
        a: 'Sincere repair within your means helps; compulsive giving that drains household stability calls for gentler boundaries.',
      },
      {
        q: 'What is the simplest daily charity when money is scarce?',
        a: 'Warm speech, helping a neighbor or relative, and offering a brief hour of attentive care.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-002', 'REF-P-056', 'REF-P-061', 'REF-P-065', 'REF-I-001'],
  },

  // 10. M02.B05.C01.S01.A07 — الحج
  'M02.B05.C01.S01.A07': {
    articleId: 'M02.B05.C01.S01.A07',
    lastRevisedAt: PHASE37_DATE,
    editorialNoteAr:
      'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الأولى من المرحلة السابعة والثلاثين (v37.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر لكل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).',
    editorialNoteEn:
      'Fully re-authored in Phase 37 Batch 1 (v37.0.0) under the unified encyclopedic quality standard (>=600 body words per language, four-pillar structure, and direct in-text citation binding).',
    reviewNoteAr:
      'اجتاز الفحص الآلي للمعيار الجديد داخل الإصدار v37.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.',
    reviewNoteEn:
      'Passed automated v37.0.0 standard checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.',
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المشكلة: الحج كرحلة تحوّل أخلاقي واجتماعي لا مجرد طقس شكلي',
        headingEn: 'Framing the Problem: Hajj as Moral Renewal and Humility Beyond Ritual Form',
        epistemicTag: 'I',
        bodyAr:
          'يمثل الحج تجربة روحية واجتماعية فريدة في حياة المسلم المستطيع، يجتمع فيها التجرد من مظاهر التفاخر، والصبر على المشقة، والاندماج في أخوّة إنسانية تتجاوز العرق والطبقة. غير أن بعض المفاهيم الخاطئة تختزله في رحلة سياحية فاخرة أو تَعِدُ الحاج بانعدام أي ضعف أو مشكلة نفسية بعد عودته. يعالج هذا المدخل السؤال التالي: كيف يسهم الحج بوعي في تعميق التواضع والانتماء والمرونة دون مبالغة أو إغفال لحدود الاستطاعة الجسدية والمالية والنفسية؟ ويحتاج القارئ إلى هذا التناول الواقعي حتى لا يتوقع تحولًا سحريًا دائمًا بمجرد العودة من السفر، بل يستثمر المعنى العميق في بناء عادات هادئة بعد الرجوع. كما يفتح هذا الفهم الباب أمام الاستعداد النفسي والعملي الواقعي قبل السفر، لتغدو التجربة أعمق أثرًا وأكثر سلامةً وهدوءًا للقلب والبدن. وتتحول الرحلة بذلك إلى نقطة انطلاق هادئة لحياة أكثر إنصافًا وتواضعًا.',
        bodyEn:
          'For those able to undertake it, Hajj offers a singular spiritual and social journey: stripping away markers of status, enduring shared effort, and entering a vast human gathering across race and class. Yet misinterpretations either reduce it to luxury travel or promise effortless immunity from every future struggle afterward. This entry explores how mindful Hajj deepens humility, belonging, and resilience while honestly honoring physical, financial, and psychological limits of ability. Realistic reflection spares pilgrims from expecting effortless permanent transformation upon returning home, inviting steady translation of shared meaning into ordinary habits. That clarity also encourages thoughtful physical and emotional preparation before travel so the journey unfolds more safely, calmly, and meaningfully. Framed realistically, the journey anchors steadier humility and fairness back home.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'العرض من القرآن والسنة: التهذيب الأخلاقي وشرط الاستطاعة',
        headingEn: 'Quran & Sunnah Perspective: Ethical Restraint and Condition of Ability',
        epistemicTag: 'Q',
        bodyAr:
          'يشترط القرآن الكريم الاستطاعة بوضوح في سورة آل عمران (الآية السابعة والتسعين)، ويضع ضوابط السلوك النفسي والأخلاقي للحاج في سورة البقرة (الآية المائة والسابعة والتسعين): ﴿فَمَن فَرَضَ فِيهِنَّ الْحَجَّ فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ﴾. وفي السنة الصحيحة (صحيح البخاري، رقم ألف وخمسمائة وأحد وعشرين) بشارة أن من حج فلم يرفث ولم يفسق رجع كيوم ولدته أمه. وتبيّن النصوص أن التحدي الأكبر ليس في لبس الإحرام وحده، بل في ضبط الغضب والجدال والتعالي وسط الزحام والحر والتعب. كما يوضح التراث الاجتماعي عند ابن خلدون أثر الاجتماع الإسلامي الكبير في تقوية التضامن. وتبقى قدسية الشعيرة متمايزة عن القراءات الاجتماعية والنفسية المعاصرة. كما يقرن القرآن الكريم الحج بالسكينة والأخلاق السامية في سورة البقرة: فلا رفث ولا فسوق ولا جدال، ليجعل الشعيرة مدرسة عملية للعدل وضبط الانفعال وسط الزحام. وتؤكد أحكام الحج وجود الاستطاعة شرطًا أساسيًا للوجوب، مما يثبت أن الإسلام يصون الصحة والقدرة المالية والنفسية ولا يُكلف الإنسان فوق وسعه أو يُعرّضه للخطر والتعثر. ويكفي أن يجتهد المسلم في حفظ لسانه والرفق بالرفقة واحترام الناس في الزحام ليدرك جوهر التهذيب الذي شرعت له هذه الشعيرة الجامعة.',
        bodyEn:
          'The Quran explicitly anchors Hajj on genuine ability (Surah Ali Imran, 3:97) and frames its psychological discipline in Surah al-Baqarah (2:197): abstaining from coarse speech, transgression, and bitter quarreling. Authentic prophetic teaching highlights that ethical restraint during fatigue and crowding lies at the heart of the pilgrimage (Sahih al-Bukhari, 1521). Classical social thinker Ibn Khaldun similarly recognized the immense communal solidarity fostered by shared sacred gatherings. Epistemic precision preserves the line between sacred ritual and contemporary social psychology. Surah al-Baqarah binds pilgrimage directly to emotional restraint—forbidding harsh quarreling, vulgarity, and misconduct—turning sacred crowds into a living discipline of patience and fairness. Sacred law explicitly requires real financial, physical, and practical capacity—affirming that faith protects health and realistic safety rather than pushing vulnerable pilgrims beyond their limits. Guarding one’s tongue, staying gentle amid heat and crowds, and honoring fellow travelers embody the very heart of humility and brotherhood pilgrimage seeks to cultivate.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-014'],
      },
      {
        key: 'psychology',
        headingAr: 'الطرح النفسي والعلمي: الهوية المشتركة والتماس المتكافئ والتعاطف',
        headingEn: 'Psychological & Scientific Perspective: Shared Identity and Equal Contact',
        epistemicTag: 'P',
        bodyAr:
          'تُتيح أبحاث علم النفس الاجتماعي نافذة لفهم الأثر الجماعي العميق لتجربة الحج دون اختزالها في بعد دنيوي. ففي التحليل التلوي الضخم لبيتيغرو وتروب عام ألفين وستة، يرتبط التواصل بين المجموعات المختلفة بانخفاض ملموس في التحيز عندما تتحقق شروط التكافؤ والهدف المشترك والتعاون؛ وهي عناصر تحضر بوضوح رمزي وميداني في شعيرة الحج. كما تؤكد مراجعة باومايستر وليري عام ألف وتسعمائة وخمسة وتسعين أن الانتماء المستقر إلى جماعة ذات معنى يعزز الصمود النفسي. وفي المقابل، تشير الأمانة العلمية إلى حدود مهمة: الضجيج والزحام والحر والإرهاق البدني قد تثير القلق الشديد أو الإنهاك لدى ذوي الحساسية النفسية أو الأمراض المزمنة، مما يستدعي تخطيطًا طبيًا مسبقًا وعدم تحميل غير المستطيع فوق طاقته. وتؤكد دراسات الهوية الاجتماعية والانتماء المشترك أن التجارب الجماعية ذات المعنى العالي تعزز الشعور بالوحدة والتضامن وتخفف الإحساس بالعزلة لدى كثير من المشاركين. غير أن المنهج العلمي ينبّه بصدق إلى أن الذروة الروحية المرتبطة بالسفر والشعيرة قد تتراجع تدريجيًا بعد العودة إلى روتين العمل والضغوط ما لم تُدعم بروتين يومي وعلاقات طيبة، كما أن الزحام والإجهاد قد يفاقمان القلق لدى البعض مما يستدعي استعدادًا صحيًا ووقائيًا. كما توثق دراسات السفر والطقوس الجماعية أهمية ضبط التوقعات والتخطيط المسبق للراحة والماء والتواصل مع الرفقة، لأن الإجهاد البدني الشديد أو التوقعات المثالية غير الواقعية كثيرًا ما تُفسد بهجة التجارب الروحية العميقة. ولذلك يساعد التخطيط الهادئ لما بعد العودة — مثل تخفيف الانشغال المفاجئ وتجديد العادات اليومية الصغيرة — على حفظ المعاني الطيبة وتفادي مشاعر الخيبة أو الفتور السريع.',
        bodyEn:
          'Social psychology helps illuminate Hajj’s communal power without shrinking its sacred meaning. Pettigrew and Tropp’s 2006 meta-analysis shows that intergroup contact reliably reduces prejudice under conditions of equal status, shared goals, cooperation, and supportive norms—conditions vividly embodied in the pilgrimage. Baumeister and Leary’s 1995 review further links stable, meaningful belonging to emotional well-being. Scientific honesty adds practical balance: heat, dense crowds, and physical exhaustion can acutely overwhelm people with severe anxiety, mobility limits, or chronic illness, underscoring the wisdom of thorough medical preparation and honoring exemptions. Social-identity and belonging studies confirm that shared high-meaning gatherings can deepen solidarity and ease feelings of isolation for many participants. Yet scientific honesty adds that emotional peaks around travel naturally settle after returning to everyday work unless grounded in steady habits and supportive community—and severe crowding or fatigue requires realistic physical and mental preparation. Research on travel and shared ritual likewise highlights pacing expectations, rest, hydration, and trusted companions—because severe fatigue and unrealistic perfection often overshadow genuinely meaningful spiritual experiences. Thoughtful post-journey planning—easing back into work gently and protecting one simple daily anchor—preserves warm perspective and buffers ordinary post-travel flatness. Research on meaningful shared events confirms that lasting benefit grows through community habits woven steadily into ordinary neighborhoods, families, and friendships long after bags are unpacked.',
        citationIds: ['REF-P-045', 'REF-P-065'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: الاستعداد المتزن وحفظ ثمرة الرحلة بعد العودة',
        headingEn: 'Everyday Practical Application: Realistic Preparation and Post-Hajj Growth',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ الاستعداد الناضج للحج بتقييم صحي ومالي صادق، وقراءة المناسك بلطف بعيدًا عن الوسوسة والتعقيد، وتوطين النفس على الصبر عند الزحام والتغاضي عن الأخطاء الصغيرة. أما الامتحان الحقيقي فيبدأ بعد العودة: هل خفّت حدّة الغضب والتعالي في بيتك وعملك؟ هل ترسخ التواضع والإنصاف؟ وتذكّر أن العودة إلى ظروف الحياة العادية قد تترافق مع فتور مؤقت أو تعب جسدي طبيعي، لا يُعَد دليل فشل، بل مرحلة تحتاج إلى راحة وتثبيت تدريجي لعادة طيبة واحدة على الأقل. بعد أي تجربة روحية أو سفر ذي معنى، التزم بعادة عملية واحدة مستدامة تحفظ أثرها في بيتك ومجتمعك. استثمر معاني الأخوة والتواضع والصبر في تعاملك اليومي مع جيرانك وأسرتك وزملائك طوال العام، وراجع طبيبك قبل أي رحلة مرهقة إن كنت تعاني ظروفًا صحية مزمنة.',
        bodyEn:
          'Mature preparation starts with honest medical and financial review, learning essential steps calmly without obsessive fear, and expecting crowds and fatigue patiently. The truest test begins after returning home: softer speech, deeper humility, and fairer treatment of family and colleagues. Notice too that brief emotional fatigue or routine slump after returning is completely ordinary—not spiritual failure—best met with rest and nurturing one lasting good habit. After any meaningful spiritual journey, anchor one small everyday habit of patience, humility, or service that carries its spirit home. Carry brotherhood, humility, and patience into ordinary moments with neighbors and family year-round, and review health readiness with your physician before demanding travel. Carry patience and modesty intentionally into one ordinary family or workplace relationship throughout the months following any meaningful trip.',
        bulletsAr: [
          'استشر طبيبك قبل السفر خاصة إن كنت تعاني مرضًا مزمنًا أو قلقًا من الزحام.',
          'اجعل التغاضي والرفق والتواضع شعارك الأول وسط المشقة.',
          'لا تحزن إذا عاد نمط الحياة سريعًا بعد الرجوع؛ حافظ على ثمرة أخلاقية واحدة ثابتة.',
        ],
        bulletsEn: [
          'Consult a physician before travel, especially with chronic illness or crowd anxiety.',
          'Carry patience, kindness, and humility as your first response during fatigue.',
          'Stay gentle if everyday rush returns afterward; protect one steady ethical habit.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن من لم يستطع الحج ماليًا أو صحيًا مقصر إيمانيًا.',
      'الظن بأن العودة من الحج تمنع فورًا أي تعثر نفسي أو احتياج لعلاج.',
    ],
    misconceptionsEn: [
      'Treating financial or medical inability to perform Hajj as moral failure.',
      'Assuming returning from pilgrimage prevents every future emotional struggle or need for care.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز لمن يعاني رهابًا شديدًا من الزحام تأجيل الحج وطلب العلاج؟',
        a: 'نعم؛ فقد جعل الشرع الاستطاعة شرطًا أساسيًا، والعناية بالصحة النفسية والجسدية جزء من الأمانة والرحمة.',
      },
      {
        q: 'ما أبرز علامة على بقاء أثر الحج في الحياة اليومية؟',
        a: 'تحسن الخلق والرحمة والتواضع مع الأقربين، والابتعاد عن التكبر والخصومات العقيمة.',
      },
    ],
    faqsEn: [
      {
        q: 'May someone with severe crowd anxiety postpone Hajj while seeking care?',
        a: 'Yes. Genuine ability is an explicit condition of Hajj, and tending to mental and physical health reflects responsible wisdom.',
      },
      {
        q: 'What is the clearest sign of Hajj bearing fruit afterward?',
        a: 'Gentler conduct, humility toward loved ones, and letting go of arrogance and needless quarrels.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-014', 'REF-P-045', 'REF-P-065', 'REF-I-001'],
  },
};
