import type { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 49 (v49.0.0) — Volume VIII, Book 4 (M08.B04): السلوك الاجتماعي (Social Behavior)
 * Part B: Entries A06 through A10 (5 of 10 newly authored entries in M08.B04).
 * Strict epistemic separation (Q / S / T / P / I), zero script mixing, zero raw IDs/HTML/inline bullets.
 */

const PHASE49_DATE = '2027-01-01';

export const AUTHORED_M08_B04_B: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 6. M08.B04.C01.S01.A06 — التعصب (Fanaticism & Bias) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B04.C01.S01.A06': {
    articleId: 'M08.B04.C01.S01.A06',
    lastRevisedAt: PHASE49_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة التاسعة والأربعين (الكتاب الرابع من المجلد الثامن: السلوك الاجتماعي). يتناول التعصب العقلي والفئوي والقبلي والمذهبي والتمييز بين الالتزام المبدئي الواعي والانغلاق التعصبي ضمن تصنيف حساسية مرتفع.',
    editorialNoteEn:
      'Phase 49 new authoring (Volume VIII, Book 4: Social Behavior). Examines ideological, tribal, sectarian, and cognitive fanaticism, clearly separating principled conviction from rigid partisan bias under elevated sensitivity.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_fanaticism',
        headingAr: 'تعريف التعصب وتمييزه عن الثبات المبدئي والانتماء الصحي',
        headingEn: 'Defining Fanaticism vs. Principled Conviction and Healthy Loyalty',
        epistemicTag: 'I',
        bodyAr:
          'التعصب حالة ذهنية وانفعالية يتصلب فيها المرء لرأي أو جماعة أو هوية فرعية إلى درجة تغلق باب المراجعة والنقد العادل، وتُحيل كل مخالف إلى عدو مشكوك في نيته وإن قدّم حجة واضحة أو التزم بالإنصاف. ويجب التمييز الدقيق بين التعصب المذموم وبين الثبات المبدئي الواعي؛ فصاحب القناعة الراسخة يحترم الدليل، ويعترف بحدود معرفته، ويفرّق بين الخطأ الفكري وحرمة الإنسان، ويلتزم بالعدل مع من يخالفه، أما المتعصب فيغلّب شعار الجماعة أو الذات على الحقيقة، ويرفض سماع الرأي الآخر لمجرد مصدره، ويضخّم الفروق الجزئية حتى تمحو المساحات الإنسانية المشتركة. ويتنوع التعصب بين فكري وديني مذهبي وقبلي وعنصري ورياضي وسياسي، لكنها جميعًا تشترك في آلية واحدة: إغلاق العقل وتعليق الميزان.',
        bodyEn:
          'Fanaticism and rigid bias describe a mental and emotional posture in which devotion to a viewpoint, faction, or subgroup hardens so tightly that fair questioning and evidence lose authority, turning every dissenter into a suspect adversary regardless of sincerity or proof. Clear framing distinguishes destructive fanaticism from principled conviction: a person of mature conviction respects evidence, acknowledges limits of knowledge, separates mistaken ideas from human dignity, and remains fair toward critics; the partisan zealot places group identity above truth, dismisses arguments merely for who speaks them, and inflates secondary disputes until shared humanity disappears. Whether ideological, sectarian, tribal, political, or sporting, every flavor runs on the same core engine: closing inquiry and suspending the moral scale.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_fanaticism',
        headingAr: 'التحذير من الغلو والعصبية والظلم في القرآن والسنة',
        headingEn: 'Scriptural Warnings Against Extremism, Tribalism, and Bias',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم ميزان الإنصاف في مواجهة الهوى الفئوي والتحيز العقلي بوضوح قاطع؛ فيأمر بالعدل وإن مسّ الذات أو القرابة في قوله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ بِالْقِسْطِ شُهَدَاءَ لِلَّهِ وَلَوْ عَلَىٰ أَنفُسِكُمْ أَوِ الْوَالِدَيْنِ وَالْأَقْرَبِينَ﴾ (سورة النساء: 135)، وينهى عن التحامل المسبق على المخالف في المائدة (5:8)، كما يحذر من التفرق والشقاق وإعجاب كل جماعة بما عندها وحدها. وفي السنة النبوية الصحيحة يُسقط النبي صلى الله عليه وسلم كل دعوى عصبية جاهلية تضع الولاء الأعمى للجماعة فوق الحق والعدل، ويحذر من الغلو ومجاوزة الحد في الدين والرأي، بما يؤكد أن الولاء الشرعي الصحيح يتبع الحق أينما كان ولا يُقاس بقرب المتكلم من دائرة الهوى أو القبيلة.',
        bodyEn:
          'The Quran places impartial truth-telling squarely above self-interest and group loyalty: "O you who have believed, be persistently standing firm in justice, witnesses for Allah, even if it be against yourselves or parents and relatives" (Surah al-Nisa, 4:135), reinforced by the prohibition against letting hatred of a people erode justice (Surah al-Maidah, 5:8). It also warns against fracturing into hostile sects where each faction exults exclusively in its own narrow share. Authentic Prophetic tradition rejects blind tribalism and extremism unequivocally, anchoring belonging in justice and truth rather than partisan pride. True moral loyalty follows evidence and fairness wherever they stand rather than shielding insiders who cross the line.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_fanaticism',
        headingAr: 'تشخيص الجمود والهوى عند مفكري التراث الإسلامي',
        headingEn: 'Classical Diagnoses of Dogmatism and Partisan Passion',
        epistemicTag: 'T',
        bodyAr:
          'يحذّر الغزالي في «إحياء علوم الدين» من آفة المراء والتعصب في المناظرات، مبينًا أن المتعصب يبحث عن تغليب قوله لا عن ظهور الحق، وقد يغتمّ إذا أجرى الله الصواب على لسان خصمه مع أن المؤمن المنصف يفرح بوضوح الحق من أي جهة جاء. ويضيف ابن حزم في «الأخلاق والسير» قاعدة تربوية راقية حين يصف الغضب عند سماع الحجة المخالفة بأنه دليل ضعف في الحجة ومرض في طلب المعرفة. أما ابن خلدون في «المقدمة» فيميز بدقة بين العصبية الاجتماعية المعتدلة بوصفها رابطة تعاون وحماية عمرانية، وبين التعصب الأعمى المفسد حين يتحول إلى عدوان وإقصاء ومنع للتفكير والتجديد وتعايش الناس.',
        bodyEn:
          'Classical Islamic thinkers diagnosed partisan rigidity with remarkable psychological acuity. Al-Ghazali warns that contentious debaters often fight to protect personal status rather than uncover truth—feeling bitter if an opponent voices a sound point, whereas a sincere seeker welcomes clarity regardless of source. Ibn Hazm observes similarly that reacting with anger when met by counter-evidence signals weak footing and wounded ego rather than confidence in truth. In his social philosophy, Ibn Khaldun distinguishes carefully between constructive social cohesion that enables mutual protection and blind fanaticism that poisons governance, blocks self-correction, and fuels endless cycles of factional exclusion.',
        citationIds: ['REF-T-004', 'REF-T-005', 'REF-T-014'],
      },
      {
        key: 'empirical_research_fanaticism',
        headingAr: 'الآليات النفسية للتحيز بين المجموعات وسبل خفضه',
        headingEn: 'Empirical Insights into Intergroup Bias and Reducing Polarization',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر المراجعات الاجتماعية الحديثة في علم النفس الاجتماعي أن التعصب يتغذى من آليتين متكاملتين: الانحياز التفضيلي للمجموعة الداخلية مقابل تنميط المجموعة الخارجية، ونزع الصفات الإنسانية الدقيقة عن المخالفين كما أوضحت مراجعة هاسلام (2006). في المقابل يقدم التحليل التلوي الواسع لبيتيغرو وتروب (2006) دليلًا تجريبيًا مهمًا على أن التماس الإيجابي المتكافئ بين المجموعات يرتبط بانخفاض التحيز والصورة النمطية حين تحضره الأهداف المشتركة والدعم المؤسسي العادل. كما تضيف أبحاث دوفيديو وغايرتنر وساغوي (2009) أن توسيع دائرة الهوية المشتركة — دون محو الخصوصيات الثقافية أو القناعات الفردية — يخفف من منطق الانقسام الصارم. وتظل هذه النتائج وصفية تكشف ديناميات الإدراك الجماعي وتقرن النجاح الفعلي بتوفر العدالة الواقعية.',
        bodyEn:
          'Contemporary social psychology identifies two interlocking drivers beneath fanaticism: automatic favoritism toward one’s ingroup paired with flattening stereotypes about outsiders, and the harsher step of dehumanization documented in Haslam’s integrative review (2006). Counterbalancing these dynamics, Pettigrew and Tropp’s broad meta-analysis (2006) demonstrates that constructive contact across group boundaries correlates reliably with lowered prejudice under equal status, shared goals, and fair institutional norms. Research on common ingroup identity by Dovidio, Gaertner, and Saguy (2009) adds that framing wider shared commitments without erasing distinctive heritages softens rigid us-versus-them divisions. These empirical findings map group cognition honestly while reinforcing that dialogue works best alongside tangible fairness.',
        citationIds: ['REF-P-045', 'REF-P-112', 'REF-P-114'],
      },
      {
        key: 'practical_intellectual_humility',
        headingAr: 'تطبيقات عملية للتحرر من التعصب وتنمية التواضع الفكري',
        headingEn: 'Practical Habits for Overcoming Bias and Cultivating Humility',
        epistemicTag: 'I',
        bodyAr:
          'التحرر من التعصب يبدأ بتدريب عقلي وأخلاقي متواصل داخل البيت والمدرسة والمنصات الرقمية. ومن أنجع التمارين اختبار «أفضل صياغة لحجة المخالف»: أي أن يستطيع المرء شرح وجهة نظر من يختلف معه بلغة محايدة منصفة قبل أن يبدأ بالرد عليها، لأن ذلك يكسر النمط الجاهز ويبدد الهجوم على صور كاريكاتيرية وهمية. كما يسهم تنويع مصادر القراءة والانفتاح على الحوار الهادئ مع أناس ذوي خلفيات وتجارب مغايرة في توسعة الأفق ومنع التقوقع داخل غرف الصدى الرقمية التي تعيد ترديد نفس القناعة بحدة متزايدة. وعند اكتشاف خطأ في رأي قديم، يصبح الاعتراف الشجاع به والانتقال إلى الصواب علامة قوة أخلاقية ونضج فكري يقتدي بها الأبناء والزملاء.',
        bodyEn:
          'Stepping outside rigid bias takes daily cognitive and moral practice across families, classrooms, and online feeds. One remarkably effective discipline is charitable restatement: summarizing a dissenter’s best argument fairly enough that they would recognize it before offering a critique, which immediately disrupts caricature and knee-jerk hostility. Diversifying reading habits and keeping genuine conversations alive with people from different backgrounds breaks digital echo chambers that amplify certainty while shrinking empathy. Above all, treating a corrected belief as intellectual growth rather than humiliating defeat sets an inspiring standard of courage and humility for younger generations watching closely.',
        bulletsAr: [
          'تلخيص حجة المخالف بأدق وأكثر صيغها إنصافًا قبل الشروع في مناقشتها أو رفضها.',
          'التفرقة الواعية بين صحة الفكرة وبين قيمة صاحبها وكرامته الإنسانية الثابتة.',
          'مغادرة غرف الصدى الرقمية التي تغذي الاستقطاب وتحصر الوعي في اتجاه واحد متشدد.',
          'الترحيب بتصحيح الخطأ الذاتي علنًا كعلامة على صدق البحث عن الحق لا كخسارة شخصية.',
        ],
        bulletsEn: [
          'Restate an opposing view accurately and charitably before evaluating or disagreeing with it.',
          'Separate evaluating an idea critically from judging the moral worth or dignity of the person voicing it.',
          'Step intentionally outside partisan media loops and online echo chambers that amplify outrage.',
          'Treat revising an earlier error openly as honesty and growth rather than shameful defeat.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'civic_healing_from_fanaticism',
        headingAr: 'كيف يغلق المجتمع أبواب التعصب دون التفريط بالثوابت؟',
        headingEn: 'Guarding Society Against Fanaticism Without Losing Core Values',
        epistemicTag: 'I',
        bodyAr:
          'كثيرًا ما يخشى بعض الناس من الانفتاح الفكري ظنًا أنه يفضي إلى ميوعة القيم وفقدان الهوية، والحقيقة أن النضج الفكري يحمي الثوابت أكثر بكثير مما يحميها التعصب؛ فالتعصب يُنفر القلوب ويفقر الحجة ويحول المبدأ النبيل إلى شعار غاضب يسهل التلاعب به. أما القناعة الراسخة المقترنة بالتواضع والإنصاف فتجعل الإنسان ثابتًا في أصوله، مرنًا في فروع الرأي والاجتهاد، متسع الصدر للخلاف المشروع، وقادرًا على تمييز ما يقبل الاختلاف مما لا يقبله. وبذلك يصبح التواضع المعرفي والرفق في الحوار حارسين حقيقيين للقيم الراسخة، ويمكّنان المواطنين المتنوعين من التعاون العملي الصادق لبناء مجتمع يعتز بالتعدد المنضبط ويحصّن أجياله من دوامات الاستقطاب والكراهية.',
        bodyEn:
          'People sometimes worry that intellectual humility dilutes moral identity, yet the opposite holds true in practice: fanaticism hollows out conviction by driving sincere listeners away, weakening reasoned argument, and turning noble values into angry slogans vulnerable to manipulation. Grounded faith and clear ethics paired with modesty and fairness produce steadier character—firm on core principles, thoughtful on debatable questions, spacious toward lawful diversity, and capable of distinguishing essentials from secondary preferences. When households and public institutions celebrate calm honesty over loud certainty, polarization loses its grip before it hardens into hostility, and neighbors of differing backgrounds remain free to cooperate with genuine mutual respect.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الثبات على المبدأ العادل وبين التعصب الأعمى المانع من سماع النقد والدليل.',
      'الاعتقاد بأن الإنصاف مع المخالف يعني مساواته بالصواب أو التنازل عن القناعة الذاتية.',
      'حصر التعصب في الميدان الديني وحده مع تجاهل التعصب الفكري والسياسي والقبلي والرياضي.',
    ],
    misconceptionsEn: [
      'Equating calm, principled conviction with blind fanaticism that rejects questions and evidence.',
      'Assuming fairness toward dissenters requires conceding that all viewpoints are equally true.',
      'Restricting fanaticism to religion while overlooking political, ideological, tribal, or sporting zealotry.',
    ],
    faqsAr: [
      {
        q: 'ما العلامة العملية التي تكشف تحول الالتزام إلى تعصب؟',
        a: 'تظهر العلامة عندما يغضب المرء من الدليل المخالف لا من الظلم، ويدافع عن خطأ أهل جماعته بينما يدين الخطأ نفسه إذا صدر عن غيرهم.',
      },
      {
        q: 'هل يُقاس التحرر من التعصب بالتنازل عن الهوية الدينية أو الثقافية؟',
        a: 'لا؛ فالهوية الواضحة والمتزنة تمنح الإنسان أمانًا داخليًا يمكنه من احترام الآخرين والتعاون العادل معهم دون خوف أو إقصاء.',
      },
      {
        q: 'كيف نحمي المراهقين والشباب من الاستقطاب المتطرف عبر الإنترنت؟',
        a: 'بتعليمهم مهارات التفكير النقدي والتحقق من المصادر، وتوفير مساحة آمنة لطرح الأسئلة الصعبة داخل الأسرة والمدرسة، وتوسيع صداقاتهم الحقيقية خارج الشاشات.',
      },
    ],
    faqsEn: [
      {
        q: 'What everyday sign reveals healthy conviction sliding into fanaticism?',
        a: 'A clear warning sign appears when evidence provokes anger rather than thought, or when identical misbehavior is excused among insiders yet condemned sharply among outsiders.',
      },
      {
        q: 'Does rejecting bias require giving up religious or cultural identity?',
        a: 'Not at all. A grounded, confident identity supplies inner security that makes listening calmly and cooperating fairly across differences easier, not harder.',
      },
      {
        q: 'How can families shield youth from online radicalization and polarization?',
        a: 'Cultivate critical thinking and source checking early, keep safe spaces at home for difficult questions, and encourage grounded real-world friendships beyond polarized feeds.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-004', 'REF-T-005', 'REF-T-014', 'REF-P-045', 'REF-P-112', 'REF-P-114', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 7. M08.B04.C01.S01.A07 — التأثير الاجتماعي (Social Influence) [standard]
  // ---------------------------------------------------------------------------
  'M08.B04.C01.S01.A07': {
    articleId: 'M08.B04.C01.S01.A07',
    lastRevisedAt: PHASE49_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة التاسعة والأربعين (الكتاب الرابع من المجلد الثامن: السلوك الاجتماعي). يشرح آليات التأثير الاجتماعي الإيجابية والمضللة بوصفها سياقًا عامًا يؤثر في القناعات والسلوكيات دون إلغاء المسؤولية الأخلاقية الفردية.',
    editorialNoteEn:
      'Phase 49 new authoring (Volume VIII, Book 4: Social Behavior). Explains constructive and manipulative pathways of social influence in shaping choices and norms while upholding personal moral agency and accountability.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_influence',
        headingAr: 'ماهية التأثير الاجتماعي وأوجهه البناءة والضارة',
        headingEn: 'Understanding Social Influence: Constructive and Harmful Faces',
        epistemicTag: 'I',
        bodyAr:
          'التأثير الاجتماعي هو العملية التفاعلية التي تتعدل من خلالها أفكار الإنسان أو مشاعره أو قراراته وسلوكياته نتيجة وجود الآخرين الفعلي أو المتوقع أو الرمزي، سواء عبر النصيحة المباشرة أو القدوة الصامتة أو المعايير السائدة في البيئة المحيطة. ولا يُعد التأثير الاجتماعي شرًا في ذاته؛ إذ يستمد الإنسان عبره اللغة والآداب ومهارات التعاون وقيم النزاهة من أسرته ومجتمعه وبيئات التعلم الصالحة. غير أن الإشكال ينشأ حين يتحول التأثير إلى استغلال عاطفي أو ضغط استهلاكي أو توجيه متلاعب يستثمر نقاط الضعف والحاجة إلى القبول لتمرير اختيارات تضر الفرد أو تخالف قناعاته العادلة. ومن ثم تهدف التربية الأخلاقية المتزنة إلى تنمية «وعي بالتأثير» لا عزلةً متوهمة عن المجتمع.',
        bodyEn:
          'Social influence denotes the ongoing process by which a person’s thoughts, emotions, choices, or actions shift in response to the real, implied, or symbolic presence of others—through direct persuasion, quiet modeling, or shared norms. Far from inherently harmful, social influence carries the very foundations of civilization: families, mentors, and communities pass on language, compassion, work ethic, and integrity through daily example. Trouble arises when influence becomes manipulative—exploiting insecurity, urgency, or the hunger for acceptance to steer choices against someone’s well-being or moral compass. Healthy character education therefore pursues conscious discernment toward influence rather than an unrealistic dream of total isolation from other people.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_influence',
        headingAr: 'وعي القرآن والسنة بأثر الصحبة والقدوة والمحيط',
        headingEn: 'Quranic and Prophetic Insight into Companionship and Modeling',
        epistemicTag: 'Q',
        bodyAr:
          'يلفت الوحي نظر الإنسان بدقة إلى قوة المحيط الاجتماعي في تشكيل الوجهة الحياتية والأخلاقية؛ فيحكي القرآن الكريم ندم من انقاد لرفقة السوء في قوله تعالى: ﴿يَا وَيْلَتَىٰ لَيْتَنِي لَمْ أَتَّخِذْ فُلَانًا خَلِيلًا﴾ (سورة الفرقان: 28)، ويأمر بالصبر والثبات مع الصحبة الصالحة التي تذكّر بالخير وتصون القصد. وفي السنة النبوية الصحيحة يضرب النبي صلى الله عليه وسلم المثل البليغ لحامل المسك ونافخ الكير في بيان أثر الجليس المباشر وغير المباشر على النفس والمزاج والسلوك (صحيح البخاري: 5534؛ وصحيح مسلم: 2628)، مع بقاء مبدأ المسؤولية الفردية راسخًا في القرآن في أن كل إنسان مسؤول عن اختياره ولا يسعه تعليق أفعاله كاملة على خطأ غيره.',
        bodyEn:
          'Revealed guidance recognizes the quiet strength of social environments in steering character and destiny. The Quran portrays poignant regret over surrendering judgment to destructive companionship (Surah al-Furqan, 25:28) and encourages steadiness alongside companions oriented toward sincerity and goodness. Authentic Prophetic tradition conveys this dynamic memorably through the parable of the perfume-bearer and the blacksmith’s bellows, illustrating how close company shapes character both noticeably and subtly (Sahih al-Bukhari 5534; Sahih Muslim 2628). Crucially, scriptural wisdom balances environmental realism with firm personal accountability: nobody may surrender their conscience wholesale or blame every wrong choice entirely on the crowd.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_influence',
        headingAr: 'تحليل المحاكاة وأثر البيئة في التراث التربوي الإسلامي',
        headingEn: 'Classical Educational Thought on Modeling and Environment',
        epistemicTag: 'T',
        bodyAr:
          'يؤكد ابن مسكويه في «تهذيب الأخلاق» أن الأخلاق قابلة للاكتساب والتعديل وأن معاشرة الفضلاء والتأدب بمجالس الحكمة تعيد تشكيل العادة وتعين الإنسان على تخطي الميول السلبية التي قد يعجز عنها وحده. ويبرز ابن خلدون في «المقدمة» قاعدة اجتماعية شاملة مفادها أن الإنسان ابن عوائده ومألوفه لا ابن طبيعته المجردة وحدها، مما يفسر عمق تأثير العرف العام والقدوة القيادية والبيئة الحضرية في ذوق الأجيال وطريقة عملها وتواصلها. كما يوصي المحاسبي في «الرعاية» بمراقبة لحظات الانسياق العاطفي وراء ثناء الناس أو خشية نقدهم، ليميز المرء بين ما يفعله قناعةً وإخلاصًا وما يفعله مجاراةً عابرة ترضي العيون على حساب الصدق.',
        bodyEn:
          'Classical Muslim educators treated modeling and environment as powerful moral teachers. Ibn Miskawayh explains that character matures steadily through regular association with virtuous, thoughtful people whose habits gently reinforce self-mastery beyond solitary willpower alone. Ibn Khaldun captures the broader sociological truth in his Prolegomena: human beings are deeply shaped by custom, shared milieu, and prevailing leadership norms, not abstract nature alone. Complementing both, al-Muhasibi counsels steady inward self-observation whenever praise feels intoxicating or criticism feels frightening, helping individuals tell genuine principled choices apart from performative compliance aimed merely at pleasing spectators.',
        citationIds: ['REF-T-001', 'REF-T-003', 'REF-T-014'],
      },
      {
        key: 'empirical_research_influence',
        headingAr: 'الأهداف الثلاثة للتأثير الاجتماعي وفق المراجعة العلمية الحديثة',
        headingEn: 'Three Motivational Goals of Social Influence in Research',
        epistemicTag: 'P',
        bodyAr:
          'يلخص تشالديني وغولدستين (2004) في مراجعتهما المحكمة ثلاثة أهداف نفسية كبرى تحكم استجابة الإنسان لعمليات التأثير الاجتماعي والامتثال: الرغبة في الوصول إلى «الدقة» وفهم الواقع الصحيح في المواقف الغامضة، والحاجة إلى «الانتماء» والحفاظ على علاقات قبول إيجابية مع الآخرين، والسعي إلى صيانة «تقدير ذات إيجابي» متسق مع صورة الفرد عن نفسه. وتظهر الدراسات التجريبية أن التأثير ينجح أسرع حين يخاطب هذه الدوافع معًا عبر السلطة الظاهرة أو الندرة المصطنعة أو المعاملة بالمثل أو الدليل الاجتماعي، وتكشف في الوقت نفسه أن الوعي بهذه الآليات يمنح المتلقي قدرة أكبر على التروي والمراجعة. وتقتصر هذه النتائج على وصف أنماط الاستجابة ولا تلغي إمكانية الاستقلال والاختيار الحر.',
        bodyEn:
          'In their landmark review, Cialdini and Goldstein (2004) organize everyday compliance and conformity around three core motivational goals: accuracy (wanting a reliable read on ambiguous reality), affiliation (preserving warm belonging with others), and maintaining a positive self-concept (acting consistently with valued personal identity). Empirical work reveals that persuasion succeeds most swiftly when cues such as perceived expertise, reciprocity, artificial scarcity, or crowd consensus activate those goals simultaneously—often bypassing deliberate scrutiny. Crucially, awareness of these psychological levers strengthens pause and discernment; descriptive research maps common tendencies rather than asserting helplessness before social pressure.',
        citationIds: ['REF-P-120'],
      },
      {
        key: 'practical_conscious_influence',
        headingAr: 'مهارات الوعي بالتأثير وحسن الاختيار في الحياة الواقعية والرقمية',
        headingEn: 'Building Discernment Across Real-World and Digital Influence',
        epistemicTag: 'I',
        bodyAr:
          'يمارس الإنسان العاقل دوره في التأثير الاجتماعي من موقعين متكاملين: متلقٍ واعٍ ومؤثّر مسؤول. فمن جهة التلقي، يساعد تأجيل القرارات الشرائية أو الفكرية عند الشعور باستعجال مفتعل، والتحقق من كفاءة المصدر واستقلال مصلحته، وبناء صداقات حقيقية تدعم الصدق والمراجعة، على تحصين النفس من التسويق المضلل والحشد الانفعالي. ومن جهة التأثير، يدرك الآباء والمعلمون وصناع المحتوى أن أفعالهم اليومية الصامتة أكثر تأثيرًا في الأجيال من خطبهم المطولة؛ فإبداء اللطف تحت الضغط والاعتراف بالخطأ وتحري الدقة في المعلومة يزرع قدوة إيجابية حية تحسن نوعية المحيط كله.',
        bodyEn:
          'Responsible participation in social influence involves two complementary stances: discerning receiver and conscientious contributor. As receivers, pausing before urgent pitches or trending claims, examining whether a communicator holds independent competence or hidden incentives, and cultivating friendships that welcome honest feedback shield choices from manipulative nudges. As contributors, parents, mentors, colleagues, and digital creators carry genuine moral weight: ordinary conduct under pressure—speaking accurately, keeping promises, admitting error calmly—teaches far more durably than grand speeches and lifts the quality of the whole surrounding culture.',
        bulletsAr: [
          'تمييز التأثير الناصح القائم على الحجة والاحترام عن التأثير المتلاعب المعتمد على الإحراج أو الاستعجال.',
          'مراجعة قوائم المتابعة والبيئات الرقمية دوريًا وإبعاد المحتوى الذي يغذي المقارنة المؤذية أو الاندفاع.',
          'الاستعانة بشخص أو صديق حكيم خارج الدائرة الحالية عند مواجهة قرار مصيري تحت ضغط اجتماعي.',
          'التحلي بالمسؤولية عند نشر الآراء والتجارب الشخصية وعدم تضخيم مظاهر الحياة على حساب الواقع.',
        ],
        bulletsEn: [
          'Distinguish honest persuasion built on evidence and respect from manipulation leaning on guilt or artificial urgency.',
          'Curate social feeds regularly, reducing exposure to voices driving envious comparison or impulsive spending.',
          'Consult a steady, independent mentor outside the immediate circle when facing pressured life decisions.',
          'Speak truthfully when sharing opinions or achievements online so modeled norms stay realistic and humane.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'digital_creators_responsibility',
        headingAr: 'أمانة القدوة والتأثير في عصر الشهرة الرقمية',
        headingEn: 'Ethical Stewardship in the Age of Digital Visibility',
        epistemicTag: 'I',
        bodyAr:
          'في مجتمعات التواصل الحديثة لم يعد التأثير حكرًا على العلماء أو القادة التقليديين، بل صار بإمكان مقطع قصير أو توصية سريعة أن توجه اختيارات آلاف المتابعين من المراهقين والأسر في لحظات معدودة. وتستدعي هذه القوة الواسعة وعيًا أخلاقيًا يليق بحجمها؛ إذ لا ينبغي للناشط أو المؤثر الترويج لمنتجات أو أفكار لم يتحقق من سلامتها، ولا تزييف مظاهر الثراء والنجاح السريع بما يورث الآخرين قلقًا أو يأسًا من واقعهم المعتدل، ولا إخفاء المقابل المالي وراء الإعلانات المقنّعة. كما يضطلع الجمهور بدور حاسم لا يقل أثرًا عن دور صانع المحتوى؛ فكل مشاهدة أو إعجاب أو إعادة نشر تمثل صوتًا يسهم في رفع صوت أو إطفائه، وحين يمنح الناس انتباههم وثقتهم للأصوات الصادقة النافعة لا لأصوات الصخب والإثارة الفارغة ترتفع سوية الفضاء العام كله.',
        bodyEn:
          'Modern platforms place mass influence within reach far beyond traditional scholars or civic leaders; a brief clip or casual endorsement can steer thousands of families and young viewers in minutes. Such reach demands proportional ethical stewardship: refusing to promote unverified products or misleading health claims, avoiding curated illusions of effortless luxury that sow discontent, declaring paid sponsorships transparently, and owning mistakes publicly when inaccurate advice slips out. Audiences share equal moral power in this ecosystem, because every view, click, and share quietly signals which voices deserve prominence. When ordinary readers and parents reward thoughtful integrity, measured speech, and practical benefit rather than loud outrage or empty spectacle, they gradually reshape the incentives driving contemporary culture toward healthier norms for everyone. Teaching young people to ask who benefits from a trend and what quiet habits a creator actually models turns everyday scrolling into conscious moral discernment rather than passive imitation.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن المرء يستطيع أن يعيش محصّنًا تمامًا ضد أي تأثير اجتماعي في بيئته.',
      'الخلط بين التأثير التربوي الناصح وبين التلاعب النفسي أو استغلال العاطفة.',
      'افتراض أن شهرة المتحدث أو كثرة متابعيه دليل كافٍ على صواب رأيه وأمانته.',
    ],
    misconceptionsEn: [
      'Believing personal willpower alone renders anyone completely immune to surrounding social norms.',
      'Confusing respectful guidance and positive modeling with coercive manipulation.',
      'Assuming large follower counts or popularity confirm honesty, expertise, or wisdom.',
    ],
    faqsAr: [
      {
        q: 'هل يعني تأثرنا بالبيئة أننا نفقد حرية الاختيار والمسؤولية؟',
        a: 'لا؛ فالتأثير يسهّل مسارات معينة أو يصعّب أخرى لكنه لا يسلب الإرادة الواعية، ولذلك يجتمع حسن اختيار البيئة مع تحمل المسؤولية الكاملة عن القرارات.',
      },
      {
        q: 'كيف أميّز بين النصيحة الصادقة والتلاعب الاجتماعي؟',
        a: 'النصيحة الصادقة تحترم وقتك للتفكير وتسمح لك بطلب الدليل والرفض دون عقاب أو إحراج، بينما يعتمد التلاعب على الاستعجال وتأنيب الضمير وتخويفك من خسارة القبول.',
      },
      {
        q: 'ما أقوى صورة عملية للتأثير الإيجابي في الأسرة؟',
        a: 'القدوة اليومية الهادئة: التزام الوالدين بالصدق والوفاء واحترام الآخرين وإدارة الغضب بهدوء يرسخ هذه القيم أعمق بكثير من التوجيهات اللفظية المتكررة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does admitting environmental influence remove personal moral responsibility?',
        a: 'No. Surrounding norms make some paths easier and others harder, yet conscious agency endures—making wise choice of environments and accountability for actions partners rather than opposites.',
      },
      {
        q: 'How can someone tell genuine persuasion apart from manipulation?',
        a: 'Honest persuasion welcomes questions, grants room to pause, and respects refusal without penalty; manipulation presses artificial urgency, guilt, or fear of social rejection.',
      },
      {
        q: 'What is the strongest everyday vehicle for positive influence in family life?',
        a: 'Steady daily modeling: watching parents keep promises, listen calmly, admit mistakes, and treat others fairly shapes children far more deeply than repeated lectures.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-003', 'REF-T-014', 'REF-P-120', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 8. M08.B04.C01.S01.A08 — ضغط الجماعة (Conformity & Group Pressure) [standard]
  // ---------------------------------------------------------------------------
  'M08.B04.C01.S01.A08': {
    articleId: 'M08.B04.C01.S01.A08',
    lastRevisedAt: PHASE49_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة التاسعة والأربعين (الكتاب الرابع من المجلد الثامن: السلوك الاجتماعي). يتناول ضغط الجماعة والمسايرة السلبية وكيفية التوفيق بين الانسجام الاجتماعي وبين الاستقلال الأخلاقي والشجاعة الهادئة عند الخطأ.',
    editorialNoteEn:
      'Phase 49 new authoring (Volume VIII, Book 4: Social Behavior). Addresses conformity and group pressure alongside strategies for balancing healthy harmony with principled moral independence when a group drifts toward harm.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_conformity',
        headingAr: 'المسايرة الاجتماعية وضغط الجماعة بين التكيف والانصياع',
        headingEn: 'Conformity and Group Pressure: Adaptation vs. Blind Compliance',
        epistemicTag: 'I',
        bodyAr:
          'ضغط الجماعة هو الأثر المباشر أو الصامت الذي تدفع فيه أغلبية المجموعة الفرد إلى تعديل رأيه أو مظهره أو سلوكه ليتماشى مع المألوف السائد خشية الرفض أو السخرية أو العزلة. ومن المفيد التمييز بين نوعين مختلفين من المسايرة: مسايرة «اجتماعية تنظيمية» مفيدة تنسق الحياة المشتركة كاحترام آداب المرور والاصطفاف والتقاليد الحسنة، ومسايرة «عمياء» تقود الفرد إلى إقرار خطأ واضح أو المشاركة في غش أو سخرية أو ظلم إرضاءً لزملاء الدراسة أو العمل أو العائلة. كما ينبغي التفريق بين الامتثال الظاهري السطحي حيث يساير الشخص بلسانه دون قناعة، وبين القبول الحقيقي الذي يتحول فيه رأي الأغلبية بمرور الوقت إلى قناعة داخلية راسخة دون تمحيص.',
        bodyEn:
          'Group pressure operates directly or silently whenever a majority nudges an individual to bend their judgment, appearance, or conduct toward the prevailing norm out of fear of rejection, ridicule, or isolation. Clear framing distinguishes healthy coordination from destructive conformity: everyday convention—such as respecting queues, traffic laws, or courteous customs—keeps shared life harmonious, whereas blind conformity drags people into endorsing clear falsehood, cheating, mocking the weak, or tolerating unfairness simply to stay liked. It also separates outward compliance, where someone goes along uncomfortably while disagreeing privately, from deep internalization, where repeated majority cues gradually replace independent judgment.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_conformity',
        headingAr: 'رفض التبعية العمياء للأكثرية وتأسيس الاستقلال المسؤول في الوحي',
        headingEn: 'Scriptural Rejection of Blind Majority Following and Moral Courage',
        epistemicTag: 'Q',
        bodyAr:
          'يربي القرآن الكريم الإنسان على عدم اتخاذ الكثرة وحدها معيارًا للحق والصواب؛ فيحذر من الاغترار بمجرد تقليد الأغلبية غير المبصرة أو ترديد ما اعتاده الآباء دون نظر وتأمل، ويقرر الميزان الفاصل: أن العبرة بالحق والعدل والبرهان لا بالعدد. وفي السنة النبوية الصحيحة ينبه النبي صلى الله عليه وسلم إلى خطورة روح القطيع («الإمَّعة») التي تتبدل أخلاقها تبعًا لتبدل الناس — يحسن المرء إن أحسنوا ويظلم إن ظلموا — ويدعو المسلم إلى ضبط نفسه على العدل الثابت؛ وإن كان في لفظ حديث «لا تكونوا إمعة» كلامٌ في إسناده عند بعض النقاد فلا يُعتمد هنا كدليل وحيد، بل يُستأنس به في ضوء الأصول القرآنية القطعية في الثبات على العدل وعدم متابعة الباطل، ومنه قوله تعالى في الأمر بالقيام بالقسط ومخالفة الهوى.',
        bodyEn:
          'The Quran firmly rejects numerical majority as an automatic proof of truth, cautioning repeatedly against unexamined imitation of crowds or inherited habit lacking moral grounding. Revealed accountability holds every individual responsible for weighing right from wrong rather than blending passively into wrongdoing because "everyone does it." Authentic Islamic ethics likewise warns against chameleon-like moral drift—doing good only when peers do good and sliding into injustice when peers normalize cruelty. (Note on grading rigor: while the well-known phrasing "do not be mere followers" is debated in its chain of transmission, the core principle of independent justice rests squarely on undisputed Quranic mandates to uphold truth and fairness regardless of crowd size.)',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'classical_ethics_conformity',
        headingAr: 'الشجاعة الأدبية وضبط الرغبة في القبول في التراث الأخلاقي',
        headingEn: 'Moral Courage and Resisting Approval-Seeking in Classical Thought',
        epistemicTag: 'T',
        bodyAr:
          'يشرح المحاسبي في «الرعاية» كيف يدفع الخوف من «فقدان المنزلة عند الناس» الإنسان إلى النفاق الاجتماعي وموافقة الباطل بلسانه أو صمته، ويرى أن مداواة هذا الداء تقوم على تعظيم مراقبة الضمير الصادق والحق الثابت فوق إعجاب الحاضرين. ويضيف ابن حزم في «الأخلاق والسير» أن من يُجاري السفهاء خوفًا من لسانهم أو سعيًا لودّهم يفقد احترامهم له واحترامه لنفسه في آنٍ واحد. كما يضع ابن مسكويه في «تهذيب الأخلاق» الاستقلال الأخلاقي الرشيد ضمن ثمار فضيلة الشجاعة وضبط النفس؛ فليست الشجاعة حكرًا على المواجهة المسلحة، بل أبرز صورها اليومية قول «لا» هادئة وحازمة عندما تجتمع الجماعة على خطأ ظاهر أو ظلم مستخف به.',
        bodyEn:
          'Classical Muslim moralists analyzed the anxious pull of group approval with sharp realism. Al-Muhasibi warns that dread of losing standing among peers quietly breeds social hypocrisy—nodding along to falsehood or withholding honest dissent—and prescribes restoring conscience and truth above fleeting applause. Ibn Hazm observes dryly that flattering foolish conduct to buy safety usually forfeits both self-respect and the lasting respect of the very crowd being appeased. Ibn Miskawayh situates calm moral independence directly within the virtue of courage: everyday bravery rarely looks like battlefield combat, and far more often sounds like a steady, courteous "no" when a room unites around careless cruelty or dishonesty.',
        citationIds: ['REF-T-001', 'REF-T-003', 'REF-T-004'],
      },
      {
        key: 'empirical_research_conformity',
        headingAr: 'نتائج التحليل التلوي لدراسات آش وأثر الحليف المستقل الواحد',
        headingEn: 'Meta-Analytic Findings from Asch Studies and the Power of One Ally',
        epistemicTag: 'P',
        bodyAr:
          'يجمع التحليل التلوي الشامل الذي أجراه بوند وسميث (1996) مائة وثلاثًا وثلاثين دراسة استخدمت مهمة خطوط آش التجريبية عبر سبعة عشر بلدًا، ليؤكد حقيقة اجتماعية لافتة: أن ضغط الأغلبية قادر أحيانًا على حمل نسبة معتبرة من الأفراد على مجاراة إجابة خاطئة جليًا، غير أن شدة المسايرة ليست ثابتة بل تتأثر بالسياق الثقافي وحجم المجموعة وطبيعة المهمة والفترة الزمنية. ومن أبرز الملاحظات التي تثري العمل التربوي والقيادي أن وجود «حليف مستقل واحد» يصرّ على قول الحقيقة يخفض معدل المسايرة السلبية بصورة دراماتيكية لأن حاجز الإجماع الوهمي ينكسر فورًا. وتؤكد مراجعة تشالديني وغولدستين (2004) أن فهم دوافع الدقة والانتماء يتيح تصميم بيئات تشجع الرأي المستقل بدل معاقبته.',
        bodyEn:
          'The cross-cultural meta-analysis by Bond and Smith (1996) pooled 133 experiments using Asch’s line-judgment paradigm across 17 countries, establishing two durable insights: majority pressure can induce notable numbers of ordinary people to echo a visibly wrong answer, yet conformity is never uniform—it shifts substantially with cultural norms, historical period, group traits, and task ambiguity. Equally striking for parents, educators, and leaders, the experimental literature shows that even a single independent dissenter shattering the illusion of unanimity drastically lowers blind compliance by giving hesitant peers breathing room to voice truth. Paired with Cialdini and Goldstein (2004), empirical findings show that psychological safety and honest norms dramatically weaken unhealthy crowd pressure.',
        citationIds: ['REF-P-120', 'REF-P-121'],
      },
      {
        key: 'practical_resisting_pressure',
        headingAr: 'مهارات عملية لمقاومة ضغط الأقران دون عزلة أو عداء',
        headingEn: 'Practical Strategies to Resist Peer Pressure Without Isolation',
        epistemicTag: 'I',
        bodyAr:
          'لا يحتاج الإنسان لكي يقاوم ضغط الجماعة إلى أسلوب صدامي ينفّر الناس أو يحوّله إلى منعزل متعالٍ، بل إلى مهارات هادئة تحفظ القيم والمودة معًا. ومن أنجح هذه المهارات «الرد المختصر الواضح» دون تبرير مطوّل يفتح باب الاستدراج، واقتراح بديل عملي مقبول يحافظ على روح الصحبة في إطار سليم، والاستعانة برأي صديق ناضج مستقل أو أسرة متفهمة تكسر شعور الوحدة وتمنح دعمًا يعادل ضغط الأغلبية. وفي بيئات العمل والقيادة ينبغي تشجيع النقاش الصريح قبل التصويت، وطلب الآراء المخالفة باحترام، حتى لا تقود المسايرة الصامتة — المسماة بالتفكير الجماعي — إلى قرارات إدارية أو أخلاقية متهورة يصعب تداركها لاحقًا.',
        bodyEn:
          'Resisting harmful peer pressure rarely demands abrasive confrontation or arrogant withdrawal; calm, plain boundaries protect both integrity and goodwill. Practical tools include offering a brief, matter-of-fact refusal without long defensive excuses that invite debate, proposing a safe constructive alternative preserving camaraderie, and keeping at least one grounded ally or family confidant outside the immediate crowd so standing alone never feels overwhelming. Inside organizations and teams, wise leaders counter silent conformity by soliciting skeptical questions before finalizing decisions and praising candid dissent rather than punishing messengers who surface inconvenient risks.',
        bulletsAr: [
          'استخدام عبارة رفض هادئة وواضحة ومختصرة دون اعتذار مربك أو مجادلة استنزافية.',
          'تغيير دفة الموقف باقتراح نشاط بديل محترم حين يجتمع الأصدقاء على تصرف ضار أو ساخر.',
          'البحث عن حليف نزيه واحد داخل المدرسة أو العمل؛ فكسر وهم الإجماع يحرر آخرين مترددين.',
          'تشجيع الأصوات المستقلة في فرق العمل قبل اتخاذ القرارات الكبرى للوقاية من التفكير الجماعي.',
        ],
        bulletsEn: [
          'Deliver a calm, brief refusal without drawn-out excuses that invite renewed bargaining.',
          'Redirect group energy toward a respectful alternative whenever a gathering drifts toward harmful mischief.',
          'Cultivate even one honest ally at school or work—breaking perceived unanimity emboldens silent peers.',
          'Invite structured dissenting viewpoints before finalizing team decisions to guard against groupthink.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'youth_and_digital_conformity',
        headingAr: 'المراهقة وتحديات التقليد الجماعي عبر الشاشات',
        headingEn: 'Adolescence and Viral Conformity Trends Online',
        epistemicTag: 'I',
        bodyAr:
          'تبلغ حساسية الانتماء والخوف من الاستبعاد ذروتها في سنوات المراهقة ومطلع الشباب، حيث تتضاعف الرغبة في مجاراة الموضات والتحديات الرقمية السريعة ولو كانت محفوفة بمخاطر جسدية أو مالية أو أخلاقية. وهنا يتضاعف دور الأسرة الحاضنة التي تمنح الابن والابنة انتماءً دافئًا وقبولًا غير مشروط بالشعبية الرقمية، وتدرّبهما باللعب والحوار على سيناريوهات الرفض اللبق قبل مواجهة الضغط الفعلي. كما تسهم المدارس والنوادي الرياضية والثقافية المنضبطة في تقديم دوائر انتماء صحية تُكافئ الشهامة والأمانة والاختلاف المحترم بدل السخرية أو المخاطرة المتهورة. فالشاب الذي يشعر بالأمان الحقيقي في بيته وقناعاته يصبح أقل عرضة لبيع عقله أو كرامته مقابل لحظة تصفيق عابرة داخل مجموعة افتراضية أو واقعية.',
        bodyEn:
          'Sensitivity to belonging and fear of being left out peak sharply during adolescence and early adulthood, magnifying the lure of viral dares, fleeting status spending, and crowd shaming—even when clear physical, financial, or moral risks lurk beneath. Homes play an irreplaceable protective role here: unconditional warmth anchored outside online popularity gives young people sturdy footing, while calmly rehearsing realistic refusal scripts prepares them before high-pressure moments arrive. Well-led schools, youth clubs, and mentoring circles reinforce that shield by rewarding integrity, quiet courage, and independent judgment over reckless stunts. A young person who already feels safely accepted at home and grounded in purpose rarely trades conscience or safety for a fleeting burst of applause from a volatile crowd.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن إجماع مجموعة كبيرة على سلوك أو رأي يضمن صحته الأخلاقية أو العملية.',
      'الاعتقاد بأن رفض مسايرة الخطأ يدفع حتمًا إلى الوحدة التامة ورفض المجتمع كله.',
      'التفريق غير العادل بين المراهقين والراشدين بافتراض أن الكبار محصنون من ضغط الجماعة.',
    ],
    misconceptionsEn: [
      'Assuming unanimous agreement inside a large group guarantees ethical or factual correctness.',
      'Believing principled refusal of harmful norms inevitably condemns someone to permanent loneliness.',
      'Imagining conformity affects teenagers exclusively while adults remain immune to workplace or social pressure.',
    ],
    faqsAr: [
      {
        q: 'هل كل مسايرة لقواعد الجماعة تُعد سلبية؟',
        a: 'لا؛ فموافقة الأعراف الحسنة والأنظمة العادلة كالنظام العام وآداب التحية تعين على التعايش، وإنما يُذم الخضوع لرأي الجماعة حين يناقض الحق أو يوقع أذى.',
      },
      {
        q: 'لماذا يصمت الكثيرون عند رؤية خطأ رغم عدم قناعتهم به؟',
        a: 'يحدث ذلك غالبًا بسبب وهم الإجماع وخوف الاستبعاد أو السخرية، ويتبدد جزء كبير من هذا الصمت بمجرد أن يبادر شخص واحد بطرح تساؤل هادئ أو رفض محترم.',
      },
      {
        q: 'كيف يساعد القائد فريقه على تجاوز ضغط الجماعة؟',
        a: 'بإعلان رأيه الشخصي آخرًا لا أولًا في الاجتماعات، وطرح سؤال نقدي متعمد حول المخاطر المحتملة، ومكافأة الصدق المهني حتى لو خالف الاتجاه السائد.',
      },
    ],
    faqsEn: [
      {
        q: 'Is every form of conformity unhealthy?',
        a: 'No. Following constructive social conventions—such as fair traffic rules, mutual courtesy, and shared standards—supports peace; conformity turns harmful only when it suppresses truth or endorses injury.',
      },
      {
        q: 'Why do so many people stay quiet during an obvious wrong even when they disagree privately?',
        a: 'Silence usually stems from perceived unanimity and fear of embarrassment or exclusion; remarkably, one calm, respectful dissenting voice often unlocks honesty across the rest of the room.',
      },
      {
        q: 'How can a leader prevent blind conformity inside a team?',
        a: 'Share personal opinions last rather than first during meetings, ask explicitly what could go wrong, and praise candid disagreement rather than punishing honest skepticism.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-T-003', 'REF-T-004', 'REF-P-120', 'REF-P-121', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 9. M08.B04.C01.S01.A09 — الانتماء (Belonging) [standard]
  // ---------------------------------------------------------------------------
  'M08.B04.C01.S01.A09': {
    articleId: 'M08.B04.C01.S01.A09',
    lastRevisedAt: PHASE49_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة التاسعة والأربعين (الكتاب الرابع من المجلد الثامن: السلوك الاجتماعي). يتناول الانتماء بوصفه حاجة إنسانية راسخة ودوائر متكاملة من الأسرة إلى الإنسانية جمعاء، ويحذر من الانتماء المنغلق الإقصائي.',
    editorialNoteEn:
      'Phase 49 new authoring (Volume VIII, Book 4: Social Behavior). Examines belonging as a foundational human motivation unfolding across concentric circles from family to humanity while distinguishing healthy belonging from closed, exclusionary identity.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_belonging',
        headingAr: 'ماهية الانتماء الصحي ودوائره المتكاملة',
        headingEn: 'Healthy Belonging and Its Concentric Circles',
        epistemicTag: 'I',
        bodyAr:
          'الانتماء شعور إنساني عميق بأنك مرئي ومقدَّر ولك مكان آمن داخل شبكة علاقات حقيقية تجمع بين المودة والاحترام والمسؤولية المتبادلة. ولا يقف الانتماء الناضج عند دائرة واحدة ضيقة تلتهم كل ما سواها، بل ينتظم في دوائر متكاملة متناغمة تتغذى بالعدل والرحمة: الانتماء إلى الأسرة والوالدين، والانتماء إلى الأصدقاء ومجتمع الحي والعمل، والانتماء الوطني والثقافي، والانتماء الإيماني، وأخيرًا الانتماء الإنساني الجامع. وتختل هذه المنظومة حين يصطنع الإنسان تعارضًا بين هذه الدوائر، أو يستبدل الانتماء الإيجابي الحاضن بانتماء مغلق يطلب من المرء كراهية الخارجيين شرطًا لإثبات ولائه للداخل.',
        bodyEn:
          'Belonging is the lived human assurance of being seen, valued, and safely rooted within dependable relationships shaped by care, dignity, and mutual responsibility. Mature belonging never locks a person inside one claustrophobic circle hostile to every other; instead, it unfolds across concentric, harmonious layers: family and kinship, friendships and neighborhood, workplace and community, national and cultural heritage, shared faith, and universal humanity. Trouble erupts whenever those circles are falsely pitted against one another, or when warm inclusion mutates into closed tribalism requiring hostility toward outsiders as proof of loyalty inside.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_belonging',
        headingAr: 'التكافل والتآلف الإنساني في القرآن والسنة',
        headingEn: 'Quranic and Prophetic Vision of Solidary Belonging',
        epistemicTag: 'Q',
        bodyAr:
          'يؤسس الوحي لحاجة الإنسان إلى الألفة والسكن الاجتماعي بوصفها نعمة أصيلة مرتبطة بالخلق والتكريم؛ فيجعل القرآن التنوع الشعوبي والثقافي بابًا للتعارف والتكامل في سورة الحجرات (49:13)، ويقرر المودة والتراحم والتناصر على البر والتقوى بين المؤمنين والناس جميعًا في المعروف. وفي السنة النبوية الصحيحة يعبّر النبي صلى الله عليه وسلم عن عمق هذا الترابط الإيجابي بقوله المتفق عليه: «الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا» (صحيح البخاري: 481 و6011؛ وصحيح مسلم: 2585)، وبحديث الجسد الواحد في التواد والتراحم والتعاطف. ولا يراد بهذا التكافل انغلاق على الذات أو تحيز على الباطل، بل بناء مجتمع يسند الضعيف ويؤنس الوحيد ويقيم العدل بين الجميع.',
        bodyEn:
          'Scripture honors human longing for companionship, shelter, and belonging as an intrinsic gift woven into creation. The Quran frames ethnic and cultural diversity as a bridge for mutual acquaintance (Surah al-Hujurat, 49:13) and ties community directly to cooperation in righteousness and kindness rather than transgression. Authentic Prophetic tradition renders healthy interdependence vividly: "A believer to another believer is like a building whose different parts reinforce one another" (Sahih al-Bukhari 481, 6011; Sahih Muslim 2585), echoing the companion image of one body sharing care and mercy. Crucially, such solidarity never excuses injustice or isolation; it builds sturdy mutual support welcoming the lonely and honoring every human being fairly.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_belonging',
        headingAr: 'المدنية بالطبع ومعنى الأنس والاجتماع في التراث',
        headingEn: 'Classical Social Thought on Human Sociability and Civic Roots',
        epistemicTag: 'T',
        bodyAr:
          'يرسّخ ابن خلدون في «المقدمة» قاعدته التأسيسية المشهورة بأن «الإنسان مدني بالطبع»، أي أن الاجتماع والتعاون ضرورة وجودية لا يكتمل بها معاش الفرد وحمايته فحسب، بل بها تتفتح معاني الأنس والحضارة والعلوم. ويبين ابن مسكويه في «تهذيب الأخلاق» أن اسم «الإنسان» يرتبط بالأنس والمؤانسة، وأن تمام الفضيلة الأخلاقية لا يتحقق في عزلة متوحشة بل عبر معاشرة الناس بالعدل والمحبة الصادقة والوفاء. كما يضيف الراغب الأصفهاني في «المفردات» تمييزًا معجميًا لطيفًا بين الأنس المنبثق عن الطمأنينة والرحمة وبين الاستيحاش الذي يثمر القلق والانفصال، مما يؤكد أن الترابط الإنساني الأصيل غذاء للقلب كما أن التعاون غذاء للعمران.',
        bodyEn:
          'Classical Islamic thinkers anchor belonging firmly in human nature and moral flourishing. In his Prolegomena, Ibn Khaldun affirms the foundational premise that human beings are social and civic by nature—needing cooperative community not only for physical survival and shelter but also for knowledge, craftsmanship, and durable civilization. Ibn Miskawayh stresses that moral virtue itself ripens inside affectionate, dependable association rather than sterile solitude, highlighting fellowship sustained by justice and fidelity. Complementing both, al-Raghib al-Isfahani notes the lexical resonance tying humanity to serene companionship and mutual warmth—contrasting it with estrangement that leaves hearts restless and disconnected.',
        citationIds: ['REF-T-003', 'REF-T-010', 'REF-T-014'],
      },
      {
        key: 'empirical_research_belonging',
        headingAr: 'فرضية الحاجة إلى الانتماء وعلاقتها بالصحة النفسية وطول العمر',
        headingEn: 'Empirical Evidence on the Need to Belong and Health Outcomes',
        epistemicTag: 'P',
        bodyAr:
          'يؤسس باوميستر وليري (1995) في مراجعتهما العلمية الكلاسيكية لفرضية «الحاجة إلى الانتماء» بوصفها دافعًا إنسانيًا أساسيًا لا يقل أصالة عن سائر الحاجات الأولية؛ وتوضح المراجعة أن إشباعها يتطلب شرطين معًا: تفاعلات منتظمة مستقرة وممتعة نسبيًا، وشعورًا برابطة رعاية واهتمام مستمرين لا مجرد وجود عابر وسط زحام. كما يؤكد التحليل التلوي الواسع لهولت-لونستاد وزملائها (2010) ارتباط جودة العلاقات الاجتماعية المترابطة بانخفاض ملموس في مخاطر الوفيات وتحسن الصحة العامة بصورة تقارب أثر عوامل خطر صحية كبرى. وتوضح هذه النتائج الوصفية أن العزلة القسرية المزمنة عبء نفسي وجسدي حقيقي، دون التهوين من قيمة الخلوة المتوازنة الاختيارية للراحة والتفكر.',
        bodyEn:
          'In their seminal psychological review, Baumeister and Leary (1995) establish the belongingness hypothesis as a fundamental human motivation requiring two paired elements: frequent, stable positive interactions, and enduring mutual care showing genuine concern for one another’s welfare—mere crowds cannot substitute. Extending those findings to physical health, the landmark meta-analysis by Holt-Lunstad and colleagues (2010) demonstrates that strong, supportive social integration correlates with substantially greater survival odds and overall resilience, comparable in magnitude to major established health factors. These studies underscore the genuine cost of chronic unwanted isolation while leaving full appreciation for healthy, chosen solitude devoted to rest, reflection, and creative focus.',
        citationIds: ['REF-P-122', 'REF-P-046'],
      },
      {
        key: 'practical_fostering_belonging',
        headingAr: 'بناء الانتماء الأصيل والوقاية من الاغتراب والفراغ الاجتماعي',
        headingEn: 'Cultivating Authentic Belonging and Countering Alienation',
        epistemicTag: 'I',
        bodyAr:
          'لا ينتظر الانتماء الحقيقي أن يُمنح جاهزًا من الخارج دون مشاركة، بل يُبنى بخطوات بسيطة منتظمة تعمّق الشعور بالتبادل والقبول. وتبدأ الخطوة الأولى بتقديم التحية الصادقة والاهتمام الفعلي بأسماء الناس وأحوالهم، وتخصيص وقت منتظم للأسرة والأصدقاء الحقيقيين بعيدًا عن المشتتات الرقمية، والانخراط في عمل تطوعي أو نادٍ علمي أو خدمة في الحي تمنح الفرد دورًا ملموسًا يشعر معه بأنه نافع ومطلوب. ومن الأهمية بمكان الانتباه إلى الفئات الأكثر عرضة للعزلة — ككبار السن، والوافدين الجدد، والطلبة المغتربين، وذوي الإعاقة — ودمجهم بلطف طبيعي يحفظ كرامتهم دون إشعارهم بالمنة أو الشفقة.',
        bodyEn:
          'Authentic belonging rarely arrives pre-packaged; it grows through steady, small gestures that deepen reciprocity and safety. Key habits include greeting people warmly by name, protecting distraction-free hours for family and real friends, and joining purposeful volunteer, learning, or neighborhood efforts where personal contribution visibly matters. Healthy communities also keep deliberate eyes open for those most vulnerable to quiet loneliness—elders, newcomers, students living far from home, and people with disabilities—extending natural, dignified hospitality free of pity or condescension so everyone experiences a true place at the table.',
        bulletsAr: [
          'استبدال التجمعات السطحية المشتتة بلقاءات منتظمة دافئة تُسمع فيها الأحوال بإنصات صادق.',
          'المشاركة العملية في مبادرات تطوعية أو معرفية أو بيئية تربط الانتماء بالفعل النافع المشترك.',
          'إدماج الوافدين الجدد وكبار السن والمغتربين بلطف كريم يحول دون تراكم العزلة الصامتة.',
          'الاعتدال في استغلال الحاجة للانتماء؛ فلا تُشترى الصحبة بالتنازل عن القيم أو الكرامة الشخصية.',
        ],
        bulletsEn: [
          'Replace distracted scrolling together with regular, attentive conversations where people feel genuinely heard.',
          'Join shared volunteer, educational, or neighborhood projects linking belonging directly to useful purpose.',
          'Welcome newcomers, elders, and isolated peers warmly before silent loneliness hardens.',
          'Protect self-respect by never buying group acceptance through abandoning personal integrity or safety.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'belonging_vs_toxic_groups',
        headingAr: 'التفريق بين البيت الاجتماعي الآمن والجماعات المستغلة للحاجة للانتماء',
        headingEn: 'Safe Community vs. Groups Exploiting the Need to Belong',
        epistemicTag: 'I',
        bodyAr:
          'تُعد الحاجة الفطرية إلى الانتماء من أهم النقاط التي قد تستثمرها أحيانًا الجماعات المنغلقة أو العصابات أو البيئات المتشددة لاستقطاب الشباب الباحث عن معنى ومكان آمن؛ فتقدّم له في البداية ترحيبًا عاطفيًا كثيفًا واهتمامًا مصطنعًا ثم تبدأ تدريجيًا بمطالبته بعزل نفسه عن أسرته وأصدقائه القدامى، والتشكيك في كل رأي خارج الجماعة، والتخلي عن عقله النقدي وحدوده الشخصية. ولذا يمتلك القارئ معيارًا عمليًا واضحًا للتمييز بين البيت الاجتماعي الآمن والجماعة المستغلة: الانتماء الصحي يوسّع علاقاتك الإنسانية النافعة، ويحترم أسئلتك ومراجعاتك دون ترهيب، ويشجعك على بر والديك ومجتمعك والوفاء بمسؤولياتك، ولا يفرض عليك إذلال نفسك أو إقصاء الآخرين أو كراهيتهم لتبقى مقبولًا ومحبوبًا داخله. ومتى ما ضمرت حرية السؤال أو تآكل الأمان الوجداني داخل مجموعة ما، وجبت المراجعة الهادئة واللجوء إلى أهل الرأي الموثوقين من خارج تلك الدائرة للبحث عن بيئة أكثر صدقًا وعدلًا ورحمة تصون كرامة الإنسان واستقلاله الأخلاقي.',
        bodyEn:
          'Because the longing to belong runs so deep, closed factions, gangs, or extremist groups often exploit it directly—greeting isolated individuals with intense early flattery and instant camaraderie before slowly pressuring them to cut ties with family, distrust every outsider, and surrender critical thought along with personal boundaries. Fortunately, a clear practical test protects every seeker trying to tell safe community apart from manipulative attachment: healthy belonging widens your circle of honest relationships, welcomes genuine questions without intimidation or guilt, strengthens care for parents, neighbors, and everyday duties, and never demands humiliation or hatred of others as the admission fee for staying accepted inside. Whenever freedom to think aloud shrinks or emotional safety erodes, pausing to consult trusted voices outside the circle restores perspective quickly.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن كثرة المتابعين والتفاعل عبر الشاشات تعوّض عن العلاقات الواقعية المستقرة.',
      'الظن بأن الحاجة إلى الانتماء علامة ضعف شخصي لا تليق بالشخصية المستقلة القوية.',
      'الخلط بين الانتماء الصحي وبين الولاء الأعمى الذي يمنع النقد أو يوجب عداوة الآخرين.',
    ],
    misconceptionsEn: [
      'Assuming heavy social media attention or follower counts fulfill deep human belonging.',
      'Treating the longing for warm community as weakness incompatible with strong independence.',
      'Confusing healthy belonging with exclusionary loyalty demanding hostility toward outsiders.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي العلاقات الرقمية وحدها لإشباع الحاجة للانتماء؟',
        a: 'قد تساعد العلاقات الرقمية في إبقاء التواصل خصوصًا مع البعد الجغرافي، لكنها لا تغني غالبًا عن اللقاءات الواقعية المباشرة التي تتوفر فيها لغة الجسد والمساندة العملية والاستقرار العاطفي.',
      },
      {
        q: 'كيف نفرّق بين العزلة المؤذية والخلوة المفيدة؟',
        a: 'الخلوة المفيدة اختيارية مؤقتة تمنح النفس هدوءًا ومراجعة ثم تعيدها أصفى إلى الناس، أما العزلة المؤذية فطويلة وقسرية ومصحوبة بشعور بالانفصال أو اليأس وفقدان الدعم.',
      },
      {
        q: 'ماذا أفعل إذا شعرت بالغربة والوحشة في مدينة أو بيئة عمل جديدة؟',
        a: 'ابدأ بخطوات صغيرة منتظمة: التعرف على جار أو زميل واحد، والانضمام لمجموعة نشاط هادفة أو عمل تطوعي، والحفاظ على تواصل دافئ ثابت مع أسرتك وأصدقائك القدامى.',
      },
    ],
    faqsEn: [
      {
        q: 'Can online friendships fully satisfy the need to belong?',
        a: 'Digital ties help sustain contact across distance, yet they rarely replace consistent face-to-face relationships carrying practical support, shared presence, and dependable warmth.',
      },
      {
        q: 'What distinguishes healthy solitude from painful isolation?',
        a: 'Healthy solitude is chosen, bounded, and restorative—returning someone calmer to community—whereas painful isolation feels prolonged, unwanted, and drained of supportive ties.',
      },
      {
        q: 'How can someone rebuild belonging after relocating to an unfamiliar city or job?',
        a: 'Take small steady steps: learn the names of one or two neighbors or colleagues, join a recurring civic, learning, or volunteer circle, and protect regular check-ins with trusted family and old friends.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-010', 'REF-T-014', 'REF-P-046', 'REF-P-122', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 10. M08.B04.C01.S01.A10 — المسؤولية المجتمعية (Civic Responsibility) [standard]
  // ---------------------------------------------------------------------------
  'M08.B04.C01.S01.A10': {
    articleId: 'M08.B04.C01.S01.A10',
    lastRevisedAt: PHASE49_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة التاسعة والأربعين (إغلاق الكتاب الرابع من المجلد الثامن: السلوك الاجتماعي — 10/10). يركز على المواطنة الأخلاقية والمبادرة في الشأن العام وحماية المرافق والبيئة والتضامن الاجتماعي المستدام.',
    editorialNoteEn:
      'Phase 49 new authoring (closing Volume VIII, Book 4: Social Behavior — 10/10). Centers on ethical citizenship, constructive public initiative, stewardship of shared spaces and environment, and sustainable social solidarity.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_civic',
        headingAr: 'معنى المسؤولية المجتمعية والانتقال من السلبية إلى الشراكة',
        headingEn: 'Civic Responsibility: Moving from Passivity to Shared Stewardship',
        epistemicTag: 'I',
        bodyAr:
          'المسؤولية المجتمعية هي وعي الفرد والمؤسسة بأن جودة الحياة المشتركة لا تصنعها القوانين الرسمية أو الجهات الحكومية وحدها، بل تتكامل عبر مبادرة كل مواطن ومقيم في صيانة الفضاء العام واحترام الحقوق المشتركة وإغاثة المحتاج والإسهام في حل المشكلات المحلية قدر الاستطاعة. وهي تُخرج الإنسان من موقفين متطرفين: موقف المتفرج السلبي الذي يقتصر دوره على التذمر وإلقاء اللوم الدائم على الآخرين دون أي فعل إصلاحي، وموقف الوصاية الفوضوية التي تتجاوز الأنظمة أو تقتحم خصوصيات الناس بحجة الغيرة على المصلحة العامة. وبينهما تقع الشراكة المدنية الراشدة القائمة على الوعي والقانون والأمانة والتعاون المستدام.',
        bodyEn:
          'Civic responsibility expresses the conviction that a thriving shared society is never built by laws or public agencies alone; it relies equally on ordinary residents and institutions caring for common spaces, honoring mutual rights, supporting vulnerable neighbors, and contributing realistically to local solutions. It charts a mature path between two sterile extremes: passive cynicism that complains endlessly from the sidelines without helping, and chaotic overreach that ignores fair rules or intrudes on others’ privacy in the name of public virtue. Healthy citizenship unites steady initiative, legal respect, honesty, and cooperative perseverance.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_civic',
        headingAr: 'قاعدة المسؤولية المشتركة والتعاون على البر في القرآن والسنة',
        headingEn: 'Scriptural Foundation for Shared Stewardship and Public Benefit',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم دستور المشاركة الإيجابية في قوله تعالى: ﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ ۖ وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ﴾ (سورة المائدة: 2)، ويقرن الصلاح الفردي بالإصلاح ونفع الناس وعمارة الأرض بالعدل والرحمة. وفي السنة النبوية الصحيحة تتسع دائرة المسؤولية المدنية لتشمل أبسط تفاصيل الحياة اليومية؛ من ذلك حديث إماطة الأذى عن الطريق بوصفها شعبة من الإيمان وصدقةً جارية (صحيح مسلم: 35 و1009)، ومبدأ المسؤولية والرعاية العامة لكل إنسان في موقعه («كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْؤُولٌ عَنْ رَعِيَّتِهِ» — صحيح البخاري: 893؛ وصحيح مسلم: 1829). وتبين هذه النصوص أن خدمة المجتمع ليست ترفًا ثانويًا بل تعبير مباشر عن صدق الإيمان والأخلاق.',
        bodyEn:
          'The Quran sets out an enduring charter for public cooperation: "Cooperate in righteousness and piety, but do not cooperate in sin and aggression" (Surah al-Maidah, 5:2), tying personal integrity directly to constructive stewardship of the earth. Authentic Prophetic tradition stretches civic responsibility down to the humblest everyday acts—removing a hazard from a shared walkway stands as a branch of faith and charity (Sahih Muslim 35, 1009)—while affirming universal accountability across roles: "Every one of you is a shepherd and is responsible for those under their care" (Sahih al-Bukhari 893; Sahih Muslim 1829). Serving the common good is therefore not an optional hobby, but lived expression of honest ethics.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'classical_ethics_civic',
        headingAr: 'عمارة العمران والمصلحة العامة في التراث الإسلامي',
        headingEn: 'Classical Thought on Public Welfare and Civilizational Care',
        epistemicTag: 'T',
        bodyAr:
          'يوضح الشاطبي في «الموافقات» أن التكاليف الشرعية لا تهدف فقط إلى تزكية الفرد المعزول، بل تحكم انتظام المصالح العامة وضمان الكفاية والأمن والعدل في المجتمع بأسره، وأن صيانة هذه الكليات واجب تكافلي ينهض به المقتدرون وأهل الخبرة كلٌّ في دائرته. ويؤكد ابن خلدون في «المقدمة» أن العمران يزدهر متى تعاضدت الناس في العمل والأمان والعدالة، ويضمر حين يغلب التواكل والفساد واستباحة المال العام. كما يبرز ابن مسكويه في «تهذيب الأخلاق» أن أكمل مراتب الفضيلة ما امتدّ نفعه من الذات إلى البيت ثم إلى المدينة كلها، لأن الإنسان لا يسعد بسعادة مفصولة عن صلاح المحيط الذي يعيش فيه.',
        bodyEn:
          'Classical Islamic scholarship connects individual virtue directly with flourishing public life. Al-Shatibi explains that overarching ethical aims safeguard collective welfare—security, fairness, shared livelihood, and institutional integrity—placing complementary duties upon capable citizens across every profession. Ibn Khaldun observes that civilizations thrive when people collaborate under trustworthy protection and equitable rules, yet decline rapidly once apathy, corruption, and neglect of public resources take root. Ibn Miskawayh similarly places civic generosity at the summit of character, reminding readers that lasting happiness matures through contributing meaningfully to one’s household, neighborhood, and wider city rather than chasing isolated comfort.',
        citationIds: ['REF-T-003', 'REF-T-009', 'REF-T-014'],
      },
      {
        key: 'empirical_research_civic',
        headingAr: 'أدلة علم النفس الاجتماعي حول أثر العطاء والمبادرة في الرفاه',
        headingEn: 'Empirical Evidence Linking Prosocial Action to Well-Being and Trust',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد المراجعة المنهجية والتحليل التلوي لكاري وزملائه (2018) للتجارب المضبوطة أن ممارسة أعمال اللطف والمساعدة الإيجابية للآخرين ترتبط بتحسن إيجابي صغير إلى متوسط ومستقر في الرفاه النفسي للفاعل نفسه، مما يبيّن أن الخدمة المجتمعية تفيد المتلقي وتنمي معنى الحياة عند المبادر في آنٍ واحد. وتكشف مراجعة فيشر وزملائه (2011) حول المبادرة في مواقف الحاجة أن وضوح الدور وتكامل الجماعة يقللان من ظاهرة التواكل وانتظار الآخرين للتحرك، كما يعزز الالتزام بقواعد الشفافية والعدالة التنظيمية — وفق كولكيت وزملائه (2001) — الثقة التي تجعل المواطنين أكثر استعدادًا للتطوع والمساهمة. وتبقى هذه النتائج إرشادات وصفية تفاعلية تعين على تصميم مبادرات مستدامة دون إرهاق المتطوعين.',
        bodyEn:
          'The systematic review and meta-analysis of experimental interventions by Curry and colleagues (2018) documents a small-to-medium reliable boost in actor well-being from performing acts of kindness, indicating that generous civic contribution enriches both recipient and giver simultaneously. Meanwhile, Fischer and colleagues’ analysis (2011) of helping in emergencies clarifies that clearly defined roles and visible group commitment dissolve diffusion of responsibility—the trap of assuming someone else will step up. Organizational justice research by Colquitt and colleagues (2001) reinforces further that transparent, fair governance builds the public trust encouraging citizens to volunteer repeatedly. Epistemically, these descriptive studies guide realistic, sustainable civic design without romanticizing volunteer burnout.',
        citationIds: ['REF-P-104', 'REF-P-109', 'REF-P-116'],
      },
      {
        key: 'practical_civic_habits',
        headingAr: 'ممارسات يومية للمسؤولية المجتمعية دون انتظار مشاريع كبرى',
        headingEn: 'Daily Habits of Civic Stewardship Without Waiting for Grand Projects',
        epistemicTag: 'I',
        bodyAr:
          'غالبًا ما يتراجع الحماس للمسؤولية المجتمعية حين يتوهم المرء أنها تتطلب موارد ضخمة أو مناصب قيادية، بينما يُبنى التغيير الأوسع من تراكم عادات يومية ميسورة: المحافظة على نظافة الشارع والحديقة كأنها فناء البيت، واحترام طابور الانتظار وأنظمة السير والسلامة، وترشيد استهلاك الماء والطاقة، والتبرع بجزء من الوقت أو المهارة لتعليم طفل أو مساعدة مسن أو دعم مبادرة إغاثية موثقة. وعلى صعيد المؤسسات والشركات، تعني المسؤولية المجتمعية الحقيقية الأمانة في المنتج وجودة الخدمة ورعاية حقوق العاملين وحماية البيئة قبل أي حملات دعائية موسمية، حتى يقترن الإتقان الداخلي بالعطاء الخارجي المستمر.',
        bodyEn:
          'Civic energy often stalls when people imagine responsibility requires grand budgets or high office. In reality, durable public health grows from ordinary repeatable habits: keeping parks, streets, and shared buildings as tidy as a living room; honoring queues, traffic laws, and safety norms even when unwatched; conserving water and electricity; and offering an hour of skill or practical help to a neighbor, student, or credible relief effort. For businesses and institutions, genuine stewardship starts inside—honest products, safe worker conditions, fair pricing, and real environmental care—far before seasonal publicity campaigns.',
        bulletsAr: [
          'صيانة المرافق العامة والنظافة والهدوء والالتزام بأنظمة السلامة دون اشتراط وجود رقيب مباشر.',
          'تحري الموثوقية والشفافية عند المشاركة في حملات التبرع والتطوع وحفظ كرامة المستفيدين.',
          'موازنة العطاء التطوعي مع حقوق الأسرة والنفس والعمل لتفادي الاحتراق النفسي والانقطاع المفاجئ.',
          'ممارسة النقد البنّاء المقترن بحلول عملية قابلة للتنفيذ بدل الاكتفاء بالتذمر اليومي العام.',
        ],
        bulletsEn: [
          'Care for shared spaces, cleanliness, quiet hours, and safety rules consistently even when nobody watches.',
          'Verify transparency and preserve beneficiary dignity whenever donating or joining charitable initiatives.',
          'Pace volunteer commitments alongside family, work, and rest to prevent burnout and sudden withdrawal.',
          'Pair constructive criticism of local problems with practical, achievable contributions rather than endless cynicism.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'civic_responsibility_legacy',
        headingAr: 'أثر المسؤولية المجتمعية في صناعة الأمل وتجديد الثقة العامة',
        headingEn: 'How Everyday Responsibility Renews Hope and Civic Trust',
        epistemicTag: 'I',
        bodyAr:
          'قد يعجز الفرد عن إصلاح كل تحديات العالم في يوم واحد، لكنه يملك دائمًا أن يترك المساحة الصغيرة المحيطة به أنظف وأكثر إنصافًا ودفئًا مما وجدها. وهذه المبادرات المتراكمة — من جار أمين يطمئن على من حوله، ومعلّم متفانٍ يحترم عقول تلاميذه، وموظف نزيه يرفض المحاباة والتعطيل، ومواطن يعتني بالشجر والطريق والمحتاج — تكسر دوائر اليأس وتشعر الأجيال الجديدة بأن الخير ممكن وفاعل ومرئي على أرض الواقع لا مجرد نظريات مثالية في الكتب. ومن ثمار هذه الثقافة أنها تمنح الأطفال نموذجًا عمليًا ينشؤون عليه منذ الصغر، فيرون أن العطاء والنظام وحماية المال العام مسؤولية يومية مشتركة. وبإغلاق هذا الكتاب حول السلوك الاجتماعي تتكامل حلقات الأخلاق الفردية والعلاقات القريبة والتعايش والمواطنة المسؤولة، ليغدو السلوك الاجتماعي في ميزان الزاهد ترجمة حية للأمانة والرحمة والعدل في قلب الحياة العامة.',
        bodyEn:
          'No single citizen can solve every challenge in the world overnight, yet every person holds real power to leave the small corner entrusted to them cleaner, fairer, and warmer than they found it. Layered steadily—a reliable neighbor checking on nearby households, a devoted teacher honoring students’ minds, an honest clerk refusing favoritism and delay, a citizen tending shared trees, sidewalks, and vulnerable lives—these acts break cynicism and prove visibly to younger generations that goodness works in ordinary life rather than residing merely inside lofty books. Raising children inside such quiet dependability teaches them early that stewardship of public space, fair play, and compassionate care belong to everyone every day. Closing this book on social behavior ties together personal integrity, close relationships, peaceful coexistence, and public stewardship, turning social conduct into living mercy, justice, and trust across society.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن حماية المرافق العامة وخدمة المجتمع اختصاص الجهات الرسمية وحدها دون دور للفرد.',
      'حصر المسؤولية المجتمعية في التبرعات المالية الموسمية مع إهمال الأمانة في العمل اليومي والنظام العام.',
      'ظن بعض المتطوعين أن العطاء الصادق يستلزم إهمال الصحة والأسرة والاستنزاف الدائم بلا حدود.',
    ],
    misconceptionsEn: [
      'Assuming public cleanliness, safety, and solidarity belong solely to government agencies with no role for citizens.',
      'Reducing civic responsibility to seasonal cash donations while neglecting daily honesty and shared rules.',
      'Believing sincere service requires ignoring rest, family duties, and healthy limits until burnout hits.',
    ],
    faqsAr: [
      {
        q: 'من أين أبدأ إذا أردت ممارسة المسؤولية المجتمعية بميزانية محدودة؟',
        a: 'ابدأ بما تملك من وقت وسلوك يومي: حفظ النظافة والنظام العام، وتعليم غيرك مهارة تتقنها، والتطوع المنتظم بساعة أسبوعية في مبادرة محلية موثقة ومفيدة.',
      },
      {
        q: 'هل تتعارض المسؤولية المجتمعية مع الخصوصية واحترام حرية الآخرين؟',
        a: 'لا؛ فالمسؤولية المدنية الناضجة تحترم القانون والخصوصية وتبدأ بالمبادرة والإصلاح المتزن والقدوة الحسنة دون فضول متطفل أو وصاية قهرية على الناس.',
      },
      {
        q: 'كيف نضمن استدامة المبادرات التطوعية وعدم توقفها سريعًا؟',
        a: 'بتوزيع المهام بوضوح وواقعية، وتجنب الوعود المبالغ فيها، والالتزام بالشفافية وحفظ كرامة المستفيدين، وإفساح المجال للشباب للتعلم والمشاركة في القرار.',
      },
    ],
    faqsEn: [
      {
        q: 'Where can someone begin practicing civic responsibility on a tight budget?',
        a: 'Start with time and daily habits: uphold cleanliness and shared rules, share a practical skill you know well, or dedicate one steady weekly hour to a trustworthy local initiative.',
      },
      {
        q: 'Does civic responsibility conflict with personal privacy and freedom?',
        a: 'No. Mature stewardship respects privacy and law, operating through constructive example, voluntary care, and lawful cooperation rather than intrusive policing of others.',
      },
      {
        q: 'How can volunteer initiatives stay sustainable rather than burning out quickly?',
        a: 'Assign clear realistic roles, avoid overpromising, keep transparent records respecting beneficiaries’ dignity, and invite younger members into shared leadership.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-003', 'REF-T-009', 'REF-T-014', 'REF-P-104', 'REF-P-109', 'REF-P-116', 'REF-I-001'],
  },
};
