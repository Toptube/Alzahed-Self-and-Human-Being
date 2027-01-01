import type { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 49 (v49.0.0) — Volume VIII, Book 4 (M08.B04): السلوك الاجتماعي (Social Behavior)
 * Part A: Entries A01 through A05 (5 of 10 newly authored entries in M08.B04).
 * Strict epistemic separation (Q / S / T / P / I), zero script mixing, zero raw IDs/HTML/inline bullets.
 */

const PHASE49_DATE = '2027-01-01';

export const AUTHORED_M08_B04_A: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 1. M08.B04.C01.S01.A01 — التنمر (Bullying) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B04.C01.S01.A01': {
    articleId: 'M08.B04.C01.S01.A01',
    lastRevisedAt: PHASE49_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة التاسعة والأربعين (الكتاب الرابع من المجلد الثامن: السلوك الاجتماعي). يتناول ظاهرة التنمر بوصفها سلوك إيذاء متكرر قائم على اختلال ميزان القوة في المدارس وأماكن العمل والفضاء الرقمي، مع تصنيف الحساسية كمرتفعة لصلته بحماية الكرامة والسلامة والتبليغ المسؤول.',
    editorialNoteEn:
      'Phase 49 new authoring (Volume VIII, Book 4: Social Behavior). Addresses bullying as repeated harmful conduct rooted in power imbalance across schools, workplaces, and digital spaces, classified as elevated sensitivity due to dignity, safety, and responsible reporting safeguards.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_bullying',
        headingAr: 'تعريف التنمر وتمييزه عن الخلافات العابرة',
        headingEn: 'Defining Bullying and Distinguishing It from Passing Conflict',
        epistemicTag: 'I',
        bodyAr:
          'التنمر نمط سلوكي مقصود ومتكرر يهدف إلى إضعاف شخص آخر أو إذلاله أو عزله اجتماعيًا في ظل اختلال حقيقي أو متصور في ميزان القوة البدنية أو اللفظية أو الاجتماعية أو الرقمية. ويقتضي التحليل الدقيق التمييز الواضح بين التنمر وبين الخلافات العابرة أو المزاح المتكافئ بين الأقران؛ ففي الخلاف العادي يملك الطرفان مساحة متقاربة للدفاع عن نفسيهما وتعديل الموقف، بينما يحوّل التنمر الفارق في القوة أو الشعبية أو السلطة إلى أداة ضغط مستمرة تفقد المستهدف شعوره بالأمان والانتماء. ويتخذ التنمر صورًا متعددة منها الإيذاء الجسدي والتجريح اللفظي والإقصاء المتعمد وتلفيق الألقاب المهينة ونشر الصور أو الرسائل المسيئة عبر المنصات الرقمية، مما يوسّع نطاق الضرر من لحظة محدودة إلى استنزاف نفسي واجتماعي ممتد داخل المدرسة أو العمل أو الأسرة.',
        bodyEn:
          'Bullying is a deliberate and repeated pattern of harmful behavior meant to intimidate, humiliate, or socially isolate another person under an actual or perceived imbalance of physical, verbal, institutional, or digital power. Careful framing distinguishes bullying from ordinary disagreements or mutual teasing: passing conflict occurs between peers who retain comparable room to speak up and resolve tension, whereas bullying weaponizes unequal status, popularity, or authority to strip the target of safety and belonging. It takes diverse forms including physical aggression, mocking language, deliberate exclusion, demeaning labels, and public shaming through messages or images online. Because digital traces persist and circulate beyond physical walls, bullying frequently expands from a brief incident into sustained psychological and social exhaustion across schools, workplaces, and families.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_bullying',
        headingAr: 'حرمة السخرية والإيذاء وتحقير الإنسان في القرآن والسنة',
        headingEn: 'Quranic and Prophetic Prohibition of Mockery and Humiliation',
        epistemicTag: 'Q',
        bodyAr:
          'يحسم القرآن الكريم موقفه من آليات التنمر اللفظي والنفسي قبل أن تتفاقم إلى إيذاء جسدي؛ فيقول الله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا لَا يَسْخَرْ قَوْمٌ مِّن قَوْمٍ عَسَىٰ أَن يَكُونُوا خَيْرًا مِّنْهُمْ وَلَا نِسَاءٌ مِّن نِّسَاءٍ عَسَىٰ أَن يَكُنَّ خَيْرًا مِّنْهُنَّ ۖ وَلَا تَلْمِزُوا أَنفُسَكُمْ وَلَا تَنَابَزُوا بِالْأَلْقَابِ﴾ (سورة الحجرات: 11). وتجمع هذه الآية الكريمة أبرز أدوات التنمر اليومي: الاستعلاء بالسخرية، والطعن المستور باللمز، وإلصاق الألقاب المذلّة التي تشوّه هوية الإنسان أمام الجماعة. وفي السنة النبوية الصحيحة يربط النبي صلى الله عليه وسلم سلامة الانتماء الإيماني بكف الأذى اللفظي والبدني معًا؛ فقد ثبت في الصحيحين قوله: «الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ» (صحيح البخاري: 10؛ وصحيح مسلم: 41)، كما نهى في صحيح مسلم (2564) عن تحقير المسلم وجعله كافيًا في الإثم، وهو أصل شرعي قاطع يجرّم الاستهانة بكرامة أي إنسان ضعيف أو مختلف.',
        bodyEn:
          'The Quran confronts the verbal and social engines of bullying directly before they escalate into physical harm: "O you who have believed, let not a people ridicule another people; perhaps they may be better than them; nor let women ridicule other women; perhaps they may be better than them. And do not insult one another and do not call each other by offensive nicknames" (Surah al-Hujurat, 49:11). That single verse names the core tactics of everyday bullying: condescending mockery, covert disparagement, and demeaning labels designed to shrink someone’s standing before a group. Authentic Prophetic tradition ties moral integrity directly to non-harm in speech and conduct alike: "The Muslim is the one from whose tongue and hand people are safe" (Sahih al-Bukhari 10; Sahih Muslim 41). Sahih Muslim (2564) likewise warns that despising a fellow person suffices as grave wrongdoing, establishing an uncompromising moral ban against degrading the vulnerable.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_bullying',
        headingAr: 'تحليل الكِبر وإذلال الضعفاء في التراث الأخلاقي الإسلامي',
        headingEn: 'Classical Ethical Analysis of Arrogance and Humiliating Others',
        epistemicTag: 'T',
        bodyAr:
          'يفكّك الغزالي في «إحياء علوم الدين» الجذر النفسي للسخرية واحتقار الناس فيربطه بآفة الكبر وطلب العلو الوهمي على الآخرين، موضحًا أن من يعجز عن بناء قيمته بالصدق والكفاءة والرحمة قد يلجأ إلى تصغير غيره ليستشعر تفوقًا زائفًا ومؤقتًا. ويضيف ابن حزم في «الأخلاق والسير» ملاحظة تربوية دقيقة حين يرى أن من يفرح بإبراز عيوب الضعفاء أو تعريضهم للحرج يكشف عن هشاشة في مروءته قبل أن يكشف عن نقص في خصمه. أما الراغب الأصفهاني في «المفردات» فيبيّن أن معنى الأذى يمتد لكل ما يلحق بالإنسان من ضرر حسي أو نفسي، وأن حفظ العرض والمروءة واجب يتكامل مع حفظ البدن. وتمنح هذه التحليلات التراثية قارئ اليوم فهمًا عميقًا لدوافع المتنمر دون تبرير سلوكه أو إعفاء البيئة المحيطة من مسؤولية ردعه وحماية المستهدف.',
        bodyEn:
          'Al-Ghazali traces mockery and belittlement in his ethical writings to the inner disease of arrogance and the pursuit of illusory superiority, observing that individuals who struggle to anchor worth in competence, humility, and fairness often try to shrink others to manufacture fleeting dominance. Ibn Hazm adds a sharp moral diagnosis in his treatise on character, noting that delighting in exposing another’s weakness or manufacturing embarrassment exposes poverty in one’s own dignity far more than any flaw in the target. In his lexical analysis, al-Raghib al-Isfahani emphasizes that harm encompasses emotional and reputational injury alongside physical wounds. Together, these classical thinkers illuminate the psychological fragility beneath bullying without ever excusing cruelty or releasing bystanders and institutions from their clear duty to intervene, restore fairness, and protect those who are targeted.',
        citationIds: ['REF-T-004', 'REF-T-005', 'REF-T-010'],
      },
      {
        key: 'empirical_research_bullying',
        headingAr: 'الأدلة التجريبية الطولية حول آثار التنمر ودور المتفرجين',
        headingEn: 'Longitudinal Empirical Evidence on Bullying Impacts and Bystanders',
        epistemicTag: 'P',
        bodyAr:
          'توثّق المراجعة الطولية التي أجراها وولكي وليريا (2015) أن التعرض المزمن للتنمر في الطفولة والمراهقة يرتبط بارتفاع احتمالات ظهور مشكلات صحية نفسية واجتماعية ممتدة إلى مراحل الرشد، تشمل أعراض القلق والاكتئاب وتراجع الثقة الاجتماعية والصعوبات التعليمية والمهنية، بل تمتد الآثار كذلك إلى فئة القائمين بالتنمر الذين يواجهون مخاطر سلوكية وأسرية أعلى لاحقًا. وتبيّن المراجعة التلوية لفيشر وزملائه (2011) حول أثر المتفرجين أن وجود جماعة صامتة لا يعني تلقائيًا العجز الدائم، إذ يتراجع الصمت السلبي بصورة واضحة عندما تتوافر خطورة مدركة ومعايير واضحة ومسارات آمنة ومشتركة للمبادرة. وتؤكد هذه الدراسات الوصفية أنها تكشف عوامل خطر واحتمالات إحصائية مترابطة عبر الزمن، ولا تقدم تشخيصًا فرديًا حتميًا أو بديلًا عن التقييم النفسي والتربوي المتخصص عند ظهور معاناة شديدة أو مستمرة.',
        bodyEn:
          'The longitudinal synthesis by Wolke and Lereya (2015) documents that chronic bullying exposure in childhood and adolescence correlates with elevated risks of persistent psychological and social difficulties extending into adulthood, including anxiety, depression, disrupted trust, and educational or occupational strain; notably, perpetrators and bully-victims also exhibit heightened behavioral risks over time. Complementing this picture, the meta-analysis by Fischer and colleagues (2011) on bystander dynamics clarifies that group silence is not an unchangeable law of nature: passive hesitation drops markedly when dangers are clearly recognized, responsibility is framed explicitly, and safe coordinated actions are available. Epistemically, these empirical findings identify population-level risk patterns and situational leverage points; they do not predict an unavoidable fate for every individual or substitute for qualified educational, legal, or mental health evaluation when distress persists.',
        citationIds: ['REF-P-117', 'REF-P-109'],
      },
      {
        key: 'practical_prevention_and_reporting',
        headingAr: 'بروتوكول الوقاية والتدخل الآمن وحفظ الكرامة',
        headingEn: 'Practical Prevention, Safe Intervention, and Dignified Reporting',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب التصدي الفاعل للتنمر منظومة متكاملة ترفض إلقاء العبء كله على كاهل الضحية وحده. فأولى خطوات الحماية هي تصديق المتضرر والاستماع له دون لوم أو تقليل من حجم ما يمر به، وتوثيق الوقائع المتكررة بتواريخها وشواهدها ومقاطعها الرقمية إن وجدت بعيدًا عن التشهير المقابل، ورفع الشكوى عبر القنوات التربوية أو الإدارية أو القانونية المختصة في البلد والبيئة المعنية. أما الشهود والمتفرجون فيمثّلون خط الدفاع الحاسم؛ إذ يؤدي رفض الضحك أو إعادة النشر، وتغيير موضوع المجلس أو مرافقة الشخص المستهدف خارج الموقف الضاغط، وإبلاغ المسؤول الموثوق، إلى كسر العزلة وسحب الغطاء الاجتماعي الذي يتغذى عليه التنمر. وفي بيئات التربية والعمل ينبغي اقتران الحزم المؤسسي العادل ببرامج تدريب على المهارات الاجتماعية وحل النزاعات والمساءلة التربوية المتزنة للمتنمر نفسه لكي لا يتحول العقاب القاسي إلى توليد حلقة جديدة من العنف.',
        bodyEn:
          'Effective bullying prevention never places the entire burden of survival on the targeted individual. First-line protection begins with listening calmly without blaming or minimizing the harm, preserving factual records of repeated incidents including timestamps and screenshots without engaging in retaliatory shaming, and escalating concerns through designated school, workplace, or lawful reporting channels appropriate to the setting. Witnesses and peers form the decisive protective ring: refusing to laugh at or forward demeaning posts, redirecting group attention, walking alongside the targeted person out of the tense scene, and notifying a trusted authority quickly strip bullying of its social reward. Institutions should pair clear, predictable consequences with constructive skill-building and accountable restitution so that discipline stops harm decisively while avoiding cruel humiliation that merely cycles aggression forward.',
        bulletsAr: [
          'تجنّب إلزام المتضرر بمواجهة منفردة أو صلح شكلي قبل تحقق الأمان الفعلي ووقف الأذى.',
          'حفظ الأدلة الواقعية للوقائع المتكررة بهدوء والتواصل مع الجهات التربوية أو الإدارية أو القانونية المعتمدة.',
          'كسر صمت المتفرجين برفض التفاعل مع السخرية وإعادة توجيه المجلس ومؤازرة المستهدف في اللحظة الآمنة.',
          'معالجة أسباب السلوك لدى القائم بالتنمر عبر المساءلة العادلة لا عبر التشهير العلني أو العقاب المهين.',
        ],
        bulletsEn: [
          'Never pressure a targeted person into lone confrontation or forced truce before physical and emotional safety is restored.',
          'Document repeated incidents objectively and report concerns through established school, workplace, or lawful oversight channels.',
          'Break bystander silence by withholding laughter or shares, interrupting humiliation safely, and staying beside the target.',
          'Hold perpetrators firmly accountable with clear rules and behavioral coaching rather than public humiliation.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'digital_bullying_and_resilience',
        headingAr: 'التنمر الرقمي وبناء بيئات ترفض الاستعلاء بالضعفاء',
        headingEn: 'Digital Bullying and Building Environments That Reject Cruelty',
        epistemicTag: 'I',
        bodyAr:
          'يكتسب التنمر في العصر الرقمي خطورة مضاعفة لأن الجمهور قد يتوسع من عشرات إلى آلاف المتابعين خلال دقائق، ولأن الشاشة تخفي ملامح الألم الإنساني فتضعف المكابح الأخلاقية الطبيعية لدى الفاعل والمتفرج معًا. ومع ذلك يظل المبدأ الأخلاقي والوقائي واحدًا: لا يوجد «فضاء افتراضي» معفى من حرمة الكرامة الإنسانية أو مسؤولية الكلمة، فكل تعليق ساخر أو إعادة نشر لمقطع محرج تشارك عمليًا في إطالة عمر الضرر. وبناء مجتمع مقاوم للتنمر يبدأ من الأسرة التي تحمي الطفل دون قسوة وتعلّمه وضع الحدود وحسن التعبير عن الاختلاف، ويمتد إلى مدارس ومؤسسات تكافئ الإنصاف والمبادرة لحماية الضعيف وتُعلي من شأن الشهامة الهادئة بوصفها معيارًا للقوة الحقيقية بدل السيطرة بالخوف أو الإذلال.',
        bodyEn:
          'Online environments amplify bullying sharply because an audience can swell from a classroom to thousands within minutes, while screens mute visible distress and weaken ordinary moral inhibition in perpetrators and onlookers alike. Yet the underlying ethical rule remains unchanged: no digital platform is exempt from human dignity or accountability for speech, and every mocking reply or reshared clip actively extends the injury. Building bullying-resistant communities starts in homes that teach firm boundaries without harshness and model respectful disagreement, then expands into schools and workplaces that reward fairness, quiet courage, and protection of the vulnerable. When social status aligns with steadiness and care rather than intimidation, cruelty quickly loses its appeal and belonging becomes safe for everyone.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن التنمر مجرد مزاح ثقيل أو اختبار طبيعي للقوة يصقل شخصية الطفل أو الشاب.',
      'افتراض أن الصمت وتجاهل الإيذاء المستمر وحدهما كافيان دائمًا لإيقاف المتنمر دون تدخل مسؤول.',
      'اعتبار التنمر الرقمي أقل شأنًا من الإيذاء الواقعي بحجة أنه يقع خلف الشاشات فقط.',
    ],
    misconceptionsEn: [
      'Treating bullying as harmless teasing or a natural rite of passage that toughens character.',
      'Assuming silence and endurance alone reliably stop repeated abuse without responsible intervention.',
      'Dismissing online bullying as trivial because it happens through screens rather than in person.',
    ],
    faqsAr: [
      {
        q: 'كيف نفرق عمليًا بين الخلاف العادي والتنمر؟',
        a: 'يُعرف التنمر بثلاث علامات مجتمعة غالبًا: تعمّد الإيذاء، وتكراره أو خطورة أثره المستمر، ووجود اختلال في القوة يصعّب على المستهدف إيقافه وحده، بخلاف الخلاف العرضي بين طرفين متكافئين.',
      },
      {
        q: 'ماذا أفعل إذا كنت شاهدًا على موقف تنمر في المدرسة أو العمل؟',
        a: 'لا تشارك بالضحك أو التصوير أو إعادة النشر، وتدخل بطريقة آمنة لا تعرضك للخطر كصرف الانتباه أو مرافقة المتضرر بعيدًا عن الموقف، ثم أبلغ المسؤول الموثوق أو القناة الرسمية المختصة.',
      },
      {
        q: 'هل يعني الرفق بالمتنمر التنازل عن محاسبته؟',
        a: 'لا؛ فالحزم العادل ووقف الأذى وحماية الضحية أولوية أخلاقية ومؤسسية، غير أن المساءلة الرشيدة تهدف إلى ردع السلوك وتقويمه دون السقوط في التشهير أو القسوة الانتقامية.',
      },
    ],
    faqsEn: [
      {
        q: 'How can families and educators distinguish ordinary conflict from bullying?',
        a: 'Bullying generally combines intentional harm, repetition or lingering impact, and an imbalance of power that prevents the targeted person from stopping it alone, unlike sporadic conflict between peers on equal footing.',
      },
      {
        q: 'What should a witness do during a bullying incident at school or work?',
        a: 'Refuse to laugh, record, or reshare; choose a safe de-escalating step such as shifting attention or accompanying the targeted person away; and report the pattern to a trusted authority or designated channel.',
      },
      {
        q: 'Does ethical firmness exclude holding the person who bullies accountable?',
        a: 'Not at all. Stopping harm and protecting the target come first, while fair accountability sets clear boundaries and teaches repair without resorting to public shaming or retaliatory cruelty.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-004', 'REF-T-005', 'REF-T-010', 'REF-P-109', 'REF-P-117', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 2. M08.B04.C01.S01.A02 — الغيبة والنميمة (Backbiting & Gossip) [standard]
  // ---------------------------------------------------------------------------
  'M08.B04.C01.S01.A02': {
    articleId: 'M08.B04.C01.S01.A02',
    lastRevisedAt: PHASE49_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة التاسعة والأربعين (الكتاب الرابع من المجلد الثامن: السلوك الاجتماعي). يتكامل مع مدخل «حفظ اللسان» في الكتاب الثاني دون تكراره، ويركز على أثر الغيبة والنميمة في سلاسل نقل الكلام وتآكل الثقة داخل الجماعة والأسرة وبيئة العمل.',
    editorialNoteEn:
      'Phase 49 new authoring (Volume VIII, Book 4: Social Behavior). Complements Guarding Speech in Book 2 without duplicating it, centering on how backbiting and gossip corrupt social transmission chains and erode trust inside groups, families, and workplaces.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_gossip',
        headingAr: 'ديناميكيات الغيبة والنميمة داخل شبكة العلاقات الجماعية',
        headingEn: 'Group Dynamics of Backbiting and Gossip Within Social Networks',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل الغيبة والنميمة من زاوية السلوك الاجتماعي الجماعي، استكمالًا لضوابط حفظ اللسان الفردية في المجلد نفسه. فالغيبة هي ذكر الغائب بما يكره ولو كان ما قيل صحيحًا، والنميمة هي نقل الحديث بين الأشخاص أو المجموعات على وجه الإفساد وإشعال العداوة أو تأجيج الريبة. وحين يتحول هذان السلوكان إلى عادة يومية في الأسرة أو العمل أو مجلس الأصدقاء، لا يقتصر الضرر على سمعة الفرد الغائب، بل يتسرّب إلى بنية الثقة الكلية داخل الجماعة؛ فيتوقف الناس عن المصارحة الآمنة، وتُستبدل المعالجة المباشرة للمشكلات بتحالفات جانبية وهمسات متبادلة، ويغدو كل حاضر مدركًا ضمنيًا أن غيابه قد يفتح الباب لتداوله في المجلس التالي بنفس الخفة والانتقائية.',
        bodyEn:
          'Approached as a collective social behavior rather than merely an individual slip of the tongue, backbiting and gossip quietly reshape the emotional architecture of groups. Backbiting speaks of an absent person in a way they would reasonably dislike even when the remark contains a kernel of truth, whereas gossip and tale-bearing circulate statements between individuals or factions to spark suspicion, rivalry, or alienation. When those habits become routine in a family, office, or circle of friends, the injury spreads far beyond the absent person’s reputation. Candid problem-solving collapses into whispering coalitions, psychological safety erodes, and every participant absorbs the unspoken lesson that their own absence invites the very same selective scrutiny at the next gathering.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_gossip',
        headingAr: 'الوعيد القرآني والنبوي في التحذير من تآكل المودة بالغيبة والنميمة',
        headingEn: 'Quranic and Prophetic Warnings Against Backbiting and Tale-Bearing',
        epistemicTag: 'Q',
        bodyAr:
          'يُبرز القرآن الكريم بشاعة الغيبة بتصوير حسي يهز الوجدان قبل أن يصدر حكمًا مجردًا: ﴿وَلَا يَغْتَب بَّعْضُكُم بَعْضًا ۚ أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ﴾ (سورة الحجرات: 12)، ثم يربط التحريم مباشرة باجتناب كثرة الظن والتجسس لأن الثلاثة تعمل كسلسلة اجتماعية واحدة تفسد البيوت والمجتمعات. كما يحذّر القرآن من النمّام والمشّاء بالنميمة في سورة القلم (68:11). وفي السنة النبوية الصحيحة يأتي الوعيد قاطعًا في شأن نقل الكلام لإفساد ذات البين؛ فعن حذيفة رضي الله عنه قال سمعت النبي صلى الله عليه وسلم يقول: «لَا يَدْخُلُ الْجَنَّةَ نَمَّامٌ» وفي رواية البخاري: «قَتَّاتٌ» (صحيح البخاري: 5709؛ وصحيح مسلم: 105). ويكشف هذا النص الصحيح حجم الجريمة الاجتماعية المترتبة على إيقاد العداوات بين الناس بالكلمة المنقولة.',
        bodyEn:
          'The Quran conveys the gravity of backbiting through vivid moral imagery preceded by protections against suspicion and prying: "And do not spy or backbite each other. Would one of you like to eat the flesh of his brother when dead? You would detest it" (Surah al-Hujurat, 49:12). Pairing those three bans shows how conjecture, intrusion, and absent criticism operate as a single corrosive chain inside communities; Surah al-Qalam (68:11) similarly condemns the habitual spreader of malicious talk. Authentic Prophetic tradition underscores the severe social harm of tale-bearing in words recorded by both al-Bukhari and Muslim: "The tale-bearer who sows discord shall not enter Paradise" (Sahih al-Bukhari 5709; Sahih Muslim 105). That stark warning highlights the moral weight of words deliberately carried to fracture bonds between trusting people.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_gossip',
        headingAr: 'رؤية التراث الإسلامي في دوافع الغيبة وآفات المجالس',
        headingEn: 'Classical Heritage on Motives Behind Gossip and Damaged Gatherings',
        epistemicTag: 'T',
        bodyAr:
          'يعالج المحاسبي في «الرعاية» آفات المجالس بتحليل دقيق للدوافع الخفية التي تسوق المرء إلى الغيبة، ومنها الرغبة في الانتصار للنفس، وتبرئة الذات بإلصاق اللوم بالآخرين، ومجاراة الرفاق بدافع المجاملة وخوف الاستبعاد من المجلس. ويشرح الغزالي في «إحياء علوم الدين» قاعدة دقيقة مفادها أن المستمع الراضي بالغيبة والمنصت إليها بشغف شريك في تغذية المناخ المسموم، بينما بيّن العلماء استثناءات شرعية محدودة تُبيح ذكر العيب عند الضرورة العادلة وحدها، كالتظلم أمام جهة مختصة أو الاستشارة الموثوقة أو التحذير من ضرر محقق بقدر الحاجة لا بقدر التشفي. كما يؤكد ابن مسكويه في «تهذيب الأخلاق» أن صيانة المودة داخل الصداقة تقوم على الستر والنصح المباشر بالتي هي أحسن، لا على تحويل أسرار الآخرين إلى مادة للتسلية العامة.',
        bodyEn:
          'Al-Muhasibi examines the concealed motives behind backbiting with penetrating clarity, tracing them to self-justification, veiled envy, competitive status-seeking, and anxious conformity meant to keep pace with a lively group. Al-Ghazali adds a crucial relational insight in his ethical writings: an eager listener who rewards absent criticism with curiosity, nods, or laughter becomes an active partner in sustaining the harmful climate. At the same time, classical jurists carefully mark narrow lawful exceptions grounded in justice and protection—such as reporting wrongdoing to competent oversight, seeking trustworthy counsel, or warning against concrete harm strictly within necessity rather than malice. Ibn Miskawayh similarly grounds enduring friendship in discretion and candid face-to-face advice rather than trading private flaws as casual entertainment.',
        citationIds: ['REF-T-001', 'REF-T-003', 'REF-T-005'],
      },
      {
        key: 'empirical_research_gossip',
        headingAr: 'النتائج التجريبية حول دور الكلام الغائب في التعاون والإقصاء',
        headingEn: 'Empirical Research on Gossip, Cooperation, and Social Ostracism',
        epistemicTag: 'P',
        bodyAr:
          'تقدم الدراسة التجريبية لفاينبرغ وويلر وشولتز (2014) قراءة علمية متوازنة لوظيفة تبادل المعلومات الاجتماعية في المجموعات؛ إذ تشير إلى أن تداول المعلومات الموثوقة حول الانتهاكات قد يحفز أحيانًا الالتزام بقواعد التعاون داخل المجموعة، لكنه عندما يتحول إلى نميمة أو تشويه غير متحقق أو أداة إقصاء جماعي يؤدي إلى تصدع الثقة وظهور القلق والاستبعاد الاجتماعي الضار. وتوضح مراجعة باوميستر وليري (1995) حول الحاجة الأساسية إلى الانتماء أن التهديد بالنبذ أو تشويه الصورة داخل الجماعة يمس دافعًا إنسانيًا جوهريًا للاستقرار الانفعالي، مما يفسّر شدة الأذى النفسي الذي يصيب من يكتشف أنه محل تداول مستمر خلف ظهره. وتبقى هذه النتائج وصفية تشرح آليات السلوك البشري ولا تشرّع للنميمة أو تساويها بالنصح المشروع.',
        bodyEn:
          'The experimental work of Feinberg, Willer, and Schultz (2014) offers a nuanced empirical account of reputational talk within groups. Under narrow conditions, sharing verified information about norm violations can encourage cooperative accountability; yet once talk slides into unverified gossip, malice, or coordinated exclusion, it breeds distrust, anxiety, and destructive ostracism. Connecting that dynamic to core human motivation, Baumeister and Leary’s landmark review (1995) on the need to belong shows that threats to stable acceptance strike a fundamental psychological requirement, helping explain why discovering persistent talk behind one’s back feels deeply destabilizing. Crucially, descriptive studies map how reputation operates inside social networks; they never equate malicious backbiting with honest accountability or ethically excuse sowing discord.',
        citationIds: ['REF-P-106', 'REF-P-122'],
      },
      {
        key: 'practical_steps_clean_gatherings',
        headingAr: 'خطوات عملية لكسر سلاسل النميمة في الأسرة والعمل',
        headingEn: 'Practical Steps to Break Gossip Chains in Families and Workplaces',
        epistemicTag: 'I',
        bodyAr:
          'لا تنتهي الغيبة والنميمة بالوعظ العام وحده، بل بوضع قواعد تواصل واضحة تقطع حلقة التلقي والنقل قبل اتساعها. وفي بيئة العمل والأسرة يمكن اعتماد قاعدة مباشرة بسيطة: إذا ذُكر شخص غائب بنقد شخصي أو كلام مثير للريبة، يُسأل المتحدث بهدوء هل جرى توضيح هذا الأمر مباشرة مع صاحبه أم هل توجد حاجة عملية لطرحه أمام مسؤول مختص؟ كما يضع رفض الاستماع للوساطة المسمومة — بجملة لطيفة وحازمة مثل عدم الرغبة في سماع نقل الكلام غير الموثق — حدًا فوريًا يمنع تحوّل المرء إلى مخزن للأحقاد المنقولة. ومن المهم أيضًا حماية خصوصية الأشخاص الذين يشاركون همومهم بثقة وعدم تدوير أسرارهم في سياق التعاطف الظاهري أو المزاح العابر.',
        bodyEn:
          'Stopping backbiting and gossip inside real families and offices relies less on sweeping slogans than on steady conversational norms that break the chain at the listener stage. A simple, durable standard works remarkably well: whenever an absent person is criticized personally or an inflammatory quote is relayed, pause and ask calmly whether the concern has been addressed directly with that person or genuinely requires authorized review. Declining to receive tale-bearing—through courteous, unmistakable boundaries refusing unverified third-party remarks—immediately stops anyone from becoming a conduit for resentment. Equally important is guarding confidences shared in trust rather than recycling private vulnerabilities under the disguise of sympathetic venting or casual humor.',
        bulletsAr: [
          'سؤال المتحدث بهدوء: هل ذكرت هذا الأمر لصاحبه مباشرة أم هناك مصلحة مشروعة لذكره هنا؟',
          'الامتناع عن دور الناقل الحرفي للرسائل الجارحة أو المقتطعة من سياقها بين الأطراف المتنازعة.',
          'تمييز الإبلاغ الرسمي الموثق لرفع الظلم أو الخطر عن الغيبة المفتوحة التي لا تُنتج إصلاحًا.',
          'توجيه المجالس نحو الأفكار والمشروعات والمهام المشتركة بدل تتبع عيوب الأشخاص وحياتهم الخاصة.',
        ],
        bulletsEn: [
          'Ask calmly whether the concern has been shared directly with the person or serves a genuine protective purpose.',
          'Refuse to act as a messenger carrying hurtful, decontextualized remarks between conflicted parties.',
          'Distinguish confidential, factual reporting aimed at safety or justice from aimless negative talk.',
          'Guide conversations back toward shared ideas, practical tasks, and mutual growth rather than personal flaws.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'repair_after_gossip',
        headingAr: 'إصلاح الثقة والتوبة الاجتماعية بعد الغيبة والنميمة',
        headingEn: 'Repairing Trust and Social Accountability After Backbiting',
        epistemicTag: 'I',
        bodyAr:
          'عندما ينزلق الإنسان أو الجماعة إلى الغيبة أو النميمة فإن طريق الإصلاح يجمع بين الصدق الأخلاقي والحكمة العملية التي لا تضاعف الأذى. فيبدأ الفرد بقطع السلوك فورًا والندم الصادق والدعاء للمتضرر والثناء العادل على محاسنه الحقيقية أمام ذات المجلس الذي ذُكر فيه بالسوء متى أمكن ذلك لتصحيح الصورة المشوهة. أما مسألة إخبار الغائب بما قيل عنه فيراعي فيها العلماء والتربويون أثر المصارحة: فإن لم يكن يعلم وكان إخباره سيزرع في قلبه وحشةً أو فتنةً أكبر فقد يكفي التراجع العملي وتصحيح الكلام في المجلس والدعاء له، بينما يلزم الاعتذار الواضح وردّ الحقوق المعنوية متى بلغه الكلام وتضررت سمعته أو علاقته بالفعل، لأن جوهر الإصلاح إخماد الضرر لا تغذية الشعور الزائف بارتياح الضمير.',
        bodyEn:
          'When an individual or team slips into backbiting or tale-bearing, genuine repair unites moral honesty with practical wisdom so restitution never inflicts fresh harm. The immediate step is halting the habit, acknowledging the wrong sincerely, and correcting the distorted record fairly before the same circle where the remark spread so false impressions do not harden. Regarding whether to inform the absent person, classical scholars and wise counselors weigh real impact carefully: if the person never learned of the remark and disclosure would only reopen pain or ignite conflict, quiet correction and genuine goodwill may suffice; yet whenever the remark reached them or damaged their reputation and relationships, a plain, unexcused apology and restoration of dignity remain essential because true repair reduces harm rather than merely soothing the speaker’s guilt.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن نقل كلام صحيح عن شخص غائب لا يُعد غيبة ما دام مطابقًا للواقع.',
      'الاعتقاد بأن الاستماع الصامت للغيبة والنميمة يبقي المستمع بريئًا تمامًا دون مسؤولية أخلاقية.',
      'الخلط بين التحذير الموثق أو الشكوى أمام جهة مختصة وبين النميمة المفسدة للعلاقات.',
    ],
    misconceptionsEn: [
      'Believing an unfavorable remark about an absent person avoids backbiting as long as it happens to be true.',
      'Assuming passive, fascinated listening leaves bystanders entirely free of responsibility for toxic gatherings.',
      'Confusing confidential, evidence-based reporting of harm with malicious gossip that spreads discord.',
    ],
    faqsAr: [
      {
        q: 'هل يُباح ذكر خطأ شخص غائب لرفع ظلم أو تحذير من خطر حقيقي؟',
        a: 'نعم ضمن ضوابط صارمة: أن يكون هناك غرض مشروع كالتظلم أمام جهة مختصة أو الاستشارة الصادقة أو درء ضرر محقق، مع الاقتصار على القدر الضروري دون تهويل أو تشفٍّ أو نشر عشوائي.',
      },
      {
        q: 'كيف أنسحب من مجلس يغتاب الناس دون إحراج مبالغ فيه؟',
        a: 'يمكن تغيير المسار بهدوء نحو موضوع مفيد، أو التماس جانب منصفة لصاحب السيرة، أو الاعتذار بلباقة عن الخوض في غياب الشخص ومغادرة الحديث إذا استمر.',
      },
      {
        q: 'هل تختلف النميمة عن التحري الصحفي أو التوثيق المؤسسي؟',
        a: 'نعم؛ فالتوثيق المسؤول يقوم على الدقة والتحقق وحماية الحق العام والعدالة وله آليات مساءلة واضحة، بينما تقوم النميمة على النقل الانتقائي والإثارة وإشعال العداوة دون تثبت.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it ever permissible to mention an absent person’s wrongdoing?',
        a: 'Yes, within narrow ethical bounds: when pursuing justice through authorized channels, seeking reliable counsel, or preventing concrete harm—always restricted to verified facts and minimum necessary detail without spite.',
      },
      {
        q: 'How can someone exit a gossip-filled conversation politely yet firmly?',
        a: 'Redirect the topic calmly toward something constructive, offer a fair nuance defending the absent person’s dignity, or politely decline to discuss someone who is not present and step away if it persists.',
      },
      {
        q: 'How does malicious tale-bearing differ from responsible institutional reporting?',
        a: 'Responsible reporting seeks verification, fairness, and protection through accountable channels, whereas gossip thrives on selective retelling, rumor, and interpersonal hostility without oversight.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-003', 'REF-T-005', 'REF-P-106', 'REF-P-122', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 3. M08.B04.C01.S01.A03 — الشائعات (Rumors & Misinformation) [standard]
  // ---------------------------------------------------------------------------
  'M08.B04.C01.S01.A03': {
    articleId: 'M08.B04.C01.S01.A03',
    lastRevisedAt: PHASE49_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة التاسعة والأربعين (الكتاب الرابع من المجلد الثامن: السلوك الاجتماعي). يتناول الشائعات والمعلومات المضللة بوصفها ظاهرة نفسية واجتماعية ورقمية ترتبط بالانفعال والغموض والحاجة للتبين قبل النقل.',
    editorialNoteEn:
      'Phase 49 new authoring (Volume VIII, Book 4: Social Behavior). Examines rumors and misinformation as psychological, social, and digital phenomena fueled by uncertainty and emotional arousal, emphasizing verification before sharing.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_rumors',
        headingAr: 'ماهية الشائعة وبيئة نشوئها وانتشارها',
        headingEn: 'The Nature of Rumors and the Conditions Fueling Their Spread',
        epistemicTag: 'I',
        bodyAr:
          'الشائعة خبر أو رواية متداولة بين الناس في شأن يهمهم أو يثير قلقهم من غير إسناد موثوق أو تحقق كافٍ يثبت صحتها، وتزداد خطورتها حين تمتزج بمعلومات مجتزأة أو مخاوف حقيقية فتبدو للسامع قابلة للتصديق للوهلة الأولى. وتنمو الشائعات غالبًا في مساحات الغموض ونقص الشفافية أثناء الأزمات الصحية أو الاقتصادية أو النزاعات الاجتماعية، إذ يدفع التوتر الإنسان إلى البحث السريع عن أي تفسير يمنحه وهم الفهم والسيطرة. وتتحول الرواية الفردية في الفضاء الرقمي عبر مجموعات المراسلة والمنصات السريعة إلى موجة جماعية قد تُلحق ضررًا بالغًا بسمعة أشخاص أبرياء، أو تربك قرارات الأسر، أو تؤجج الذعر والعداء بين فئات المجتمع قبل أن يجد التصحيح الرسمي أو العلمي طريقه إلى الأذهان.',
        bodyEn:
          'A rumor is an unverified claim circulating through a community on a matter of shared interest or anxiety without reliable sourcing or adequate confirmation. Its danger sharpens whenever partial facts blend with genuine worries, giving the story immediate plausibility. Rumors thrive especially in environments of ambiguity and delayed transparency during health emergencies, economic shocks, or civic disputes, where stress pushes people to grasp quickly at any explanation offering the illusion of clarity. In digital spaces powered by messaging groups and rapid feeds, a stray claim accelerates into a collective wave capable of injuring innocent reputations, distorting family choices, triggering panic, and deepening mutual distrust long before accurate corrections catch up.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_rumors',
        headingAr: 'منهجية التبين وحظر إذاعة الأخبار غير الموثقة في الوحي',
        headingEn: 'Scriptural Mandate for Verification Before Broadcasting Claims',
        epistemicTag: 'Q',
        bodyAr:
          'يرسي القرآن الكريم قاعدة إعلامية وأخلاقية صارمة في التعامل مع الأخبار المنقولة في قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ فَتُصْبِحُوا عَلَىٰ مَا فَعَلْتُمْ نَادِمِينَ﴾ (سورة الحجرات: 6)، كما ينتقد القرآن التسرع في إذاعة أنباء الأمن والخوف دون ردها إلى أهل الخبرة والدراية في قوله تعالى: ﴿وَإِذَا جَاءَهُمْ أَمْرٌ مِّنَ الْأَمْنِ أَوِ الْخَوْفِ أَذَاعُوا بِهِ ۖ وَلَوْ رَدُّوهُ إِلَى الرَّسُولِ وَأُولِي الْأَمْرِ مِنْهُمْ لَعَلِمَهُ الَّذِينَ يَسْتَنبِطُونَهُ مِنْهُمْ﴾ (سورة النساء: 83). وفي مقدمة صحيح مسلم (رقم 5) يورد الإمام مسلم حديثًا مرسلًا عن حفص بن عاصم (وورد موصولًا من وجه آخر): «كَفَى بِالْمَرْءِ كَذِبًا أَنْ يُحَدِّثَ بِكُلِّ مَا سَمِعَ»، في إشارة بالغة الدلالة إلى أن التناقل العفوي دون تمحيص يضع الناقل في دائرة الكذب الفعلي ولو لم يخترع الخبر بنفسه.',
        bodyEn:
          'The Quran establishes an unmistakable ethical standard for handling incoming reports: "O you who have believed, if there comes to you a disobedient one with information, investigate, lest you harm a people out of ignorance and become, over what you have done, regretful" (Surah al-Hujurat, 49:6). It likewise rebukes impulsive broadcasting of alarming or reassuring news without referring it to competent, accountable discernment (Surah al-Nisa, 4:83). In the introduction to Sahih Muslim (no. 5), Imam Muslim records the widely cited Prophetic caution narrated via Hafs ibn Asim (mursal in that chain, with connected transmission noted elsewhere in scholarship): "It is enough falsehood for a person to narrate everything they hear." Together, these texts establish that careless forwarding without checking makes a speaker morally complicit in spreading deception even without inventing the story.',
        citationIds: ['REF-Q-001', 'REF-S-002'],
      },
      {
        key: 'classical_methodology_rumors',
        headingAr: 'أدوات التثبت ونقد الخبر في التراث الإسلامي',
        headingEn: 'Classical Methods of Source Scrutiny and Evaluating Reports',
        epistemicTag: 'T',
        bodyAr:
          'قدّم التراث الإسلامي منهجية مبكرة رفيعة في مقاومة الشائعات عبر علم الإسناد والتثبت من العدالة والضبط؛ فلا يُقبل الخبر لمجرد كثرة تداوله أو جاذبية صياغته، بل يُفحص ناقله وسلسلة وصوله وتوافقه مع القواعد الثابتة والواقع المعلوم. ويصوغ ابن خلدون في «المقدمة» قاعدة نقدية فذة حين يقرر أن الأخبار والوقائع لا تُقاس بالثقة العاطفية وحدها، بل بميزان الإمكان والطبائع والعمران والتحيز المصلحي الذي قد يدفع المروّج إلى المبالغة أو التلفيق. كما ينبه الغزالي في «إحياء علوم الدين» إلى أن آفة النفس عند سماع الغريب هي الولع بالإثارة وإظهار السبق المعرفي أمام الجلساء، مما يجعل كبح شهوة السبق وحفظ اللسان عن الترديد خطوة عملية ضرورية لصيانة الحق والعدل الاجتماعي.',
        bodyEn:
          'Classical Islamic scholarship pioneered disciplined defenses against rumor through rigorous scrutiny of transmission, integrity, and precision. Reports are never accepted merely for popularity, elegance, or emotional force; scholars examine who carried the claim, whether the chain holds together, and whether the content aligns with established evidence. In his Prolegomena, Ibn Khaldun advances a sharp historiographical test, warning that credulity flourishes when narrators ignore plausibility, social conditions, and partisan motives driving exaggeration. Al-Ghazali further observes from an inner ethical angle that people often forward startling claims to appear informed or win fleeting attention from listeners. Restraining the vanity of being first with news thus serves justice and civic peace directly.',
        citationIds: ['REF-T-005', 'REF-T-014'],
      },
      {
        key: 'empirical_research_rumors',
        headingAr: 'الأدلة التجريبية الحديثة على سرعة انتشار الشائعات ودوافعها',
        headingEn: 'Empirical Evidence on the Velocity and Psychology of False News',
        epistemicTag: 'P',
        bodyAr:
          'قدّم فوسوغي وروي وأرال (2018) في دورية «ساينس» واحدةً من أوسع الدراسات الرقمية لقياس انتشار الأخبار الصحيحة والزائفة؛ إذ خلص التحليل إلى أن الأخبار الزائفة تنتشر أسرع وأوسع وأعمق من الأخبار الموثوقة عبر فئات متعددة، وأن المحرك الرئيس لهذا الفارق هو السلوك البشري نفسه لا الحسابات الآلية وحدها، لأن المحتوى المضلل يميل إلى إثارة الدهشة والحداثة والغضب والخوف أكثر من الخبر الهادئ الدقيق. وتدعم مراجعة تشالديني وغولدستين (2004) حول التأثير الاجتماعي فهم سبب استسلام الأفراد للشائعات المكررة؛ إذ يدفع «الدليل الاجتماعي» وحس الانتماء إلى تصديق ما يتداوله كثيرون وإن لم يثبت سنده. وتبقى هذه النتائج تحليلية تصف أنماط الانتشار الجماعي ولا تفترض أن جميع المستخدمين يقعون في التضليل بالدرجة ذاتها.',
        bodyEn:
          'Vosoughi, Roy, and Aral (2018) published one of the largest empirical investigations comparing true and false news cascades online. Their analysis found that falsehoods diffused significantly farther, faster, and more broadly than verified reports across topics, driven primarily by human sharing rather than automated bots alone—because misleading claims trigger higher novelty, surprise, fear, and outrage than measured factual reporting. Research on social influence by Cialdini and Goldstein (2004) clarifies why repeated rumors gain unearned credibility: when people face uncertainty, seeing peers share a claim supplies powerful social proof aligned with the desire for belonging. Epistemically, these studies describe population-level information dynamics and remind readers to pause when content feels unusually alarming or urgent, without assuming every individual is equally susceptible.',
        citationIds: ['REF-P-118', 'REF-P-120'],
      },
      {
        key: 'practical_verification_habits',
        headingAr: 'عادات عملية للتحقق الشخصي وكبح دورة التضليل',
        headingEn: 'Practical Verification Habits to Interrupt Misinformation Loops',
        epistemicTag: 'I',
        bodyAr:
          'تقوم المناعة اليومية ضد الشائعات على تحويل الشك الرشيد والتريّث إلى خطوات تلقائية قبل الضغط على زر الإرسال. وأول هذه الخطوات التوقف اللحظي عند الأخبار التي تُشعل غضبًا مفاجئًا أو ذعرًا أو شماتة، فشدة الانفعال مؤشر عملي يستدعي الفحص لا الاستعجال. ثم يُرجع الخبر إلى مصدره الأول الرسمي أو الأكاديمي الموثق، وتُراجع التواريخ والسياقات الأصلية للصور والمقاطع، ويُبحث عما إذا كانت جهات مستقلة موثوقة قد أكدته أو فنّدته. وحين يثبت خطأ خبر سبق تداوله في مجموعة عائلية أو مهنية، يكون التصحيح الهادئ الواضح بالاعتذار وتثبيت المعلومة الصحيحة دون استعلاء أو سخرية أكثر فاعلية في بناء الثقة ومحو أثر الضرر الأول.',
        bodyEn:
          'Everyday resilience against rumors turns calm skepticism into a brief habit before tapping share. The first step is noticing intense emotional triggers—sudden outrage, panic, shock, or vindication—and treating them as signals to slow down rather than forward immediately. Next comes tracing the claim to its primary official, scientific, or named journalistic source, checking dates and original context for images or clips, and confirming whether independent credible outlets corroborate the story. Whenever a claim shared inside a family chat or workplace turns out wrong, posting a plain, respectful correction acknowledging the mistake—without mocking others who fell for it—rebuilds credibility and limits lasting confusion far better than quiet deletion alone.',
        bulletsAr: [
          'إيقاف إعادة النشر الفوري لكل رسالة تستدر الغضب أو الذعر أو تطلب الإرسال العاجل قبل التحقق.',
          'التثبت من المصدر الأول والتاريخ والسياق الأصلي للصور والمقاطع الصوتية والاقتباسات المنسوبة.',
          'عدم تحويل التحذير من الشائعة إلى إعادة نشر نصها المثير دون إرفاق التصحيح الصريح في المطلع.',
          'الاعتذار الهادئ وتثبيت التصحيح في نفس المجموعة التي جرى فيها تداول المعلومة الخاطئة.',
        ],
        bulletsEn: [
          'Pause before forwarding any message demanding urgent sharing or provoking sudden anger, fear, or triumphalism.',
          'Check the primary source, original publication date, and full context behind screenshots, audio clips, and attributed quotes.',
          'Avoid amplifying a rumor’s provocative headline when debunking it; place clear verified correction first.',
          'Issue calm, honest corrections in the exact group where an inaccurate claim circulated.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'civic_cost_of_rumors',
        headingAr: 'الكلفة الأخلاقية والاجتماعية للتهاون في نقل الأخبار',
        headingEn: 'The Civic and Moral Cost of Casual Forwarding',
        epistemicTag: 'I',
        bodyAr:
          'قد يظن المرء أن مشاركة منشور غير متأكد منه فعل بسيط لا يتجاوز ثوانٍ، لكن أثره التراكمي على الثقة العامة ثقيل وممتد. فالشائعات المتلاحقة تزرع مناخًا من الإعياء المعلوماتي يفقد معه المجتمع قدرته على التمييز بين الصحيح والزائف، فيتشكك الناس حتى في التحذيرات الصحية أو الإغاثية الصادقة حين يحتاجونها فعلًا. وفي المقابل، فإن التمسك بأمانة الكلمة — والرضا بأن يقال عنك إنك بطيء في النقل دقيق في الإسناد — يمثّل اليوم شكلًا راقيًا من أشكال المسؤولية المجتمعية، ويحمي الأسر والأفراد والمؤسسات من جراح يصعب محوها بمجرد اعتذار عابر بعد اتساع الانتشار.',
        bodyEn:
          'Forwarding an unchecked message can feel trivial in the moment, yet its cumulative toll on shared trust is weighty and enduring. Relentless rumor cycles breed information fatigue that dulls a community’s ability to tell truth from fabrication, eventually causing citizens to doubt genuine health, safety, or relief alerts when they matter most. Conversely, cultivating disciplined restraint—being content with a reputation for speaking slowly and verifying carefully—functions today as a high form of civic responsibility. It shields neighbors, families, and institutions from wounds that rarely vanish with a hurried apology once an alarming falsehood has circled the crowd.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن انتشار الخبر بين كثيرين أو إرساله من صديق حسن النية يثبت صحته تلقائيًا.',
      'إعفاء الناقل من المسؤولية بحجة إضافة عبارة «منقول» أو «الله أعلم بصحته» دون فحص.',
      'الظن بأن الحسابات الآلية وحدها مسؤولة عن رواج الشائعات وتضليل الرأي العام.',
    ],
    misconceptionsEn: [
      'Assuming wide circulation or receipt from a well-meaning friend validates an unverified claim.',
      'Thinking disclaimers like "forwarded" or "unconfirmed" excuse passing along potentially harmful falsehoods.',
      'Blaming automated bots exclusively while overlooking human novelty-seeking and emotional sharing.',
    ],
    faqsAr: [
      {
        q: 'ما أبسط اختبار قبل مشاركة خبر صادم عبر وسائل التواصل؟',
        a: 'اسأل ثلاثة أسئلة سريعة: من المصدر الأول الموثوق؟ هل الخبر حديث وفي سياقه الأصلي؟ وما الضرر المحتمل إذا تبين أنه غير صحيح؟ إذا تعذّرت الإجابة فالتوقف أولى.',
      },
      {
        q: 'هل تكفي عبارة «يُقال» أو «منقول كما وصلني» لإبراء الذمة؟',
        a: 'لا؛ فالأثر الاجتماعي وتضليل القارئ وإيذاء السمعة تقع حتى مع هذه العبارات، والتبين المطلوب يعني فحص الخبر أو ترك إذاعته عند غياب اليقين.',
      },
      {
        q: 'كيف أصحّح شائعة صدّقها أحد أفراد أسرتي دون شجار؟',
        a: 'ابدأ بتقدير حرصه على الفائدة أو الأمان، ثم اعرض المعلومة الموثقة بلغة هادئة ومختصرة من مصدر واضح دون استهزاء أو تسفيه، فالمناخ الآمن يسهل قبول التصحيح.',
      },
    ],
    faqsEn: [
      {
        q: 'What is the simplest quick test before sharing a startling post online?',
        a: 'Ask three questions: Who is the primary credible source? Are the date and context authentic? And what harm occurs if the story proves false? When any answer is missing, pause instead of sharing.',
      },
      {
        q: 'Do hedging phrases like "just forwarding" remove ethical responsibility?',
        a: 'No. Reputational damage, panic, and confusion still spread regardless of caveats; verification means checking the claim or withholding circulation when certainty is lacking.',
      },
      {
        q: 'How can I correct a rumor accepted by a relative without triggering an argument?',
        a: 'Acknowledge their concern for safety or care first, then share the verified clarification calmly with a clear source and zero ridicule so saving face remains easy.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-002', 'REF-T-005', 'REF-T-014', 'REF-P-118', 'REF-P-120', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 4. M08.B04.C01.S01.A04 — العنف (Violence) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B04.C01.S01.A04': {
    articleId: 'M08.B04.C01.S01.A04',
    lastRevisedAt: PHASE49_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة التاسعة والأربعين (الكتاب الرابع من المجلد الثامن: السلوك الاجتماعي). يحلل العنف الفردي والجماعي وآلياته النفسية والاجتماعية ومسارات الوقاية والحماية الآمنة ضمن تصنيف حساسية مرتفع، مع الإحالة لحدود الضوابط القانونية والشرعية وعدم تبرير الاعتداء.',
    editorialNoteEn:
      'Phase 49 new authoring (Volume VIII, Book 4: Social Behavior). Analyzes interpersonal and collective violence, psychological escalation pathways, and safe prevention and reporting norms under elevated sensitivity classification without excusing aggression.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_violence',
        headingAr: 'مفهوم العنف وأشكاله الفردية والجماعية والبنيوية',
        headingEn: 'Understanding Violence Across Interpersonal and Collective Levels',
        epistemicTag: 'I',
        bodyAr:
          'العنف هو الاستخدام المتعمد للقوة البدنية أو التهديد أو الإكراه النفسي أو المادي بما يوقع أذى فعليًا أو خطرًا جسيمًا بالنفس أو الجسد أو الكرامة أو الممتلكات أو السلم العام. ولا ينحصر العنف في الشجار الجسدي الظاهر وحده، بل يتخذ صورًا متعددة تتفاعل فيما بينها: العنف الجسدي، والعنف النفسي والتهديدي، والعنف اللفظي التحريضي، والعنف المنزلي، وعنف الشوارع والمجموعات المتناحرة، والعنف الرقمي الذي يمهد أحيانًا للأذى الواقعي بالتشهير والتحريض وتتبع الخصوصية. كما يتعين التمييز الدقيق بين الانفعال بالغضب بوصفه شعورًا بشريًا عابرًا يمكن ضبطه، وبين العنف بوصفه قرارًا سلوكيًا مرفوضًا يتعدى على حقوق الآخرين ولا يُبرَّر بالاستفزاز أو الضغوط أو الانتماء للجماعة.',
        bodyEn:
          'Violence refers to the intentional use of physical force, credible threat, or coercive harm that causes—or poses high risk of causing—bodily injury, psychological trauma, deprivation, or destruction of dignity and safety. It extends well beyond visible street fights into interconnected forms: physical assault, domestic abuse, coercive intimidation, incitement, factional retaliation, and digital harassment that escalates into real-world targeting. Clear conceptual hygiene also separates anger from violence: anger is a natural human emotion that can be recognized, calmed, and redirected constructively, whereas violence is a destructive behavioral choice violating another’s safety and rights—never excused by stress, provocation, wounded pride, or group loyalty.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_violence',
        headingAr: 'عصمة النفس البشرية وتحريم العدوان في القرآن والسنة',
        headingEn: 'Sanctity of Human Life and Prohibition of Aggression in Scripture',
        epistemicTag: 'Q',
        bodyAr:
          'تقف عصمة النفس الإنسانية ورفض الاعتداء في قلب المنظومة الأخلاقية للقرآن الكريم؛ فيقرر الله تعالى: ﴿مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا﴾ (سورة المائدة: 32)، ويضع القاعدة المحكمة: ﴿وَلَا تَعْتَدُوا ۚ إِنَّ اللَّهَ لَا يُحِبُّ الْمُعْتَدِينَ﴾ (سورة البقرة: 190). وفي السنة النبوية الصحيحة يكرس النبي صلى الله عليه وسلم مبدأ السلم العام وكف الأذى باللسان واليد معًا في الحديث المتفق عليه (صحيح البخاري: 10؛ وصحيح مسلم: 41)، كما يوجه إلى كبح جذوة الغضب وينهى عن حمل السلاح أو إشهاره ترويعًا للناس أو إثارة للفوضى، ويجعل الدفاع المشروع محكومًا بالضرورة والعدل والقانون لا بالانتقام الشخصي أو الاعتداء المتجاوز.',
        bodyEn:
          'The inviolability of human life stands at the center of Quranic moral order: "Whoever kills a soul unless for a soul or for corruption in the land, it is as if he had slain mankind entirely; and whoever saves one, it is as if he had saved mankind entirely" (Surah al-Maidah, 5:32). Surah al-Baqarah (2:190) states the universal boundary plainly: "Do not transgress; indeed, Allah does not like transgressors." Authentic Prophetic tradition cements civic non-violence through the mutually agreed teaching defining moral fidelity by safety from tongue and hand (Sahih al-Bukhari 10; Sahih Muslim 41), alongside strict prohibitions against intimidating others with weapons or unleashing rage without restraint. Lawful defense remains strictly bounded by necessity, proportionality, and impartial public justice—never personal vengeance.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_violence',
        headingAr: 'المقاصد الشرعية وتحليل العدوانية والعمران في التراث',
        headingEn: 'Classical Maqasid Reasoning on Aggression and Social Stability',
        epistemicTag: 'T',
        bodyAr:
          'يضع الشاطبي في «الموافقات» حفظ النفس وحفظ العقل والمال والعرض في صدارة الضرورات الكلية التي لا يقوم دين ولا دنيا مع اختلالها، وهو ما يجعل إقرار الأمان العام وكبح العنف واجبًا مقاصديًا يتقدم على كل مصلحة فئوية أو حمية قبلية. ويفسر ابن خلدون في «المقدمة» أثر الظلم والعنف المزمن في تقويض العمران البشري، إذ يذهب الشعور بالأمان وتنهار المبادرة والثقة وتتسع دائرة الثأر والفوضى. أما ابن مسكويه في «تهذيب الأخلاق» فيحلل القوة الغضبية باعتبارها طاقة نفسية تحتاج إلى تهذيب بالحكمة والعدل؛ فإن طغت بغير ميزان تحوّلت إلى تهوّر واعتداء مدمر، وإن قُوّمت صارت شجاعة منضبطة تحمي المظلوم ولا تتجاوز الحد.',
        bodyEn:
          'In his theory of universal legal objectives, al-Shatibi places safeguarding life, intellect, dignity, lineage, and property among the foundational necessities without which neither faith nor stable society endures—rendering prevention of violence a paramount collective duty overriding factional pride. Ibn Khaldun observes in his Prolegomena that persistent injustice and coercion hollow out civilization itself by erasing safety, civic initiative, and trust while sparking cycles of retaliation. Ibn Miskawayh approaches anger from the psychology of virtue, treating the spirited impulse as raw energy that demands governance by wisdom and fairness: left unbridled it deteriorates into reckless cruelty, whereas disciplined by justice it matures into steady courage defending the vulnerable without overreach.',
        citationIds: ['REF-T-003', 'REF-T-009', 'REF-T-014'],
      },
      {
        key: 'empirical_research_violence',
        headingAr: 'النماذج النفسية لتصاعد العدوان ونزع الصفة الإنسانية',
        headingEn: 'Empirical Models of Escalating Aggression and Dehumanization',
        epistemicTag: 'P',
        bodyAr:
          'يشرح النموذج العام للعدوان الذي طوّره أندرسون وبوشمان (2002) أن السلوك العنيف نادرًا ما ينبثق من سبب وحيد؛ بل ينشأ عن تفاعل عوامل فردية وسياقية ومواقف محفزة تمر عبر مسارات الإثارة الانفعالية والأفكار العدائية وتقدير الموقف قبل أن تتبلور في قرار عدواني أو في تراجع هادئ. وتبيّن مراجعة هاسلام (2006) التكاملية أن آليات «نزع الصفة الإنسانية» — سواء بتجريد الخصم من الرقي الأخلاقي أو بمعاملته كآلة بلا مشاعر — تُضعف الكوابح الوجدانية وتجعل التسامح مع القسوة والعنف الجماعي أسهل نفسيًا. كما تشير دراسات التأثير والمجموعات إلى أن الحشد المنفعل والغضب المتكرر قد يرفعان احتمالية التهور، لكنها دراسات تفسيرية وصفية لا ترفع المسؤولية الأخلاقية أو القانونية الفردية عن مرتكب العنف.',
        bodyEn:
          'The General Aggression Model synthesized by Anderson and Bushman (2002) explains that violent conduct rarely springs from a single cause. Instead, personal vulnerabilities and situational triggers interact through aroused emotion, hostile interpretation, and rapid appraisal before tipping toward restraint or impulsive aggression. Haslam’s integrative review (2006) demonstrates further how dehumanization—stripping targets of moral sensibility or reducing them to unfeeling objects—erodes internal empathic brakes and eases tolerance for cruelty and collective abuse. Empirical psychology thus illuminates escalation pathways and warning signs before harm erupts; crucially, descriptive models explain risk dynamics without diminishing personal moral responsibility or legal accountability for choosing violence.',
        citationIds: ['REF-P-107', 'REF-P-114'],
      },
      {
        key: 'practical_prevention_safety',
        headingAr: 'مبادئ الوقاية والتهدئة ومسارات الحماية الآمنة',
        headingEn: 'De-Escalation, Prevention, and Safe Protection Principles',
        epistemicTag: 'I',
        bodyAr:
          'ترتكز الوقاية العملية من العنف على ثلاث طبقات مترابطة: الضبط المبكر للغضب الشخصي عبر الانسحاب المؤقت والتهدئة الجسدية وتأجيل القرارات الحاسمة، وبناء ثقافة حوارية داخل الأسرة والمؤسسات ترفض التهديد والتحقير كوسيلة لفرض الطاعة، ثم تفعيل مسارات الحماية الرسمية عند وجود خطر فعلي أو متكرر. ومن الأمانة المنهجية التأكيد على أن الوساطة غير الرسمية أو الدعوة إلى «المسامحة الفورية» غير آمنة إطلاقًا في مواقف العنف الفعلي أو التهديد بالقتل أو الإيذاء المستمر؛ فالأولوية القصوى هنا هي حفظ النفس واللجوء فورًا إلى الجهات الأمنية والطبية والقانونية المختصة المعتمدة في بلد المتضرر، وتوثيق الإصابات والتهديدات بأمان دون مواجهة منفردة ترفع مستوى الخطر.',
        bodyEn:
          'Practical violence prevention operates across three reinforcing layers: early personal anger regulation through brief cooling pauses and delayed reactions, family and institutional norms that forbid intimidation as a tool of authority, and clear official protection pathways whenever credible danger exists. Honesty and safety require an unmistakable boundary: informal mediation or urging quick forgiveness is unsafe amid active physical violence, credible threats, or recurring abuse. In situations of real danger, immediate physical safety takes absolute priority—disengaging from lone confrontation, preserving factual documentation safely, and contacting lawful emergency, medical, and protective services available locally rather than keeping serious risk hidden.',
        bulletsAr: [
          'إيقاف التفاعل المتصاعد والابتعاد المكاني المؤقت فور ظهور إشارات التهديد أو فقدان ضبط الانفعال.',
          'رفض تطبيع الضرب أو الإهانة الجسدية داخل الأسرة أو المدرسة أو مكان العمل تحت أي مبرر تربوي أو عاطفي.',
          'تقديم السلامة الجسدية وطلب الحماية الطبية والأمنية والقانونية الرسمية على أي وساطة غير آمنة.',
          'الامتناع عن مشاركة مقاطع العنف والتحريض التي توسع دائرة الصدمة وتشرعن التقليد والتشفي.',
        ],
        bulletsEn: [
          'Step away from escalating confrontations as soon as threats, raised intimidation, or loss of control appear.',
          'Reject normalizing hitting or physical humiliation in homes, schools, or workplaces under any pretext.',
          'Prioritize immediate safety and lawful medical, protective, or legal services over unsafe informal mediation.',
          'Refuse to circulate violent clips or inciting posts that spread trauma and normalize copycat aggression.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'rebuilding_peaceful_norms',
        headingAr: 'تفكيك خطاب العنف وإعادة بناء الطمأنينة المجتمعية',
        headingEn: 'Dismantling Cultures of Violence and Rebuilding Civic Peace',
        epistemicTag: 'I',
        bodyAr:
          'لا تنجح المجتمعات في تقليص العنف بالقوة الرادعة وحدها، بل بإغلاق المنابع الثقافية والاجتماعية التي تغذيه: كتمجيد الانتقام الشخصي في القصص اليومية، وازدراء الحلول الهادئة بوصفها ضعفًا، والسكوت عن إذلال الفئات الأضعف، وحرمان الناس من الشعور بالإنصاف والوصول العادل للعدالة. وحين تتكامل عدالة القانون مع تربية عاطفية سليمة تعلّم الصغار والكبار التعبير بالكلام عن الغضب والحدود وطلب العون عند العجز، يتراجع إغراء العنف تدريجيًا. كما يؤدي دور المدارس وبيئات العمل والمساجد والمؤسسات المحلية في نشر لغة التهدئة والاعتراف بالكرامة الإنسانية المتساوية إلى تضييق دائرة التحريض المبكر قبل أن يتفاقم إلى اعتداء، فتستعيد الجماعة قناعتها الراسخة بأن القوة النبيلة هي التي تحمي الحياة وتخفض التوتر وتُفسح مكانًا للعدل والرحمة في آنٍ واحد.',
        bodyEn:
          'Deterrence alone rarely eliminates violence unless communities also close the cultural pipelines feeding it: romanticizing personal vengeance, mocking calm de-escalation as weakness, overlooking cruelty toward vulnerable groups, and allowing people to lose faith in impartial justice. When reliable legal accountability pairs with emotional education teaching children and adults alike to name frustration, set firm boundaries, and seek help before exploding, violence steadily loses its perceived utility. Schools, workplaces, places of worship, and local associations further strengthen safety by reinforcing steady conflict-resolution habits and refusing to treat humiliation as ordinary humor. A healthy society measures real strength not by who frightens the room most loudly, but by who protects life, lowers tension, and keeps justice and mercy standing together.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن العنف يقتصر على الضرب الجسدي ولا يشمل التهديد المرهق والإكراه والإيذاء النفسي.',
      'تبرير الاعتداء برد فعل غاضب أو باستفزاز لفظي أو بحماية «الكرامة» خارج نطاق القانون.',
      'ظن بعض الأسر أن إخفاء العنف المتكرر والاكتفاء بالوساطة الداخلية الهادئة يحمي استقرار البيت.',
    ],
    misconceptionsEn: [
      'Assuming violence only counts when physical injury occurs, overlooking coercion, credible threats, and terrorizing control.',
      'Excusing assault as an unavoidable reaction to anger, verbal provocation, or wounded personal pride.',
      'Believing concealing ongoing abuse behind quiet family mediation preserves real safety or stability.',
    ],
    faqsAr: [
      {
        q: 'هل يفرّق المنهج الأخلاقي بين الغضب والعنف؟',
        a: 'نعم؛ الغضب انفعال بشري طبيعي يمكن إدارته وتعبيره بوضوح وحدود محترمة، بينما العنف سلوك إيذائي مرفوض يختار فيه الفاعل التعدي على سلامة غيره.',
      },
      {
        q: 'هل تصح الوساطة الشخصية في حالات العنف الأسري أو التهديد الفعلي؟',
        a: 'لا؛ فالأولوية في وجود خطر بدني أو تهديد متكرر هي السلامة الفورية واللجوء للجهات القانونية والطبية والحمائية المختصة المعتمدة، وليس الضغط للبقاء أو الصلح القسري.',
      },
      {
        q: 'لماذا يهم الامتناع عن إعادة نشر مقاطع العنف في شبكات التواصل؟',
        a: 'لأن تداول المقاطع العنيفة ينشر التوتر والصدمة ويُفقد المشاهد حساسيته تجاه الأذى، كما يكرّس منطق التشهير وقد يشجع على تقليد السلوك العدواني.',
      },
    ],
    faqsEn: [
      {
        q: 'Is anger the same thing as violence?',
        a: 'No. Anger is a normal human signal that can be calmed and voiced constructively, whereas violence is a harmful action violating another person’s safety, autonomy, or dignity.',
      },
      {
        q: 'Is informal mediation safe when active physical violence or threats exist?',
        a: 'No. When credible danger or recurring violence exists, immediate safety and authorized protective, medical, and legal reporting channels take strict priority over informal reconciliation.',
      },
      {
        q: 'Why does refusing to reshare violent videos matter socially?',
        a: 'Circulating violent footage intensifies public distress, desensitizes viewers to suffering, compounds harm to victims, and can amplify copycat aggression or vengeance.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-009', 'REF-T-014', 'REF-P-107', 'REF-P-114', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 5. M08.B04.C01.S01.A05 — التمييز (Discrimination) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B04.C01.S01.A05': {
    articleId: 'M08.B04.C01.S01.A05',
    lastRevisedAt: PHASE49_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة التاسعة والأربعين (الكتاب الرابع من المجلد الثامن: السلوك الاجتماعي). يتناول التمييز غير العادل في الحقوق والفرص والمعاملة على أساس العرق أو الجنس أو الدين أو الأصل أو الإعاقة أو الوضع الاجتماعي ضمن حساسية مرتفعة.',
    editorialNoteEn:
      'Phase 49 new authoring (Volume VIII, Book 4: Social Behavior). Addresses unfair discrimination in rights, opportunities, and treatment based on race, sex, religion, origin, disability, or socioeconomic standing under elevated sensitivity.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_discrimination',
        headingAr: 'التفريق بين التمييز الظالم والمعايير العادلة المبنية على الكفاءة',
        headingEn: 'Distinguishing Unfair Discrimination from Fair Merit-Based Standards',
        epistemicTag: 'I',
        bodyAr:
          'التمييز الظالم هو التفرقة غير المبررة في الحقوق أو الفرص أو المعاملة أو الوصول إلى الخدمات الأساسية على أساس سمات هوية لا علاقة لها بالأهلية أو العدالة، مثل اللون أو العرق أو الأصل الوطني أو الجنس أو الدين أو الإعاقة أو الوضع المادي. ويقتضي التحليل الأخلاقي والقانوني الدقيق عدم الخلط بين التمييز المذموم وبين التفاضل المشروع القائم على الكفاءة والمؤهلات والأداء أو التمييز الإيجابي المؤقت لتمكين فئات مهمشة وذوي الإعاقة من تكافؤ الفرص الفعلي. كما يتخذ التمييز وجهين مترابطين: وجه مباشر صريح يتبدى في المنع أو الإقصاء أو الإهانة، ووجه غير مباشر يتخفّى داخل معايير وشروط شكلية يبدو ظاهرها محايدًا لكنها تُقصي عمليًا فئات بعينها بصورة متكررة وممنهجة.',
        bodyEn:
          'Unfair discrimination occurs when people receive unequal rights, opportunities, services, or respect based on identity traits unrelated to merit or justice—such as race, skin color, national origin, sex, religion, disability, or socioeconomic background. Precision requires distinguishing unjust discrimination from legitimate differentiation grounded in verified skill, qualification, or performance, as well as fair accommodations enabling people with disabilities to participate on equal footing. It also operates through two interlocking layers: overt exclusion or derogatory treatment, and indirect structural practices where seemingly neutral rules repeatedly block specific groups from fair access to education, work, housing, or civic participation.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_discrimination',
        headingAr: 'وحدة الأصل الإنساني ومعيار العدل والمساواة في القرآن والسنة',
        headingEn: 'Shared Human Origin and Universal Equity in Quran and Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يهدم القرآن الكريم أسس التفاضل العنصري والطبقي من جذورها في قوله تعالى: ﴿يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾ (سورة الحجرات: 13)، ويكرّم الإنسان بوصفه إنسانًا في قوله: ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ﴾ (سورة الإسراء: 70). كما يأمر القرآن بالعدل المطلق حتى مع المبغضين والمخالفين في سورة المائدة (5:8) ألا يحملنا شنآن قوم على ترك العدل. وفي السنة النبوية الصحيحة ينصّ النبي صلى الله عليه وسلم على أن التقوى والعمل الصالح وحدهما ميزان الكرامة الأخلاقية عند الله، وليس اللون أو النسب أو الحسب، ويحذر بشدة من الظلم وتعدي الحدود؛ إذ إن «الظُّلْمَ ظُلُمَاتٌ يَوْمَ الْقِيَامَةِ» (صحيح البخاري: 2447؛ وصحيح مسلم: 2579)، بما يؤكد أن إقصاء الناس لصفاتهم الفطرية أو أصولهم اعتداء على أصل العدل.',
        bodyEn:
          'The Quran dismantles racial, tribal, and status hierarchies at their root: "O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another. Indeed, the most noble of you in the sight of Allah is the most righteous of you" (Surah al-Hujurat, 49:13), affirming universal dignity for all children of Adam (Surah al-Isra, 17:70). Surah al-Maidah (5:8) likewise forbids letting hostility toward any group deflect believers from impartial justice. Authentic Prophetic tradition echoes this egalitarian ethic and warns plainly against all inequity: "Injustice will be layers of darkness on the Day of Resurrection" (Sahih al-Bukhari 2447; Sahih Muslim 2579). Judging human worth by birth, skin color, or background violates the moral core of revealed justice.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_discrimination',
        headingAr: 'رؤية الفلاسفة والفقهاء للعدل والمساواة والكرامة العامة',
        headingEn: 'Classical Thought on Impartial Justice and Civic Fairness',
        epistemicTag: 'T',
        bodyAr:
          'يُبرز الشاطبي في «الموافقات» أن قواعد الشريعة جاءت كلية عامة تحكم بالعدل على الجميع دون محاباة لطبقة أو نسب أو جاه، لأن الاستثناء القائم على الهوى يفسد نظام المصلحة العامة. ويوضح ابن خلدون في «المقدمة» كيف يؤدي الاحتكار الطبقي والتفاوت التعسفي في الحقوق إلى تفكك العصبية العمرانية وإضعاف ولاء المحرومين للكيان الاجتماعي، في حين يرتبط الاستقرار والازدهار بحفظ الحقوق وتكافؤ الحماية للجميع. كما يربط ابن حزم في «الأخلاق والسير» ازدراء الناس بأنسابهم أو فقرهم أو ألوانهم بقصور الفهم وسوء الخلق، مؤكدًا أن الإنسان لا يُمدح ولا يُذم إلا بما كسبه بعقله وعمله لا بما وُلد عليه دون اختيار.',
        bodyEn:
          'Classical legal and social thinkers consistently equate durable society with impartial rules free of favoritism. Al-Shatibi frames justice as a universal objective binding across classes and lineages, noting that arbitrary exceptions collapse public welfare. Ibn Khaldun diagnoses how entrenched inequity and discriminatory access hollow out civic solidarity and invite instability, whereas fair protection strengthens shared loyalty. Ibn Hazm attacks pride of lineage, wealth, or appearance with stark simplicity in his treatise on ethics, pointing out that human beings deserve praise or blame only for chosen character and conduct—never for accidental circumstances of birth.',
        citationIds: ['REF-T-004', 'REF-T-009', 'REF-T-014'],
      },
      {
        key: 'empirical_research_discrimination',
        headingAr: 'الأثر الصحي والنفسي الموثق للتعرض للتمييز المزمن',
        headingEn: 'Documented Health and Mental Health Toll of Discrimination',
        epistemicTag: 'P',
        bodyAr:
          'يقدّم التحليل التلوي الواسع الذي أنجزه باراديس وزملاؤه (2015) لمئات الدراسات الميدانية دليلًا متينًا على أن التعرض المتكرر للتمييز العنصري يرتبط بارتفاع واضح في مؤشرات الضيق النفسي والاكتئاب والقلق وتراجع الصحة النفسية العامة، كما يرتبط بدرجة أقل حجمًا لكنها مهمة إحصائيًا بآثار سلبية في الصحة الجسدية عبر مسارات الإجهاد المزمن وتراجع الوصول العادل للخدمات. وتضيف أبحاث كولكيت وزملائه (2001) حول العدالة التنظيمية أن شعور العاملين بإنصاف الإجراءات والفرص والاحترام التفاعلي يرتبط بزيادة الرضا والالتزام وانخفاض السلوكيات المنسحبة، بينما يغذي التمييز غير العادل مشاعر الاغتراب وفقدان الثقة بالمؤسسة. وتوضح هذه النتائج ارتباطات إحصائية راسخة دون إلغاء أثر العوامل المساندة والصلابة الشخصية.',
        bodyEn:
          'The comprehensive systematic review and meta-analysis by Paradies and colleagues (2015) synthesized hundreds of empirical studies showing that perceived racial discrimination is consistently linked to poorer mental health—including heightened psychological distress, depression, and anxiety—alongside smaller yet statistically meaningful associations with adverse physical health through chronic stress pathways and unequal access to care. In organizational settings, Colquitt and colleagues’ meta-analysis (2001) demonstrates that procedural fairness, equitable rewards, and respectful treatment strongly foster trust, commitment, and cooperation, whereas perceived inequity drives withdrawal and alienation. Together these findings quantify the real human cost of bias across lives and institutions, describing reliable population associations rather than deterministic outcomes for any single person.',
        citationIds: ['REF-P-119', 'REF-P-104'],
      },
      {
        key: 'practical_anti_discrimination',
        headingAr: 'آليات الحد من التمييز في التوظيف والتعليم والفضاء العام',
        headingEn: 'Practical Safeguards Against Discrimination at Work and in Schools',
        epistemicTag: 'I',
        bodyAr:
          'مكافحة التمييز لا تكفي فيها النوايا الحسنة أو الشعارات الإعلانية؛ بل تتطلب تصميم إجراءات واضحة قابلة للمساءلة تقلل أثر التحيز البشري غير الواعي والمتعمد معًا. في التوظيف والترقية والتقييم الدراسي تساعد المعايير المكتوبة مسبقًا ومراجعة الطلبات بإنصاف وتنويع لجان القرار على حماية الكفاءة الحقيقية. وفي الخدمات العامة ينبغي إتاحة الترتيبات الميسّرة لذوي الإعاقة وضمان لغة محترمة لكل مراجع بغض النظر عن مظهره أو لهجته أو قدرته المالية. وعلى مستوى الفرد اليومي، يبدأ التصحيح بفحص الانطباعات المسبقة التي يتبناها المرء تجاه مجموعات معينة، والاعتراض الهادئ الحازم على النكات العنصرية أو الإقصائية، ودعم حق المتضرر في اللجوء إلى القنوات القانونية والإدارية المختصة لحماية حقوقه.',
        bodyEn:
          'Reducing discrimination demands accountable procedures rather than mere goodwill statements, because unspoken assumptions easily bias rushed judgments. In hiring, promotions, and grading, pre-written objective criteria, structured evaluations, and diverse review panels protect real merit far more reliably than informal impressions. In public and educational spaces, reasonable accommodations for people with disabilities and respectful service regardless of accent, attire, or income translate equality into daily experience. Individually, change starts with honestly auditing inherited stereotypes about unfamiliar groups, refusing to endorse mocking jokes or exclusionary generalizations, and backing affected people’s access to fair administrative or legal grievance channels when rights are violated.',
        bulletsAr: [
          'اعتماد معايير مكتوبة وواضحة ومحايدة للتوظيف والتقييم والتوزيع العادل للفرص.',
          'توفير الترتيبات التيسيرية اللازمة لتمكين ذوي الإعاقة والفئات الأقل حظًا من المشاركة الكاملة.',
          'فحص التحيزات الشخصية الخفية والمواقف المبنية على اللون أو اللهجة أو الخلفية الاجتماعية.',
          'دعم قنوات تظلم مستقلة وعادلة تحمي حقوق المتضرر من التمييز ومن الانتقام الإداري.',
        ],
        bulletsEn: [
          'Use written, transparent, job- or learning-relevant criteria for hiring, grading, and advancement.',
          'Provide practical accommodations enabling people with disabilities and marginalized groups to participate equitably.',
          'Examine personal implicit assumptions triggered by appearance, accent, origin, or background.',
          'Maintain independent, accessible grievance channels that protect complainants against retaliation.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'cost_of_discrimination_society',
        headingAr: 'الثمن الاقتصادي والروحي لإقصاء الكفاءات الإنسانية',
        headingEn: 'The Moral and Civic Cost of Excluding Human Talent',
        epistemicTag: 'I',
        bodyAr:
          'لا يضر التمييز الفئات المهمشة وحدها، بل يستنزف المجتمع كله معنويًا واقتصاديًا؛ إذ يُحرم العمل العام من عقول مبدعة وطاقات مخلصة بسبب حواجز شكلية لا علاقة لها بالعطاء، ويتآكل الإحساس بالمواطنة الجامعة كلما شعر جزء من الناس بأن القواعد تطبق بكيلين. ومن المنظور الإيماني والإنساني المتكامل، يختبر العدل الحقيقي حين يمتلك المرء سلطة القرار والاختيار؛ ففي تلك اللحظة يتضح إن كان يؤمن بكرامة بني آدم فعلًا أم يرفعها شعارًا فقط. وبناء مؤسسات ومجتمعات تقوم على الإنصاف وتكافؤ الفرص يمنح الجميع أمانًا نفسيًا وترابطًا أعمق ويحقق المقصد الأسمى في جعل التنوع بابًا للتعارف والتكامل لا ساحة للاستعلاء والإقصاء.',
        bodyEn:
          'Discrimination harms far more than those directly excluded; it taxes an entire society morally and economically. Public life forfeits capable minds and dedicated citizens behind irrelevant barriers, while shared trust withers whenever communities sense double standards governing the same rules. From an integrated ethical vantage point, real fairness is tested precisely when a person holds discretionary power—hiring, grading, mediating, or allocating resources—because authority reveals whether equal human dignity is lived conviction or convenient slogan. Institutions grounded in equity deepen psychological safety, unlock broader talent, and honor the founding vision that human diversity exists for mutual acquaintance and cooperation rather than hierarchy and exclusion.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين المساواة في الكرامة والحقوق وبين التطابق الكامل الذي ينكر الفروق في الجهد والكفاءة.',
      'الاعتقاد بأن التمييز غير موجود ما لم تصاحبه ألفاظ عنصرية صريحة أو نوايا عدائية معلنة.',
      'ظن بعض الأفراد أن الترتيبات الميسّرة لذوي الإعاقة تمثل محاباة غير عادلة للآخرين.',
    ],
    misconceptionsEn: [
      'Confusing equal dignity and fair rights with ignoring genuine differences in effort, qualification, or merit.',
      'Assuming discrimination vanishes unless accompanied by explicit slurs or consciously hostile intent.',
      'Mistaking reasonable accessibility accommodations for unfair favoritism rather than equal opportunity.',
    ],
    faqsAr: [
      {
        q: 'ما الفرق بين التمييز المذموم والتمييز المبني على الكفاءة؟',
        a: 'التفاضل بالكفاءة يعتمد على مهارات وأعمال قابلة للقياس ومرتبطة بطبيعة الدور، بينما يقصي التمييز الظالم الشخص بسبب هويته أو أصله أو سمات لا دخل لها بقدرته على الأداء.',
      },
      {
        q: 'كيف يتصرف المسؤول إذا لاحظ تحيزًا غير مقصود في إجراءات مؤسسته؟',
        a: 'يراجع البيانات والأنماط الفعلية بهدوء، ويستبدل الأحكام الانطباعية بمعايير مكتوبة موحدة، ويتلقى تغذية راجعة صادقة من الفئات المتأثرة لإصلاح الخلل البنيوي.',
      },
      {
        q: 'هل يثبت العلم أن للتمييز أثرًا على الصحة النفسية فعلًا؟',
        a: 'نعم؛ إذ توثق التحليلات التلوية الواسعة ارتباط التعرض للتمييز المزمن بزيادة الضيق النفسي والقلق والاكتئاب وتراجع الصحة العامة عبر الإجهاد المستمر.',
      },
    ],
    faqsEn: [
      {
        q: 'How does unfair discrimination differ from merit-based selection?',
        a: 'Merit-based selection evaluates transparent, role-relevant skills and performance, whereas unfair discrimination excludes individuals based on identity traits unrelated to capability or fairness.',
      },
      {
        q: 'What should a leader do upon spotting unintended bias in workplace procedures?',
        a: 'Audit real outcomes calmly, replace vague subjective judgments with standardized written criteria, and listen carefully to affected groups to correct structural barriers.',
      },
      {
        q: 'Does empirical research confirm psychological tolls from chronic discrimination?',
        a: 'Yes. Large meta-analyses consistently link ongoing exposure to discrimination with elevated distress, anxiety, depression, and broader chronic stress-related health inequities.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-004', 'REF-T-009', 'REF-T-014', 'REF-P-104', 'REF-P-119', 'REF-I-001'],
  },
};
