import type { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 48 (v48.0.0) — Volume VIII, Book 3 (M08.B03): السماحة والتعايش (Tolerance & Coexistence)
 * Part A: Entries A01 through A05 (5 of 10 newly authored entries in M08.B03).
 * Strict epistemic separation (Q / S / T / P / I), zero script mixing, zero raw IDs/HTML/inline bullets.
 */

const PHASE48_DATE = '2027-01-01';

export const AUTHORED_M08_B03_A: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 1. M08.B03.C01.S01.A01 — التعامل مع غير المسلمين (Relations with Non-Muslims) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B03.C01.S01.A01': {
    articleId: 'M08.B03.C01.S01.A01',
    lastRevisedAt: PHASE48_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الثامنة والأربعين (استكمال الكتاب الثالث من المجلد الثامن: السماحة والتعايش). يضبط معيار البر والقسط والوفاء بالعهد وحماية غير المسلمين من الظلم والإكراه، مع الفصل الدقيق بين الأحكام الشرعية الثابتة ونتائج أبحاث التماس الاجتماعي.',
    editorialNoteEn:
      'Phase 48 new authoring (Volume VIII, Book 3: Tolerance & Coexistence). Establishes kindness, fairness, covenant fidelity, and non-coercion in relations with non-Muslims while cleanly separating normative scripture from empirical contact research.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_framing_non_muslims',
        headingAr: 'التأصيل المفاهيمي للبر والقسط في التعامل الإنساني المشترك',
        headingEn: 'Framing Kindness and Fairness in Shared Human Relations',
        epistemicTag: 'I',
        bodyAr:
          'يتحدد الموقف الأخلاقي الإسلامي من التعامل مع غير المسلمين المسالمين على ركيزتين متكاملتين هما البر والقسط؛ فالبر يعني الإحسان الفاعل والمودة الكريمة وبذل الخير المشروع دون منّ أو استعلاء، بينما يعني القسط العدل المحكم في الحقوق والالتزامات والعهود والشهادات والمعاملات المالية والاجتماعية. وتكشف هذه المعادلة عن خطأين متقابلين يفسدان التعايش اليومي: خطأ الجفاء والإقصاء الذي يحوّل الاختلاف العقدي إلى عداوة دائمة وتعدٍّ على الحقوق، وخطأ الذوبان الفكري الذي يتوهم أن حسن المعاملة يقتضي إلغاء الخصوصية العقدية أو مجاملة الباطل على حساب القناعة الذاتية. ومن هنا يقدّم التصور الزاهدي نموذجًا ناضجًا يحتفظ فيه الإنسان بوضوح هويته الإيمانية واتزانه القلبي، ويمدّ في الوقت نفسه يد الصدق والإنصاف وحفظ الكرامة لكل إنسان يشاركه الحياة والوطن والعمل دون إكراه أو إقصاء.',
        bodyEn:
          'Sound Islamic ethics anchors relations with peaceful non-Muslims on two complementary pillars: active kindness and scrupulous fairness. Kindness entails generous goodwill, courteous conduct, and lawful benevolence free of condescension, whereas fairness demands impartial justice across civic rights, contracts, testimony, commerce, and daily obligations. This pairing rejects two mirror-image distortions that poison shared societies: harsh exclusion that treats religious difference as perpetual hostility, and anxious erasure that imagines goodwill requires abandoning one’s own convictions or flattening moral distinctions. Within the Zahed ethical framework, moral maturity allows a believer to stand comfortably in clear faith identity while extending dependable integrity, honest respect, and protection of dignity to every neighbor, colleague, and fellow citizen without coercion or resentment.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_foundations_non_muslims',
        headingAr: 'دلالة القرآن الكريم والسنة الصحيحة في حفظ الدماء والعهود',
        headingEn: 'Quranic Principle and Authentic Prophetic Protection of Covenants',
        epistemicTag: 'Q',
        bodyAr:
          'ينطلق الميزان القرآني من قاعدة صريحة تفرّق بين المسالم والمعتدي: ﴿لَا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ﴾ (سورة الممتحنة: 8)، ويقرّر حرية الاعتقاد وعدم الإكراه في قوله تعالى: ﴿لَا إِكْرَاهَ فِي الدِّينِ﴾ (سورة البقرة: 256). كما يرسّخ القرآن مبدأ الوفاء بالمعاهدات والمواثيق ما التزم الطرف المقابل بها، ومبدأ التكريم الإنساني العام لبني آدم. وفي السنة النبوية الصحيحة، يبلغ التحذير من التعدي على غير المسلم ذي العهد والأمان أقصى درجاته؛ فعن عبد الله بن عمرو رضي الله عنهما عن النبي صلى الله عليه وسلم قال: «مَنْ قَتَلَ مُعَاهَدًا لَمْ يَرِحْ رَائِحَةَ الْجَنَّةِ، وَإِنَّ رِيحَهَا تُوجَدُ مِنْ مَسِيرَةِ أَرْبَعِينَ عَامًا» (صحيح البخاري: 3166). ويؤصل هذا النص النبوي الصحيح أن حرمة النفس الآمنة والعهد المبرم ثابتة شرعًا ولا يجوز نقضها بدافع الغضب أو التحريض أو المزايدة.',
        bodyEn:
          'Quranic guidance distinguishes clearly between peaceful coexistence and active aggression: "Allah does not forbid you from those who do not fight you because of religion and do not expel you from your homes from being righteous toward them and acting justly toward them. Indeed, Allah loves those who act justly" (Surah al-Mumtahanah, 60:8). It likewise protects conscience from forced belief: "There shall be no compulsion in acceptance of the religion" (Surah al-Baqarah, 2:256). In authentic Prophetic tradition narrated by Abdullah ibn Amr, the Prophet issued an unequivocal warning safeguarding covenanted non-Muslims: "Whoever kills a person under a covenant shall not smell the fragrance of Paradise, though its fragrance can be found from a distance of forty years" (Sahih al-Bukhari 3166). Together these primary texts establish that civic peace, bodily safety, and treaty fidelity stand as binding moral obligations immune to anger, faction, or populist incitement.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'classical_jurisprudence_and_ethics',
        headingAr: 'المقاصد الفقهية وتباين التقديرات في سياقات التعايش',
        headingEn: 'Classical Maqasid Reasoning and Contextual Jurisprudential Nuance',
        epistemicTag: 'T',
        bodyAr:
          'يبيّن الشاطبي في «الموافقات» أن مقاصد الشريعة تقوم على حفظ الضرورات الخمس — الدين والنفس والعقل والنسل والمال — وأن الوفاء بالعقود ودفع الظلم عن المعاهد والمقيم الآمن جزء أصيل من انتظام العمران وعموم المصلحة. كما يشير ابن خلدون في «المقدمة» إلى أن استقرار المجتمعات وتكامل عمرانها يعتمدان على الأمان العام وحفظ حقوق الرعية دون استثناء، لأن الظلم مؤذن بخراب العمران وإضعاف الثقة المجتمعية. ومن الأمانة العلمية توضيح أن الفروع الفقهية التفصيلية المتعلقة ببعض صور التفاعل الاجتماعي — مثل صيغ التهنئة بالأعياد الدينية أو ضوابط الضيافة أو المعاملات الخاصة — عرفت خلافًا وتقديرات متفاوتة بين الفقهاء قديمًا وحديثًا تبعًا لاختلاف العرف والسياق وتوصيف الفعل بين ما هو عقدي محض وما هو عرفي اجتماعي لا يتضمن إقرارًا لمعتقد مخالف، ولذلك لا يُدّعى إجماع في المسائل الاجتهادية الفرعية مع بقاء أصل البر والقسط والعدل محل اتفاق واضح.',
        bodyEn:
          'Classical legal theory reinforces these protections: al-Shatibi frames safeguarding life, dignity, property, intellect, and faith as universal objectives sustained by honoring contracts and preventing harm across peaceful society. Ibn Khaldun observes that durable civilization rests upon impartial safety and protection of rights for every resident, warning that systemic unfairness erodes social cohesion and trust. Scholarly honesty also requires acknowledging diversity within secondary jurisprudential rulings: classical and contemporary jurists differed thoughtfully over specific social expressions—such as greetings on religious festivals or certain hospitality norms—depending on whether an act signals theological endorsement or ordinary civic courtesy. Distinguishing undisputed ethical anchors of justice and kindness from debated contextual applications protects readers against rigid overreach and fabricated consensus alike.',
        citationIds: ['REF-T-009', 'REF-T-014'],
      },
      {
        key: 'empirical_social_psychology_contact',
        headingAr: 'أدلة علم النفس الاجتماعي حول التماس الإيجابي وتقليل التحيز',
        headingEn: 'Empirical Evidence on Positive Contact and Prejudice Reduction',
        epistemicTag: 'P',
        bodyAr:
          'في علم النفس الاجتماعي المعاصر، يقدم التحليل التلوي الواسع لبيتيغرو وتروب (2006) دليلًا متينًا على أن التماس الإيجابي بين المجموعات الدينية والثقافية يرتبط بانخفاض ذي دلالة في التحيز والصور النمطية، خاصةً حين تتوفر شروط المكانة المتكافئة والأهداف المشتركة والتعاون والغطاء المؤسسي الداعم. غير أن المراجعة النقدية الأحدث التي أجراها بالوك وغرين وغرين (2019) للتجارب الميدانية المضبوطة عشوائيًا تضيف تحفظًا علميًا ضروريًا؛ إذ توضح أن أثر التماس الميداني حقيقي لكنه غالبًا ما يكون معتدلًا ويتفاوت باختلاف السياق العمري والمجتمعي ولا يعالج وحده التوترات البنيوية أو غياب العدالة القانونية. كما تُظهر أبحاث باتسون وأحمد (2009) أن تنمية التعاطف المتبني لمنظور الآخر تساهم في تحسين المواقف نحو المجموعات المغايرة متى اقترنت بإنصاف فعلي لا بكلام عاطفي عابر. وتؤكد هذه النتائج الوصفية حدودها المعرفية: فهي تفسر آليات اجتماعية ونفسية مساعدة ولا تُنسب إلى النصوص الشرعية أو تُغني عن القواعد القانونية.',
        bodyEn:
          'Contemporary social psychology brings nuanced empirical evidence to coexistence. Pettigrew and Tropp’s broad meta-analysis shows that constructive contact across religious and cultural boundaries correlates reliably with reduced prejudice, especially under equal status, shared goals, cooperation, and supportive institutional norms. Yet Paluck, Green, and Green’s rigorous re-evaluation of randomized field experiments adds essential caution: real-world contact effects are genuine but generally modest, uneven across contexts, and insufficient on their own when structural inequality or legal unfairness persists. Complementing these findings, Batson and Ahmad clarify that empathy rooted in honest perspective-taking can improve attitudes toward outgroups when paired with tangible fairness rather than sentimental rhetoric. Epistemically, these studies describe human social mechanisms empirically; they remain distinct from revealed law and never replace civic accountability.',
        citationIds: ['REF-P-045', 'REF-P-111', 'REF-P-115'],
      },
      {
        key: 'daily_practice_shared_society',
        headingAr: 'تطبيقات يومية في العمل والجوار والمواطنة المشتركة',
        headingEn: 'Daily Practice in Workplaces, Neighborhoods, and Civic Life',
        epistemicTag: 'I',
        bodyAr:
          'لا تُقاس السماحة بشعارات الموسم أو البيانات الخطابية، بل في تفاصيل العيش المشترك اليومي: الوفاء الدقيق بالمواعيد والعقود التجارية مع الزملاء والعملاء من غير المسلمين، والمساواة الكاملة في الفرص والتقييم المهني وعدم السماح بالمحاباة الدينية أو الفئوية، وحماية الخصوصية الشخصية وعدم التدخل في الشأن الخاص للجار أو الزميل، والتدخل العادل لوقف أي سخرية أو تنمر يستهدف معتقدًا أو خلفيةً ثقافية. كما تتجلى الحكمة في فصل الحوار العقدي المحترم — حين يختاره الطرفان برغبة حرة — عن الواجبات المدنية الأساسية التي لا تتوقف على تشابه الرأي أو إقناع الآخر. وبذلك يتحول مبدأ البر والقسط إلى ثقافة اجتماعية ملموسة يشعر معها الجميع بالأمان والاحترام المتكافئ والانتماء لمجتمع يصون الحقوق ويعادي الظلم وحده.',
        bodyEn:
          'Coexistence is tested not by seasonal slogans but by ordinary daily conduct: honoring contracts, deadlines, and fair pricing with non-Muslim clients and colleagues; applying equal standards in hiring, evaluation, and public service free of sectarian favoritism; respecting personal privacy across neighborhoods; and refusing to tolerate ridicule or harassment targeting anyone’s faith or background. Practical wisdom also keeps voluntary theological dialogue strictly separate from unconditional civic obligations—fair treatment never hinges on winning agreement or persuading a colleague to convert. When everyday honesty, mutual safety, and steady courtesy replace suspicion, kindness and justice move from lofty words into dependable social trust across diverse communities.',
        bulletsAr: [
          'الالتزام الصارم بالعقود والأمانة المالية وتكافؤ الفرص مع جميع الزملاء والعملاء دون تمييز.',
          'التعاون المباشر في الأهداف المجتمعية المشتركة كخدمة الحي والبيئة والتعليم والعمل التطوعي العام.',
          'الامتناع عن السخرية أو التعميم السلبي على أصحاب الأديان الأخرى أو تحميل الأفراد أخطاء سياسات خارجية.',
          'استيعاب تنوع الآراء الفقهية الفرعية بسعة صدر مع الثبات الكامل على حرمة الظلم والاعتداء والإكراه.',
        ],
        bulletsEn: [
          'Honoring contracts, financial integrity, and merit-based standards equally across colleagues and clients.',
          'Collaborating directly around shared civic goals such as neighborhood care, education, and public service.',
          'Rejecting stereotypes, mockery, and collective blame attributing foreign conflicts to ordinary neighbors.',
          'Holding secondary jurisprudential differences calmly while standing firm against injustice, coercion, and harm.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'resilience_against_polarization_non_muslims',
        headingAr: 'الثبات الأخلاقي أمام موجات الاستقطاب والتحريض الموسمي',
        headingEn: 'Moral Steadiness During Polarization and Media-Driven Tensions',
        epistemicTag: 'I',
        bodyAr:
          'تتعرض العلاقات الهادئة بين المسلمين وغير المسلمين أحيانًا لضغط مفاجئ حين تشتعل الأزمات الدولية أو الحملات الإعلامية المستقطِبة التي تعامل المجتمعات بوصفها كتلًا متناحرة لا أفرادًا أصحاب ضمير وتاريخ مستقل. وفي هذه اللحظات تحديدًا يُختبر رسوخ مبدأ البر والقسط: هل يُفرّط الإنسان في عدله ووفائه تجاه جاره أو زميله المسالم تحت ضغط العاطفة العامة أو اتهامات المزايدين، أم يثبت على معيار القرآن في عدم تزر وازرة وزر أخرى؟ إن الثبات الهادئ على حفظ الحقوق، وتبادل التحية المطمئنة، والتعبير الصادق عن رفض الظلم من أي جهة صدر، يمنح المجتمعات المتنوعة مناعةً عمليةً ضد محاولات تفكيكها من الداخل، ويجعل التعايش واقعًا أصيلًا لا يهتز عند أول أزمة إعلامية.',
        bodyEn:
          'Quiet trust between Muslims and non-Muslims faces its hardest test whenever distant crises or polarized media narratives portray whole populations as rival monoliths rather than individual human beings with distinct consciences and histories. At those moments, commitment to kindness and fairness proves whether it is genuine conviction or fair-weather courtesy. Holding steady to individual accountability—protecting lawful agreements, greeting peaceful neighbors warmly, rejecting collective blame regardless of who incites it, and opposing injustice consistently wherever it appears—gives diverse communities real moral resilience against sudden fragmentation. Steadiness under tension also reassures vulnerable minorities that shared civic safety rests on durable principle rather than shifting headlines or loud online crowds.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الولاء العقدي وبين جواز الجفاء أو ظلم غير المسلمين المسالمين أو التحلل من العقود معهم.',
      'الظن بأن التعايش الحسن يقتضي التنازل عن القناعات الدينية أو إخفاء الهوية أو الخلط العشوائي بين العقائد.',
      'تحميل المواطنين أو الجيران من أديان أخرى مسؤولية نزاعات سياسية أو أحداث خارجية لا دخل لهم فيها.',
    ],
    misconceptionsEn: [
      'Confusing religious conviction with permission to mistreat peaceful non-Muslims or break lawful agreements.',
      'Assuming peaceful coexistence demands hiding faith identity, abandoning convictions, or erasing theological differences.',
      'Holding ordinary neighbors or colleagues collectively responsible for distant conflicts or political policies.',
    ],
    faqsAr: [
      {
        q: 'هل يعني البر بغير المسلمين موافقتهم على كل معتقداتهم؟',
        a: 'لا؛ البر يعني الإحسان واللطف والإنصاف الإنساني وحفظ الحقوق، ولا يعني إقرار عقائد مخالفة أو إلغاء الفرق الفكري، تمامًا كما يمكن لزملاء مختلفين أن يتبادلوا الاحترام الصادق والتعاون النزيه مع احتفاظ كل طرف بقناعاته.',
      },
      {
        q: 'كيف أتعامل عند الخلاف الفقهي حول تهنئة الأعياد أو المناسبات الاجتماعية؟',
        a: 'ينبغي التمييز بين الثابت المتفق عليه — وهو حسن المعاملة والعدل وعدم الأذى — وبين الفروع التي اختلف فيها العلماء بحسب العرف والمقصد؛ ولذلك يحسن اتباع فتوى موثوقة من أهل العلم في بلدك دون تجريح أو تشهير بالمخالف.',
      },
      {
        q: 'هل ينهي التماس الإيجابي وحده التوترات بين المجموعات؟',
        a: 'تشير المراجعات التجريبية الميدانية الحديثة إلى أن التماس الإيجابي يخفف التحيز بصورة معتدلة ومفيدة، لكنه لا يغني عن عدالة القوانين وتكافؤ الفرص ومحاسبة الخطاب التحريضي.',
      },
    ],
    faqsEn: [
      {
        q: 'Does kindness toward non-Muslims mean endorsing differing religious beliefs?',
        a: 'No. Kindness expresses generous ethics, fairness, and protection of rights without requiring theological agreement—just as colleagues with differing beliefs cooperate honestly while keeping their own convictions intact.',
      },
      {
        q: 'How should Muslims navigate differing scholarly opinions on festival greetings or social customs?',
        a: 'Separate undisputed obligations of courtesy, justice, and non-harm from secondary questions where scholars differed by context and intent; consult trusted local scholarship without attacking fellow believers who hold another reasoned view.',
      },
      {
        q: 'Is positive social contact alone enough to dissolve intergroup tensions?',
        a: 'Modern field experiments show contact helps modestly and meaningfully, yet lasting coexistence also requires fair laws, equal opportunity, and steady accountability against incitement.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009', 'REF-T-014', 'REF-P-045', 'REF-P-111', 'REF-P-115', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 2. M08.B03.C01.S01.A02 — حقوق المخالف (Rights of Those Who Differ) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B03.C01.S01.A02': {
    articleId: 'M08.B03.C01.S01.A02',
    lastRevisedAt: PHASE48_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الثامنة والأربعين (استكمال الكتاب الثالث من المجلد الثامن: السماحة والتعايش). يحدد منظومة الحقوق المدنية والإنسانية الثابتة للمخالف في الدين أو الرأي أو الثقافة، بالاستناد إلى الشاطبي وكولكيت وزملائه (2001) ودوفيديو وزملائه (2009).',
    editorialNoteEn:
      'Phase 48 new authoring (Volume VIII, Book 3: Tolerance & Coexistence). Outlines unconditional civic and human rights of those who differ in faith, view, or culture, grounded in al-Shatibi, Colquitt et al. (2001), and Dovidio et al. (2009).',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'conceptual_rights_of_dissenter',
        headingAr: 'الحقوق الثابتة التي لا تسقط بالاختلاف الفكري أو الديني',
        headingEn: 'Core Rights That Remain Inviolable Across Disagreement',
        epistemicTag: 'I',
        bodyAr:
          'يتجلّى صدق النظام الأخلاقي والقانوني في معاملته لمن يختلف معه لا لمن يوافقه؛ فحقوق الموافق سهلٌ حفظها بدافع الألفة والمصلحة المشتركة، أما حقوق المخالف في الدين أو الرأي أو المذهب أو الخلفية الثقافية فهي الاختبار الحقيقي للعدل ونضج الضمير. ويُراد بحقوق المخالف في هذه الموسوعة تلك الضمانات الإنسانية والمدنية التي تثبت لكل إنسان مسالم بصرف النظر عن قناعته: حق الأمان على النفس والبدن والمال، وحق حفظ الكرامة والسمعة من التشهير والقذف، وحق الخصوصية ومنع التجسس، وحق المحاكمة العادلة وسماع الدفاع قبل الحكم، وحق تكافؤ الفرص في الخدمات والتعليم والعمل المشروع، وحق التعبير المنضبط دون إيذاء أو تحريض. فالمخالفة السلمية ليست جريمةً تسقط الحماية الأخلاقية، ولا يجوز تحويل الخلاف الفكري إلى عقوبة اجتماعية أو اقتصادية أو نفسية خارج إطار القانون العادل.',
        bodyEn:
          'A moral order proves its integrity in how it treats dissenters, not admirers. Safeguarding the rights of allies comes easily through sympathy and shared interest; protecting the rights of someone who differs in faith, opinion, school of thought, or cultural heritage tests genuine justice. In this encyclopedia, the rights of those who differ encompass foundational protections owed unconditionally to every peaceful person: bodily safety and security of property, protection of reputation from slander and harassment, privacy free from unwarranted intrusion, fair hearing and impartial process before judgment, equal access to education, public services, and lawful work, and calm space for non-abusive expression. Peaceful disagreement is never a license to revoke dignity or inflict informal social, financial, or emotional punishment.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_dignity_and_no_compulsion',
        headingAr: 'الأصل القرآني والنبوي في كرامة الإنسان ومنع التعدي',
        headingEn: 'Quranic and Prophetic Grounding of Equal Human Dignity and Justice',
        epistemicTag: 'Q',
        bodyAr:
          'تستند هذه الحقوق في الرؤية الإسلامية إلى التكريم الإلهي العام للبشرية: ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ﴾ (سورة الإسراء: 70)، وإلى قاعدة العدل الشامل غير المشروط بالمودة: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُونُوا قَوَّامِينَ لِلَّهِ شُهَدَاءَ بِالْقِسْطِ ۖ وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا ۚ اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ﴾ (سورة المائدة: 8). ويكفُّل القرآن حفظ البيوت والخصوصية في النهي عن التجسس والاقتحام، ويوجب التثبت من الأنباء قبل إصدار الأحكام: ﴿إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا﴾ (سورة الحجرات: 6). كما تقرّر السنة النبوية الصحيحة المتفق عليها صيانة الدم والمال والعرض وتحريم الظلم مطلقًا؛ وفي صحيح مسلم يروي أبو ذر رضي الله عنه الحديث القدسي الجليل: «يَا عِبَادِي إِنِّي حَرَّمْتُ الظُّلْمَ عَلَى نَفْسِي وَجَعَلْتُهُ بَيْنَكُمْ مُحَرَّمًا فَلَا تَظَالَمُوا» (صحيح مسلم: 2577). ومن ثم فإن هضم حق مخالف مسالم يندرج في الظلم المحرّم ولو تذرّع فاعله بالغيرة الفكرية أو الانتصار لرأيه.',
        bodyEn:
          'Islamic ethics grounds these guarantees in universal human dignity: "We have certainly honored the children of Adam" (Surah al-Isra, 17:70), reinforced by impartial justice even amid sharp antipathy: "And do not let the hatred of a people prevent you from being just. Be just; that is nearer to righteousness" (Surah al-Maidah, 5:8). Scripture likewise guards privacy and mandates factual verification before judging others: "If there comes to you a disobedient one with information, investigate" (Surah al-Hujurat, 49:6). In authentic Prophetic tradition, the sacred narration recorded in Sahih Muslim (2577) establishes the absolute prohibition of oppression: "O My servants, I have forbidden injustice for Myself and have made it forbidden among you, so do not oppress one another." Depriving a peaceful dissenter of rightful protection therefore violates core sacred ethics regardless of how zealously the perpetrator justifies it.',
        citationIds: ['REF-Q-001', 'REF-S-002'],
      },
      {
        key: 'heritage_and_procedural_rights',
        headingAr: 'أدب الخلاف التراثي وحق المخالف في الدفاع والإنصاف',
        headingEn: 'Classical Ethics of Disagreement and Fair Institutional Hearing',
        epistemicTag: 'T',
        bodyAr:
          'قدّم علماء التراث الإسلامي نموذجًا رفيعًا في التمييز بين قوة الحجة وبين احترام حق المخالف في البيان والحياة الكريمة؛ فالشاطبي في «الموافقات» يرسّخ مبدأ درء المفاسد وحماية الأصول الكلية ومراعاة العدل في الحكم على النيات والمواقف، محذرًا من التوسع في الإدانة بالظن أو التعميم. ويُنبّه ابن حزم في «الأخلاق والسير» إلى آفة التعصب للرأي التي تعمي العقل عن رؤية الصواب في كلام الخصم وتدفع الإنسان إلى هضم حقه الشخصي أو اختلاق العيوب فيه. وفي سياق التاريخ العلمي الإسلامي، كان احترام المخالف في الفروع الاجتهادية قاعدةً راسخة تتيح تعدد المذاهب وتداول الحجج دون إسقاط للعدالة أو طرد من المجتمع العلمي. ومع ذلك يتعين التفريق الواضح بين حرية الخلاف المنهجي وبين التحريض على العنف أو التعدي على حقوق الغير؛ فالدفاع عن حق المخالف لا يعني أبدًا حماية الجرائم أو تبرير الأذى الفعلي.',
        bodyEn:
          'Classical Islamic scholarship distinguished forceful argumentation from attacking a dissenter’s right to speak and live in dignity. Al-Shatibi emphasizes protecting foundational human safeguards and avoiding condemnation based on conjecture or sweeping suspicion. Ibn Hazm warns acutely against partisan attachment to one’s own opinion—an emotional bias that blinds reason to valid points in an opponent’s reasoning and tempts people to distort facts or demean their rival’s character. Throughout much of Islamic scholarly history, recognizing legitimate disagreement allowed competing legal and intellectual schools to debate openly while preserving civic standing and mutual respect. Crucially, this principled protection covers peaceful expression and lawful difference, never active incitement, defamation, or physical aggression against others.',
        citationIds: ['REF-T-009', 'REF-T-004'],
      },
      {
        key: 'empirical_justice_and_dual_identity',
        headingAr: 'علم نفس العدالة الإجرائية والهوية الجامعة التي تحفظ الخصوصية',
        headingEn: 'Procedural Fairness and Inclusive Identity Without Forced Assimilation',
        epistemicTag: 'P',
        bodyAr:
          'تلتقي أبحاث علم النفس الاجتماعي والتنظيمي حول شرطين نفسيين حاسمين لشعور المخالف بالأمان داخل أي مجتمع أو مؤسسة: أولًا، التحليل التلوي لكولكيت وزملائه (2001) حول العدالة التنظيمية، والذي يبرهن أن التزام المؤسسات بالعدالة الإجرائية — أي سماع جميع الأطراف والحياد وتوحيد المعايير — والتعاملية والمعلوماتية يرفع بصورة ملموسة مستوى الثقة والقبول حتى عندما تختلف النتائج عن رغبة الفرد. ثانيًا، نموذج دوفيديو وغارتنر وساغي (2009) حول الهوية المزدوجة وتعقيد مفهوم «نحن»، الذي يوضح أن محاولة فرض تجانس قسري يمحو خصوصيات المخالفين قد تؤدي إلى رد فعل دفاعي وتعميق التوتر، بينما يولّد بناء هوية مدنية جامعة تعترف بحق التعدد وتحفظ الكرامة شعورًا أعلى بالانتماء والتعاون. وتساعد هذه النماذج التجريبية على فهم ديناميكيات الاستقرار دون أن تُقدَّم كبديل عن المرجعية الشرعية أو القانونية.',
        bodyEn:
          'Empirical social and organizational psychology identifies two pillars sustaining psychological safety for dissenters. First, Colquitt and colleagues’ meta-analysis on organizational justice demonstrates that procedural fairness—unbiased rules, transparent explanation, and meaningful voice for every party—alongside respectful interpersonal treatment strongly predicts institutional trust even when outcomes disappoint a participant. Second, Dovidio, Gaertner, and Saguy’s dual-identity model shows why forced assimilation backfires: erasing group distinctiveness to demand a flattened "we" provokes defensive resistance, whereas honoring distinct identities inside a shared framework of equal civic belonging fosters steadier mutual cooperation. These peer-reviewed findings clarify how fair systems earn legitimacy without substituting for ethical obligations or enforceable law.',
        citationIds: ['REF-P-104', 'REF-P-112'],
      },
      {
        key: 'safeguards_civic_and_digital',
        headingAr: 'ضوابط حماية حقوق المخالف في المؤسسات والفضاء الرقمي',
        headingEn: 'Safeguarding Dissenter Rights in Institutions and Digital Spaces',
        epistemicTag: 'I',
        bodyAr:
          'تتضاعف خطورة انتهاك حقوق المخالف في العصر الرقمي حين تتسع حملات الإلغاء الجماعي ونبش المعلومات الخاصة والتشهير بالرأي المختلف قبل التحقق من سياقه أو صحته. لذلك تحتاج البيئات المهنية والتعليمية والمجتمعية إلى قواعد سلوكية واضحة تحفظ كرامة المخالف دون الإضرار بالصالح العام: الفصل الصارم بين تقييم الفكرة وبين الحكم على أهلية الشخص أو أخلاقه، وضمان حق الرد المتكافئ والتصحيح عند الخطأ، وحظر نشر المعلومات الشخصية أو الرسائل الخاصة كأداة ضغط في الخلافات، وتفعيل مسارات شكوى محايدة تمنع تحكم الأغلبية الصوتية في مصائر الأفراد. إن حماية حق من يخالفك الرأي اليوم هي الضمانة نفسها التي تحمي حقك وكرامتك عندما تصبح أنت في موقع المخالف أو الأقلية غدًا.',
        bodyEn:
          'Digital culture sharply magnifies risks to dissenting individuals through viral shaming, doxxing, and instant moral condemnation stripped of context or verification. Healthy workplaces, universities, and civic communities therefore adopt clear protections: separating critique of an argument from attacks on a person’s dignity or livelihood, guaranteeing fair right of reply and prompt correction when errors spread, forbidding exposure of private data or messages as weapons in disputes, and keeping impartial grievance channels insulated from loud crowd pressure. Protecting the lawful rights of someone who disagrees with you today preserves the exact safeguard that defends your own dignity if you ever stand in the minority tomorrow.',
        bulletsAr: [
          'سماع حجة المخالف كاملة من مصدرها الأصلي قبل الحكم أو التعليق العلني أو نقل الاقتباسات المبتورة.',
          'الفصل بين الاعتراض الفكري المشروع وبين الإقصاء المهني أو التشهير أو الاعتداء على الخصوصية.',
          'رفض حملات الكراهية الرقمية وعدم المشاركة في نشر بيانات خاصة لأفراد بسبب آرائهم السلمية.',
          'تحديد خط فاصل قانوني واضح بين الاختلاف السلمي المحمي وبين التحريض أو التهديد أو العنف الممنوع.',
        ],
        bulletsEn: [
          'Hearing a dissenter’s actual argument from primary context before criticizing or sharing excerpts.',
          'Keeping intellectual disagreement strictly distinct from workplace retaliation, slander, or privacy violations.',
          'Refusing to amplify digital mobbing or expose private information over peaceful views.',
          'Maintaining a clear legal boundary separating protected peaceful dissent from incitement, threats, or violence.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'accountability_without_erasing_dignity',
        headingAr: 'التوازن بين صيانة حق المخالف ومقتضيات المساءلة العامة',
        headingEn: 'Balancing Dissenter Protections With Transparent Public Accountability',
        epistemicTag: 'I',
        bodyAr:
          'تنشأ فوضى خطرة حين يظن بعض الناس أن حماية حقوق المخالف تعني إعفاءه من المساءلة الموضوعية عن الأخطاء المهنية أو المخالفات القانونية، أو حين يظن غيرهم أن وقوع خطأ يبيح تجريد صاحبه من كل كرامة إنسانية أو فرض عقاب اجتماعي أبدي لا ينتهي. ويعالج العدل المؤسسي هذين الانحرافين بقاعدة واحدة ثابتة: تُطبّق اللوائح والقوانين على الموافق والمخالف بالمسطرة نفسها، وتُفصل المسؤولية الفعلية عن التشهير الشخصي أو الهجوم على أسرة الفرد، ويُحفظ باب المراجعة والتصحيح وإعادة الاعتبار إذا ثبتت براءة الشخص أو تراجع الضرر. وبذلك يثق الناس بأن النظام يحمي الأبرياء فعلًا ولا يستخدم شعار الحقوق غطاءً للتفلت أو ذريعةً للانتقام.',
        bodyEn:
          'Healthy institutions avoid two mirror distortions: treating rights protections as immunity from lawful accountability, or treating a single dispute as justification for permanent social ruin. Principled fairness governs both supporters and dissenters under identical rules—holding real violations accountable strictly on verified evidence, separating lawful consequences from cruel defamation or punishment of a person’s family, and guaranteeing genuine avenues for appeal, correction, and restored standing whenever errors or exoneration emerge. When every community member sees predictable rules applied equally regardless of opinion or affiliation, public trust deepens, grievances cool faster, and dissent shifts away from bitter resentment toward constructive, law-abiding civic engagement.',
        citationIds: ['REF-I-001', 'REF-P-104'],
      },
    ],
    misconceptionsAr: [
      'اعتبار المخالف في الرأي أو المعتقد فاقدًا للحقوق الأساسية أو مشروعًا للتشهير به وإيذائه معنويًا.',
      'الخلط بين حماية حق المخالف في الأمان والكرامة وبين القبول بصحة أفكاره أو الترويج لها.',
      'الظن بأن العدالة الإجرائية تمنع المساءلة عند وقوع تحريض أو أذى فعلي؛ بل هي تحفظ الإنصاف للجميع وتضبط العقوبة بالقانون.',
    ],
    misconceptionsEn: [
      'Treating a person who holds differing views or beliefs as unworthy of basic dignity, privacy, or fair hearing.',
      'Confusing protection of a dissenter’s civic rights with endorsing or promoting their disputed ideas.',
      'Assuming procedural fairness blocks accountability for real harm, when fair process actually distinguishes peaceful speech from unlawful conduct.',
    ],
    faqsAr: [
      {
        q: 'هل يشمل حق المخالف حرية التحريض على الكراهية أو التشهير بالآخرين؟',
        a: 'لا؛ الحقوق المحمية هي حقوق الإنسان المسالم في الأمان والكرامة والتعبير المنضبط. أما القذف والتهديد والتحريض على العنف وكشف الأسرار الخاصة فهي تعدّيات تضر بحقوق الآخرين وتخضع للمساءلة الأخلاقية والقانونية.',
      },
      {
        q: 'كيف أضمن الإنصاف عند إدارة خلاف مع شخص أراه مخطئًا تمامًا؟',
        a: 'طبّق قواعد العدالة الإجرائية: استمع لدفاعه دون مقاطعة، وقيّم الواقعة وفق معايير واحدة تنطبق على الجميع، واقتصر على نقد الفكرة لا تحقير الشخص، واترك الحكم النهائي في النزاعات الحقوقية لجهة محايدة.',
      },
      {
        q: 'لماذا تفشل محاولات فرض الرأي الواحد باسم وحدة المجتمع؟',
        a: 'لأن الوحدة القسرية تضعف الشعور بالأمان وتدفع المخالفين إلى العزلة أو الاحتقان؛ أما الهوية الجامعة العادلة التي تحفظ التنوع وتحمي الحقوق فتقوّي الثقة والاستقرار الاجتماعي على المدى الطويل.',
      },
    ],
    faqsEn: [
      {
        q: 'Do a dissenter’s rights cover defamation, threats, or incitement to hatred?',
        a: 'No. Protected rights belong to peaceful expression, safety, and dignity. Defamation, threats, privacy breaches, and incitement violate others’ rights and carry clear moral and legal accountability.',
      },
      {
        q: 'How can I remain fair when dealing with someone whose view I find deeply mistaken?',
        a: 'Anchor yourself in procedural fairness: hear their position directly without interruption, apply identical rules regardless of identity, critique the idea rather than degrading the person, and defer contested disputes to impartial review.',
      },
      {
        q: 'Why does demanding uniform agreement weaken rather than strengthen community unity?',
        a: 'Forced uniformity erodes trust and fuels defensive polarization; shared civic belonging that respects diverse convictions while protecting equal rights sustains far healthier stability over time.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-002', 'REF-T-009', 'REF-T-004', 'REF-P-104', 'REF-P-112', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 3. M08.B03.C01.S01.A03 — الحوار (Constructive Dialogue) [standard]
  // ---------------------------------------------------------------------------
  'M08.B03.C01.S01.A03': {
    articleId: 'M08.B03.C01.S01.A03',
    lastRevisedAt: PHASE48_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الثامنة والأربعين (استكمال الكتاب الثالث من المجلد الثامن: السماحة والتعايش). يفرق بين الحوار البنّاء والمراء العقيم مستندًا إلى نموذج التقبّل الحواري ليومانز ومينسون وزملائهما (2020) وأبحاث التعاطف لباتسون وأحمد (2009).',
    editorialNoteEn:
      'Phase 48 new authoring (Volume VIII, Book 3: Tolerance & Coexistence). Separates constructive dialogue from hostile wrangling, engaging Yeomans, Minson et al. (2020) on conversational receptiveness and Batson & Ahmad (2009).',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'defining_constructive_dialogue',
        headingAr: 'الفارق الجوهري بين الحوار الهادف والجدل العقيم',
        headingEn: 'Distinguishing Constructive Dialogue From Hostile Debating',
        epistemicTag: 'I',
        bodyAr:
          'الحوار البنّاء هو عملية تواصل متكافئة يسعى فيها كل طرف إلى فهم الآخر بدقة، وعرض رؤيته بحجة واضحة ووقار، والوصول إلى مساحة مشتركة من الحق أو التفاهم العملي أو على الأقل إدارة الخلاف باحترام. أما الجدل العقيم والمراء فغايته إفحام الخصم وتسجيل النقاط وإحراجه أمام الجمهور حتى ولو ضاع الحق وتشوهت العلاقات. ولا يقتضي الحوار الناجح أن يتفق المتحاورون في نهاية الجلسة، ولا أن يتخلى الإنسان عن ثوابته؛ بل يكفي أن يخرج الطرفان وقد فهما مقصود بعضهما بصدق أكبر، وتحرر الحديث من التشويه والسخرية والمقاطعة وسوء الظن. وتظهر قيمة هذا المفهوم في الأسرة والعمل والحوار الثقافي والديني، حيث تتحول معظم الأزمات المزمنة من خلاف في الأفكار إلى جروح متراكمة سببتها طريقة النقاش القاسية أكثر مما سببها موضوع الخلاف نفسه.',
        bodyEn:
          'Constructive dialogue is a disciplined exchange aimed at understanding accurately, articulating reasons calmly, and discovering shared truth, practical agreement, or respectful boundaries across disagreement. Hostile debate, by contrast, seeks victory, applause, or humiliation of an opponent even when accuracy and relationships suffer. Productive dialogue never guarantees convergence at the end of a conversation, nor does it demand surrendering core principles; success means both participants leave understanding each other’s real meaning more faithfully and speaking without mockery, caricature, or bad-faith labeling. In families, teams, and public life alike, many chronic rifts escalate far less from the substantive issue under dispute than from wounded dignity inflicted by harsh conversational habits.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_manners_of_dialogue',
        headingAr: 'أدب المحاورة بالتي هي أحسن في القرآن والسنة الصحيحة',
        headingEn: 'Quranic Wisdom and Prophetic Gentleness in Disagreement',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم منهجًا رفيعًا في المحاورة يقوم على حسن العرض ولطف العبارة وترك التجريح: ﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ﴾ (سورة النحل: 125)، ويخصّ أهل الكتاب بتوجيه أخلاقي صريح في آداب الحوار: ﴿وَلَا تُجَادِلُوا أَهْلَ الْكِتَابِ إِلَّا بِالَّتِي هِيَ أَحْسَنُ إِلَّا الَّذِينَ ظَلَمُوا مِنْهُمْ﴾ (سورة العنكبوت: 46)، ويدعو إلى اختيار العبارة الأرقى في قوله تعالى: ﴿وَقُل لِّعِبَادِي يَقُولُوا الَّتِي هِيَ أَحْسَنُ﴾ (سورة الإسراء: 53). وفي السنة النبوية الصحيحة تروي عائشة رضي الله عنها عن النبي صلى الله عليه وسلم قاعدته الجامعة: «إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ» (صحيح مسلم: 2594). وبذلك يربط الوحي بين سلامة القصد وجمال الأسلوب، فلا يقبل دعوةً إلى الخير تُلقى بلغة فظة أو متعالية تنفّر القلوب بدل أن تقرّبها.',
        bodyEn:
          'The Quran sets an elevated standard for reasoned conversation built on wisdom and gracious restraint: "Invite to the way of your Lord with wisdom and good instruction, and argue with them in a way that is best" (Surah al-Nahl, 16:125). Addressing interfaith exchange specifically, it instructs: "And do not argue with the People of the Scripture except in a way that is best" (Surah al-Ankabut, 29:46), alongside the universal guidance: "Tell My servants to say that which is best" (Surah al-Isra, 17:53). In authentic Prophetic tradition narrated by Aisha, the Prophet distilled this ethos memorably: "Gentleness is not placed in anything except that it adorns it, and it is not removed from anything except that it disfigures it" (Sahih Muslim 2594). Revealed guidance thus pairs intellectual honesty with dignified tone, rejecting harsh or condescending speech even when defending truth.',
        citationIds: ['REF-Q-001', 'REF-S-002'],
      },
      {
        key: 'heritage_disputation_ethics',
        headingAr: 'التراث الأخلاقي وآفات حب الغلبة في المناظرات',
        headingEn: 'Classical Reflections on Ego, Fairness, and Scholarly Debate',
        epistemicTag: 'T',
        bodyAr:
          'شخّص أبو حامد الغزالي في «إحياء علوم الدين» آفات الجدل الذي يحرّكه طلب الجاه والانتصار للنفس، فعدّ المراء والكبر وإخفاء الحق عند ظهوره على لسان المخالف من أمراض القلب التي تفسد نفع العلم وتحوّل النقاش إلى حلبة خصومة. وكذلك حذّر ابن حزم في «الأخلاق والسير» من أن أخطر ما يهدم المناظرة هو رغبة الإنسان في تصيد زلة خصمه لا فهم فكرته، مبينًا أن العاقل يُسرّ بظهور الحق حتى لو جاء على لسان غيره. وتنسجم هذه الرؤية التراثية مع قاعدة آداب البحث والمناظرة التي تشترط تحرير محل النزاع قبل الاحتجاج، ونسبة القول لصاحبه بأمانة قبل الرد عليه، والاعتراف المعلن بالخطأ حين تتضح الحجة، وهي قواعد رفيعة تغلق باب التنافر والتأويلات الجائرة.',
        bodyEn:
          'Classical Islamic thinkers diagnosed the ego hazards of debate with striking precision. Al-Ghazali warned in his ethical writings that disputation driven by prestige, pride, and refusal to concede truth corrupts both intellect and heart, turning inquiry into theater. Ibn Hazm likewise cautioned that hunting for verbal slips rather than grasping an opponent’s substantive point destroys honest exchange; a mature thinker welcomes truth even when voiced by another. These insights align with classical canons of disputation: clarifying exact points of agreement and disagreement before arguing, restating the rival’s position accurately before answering it, and acknowledging valid critique openly when evidence warrants.',
        citationIds: ['REF-T-005', 'REF-T-004'],
      },
      {
        key: 'empirical_conversational_receptiveness',
        headingAr: 'علم نفس التقبّل الحواري ومؤشرات الإصغاء الفعّال',
        headingEn: 'Empirical Research on Conversational Receptiveness and Perspective-Taking',
        epistemicTag: 'P',
        bodyAr:
          'أثبتت الدراسات التجريبية الحديثة في علم نفس التواصل أن إحساس الطرف الآخر بأنك تصغي إليه باحترام لا يتوقف على نيتك الداخلية فحسب، بل على مؤشرات لغوية وتواصلية ملموسة يمكن تعلمها وقياسها. فقد أظهر يومانز ومينسون وكولينز وتشين وجينو (2020) في أبحاثهم حول «التقبّل الحواري» أن العبارات التي تُظهر الاعتراف بصوت المخالف وتستخدم لغة التلطيف المعرفي وإبراز نقاط الالتقاء والابتعاد عن الإطلاقات القاطعة ترفع بشكل واضح تقييم الطرف المقابل لمصداقية المحاور ورغبته في مواصلة الحوار حتى في القضايا الشائكة، دون أي تنازل عن القناعة الأصلية. كما يضيف باتسون وأحمد (2009) أن محاولة فهم منظور الآخر بإخلاص تقلل التفسيرات العدائية لنواياه وتخفف الاستقطاب الدفاعي. وتقدّم هذه الأدلة أدوات تواصلية وصفية دقيقة قابلة للتدريب اليومي في التعليم والإدارة والعمل المجتمعي.',
        bodyEn:
          'Recent experimental communication research shows that appearing genuinely open across disagreement depends on observable cues, not private goodwill alone. Yeomans, Minson, Collins, Chen, and Gino (2020) introduced and tested "conversational receptiveness," demonstrating that linguistic markers—explicitly acknowledging the other person’s perspective, hedging overbroad claims, highlighting areas of agreement, and phrasing disagreements affirmatively—measurably increase perceived trustworthiness and willingness to keep engaging on contentious topics without surrendering one’s own stance. Batson and Ahmad (2009) further clarify that genuine perspective-taking softens hostile attributions about others’ motives and eases defensive polarization. Together these peer-reviewed findings furnish practical, trainable dialogue skills suited to classrooms, workplaces, and civic forums.',
        citationIds: ['REF-P-113', 'REF-P-115'],
      },
      {
        key: 'practical_dialogue_protocol',
        headingAr: 'مهارات عملية لإدارة الحوار الصعب ومتى يجب إنهاؤه بأدب',
        headingEn: 'Practical Skills for Difficult Dialogues and Graceful Exit Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'ينجح الحوار في الموضوعات الحساسة حين تُتفق عليه قواعد بسيطة قبل الخوض في التفاصيل: تحديد هدف الجلسة بوضوح، وإعطاء كل طرف وقتًا متكافئًا دون مقاطعة، وتلخيص فكرة الطرف الآخر بلغة دقيقة وسؤاله إن كان هذا التلخيص يعكس مراده، وتوجيه الأسئلة الاستيضاحية بدل الاتهامات الجاهزة. ومن الحكمة كذلك أن يعرف المحاور متى يتوقف بأدب: إذا انقلب الحديث إلى سباب أو سخرية أو تهديد أو تلاعب مستمر بالكلمات دون رغبة صادقة في الفهم، فالمبادرة بإنهاء الحوار بهدوء حفظًا للوقت والكرامة ليست هزيمةً ولا جبنًا، بل تطبيق عملي لقاعدة الإعراض الكريم عن اللغو وحماية السلام النفسي للطرفين.',
        bodyEn:
          'Challenging conversations succeed far more reliably when participants agree on simple ground rules before diving into heated details: defining the purpose clearly, protecting equal speaking turns without interruption, paraphrasing the other person’s core point accurately and checking whether it resonates, and asking clarifying questions before issuing rebuttals. Wisdom equally demands recognizing when to exit gracefully. Whenever a discussion degrades into insults, mockery, intimidation, or deliberate bad-faith distortion with zero interest in understanding, closing the exchange calmly protects time, dignity, and emotional balance—never as defeat, but as mature stewardship of peace and speech.',
        bulletsAr: [
          'ابدأ بنقاط الاتفاق الحقيقية وحدّد محل الخلاف بدقة قبل طرح الأدلة والردود.',
          'أعد صياغة فكرة محاورك بأمانة («أفهم أنك تقصد كذا، هل هذا صحيح؟») لمنع سوء الفهم السريع.',
          'استخدم لغة هادئة وتجنب التعميمات الجارحة والأحكام المسبقة على نوايا الطرف الآخر.',
          'أوقف الحوار بأدب واضح إذا تحول إلى إهانة أو تهديد أو جدال استعراضي لا غاية له.',
        ],
        bulletsEn: [
          'Open by naming real points of shared ground and defining the exact question under disagreement.',
          'Reflect the other speaker’s point faithfully before replying to prevent premature misreading.',
          'Use calm phrasing free of sweeping generalizations or hostile assumptions about private motives.',
          'Close the conversation courteously whenever insults, threats, or performative wrangling replace inquiry.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'listening_across_emotional_heat',
        headingAr: 'تنظيم الانفعالات الداخلية قبل الرد في الحوارات الحساسة',
        headingEn: 'Regulating Internal Emotion Before Responding in Sensitive Exchanges',
        epistemicTag: 'I',
        bodyAr:
          'لا تنهار الحوارات الحساسة عادةً بسبب نقص الأدلة المعرفية، بل بسبب لحظة انفعال سريعة يستشعر فيها المتكلم تهديدًا لقيمه أو مكانته فينتقل ذهنه تلقائيًا من «الفهم» إلى «الهجوم والدفاع». ولهذا يمثل تنظيم الانفعال مهارة حوارية مركزية: ملاحظة علامات التوتر الجسدي مثل تسارع الكلام أو ارتفاع الصوت أو تيبّس الكتفين، ومنح النفس ثواني قليلة لاستعادة الهدوء قبل نطق الرد، وتسمية المشترك الإنساني في لحظة الشد («أقدّر أن هذا الموضوع يعني لك الكثير كما يعني لي»). وحين يدخل المحاور الجلسة وهو مطمئن إلى أن قيمته لا تهتز باختلاف الآخر، تصفو قدرته على الإنصات الدقيق وتغدو حجته أهدأ وأقوى وأقرب للقلوب.',
        bodyEn:
          'Sensitive dialogues rarely collapse from a shortage of facts; they break down in a split second of emotional arousal when speakers sense a threat to identity or status and shift abruptly from inquiry to defense. Self-regulation is therefore a core dialogue craft: noticing physical escalation cues such as faster speech, sharper volume, or tense posture; pausing briefly to steady breath and intention before answering; and acknowledging shared human stakes honestly ("I can tell how deeply this matters to you, as it does to me"). Entering disagreement secure in one’s own worth unlocks sharper listening, calmer reasoning, and words capable of reaching skeptical listeners without bruising dignity.',
        citationIds: ['REF-I-001', 'REF-P-113'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الحوار الناجح يقتضي إقناع الطرف الآخر في جلسة واحدة أو اعتبار عدم اقتناعه فشلًا شخصيًا.',
      'الظن بأن إظهار حسن الإصغاء والتفهم يعني التراجع عن المبادئ أو إقرار الخطأ الفكري.',
      'الاستمرار في النقاش رغم الإهانات والتصعيد بدعوى الصبر، مما يضاعف الضرر ويُذهب وقار الحوار.',
    ],
    misconceptionsEn: [
      'Believing dialogue succeeds only if the other person changes their mind in one sitting.',
      'Assuming active listening or respectful phrasing signals weakness or surrender of core convictions.',
      'Persisting through insults and escalation in the name of patience, eroding dignity and deepening hostility.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق بين الحوار عبر الإنترنت والحوار المباشر وجهًا لوجه؟',
        a: 'يغيب في الكتابة الرقمية صوت الإنسان وتعبيرات وجهه فيتسرع القارئ في تأويل النبرة بسوء ظن؛ لذلك يتطلب الحوار الرقمي وضوحًا مضاعفًا وتلطفًا لفظيًا وتوقفًا مقصودًا قبل الرد على التعليقات المستفزة.',
      },
      {
        q: 'كيف أتعامل مع محاور يقاطعني باستمرار أو يحوّر كلامي؟',
        a: 'اذكر بلطف وحزم حاجتك لإتمام الفكرة، وأعد توضيح ما قصدته بجملة قصيرة واحدة. وإذا تكرر التحوير المتعمد فانسحب من النقاش بهدوء دون انفعال أو اتهام.',
      },
      {
        q: 'هل توجد موضوعات غير مناسبة للحوار الثنائي غير المنظم؟',
        a: 'نعم؛ النزاعات المصحوبة بتهديد أو عنف أو إساءة شديدة أو خلل حاد في تكافؤ القوة لا تُدار بحوار شخصي غير آمن، بل تحتاج وساطة مهنية محايدة أو مسارًا قانونيًا وقائيًا.',
      },
    ],
    faqsEn: [
      {
        q: 'How does digital dialogue differ from face-to-face conversation?',
        a: 'Written exchanges strip away tone and facial cues, inviting harsh misreading. Online dialogue therefore demands extra verbal clarity, measured phrasing, and a brief pause before replying to provocative comments.',
      },
      {
        q: 'How should I respond if someone constantly interrupts or distorts my words?',
        a: 'State calmly and firmly that you need a moment to finish your thought, and clarify your point in one crisp sentence. If deliberate distortion continues, step away courteously without escalating.',
      },
      {
        q: 'Are there conflicts unsuitable for informal one-on-one dialogue?',
        a: 'Yes. Disputes involving threats, abuse, ongoing intimidation, or severe power imbalance require safe professional mediation or formal protective channels rather than informal debate.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-002', 'REF-T-005', 'REF-T-004', 'REF-P-113', 'REF-P-115', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 4. M08.B03.C01.S01.A04 — قبول الاختلاف (Accepting Diversity) [standard]
  // ---------------------------------------------------------------------------
  'M08.B03.C01.S01.A04': {
    articleId: 'M08.B03.C01.S01.A04',
    lastRevisedAt: PHASE48_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الثامنة والأربعين (استكمال الكتاب الثالث من المجلد الثامن: السماحة والتعايش). يبين سنة التنوع البشري ويفرق بين قبول التنوع الكوني والاجتماعي وبين التمييع القيمي، مستندًا إلى دوفيديو وزملائه (2009) وبيتيغرو وتروب (2006).',
    editorialNoteEn:
      'Phase 48 new authoring (Volume VIII, Book 3: Tolerance & Coexistence). Articulates God-willed human diversity while separating healthy pluralism from moral relativism, engaging Dovidio et al. (2009) and Pettigrew & Tropp (2006).',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'concept_accepting_diversity',
        headingAr: 'قبول الاختلاف بوصفه وعيًا بسنة كونية لا تناقض الهوية',
        headingEn: 'Accepting Diversity as Mature Recognition of a Universal Human Reality',
        epistemicTag: 'I',
        bodyAr:
          'قبول الاختلاف يعني الإدراك العميق بأن تنوع البشر في الألسنة والألوان والأعراق والثقافات والأمزجة والمستويات والآراء ليس خللًا طارئًا ينبغي إصلاحه بقالب واحد، بل حقيقة كونية وإنسانية أصلية تثري الحياة وتمنع الجمود والاستبداد. ويعرف التفكير الناضج الفرق بين «قبول وجود المختلف واحترام حقه» وبين «النسبية القيمية المطلقة» التي تزعم أن كل فكرة صواب أو أن الحق والباطل متساويان؛ فالإنسان المؤمن والمفكر المستقل يعتز بقناعاته ومعاييره الأخلاقية ويقبل في الوقت نفسه أن يعيش وسط بشر مختلفين عنه في التجربة والذوق والثقافة والاجتهاد دون رغبة في إلغائهم أو توبيخهم الدائم. إن النفس المطمئنة لا يهددها وجود المختلف، بل ترى فيه مرآةً توسّع الأفق وتدرّب على التواضع والعدل والحكمة.',
        bodyEn:
          'Accepting diversity means recognizing that variation in languages, backgrounds, temperaments, cultures, life experiences, and viewpoints is not a defect to be hammered into uniformity, but a foundational human reality that enriches society and guards against rigidity. Mature judgment separates respectful acceptance of diverse people from uncritical relativism claiming every idea holds equal truth or moral value. Thoughtful believers and citizens hold clear convictions while welcoming the reality of living among neighbors who think, look, or practice differently—free from compulsion or chronic irritation. Secure character does not feel threatened by difference; it treats human variety as a school for humility, curiosity, and equitable wisdom.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_diversity_sunnah',
        headingAr: 'الاختلاف والتعارف كآية إلهية في القرآن الكريم',
        headingEn: 'Quranic Affirmation of Human Diversity as a Sign for Mutual Knowing',
        epistemicTag: 'Q',
        bodyAr:
          'يُبرز القرآن الكريم التنوع الإنساني بوصفه آيةً من آيات الله الدالة على الحكمة والقدرة، لا مدعاةً للتفاخر العرقي أو الطبقي: ﴿وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافُ أَلْسِنَتِكُمْ وَأَلْوَانِكُمْ ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّلْعَالِمِينَ﴾ (سورة الروم: 22)، ويحدّد غايته الاجتماعية الكبرى في التعارف والتعاون على الخير: ﴿يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا﴾ (سورة الحجرات: 13)، كما يؤكد أن التباين الديني والفكري واقع بمشيئة الله الكونية الابتلائية: ﴿وَلَوْ شَاءَ رَبُّكَ لَآمَنَ مَن فِي الْأَرْضِ كُلُّهُمْ جَمِيعًا ۚ أَفَأَنتَ تُكْرِهُ النَّاسَ حَتَّىٰ يَكُونُوا مُؤْمِنِينَ﴾ (سورة يونس: 99). وتقطع السنة النبوية الصحيحة دابر التعصب العنصري في خطبة حجة الوداع وقاعدتها الجامعة بأن لا فضل لعربي على عجمي ولا أبيض على أسود إلا بالتقوى والعمل الصالح، مما يهدم جذور الاستعلاء ويؤسس لمساواة إنسانية راسخة.',
        bodyEn:
          'The Quran elevates human diversity as a deliberate sign of divine wisdom rather than a pretext for racial or social pride: "And of His signs is the creation of the heavens and the earth and the diversity of your languages and your colors" (Surah al-Rum, 30:22). It defines the constructive purpose of this plurality as mutual knowing: "O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another" (Surah al-Hujurat, 49:13). Likewise, it underscores that differing belief exists under divine wisdom and forbids forced uniformity: "Had your Lord willed, those on earth would have believed—all of them entirely. Then would you compel the people in order that they become believers?" (Surah Yunus, 10:99). Authentic Prophetic teaching reinforces equal human standing across lineage and ethnicity, dismantling chauvinism at its ethical root.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'heritage_social_pluralism',
        headingAr: 'التنوع العمراني وأدب التعايش في الفكر الإسلامي التراثي',
        headingEn: 'Classical Observations on Pluralism, Temperament, and Civilization',
        epistemicTag: 'T',
        bodyAr:
          'يقدّم ابن خلدون في «المقدمة» قراءة عمرانية بارعة تبيّن أن اختلاف الطبائع والأعراف وتكامل الحرف والثقافات ضرورةٌ لقيام الاجتماع الإنساني واستمراره؛ فالإنسان الواحد لا يكتفي بذاته بل يحتاج إلى تنوع المواهب وتبادل المنافع في المدينة الواحدة. ويضيف ابن مسكويه في «تهذيب الأخلاق» بُعدًا نفسيًا عميقًا حين يقرر أن الكمال الأخلاقي يظهر في المحبة والعدل مع تنوع الأمزجة والقدرات لا في إقصاء من يشذ عن الذوق الشخصي. ويؤصل الشاطبي في «الموافقات» مراعاة الأعراف الصحيحة المتعددة في الأحكام المعاملاتية ما لم تخالف أصلًا قطعيًا أو توقع ضررًا؛ مما يبرهن أن الفقه الرشيد لا يسعى إلى طمس تنوع الشعوب والثقافات بل ينظّم هذا التنوع في إطار العدل والمصلحة المشتركة.',
        bodyEn:
          'Classical Islamic scholarship recognized diversity as a structural blessing for human flourishing. Ibn Khaldun noted that human civilization relies on varied skills, customs, and cultural capacities woven together in interdependence; uniformity cannot sustain complex urban life. Ibn Miskawayh added a psychological insight, observing that refined character shines through equitable goodwill toward differing temperaments rather than intolerant rejection of unfamiliar styles. Al-Shatibi anchored this further in jurisprudence by recognizing legitimate local customs across diverse societies whenever they uphold justice and avoid harm. Together these classical voices confirm that Islamic social thought regulates diversity constructively instead of attempting to erase cultural richness.',
        citationIds: ['REF-T-014', 'REF-T-003', 'REF-T-009'],
      },
      {
        key: 'empirical_dual_identity_diversity',
        headingAr: 'الأساس النفسي للهوية المزدوجة ومخاطر التحيز المعرفي ضد المختلف',
        headingEn: 'Empirical Models of Dual Identity and Cognitive Bias Against Difference',
        epistemicTag: 'P',
        bodyAr:
          'تفسّر أبحاث علم النفس الاجتماعي لماذا ينفر الإنسان أحيانًا من الاختلاف بصورة تلقائية رغم قناعته العقلية بالتسامح؛ فالانحياز الطبيعي للجماعة الداخلية يميل إلى تضخيم أوجه الشبه داخلها وتبسيط أو تعميم صفات الخارجين عنها. وتبيّن مراجعة دوفيديو وغارتنر وساغي (2009) أن أنجح المقاربات للتعددية ليست «عمى الألوان» الذي يتجاهل الفروق الثقافية والتاريخية الحقيقية، وليست الانقسام الحاد بين مجموعات مغلقة، بل نموذج «الهوية المزدوجة» الذي يشعر فيه الفرد بانتمائه الكامل لهويته الخاصة وبارتباطه المتكافئ بهوية مجتمعية جامعة أوسع. كما يؤكد التحليل التلوي لبيتيغرو وتروب (2006) أن التعاون الفعلي حول أهداف مشتركة يضعف القلق بين المجموعات ويعزز الثقة، خاصةً عندما يحترم كل طرف خصوصية الآخر ويمتنع عن التعميم المتسرع. وتُستخدم هذه النماذج التجريبية لفهم الآليات النفسية لا لإصدار أحكام قيمية معيارية.',
        bodyEn:
          'Social psychology helps explain why even well-meaning people can feel instinctive discomfort toward unfamiliar backgrounds: in-group favoritism naturally exaggerates similarities inside one’s own circle while oversimplifying outsiders. Dovidio, Gaertner, and Saguy’s integrative model (2009) demonstrates that neither erasure of difference ("colorblind" denial of real identities) nor hardened tribal silos produces durable harmony; rather, a dual-identity approach honors distinctive heritage inside a broader, equitable civic identity. Pettigrew and Tropp’s meta-analysis (2006) adds that structured cooperation around shared goals lowers intergroup anxiety and fosters mutual trust when distinct identities remain respected. Empirically, these findings describe social mechanisms cleanly without replacing ethical principle or cultural judgment.',
        citationIds: ['REF-P-112', 'REF-P-045'],
      },
      {
        key: 'cultivating_diversity_mindset',
        headingAr: 'بناء عقلية متزنة تحتفي بالتنوع دون تمييع للثوابت',
        headingEn: 'Cultivating Balanced Appreciation of Diversity Without Eroding Values',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب قبول الاختلاف تدريبًا نفسيًا وتربويًا مستمرًا يبدأ من البيت والمدرسة ويمتد إلى بيئة العمل: تعويد الأبناء على التمييز بين «المختلف» و«المعادي»، وتشجيع التعلم المباشر عن ثقافات الناس وأنماط حياتهم من مصادر محترمة بدل الصور النمطية السطحية، والإنصاف في تقييم السلوك الفردي بعيدًا عن التعميم على عرق أو جنسية أو مذهب، وتقبّل التنوع الشخصي في أساليب التفكير والتعبير داخل فرق العمل. وعندما تتوازن الهوية الواثقة مع القلب الرحب، يكتشف الإنسان أن احترام التنوع لا ينتقص من أصالته قيد أنملة، بل يطهّر نفسه من الكبر ويمنحه قدرة أوسع على التعاون والإبداع وخدمة الخير المشترك.',
        bodyEn:
          'Cultivating healthy openness to diversity takes steady practice beginning at home and extending through schools and workplaces: teaching children to distinguish "different" from "dangerous," learning about unfamiliar cultures directly from respectful primary voices rather than lazy caricatures, judging individuals by personal conduct instead of ethnic or regional labels, and welcoming varied cognitive styles inside collaborative teams. When confident identity walks alongside generous humility, respecting plurality never diminishes authenticity; it cleanses character from arrogance and unlocks richer cooperation, creativity, and shared civic care.',
        bulletsAr: [
          'مراجعة الانطباعات الأولى التلقائية والتثبت من الفرد كما هو لا من خلال القوالب النمطية المسبقة.',
          'تمييز التنوع الثقافي والشخصي المقبول عن السلوكيات التي تتضمن ضررًا أو تعديًا على حقوق الآخرين.',
          'إتاحة فرص متكافئة للمشاركة والتعبير داخل الأسرة والعمل لمختلف الأمزجة والخلفيات والأعمار.',
          'تجنب السخرية من اللهجات والعادات والأعراف المشروعة باعتبارها مظهرًا من مظاهر الاستعلاء النفسي.',
        ],
        bulletsEn: [
          'Checking automatic first impressions and evaluating individuals directly rather than through group stereotypes.',
          'Separating welcomed cultural and personal variety from harmful conduct that violates others’ rights.',
          'Opening equal space for varied ages, temperaments, and backgrounds inside family and workplace decisions.',
          'Refusing mockery of accents, customs, or harmless local traditions rooted in subtle social arrogance.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'diversity_in_teams_and_learning',
        headingAr: 'استثمار التنوع في فرق العمل والتعليم لتوسيع الفهم والابتكار',
        headingEn: 'Drawing Strength From Diverse Perspectives in Teams and Education',
        epistemicTag: 'I',
        bodyAr:
          'تتجاوز فائدة قبول الاختلاف منع التوتر الاجتماعي إلى إثراء جودة التفكير الجماعي والقرارات العملية؛ فالفريق المتجانس الذي يضم أشخاصًا متشابهين في الخلفية والخبرة يقع بسهولة أكبر في النقاط العمياء والتحيز التأكيدي، بينما يكشف التنوع المدروس زوايا غائبة في فهم احتياجات الناس والمستفيدين من الخدمات والمنتجات والبحوث. غير أن هذا الثراء لا يتحقق تلقائيًا بمجرد جمع أشخاص مختلفين في غرفة واحدة، بل يحتاج إلى مناخ آمن يسمح للمبتدئ والمختلف بإبداء الرأي دون خوف من السخرية، وإدارة عادلة تقيّم الأفكار بقيمتها لا بهوية قائلها. وحين تجتمع الكرامة المتكافئة مع وضوح الرسالة المشتركة، يتحول الاختلاف من مصدر إرباك إلى رافعة حقيقية للإبداع والاتزان المؤسسي.',
        bodyEn:
          'The benefit of embracing diversity extends beyond social peace into sharper collective thinking and fairer judgment. Homogeneous teams sharing identical backgrounds slip more easily into blind spots and confirmation bias, whereas thoughtfully diverse groups catch overlooked needs across communities, students, and service users. Yet diverse talent never bears fruit merely by placing varied individuals in one room; it requires psychological safety where newer or minority voices speak without fear of mockery, paired with disciplined leadership evaluating proposals by merit rather than speaker status. When equal dignity anchors shared purpose, difference ceases to feel disruptive and becomes an enduring engine for creativity, empathy, and wise institutional decisions.',
        citationIds: ['REF-I-001', 'REF-P-112'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن قبول الاختلاف يعني المساواة المعرفية بين الصواب والخطأ أو التخلي عن المبادئ الأخلاقية الثابتة.',
      'تفسير التنوع العرقي أو الثقافي باعتباره معيار تفاضل أو دليلًا على أفضلية فئة بشرية على أخرى.',
      'الاعتقاد بأن الوحدة الاجتماعية تتطلب محو اللهجات والعادات المحلية وإذابة الجميع في نموذج شكلي واحد.',
    ],
    misconceptionsEn: [
      'Equating acceptance of diverse people with moral relativism or abandoning core ethical standards.',
      'Reading ethnic, linguistic, or cultural differences as hierarchies of human worth.',
      'Assuming social unity requires erasing healthy local customs and forcing every group into one rigid mold.',
    ],
    faqsAr: [
      {
        q: 'ما الحد الفاصل بين قبول الاختلاف وبين الاعتراض على سلوك ضار؟',
        a: 'الحد هو الضرر والحق: الاختلاف في اللغة والثقافة والذوق والاجتهاد السلمي يُقبل ويُحترم، أما السلوك الذي يتضمن ظلمًا أو اعتداءً أو انتهاكًا لحقوق الآخرين فيُعترض عليه بموضوعية وقانون.',
      },
      {
        q: 'كيف أربّي أبنائي على قبول الآخر دون إضعاف انتمائهم لدينهم وهويتهم؟',
        a: 'بالنموذج المزدوج الواثق: عزّز محبتهم لقيمهم ودينهم وفخرهم بهويتهم، وفي الوقت نفسه علّمهم عمليًا أن كرامة كل إنسان محفوظة وأن التعارف العادل والاحترام المتبادل جزء أصيل من تلك القيم نفسها.',
      },
      {
        q: 'لماذا ينجح التعاون العملي في إزالة التحيز أكثر من النصائح النظرية؟',
        a: 'لأن العمل المشترك نحو هدف ملموس يبدّل الصورة الذهنية عن الآخر من «غريب مجهول» إلى «شريك إنساني ذي قيمة»، وهو ما تؤيده أبحاث التماس الاجتماعي المحكمة.',
      },
    ],
    faqsEn: [
      {
        q: 'Where is the boundary between accepting diversity and objecting to harmful behavior?',
        a: 'The boundary is harm and rights: peaceful diversity in language, culture, temperament, and view deserves respect, whereas conduct causing injustice, coercion, or rights violations merits calm, lawful objection.',
      },
      {
        q: 'How can parents teach openness to diversity without weakening their children’s own faith identity?',
        a: 'Model confident belonging alongside gracious humanity: nurture pride in core values and heritage while showing practically that honoring every neighbor’s dignity flows directly from those very principles.',
      },
      {
        q: 'Why does practical cooperation often reduce prejudice more effectively than lectures?',
        a: 'Shared effort around concrete goals transforms strangers from abstract stereotypes into relatable partners—an effect consistently documented across intergroup contact research.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-014', 'REF-T-003', 'REF-T-009', 'REF-P-112', 'REF-P-045', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 5. M08.B03.C01.S01.A05 — العدل في الخصومة (Justice in Conflict) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B03.C01.S01.A05': {
    articleId: 'M08.B03.C01.S01.A05',
    lastRevisedAt: PHASE48_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الثامنة والأربعين (استكمال الكتاب الثالث من المجلد الثامن: السماحة والتعايش). يتناول نزاهة الموقف عند الخلاف والنهي عن الفجور في الخصومة، مستندًا إلى كولكيت وزملائه (2001) وأندرسون وبوشمان (2002).',
    editorialNoteEn:
      'Phase 48 new authoring (Volume VIII, Book 3: Tolerance & Coexistence). Examines integrity and fairness under active conflict and prohibits unscrupulous retaliation, citing Colquitt et al. (2001) and Anderson & Bushman (2002).',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'concept_justice_in_conflict',
        headingAr: 'الميزان الأخلاقي للخصومة الشريفة ونبذ الفجور عند الخلاف',
        headingEn: 'Ethical Integrity During Conflict and Rejecting Unscrupulous Enmity',
        epistemicTag: 'I',
        bodyAr:
          'لا يصعب العدل حين يصفو الود وتلتقي المصالح، وإنما تتكشف معادن النفوس في لحظات الخصومة والخلاف والمنافسة؛ حين يمتلك الإنسان القدرة على تشويه صورة خصمه أو حجب فضله أو تسريب أسراره أو تزييف روايته. ويعني العدل في الخصومة التزام الحق والصدق والإنصاف حتى مع من يختلف معك بشدة أو أساء إليك سابقًا: فلا كذب في نقل كلامه، ولا بتر لسياقه، ولا إنكار لحسناته الثابتة، ولا تحميل أسرته أو أتباعه وزر خطئه، ولا استغلال ضعفه الخاص لضربه تحت الحزام. إن الخلاف ينتهي يومًا ما، لكن جرح الغدر والفجور والافتراء يبقى طويلًا في القلوب والسمعة والمجتمع، ولذلك تصون الخصومة الشريفة إنسانية الإنسان ونزاهته قبل أن تصون حق خصمه.',
        bodyEn:
          'Being fair comes effortlessly when affection runs high and interests align; true moral mettle appears during bitter disagreement, rivalry, or grievance, when distorting a rival’s words, leaking private confidences, or erasing their merits sits within easy reach. Justice in conflict means holding strictly to truth and proportionality even toward someone who opposes you sharply or wronged you before: refusing to misquote or strip context, acknowledging indisputable virtues honestly, never blaming a rival’s family or community for their personal fault, and abstaining from cruel personal blows. Disputes eventually pass, yet scars from slander, treachery, and deceit linger for years—making honorable restraint essential to safeguarding one’s own integrity first.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_anti_fujoor',
        headingAr: 'النهي القرآني والنبوي الصريح عن الفجور والتعدي في الخصومة',
        headingEn: 'Quranic Command of Impartial Justice and Prophetic Warning Against Foul Enmity',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم أعظم قاعدة قانونية وأخلاقية لضبط النفس عند العداوة في قوله تعالى: ﴿وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا ۚ اعْدِلُوا هُوَ أَقْرَبُ لِلتَّقْوَىٰ﴾ (سورة المائدة: 8)، ويحكم بالتناسب التام في الرد على التجاوز دون شطط: ﴿وَإِنْ عَاقَبْتُمْ فَعَاقِبُوا بِمِثْلِ مَا عُوقِبْتُم بِهِ ۖ وَلَئِن صَبَرْتُمْ لَهُوَ خَيْرٌ لِّلصَّابِرِينَ﴾ (سورة النحل: 126). وفي السنة النبوية الصحيحة المتفق عليها، عن عبد الله بن عمرو رضي الله عنهما، يعدّ النبي صلى الله عليه وسلم الفجور في الخصومة من أوضح خصال النفاق العملي حين يقول: «أَرْبَعٌ مَنْ كُنَّ فِيهِ كَانَ مُنَافِقًا خَالِصًا، وَمَنْ كَانَتْ فِيهِ خَلَّةٌ مِنْهُنَّ كَانَتْ فِيهِ خَلَّةٌ مِنْ نِفَاقٍ حَتَّى يَدَعَهَا: إِذَا اؤْتُمِنَ خَانَ، وَإِذَا حَدَّثَ كَذَبَ، وَإِذَا عَاهَدَ غَدَرَ، وَإِذَا خَاصَمَ فَجَرَ» (صحيح البخاري: 34؛ صحيح مسلم: 58). ومن المهم تحرير أن المقصود هنا النفاق العملي السلوكي المنفّر من الخيانة والكذب والفجور، لا التكفير أو إخراج المخطئ من الدين.',
        bodyEn:
          'The Quran codifies emotional impartiality amid hostility: "Do not let the hatred of a people prevent you from being just. Be just; that is nearer to righteousness" (Surah al-Maidah, 5:8), and mandates strict proportionality whenever redress is sought: "If you punish, punish with an equivalent of that with which you were harmed. But if you are patient, it is better for those who are patient" (Surah al-Nahl, 16:126). In mutually agreed authentic Prophetic tradition narrated by Abdullah ibn Amr, unscrupulous hostility stands named explicitly as a major behavioral hypocrisy warning: "Four traits, whoever possesses them is a pure hypocrite, and whoever has one of them has a trait of hypocrisy until he leaves it: when entrusted he betrays, when he speaks he lies, when he makes a covenant he breaks it, and when he quarrels he behaves foully" (Sahih al-Bukhari 34; Sahih Muslim 58). Sound scholarship carefully notes this denotes severe moral hypocrisy in conduct—never a license to excommunicate believers or label ordinary human flaws.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_ethics_of_fair_enmity',
        headingAr: 'الموروث الأخلاقي في ضبط الغضب وحفظ المروءة مع الخصوم',
        headingEn: 'Classical Moral Warnings Against Anger-Driven Distortion',
        epistemicTag: 'T',
        bodyAr:
          'يُعالج ابن حزم في «الأخلاق والسير» جذور الفجور في الخصومة بوصفه مرضًا ينشأ عن انحياز الأنا وتضخم الغضب، فينصّ على أن إنصاف العدو وحفظ سره القديم الذي أُودع أيام الود علامة قاطعة على سمو الخلق وقوة الإرادة. كما يؤكد ابن مسكويه في «تهذيب الأخلاق» أن الغضب إذا تجاوز حد الاعتدال أطفأ نور العقل وجرّ الإنسان إلى الانتقام غير المتناسب والظلم الذي يندم عليه بعد زوال ثورته. وتجسّد قاعدة المروءة في الفروسية الإسلامية صون العهود السابقة والترفع عن الشماتة بمصاب الخصم أو استغلال أسراره العائلية والصحية سلاحًا في المعركة الكلامية أو المهنية.',
        bodyEn:
          'Classical moralists identified wounded pride and unbridled anger as the engines of unfair enmity. Ibn Hazm held that treating a rival equitably—and safeguarding private confidences entrusted during earlier friendship—signals decisive strength of character. Ibn Miskawayh emphasized that when anger outruns rational moderation, it clouds judgment and pushes people toward disproportionate retaliation they later regret. Within the Islamic chivalric ethic, honor forbids gloating over an opponent’s misfortune or turning personal, family, or health vulnerabilities into weapons inside workplace or public disputes.',
        citationIds: ['REF-T-004', 'REF-T-003'],
      },
      {
        key: 'empirical_aggression_and_fairness',
        headingAr: 'الآليات النفسية للتصعيد العدواني وأثر الإنصاف في احتواء النزاع',
        headingEn: 'Empirical Insights Into Escalation and Procedural Fairness',
        epistemicTag: 'P',
        bodyAr:
          'يفسر النموذج العام للعدوان الذي صاغه أندرسون وبوشمان (2002) كيف تتفاعل الإشارات المثيرة والغضب والأفكار الانتقامية لتضخيم السلوك العدائي وإضعاف الرقابة العقلية خلال النزاعات الساخنة؛ إذ يميل الإنسان في لحظة الاستثارة إلى تفسير كل سلوك غامض من خصمه باعتباره اعتداءً متعمدًا، مما يشعل دوامة تصعيد متبادل تتجاوز السبب الأصلي للخلاف. وفي المقابل يُظهر التحليل التلوي لكولكيت وزملائه (2001) أن الالتزام بقواعد الإنصاف المعلوماتي والإجرائي — كذكر الوقائع بدقة ومنح الطرف الآخر حق الرد ومنع التشهير — يخفض حدة الشعور بالظلم والغضب الانتقامي ويهيّئ الأرضية لتسوية أكثر استدامة. وتكشف هذه الأدلة النفسية أن ضبط النفس في الخصومة ليس مثاليةً عاطفيةً بل وقاية عملية من انفجار النزاعات.',
        bodyEn:
          'Empirical psychology explains how fair conduct breaks destructive escalation loops. Anderson and Bushman’s General Aggression Model (2002) shows how anger cues, hostile scripts, and physiological arousal interact during heated disputes, biasing perception to read ambiguous actions as deliberate attacks and driving disproportionate retaliation. Conversely, Colquitt and colleagues’ meta-analysis (2001) reveals that procedural and informational fairness—accurate facts, impartial rules, and sincere space to be heard—meaningfully lower perceived grievance and vengeful anger, opening room for durable resolution. Restrained fairness during conflict is therefore practical violence prevention, not naive sentimentality.',
        citationIds: ['REF-P-107', 'REF-P-104'],
      },
      {
        key: 'fair_dispute_rules_today',
        headingAr: 'قواعد عملية تحمي النزاهة في الخلافات الأسرية والمهنية والرقمية',
        headingEn: 'Actionable Safeguards for Fair Conduct in Family, Work, and Online Disputes',
        epistemicTag: 'I',
        bodyAr:
          'يتحوّل العدل في الخصومة إلى خطوات يومية واضحة تحفظ كرامة الطرفين حتى في ذروة الاختلاف: حصر النزاع في الواقعة المحددة دون نبش أخطاء الماضي أو تعميم التهمة على السيرة كلها، والالتزام بحرمة الأسرار التي قيلت في أوقات الثقة السابقة مثل المحادثات الخاصة والصور العائلية، وذكر الحقائق المثبتة دون تهويل أو انتقاء خبيث، وتجنب توريط الأطفال أو الأطراف الضعيفة في صراعات الكبار، وإقرار خطأ الذات فور تبينه. وعندما يتعرض الإنسان نفسه لظلم واضح، يحق له الدفاع عن حقه وتوثيق الأدلة واللجوء للقضاء أو الجهات المختصة بحزم هادئ؛ فالعدل في الخصومة لا يمنع استرداد الحق وإنما يمنع استخدام الباطل في الدفاع عنه.',
        bodyEn:
          'Fair conflict translates into concrete everyday boundaries: keeping the dispute anchored to the specific issue rather than dredging up ancient faults or assassinating someone’s entire character; treating past private confidences, messages, and family photographs as permanently off-limits; stating verified facts free of selective distortion; shielding children and bystanders from being pulled into adult feuds; and admitting your own share of fault promptly. When genuinely wronged, documenting evidence and pursuing lawful redress remains fully rightful—justice in conflict never bars self-defense; it simply refuses to fight wrong with deeper wrong.',
        bulletsAr: [
          'إبقاء الخلاف في حدود موضوعه المحدد ومنع التشهير بالسمعة أو الأسرة أو الأسرار القديمة.',
          'التحقق التام من كل نقل أو لقطة شاشة أو خبر قبل استخدامه في أي خصومة مهنية أو عامة.',
          'حفظ حق الطرف المقابل في سماع روايته كاملة والاعتراف بأي جانب صحيح في موقفه.',
          'الاحتكام إلى القانون أو التحكيم المحايد في النزاعات المادية والحقوقية بدل التصعيد الشخصي.',
        ],
        bulletsEn: [
          'Confining disagreement strictly to the concrete issue while protecting reputation, family, and old confidences.',
          'Verifying every quote, record, or excerpt fully before citing it inside any professional or public dispute.',
          'Honoring the rival’s right to state their full account and acknowledging valid points honestly.',
          'Referring contested material or legal disputes to impartial arbitration or courts rather than personal escalation.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'repair_after_unfair_conflict',
        headingAr: 'مسؤولية التراجع والتصحيح إذا وقع تجاوز أثناء الخصومة',
        headingEn: 'Moral Responsibility to Retract and Repair After Unfair Conduct',
        epistemicTag: 'I',
        bodyAr:
          'قد يزلّ الإنسان في لحظة غضب فيطلق عبارة جائرة أو يشارك اتهامًا لم يتحقق منه، وعندئذ يكشف العدل الحقيقي عن شجاعة التراجع السريع بدل المكابرة وتبرير الخطأ بحماسة زائفة. ويشمل التصحيح النزيه الاعتراف الصريح بالخطأ، والاعتذار المحدد عن الأذى الذي سببه التصريح دون تمييع، ونشر التوضيح في الساحة نفسها التي انتشر فيها الخطأ لتبرئة ذمة الطرف المقابل وإزالة الشبهة عنه. كما يمنع تكرار السقوط عبر مراجعة المحفزات التي قادت للانفعال، وتذكّر أن حفظ النزاهة أمام الله والضمير أرفع قيمةً بكثير من الظهور بمظهر المنتصر في جدال زائل.',
        bodyEn:
          'Even conscientious people occasionally slip in a heated moment—uttering an unfair remark or sharing an unverified accusation. At that turning point, authentic justice demands the courage to retract swiftly rather than doubling down to protect pride. Honest repair includes naming the mistake plainly, apologizing specifically for the harm caused without excuses, and issuing any needed correction in the exact forum where the false claim circulated so the injured party’s reputation is restored. Reflecting calmly on what triggered the lapse guards against repeating it, reinforcing the deeper truth that keeping an unblemished conscience matters infinitely more than appearing undefeated in a passing quarrel.',
        citationIds: ['REF-I-001', 'REF-P-104'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الخلاف الشديد يبيح الكذب أو بتر الكلام أو إفشاء الأسرار الخاصة بدعوى الدفاع عن النفس.',
      'الخلط بين العدل مع الخصم وبين التنازل عن الحق المسلوب أو قبول الأذى دون مساءلة قانونية.',
      'إطلاق لفظ «النفاق العقدي» على من وقع في فجور لفظي عابر بدل فهم الحديث بوصفه تحذيرًا من نفاق السلوك العملي.',
    ],
    misconceptionsEn: [
      'Believing severe conflict justifies lying, selective misquoting, or exposing past private confidences.',
      'Confusing fair treatment of a rival with abandoning lawful self-defense or restitution of stolen rights.',
      'Misreading the authentic narration on foul quarreling as doctrinal excommunication rather than a warning against behavioral hypocrisy.',
    ],
    faqsAr: [
      {
        q: 'هل يحق لي إفشاء سر شخصي لخصمي إذا بدأ هو بالهجوم علي؟',
        a: 'لا؛ خيانة الأمانة القديمة لا تُعالج بمثلها، بل يُدفع الأذى بالمثل المشروع عبر توثيق التجاوز الحالي وحماية حقك أمام الجهات العادلة دون كشف أسرار لا صلة لها بالواقعة.',
      },
      {
        q: 'كيف أسيطر على نفسي حين أشعر برغبة شديدة في الرد القاسي الفوري؟',
        a: 'اعتمد قاعدة التوقف الإجباري قبل الإرسال أو الرد: خذ مهلة كافية لتهدئة الانفعال، وراجع كل جملة بسؤال بسيط: هل سأرضى بهذه الصياغة إن عُرضت كاملةً أمام قاضٍ عادل؟',
      },
      {
        q: 'هل يصح ذكر حسنات شخص اختلف معي دون إرباك موقفي؟',
        a: 'نعم؛ الاعتراف بالحقائق الثابتة يزيد مصداقيتك وقوة حجتك أضعافًا، ويثبت أن اعتراضك مبدئي منصف لا خصومة شخصية مشحونة بالكراهية.',
      },
    ],
    faqsEn: [
      {
        q: 'If a rival attacks me first, does that justify leaking their old personal secrets?',
        a: 'No. Past betrayal cannot be cured with matching betrayal. Address the actual harm lawfully by documenting the current offense and pursuing fair channels without exposing unrelated private confidences.',
      },
      {
        q: 'How can I curb the urge to fire off a harsh retaliatory reply in the heat of conflict?',
        a: 'Institute a deliberate pause before speaking or pressing send. Let arousal cool and test every sentence against one benchmark: would I stand comfortably behind these words before an impartial judge?',
      },
      {
        q: 'Does acknowledging a rival’s real strengths weaken my own objection?',
        a: 'Quite the opposite—honestly recognizing verified merits sharply boosts credibility and demonstrates your disagreement rests on principle rather than spite.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-004', 'REF-T-003', 'REF-P-107', 'REF-P-104', 'REF-I-001'],
  },
};
