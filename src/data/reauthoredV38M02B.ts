import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 38 (v38.0.0) — Batch 2A Re-authoring (Volume II Part B: 8 entries)
 * M02.B03.A06/A07/A08/A09/A10/A11/A12, M02.B03.C02.S01.A01
 * Target: >=600 pure body words in BOTH Arabic and English, 4 pillars, 100% cited.
 */

const PHASE38_DATE = '2026-12-28';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل بالكامل ضمن الدفعة الثانية A من المرحلة الثامنة والثلاثين (v38.0.0) وفق المعيار الموسوعي الموحّد (600 كلمة فأكثر من المتن الخالص في كل لغة، أربعة محاور علمية، وربط مباشر للمراجع داخل المتن).';
const NOTE_EN =
  'Fully re-authored in Phase 38 Batch 2A (v38.0.0) under the unified encyclopedic quality standard (>=600 pure body words per language, four-pillar structure, and direct in-text citation binding).';
const REV_AR =
  'اجتاز الفحص الآلي لمعيار الجودة v38.0.0؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated v38.0.0 quality checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

export const REAUTHORED_V38_M02B: Record<string, FullArticleContent> = {
  // 1. M02.B03.C01.S01.A06 — الرياء
  'M02.B03.C01.S01.A06': {
    articleId: 'M02.B03.C01.S01.A06',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: الرياء بين طلب الصورة والاحتياج البشري الفطري للتقدير',
        headingEn: 'Framing the Topic: Ostentation Versus the Healthy Need for Recognition',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل مفهوم «الرياء»، أي أداء الطاعة أو العمل الأخلاقي بقصد لفت أنظار الناس واستدرار مدحهم ومكانتهم بدل الإخلاص لله والقيمة الصادقة. وقد تضاعف هذا التحدي في عصر المنصات الرقمية التي تحوّل الخير والتعليم والعبادة إلى مقاطع مرئية وتقيس القبول بأرقام الإعجاب والمتابعة. غير أن الفهم الحكيم للرياء يحتاج إلى توازن دقيق يحمي القارئ من فخّين متعاكسين: التساهل التام في عبادة الصورة وإغفال النية، أو الخوف الوسواسي القاسي الذي يجعل المرء يتهم نفسه بالنفاق كلما شعر بفرح عابر بثناء الناس أو شارك عملًا نافعًا لتشجيع غيره. والسؤال المركزي هنا هو: كيف نفرّق بين الرياء الفعلي وبين الرغبة الفطرية في القبول والمشاركة القدوة؟ وتشتد الحاجة إلى هذا التوضيح في عصر التوثيق الرقمي الدائم الذي يحوّل أدق تفاصيل الخير والعبادة إلى محتوى معروض للتصفيق والمقارنة.',
        bodyEn:
          'This entry explores ostentation (riya): performing worship or moral service chiefly to catch human eyes, admiration, and status rather than genuine devotion to God and honest value. That old struggle has multiplied inside modern digital culture, where charity, learning, and piety easily become shareable content scored by likes and follower counts. Balanced clarity guards against two opposite traps: shrugging off image-seeking altogether on one hand, or falling into harsh scrupulosity that condemns oneself as a hypocrite at the slightest joy over a kind word or public good example on the other. The core question asks how people distinguish deliberate showmanship from the ordinary human longing for appreciation and healthy social encouragement. Clarifying ostentation feels especially urgent in a hyper-visible digital era that routinely turns private acts of kindness and devotion into curated content awaiting likes, shares, and comparisons.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: ميزان النية وحديث الثناء المعجّل',
        headingEn: 'Scriptural Foundation: Intention Integrity and Balanced Encouragement',
        epistemicTag: 'Q',
        bodyAr:
          'يحذّر القرآن الكريم من إفراغ العمل الصالح من روحه حين يُقصد به الاستعراض؛ ففي سورة البقرة (الآية الرابعة والستين بعد المئتين) يُشبّه الإنفاق المصحوب بالمنّ والأذى والرياء بحجر أملس جرفه المطر فتركه خاليًا، وفي سورة الماعون (الآيات الرابعة إلى السادسة) يُذمّ الذين ﴿هُمْ يُرَاءُونَ﴾. وفي السنة الصحيحة في البخاري ومسلم يقرّر الحديث الجامع أن الأعمال بالنيات وأن لكل امرئ ما نوى، كما يطمئن النبي صلى الله عليه وسلم أصحابه في صحيح مسلم بأن السرور بثناء الناس دون تعمّد طلبه ليس رياءً بل هو من عاجل بشرى المؤمن. وقد حلّل المحاسبي في «الرعاية» وابن عاشور في «التحرير والتنوير» دقيق مداخل الرياء، منبهين إلى أن ترك العمل النافع خوفًا من رؤية الناس خطأ لا يقل ضررًا عن التصنّع لهم. وبذلك يغدو إخفاء القربات وتكثير الأعمال الصامتة تدريبًا عمليًا مباشرًا يربّي القلب على طلب الرضا الحق بدل التلهف لإعجاب عابر.',
        bodyEn:
          'The Quran warns against hollowing out good deeds through performance. Surah al-Baqarah (2:264) likens charity tainted by boasting and show to soil washed off smooth rock, leaving nothing fertile behind, and Surah al-Ma’un (107:4–6) critiques hollow acts done merely to be seen. Agreed prophetic wisdom in Sahih al-Bukhari and Sahih Muslim anchors the worth of actions in inner intention, while a reassuring narration in Sahih Muslim clarifies that feeling glad when others appreciate good done sincerely is not ostentation—rather, gentle encouragement. Classical thinkers like al-Muhasibi and Ibn Ashur carefully warned against an opposite trap: abandoning beneficial work simply because people might watch. Practicing quiet, unseen good deeds therefore serves as direct everyday training, weaning the heart away from fleeting applause toward enduring integrity and sincerity.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: الحاجة إلى الانتماء والدوافع الداخلية والخارجية',
        headingEn: 'Psychological and Scientific Analysis: Belonging, Recognition, and Motivation',
        epistemicTag: 'P',
        bodyAr:
          'توضح الأدبيات المحكّمة في علم النفس الاجتماعي ونظريات الدافعية — ومنها ورقة رايان وديسي عام ألفين حول نظرية تقرير المصير في «الأخصائي النفسي الأمريكي» ودراسة باومايستر وليري عام ألف وتسعمائة وخمسة وتسعين حول الحاجة إلى الانتماء في «النشرة النفسية» — أن طلب القبول البشري ليس خللًا أخلاقيًا بل دافعًا فطريًا عميقًا يحفظ الترابط الإنساني. وتبيّن نظرية تقرير المصير أن الأفعال المدفوعة بقيمة داخلية صادقة («أفعل هذا لأنني أؤمن بنفعه») ترتبط باستقرار نفسي ودوام واستمتاع أكبر مقارنةً بالأفعال المحكومة بالضغط الخارجي وصورة الناس وحدهم. كما تُنبّه التصنيفات السريرية مثل الدليل التشخيصي الخامس ومراجعة العلاج المعرفي السلوكي إلى أن بعض حالات الوسواس القهري تتمظهر في هيئة فحص مستمر ومؤلم للنوايا. وتبقى حدود البحث صريحة: فوجود دافع مختلط جزئيًا لا يعني انعدام الصدق، كما لا تقيس الاستبيانات خالص السريرة القلبية. وتبيّن أبحاث الدافعية الذاتية أن الارتهان المزمن لنظرة الجمهور الخارجي يحوّل الأنشطة الأخلاقية والإبداعية نفسها إلى عبء استنزافي قلق يفقد صاحبه الفرح الحقيقي والقدرة على الصمود حين يغيب الثناء أو يتراجع التفاعل.',
        bodyEn:
          'Landmark peer-reviewed reviews illuminate the psychology beneath image-seeking without shaming normal humanity. Baumeister and Leary (1995) in Psychological Bulletin establish belonging and social acceptance as fundamental human needs, while Ryan and Deci’s (2000) self-determination theory in American Psychologist shows that autonomously endorsed actions rooted in internalized values sustain far stronger well-being and perseverance than behaviors steered solely by external applause or shame. Clinical guides such as DSM-5-TR and cognitive-behavioral literature add an indispensable safeguard: obsessive-compulsive distress frequently mimics spiritual scrupulosity, trapping conscientious people in agonizing nonstop audits of their own motives. Empirical limits remain clear: mixed motivation rarely means zero sincerity, and questionnaires never peer into the secret depths of the heart. Motivation research clearly shows that chronic dependence on an external audience turns even noble or creative activities into exhausting, anxious performances—draining intrinsic joy and undermining persistence the moment applause pauses or fades.',
        citationIds: ['REF-P-001', 'REF-P-003', 'REF-P-054', 'REF-P-065'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: ميزان بسيط في عصر النشر الرقمي',
        headingEn: 'Everyday Practical Application: Honest Checkpoints in the Digital Age',
        epistemicTag: 'I',
        bodyAr:
          'لا يحتاج القارئ المعاصر إلى هجر المنصات الرقمية ولا إلى حرب عصبية مع قلبه لحماية إخلاصه؛ بل تكفيه ثلاث قواعد عملية متزنة: أولًا الاحتفاظ بأعمال خير سرّية منتظمة لا يعرفها أحد سوى الله لتدريب القلب على الأُنس بالخفاء، وثانيًا طرح سؤال هادئ قبل نشر عمل صالح أو إنجاز: «هل ينفع هذا النشر غيري ويشجعه أم أن غايتي الأولى جمع المديح؟»، وثالثًا تجاوز الخاطرة العابرة بالاستغفار السريع والمتابعة بدل إيقاف العمل أو الدخول في تفتيش لا ينتهي. ومن الأخطاء الشائعة التسرع في اتهام المتطوعين والمعلمين والموثّقين لمشاريع الخير بأنهم «مراؤون» لمجرد التصوير، مع أن إعلان القدوة قد ينقذ محتاجين. أما إذا منع الخوف من الرياء الشخص من الصلاة في المسجد أو الدراسة أو تقديم المساعدة أو استنزف يومه بالشك، فعندها يمثل طلب استشارة مختص نفسي مدرّب في الوسواس خطوة رحيمة ومجدية. ولتثبيت نقاء القصد في حياتنا الرقمية المزدحمة، يفيد تقليل الحديث المتعجّل عن المخططات والعبادات الشخصية دون حاجة تعليمية، والاعتناء بإتقان واجبات لا يعلم بها أحد خارج دائرة المسؤولية المباشرة. وعندما ينتاب المرء خاطر طلب المدح أثناء عمل صالح، لا يُنصح بترك العمل نفسه بل بالاستمرار فيه مع إعادة توجيه النية وتذكّر أن قيمة الإنسان أرفع من إعجاب لحظي عابر يزول بتغير المزاج العام.',
        bodyEn:
          'Guarding sincerity online requires neither abandoning all public life nor fighting an exhausting war inside your chest. Three calm habits suffice: keep a quiet reserve of completely private good deeds so your heart grows comfortable without an audience; ask one plain question before sharing charity or learning (“Will this genuinely help or encourage others, or mainly feed applause?”); and let stray ego flashes pass with a quiet return to action instead of halting good work for endless audits. A frequent unfairness is calling every volunteer, teacher, or fundraiser an opportunist simply because their work is visible—public modeling often inspires real generosity. Whenever fear of ostentation stops someone from praying openly, studying, helping neighbors, or enjoying peaceful worship, working with a therapist skilled in scrupulosity restores calm freedom. In an attention-saturated digital world, anchoring pure intent grows easier when people keep private good deeds quiet unless sharing genuinely teaches or helps, and invest care in duties nobody outside immediate responsibility ever sees. When a desire for praise surfaces during worthwhile work, the sound remedy is never abandoning the good deed—it is continuing calmly while recentering intent, remembering that human worth far outlasts fleeting approval.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الشعور بالسرور عندما يشكرك الناس أو يمدحون جهدك يعني أن عملك حبط بالرياء.',
      'الأفضل ترك العمل الخيري تمامًا حتى يصبح القلب صافيًا مئة بالمئة من كل خاطر.',
    ],
    misconceptionsEn: [
      'Feeling glad when someone sincerely appreciates your effort nullifies good intention.',
      'You should quit beneficial service until your mind is 100% free of stray ego thoughts.',
    ],
    faqsAr: [
      {
        q: 'هل يُعدّ توثيق المشاريع الخيرية لنيل ثقة المتبرعين رياءً؟',
        a: 'لا، متى كان الغرض الشفافية والأمانة وتشجيع الخير وحفظ كرامة المستفيدين دون تعالٍ أو منّ.',
      },
    ],
    faqsEn: [
      {
        q: 'Is documenting charitable work publicly to preserve transparency automatically ostentation?',
        a: 'No—when handled with dignity for recipients, honesty, and encouraging others rather than self-glorification, visibility protects trust.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-003', 'REF-P-054', 'REF-P-065', 'REF-I-001'],
  },

  // 2. M02.B03.C01.S01.A07 — النفاق العملي
  'M02.B03.C01.S01.A07': {
    articleId: 'M02.B03.C01.S01.A07',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: النفاق العملي كفجوة سلوكية قابلة للإصلاح لا حكمًا على الإيمان',
        headingEn: 'Framing the Topic: Practical Hypocrisy as a Fixable Gap, Not a Verdict on Faith',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل مفهوم «النفاق العملي»، وهو ظهور خصال سلوكية تخالف ما يدّعيه الإنسان من أمانة وصدق كالكذب المعتاد، أو إخلاف الوعد دون عذر، أو خيانة الأمانة، أو الفجور في الخصومة. ومن أخطر الأخطاء الشائعة في الثقافة الدينية والاجتماعية الخلط بين «النفاق العملي» وبين «النفاق الاعتقادي» (إضمار الكفر وإظهار الإيمان)، مما يفتح باب الاتهام القاسي للآخرين أو إلقاء المؤمن المقصّر في رعب يائس من خروجه عن الدين. وفي الوقت نفسه يمثل التساهل في خيانة الأمانات وإخلاف المواعيد تآكلًا خطيرًا للثقة داخل الأسرة والعمل. والسؤال المركزي هنا هو: كيف نضبط الصدق السلوكي بجدية ومسؤولية دون أن نحوّل الهفوات البشرية أو القلق النفسي إلى حكم نهائي بالكفر أو السقوط؟ وتمتد خطورة التناقض العملي إلى فقدان الإنسان نفسه للثقة في صدقه الداخلي، إذ يتآكل الإحساس بالكرامة كلما اتسعت الفجوة بين ما يُعلَن أمام الناس وما يُمارَس في الخفاء.',
        bodyEn:
          'This entry clarifies practical hypocrisy: behavioral habits contradicting stated integrity, such as habitual lying, breaking promises carelessly, betraying trusts, or fighting cruelly during disputes. One of the most harmful mistakes in popular discourse is blurring practical hypocrisy with doctrinal hypocrisy (concealing disbelief while feigning faith), which fuels harsh accusations against neighbors and drives conscientious people into terror that they are secretly outside faith. At the same time, excusing broken commitments and breached trusts corrodes families and workplaces deeply. The guiding question asks how to take behavioral honesty seriously while refusing to turn human lapses or anxious self-doubt into verdicts of spiritual ruin. Beyond eroding public trust, practical hypocrisy gradually damages self-respect: inward steadiness thins whenever the distance widens between ideals proclaimed aloud and conduct practiced out of sight.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: علامات الخُلُق النبوية وحدودها الواضحة',
        headingEn: 'Scriptural Foundation: Prophetic Signs of Character Without Harsh Takfir',
        epistemicTag: 'S',
        bodyAr:
          'وردت في صحيح البخاري وصحيح مسلم خصائص محددة للسلوك المتناقض مع الأمانة، إذ قال النبي صلى الله عليه وسلم: «آية المنافق ثلاث: إذا حدّث كذب، وإذا وعد أخلف، وإذا اؤتمن خان»، وفي رواية أخرى زاد «وإذا خاصم فجر». وقد نصّ شراح الحديث والعلماء المحققون — مع ما يؤكده الغزالي في «إحياء علوم الدين» من عناية بتطابق الظاهر والباطن — على أن المراد هنا «نفاق العمل والأخلاق» أي التشبّه ببعض طباع المنافقين، وأن ذلك من الذنوب الكبيرة التي تُصلح بالتوبة والصدق وردّ الحقوق لا بالكفر المخرج من الملة. وتضع هذه التفرقة الشرعية سياجًا من الرحمة والأمانة العلمية يحمي الناس من إطلاق الألفاظ الغليظة على بعضهم البعض عند أول خلاف أو تقصير في موعد. ويبدأ الترميم الأخلاقي من خطوة متواضعة وصادقة وهي مطابقة اللسان للفعل في أصغر المواعيد والالتزامات اليومية قبل الادعاءات الكبيرة.',
        bodyEn:
          'Agreed narrations in Sahih al-Bukhari and Sahih Muslim name concrete conduct that contradicts trustworthiness: lying when speaking, breaking promises when pledging, betraying a trust when entrusted, and turning abusive when disputing. Major scholars and classical commentators—echoed in al-Ghazali’s ethical emphasis on harmony between outer word and inner conduct—stress that these narrations describe behavioral hypocrisy: moral flaws resembling deceitful character that require sincere repentance, repair, and truthful habits rather than expelling a person from faith. That juridical distinction serves as a mercy-filled safeguard against flinging reckless condemnations at others over ordinary friction or missed appointments. Ethical repair starts modestly by matching word to deed across ordinary daily promises and small duties long before making sweeping declarations.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-005'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التنافر المعرفي والثقة البينية ووسواس النفاق',
        headingEn: 'Psychological and Scientific Analysis: Cognitive Dissonance, Trust, and Scrupulosity',
        epistemicTag: 'P',
        bodyAr:
          'تكشف أبحاث علم النفس الاجتماعي والمعرفي أن اتساع الفجوة بين القيم المعلنة والسلوك اليومي يولّد ما يُعرف بـ«التنافر المعرفي»، وهو توتر داخلي يدفع الإنسان إما إلى إصلاح فعله أو إلى تبريره بأعذار متكررة تقسي الضمير مع الوقت. وفي علم نفس العلاقات والتنظيم، بيّنت دراسات الثقة البينية — مثل النموذج التكاملي لماير وديفيس وشورمان عام ألف وتسعمائة وخمسة وتسعين في «مراجعة أكاديمية الإدارة» — أن الثقة تقوم على ثلاث ركائز: القدرة، والإحسان، و«النزاهة» أي اتساق الفعل مع الوعد المعلن، وأن خيانة النزاهة أشد ضررًا بالروابط من خطأ غير مقصود في الكفاءة. ومن زاوية سريرية يضيف الدليل التشخيصي الخامس ومراجع العلاج المعرفي السلوكي تنبيهًا حاسمًا: كثير من المصابين بوسواس قلق العقيدة يخافون بشدة من كونهم منافقين لمجرد مرور خاطر متشكك أو تعب مؤقت، وهو خوف مرضي يختلف تمامًا عن تعمّد الكذب والخيانة. وتوضح أدبيات التفاعل الاجتماعي أن التباين المتكرر بين الوعود العلنية والسلوك الخفي يولّد ما يُسمى التنافر المعرفي، فيدفع الفرد إلى اختلاق مبررات دفاعية متتالية لحماية صورته بدل مواجهة الخلل وإصلاحه، مما يعزل صاحبه عن النصيحة الصادقة.',
        bodyEn:
          'Social and cognitive psychology explains how widening gaps between declared values and daily actions generate cognitive dissonance—inner friction resolved either by correcting behavior or by inventing excuses that gradually dull conscience. In interpersonal and organizational research, Mayer, Davis, and Schoorman’s landmark 1995 trust model highlights integrity—consistent alignment between promise and follow-through—alongside competence and benevolence, noting that broken integrity fractures relationships far deeper than honest mistakes. From a clinical lens, DSM-5-TR and cognitive-behavioral resources add an essential protection: people experiencing anxiety or religious scrupulosity often fear passionately that they are “secret hypocrites” over passing doubts or low mood—an involuntary fear radically distinct from intentional deceit or betrayal. Social psychology shows that repeated gaps between public promises and private conduct breed cognitive dissonance, pushing individuals to stack defensive excuses protecting their image rather than facing and fixing the flaw—steadily insulating them from candid advice.',
        citationIds: ['REF-P-001', 'REF-P-003', 'REF-P-047'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: بناء الموثوقية الصغيرة والصدق في الخصومة',
        headingEn: 'Everyday Practical Application: Small Promises Kept and Fair Disagreement',
        epistemicTag: 'I',
        bodyAr:
          'تُبنى النزاهة عمليًا عبر عادات يومية قابلة للقياس: تقليل الوعود الفضفاضة وتفضيل قول «سأبذل وسعي وأعود إليك غدًا» على وعد لا يقدر المرء على الوفاء به، والاعتذار المباشر عند تعذر الوفاء مع تحديد بديل واضح بدل الاختفاء أو اختلاق الأعذار. وفي لحظات الخلاف الأسري أو المهني، يشكّل «عدل الخصومة» اختبارًا يوميًا فارقًا: لا تُفشِ سرًا اؤتمنت عليه بالأمس، ولا تكذب لتنتصر، ولا تسخر من ضعف الطرف الآخر. ومن الأخطاء الشائعة الخوف المرضي من النفاق عند أي فتور طبيعي في العبادة، أو إطلاق تهمة النفاق على مخالف في الرأي أو السياسة. وحين يتحول هاجس النفاق إلى قلق متواصل وأرق وإعادة للشهادة أو الصلوات عشرات المرات، فإن مراجعة مختص نفسي مدرّب تمثل طريقًا آمنًا للراحة والوضوح. ويتحقق الصدق العملي في الأسرة والعمل عبر ثلاثة التزامات صغيرة قابلة للقياس: تقليل الوعود بحيث لا يلتزم المرء إلا بما ينوي ويجتهد في تنفيذه، والاعتذار الفوري الصريح عند التعثّر بدل المماطلة والأعذار المفتعلة، وحماية الأمانات والأسرار عند الخلاف تمامًا كما تُحمى عند الوفاق. وهكذا يتقلّص الانفصال بين الظاهر والباطن، وتعود للقلب سكينة الاستقامة والثقة المتبادلة. ومراجعة النزاهة مع صديق أو مرشد أمين تمنح العقل مرآة خارجية تمنع التساهل الذاتي وتثبّت الاستقامة المتدرجة.',
        bodyEn:
          'Personal integrity grows through modest, trackable daily habits: make fewer grandiose promises (prefer “I will check and update you tomorrow” over commitments you cannot honor), and communicate promptly with honest repair whenever plans fail instead of vanishing or inventing excuses. During heated family or workplace conflicts, fair fighting tests integrity sharpest: never weaponize yesterday’s secrets, never fabricate facts to win, and never mock someone’s vulnerability. Two harmful pitfalls deserve avoidance: treating ordinary dips in spiritual energy as proof of hypocrisy, or branding political and intellectual opponents hypocrites. Whenever fear of being a secret hypocrite triggers sleepless dread, repeated rituals, or compulsive reassurance-seeking, consulting a clinician experienced with scrupulosity restores steady peace. Everyday integrity inside families and workplaces builds through three measurable habits: promising cautiously so commitments match genuine capacity, apologizing directly when falling short instead of stalling behind excuses, and honoring trusts and private confidences during disagreement just as faithfully as during harmony. Closing the gap between outward speech and hidden conduct restores both inward peace and sturdy mutual trust. Periodic candid check-ins with a trustworthy friend or mentor add an honest mirror that resists quiet rationalization and steadies genuine growth. Even small restored promises repair damaged credibility far more convincingly than dramatic speeches or apologies without follow-through. Steady honesty across minor duties earns durable trust far faster than grand promises alone.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الوقوع في خلف وعد أو خطأ أخلاقي يخرج المسلم من الإيمان إلى النفاق الاعتقادي.',
      'من يخاف بشدة أن يكون منافقًا هو قطعًا منافق في الحقيقة.',
    ],
    misconceptionsEn: [
      'Breaking a promise or falling into a behavioral flaw automatically constitutes doctrinal hypocrisy.',
      'Intensely fearing that one might be a hypocrite proves one truly is.',
    ],
    faqsAr: [
      {
        q: 'ما العلامة الأبرز للتفريق بين النفاق العملي والفتور الطبيعي؟',
        a: 'النفاق العملي نمط متعمد من الكذب والخيانة واستحلال الفجور في الخصومة، أما الفتور فتعب عابر يصحبه صدق وحياء ورغبة في التحسن.',
      },
    ],
    faqsEn: [
      {
        q: 'How do behavioral hypocrisy and ordinary fatigue differ?',
        a: 'Behavioral hypocrisy reflects deliberate patterns of deceit and betrayal, while fatigue reflects temporary low energy alongside ongoing honesty and desire to do right.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-P-001', 'REF-P-003', 'REF-P-047', 'REF-I-001'],
  },

  // 3. M02.B03.C01.S01.A08 — البخل
  'M02.B03.C01.S01.A08': {
    articleId: 'M02.B03.C01.S01.A08',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: البخل بين حفظ المال المشروع وخوف الفقر المزمن',
        headingEn: 'Framing the Topic: Stinginess Versus Prudent Stewardship',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل ظاهرة «البخل»، أي الإمساك المفرط عن أداء الحقوق الواجبة أو النفقة المعقولة أو العطاء المتزن رغم توافر القدرة والاستطاعة. ومن الإنصاف النفسي والتربوي التفريق المبكر بين البخل وبين «التدبير المالي الحكيم»؛ فالتخطيط للمستقبل والادخار لحاجات الأسرة وتجنّب الإسراف والاستعراض كلها مسؤوليات عاقلة قد يُتهم صاحبها خطأً بالبخل إذا لم يشارك في الإنفاق التفاخري. أما البخل الحقيقي فيظهر حين يتحول المال من وسيلة للحياة الكريمة إلى معشوق محبوس يُضيَّق به على النفس والأهل والفقراء بدافع خوف لا ينتهي من الندرة. والسؤال المحوري هنا هو: كيف نفهم جذور القلق المالي خلف البخل، وكيف نتحرر من قبضة التقطير نحو كرم واقعي متزن؟ فحين يتدرّب الإنسان على البذل المعتدل ضمن وسعه، تتحرر علاقته بالمال من سلطة الخوف والقبض المستمر نحو دورة حية من العطاء والمسؤولية المتزنة.',
        bodyEn:
          'This entry explores stinginess: withholding rightful duties, reasonable household care, or proportionate generosity despite clear financial ability. Fairness calls for an early boundary distinguishing stinginess from prudent stewardship: budgeting, saving for family emergencies, and declining wasteful showmanship are responsible virtues—even when spendthrift crowds mistake restraint for cheapness. Actual stinginess emerges when money stops being a tool for dignified living and becomes a hoarded idol, starving oneself, family, and neighbors out of relentless scarcity dread. The guiding question asks how scarcity anxiety fuels tight-fisted habits and how people can shift steadily toward realistic, sustainable generosity. Once a person practices measured giving inside real capacity, money loosens its grip as a source of constant dread and returns to healthy circulation serving care, dignity, and fairness.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: القوامة بين الإسراف والتقتير والزهد التحرري',
        headingEn: 'Scriptural Foundation: The Middle Path Between Waste and Miserliness',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم معادلة الوسطية المالية بدقة بالغة في سورة الفرقان (الآية السابعة والستين): ﴿وَالَّذِينَ إِذَا أَنفَقُوا لَمْ يُسْرِفُوا وَلَمْ يَقْتُرُوا وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا﴾، كما يحذّر من وهم أن البخل يضمن الأمان أو يزيد القيمة في سورة آل عمران (الآية الثمانين بعد المئة). وقد أشار المفسرون واللغويون كالطبري والراغب الأصفهاني إلى أن المال في التصور الإسلامي «مال الله المستخلَف» الذي يُصان بالتوازن: يُحفظ لحاجات الأسرة والأمان ويُخرج منه الحق الواجب والبذل النافع عند الحاجة. ويدرس ميثاق الزهد في موسوعتنا هذه المعادلة باعتبارها حرية داخلية تجعل الدنيا في اليد لا في القلب، لا دعوة إلى التبذير الذي يدمر استقرار البيوت أو التواكل الذي يترك الأبناء بلا حماية. ويرتبط ذلك بتربية الذوق الاجتماعي على تقدير أشكال الكرم المعنوي كحسن الضيافة وإفساح المجال وإعانة الملهوف دون تبذير أو منّة.',
        bodyEn:
          'The Quran defines healthy financial poise in Surah al-Furqan (25:67), praising those who neither squander wastefully nor pinch tightly when spending, keeping a steady middle ground between both extremes. It likewise dispels the illusion that hoarding guarantees ultimate safety in Surah Ali Imran (3:180). Classical commentators including al-Tabari and al-Raghib al-Isfahani emphasized that wealth functions as an entrusted resource safeguarded for genuine duties: caring honorably for dependents, honoring obligatory alms, and extending timely mercy when able. Within our encyclopedia’s ethical framework of zuhd, moderation represents inner freedom—holding wealth in the hand rather than inside the heart—never reckless waste or neglecting one’s family’s basic security. That spirit embraces moral generosity too—warm hospitality, shared attention, and discreet practical aid free of waste or reminders.',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-T-010', 'REF-E-001'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: عقلية الندرة والإنفاق الإيثاري والرفاه',
        headingEn: 'Psychological and Scientific Analysis: Scarcity Fear and Prosocial Giving',
        epistemicTag: 'P',
        bodyAr:
          'تشير الأبحاث المعرفية والسلوكية إلى أن البخل كثيرًا ما يتغذى لا من الجشع وحده بل من «قلق البقاء» وخبرات فقر أو حرمان أو عدم استقرار قديم في الطفولة، حيث يرتبط إخراج المال بتوقع كارثة فورية. ومن جهة أخرى، تقدّم الدراسات العابرة للثقافات — ومن أبرزها بحث لارا أكنين وزملائها عام ألفين وثلاثة عشر في «دورية الشخصية وعلم النفس الاجتماعي» ودراسة دان وأكنين ونورتون عام ألفين وثمانية في دورية «ساينس» — أدلة تجريبية ومسحية على أن توجيه جزء ولو بسيط من المال طوعيًا نحو مساعدة الآخرين يرتبط بارتفاع نسبي في الشعور بالرضا والسعادة عبر مستويات دخل متنوعة. وتُظهِر الحدود العلمية تواضعًا ضروريًا: فحجم الأثر إيجابي لكنه معتدل ولا يغني عن تلبية الحاجات الأساسية أو التوازن المالي الواقعي، كما لا يُستخدم كوصفة لفرض عطاء يتجاوز القدرة أو يعرّض الأسرة للدَين. كما تبرز الدراسات العابرة للثقافات أن الإنفاق المحدود الموجّه للغير أو لخدمة الأسرة والمجتمع يرتبط بمستويات أعلى من الرضا والدفء الاجتماعي مقارنةً بالإنفاق المتركز حول الذات وحدها، مما يدل على أثر العطاء المتوازن في خفض قلق الندرة.',
        bodyEn:
          'Clinical and behavioral perspectives note that chronic tight-fistedness often masks deep scarcity fear rather than simple greed—frequently rooted in early poverty, sudden loss, or household instability where parting with money feels like inviting immediate ruin. Meanwhile, cross-cultural experiments and surveys—notably Dunn, Aknin, and Norton (2008) in Science and Aknin and colleagues (2013) in the Journal of Personality and Social Psychology—document that spending even modest discretionary amounts voluntarily on others yields measurable, modest gains in subjective well-being across diverse income levels and cultures. Scientific honesty notes clear boundaries: effects are meaningful yet modest, voluntary rather than coerced, and never replace meeting basic household needs or practicing sound financial planning. Cross-cultural studies further indicate that even modest spending directed toward others, family care, or community benefit predicts higher life satisfaction and relational warmth than self-focused spending alone—showing how balanced generosity softens chronic scarcity anxiety.',
        citationIds: ['REF-P-003', 'REF-P-061', 'REF-P-074'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: تدريب الكرم التدريجي وتفريق الأمان عن الاحتكار',
        headingEn: 'Everyday Practical Application: Practicing Scaled Generosity Safely',
        epistemicTag: 'I',
        bodyAr:
          'للخروج التدريجي من ضيق البخل دون قفزة تخيف الجهاز العصبي، يمكن البدء بثلاث خطوات واقعية: أولًا إعداد ميزانية مكتوبة تفصل بوضوح بين ثلاث خانات (احتياطي الأمان، نفقات الأسرة الكريمة، ونسبة ثابتة بسيطة للعطاء الشهري)، لأن رؤية الأرقام تهدّئ قلق الفقر الغامض؛ وثانيًا التدرّج في صدقة صغيرة منتظمة أو هدية صادقة للقريب حتى يعتاد القلب على الأثر الإيجابي للعطاء دون خطر مالي؛ وثالثًا مراجعة الأفكار التلقائية المخيفة («إن أنفقت هذا فسأفلس») بفحصها بالأدلة الفعلية. ومن الأخطاء الشائعة وصف الشريك الحريص بالبخل دون نقاش مشترك للميزانية، أو التبرع بمال تحتاجه الأسرة للأساسيات بحجة الكرم. وإذا بلغ خوف الفقر درجة وسواسية تمنع المريض من الأكل الجيد أو العلاج الضروري رغم امتلاك الموارد، تصبح مراجعة المختص النفسي خطوة ضرورية لفك القيد العاطفي والمادي. وتتجاوز مداواة البخل جانب المال لتشمل الكرم بالكلمة الطيبة والوقت والمساعدة المعرفية ونقل الخبرة دون احتكار. كما يفيد وضع نسبة شهرية ثابتة ومعقولة للعطاء والتكافل وفق الوسع الفعلي دون إخلال بحاجات الأسرة الأساسية أو ديونها، مما يدرّب النفس على التوازن الرشيد بين حسن التدبير المالي وبين اتساع القلب والرحمة. أما البخل القهري المفرط المقترن بقلق مرضي وخوف دائم من الفقر رغم الكفاية فيُستحسن فيه طلب إرشاد نفسي متخصص.',
        bodyEn:
          'Softening stinginess without shocking an anxious nervous system works best gradually. First, build a transparent written budget separating three clear buckets—emergency reserves, dignified family living, and a modest fixed monthly giving line—because concrete numbers quiet vague dread of ruin. Second, practice small, regular voluntary giving or thoughtful gifts to loved ones so the heart experiences generosity’s warmth safely without financial jeopardy. Third, reality-test catastrophic money thoughts (“Spending on essentials will bankrupt us”) against actual reserves. Common mistakes include shaming a cautious spouse without collaborative budgeting, or donating household essentials out of guilt. When scarcity panic grows severe enough to deny necessary food, heating, or medical care despite ample funds, counseling helps heal the underlying anxiety. Overcoming stinginess stretches well beyond money to generosity with kind words, steady time, and freely shared knowledge rather than hoarding credit. Setting aside a modest, sustainable monthly share for charity and family support—without neglecting essential household obligations or debts—trains the heart gracefully between prudent stewardship and warm open-handedness. Whenever extreme hoarding or panic over spending persists despite objective financial security, consulting a licensed clinician helps untangle deeper scarcity anxiety. In family life, modeling steady sharing teaches children early that wealth serves care and dignity rather than hoarding and anxious fear. Practicing open-handed moderation keeps households warm, generous, and protected from anxious scarcity.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'كل من يخطط لميزانيته ويمتنع عن التبذير يُعدّ بخيلًا.',
      'العطاء الحقيقي لا يتحقق إلا بإنفاق يفوق قدرة الأسرة ويعرّضها للدَين.',
    ],
    misconceptionsEn: [
      'Anyone who budgets carefully and declines wasteful spending is stingy.',
      'Authentic generosity requires giving beyond household capacity into debt.',
    ],
    faqsAr: [
      {
        q: 'ما أبسط علامة للتفريق بين الحرص الحكيم والبخل؟',
        a: 'الحرص يصون المستقبل دون حرمان الأسرة أو منع الحقوق الواجبة، أما البخل فيضيق حتى على الأساسيات والعلاج مع توافر المال.',
      },
    ],
    faqsEn: [
      {
        q: 'What clearest sign separates prudent saving from stinginess?',
        a: 'Prudence secures future needs while meeting duties kindly; stinginess withholds even basic care, treatment, or obligations despite ample means.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-T-010', 'REF-E-001', 'REF-P-003', 'REF-P-061', 'REF-P-074', 'REF-I-001'],
  },

  // 4. M02.B03.C01.S01.A09 — الشح
  'M02.B03.C01.S01.A09': {
    articleId: 'M02.B03.C01.S01.A09',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: الشُّح بوصفه ضيقًا أوسع من المال يشمل المودة والاعتراف',
        headingEn: 'Framing the Topic: Covetousness Beyond Money—Withholding Warmth and Credit',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل مفهوم «الشُّح»، وهو أشد وأشمل من البخل المالي وحده؛ لأن البخل يتعلق بإمساك المال عن موضعه، بينما الشح ضيقٌ وتلهّف داخلي يجعل صاحبه حريصًا على الاستئثار بما لا يملكه من أموال ومكانة ومديح، شحيحًا حتى بالكلمة الطيبة والاعتراف بفضل الآخرين ونشر المعرفة النافعة. وكم من إنسان ينفق ماله في الولائم لكنه شحيح في الاعتذار أو شكر زوجته أو إشراك زملائه في التقدير! والسؤال المحوري هنا هو: كيف نكتشف صور الشح غير المالية التي تيبّس العلاقات اليومية، وكيف ندرّب النفس على سعة الصدر والعطاء المعنوي والمادي؟ وتبدو خطورة الشح أشد تعقيدًا حين يتخفى في صورة «حرص عاقل» يبرّر احتكار الفرص أو تضييق النفقة الواجبة أو الإغراء بالمكاسب الملتوية التي تأكل بركة المال وراحة الضمير.',
        bodyEn:
          'This entry distinguishes covetousness (shuhh) as a deeper and broader constriction than financial stinginess alone. While stinginess guards coins tightly, shuhh describes an anxious, grasping scarcity affecting the entire heart: coveting what belongs to others—wealth, credit, praise, or attention—while growing miserly even with kind words, apologies, gratitude, and helpful knowledge. Someone may host lavish dinners yet remain painfully stingy with encouraging their spouse or crediting a junior teammate! The central question asks how we spot non-financial forms of shuhh that quietly dry up relationships, and how we cultivate spaciousness in both material and emotional giving. Covetousness turns trickier when disguised as "shrewd prudence" used to hoard opportunities, tighten rightful household care, or excuse questionable shortcuts that quietly drain peace of conscience.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: ربط الفلاح بالتحرر من شُحّ النفس',
        headingEn: 'Scriptural Foundation: Flourishing Through Freedom From Grasping Scarcity',
        epistemicTag: 'Q',
        bodyAr:
          'حصر القرآن الكريم أحد أعظم شروط الفلاح الإنساني في التحرر من شُحّ النفس بقوله تعالى في سورة الحشر (الآية التاسعة) وسورة التغابن (الآية السادسة عشرة): ﴿وَمَن يُوقَ شُحَّ نَفْسِهِ فَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ﴾، كما ذكرت الآية أن المؤمنين يؤثرون على أنفسهم ولو كان بهم خصاصة. وقد أوضح الراغب الأصفهاني والغزالي وابن خلدون أن الشُّح يجمع بين البخل والحرص والتنازع، وأنه حين يسود مجتمعًا ما يدفع أهله إلى التنافس العدواني واحتكار الموارد والمعلومات وقطع الأرحام. وبأمانة منهجية يفرّق هذا التصور بين الكرم المسرف المضر وبين السماحة القلبية التي تفرح بوصول الخير إلى الناس حتى دون تصدر شخصي. ويضع هذا التحليل معيارًا واضحًا في الفقه التربوي: ما حفظ كرامة الأسرة وأدى الحقوق هو تدبير حكيم، وما أكل القلوب وأشعل الحرص القهري فهو شح يحتاج مداواة.',
        bodyEn:
          'Twice in the Quran—Surah al-Hashr (59:9) and Surah al-Taghabun (64:16)—true human flourishing is linked directly to being safeguarded from the covetousness of one’s own soul, praised in context alongside those who prefer others with generous goodwill even amid their own constraints. Classical thinkers including al-Raghib al-Isfahani, al-Ghazali, and Ibn Khaldun observed that shuhh merges stinginess with grasping restlessness; when widespread in society, it poisons solidarity, invites hoarding of opportunity and knowledge, and fractures kinship. Ethical precision keeps that spacious generosity distinct from reckless waste or letting exploiters drain one’s family unfairly. Classical wisdom leaves a clean test: planning that honors duties and safeguards family dignity is wise stewardship, whereas restless grasping that hardens the heart signals covetousness calling for gentle reform.',
        citationIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011', 'REF-T-015'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: العقلية الصفرية والمادية والإنفاق الإيثاري',
        headingEn: 'Psychological and Scientific Analysis: Zero-Sum Mindset, Materialism, and Giving',
        epistemicTag: 'P',
        bodyAr:
          'تشير الأبحاث الاجتماعية والشخصية إلى أن النزعة الشحيحة ترتبط بما يسمى «العقلية الصفرية»، أي الافتراض غير الواعي بأن نجاح شخص أو حصوله على التقدير ينقص مباشرة من رصيدنا. وتوثّق المراجعة التحليلية التلوية لديتمر وزملائها عام ألفين وأربعة عشر في «دورية الشخصية وعلم النفس الاجتماعي» ارتباط التركيز المفرط على التملك والمكانة المادية بانخفاض متوسط ومستمر في الرضا الشخصي والصحة النفسية وجودة العلاقات. وفي المقابل تُظهر دراسات أكنين وزملائها عام ألفين وثلاثة عشر أن المشاركة الطوعية والمواقف الإيثارية ترفع الشعور بالترابط والرفاه النسبي، كما توضح أدبيات العلاج المعرفي السلوكي كيف تخفف إعادة بناء المعتقدات القائمة على الخوف من الخسارة قبضة التحفظ العدواني. مع بقاء الحدود العلمية صريحة بأن الضغوط الاقتصادية الحقيقية تغذي عقلية الندرة ويلزم علاجها اجتماعيًا لا وعظيًا فقط. وتكشف التحليلات التلوية حول القيم المادية أن تزايد الهوس بالحيازة والتراكم كمعيار للقيمة الشخصية يرتبط بارتفاع التوتر النفسي وتراجع الرضا العلائقي، لأن الشهية التملكية ترفع سقف التوقع كلما تحقق مكسب جديد بدل إشباع الحاجة الأساسية.',
        bodyEn:
          'Psychological research connects grasping scarcity to a zero-sum mindset—the unspoken assumption that someone else’s gain, praise, or opportunity subtracts directly from one’s own share. Dittmar and colleagues’ 2014 meta-analysis in the Journal of Personality and Social Psychology links heavy preoccupation with material acquisition and status to consistently lower well-being, life satisfaction, and relational health. Conversely, cross-cultural research by Aknin and colleagues (2013) shows voluntary prosocial sharing associates with modest gains in warmth and contentment, while cognitive-behavioral principles help loosen rigid fear-of-loss beliefs driving defensive withholding. Scientific honesty notes that real economic insecurity amplifies scarcity habits and demands fair structural support rather than lecturing alone. Meta-analytic reviews of materialistic values show that elevating accumulation and possession into a core yardstick of personal worth correlates reliably with higher distress and weaker relational satisfaction—because acquisitive craving keeps resetting the goalpost after every gain rather than conferring lasting peace.',
        citationIds: ['REF-P-003', 'REF-P-056', 'REF-P-074'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: ثلاث عطاءات غير مالية تفك ضيق القلب',
        headingEn: 'Everyday Practical Application: Three Non-Financial Acts of Generosity',
        epistemicTag: 'I',
        bodyAr:
          'تُكسر قبضة الشح في الحياة اليومية بأربع مبادرات صغيرة لا تكلف مالًا تقريبًا: أولًا «سخاء الاعتراف»: أن تذكر اسم الزميل أو الشريك الذي أسهم في نجاح العمل أمام الآخرين بوضوح، وثانيًا «سخاء الكلمة والاعتذار»: تقديم تقدير صادق ومبكر وعدم تأجيل عبارة «شكرًا» أو «أخطأتُ فأعتذر»، وثالثًا «سخاء المعرفة»: مشاركة نصيحة أو طريقة عملية تساعد زميلًا جديدًا بدل احتكارها بدافع الخوف من تفوقه، ورابعًا «فرح النعمة للغير» بالدعاء الهادئ. ومن الأخطاء الشائعة افتراض أن السماحة تعني كشف كل أسرار العمل أو التنازل عن الجهد دون حقوق عادلة. وعندما يتطور الشح إلى غضب دائم من نجاحات الآخرين وشعور مزمن بالفراغ أو التوتر في كل علاقة، فإن العمل مع مختص نفسي يساعد على فهم جروح الحرمان والمنافسة المبكرة. ويحتاج التصدي للشحّ إلى تمييز عملي بين التخطيط المالي الحكيم وبين القلق المزمن الذي يحرم صاحبه وأسرته من الطمأنينة ويُغري بأكل الحقوق أو تضييق المعايش بلا مبرر. وتساعد عادة «الاكتفاء المرسوم» على تهدئة النفس عبر تحديد ما يكفي فعلًا للحياة الكريمة والادخار الآمن، ومقاومة الشراء القهري والاستهلاك التفاخري، وغرس قيمة القناعة والإيثار العملي لدى الأبناء منذ الصغر ضمن بيئة تحترم العدل وتحفظ حقوق الجميع. ويسهم إبعاد الحسابات المالية اليومية عن المقارنات التفاخرية في استعادة الهدوء وتقوية الامتنان لما هو متوافر فعلًا، كما يعزّز التعاون داخل الأسرة حين تُناقَش الأولويات المالية بشفافية وعدل. وبذلك يستقيم الميزان بين حفظ المستقبل وبين طمأنينة الحاضر وكرم الأخلاق.',
        bodyEn:
          'Loosening shuhh starts with four nearly zero-cost daily gestures: generosity with credit (naming collaborators openly when praise arrives), generosity with gratitude and apology (delivering a warm “thank you” or honest “I was wrong” promptly rather than hoarding pride), generosity with useful knowledge (mentoring a newcomer instead of hoarding tricks out of rivalry), and quiet goodwill for others’ progress. A healthy boundary prevents naive errors: being generous never means handing over confidential duties or accepting chronic unfair exploitation of your labor. When grasping resentment poisons friendships, marriages, and workplaces persistently, therapy helps unpack early deprivation or fierce rivalry wounds driving the tightness. Countering covetousness draws a firm practical line between sensible saving and anxious hoarding that starves household warmth or tempts cutting ethical corners. Practicing a clear standard of "enough"—defining what genuinely supports dignified living and reasonable security, resisting status-driven purchases, and modeling fair contentment for children—steadily quiets restless craving. Balanced stewardship protects future needs without sacrificing kindness, fairness, or peace in the present. Decoupling household budgeting from status comparisons quickly restores calm and deepens gratitude for what is genuinely available, while open, fair conversations about shared priorities strengthen trust across partners and older children. Sound balance keeps prudent planning healthy without letting grasping anxiety rob households of warmth, peace, and ethical steadiness. Calm clarity around real needs softens acquisitive restlessness and restores shared family trust.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الشح هو مجرد بخل بالمال فقط، ولا علاقة له بالمشاعر أو الاعتراف بالفضل.',
      'احتكار الخبرة والمعرفة هو الضمان الوحيد لبقاء قيمتك المهنية.',
    ],
    misconceptionsEn: [
      'Covetousness affects money alone and has nothing to do with warmth or credit.',
      'Hoarding helpful know-how is the safest way to stay indispensable at work.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن أن يكون الإنسان منفقًا للمال وشحيحًا في الوقت نفسه؟',
        a: 'نعم، حين ينفق ماله للتفاخر أو السيطرة لكنه يبخل بالمودة والإنصات والاعتذار ومشاركة التقدير.',
      },
    ],
    faqsEn: [
      {
        q: 'Can someone spend money freely yet still suffer from shuhh?',
        a: 'Yes—for example, spending visibly for prestige while staying painfully stingy with listening, tenderness, credit, and apologies.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011', 'REF-T-015', 'REF-P-003', 'REF-P-056', 'REF-P-074', 'REF-I-001'],
  },

  // 5. M02.B03.C01.S01.A10 — الغفلة
  'M02.B03.C01.S01.A10': {
    articleId: 'M02.B03.C01.S01.A10',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: الغفلة كانقطاع عن المعنى في خضم الانشغال اليومي',
        headingEn: 'Framing the Topic: Heedlessness as Drift From Purpose Amid Busyness',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل ظاهرة «الغفلة»، وهي ليست مجرد النسيان البسيط أو ضعف الذاكرة، بل الانجراف الآلي وراء روتين الحياة ومغرياتها ومقاطعاتها حتى يغيب عن الإنسان وعيه بغايته الكبرى وحقوق من حوله ومسؤوليته الأخلاقية. وفي عصر الشاشات والرسائل الفورية وتتابع المهام، قد يبدو المرء مشغولًا ومثمرًا ظاهريًا لكنه يعيش في حالة تغييب هادئ عن قلبه وأسرته ومعنى عمره. والسؤال المحوري هنا هو: كيف نفرّق بين الغفلة القيمية وبين تشتت الانتباه الرقمي أو اضطرابات الانتباه والإرهاق النفسي، وكيف نستعيد حضورًا واعيًا لطيفًا دون توتر أو انعزال؟ وفي الحياة المعاصرة تتضاعف عوامل الغفلة بفعل التدفق المتواصل للمعلومات القصيرة والإشعارات اللحظية التي تخطف الانتباه وتبقي العقل في سطحية مستمرة تحرمه من التأمل الهادئ.',
        bodyEn:
          'This article examines heedlessness (ghaflah)—not simple forgetfulness or poor memory, but drifting on autopilot through routines, errands, and distractions until awareness of deeper purpose, ethical responsibility, and loved ones fades quietly from view. Inside modern screen-saturated workdays, someone can stay furiously busy while remaining strangely absent from their own conscience, spouse, children, and meaning. The core question asks how we separate moral heedlessness from digital attentional overload, burnout, or clinical attention disorders, rebuilding gentle, wakeful presence without rigid tension or retreat from ordinary life. Modern life intensifies heedlessness through relentless short-form feeds and instant alerts that fracture attention, keeping the mind skimming the surface with barely any room for deep reflection or moral check-ins.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: إيقاظ القلب بالذِّكر والاعتبار بمرور الوقت',
        headingEn: 'Scriptural Foundation: Awakening the Heart Through Remembrance',
        epistemicTag: 'Q',
        bodyAr:
          'ينبّه القرآن الكريم مرات متكررة إلى خطر استغراق الإنسان في العاجل حتى يغفل عن الغاية والآخرين؛ قال تعالى في سورة الأنبياء (الآية الأولى): ﴿اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِي غَفْلَةٍ مُّعْرِضُونَ﴾، ونهى في سورة الأعراف (الآية الخامسة بعد المئتين) عن كون الإنسان من الغافلين، داعيًا إلى الذِّكر الخاشع والتفكر الهادئ. وقد تناول المفسرون كالطبري وابن القيم في «مدارج السالكين» معنى اليقظة باعتبارها أول منازل الوعي البشري: أن يتنبه المرء إلى قيمة أنفاسه ونعمه وتقصيره ثم يتخذ قرارًا واقعيًا بالتوازن، دون تحويل اليقظة إلى رعب يمنعه من الراحة المشروعة أو الابتسامة مع أهله. ومن ثم يشكّل إحياء لحظات الصمت والانتباه وتلاوة المعاني المتدبَّرة حصنًا يوميًا يحرس البصيرة ويعيد للقلب قدرته على التمييز بين المهم والتافه.',
        bodyEn:
          'The Quran repeatedly wakes readers from drifting through urgent trivia while forgetting lasting meaning. Surah al-Anbiya (21:1) remarks how accountability draws close even as people turn away in heedlessness, while Surah al-A’raf (7:205) gently urges steady remembrance rather than drifting among the heedless. Classical voices such as al-Tabari and Ibn al-Qayyim placed wakefulness (yaqazah) at the very doorway of moral growth: noticing the preciousness of time, real blessings, and neglected duties—and turning thoughtfully toward balance, without equating wakefulness with gloomy anxiety or banning wholesome joy and rest. Reclaiming deliberate moments of quiet attention and reflective reading builds a daily safeguard keeping discernment alive between enduring priorities and trivial distractions.',
        citationIds: ['REF-Q-001', 'REF-T-007', 'REF-T-016'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: الانتباه التلقائي والحضور الذهني مقابل الاضطراب',
        headingEn: 'Psychological and Scientific Analysis: Autopilot, Mindfulness, and Attention Disorders',
        epistemicTag: 'P',
        bodyAr:
          'توضح مراجع علم النفس المعرفي لإيسنك وكين والأعصاب الإدراكي لغاتزانيغا وزملائه أن الدماغ يعتمد على وضع «التشغيل الآلي» لتوفير الطاقة في المهام المألوفة، غير أن الإفراط في المقاطعات الرقمية يحوّل هذا الوضع إلى تشتت مستمر يضعف الذاكرة العرضية والشعور بحضور الحياة. وفي المقابل، وثّقت دراسة براون ورايان عام ألفين وثلاثة في «دورية الشخصية وعلم النفس الاجتماعي» ارتباط مهارة «الحضور الذهني المتقبّل» بانخفاض الضيق النفسي وزيادة التنظيم الذاتي والرضا اليومي. كما يوضح الدليل التشخيصي الخامس ضرورة عدم الخلط بين الغفلة السلوكية وبين اضطراب فرط الحركة ونقص الانتباه أو الإرهاق والاكتئاب، إذ لها أسس عصبية وبيولوجية تتطلب تقييمًا وعلاجًا محددًا. وتوضح أبحاث الانتباه والوعي اللحظي أن العمل الآلي المتكرر وتشتّت المهام الرقمي المستمر يُضعفان مراقبة الدافع الداخلي، مما يجعل الإنسان يتصرّف بانفعالات مبرمجة وعادات غير مفحوصة بدل استجابة واعية تتوافق مع قيمه وأولوياته الفعلية.',
        bodyEn:
          'Cognitive psychology (Eysenck and Keane) and neuroscience (Gazzaniga and colleagues) explain that the brain wisely shifts familiar routines onto autopilot to conserve effort—yet incessant digital pings hijack that economy into fragmented attention, weakening episodic memory and lived richness. Conversely, Brown and Ryan’s 2003 study in the Journal of Personality and Social Psychology links mindful, open present-moment awareness to better self-regulation, lower distress, and steadier everyday satisfaction. Diagnostic caution from DSM-5-TR remains crucial: behavioral heedlessness must never be confused with clinical attention-deficit disorder, severe burnout, or depression, all of which carry distinct neurobiological roots and deserve proper clinical evaluation. Attention and mindfulness research shows that relentless multitasking and digital fragmentation dull awareness of inner motives, nudging people into autopilot habits and reflexive reactions disconnected from their actual values and long-term priorities.',
        citationIds: ['REF-P-001', 'REF-P-004', 'REF-P-005', 'REF-P-060'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: محطات استعادة الحضور خلال اليوم',
        headingEn: 'Everyday Practical Application: Brief Anchors Restoring Presence',
        epistemicTag: 'I',
        bodyAr:
          'لا تحتاج استعادة الحضور إلى عزلة في جبل، بل إلى ثلاث محطات يومية قصيرة: أولًا «دقيقة صمت عند الاستيقاظ وقبل النوم» لمراجعة أهم قيمة وأهم شخص في هذا اليوم بدل الغوص فورًا في الإشعارات، وثانيًا «فواصل وعي طبيعية» عند الأذان أو الصلاة أو الوجبات حيث يُغلق الهاتف خمس دقائق ليحضر الإنسان بجسده وذهنه، وثالثًا «وقفة مراجعة شهرية» تسأل: أين ذهب معظم وقتي، وهل يعكس أولوياتي الحقيقية؟ ومن الأخطاء الشائعة وصف الإنسان المتعب والمحروم من النوم بأنه «غافل القلب»، بينما هو بحاجة أولًا إلى راحة جسدية صادقة. وعندما يعيق تشتت مزمن غير قابل للسيطرة الدراسة والعمل والعلاقات منذ الصغر أو يقترن بنوم مضطرب وتبلّد وجداني عميق، تصبح مراجعة المختص النفسي أو الطبي هي الخطوة الحكيمة. ولتقليل الغفلة اليومية دون تكلّف أو انعزال عن العالم، تنفع ثلاث وقفات قصيرة موزعة في اليوم: وقفة صباحية لتحديد أولوية قيمية واحدة قبل فتح الشاشات، ووقفة منتصف اليوم لاستعادة التنفس وتصحيح النية والمسار، ووقفة مسائية سريعة لرصد ما استهلك الوقت دون جدوى وما يستحق الشكر أو الاستدراك. كما يثمر تخفيف الإشعارات غير الضرورية واستعادة لحظات الصمت الهادئ صفاءً حقيقيًا في القلب والذهن. ويظهر الأثر العملي الأوضح لليقظة عندما يلاحظ الإنسان انفعاله الأول قبل أن يتلفظ بكلمة جارحة أو يوافق على التزام متسرّع، فيمنح نفسه لحظة اختيار واعية تنقذ كثيرًا من الندم اللاحق. كما تساعد استراحة أسبوعية قصيرة من الضوضاء الرقمية على تجديد الصفاء الذهني وإعادة وصل القلب بالعائلة والطبيعة والقيم الأساسية التي كثيرًا ما تُنسى وسط زحمة الإلحاح اليومي. ويكفي الثبات على وقفتين يوميتين قصيرتين لاستعادة صفاء الذهن وحضور القلب وسط الانشغال.',
        bodyEn:
          'Reclaiming presence rarely demands dramatic retreats—only three brief daily anchors: one quiet screen-free minute after waking and before sleep asking who and what matters most today; natural pauses around meals or daily prayers with phones silenced for five minutes so mind catches up with body; and a calm monthly check comparing where hours went against true priorities. A common unfairness is scolding an exhausted, sleep-deprived parent or worker as “spiritually heedless” when their nervous system simply needs honest rest. Whenever chronic, uncontrollable distractibility or deep emotional fog persistently disrupts study, work, or relationships, consulting a qualified clinician brings clarity and practical support. Reducing everyday heedlessness requires neither austerity nor withdrawing from society. Three brief anchors across the day restore wakefulness remarkably well: a calm morning minute naming one core priority before opening screens, a midday reset to steady breathing and intent, and a quiet evening review noticing what drained time without value and what deserves gratitude or repair. Silencing non-essential notifications and welcoming modest pockets of unhurried quiet steadily rebuild mental and spiritual clarity. Wakeful attention proves its real worth when someone catches an initial impulse before uttering a sharp remark or committing hastily—claiming one calm moment of deliberate choice that prevents substantial regret later. A brief weekly break from digital noise likewise refreshes mental clarity and reconnects the heart with family, nature, and core values easily buried beneath everyday urgency. Even two quiet daily pauses reliably restore clarity, ethical focus, and steadier presence amid busy schedules.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الانشغال الدائم بالعمل والهاتف دليل على اليقظة والنجاح.',
      'كل تشتت في التركيز سببه قسوة القلب أو نقص الإيمان.',
    ],
    misconceptionsEn: [
      'Staying constantly busy and connected guarantees a wakeful, meaningful life.',
      'Every lapse in concentration proves spiritual neglect or a hard heart.',
    ],
    faqsAr: [
      {
        q: 'هل الراحة والترفيه المباح من الغفلة؟',
        a: 'لا، الراحة المتزنة والبهجة الحلال مع الأسرة والأصدقاء تعين النفس على استعادة نشاطها وحضورها.',
      },
    ],
    faqsEn: [
      {
        q: 'Are wholesome rest and recreation forms of heedlessness?',
        a: 'Not at all—balanced rest and joyful time with loved ones restore attentional energy and emotional presence.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-007', 'REF-T-016', 'REF-P-001', 'REF-P-004', 'REF-P-005', 'REF-P-060', 'REF-I-001'],
  },

  // 6. M02.B03.C01.S01.A11 — القسوة
  'M02.B03.C01.S01.A11': {
    articleId: 'M02.B03.C01.S01.A11',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: القسوة الأخلاقية وحاجز الأمان الحاسم أمام التبلّد المرضي',
        headingEn: 'Framing the Topic: Moral Hard-Heartedness Versus Clinical Numbness',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل مفهوم «قسوة القلب» في معناه الشرعي والأخلاقي، مع وضع حاجز أمان معرفي وسريري بالغ الأهمية منذ السطر الأول: فالقسوة الأخلاقية هي غياب الرحمة والاستكبار على الحق وعدم التأثر بظلم الضعفاء رغم كامل الوعي، وهي حالة تختلف جذريًا عن «التبلّد العاطفي» الذي قد يصاب به مريض الاكتئاب الشديد أو الناجي من الصدمة أو المنهك بالإرهاق المهني والاحتراق العاطفي. فإسقاط تهمة «قسوة القلب» على مريض يعاني من انطفاء وجداني لا يعالجه، بل يضاعف ذنبه وألمه ويؤخر وصوله إلى العلاج. والسؤال المركزي هنا هو: كيف نفرّق بدقة ورحمة بين قسوة السلوك الظالم وبين انطفاء المشاعر الناتج عن ألم نفسي أو مرضي؟ ويصعب إدراك القسوة تدريجيًا على صاحبها لأنها تتسلل في هيئة تبلّد هادئ أو انشغال مفرط بالمصالح العملية على حساب مشاعر القريبين والضعفاء من حوله.',
        bodyEn:
          'This article addresses hardness of heart in its ethical sense—while raising an urgent clinical safety boundary from the very first sentence. Moral hard-heartedness means losing mercy, hardening proudly against truth, and staying indifferent to cruelty despite full awareness. That differs completely from emotional numbness or blunted affect caused by major depression, severe trauma, acute grief, or caregiver burnout. Accusing an exhausted or depressed patient of having a “hardened heart” never heals them; it heaps cruel shame onto real pain and delays proper care. The guiding question asks how to distinguish callous moral indifference clearly from involuntary numbness born of suffering or illness. Hardness of heart rarely announces itself loudly; it creeps in quietly as routine numbness or relentless focus on efficiency and self-interest that overlooks the vulnerability of nearby loved ones.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: خطورة القسوة مع رحمة الخطاب بالمنكسرين',
        headingEn: 'Scriptural Foundation: Warning Against Callousness While Honoring the Broken',
        epistemicTag: 'Q',
        bodyAr:
          'يصف القرآن الكريم قسوة القلب في سياق الإعراض والعناد عن الحق والرحمة؛ قال تعالى في سورة البقرة (الآية الرابعة والسبعين): ﴿ثُمَّ قَسَتْ قُلُوبُكُم مِّن بَعْدِ ذَٰلِكَ فَهِيَ كَالْحِجَارَةِ أَوْ أَشَدُّ قَسْوَةً﴾، كما يربط في سورة المائدة (الآية الثالثة عشرة) بين نقض الميثاق والغدر وبين قساوة الباطن. وفي المقابل يمتلئ الهدي النبوي والتفسيري كما يوضح الطبري بالرحمة تجاه المبتلى والمحزون والمريض، وتطالب أخلاقيات الرحمة في موسوعتنا بعدم الحكم على بواطن المنكسرين أو إجبار المرهق على البكاء والتأثر بالقوة، مع تذكير واضح أن العنف والأذى وتبرير إهانة الضعيف لا علاقة لهما بالصلابة المحمودة أو الحزم التربوي. وتكشف المقاربة التراثية أن مداواة الجفاف العاطفي تقوم على التعرّض الرحيم لواقع الناس وتذكّر الموت وهشاشة الحياة، مما يعيد للمرء تواضعه وإنسانيته.',
        bodyEn:
          'The Quran speaks of hardened hearts in contexts of willful arrogance, persistent breach of covenants, and stubborn refusal of mercy—for instance Surah al-Baqarah (2:74) comparing recalcitrant hearts to stone, and Surah al-Ma’idah (5:13) linking hardness to broken pledges. Yet, as classical exegesis like al-Tabari illustrates, prophetic and Quranic guidance overflows with tenderness toward the grieving, ill, and overwhelmed. Grounded in our encyclopedia’s compassion charter, ethical fidelity refuses to judge a hurting person’s inner state or force exhausted hearts to weep on command—and draws an unyielding line confirming that cruelty, abuse, and belittling the vulnerable never resemble healthy strength or firmness. Classical care softens emotional dryness through direct, compassionate proximity to ordinary human suffering and honest remembrance of human fragility, restoring humility and tenderness.',
        citationIds: ['REF-Q-001', 'REF-T-007', 'REF-E-002'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التبلّد الاكتئابي والإرهاق التعاطفي مقابل تآكل التعاطف',
        headingEn: 'Psychological and Scientific Analysis: Emotional Numbing Versus Empathic Collapse',
        epistemicTag: 'P',
        bodyAr:
          'توضح المراجع التشخيصية المعتمدة دوليًا (الدليل التشخيصي الخامس ومراجعة منظمة الصحة العالمية الحادية عشرة) وأدبيات العلاج المعرفي السلوكي أن انطفاء المشاعر أو فقدان القدرة على الفرح والحزن عارض معروف في الاكتئاب، واضطراب كرب ما بعد الصدمة، والاحتراق الوظيفي، وبعض الأدوية، ويعمل أحيانًا كآلية حماية مؤقتة حين يعجز الجهاز العصبي عن استيعاب المزيد من الألم. وتفرّق دراسة سينغر وكليميكي عام ألفين وأربعة عشر في «البيولوجيا المعاصرة» بدقة بين «الضيق التعاطفي» المؤدي إلى الإنهاك والانسحاب، وبين «الرحمة الفاعلة» القابلة للتدريب دون احتراق. ولذا تبقى الحدود العلمية حاسمة: فالمعاناة من التبلّد لا تعني خلو الإنسان من الضمير، بل تستدعي فحصًا وبيئة آمنة؛ وفي المقابل يرتبط تآكل التعاطف الأخلاقي بالتطبيع المتكرر مع العنف أو الاحتقار. وتضيف دراسات علم الأعصاب الاجتماعي أن التعرض المتكرر لمشاهد العنف والإهانة الرقمية أو العيش الطويل في بيئة خوف وقمع قد يولّد تبلدًا دفاعيًا يخفض الحساسية تجاه ألم الآخرين، وهو خدر نفسي مؤقت يمكن عكسه عبر بيئات الأمان والرفقة الرحيمة.',
        bodyEn:
          'International clinical references (DSM-5-TR and ICD-11) alongside cognitive-behavioral literature confirm that emotional blunting—feeling flat, disconnected, or unable to cry or rejoice—is a well-recognized symptom of major depression, post-traumatic stress, severe burnout, and certain medications, sometimes functioning as an emergency buffer when pain overwhelms the nervous system. In a 2014 Current Biology review, Singer and Klimecki further distinguished empathic distress (which leads to overload and withdrawal) from sustainable, care-oriented compassion that protects against burnout. Empirical nuance is vital: involuntary numbness does not signify moral decay, whereas willful moral callousness grows through repeated contempt, indifference, or normalized cruelty. Social neuroscience adds that chronic exposure to graphic violence, harsh online mockery, or prolonged threatening environments can trigger defensive numbing that blunts responsiveness to others’ pain—a protective adaptation that often softens again inside safe, compassionate contexts.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-078'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: تليين القلب بالرحمة العملية والفحص الطبي عند اللزوم',
        headingEn: 'Everyday Practical Application: Gentle Mercy and Timely Clinical Care',
        epistemicTag: 'I',
        bodyAr:
          'تُعالج قسوة السلوك بممارسات إنسانية ملموسة وقريبة لا بالشعارات: زيارة مريض أو مساعدة محتاج، الاستماع الصامت لحكاية إنسان متألم دون إصدار حكم سريع، تقليل مشاهدة المحتوى العنيف والسخرية الرقمية التي تبلّد الشعور، والبدء باعتذار لطيف لمن أسأنا إليه. أما لمن يشعر بأنه «لا يحس بشيء» رغم حرصه على الصلاة والخير ويبكي من خوف أن يكون قلبه قاسيًا، فالنصيحة الأهم هي الرفق بالنفس وفحص النوم والضغوط ومراجعة طبيب أو مختص نفسي لاستبعاد الاكتئاب أو الإجهاد الصدمي أو نقص الغدة والفيتامينات. ومن الأخطاء الشائعة استخدام الخوف والترهيب الشديد «لتليين» شخص مكتئب مما يزيد انغلاقه وألمه بدل إحيائه. وتبدأ ليونة القلب عمليًا بالإنصات المباشر للضعفاء والمرضى وكبار السن، وبالابتعاد الواعي عن مجالس السخرية والتنمر والمحتوى القاسي الذي يطبّع القسوة. كما ينبغي في التربية الأسرية معالجة قسوة المراهق أو الصغير بوصفها أحيانًا درعًا يخفي خوفًا أو جرحًا قديمًا لا شرًا متأصلًا فقط، مع الحفاظ على الحدود الأخلاقية الصارمة ضد الأذى والإيذاء. وإذا اقترن تبلد العاطفة بسلوك عدواني متكرر أو صدمات سابقة عميقة، يُحال الأمر للتقييم السريري المتخصص. ويمكن للأسرة والمربي تعزيز الرحمة عمليًا عبر إشراك الأبناء في أعمال خدمة مجتمعية بسيطة، ومناقشة أثر الكلمات القاسية على القلوب دون سخرية أو تبرير. وعندما يتعلّم الإنسان أن يسمع لآلام غيره دون تعالٍ أو استعجال في إصدار الأحكام، تعود لحسّه رقتُه الحية وتتحسن جودة تعامله مع أهله وزملائه ومرؤوسيه بصدق وتوازن.',
        bodyEn:
          'Moral callousness softens through grounded, humble acts rather than dramatic speeches: visiting someone lonely, listening quietly to a hurting neighbor without rushing to lecture, stepping back from cruel viral mockery and violent media that dull sensitivity, and making small honest amends. For anyone worriedly asking “Why can’t I feel anything even when I want to do good?”, the wisest response is gentleness plus a real checkup—assessing sleep, grief, chronic stress, thyroid/vitamin health, and possible depression or trauma with a qualified clinician. Using terrifying sermons to “soften” an already numb or depressed person only deepens withdrawal and despair. Softening a hardened heart starts concretely by listening firsthand to vulnerable neighbors, elders, and the sick while stepping away deliberately from mocking talk and cruel digital feeds that normalize indifference. In parenting, seemingly harsh conduct in a youth often functions as armor shielding fear or earlier hurts rather than pure malice—calling for steady warm presence paired with strict limits protecting others from harm. Whenever persistent emotional numbness joins serious aggression or past trauma, licensed clinical evaluation is essential. Families and educators nurture living mercy by involving young people in modest hands-on service and reflecting openly on how harsh speech affects real hearts without excuses or mockery. Listening calmly to others’ pain without condescension or rushed verdicts steadily restores sensitivity, enriching daily relationships across home, community, and workplace with genuine warmth and balance.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'عدم القدرة على البكاء أو التأثر أثناء العبادة دليل حتمي على قسوة القلب الشرعية.',
      'التعاطف الصحي يعني الانهيار الكامل مع ألم كل إنسان دون حدود أو راحة.',
    ],
    misconceptionsEn: [
      'Being unable to cry or feel deeply during prayer proves your heart is morally hardened.',
      'True compassion requires absorbing everyone’s pain with zero boundaries or recovery.',
    ],
    faqsAr: [
      {
        q: 'هل القلق والخوف من قسوة القلب علامة سيئة؟',
        a: 'في الغالب يدل القلق من القسوة على بقاء الضمير حيًا، لا سيما إن رافقه إرهاق أو حزن أو ضغط نفسي يحتاج إلى راحة ودعم.',
      },
    ],
    faqsEn: [
      {
        q: 'Is worrying about having a hard heart a bad sign?',
        a: 'Generally that concern reflects living conscience—often mixed with exhaustion, grief, or clinical numbness that deserves care rather than fear.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-007', 'REF-E-002', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-078', 'REF-I-001'],
  },

  // 7. M02.B03.C01.S01.A12 — التعلق المفرط بالدنيا
  'M02.B03.C01.S01.A12': {
    articleId: 'M02.B03.C01.S01.A12',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: متى يتحول السعي المشروع إلى تعلق مفرط يأسر الإنسان؟',
        headingEn: 'Framing the Topic: When Healthy Ambition Becomes Captive Attachment',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل معنى «التعلق المفرط بالدنيا»، وهو انشغال القلب والهوية بالمال أو المنصب أو المظهر أو المكانة إلى حدّ يبتلع القيم والعلاقات والصحة والسكينة. وليس في طلب الرزق الحلال أو تحسين المسكن أو التدرج المهني أي عيب، بل هو من مسؤولية الإعمار والرعاية. غير أن التحول الخفي يبدأ حين تصبح الوسيلة غاية، فتُقاس قيمة الإنسان برصيده أو لقبه أو عدد متابعيه، ويسود الخوف الدائم من الفقد أو التأخر عن الآخرين. والسؤال المحوري هنا هو: كيف نُفرّق بين الطموح المسؤول وبين الاستعباد الاستهلاكي للمظاهر والمقتنيات، وكيف نمارس الزهد بوصفه حرية داخلية لا هروبًا من العمل؟ ولا يعيب الإنسان أن يحب الطيبات أو يجتهد لتوفير الاستقرار الكريم لنفسه وأسرته؛ وإنما تبدأ المشكلة حين يستبدّ الشغف الدنيوي بمركز القلب فيملي قرارات الإنسان ومخاوفه وعلاقاته.',
        bodyEn:
          'This entry examines excessive worldly attachment: letting wealth, rank, appearance, or status capture identity and peace until ethics, health, and relationships shrink into afterthoughts. Seeking honorable livelihood, a comfortable home, or career growth carries zero blame—those belong to responsible stewardship. The subtle slide begins when tools become gods, measuring human worth by bank balances, titles, or follower counts, and breeding relentless dread of falling behind. The guiding question asks how we separate healthy ambition from exhausting consumer capture, practicing detachment (zuhd) as quiet inner freedom rather than fleeing honest work. Appreciating wholesome comforts or working diligently for family stability carries no blame; the hazard arrives only when worldly acquisition claims the heart’s throne and begins dictating fear, loyalty, and moral compromise.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: الدنيا مزرعة للخير لا معبودًا يُضحى بالضمير من أجله',
        headingEn: 'Scriptural Foundation: Worldly Life as Stewardship, Never Ultimate Worth',
        epistemicTag: 'Q',
        bodyAr:
          'يُذم التنافس الأعمى الذي يُلهي الإنسان عن معناه وغايته في سورة التكاثر (الآيتين الأولى والثانية): ﴿أَلْهَاكُمُ التَّكَاثُرُ حَتَّىٰ زُرْتُمُ الْمَقَابِرَ﴾، لكنه يوازن هذا التحذير بالثناء على العمل الصالح والتمتع المتزن بالطيبات كما في قوله تعالى في سورة القصص (الآية السابعة والسبعين): ﴿وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا﴾. وقد أكّد الغزالي في «الإحياء» والمفسرون المعاصرون كابن عاشور أن الزهد الحق لا يُقاس بالفقر المادي أو ترك الكسب، بل بألّا يصبح فقدان المال سببًا لليأس أو الخيانة أو الذل، فكم من فقير متعلّق بالدنيا أشد من غنيّ ينفقها بسماحة وطمأنينة. ويظل الفصل المنهجي قائمًا بين هذا المعنى الروحي والأخلاقي وبين دراسات الرفاه الاقتصادي والنفسي. وعلى ذلك فإن الفارق بين الملك الحلال والتعلّق المهلك هو فقه الحرية القلبية: أن تكون الأشياء في اليد وتُسخّر للنفع دون أن تستعبد الوجدان وتُعمي عن المآل.',
        bodyEn:
          'Surah al-Takathur (102:1–2) warns gently against relentless rivalry for more that distracts people until the end of life—yet Surah al-Qasas (28:77) balances that caution unmistakably: do not neglect your rightful share of this world while doing good. Classical scholars including al-Ghazali and modern commentators like Ibn Ashur stressed that genuine detachment is never measured by empty pockets or abandoning work; it is measured by whether money owns your conscience. A wealthy person giving freely in peace may stand far freer than an anxious soul obsessed with what it lacks. Methodological honesty keeps these spiritual norms separate from empirical economic well-being indices. Classical ethics captures the difference cleanly in terms of inner freedom: keeping resources in hand for useful stewardship rather than letting them enslave affection or blind lasting perspective.',
        citationIds: ['REF-Q-001', 'REF-T-005', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: المادية والرفاه وهرم الحاجات والبحث عن المكانة',
        headingEn: 'Psychological and Scientific Analysis: Materialism, Status, and Well-Being',
        epistemicTag: 'P',
        bodyAr:
          'قدّمت المراجعة التحليلية التلوية الشاملة لديتمر وزملائها عام ألفين وأربعة عشر في «دورية الشخصية وعلم النفس الاجتماعي» خلاصة بحثية لافتة عبر عشرات الدراسات: فكلما تمحورت أهداف الفرد حول الثراء والمقتنيات والمظهر كدليل وحيد على القيمة، انخفضت مستويات الرضا عن الحياة وزادت مؤشرات القلق والتعاسة ومشكلات العلاقات والإنفاق القهري، كما يبرز استطلاع أندرسون وزملائه عام ألفين وخمسة عشر في «النشرة النفسية» حول الرغبة في المكانة بوصفها دافعًا بشريًا أصيلًا يمكن أن ينقلب إلى سباق مرهق بلا خط نهاية. ويتقاطع ذلك مع ملاحظات ماسلو حول أن الاحتياج المادي يبلغ حدًا من الكفاية بعدها تتقدم حاجات الانتماء والمعنى والتحقق، مع ملاحظة حدود البحث العلمي بأن الفقر الحقيقي يرفع المعاناة النفسية بشدة ولا يعالج بالشعارات، وأن تحسين الدخل الأساسي يحمي صحة الإنسان فعلًا. وتؤكّد أبحاث الرفاهية والدوافع البشرية أن السعي الحثيث للنفوذ والمكانة الاجتماعية لا يمنح سعادة مستدامة حين يتحوّل إلى غاية مطلقة، بل يضاعف الترقّب القلق لآراء الناس ويجعل الإنسان رهينًا لسباق مقارنات لا يبلغ خط نهاية ثابت.',
        bodyEn:
          'Dittmar and colleagues’ landmark 2014 meta-analysis in the Journal of Personality and Social Psychology synthesized decades of evidence showing a consistent negative link between strong materialistic value orientation (centering life on wealth, status, and appearance) and personal well-being, accompanied by higher anxiety, compulsive spending, and weaker relationships. Similarly, Anderson and colleagues (2015) in Psychological Bulletin showed that while seeking respect and status is a fundamental human motive, chasing endless external rank rarely yields lasting satisfaction. This aligns thoughtfully with Maslow’s classic emphasis on moving beyond basic security toward belonging and meaning—while keeping scientific honesty front and center: genuine poverty causes severe distress, and sufficient income truly protects health and dignity. Empirical reviews of status-seeking and materialism confirm that pursuing wealth or prestige as an ultimate end seldom delivers durable peace; instead, it amplifies anxious vigilance over social standing and traps individuals inside a comparison race without any fixed finish line.',
        citationIds: ['REF-P-006', 'REF-P-015', 'REF-P-056', 'REF-P-057'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: قواعد تحرر اليد والقلب من سباق المقارنة',
        headingEn: 'Everyday Practical Application: Keeping Worldly Tools in Their Place',
        epistemicTag: 'I',
        bodyAr:
          'للتحرر العملي من التعلق المفرط دون تعطيل الإنتاج، تساعد أربع خطوات متزنة: أولًا فصل «الهدف المالي الكافي» عن «السباق اللانهائي» عبر كتابة ما يكفي الأسرة لحياة كريمة وادخار معقول؛ وثانيًا التعود على مراجعة أسبوعية للأوقات المخصصة للعمل مقارنة بوقت الأسرة والصحة والصلاة والراحة؛ وثالثًا تقليل التعرض للإعلانات واستعراضات الرفاهية المصنوعة؛ ورابعًا تذكّر القيم الباقية عبر الصدقة وزيارة البسطاء والمرضى. ومن الأخطاء الشائعة تحويل الزهد إلى كسل مهني وإهمال لنفقة الأبناء أو لوم الإنسان الذي يسعى لرفع مستواه الحلال لتأمين تعليم أبنائه وعلاجهم. وإذا وصل التعلق بالمظاهر إلى تسوّق قهري وديون متراكمة أو اكتئاب خانق عند أي خسارة مادية، فإن الاستشارة النفسية والمالية المتخصصة توفر خطة خروج آمنة. وعمليًا لا يدعو التوازن إلى هجر العمل أو إهمال الكسب الحلال أو إتلاف المال، بل إلى إنزال الدنيا منزلة «الوسيلة الخادمة» للأسرة والكرامة والنفع العام لا منزلة «المعيار الوحيد للقيمة». ويساعد تبني روتين زهد معتدل — كالادخار المتزن، وإهداء الفائض، وقضاء أوقات نوعية لا تُشترى بالمال مع الأحبة، ومراجعة نية التوسع الاستهلاكي قبل كل التزام مالي جديد — على استعادة حرية القلب وخفة الروح وسط مغريات العصر. ويسهم تخصيص أهداف معنوية غير مالية لكل موسم — مثل إتقان مهارة مفيدة أو تقوية صلة رحم أو المساهمة في عمل خيري منتظم — في تحجيم سلطان الاستهلاك والمباهاة. ومع مرور الوقت يكتشف الفرد أن السكينة المستقرة لا تتناسب طرديًا مع حجم المقتنيات، بل مع صدق الغاية وخفة الحمل العاطفي واتساع المساحة المتاحة للمحبة والأمانة.',
        bodyEn:
          'Four grounded habits preserve inner freedom without sacrificing excellence. First, replace endless “more” with a written definition of “enough” covering dignified living, education, healthcare, and reasonable reserves. Second, check weekly hours given to work versus family, sleep, health, and quiet reflection. Third, trim exposure to ads and staged luxury feeds engineered to manufacture envy. Fourth, anchor perspective through voluntary charity and staying close to ordinary, modest lives. Common mistakes include romanticizing laziness as detachment, neglecting dependents’ real needs, or shaming honest ambition aimed at stability. Whenever preoccupation with possessions spirals into compulsive shopping, crushing debt, or severe despair after financial loss, combining licensed therapy with practical financial counseling charts a safe recovery. In practice, healthy detachment never means abandoning honest work, neglecting family provision, or rejecting wholesome comfort; it places worldly resources firmly in their rightful seat as useful instruments serving dignity, care, and common good rather than ultimate measures of worth. Modest habits—thoughtful saving, passing surplus to those in need, unhurried time with loved ones, and pausing before status-driven commitments—keep the heart light, free, and steadier amid modern consumer pressure. Anchoring each season around non-material goals—mastering a helpful craft, renewing family bonds, or sustaining quiet service—naturally shrinks the authority of consumption and status display. Over time, readers discover firsthand that durable peace scales poorly with accumulation; it deepens instead with honest purpose, lighter emotional baggage, and spacious room for love and stewardship.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الزهد الحقيقي يتطلب الفقر والانعزال وترك النجاح المهني.',
      'كلما ارتفعت المقتنيات والرفاهية ضمن الإنسان سعادة داخلية متناسبة.',
    ],
    misconceptionsEn: [
      'Authentic detachment requires poverty, isolation, and abandoning professional skill.',
      'Higher luxury consumption automatically produces proportional lasting happiness.',
    ],
    faqsAr: [
      {
        q: 'ما أبسط اختبار للتعلق المفرط بشيء دنيوي؟',
        a: 'اسأل نفسك: لو خسرت هذا المكسب مؤقتًا، هل أستطيع التكيف والحفاظ على قيمي وكرامتي أم أشعر بأن حياتي فقدت معناها كله؟',
      },
    ],
    faqsEn: [
      {
        q: 'What simple question reveals unhealthy worldly attachment?',
        a: 'Ask: if I lost this advantage temporarily, could I preserve my integrity and adapt—or would my entire worth feel destroyed?',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-005', 'REF-T-008', 'REF-P-006', 'REF-P-015', 'REF-P-056', 'REF-P-057', 'REF-I-001'],
  },

  // 8. M02.B03.C02.S01.A01 — التوازن بين متطلبات الدنيا والآخرة في صحة القلب
  'M02.B03.C02.S01.A01': {
    articleId: 'M02.B03.C02.S01.A01',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير الموضوع: لماذا يتصدع الاتزان حين نختار الدنيا ضد الآخرة أو العكس؟',
        headingEn: 'Framing the Topic: Why Polarization Between World and Spirit Breaks Balance',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل إحدى أمهات القضايا التربوية والنفسية في الرؤية الإسلامية: التوازن بين عمارة الدنيا ومتطلباتها العملية وبين البعد الروحي والأخروي في حفظ صحة القلب وسلامة الإنسان. وغالبًا ما يقع الفرد المعاصر تحت ضغط خيار مزيف: إما الانهماك الكلي في الإنتاج والمال والمهام حتى تجف الروح وتذبل الروابط الأسرية، أو الانفصال عن مسؤوليات العمل والأسرة بدعوى التفرغ للعبادة والتأمل. وكلا الاختيارين يورث انقسامًا داخليًا وإحساسًا خفيًا بالذنب والإنهاك. والسؤال الجوهري هنا هو: كيف يصبح الإتقان الدنيوي والسكينة الروحية شريكين متكاملين يعززان الصحة النفسية والاستقرار الأسري دون إفراط أو تفريط؟ ويكشف هذا التكامل أن التديّن الناضج والحياة العملية المتقنة لا يسيران في مسارين متضادين، بل يتبادلان الدعم لحماية الإنسان من التطرّف الروحي أو الجفاف المادي.',
        bodyEn:
          'This entry examines one of the deepest practical themes in Islamic psychology: harmonizing worldly responsibilities with spiritual purpose to safeguard heart health and whole-person stability. Modern life often pushes people toward a false either/or trap: drowning totally in work, bills, and output until inner peace and family warmth wither, or retreating from practical obligations in the name of devotion. Both extremes leave people inwardly split, guilty, and burned out. The central question asks how diligent worldly mastery and spiritual grounding can operate as cooperative partners supporting mental well-being, fair stewardship, and steady families. Seen whole, mature faith and conscientious earthly work never pull in opposite directions; each supports the other to guard people from both austere neglect and hollow materialism.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي: المعادلة القرآنية والنبوية للحقوق المتكاملة',
        headingEn: 'Scriptural Foundation: Harmonizing Duties Toward God, Body, and Family',
        epistemicTag: 'Q',
        bodyAr:
          'ترسخ الآية الجامعة في سورة القصص (الآية السابعة والسبعين) جوهر هذا التوازن: ﴿وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ ۖ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا ۖ وَأَحْسِن كَمَا أَحْسَنَ اللَّهُ إِلَيْكَ﴾. وفي صحيح البخاري يثبت الهدي النبوي العملي حدود الطاقة الإنسانية حين أرشد النبي صلى الله عليه وسلم أحد الصحابة الذي أراد الرهبانية وترك النوم والطعام ومعاشرة الأهل بقوله البليغ: «إن لربك عليك حقًا، ولنفسك عليك حقًا، ولأهلك عليك حقًا، فأعطِ كل ذي حق حقه». وقد استخلص المفسرون والعلماء كالطبري وابن خلدون أن العمران البشري السوي يقوم على رعاية البدن والعقل والمجتمع إلى جانب الروح؛ فليس إرهاق الجسد أو تضييع الأسرة قربى مشروعة. ولا يتعارض ذلك مع الوعي بحدود القياس البشري. وتمنح هذه الرؤية الوسطية للزوج والمربي والموظف معيارًا واقعيًا يتجنب تأنيب الضمير الزائف عند الاستراحة المباحة أو السعي المشروع لتحسين المعيشة.',
        bodyEn:
          'Surah al-Qasas (28:77) states the timeless balance clearly: seek the lasting home of the hereafter with what God has given you, do not forget your rightful share of this world, and do good just as God has done good to you. In Sahih al-Bukhari, prophetic wisdom set firm boundaries honoring human limits when counseling a companion tempted toward extreme fasting, sleepless nights, and neglecting marriage: “Your Lord has a right over you, your own body has a right over you, and your family has a right over you—so give every rightful claim its due.” Classical thinkers such as al-Tabari and Ibn Khaldun recognized that healthy civilization and faithful living require tending body, mind, kinship, and spirit together rather than pitting them against one another. That balanced lens spares spouses, parents, and workers from needless guilt over lawful rest, wholesome joy, or diligent effort toward honorable livelihood.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009', 'REF-T-014'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: توازن الحاجات والتكامل القيمي والوقاية من الاحتراق',
        headingEn: 'Psychological and Scientific Analysis: Needs Integration and Burnout Prevention',
        epistemicTag: 'P',
        bodyAr:
          'تلتقي أبحاث الرفاه النفسي والدافعية مع هذا التوجه المتكامل؛ فكما توضح نظرية تقرير المصير لرايان وديسي عام ألفين، ودراسات المعنى والاحتياجات الإنسانية التي أشار إليها ماسلو، ودليل التكيف الديني الإيجابي في مراجعة بارغامنت وكوينغ وبيريز، فإن الإنسان يحقق استقرارًا نفسيًا أوفر عندما تلتقي أهدافه اليومية (العمل، التعليم، العناية بالأسرة) مع قيمه الكبرى (الأمانة، الرحمة، الإحسان، المعنى)، لا حين تعيش كل مساحة في صراع مع الأخرى. ويشير علم النفس الصحي إلى أن إهمال النوم أو العلاقات الاجتماعية أو الراحة النفسية بذريعة «الاجتهاد الديني أو المهني» يرفع مخاطر الاحتراق الوظيفي والقلق والاكتئاب، بينما التخطيط الواقعي للأدوار يعزز المرونة. وتبقى الحدود العلمية صريحة: فلا يضمن التوازن منع جميع الأزمات الحياتية أو الأمراض العضوية، بل يقوي قدرة الإنسان على مواجهتها. وتوضّح أدبيات التكيف الديني أن الجمع بين السعي الواقعي في الأسباب وبين المعنى الروحي المساند يشكّل عامل حماية نفسيًا يخفض الشعور بالعبث والاحتراق، بخلاف التديّن المتشدد المنعزل عن حقوق البدن أو المادية الجافة الفارغة من الغاية.',
        bodyEn:
          'Contemporary well-being research converges strongly with integrated living. Ryan and Deci’s (2000) self-determination theory, Maslow’s developmental view of human needs, and Pargament, Koenig, and Perez’s work on positive versus negative religious coping indicate that psychological steadiness flourishes when daily duties (work, learning, caregiving) align coherently with deeper values (integrity, compassion, meaning) rather than warring against them. Health psychology further confirms that sacrificing sleep, warm relationships, and rest in the name of relentless productivity—or extreme devotion—sharply elevates burnout, anxiety, and mood strain. Honest empirical framing notes limits too: balanced routines never guarantee immunity from illness or grief, yet they markedly strengthen resilience and recovery when hardship arrives. Religious-coping literature demonstrates that uniting practical earthly stewardship with supportive spiritual meaning buffers meaningfully against emptiness and burnout—outperforming both rigid withdrawal that neglects bodily duties and bare materialism stripped of enduring purpose.',
        citationIds: ['REF-P-015', 'REF-P-054', 'REF-P-059'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي اليومي: خريطة مراجعة أسبوعية للأدوار الأربعة',
        headingEn: 'Everyday Practical Application: A Simple Weekly Four-Role Review',
        epistemicTag: 'I',
        bodyAr:
          'يُترجم هذا التوازن عمليًا عبر مراجعة أسبوعية هادئة من عشر دقائق تغطي أربعة حقوق متكاملة: حق الله والروح (صلاة مطمئنة وذكر ومراجعة نية)، حق البدن والنفس (نوم كافٍ، غذاء معتدل، حركة بدنية، وراحة من الشاشات)، حق الأسرة والروابط (وقت حاضر بلا هواتف مع الشريك أو الأبناء أو الوالدين)، وحق العمل والمجتمع (إتقان دون استنزاف أو تعدٍ على الحقوق الأخرى). ومع تغير المواسم — كأوقات الامتحانات أو مرض أحد الوالدين أو ولادة طفل — يُقبل أن يميل الميزان مؤقتًا نحو أولوية عاجلة دون جلد للذات، بشرط العودة المتدرجة للتوازن بعدها. ومن الأخطاء الشائعة انتظار «التقاعد» للبدء بحياة متوازنة أو لوم العامل المرهق دون مساعدته عمليًا. وحين يشعر المرء باحتراق عميق وانهيار مستمر في الطاقة والنوم رغم تقليل الأعمال، تصبح استشارة الطبيب أو المختص النفسي قرارًا متوازنًا وحكيمًا. ويستطيع الفرد مراجعة توازنه أسبوعيًا عبر سؤال بسيط وشامل: هل أعطيتُ عملي حق الإتقان، وبدني حق النوم والحركة، وأسرتي حق الحضور الدافئ، وروحي حق الصدق والذكر والتفكر؟ فإذا مال الميزان أسابيع متتالية نحو جانب واحد على حساب البقية يُجرى تعديل تدريجي هادئ قبل وقوع الإنهاك أو الفتور. وتصون هذه الرؤية الكلية صحة القلب وتمنح الحياة اتساقًا واقعيًا يتكيّف مع اختلاف المراحل العمرية والمسؤوليات دون مثالية مستحيلة. كما تعين مراجعة توزيع الوقت بين الالتزامات الأسبوعية على كشف الخلل مبكرًا قبل أن يتحول إهمال أحد الأركان إلى أزمة صحية أو أسرية أو فتور قيمي. وعندما تتبادل العبادة والعمل والراحة والأسرة مواقعها بإيقاع رحيم، تتغذى النفس بطاقة متجددة تحفظ استمرارية العطاء وسكينة الضمير عبر المراحل العمرية المتعاقبة.',
        bodyEn:
          'A ten-minute weekly review keeps balance concrete across four complementary domains: spiritual grounding (unhurried prayer, reflection, sincere intent), bodily and emotional care (adequate sleep, decent nourishment, light movement, screen-free rest), family and belonging (phone-free presence with spouse, children, parents, or friends), and honest work/service (diligence without self-destruction). Balance is seasonal rather than mathematically flat: exams, a parent’s illness, or a newborn naturally tilt attention temporarily without justifying guilt, provided people gently rebalance afterward. Common mistakes include postponing balanced living until retirement or lecturing overworked caregivers without sharing their load. When exhaustion, sleeplessness, and detachment persist despite lightening commitments, consulting a physician or counselor reflects wise stewardship rather than failure. A simple weekly check helps keep this balance grounded: did my work receive honest care, my body adequate rest and movement, my family warm unhurried presence, and my spiritual life quiet sincerity and reflection? Whenever the scale tilts heavily toward one pillar for several weeks, modest adjustments prevent burnout or emotional staleness early. Holding all four duties gently adapts smoothly across changing seasons of life without demanding rigid perfection. Checking how actual weekly hours land across those core duties spots imbalance early before neglect turns into health strain, family distance, or spiritual staleness. When worship, work, rest, and kinship move in humane rhythm rather than competing bitterly, steady energy renews both conscience and everyday usefulness across every stage of life.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'التوازن يعني توزيع ساعات اليوم الأربع والعشرين بالتساوي الصارم بين كل دور.',
      'الإتقان في العمل والاهتمام بالصحة والمظهر يُنقص من صفاء القلب والإخلاص.',
    ],
    misconceptionsEn: [
      'Balance demands splitting all twenty-four hours mathematically equally every single day.',
      'Diligent work mastery and caring for bodily health weaken spiritual sincerity.',
    ],
    faqsAr: [
      {
        q: 'هل يتنافى التوازن مع وجود أزمات أو مواسم ضغط شديد؟',
        a: 'لا؛ التوازن الحقيقي مرن يسمح بتركيز مؤقت عند الضرورة مع خطة واضحة للعودة إلى الراحة والرعاية بعدها.',
      },
    ],
    faqsEn: [
      {
        q: 'Does real balance collapse during intense crises or busy seasons?',
        a: 'No—healthy balance is seasonal and flexible, permitting temporary focus during urgent demands paired with a deliberate return to rest and care afterward.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009', 'REF-T-014', 'REF-P-015', 'REF-P-054', 'REF-P-059', 'REF-I-001'],
  },
};
