import type { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 48 (v48.0.0) — Volume VIII, Book 3 (M08.B03): السماحة والتعايش (Tolerance & Coexistence)
 * Part B: Entries A06 through A09 + C02.S01.A01 (5 of 10 newly authored entries in M08.B03).
 * Strict epistemic separation (Q / S / T / P / I), zero script mixing, zero raw IDs/HTML/inline bullets.
 */

const PHASE48_DATE = '2027-01-01';

export const AUTHORED_M08_B03_B: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 6. M08.B03.C01.S01.A06 — حسن الجوار (Good Neighborliness to All) [standard]
  // ---------------------------------------------------------------------------
  'M08.B03.C01.S01.A06': {
    articleId: 'M08.B03.C01.S01.A06',
    lastRevisedAt: PHASE48_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الثامنة والأربعين (استكمال الكتاب الثالث من المجلد الثامن: السماحة والتعايش). يوسّع مفهوم الجوار ليشمل كل جار بصرف النظر عن دينه أو خلفيته دون تكرار معالجة مدخل الجوار الأول في الكتاب الأول من المجلد الثامن.',
    editorialNoteEn:
      'Phase 48 new authoring (Volume VIII, Book 3: Tolerance & Coexistence). Focuses on universal neighborliness across religious, ethnic, and cultural differences, complementing rather than duplicating the foundational neighbor entry in Book 1.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'universal_neighborliness_scope',
        headingAr: 'حسن الجوار بوصفه حقًا إنسانيًا عامًا يتجاوز الانتماء الديني',
        headingEn: 'Universal Neighborliness Across Faith, Background, and Culture',
        epistemicTag: 'I',
        bodyAr:
          'إذا كان الجوار بوجه عام يمثل الدائرة الأولى للأمن الاجتماعي والسكينة اليومية، فإن «حسن الجوار لجميع الناس» في باب التعايش يركّز على زاوية أشد وضوحًا واختبارًا: أن حق الجار يثبت بمجرد القرب المكاني والعيش المشترك دون اشتراط تطابق الدين أو المذهب أو العرق أو اللغة أو الطبقة الاجتماعية. فالجار يشاركك الهدوء الليلي والمرافق العامة وسلامة الأطفال وطوارئ المرض أو الحرائق، وربما يكون هو أول إنسان يصل لنجدتك قبل أقرب الأقارب البعيدين. ولذلك يصبح احترام خصوصيته وكفّ الأذى الصوتي والبصري والرقمي عنه والمبادرة باللطف المشروع إليه أساسًا عمليًا لسلم المجتمع، بينما يحوّل الإهمال أو الاستعلاء أو التحامل بسبب اختلاف الخلفية المكان الواحد إلى ساحة توتر واستنزاف نفسي مستمر لجميع السكان.',
        bodyEn:
          'While foundational ethics explores neighborly care broadly, good neighborliness within coexistence highlights its sharpest universal test: neighborly rights arise from physical proximity and shared living regardless of religion, sect, ethnicity, language, or socioeconomic status. Neighbors share quiet nights, stairwells, streets, children’s safety, and sudden emergencies—often arriving minutes before distant relatives ever could. Protecting their privacy, curbing noise or nuisance, and offering calm, lawful goodwill turn a residential street into a genuine sanctuary of peace. By contrast, petty hostility or prejudice aimed at unfamiliar backgrounds converts shared living space into chronic tension that drains everyone alike.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_neighbor_rights_all',
        headingAr: 'الوصية القرآنية والنبوية المطلقة بالجار القريب والبعيد',
        headingEn: 'Quranic Command and Mutually Agreed Prophetic Mandate on Neighbors',
        epistemicTag: 'Q',
        bodyAr:
          'أدرج القرآن الكريم الإحسان إلى الجيران مباشرةً بعد حق الله وحق الوالدين وذي القربى واليتامى والمساكين: ﴿وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَالْجَارِ ذِي الْقُرْبَىٰ وَالْجَارِ الْجُنُبِ﴾ (سورة النساء: 36). وقد فسّر طائفة من المفسرين «الجار الجنب» بأنه البعيد في النسب أو المغاير في الدين، مما يوسّع مظلة الإحسان لتشمل كل من جاورك. وفي السنة النبوية الصحيحة المتفق عليها، عن عائشة وابن عمر رضي الله عنهما قال النبي صلى الله عليه وسلم: «مَا زَالَ جِبْرِيلُ يُوصِينِي بِالْجَارِ حَتَّى ظَنَنْتُ أَنَّهُ سَيُوَرِّثُهُ» (صحيح البخاري: 6014–6015؛ صحيح مسلم: 2624–2625). وتأتي الصيغة المطلقة «بالجار» عامة غير مقيدة بدين ولا نسب، مؤكدةً أن كفّ الأذى وصيانة الأمانة الجوارية واجب أخلاقي راسخ لا يتلون باختلاف الهوية.',
        bodyEn:
          'The Quran places kindness to neighbors directly beside devotion to parents, kin, orphans, and the vulnerable: "Do good to parents, relatives, orphans, the needy, the near neighbor, and the neighbor farther away" (Surah al-Nisa, 4:36). Classical exegetes widely interpret the "farther neighbor" to include those unconnected by kinship as well as neighbors of differing faith—widening ethical care across every boundary. In mutually agreed authentic Prophetic tradition narrated by Aisha and Ibn Umar, the Prophet emphasized: "Gabriel continued to advise me regarding the neighbor until I thought he would make him an heir" (Sahih al-Bukhari 6014–6015; Sahih Muslim 2624–2625). Left intentionally unconditional, the Prophetic counsel makes safety, restraint from harm, and dependable courtesy owed to every neighbor alike.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_neighbor_urban_peace',
        headingAr: 'وظيفة الجوار المتسامح في استقرار العمران عند علماء التراث',
        headingEn: 'Classical Reflections on Neighborly Peace and Social Order',
        epistemicTag: 'T',
        bodyAr:
          'في «مقدمة ابن خلدون» يرتبط ثبات العمران البشري بتماسك الروابط المحلية وتعاون الجيران في حمل أعباء الأمان والحياة اليومية؛ لأن التفكك والتنازع بين أهل الحي يضعف العصبية الإيجابية الحامية للسلام ويفتح باب الفوضى. كما يؤصّل الشاطبي في «الموافقات» قاعدة لا ضرر ولا ضرار وتقديم دفع المفسدة العامة على حظوظ النفس العابرة، وهو ما ينطبق تمامًا على حقوق المرافق المشتركة والهدوء والنظافة وسلامة الطريق. ويبني ابن مسكويه في «تهذيب الأخلاق» قيمة المحبة الاجتماعية على الألفة اليومية المتكررة بالمعروف؛ فكلما كفّ الإنسان أذاه الصغير وبادر باللطف البسيط، نما رصيد الثقة بين بيوت قد تختلف تمامًا في أصولها ومعتقداتها.',
        bodyEn:
          'Ibn Khaldun links durable civic life closely to cohesive local ties among neighbors who cooperate in maintaining everyday peace and practical security; local friction erodes trust and invites broader fragility. Al-Shatibi’s legal principle of preventing harm and prioritizing shared public benefit translates directly to residential ethics—quiet hours, clean shared entrances, safe passage, and fair use of common resources. Ibn Miskawayh similarly highlights how repeated daily courtesy cultivates authentic social goodwill: small acts of reliability gradually turn unfamiliar households of diverse backgrounds into supportive communities.',
        citationIds: ['REF-T-014', 'REF-T-009', 'REF-T-003'],
      },
      {
        key: 'empirical_contact_and_social_support',
        headingAr: 'الأثر النفسي والصحي للروابط الجوارية المتعاونة',
        headingEn: 'Empirical Links Between Cooperative Neighborhoods, Contact, and Health',
        epistemicTag: 'P',
        bodyAr:
          'يدعم علم النفس الاجتماعي والصحي المعاصر قيمة الحي المترابط والمتسامح من زاويتين متكاملتين: أولًا، يُظهر التحليل التلوي الشامل لهولت-لونستاد وزملائها (2010) أن قوة الروابط الاجتماعية اليومية — بما فيها الجيرة الداعمة — ترتبط ارتباطًا ذا دلالة بتحسن مؤشرات الصحة العامة وانخفاض مخاطر الوفاة المبكرة مقارنةً بالعزلة المزمنة. ثانيًا، تؤكد أبحاث بالوك وغرين وغرين (2019) وبيتيغرو وتروب (2006) أن التماس اليومي الإيجابي والمتكرر بين جيران من خلفيات متعددة ضمن مساحات آمنة ومتكافئة يساهم تدريجيًا في تقليص التحيز وبناء ألفة عملية تتفوق على الشعارات النظرية. وتمثّل هذه النتائج علاقات وصفية وإحصائية مساعدة لا تُخضع الأخلاق لمنفعة صحية ضيقة ولا تستغني عن قواعد الأمان القانوني.',
        bodyEn:
          'Empirical social and health psychology reinforces the value of cooperative, diverse neighborhoods from two angles. First, Holt-Lunstad and colleagues’ landmark meta-analysis (2010) links stronger everyday social relationships—including reliable community ties—to meaningfully lower mortality risk relative to chronic isolation. Second, Pettigrew and Tropp (2006) alongside Paluck, Green, and Green’s field-experiment review (2019) indicate that constructive, repeated contact across diverse households in safe, equal settings gradually reduces prejudice and builds practical trust better than abstract exhortation. These empirical correlations complement ethical duty without reducing kindness to self-interest or replacing fair residential governance.',
        citationIds: ['REF-P-046', 'REF-P-045', 'REF-P-111'],
      },
      {
        key: 'everyday_neighbor_etiquette',
        headingAr: 'ممارسات عملية للجيرة المتحضرة في الأحياء والمباني المشتركة',
        headingEn: 'Practical Standards for Diverse Residential Buildings and Streets',
        epistemicTag: 'I',
        bodyAr:
          'يتجلى حسن الجوار للجميع في التزامات يومية هادئة تحفظ راحة الجميع دون تطفل أو افتعال: إلقاء التحية المهذبة بالابتسامة المعتدلة، واحترام ساعات الراحة والنوم، وحسن التعامل مع مواقف السيارات والمداخل والنفايات المشتركة، والاستئذان المسبق عند أعمال الصيانة أو المناسبات التي قد تسبب ضجيجًا، وعرض المساعدة الصادقة عند المرض أو حمل الأغراض الثقيلة أو رعاية كبار السن. وفي المقابل، إذا وقع أذى متكرر من جار، يبدأ الحل بالحوار المباشر الهادئ والواضح بعيدًا عن التشهير أو التشنج، ثم ينتقل عند استمرار المشكلة إلى إدارة المبنى أو الجهات القانونية المختصة، مع الحفاظ الدائم على الوقار ومنع الانجرار إلى الانتقام أو تعميم الإساءة على خلفية الجار أو دينه.',
        bodyEn:
          'Good neighborliness lives through modest, predictable courtesies free of intrusiveness: greeting neighbors warmly, honoring quiet hours, managing shared parking, corridors, and waste responsibly, giving polite advance notice before renovations or gatherings, and offering practical help during illness, heavy errands, or power outages. When friction arises, start with calm, specific conversation rather than gossip or passive retaliation; if persistent nuisance continues, escalate smoothly through building management or lawful municipal channels while refusing to stereotype a neighbor’s faith, nationality, or background.',
        bulletsAr: [
          'مراعاة الهدوء والنظافة والمرافق المشتركة بوصفها حقًا ثابتًا لجميع السكان على السواء.',
          'احترام الخصوصية العائلية وعدم التطفل على شؤون الجار أو عاداته الخاصة المشروعة.',
          'التفقد الهادئ لكبار السن أو الأسر المحتاجة للمساعدة في الطوارئ دون استعراض أو منّ.',
          'معالجة أي خلاف جواري بلطف مباشر أولًا ثم بالقنوات التنظيمية والقانونية دون تشهير أو انتقام.',
        ],
        bulletsEn: [
          'Protecting quiet hours, cleanliness, and shared corridors as unconditional rights for every resident.',
          'Respecting household privacy without prying into lawful personal routines or traditions.',
          'Checking thoughtfully on elderly or stressed neighbors during emergencies without intrusive display.',
          'Resolving recurring friction through calm direct talk first, then formal building or legal channels.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'digital_neighborhoods_and_emergencies',
        headingAr: 'آداب مجموعات السكان الرقمية والتكافل العادل وقت الطوارئ',
        headingEn: 'Ethics of Residential Chat Groups and Fair Solidarity in Emergencies',
        epistemicTag: 'I',
        bodyAr:
          'انتقل جزء كبير من حياة الأحياء المعاصرة إلى مجموعات التواصل الرقمية بين سكان المبنى أو الشارع، وهو ما يفرض امتداد آداب الجوار إليها بوضوح. فالحكمة تقتضي حصر هذه المجموعات في الشأن المشترك النافع كالصيانة والأمن والخدمات، وتجنب تحويلها إلى منصة للتشهير بجار أو تداول شائعات لا أساس لها أو نشر صور أطفال ومركبات تخرق الخصوصية. كما تظهر قيمة الجيرة الجامعة في أوقات الأزمات والطوارئ — مثل انقطاع الكهرباء أو المياه أو السيول أو المرض المفاجئ — حين يتسابق الجيران المتنوعون إلى تبادل العون والمساندة المتكافئة دون سؤال عن ديانة الجار أو أصله أو موقفه الشخصي، فتتحول تلك التجارب الصعبة إلى جسور ثقة ومودة لا تنطفئ لسنوات طويلة. وفي الأعياد والمناسبات العامة والخاصة، تُضفي التهنئة المهذبة أو مراعاة أوقات النوم والزوار لمسةً حضاريةً تؤكد أن التعايش يُبنى على احترام متبادل ملموس لا على مجاملات موسمية عابرة، كما يمنح الأطفال نموذجًا حيًا للأدب المدني والتآلف الهادئ.',
        bodyEn:
          'Modern neighborhood life increasingly unfolds inside shared residential messaging groups, making digital etiquette an essential part of good neighborliness. Sound stewardship keeps those channels focused on genuinely shared practical matters—maintenance, utilities, and safety—while firmly refusing gossip, unverified rumors, public shaming of named apartments, or photos invading residents’ privacy. Universal neighborliness shines brightest during unexpected emergencies such as power outages, storms, medical crises, or road disruptions, when households of differing faiths and origins coordinate water, rides, check-ins, and calm reassurance without ever asking who shares their beliefs. Such practical solidarity turns shared hardship into enduring mutual trust and quietly dissolves stereotypes that abstract slogans rarely touch. Likewise, across holidays and family gatherings, polite greetings, thoughtful parking, and generous attention to quiet hours teach children firsthand that civic warmth lives in small dependable courtesies offered freely to every household on the street—turning diversity from a source of awkward distance into a quiet neighborhood strength.',
        citationIds: ['REF-I-001', 'REF-P-045'],
      },
    ],
    misconceptionsAr: [
      'قصر حقوق الجوار والإحسان على من يشاركك الدين أو الجنسية أو الطبقة الاجتماعية دون سائر الجيران.',
      'الظن بأن حسن الجوار يقتضي الاندماج القسري أو التدخل المستمر في خصوصية الجار وشؤون بيته.',
      'معاملة خطأ جار معين وكأنه صفة ثابتة لكل من ينتمي إلى بلده أو دينه أو ثقافته.',
    ],
    misconceptionsEn: [
      'Restricting neighborly respect only to residents who share one’s religion, nationality, or background.',
      'Assuming good neighborliness demands intrusive closeness rather than respectful privacy and reliability.',
      'Generalizing one neighbor’s rude behavior to every member of their ethnicity, nationality, or faith.',
    ],
    faqsAr: [
      {
        q: 'هل يجب التزام الهدوء وكفّ الأذى حتى مع جار لا أبادله المودة؟',
        a: 'نعم؛ كفّ الأذى وحماية الحقوق المشتركة واجب أخلاقي وقانوني ثابت لا يتوقف على مستوى الصداقة أو التقارب العاطفي.',
      },
      {
        q: 'كيف أوازن بين المساعدة الكريمة للجار وبين حفظ حدودي الخاصة؟',
        a: 'الوضوح الهادئ يصنع هذا التوازن: بادر باللطف في الحدود التي تناسب وقتك وطاقتك، واعتذر بأدب صريح عما يفوق قدرتك دون تملق أو استياء مكتوم.',
      },
      {
        q: 'ماذا أفعل إذا تكررت ضوضاء أو تجاوزات من جار ولم ينفع الحديث الودي؟',
        a: 'وثّق الوقائع بهدوء وموضوعية ثم ارفعها لإدارة المبنى أو الجهات البلدية والقانونية المختصة مع تجنب الشجار الشخصي أو التحريض في مجموعات السكان الرقمية.',
      },
    ],
    faqsEn: [
      {
        q: 'Am I obligated to keep quiet hours and avoid harm even toward an unfriendly neighbor?',
        a: 'Yes. Restraining nuisance and honoring shared rules remain unconditional ethical and civic duties regardless of personal warmth or friendship.',
      },
      {
        q: 'How can I offer generous neighborly help without overextending my own boundaries?',
        a: 'Pair warmth with clear limits: help readily within your real time and capacity, and decline politely when requests exceed what you can offer sustainably.',
      },
      {
        q: 'What should I do when polite conversation fails to stop repeated residential nuisances?',
        a: 'Keep objective records and refer the issue through building management or appropriate municipal channels, avoiding personal shouting matches or shaming in neighborhood chat groups.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-014', 'REF-T-009', 'REF-T-003', 'REF-P-046', 'REF-P-045', 'REF-P-111', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 7. M08.B03.C01.S01.A07 — البر والإحسان (Kindness & Benevolence) [standard]
  // ---------------------------------------------------------------------------
  'M08.B03.C01.S01.A07': {
    articleId: 'M08.B03.C01.S01.A07',
    lastRevisedAt: PHASE48_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الثامنة والأربعين (استكمال الكتاب الثالث من المجلد الثامن: السماحة والتعايش). يترجم الرحمة إلى مبادرات إنسانية جامعة مستندًا إلى التحليل التلوي لكاري وزملائه (2018) وأكنين وزملائها (2013) وسينغر وكليميكي (2014).',
    editorialNoteEn:
      'Phase 48 new authoring (Volume VIII, Book 3: Tolerance & Coexistence). Translates universal mercy into dignified benevolence benefiting all neighbors, citing Curry et al. (2018), Aknin et al. (2013), and Singer & Klimecki (2014).',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'concept_kindness_benevolence',
        headingAr: 'البر والإحسان كطاقة بنّاءة تشمل الإنسان والبيئة والكائنات',
        headingEn: 'Benevolence as Active Goodwill Reaching All Humanity and Shared Creation',
        epistemicTag: 'I',
        bodyAr:
          'يتجاوز البر والإحسان مجرد الامتناع عن الشر — وهو الحد الأدنى للأمان — إلى المبادرة الإيجابية لتخفيف الألم وتجميل الحياة وبذل النفع المشروع للآخرين دون انتظار مقابل أو تصفيق. وفي إطار السماحة والتعايش، يصبح الإحسان لغةً إنسانيةً جامعة تفهمها جميع القلوب مهما اختلفت الألسنة والعقائد: كلمة جبر خاطر في وقت ضيق، ومبادرة تطوعية تنظف شارعًا أو تدعم طالبًا معسرًا، ومساعدة عملية لمسن أو مسافر أو حيوان جائع. غير أن الإحسان الناضج يشترط حفظ كرامة المستفيد تمامًا، فلا يرتبط بالمنّ أو التصوير للاستعراض أو استغلال الحاجة للتأثير القسري في قناعات الناس؛ إذ يفسد العطاء حين يُثقل كاهل المحتاج بإحساس الدونية أو الشرط الخفي.',
        bodyEn:
          'Kindness and benevolence move beyond merely avoiding harm—the essential floor of ethics—toward actively relieving hardship, brightening ordinary life, and offering lawful good without demanding applause or repayment. Within coexistence, benevolence speaks a universal language understood across every culture and faith: a timely reassuring word, civic volunteering that cares for a shared park or helps a struggling student, or quiet relief for an elderly neighbor, traveler, or thirsty animal. Mature benevolence insists on honoring the recipient’s dignity unconditionally—never pairing aid with boasting, humiliating publicity, or hidden strings pressuring someone’s conscience.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_universal_ihsan',
        headingAr: 'عموم الإحسان ومقاصده في القرآن والسنة الصحيحة',
        headingEn: 'Quranic and Prophetic Breadth of Universal Benevolence',
        epistemicTag: 'Q',
        bodyAr:
          'يجعل القرآن الكريم الإحسان سلوكًا ممتدًا يحبه الله في كل مجال إنساني: ﴿وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ﴾ (سورة البقرة: 195)، ويشترط عدم إفساد العطاء بالأذى أو المنّ: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا لَا تُبْطِلُوا صَدَقَاتِكُم بِالْمَنِّ وَالْأَذَىٰ﴾ (سورة البقرة: 264)، ويربط بين الإطعام والسند الإنساني وبين الإخلاص دون طلب الجزاء الدنيوي: ﴿إِنَّمَا نُطْعِمُكُمْ لِوَجْهِ اللَّهِ لَا نُرِيدُ مِنكُمْ جَزَاءً وَلَا شُكُورًا﴾ (سورة الإنسان: 9). وفي السنة النبوية الصحيحة يوسّع النبي صلى الله عليه وسلم دائرة الإحسان حتى تشمل كل كائن حي في الحديث المتفق عليه عن أبي هريرة رضي الله عنه: «فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ» (صحيح البخاري: 2363؛ صحيح مسلم: 2244)، ويؤكد في صحيح مسلم أن الله كتب الإحسان على كل شيء، بما يغرس في النفس حسًا شاملًا بالرفق والمسؤولية.',
        bodyEn:
          'The Quran elevates benevolence into a defining ethic cherished by God: "And do good; indeed, Allah loves the doers of good" (Surah al-Baqarah, 2:195). It fiercely guards recipients’ dignity from condescension: "Do not invalidate your charities with reminders of it or injury" (Surah al-Baqarah, 2:264), and anchors pure altruism beyond expectation of return: "We feed you only for the countenance of Allah. We wish not from you reward or gratitude" (Surah al-Insan, 76:9). Authentic Prophetic tradition stretches compassion to every living creature—as reported by Abu Hurairah: "There is a reward in caring for every living being" (Sahih al-Bukhari 2363; Sahih Muslim 2244). Together these texts anchor benevolence in humble mercy rather than pride or bargaining.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_altruism_and_ihsan',
        headingAr: 'مراتب البر وصيانة السر والعطاء الخفي في التراث الإسلامي',
        headingEn: 'Classical Reflections on Discreet Giving and Noble Character',
        epistemicTag: 'T',
        bodyAr:
          'يفرّق الراغب الأصفهاني في «المفردات» بين العدل الذي هو إعطاء الواجب وأخذ المستحق، وبين الإحسان والبر اللذين هما بذل الخير بأكثر مما يجب مع صدق القصد ولطف الأسلوب. ويوضّح أبو حامد الغزالي في «إحياء علوم الدين» أن أسمى صور العطاء هو ما خفي عن أعين التباهي وحفظ ماء وجه المحتاج فجعله يقبل المعونة بأمان لا بانكسار. كما يشير ابن مسكويه في «تهذيب الأخلاق» إلى أن الإنسان لا ينفصل خيره عن خير محيطه، وأن الفضيلة العملية هي التي تثمر نفعًا ملموسًا في المجتمع بدل أن تنغلق في عزلة أنانية أو تأمل لفظي لا أثر له.',
        bodyEn:
          'Al-Raghib al-Asfahani distinguishes justice—giving precisely what is owed—from benevolence, which generously offers more than strict obligation with refined gentleness. Al-Ghazali highlights discreet giving as the highest protection of a recipient’s self-respect, shielding people in hardship from humiliating exposure or social debt. Ibn Miskawayh reminds readers that individual flourishing cannot be severed from the welfare of one’s community: authentic virtue bears tangible fruit in everyday service rather than turning inward into selfish isolation.',
        citationIds: ['REF-T-010', 'REF-T-005', 'REF-T-003'],
      },
      {
        key: 'empirical_kindness_wellbeing',
        headingAr: 'أدلة علم النفس التجريبي حول أثر الإحسان في الرفاه والصلابة',
        headingEn: 'Experimental Meta-Analyses on Kindness, Prosocial Spending, and Well-Being',
        epistemicTag: 'P',
        bodyAr:
          'تكشف ثلاثة أبحاث محكمة عن أثر نفسي ملموس ومتسق لممارسة اللطف والإحسان المنظم؛ إذ يُظهر التحليل التلوي للتجارب المضبوطة الذي أجراه كاري وزملاؤه (2018) أن القيام بأعمال لطف مقصودة يرتبط بتحسن صغير إلى متوسط ومستقر في الرفاه النفسي للفاعل نفسه عبر ثقافات متعددة. وتضيف الدراسة العابرة للثقافات لأكنين وزملائها (2013) أن توجيه قدر من المال لخدمة الآخرين يرتبط بمستويات أعلى من الرضا والسعادة مقارنةً بإنفاق المبلغ نفسه على الذات فقط، دون أن يعني ذلك اختزال الإحسان في بحث عن متعة شخصية. كما يوضح سينغر وكليميكي (2014) أن الرحمة الفاعلة المنظمة تنشّط دوائر العطاء الإيجابي وتحمي الفرد من الاحتراق العاطفي الذي يصيب من ينغمس في ألم الآخرين دون حدود صحية.',
        bodyEn:
          'Peer-reviewed experimental research converges on reliable psychological correlates of structured benevolence. Curry and colleagues’ systematic review and meta-analysis (2018) documents a small-to-medium positive effect of performing intentional acts of kindness on the actor’s own well-being across diverse samples. Aknin and colleagues’ cross-cultural research (2013) finds that prosocial spending directed toward others correlates consistently with higher emotional satisfaction than equivalent self-directed spending. Meanwhile, Singer and Klimecki (2014) clarify that active, regulated compassion sustains helping motivation while buffering against the exhaustion of unregulated empathic distress. These empirical findings describe psychological mechanisms cleanly rather than turning selfless duty into self-help bargaining.',
        citationIds: ['REF-P-116', 'REF-P-074', 'REF-P-078'],
      },
      {
        key: 'sustainable_dignified_benevolence',
        headingAr: 'تطبيقات الإحسان المستدام دون استعراض أو احتراق نفسي',
        headingEn: 'Practicing Sustainable, Dignified Benevolence Without Burnout',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ ثقافة البر والإحسان في الحياة اليومية بأعمال متواضعة يمكن الاستمرار عليها دون مشقة: التطوع الموثوق في مبادرة تعليمية أو بيئية تخدم الحي كله دون تمييز، ودعم جيران يمرون بمرض أو ضائقة بسرية تحفظ هيبتهم، وإتقان العمل اليومي باعتباره إحسانًا صامتًا يفيد المجتمع، وحسن معاملة العاملين في الخدمات البسيطة باحترام ظاهر وأجر منصف. ولضمان الاستدامة، يحتاج المحسن إلى وعي بحدود طاقته وموارده وتوجيه جهده عبر مؤسسات شفافة ومأمونة حيث تدعو الحاجة، حتى يبقى العطاء نابعًا من قلب سليم هادئ لا من ضغط أو شعور بالذنب أو بحث عن تصفيق رقمي عابر.',
        bodyEn:
          'Sustainable benevolence thrives in modest, repeatable habits: volunteering steadily in neighborhood tutoring, healthcare drives, or environmental care open to everyone; helping stressed households privately without cameras or fanfare; doing one’s ordinary job with excellence as quiet service to the public; and treating service workers with visible courtesy and fair pay. Staying grounded in honest capacity—and channeling complex aid through transparent, accountable organizations—keeps giving rooted in calm goodwill rather than guilt, exhaustion, or fleeting online applause.',
        bulletsAr: [
          'إخفاء تفاصيل العطاء وحماية خصوصية المحتاجين ووجوههم وأسمائهم من التصوير والاستعراض.',
          'بذل النفع الإنساني العام في البيئة والتعليم والإغاثة لجميع الناس دون اشتراط انتماء معين.',
          'مراعاة القدرة الشخصية والمالية لتجنب الاحتراق العاطفي أو التضحية بالمسؤوليات الأسرية الأساسية.',
          'إشراك الأبناء في أعمال لطيفة عملية تغرس حس الخدمة العامة والتواضع منذ الصغر.',
        ],
        bulletsEn: [
          'Keeping charitable aid discreet and shielding recipients’ faces, names, and dignity from publicity.',
          'Offering civic volunteering in education, environment, and relief openly regardless of recipient identity.',
          'Pacing giving within honest emotional and financial capacity to prevent burnout or neglect of family duties.',
          'Involving children in practical, humble acts of service that nurture quiet civic responsibility early.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'choosing_wise_beneficial_giving',
        headingAr: 'ذكاء الإحسان وأولوية النفع المستدام على الاستجابة العاطفية العابرة',
        headingEn: 'Thoughtful Benevolence: Prioritizing Lasting Impact Over Passing Emotion',
        epistemicTag: 'I',
        bodyAr:
          'لا يكتفي البر والإحسان بحسن النية، بل يستعين بالعقل والخبرة لاختيار أنفع صور العطاء وأدومها أثرًا في حياة الناس. فقد يبدو التدخل الفوري العاطفي مُرضيًا للفاعل لكنه قد يكرّس الاعتمادية أو يوجّه الموارد لمصارف قليلة الأثر، بينما يحقّق الإحسان المنظم — كدعم التعليم والمهارات المهنية وتوفير العلاج الموثوق ومساعدة الأسر على الاستقلال الاقتصادي — كرامةً مستمرةً وأثرًا يتجاوز اليوم الواحد. كما تشمل هذه الرشدية التحقق من شفافية الجهات الخيرية وحوكمتها قبل التبرع، وإشراك المجتمع المحلي في تحديد احتياجاته الفعلية بدل فرض حلول فوقية، ومراعاة أثر أعمالنا في البيئة والكائنات غير الناطقة حتى يكون الخير شاملًا ونقيًا من الهدر والضرر الجانبي. وعلاوة على ذلك، يتجلى نضج الإحسان في حفظ لغة الخطاب نفسه أثناء التطوع والعمل الإنساني؛ إذ ينصت المتطوع باحترام إلى كبار السن والمحتاجين، ويتقبل شكرهم بتواضع غير متكلف، ويتركهم أشعر بالقوة والأمل والكرامة مما كانوا عليه قبل اللقاء.',
        bodyEn:
          'Wise benevolence pairs warm compassion with disciplined judgment, choosing avenues that yield lasting dignity rather than fleeting emotional relief. Impulsive charity can satisfy a giver’s feelings briefly while overlooking real priorities or fostering avoidable dependency; structured giving—supporting education, vocational training, dependable healthcare, debt relief, and community resilience—empowers recipients to regain genuine independence. Thoughtful stewardship also verifies the transparency and accountability of charitable organizations before contributing, listens carefully to what local communities actually need rather than imposing top-down fixes, and respects environmental balance and living creatures so generosity creates clean, durable good without hidden waste or unintended harm. Equally vital is the tone carried during every act of service: listening attentively to elders and struggling neighbors, honoring their privacy and cultural sensibilities, keeping humility when thanked, and collaborating patiently with diverse civic partners all ensure that aid leaves people feeling stronger, respected, and genuinely hopeful rather than indebted or diminished. Over time, such disciplined kindness fosters civic resilience across entire communities, replacing passive cynicism with steady, trustworthy cooperation grounded in shared human care.',
        citationIds: ['REF-I-001', 'REF-P-116'],
      },
    ],
    misconceptionsAr: [
      'اعتبار التصوير ونشر لحظات تسليم المساعدات للمحتاجين جزءًا طبيعيًا من العمل الخيري مع أنه قد يجرح الكرامة.',
      'حصر الإحسان في المال فقط وإغفال الكلمة الطيبة والإنصات والوقت وإتقان العمل وكفّ الأذى.',
      'الإحسان المشروط الذي يستغل ضعف المحتاج لفرض رأي أو ولاء أو ضغط نفسي.',
    ],
    misconceptionsEn: [
      'Treating filmed handouts of vulnerable recipients as harmless charity despite the dignity cost involved.',
      'Limiting benevolence to money alone while overlooking kind speech, listening, time, competence, and restraint.',
      'Conditional charity that leverages someone’s hardship to pressure belief, loyalty, or compliance.',
    ],
    faqsAr: [
      {
        q: 'هل يصح نشر بعض صور العمل التطوعي لتشجيع الناس؟',
        a: 'يجوز توثيق الفكرة والأثر العام والمؤسسي بشفافية إذا خلا من كشف هويات المحتاجين أو صورهم المحرجة وبعد موافقة مستنيرة حقيقية، مع بقاء الستر أولى وأسلم للكرامة.',
      },
      {
        q: 'كيف أميّز بين الإحسان الناضج وبين استنزاف النفس أمام كل طلب؟',
        a: 'الإحسان الناضج متوازن ومنتظم يحافظ على واجباتك الأساسية وصحتك النفسية، ويعرف متى يحيل الحالات المعقدة لمختصين أو جمعيات مؤهلة بدل حمل ما لا يطيق.',
      },
      {
        q: 'هل يقلل الإحسان في الخفاء من أثره في المجتمع؟',
        a: 'بالعكس؛ المعونة المستورة تحفظ عزّة المستفيد وتصون نية المعطي، وغالبًا ما تترك أثرًا أعمق وأدوم من العطاء الصاخب المرتبط بحسابات الصورة العامة.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it appropriate to publicize volunteer projects to inspire others?',
        a: 'Transparently documenting general initiatives and audited outcomes can encourage generosity when recipients’ identities and embarrassing hardship remain protected—and discreet aid stays safest for human dignity.',
      },
      {
        q: 'How can I tell healthy benevolence from exhausting people-pleasing?',
        a: 'Mature benevolence is steady and paced alongside core responsibilities and rest, referring complex needs to qualified organizations rather than collapsing under unsustainable burdens.',
      },
      {
        q: 'Does quiet, unseen kindness accomplish less than public generosity?',
        a: 'Not at all. Discreet help preserves self-respect on both sides and frequently nurtures deeper, longer-lasting trust than publicized gestures shaped by audience expectations.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-010', 'REF-T-005', 'REF-T-003', 'REF-P-116', 'REF-P-074', 'REF-P-078', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 8. M08.B03.C01.S01.A08 — الدعوة بالحكمة (Wisdom in Outreach) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B03.C01.S01.A08': {
    articleId: 'M08.B03.C01.S01.A08',
    lastRevisedAt: PHASE48_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الثامنة والأربعين (استكمال الكتاب الثالث من المجلد الثامن: السماحة والتعايش). يحدد ضوابط التبليغ الحكيم الخالي من الإكراه والتجريح والابتزاز العاطفي، مستندًا إلى يومانز ومينسون وزملائهما (2020) وريان وديسي (2000).',
    editorialNoteEn:
      'Phase 48 new authoring (Volume VIII, Book 3: Tolerance & Coexistence). Articulates respectful, non-coercive outreach free of pressure or insult, engaging Yeomans, Minson et al. (2020) and Ryan & Deci (2000) on autonomy.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'concept_wisdom_in_outreach',
        headingAr: 'الحكمة في التعريف بالحق بوصفها احترامًا لحرية العقل وكرامة السامع',
        headingEn: 'Wisdom in Outreach as Respect for Autonomy, Timing, and Clarity',
        epistemicTag: 'I',
        bodyAr:
          'الدعوة بالحكمة هي تقديم القيم والحقائق بلسان واضح ورفق صادق ومراعاة لحال السامع ووقته وظروفه، دون إكراه أو استعلاء أو تخويف أو إلحاح خانق. فالمقصود من البلاغ الأخلاقي والديني الصادق أن يُنير العقل ويلامس الضمير باختيار حر، لا أن يمارس وصايةً قسريةً على الناس أو يطاردهم لإحراجهم. وتفسد الدعوة حين تتحول إلى ساحة تفاخر فكري أو لغة غاضبة تشعر المخاطَب بأنه متهم أو أدنى قدرًا، إذ يؤدي التهجم غالبًا إلى انغلاق القلب وتصلب العناد حتى تجاه الحقائق الواضحة. أما الحكمة فتعرف ماذا تقول، وكيف تقوله، ومتى تصمت؛ لأن القدوة الصامتة في الصدق والأمانة والرحمة قد تفتح من القلوب أضعاف ما تفتحه الخطب المطولة.',
        bodyEn:
          'Wisdom in outreach means presenting values and convictions with lucid clarity, honest gentleness, and careful sensitivity to a listener’s context and timing—completely free of coercion, superiority, intimidation, or suffocating persistence. Authentic moral communication aims to illuminate minds and awaken conscience in freedom, never to exercise domineering control or corner people awkwardly. Outreach backfires whenever anger, sarcasm, or intellectual vanity makes listeners feel attacked or inferior; perceived pressure drives hearts into defensive resistance even against valid truths. Wisdom knows what to say, how to frame it, and when to stay gracefully silent—recognizing that quiet integrity, kindness, and reliability often persuade far more deeply than lengthy lectures.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_hikmah_and_no_coercion',
        headingAr: 'الأساس القرآني والنبوي للرفق والبلاغ الخالي من الإكراه',
        headingEn: 'Quranic Principles of Gentle Invitation and Prophetic Ease',
        epistemicTag: 'Q',
        bodyAr:
          'يجمع القرآن الكريم بين وضوح الرسالة ولطف الأسلوب واحترام حرية الاختيار الإنساني في قوله تعالى: ﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ﴾ (سورة النحل: 125)، ويحصر مهمة الرسول نفسه في البلاغ المبين لا السيطرة القسرية: ﴿فَإِنَّمَا عَلَيْكَ الْبَلَاغُ﴾ (سورة آل عمران: 20)، ويؤكد في سورة طه اختيار القول الليّن حتى مع أشد المعاندين: ﴿فَقُولَا لَهُ قَوْلًا لَّيِّنًا لَّعَلَّهُ يَتَذَكَّرُ أَوْ يَخْشَىٰ﴾ (سورة طه: 44). وفي السنة النبوية الصحيحة المتفق عليها، عن أنس بن مالك رضي الله عنه، يختصر النبي صلى الله عليه وسلم المنهج التربوي والدعوي بقوله: «يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا» (صحيح البخاري: 69؛ صحيح مسلم: 1734). وبذلك ينفي الشرع كل أشكال العنف اللفظي أو الابتزاز العاطفي أو الترهيب غير المنضبط عن عمل الدعوة والتوعية.',
        bodyEn:
          'Scripture pairs lucid invitation with gentle humility and free conscience: "Invite to the way of your Lord with wisdom and good instruction, and argue with them in a way that is best" (Surah al-Nahl, 16:125). It explicitly defines the messenger’s role as clear conveyance rather than compulsion: "Upon you is only the duty of notification" (Surah Aal Imran, 3:20), and commands gentle speech even toward formidable adversaries: "And speak to him with gentle speech that perhaps he may be reminded or fear" (Surah Ta-Ha, 20:44). In mutually agreed authentic Prophetic tradition narrated by Anas ibn Malik, the Prophet captured the method cleanly: "Make things easy and do not make them difficult; give glad tidings and do not drive people away" (Sahih al-Bukhari 69; Sahih Muslim 1734). Coercion, harsh shaming, and verbal intimidation stand decisively excluded from authentic outreach.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_gradualism_and_mercy',
        headingAr: 'فقه التدرج ومراعاة أحوال المخاطبين في التراث',
        headingEn: 'Classical Wisdom on Gradualism, Tone, and Respecting Readiness',
        epistemicTag: 'T',
        bodyAr:
          'يرسّخ الشاطبي في «الموافقات» قاعدة مراعاة مآلات الأقوال والأفعال ودرجة استعداد المخاطبين؛ فالكلمة الصحيحة في ذاتها قد تصبح غير حكيمة إذا أُلقيت في وقت غير مناسب أو بطريقة تُنفّر السامع وتؤدي إلى مفسدة أكبر. كما يشير أبو حامد الغزالي في «إحياء علوم الدين» إلى أن الموعظة التي لا يشعر فيها السامع بالشفقة الصادقة عليه والرحمة به قلّما تنفذ إلى القلب، لأن النفس تفرق بفطرتها بين من يريد هدايتها برفق وبين من يريد إذلالها واستعراض علمه فوقها. ويؤكد ابن حزم أن الرفق والتدرج وحفظ ماء وجه السامع عند تصحيح الخطأ شرط جوهري لقبول النصيحة وتثبيتها.',
        bodyEn:
          'Al-Shatibi underlines evaluating foreseeable consequences and listener readiness: even a technically correct statement turns unwise when delivered at an injurious moment or in a tone producing greater alienation. Al-Ghazali notes that moral counsel rarely reaches a heart unless the listener senses genuine care rather than intellectual vanity—people instinctively distinguish humble compassion from condescending display. Ibn Hazm reinforces that discretion, gradual pacing, and safeguarding self-respect when correcting errors decide whether counsel heals or hardens resistance.',
        citationIds: ['REF-T-009', 'REF-T-005', 'REF-T-004'],
      },
      {
        key: 'empirical_autonomy_and_receptiveness',
        headingAr: 'علم نفس الاستقلالية والتقبّل الحواري ومخاطر الضغط القسري',
        headingEn: 'Empirical Research on Autonomy Support, Pressure, and Receptiveness',
        epistemicTag: 'P',
        bodyAr:
          'يتوافق علم النفس الدافعي والتواصلي المعاصر مع خطورة الأسلوب الضاغط والقسري؛ إذ توضّح نظرية تقرير المصير لريان وديسي (2000) أن البيئات التي تدعم الاستقلالية الشخصية والاختيار الواعي والارتباط الإنساني الدافئ ترتبط بقناعة داخلية أعمق واستقرار سلوكي أطول، بينما يولّد التحكم القسري والشعور بالإجبار مقاومةً نفسيةً أو التزامًا شكليًا سرعان ما يزول بزوال الرقابة. وتؤيد أبحاث يومانز ومينسون وزملائهما (2020) أن استخدام صياغات تعبّر عن الاحترام والتقبّل الحواري يخفض النزعة الدفاعية لدى المخاطَب ويجعله أكثر استعدادًا للتفكير في الفكرة المعروضة دون إكراه. وتمثل هذه النماذج وصفًا نفسيًا للعمليات التواصلية ولا تختزل الهداية الدينية في حيل إقناع بشرية.',
        bodyEn:
          'Contemporary motivational and communication research corroborates why pressure erodes genuine persuasion. Ryan and Deci’s Self-Determination Theory (2000) shows that contexts supporting personal autonomy, clear rationale, and warm relatedness foster durable, internalized commitment, whereas controlling coercion produces either reactance or brittle compliance that vanishes once pressure lifts. Complementing this, Yeomans, Minson, and colleagues (2020) find that receptive, respectful phrasing lowers listener defensiveness and opens willingness to reflect on unfamiliar arguments honestly. Epistemically, these empirical findings illuminate human communication dynamics without reducing spiritual guidance to persuasion techniques.',
        citationIds: ['REF-P-054', 'REF-P-113'],
      },
      {
        key: 'ethical_boundaries_outreach',
        headingAr: 'ضوابط أخلاقية تمنع التعدي والإلحاح في الحياة اليومية والرقمية',
        headingEn: 'Ethical Guardrails Against Intrusion and Manipulation in Outreach',
        epistemicTag: 'I',
        bodyAr:
          'تشمل الحكمة احترام المساحات المهنية والعامة والخاصة؛ فلا يليق استغلال سلطة وظيفية أو علاقة علاجية أو حاجة مادية لممارسة ضغط فكري أو دعوي غير متكافئ، كما لا يصح تتبع الناس بالرسائل المتكررة أو الجدال القسري بعد إبدائهم عدم الرغبة. وفي العالم الرقمي، تقتضي المسؤولية تجنب القصّ المخلّ بالنصوص أو إشاعة روايات غير ثابتة أو استدراج المبتدئين للخصومات الحادة؛ بل يظل السبيل الأمثل هو الشرح الهادئ المتدرج، والصدق العلمي في الإجابة عمّا تعلم وقول «لا أدري» عمّا لا تعلم، وترك باب الود والاحترام مفتوحًا دائمًا لمن اختار غير طريقك.',
        bodyEn:
          'Ethical outreach respects professional, civic, and personal boundaries rigidly: never leveraging workplace authority, clinical care, or material vulnerability to exert unequal persuasion, and never pestering people after they signal disinterest. Online responsibility equally rejects doctored excerpts, unverified anecdotes, and combative baiting aimed at virality. Far wiser is calm, proportionate explanation, intellectual humility that says "I do not know" when appropriate, and keeping warmth and mutual dignity firmly open for anyone who chooses another path.',
        bulletsAr: [
          'احترام رفض السامع أو رغبته في عدم الخوض في الموضوع والتوقف الفوري بأدب كامل.',
          'حظر استغلال حاجة محتاج أو سلطة وظيفية أو موقع تعليمي وطبي للضغط في المسائل العقدية.',
          'تقديم القدوة الصالحة في الأمانة والرحمة والعدل قبل أي خطاب نظري أو وعظ لفظي.',
          'الالتزام بدقة المعلومة وتوثيق النصوص وعدم تداول القصص الضعيفة أو التخويف غير المتوازن.',
        ],
        bulletsEn: [
          'Honoring a listener’s hesitation or refusal immediately and stepping back with full grace.',
          'Never exploiting material vulnerability, workplace rank, or caregiving roles to apply religious pressure.',
          'Leading through visible honesty, fairness, and mercy ahead of spoken advice or lecturing.',
          'Verifying every quoted text carefully while avoiding weak anecdotes or unbalanced fear-mongering.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'credibility_through_consistency',
        headingAr: 'أثر التوافق بين القول والفعل في مصداقية البلاغ الحكيم',
        headingEn: 'Credibility Through Coherence Between Spoken Values and Daily Conduct',
        epistemicTag: 'I',
        bodyAr:
          'يفقد الخطاب الأخلاقي والدعوي أثره سريعًا حين يلمس الناس فجوةً صارخةً بين ما يُدعى إليه وبين سلوك الداعي في المال والعدل وحفظ العهد وضبط الغضب. فالمستمعون — خاصةً الشباب والباحثين الصادقين — يراقبون الاتساق العملي قبل تحليل البلاغة اللفظية: كيف يعامل المتحدث من هم أضعف منه سلطةً، وكيف يتصرف عند الخطأ، وهل يعترف بحقوق المخالفين كما يطالب بحقوقه؟ وحين يجتمع التواضع الصادق مع الاتساق العملي، يصبح الإنسان رسالةً حيةً مطمئنةً تدفع الآخرين للاستماع طوعًا دون إلحاح أو تصنع. أما الاعتراف الصريح بالنقص البشري والسعي الدائم للتصحيح فيرفع المصداقية أكثر من ادعاء الكمال الزائف الذي يُنفّر العقول الواعية. ويُتمّم هذا كلَّه اختيارُ البيئة والموقف الملائمَيْن، وإعطاءُ السائل وقتًا هادئًا للتفكير والبحث الحر دون استعجال للنتائج أو ضغط لحسم قناعة كبرى في مجلس عابر.',
        bodyEn:
          'Moral and religious outreach loses credibility rapidly whenever listeners notice a wide gap between proclaimed ideals and everyday conduct around money, fairness, promise-keeping, or anger. Thoughtful audiences—especially younger generations and honest seekers—observe lived integrity long before weighing rhetorical polish: how a speaker treats people with less power, responds after making a mistake, and defends the rights of dissenters as readily as their own. When humble consistency accompanies clear speech, character itself becomes a calm, welcoming witness inviting voluntary reflection without pressure. Acknowledging personal imperfection candidly while striving steadily to improve earns deeper respect than fragile claims of flawless authority. Finally, mature outreach gives every inquirer spacious room to reflect, verify sources independently, and reach convictions at an honest pace—never rushing life-defining questions during vulnerable moments or treating lingering doubts as moral failure rather than natural steps toward thoughtful understanding.',
        citationIds: ['REF-I-001', 'REF-P-054'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن شدة اللهجة وإظهار الغضب دليل على صدق الغيرة، بينما هما كثيرًا ما ينفّران الناس عن الحق.',
      'الاعتقاد بأن استغلال الضعف المادي أو موقع المسؤولية وسيلة مقبولة لإقناع الآخرين بقناعة معينة.',
      'قياس نجاح الدعوة بعدد الموافقات السريعة بدل صدق البلاغ وأدبه واحترام حرية الإنسان.',
    ],
    misconceptionsEn: [
      'Mistaking harshness or visible anger for sincere conviction, when severity routinely drives listeners away.',
      'Assuming material dependence or institutional authority justifies pressuring others toward a viewpoint.',
      'Measuring wise outreach by quick conversions rather than integrity, gentleness, and respect for human freedom.',
    ],
    faqsAr: [
      {
        q: 'هل يجوز التطرق لموضوعات دينية مع زميل عمل لم يطلب ذلك؟',
        a: 'ينبغي احترام سياق العمل ومساحة الآخرين الشخصية؛ فالقدوة الحسنة أولًا، وإذا فتح الزميل باب السؤال برغبته الصريحة يُجاب بلطف ووضوح دون استطراد ثقيل أو ضغط.',
      },
      {
        q: 'ما التعامل الصحيح حين يرد شخص بسخرية على فكرة أو نصيحة؟',
        a: 'تجنب مجاراته في السخرية أو الغضب؛ أجب بهدوء وقار أو اختتم الحديث بأدب حفاظًا على كرامتك ومنعًا للتصعيد العبثي.',
      },
      {
        q: 'كيف يتوازن التبشير والإنذار في الخطاب التربوي؟',
        a: 'يقوم المنهج النبوي على تقديم التيسير والتبشير والأمل في الرحمة، وعدم إغراق السامع بالتخويف الذي يورث اليأس أو الانغلاق أو التظاهر الشكلي.',
      },
    ],
    faqsEn: [
      {
        q: 'Should someone initiate religious persuasion with a colleague who did not ask?',
        a: 'Respect workplace neutrality and personal space. Lead through dependable character first; if a colleague genuinely asks, respond clearly and briefly without pressure or overstaying the welcome.',
      },
      {
        q: 'How should I respond if someone mocks a sincerely shared value?',
        a: 'Refuse to mirror mockery or rage. Reply briefly with calm dignity—or close the exchange courteously—protecting both self-respect and peace.',
      },
      {
        q: 'How should encouragement and caution be balanced in moral education?',
        a: 'Prophetic wisdom anchors guidance in ease, mercy, and hope, keeping honest cautions proportionate so listeners grow thoughtfully rather than collapsing into despair or resentment.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-T-005', 'REF-T-004', 'REF-P-054', 'REF-P-113', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 9. M08.B03.C01.S01.A09 — رفض الكراهية والاعتداء (Rejecting Hatred & Aggression) [elevated]
  // ---------------------------------------------------------------------------
  'M08.B03.C01.S01.A09': {
    articleId: 'M08.B03.C01.S01.A09',
    lastRevisedAt: PHASE48_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الثامنة والأربعين (استكمال الكتاب الثالث من المجلد الثامن: السماحة والتعايش). يفكك آليات التحريض ونزع الصفة الإنسانية وسبل مناهضة الكراهية والاعتداء، مستندًا إلى هاسلام (2006) وأندرسون وبوشمان (2002) وفيشر وزملائه (2011).',
    editorialNoteEn:
      'Phase 48 new authoring (Volume VIII, Book 3: Tolerance & Coexistence). Analyzes dehumanization, hate speech, and aggression prevention, citing Haslam (2006), Anderson & Bushman (2002), and Fischer et al. (2011).',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'concept_rejecting_hatred',
        headingAr: 'تشريح الكراهية المنظمة باعتبارها مقدمة خطرة للاعتداء',
        headingEn: 'Understanding Organized Hatred as a Precursor to Harm and Aggression',
        epistemicTag: 'I',
        bodyAr:
          'لا يبدأ الاعتداء الاجتماعي أو الجسدي غالبًا من فراغ مفاجئ، بل تسبقه سلسلة تراكمية من الكراهية اللفظية والوصم الجماعي ونزع الكرامة عن الآخر حتى يصبح إيذاؤه في نظر المعتدي أمرًا هينًا أو مبررًا. ولذلك يعني رفض الكراهية والاعتداء التصدي المبكر لهذا المسار في كل مراحله: الكلمة التحريضية، والنكتة العرقية المهينة، والتعميم الظالم على جماعة بأكملها، والإقصاء التمييزي، ثم التهديد والعنف الفعلي. ويفصل الموقف الأخلاقي الرصين بوضوح بين «نقد الأفكار أو السياسات» — وهو أمر مشروع تحكمه الموضوعية — وبين «كراهية البشر والتحريض على أذيتهم»، كما يرفض تمامًا تبرير الاعتداء على الأبرياء باسم الغضب أو الانتقام أو الدفاع عن الهوية.',
        bodyEn:
          'Social violence and aggression rarely erupt out of nowhere; they typically follow an escalating ladder of hateful speech, group stereotyping, and steady erosion of human dignity until harming a target feels easy or righteous to the aggressor. Rejecting hatred and aggression therefore means interrupting that ladder at every rung—inciting slogans, demeaning slurs, sweeping collective blame, discriminatory exclusion, threats, and physical violence. Mature ethics draws a bright line between critiquing ideas or policies objectively and hating human beings or urging harm against them, refusing utterly to excuse violence against innocents as anger, retaliation, or defense of identity.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_anti_hatred_aggression',
        headingAr: 'تحريم البغضاء والعدوان والسخرية في القرآن والسنة الصحيحة',
        headingEn: 'Quranic and Mutually Agreed Prophetic Prohibition of Hatred and Aggression',
        epistemicTag: 'Q',
        bodyAr:
          'يغلق القرآن الكريم أبواب التحقير والعدوان بقواعد صريحة قاطعة: ﴿وَلَا تَعْتَدُوا ۚ إِنَّ اللَّهَ لَا يُحِبُّ الْمُعْتَدِينَ﴾ (سورة البقرة: 190)، وينهى عن السخرية واللمز والتنابز بالألقاب المهينة بين البشر في سورة الحجرات (49:11)، ويجعل قتل نفس بريئة بغير حق بمثابة قتل للناس جميعًا وإحياءها بمثابة إحياء للناس جميعًا (سورة المائدة: 32). وفي السنة النبوية الصحيحة المتفق عليها، عن أنس بن مالك وأبي هريرة رضي الله عنهما، يقرّر النبي صلى الله عليه وسلم أصل سلامة الصدر بقوله: «لَا تَبَاغَضُوا، وَلَا تَحَاسَدُوا، وَلَا تَدَابَرُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا» (صحيح البخاري: 6076؛ صحيح مسلم: 2559 و2564)، ويحرّم دم الإنسان وماله وعرضه تحريمًا مغلظًا، ويؤكد أن من أطلق الكراهية والتحريض أفسد أمان المجتمع وخالف هدي الرحمة النبوية.',
        bodyEn:
          'Scripture shuts every door to aggression and contempt: "Do not transgress. Indeed, Allah does not like transgressors" (Surah al-Baqarah, 2:190). Surah al-Hujurat (49:11) forbids ridicule, verbal taunting, and demeaning labels, while Surah al-Maidah (5:32) affirms the immense sanctity of every innocent human life. In mutually agreed authentic Prophetic tradition, the Prophet directed communities away from toxic hostility: "Do not hate one another, do not envy one another, do not turn your backs on one another, and be, O servants of Allah, brothers" (Sahih al-Bukhari 6076; Sahih Muslim 2559/2564). Combined with inviolable protections of life, dignity, and property, these texts leave zero ethical shelter for hate speech, discrimination, or vigilantism.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_social_stability',
        headingAr: 'أثر الحقد والتحريض في هدم العمران البشري عند علماء التراث',
        headingEn: 'Classical Warnings on Collective Rancor and Civic Collapse',
        epistemicTag: 'T',
        bodyAr:
          'يُحذّر ابن خلدون في «المقدمة» من أن الظلم والعدوان والتشفي الجماعي تقوّض أمان الناس وتُذهب الثقة في المؤسسات مما يؤدي حتمًا إلى اضطراب العمران وتراجعه. ويُحلّل أبو حامد الغزالي في «إحياء علوم الدين» آفة الحقد باعتباره جمرةً كامنة تتولد من الغضب غير المنضبط، ثم تدفع صاحبها إلى الشماتة والأذى والكذب والتشفّي وتدمير سلامة قلبه قبل أذية غيره. ويثبّت الشاطبي في «الموافقات» أن درء الفتن والعدوان وحماية الأنفس والأعراض من أعظم الضرورات الشرعية، وأن كل قول أو سلوك يجرّ المجتمع إلى الاقتتال أو الفتنة يتعين كبحه ضمن قواعد العدل والمصلحة العامة.',
        bodyEn:
          'Ibn Khaldun warns that unchecked aggression, discrimination, and vindictive factions corrode public trust and destabilize entire civilizations. Al-Ghazali describes harbored rancor as a smoldering coal born of unregulated anger—corrupting truthfulness, inviting cruelty, and injuring the hater’s own heart alongside society. Al-Shatibi stresses that preventing violence, safeguarding human life, and containing civil strife stand among the supreme aims of law and ethics, requiring disciplined deterrence within just public governance.',
        citationIds: ['REF-T-014', 'REF-T-005', 'REF-T-009'],
      },
      {
        key: 'empirical_dehumanization_aggression',
        headingAr: 'علم نفس نزع الصفة الإنسانية وتكلفة الصمت أمام التحريض',
        headingEn: 'Empirical Science on Dehumanization, Aggression, and Bystander Silence',
        epistemicTag: 'P',
        bodyAr:
          'يوضّح علم النفس الاجتماعي كيف يُمكَّن الإنسان العادي أحيانًا من إلحاق الأذى بالآخر عبر آليات ذهنية خطيرة؛ فقد قدّم نيك هاسلام (2006) مراجعةً تكامليةً مؤثرةً تميّز بين صورتين من «نزع الصفة الإنسانية»: نزع الصفات الأخلاقية والذوقية المميزة للإنسان (التشبيه بالحيوان)، ونزع العمق الشعوري والدفء البشري (التشبيه بالآلة)، مبينًا أن هاتين الآليتين تعطلان الكوابح الأخلاقية وتجعلان الإقصاء والاعتداء أسهل نفسيًا. ويتكامل هذا الفهم مع النموذج العام للعدوان لأندرسون وبوشمان (2002) الذي يبيّن أثر البيئة المشبعة بالعنف والإشارات العدائية في رفع جاهزية العدوان، ومع التحليل التلوي لفيشر وزملائه (2011) الذي يحذر من تشتت مسؤولية المتفرجين عند غياب الموقف الواضح، مع ارتفاع فرص التدخل الإيجابي كلما بان خطر الأذى ووضحت الحاجة للمساندة القانونية والآمنة.',
        bodyEn:
          'Peer-reviewed psychology clarifies the hidden mental pathways powering hate and violence. Nick Haslam’s integrative review (2006) distinguishes two pervasive forms of dehumanization—animalistic (stripping uniquely human moral refinement) and mechanistic (reducing people to cold, unfeeling objects)—both lowering moral barriers against exclusion and aggression. Anderson and Bushman’s General Aggression Model (2002) shows how chronic exposure to hostile cues and retaliatory narratives primes aggressive responses over time. Meanwhile, Fischer and colleagues’ meta-analysis (2011) reminds bystanders that ambiguity and crowd silence diffuse responsibility, whereas clear recognition of risk increases protective intervention. Together these findings support proactive prevention without excusing perpetrators’ moral accountability.',
        citationIds: ['REF-P-114', 'REF-P-107', 'REF-P-109'],
      },
      {
        key: 'civic_anti_hate_actions',
        headingAr: 'خطوات عملية وآمنة لمواجهة خطاب الكراهية والتنمر والاعتداء',
        headingEn: 'Safe, Lawful Steps to Counter Hate Speech, Bullying, and Aggression',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ مقاومة الكراهية برفض التواطؤ الصامت في حياتنا اليومية: عدم إعادة نشر المقاطع التحريضية حتى بغرض «الاستنكار» حين يضاعف تداولها انتشارها، واستخدام التبليغ القانوني والرقمي المنظم عند رصد دعوات واضحة للعنف أو التهديد أو التمييز غير المشروع، والوقوف الإنساني الهادي إلى جانب المتضرر دون تعريض النفس لمواجهة جسدية غير آمنة، وغرس لغة تحترم كرامة الإنسان في البيوت والمدارس والمنابر. وإذا تعرّض القارئ نفسه لاعتداء أو تهديد فعلي، فإن المسار الصحيح هو حفظ السلامة أولًا، وتوثيق الأدلة بموضوعية، والتوجه فورًا للسلطات المختصة وجهات الحماية والدعم القانوني والنفسي المعتمدة في بلده دون الدخول في دوامة انتقام شخصي.',
        bodyEn:
          'Resisting hatred begins by ending silent complicity: refusing to reshare inciting clips even in outrage when reposting amplifies reach; using formal platform and legal reporting channels whenever clear threats, incitement, or unlawful discrimination occur; standing calmly beside targeted individuals without risking unsafe solo confrontation; and modeling humanizing speech across homes, classrooms, and public forums. Anyone experiencing active threats or physical violence should prioritize immediate safety, preserve objective evidence, and turn to authorized legal protection and qualified support services available locally—never escalating into personal retaliation.',
        bulletsAr: [
          'التوقف عن تداول أو ترديد النكات والتعميمات التي تنزع الإنسانية عن أي فئة بشرية.',
          'تجنب تضخيم المحتوى التحريضي الرقمي بالاشتباك الغاضب والاكتفاء بالتبليغ الرسمي المنظم عند التهديد.',
          'مساندة المتضررين من التمييز أو التنمر بهدوء وتوجيههم لمسارات الحماية القانونية المعتمدة.',
          'حفظ السلامة الجسدية وتقديم البلاغ الرسمي وتوثيق الأدلة عند وجود خطر عنف أو تهديد مباشر.',
        ],
        bulletsEn: [
          'Ending participation in slurs, demeaning jokes, and generalizations that dehumanize any group.',
          'Refusing to boost online incitement through angry engagement; reporting explicit threats through formal channels.',
          'Supporting targets of bullying or discrimination calmly and guiding them toward authorized protections.',
          'Prioritizing immediate physical safety, preserving evidence, and contacting local authorities for direct threats.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'rebuilding_norms_after_hatred',
        headingAr: 'ترميم المناخ الاجتماعي والوقاية المبكرة من عودة التحريض',
        headingEn: 'Rebuilding Safe Social Norms and Preventing Cycles of Incitement',
        epistemicTag: 'I',
        bodyAr:
          'لا يكفي إيقاف لحظة عدوان أو حذف منشور تحريضي واحد لإرساء سلام حقيقي، بل يحتاج المجتمع إلى وقاية مستمرة تعيد بناء حصانته ضد الكراهية قبل تجدد الأزمات. وتشمل هذه الوقاية تعليم الأطفال والناشئة لغة الاختلاف المهذب وتفنيد الصور النمطية مبكرًا، وإبراز النماذج اليومية الصادقة للتعاون المدني بين مختلف الأديان والثقافات، ومساءلة المؤسسات الإعلامية والمنصات الرقمية عن آليات الحد من التحريض الواضح دون قمع النقد الموضوعي المشروع. وعندما يتعاون القانون العادل مع التربية الأخلاقية والضمير المجتمعي اليقظ، تتقلص البيئة الحاضنة لنزع الإنسانية، ويزداد أمان الجميع في الفضاء العام والأسري والرقمي على حد سواء. ولا يستهن أحدٌ بأثره الفردي في ذلك؛ فرفض تعميم ظالم في مجلس عائلي أو تصحيح رواية محرَّفة بهدوء يغلق نافذةً صغيرةً قد تتسلل منها عداوات طويلة لو تُركت بلا مراجعة.',
        bodyEn:
          'Halting a single threat or deleting one hateful post never builds lasting immunity on its own; societies need steady preventive norms that weaken dehumanization before fresh crises ignite. Effective prevention combines early education in respectful disagreement and stereotype awareness, visible recognition of ordinary civic cooperation across diverse faiths and cultures, and transparent institutional standards against clear incitement without censoring legitimate, issue-focused critique. When fair enforcement reinforces moral education and attentive community solidarity, the soil that feeds hatred shrinks noticeably—strengthening everyday safety across neighborhoods, schools, workplaces, and digital spaces alike. Individuals contribute meaningfully simply by modeling measured speech and refusing collective blame. Even modest private choices carry real protective weight: declining to pass along an unverified rumor in a family chat, questioning a sweeping slur calmly rather than laughing politely, and teaching children to name people as individuals rather than labels steadily dismantle the everyday habits from which wider hostility grows—safeguarding both vulnerable minorities and the moral health of the broader community.',
        citationIds: ['REF-I-001', 'REF-P-114'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين حرية التعبير والنقد الموضوعي وبين خطاب الكراهية والتحريض على أذى الأبرياء.',
      'الاعتقاد بأن الهجوم العاطفي على منشورات الكراهية ومشاركتها دائمًا يضعفها، مع أنه كثيرًا ما يرفع انتشارها.',
      'تبرير العدوان أو التمييز بأن طرفًا آخر بدأ به؛ فالجريمة لا تبرر جريمة مضادة بحق الأبرياء.',
    ],
    misconceptionsEn: [
      'Confusing legitimate critique of ideas with hate speech or incitement targeting innocent people.',
      'Assuming outraged reposting stops hateful content, when engagement often boosts its algorithmic reach.',
      'Excusing aggression or discrimination because another faction acted wrongly first—injustice never justifies harming innocents.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق الدقيق بين نقد فكرة دينية أو سياسية وبين خطاب الكراهية؟',
        a: 'نقد الفكرة يناقش حجة أو سياسة بموضوعية ويحترم إنسانية أصحابها؛ أما خطاب الكراهية فينزع الصفة الإنسانية عن الأشخاص أنفسهم ويحرض على إقصائهم أو إذلالهم أو أذيتهم.',
      },
      {
        q: 'هل السكوت عن التحريض لحفظ السلام الشخصي أمر مقبول دائمًا؟',
        a: 'الابتعاد عن المواجهة الجسدية الخطرة حكمة لحفظ السلامة، لكنه لا يمنع المسارات الآمنة الفعالة مثل عدم الترويج للمنشور والتبليغ عنه رسميًا ودعم المتضرر بسرية وكرامة.',
      },
      {
        q: 'كيف نحمي المراهقين والشباب من استقطاب خطابات الكراهية الرقمية؟',
        a: 'بتنمية مهارات التفكير النقدي والتحقق من المصادر، وتعزيز الانتماء الإنساني والإيماني المتزن، وبناء بيئة حوار آمنة داخل الأسرة تسمح بمناقشة الغضب والمظالم دون تجنيد أو تطرف.',
      },
    ],
    faqsEn: [
      {
        q: 'What separates legitimate criticism of an idea from hate speech?',
        a: 'Critique evaluates arguments, conduct, or policies objectively while honoring people’s humanity; hate speech dehumanizes individuals or groups and incites exclusion, humiliation, or harm.',
      },
      {
        q: 'If direct confrontation feels unsafe, does staying away mean ignoring hatred?',
        a: 'Avoiding dangerous confrontation is prudent. Effective safe action still exists: refuse to share incitement, report threats formally, and offer quiet solidarity to targeted neighbors.',
      },
      {
        q: 'How can families shield youth from online radicalization and hate ecosystems?',
        a: 'Build media literacy and source verification skills, nurture balanced ethical belonging, and maintain open conversations at home where frustration or injustice can be processed safely without extremism.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-014', 'REF-T-005', 'REF-T-009', 'REF-P-114', 'REF-P-107', 'REF-P-109', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 10. M08.B03.C02.S01.A01 — الرحمة بالمخالف في الدين والرأي والثقافة وضوابطها [standard]
  // ---------------------------------------------------------------------------
  'M08.B03.C02.S01.A01': {
    articleId: 'M08.B03.C02.S01.A01',
    lastRevisedAt: PHASE48_DATE,
    editorialNoteAr:
      'تأليف جديد ضمن المرحلة الثامنة والأربعين (الفصل الثاني والأخير من الكتاب الثالث للمجلد الثامن: السماحة والتعايش). يترجم مفهوم الرحمة التأسيسي إلى سلوك يومي متوازن مع المخالف في الدين والرأي والثقافة، دون تكرار المدخل التأسيسي للرحمة في الكتاب الثاني.',
    editorialNoteEn:
      'Phase 48 new authoring (Chapter 2 anchor completing Volume VIII, Book 3: Tolerance & Coexistence). Applies the foundational Mercy framework from Book 2 to everyday fair conduct across religious, intellectual, and cultural differences.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد استيفاء دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة البشرية المتخصصة بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human specialist reviews have not started yet. Print pagination collation of classical works remains pending.',
    sections: [
      {
        key: 'applied_mercy_across_difference',
        headingAr: 'من مفهوم الرحمة الكلي إلى ممارستها اليومية مع المخالف',
        headingEn: 'Translating Foundational Mercy Into Everyday Conduct With Those Who Differ',
        epistemicTag: 'I',
        bodyAr:
          'يتكامل هذا المدخل مع التأصيل الكلي للرحمة في باب أخلاق الفارس ليُجيب عن السؤال العملي الأدق: كيف تبدو الرحمة حين يختلف معك الإنسان في دينه أو رأيه أو نمط ثقافته؟ إن الرحمة مع الموافق سهلةٌ مألوفة، أما الرحمة المنضبطة بالمخالف فتعني أن تبقى إنسانيته محفوظةً في عينيك وقلبك ولسانك حتى عند احتدام الاختلاف: فتختار الكلمة التي تشرح الحق دون جرح، وتقدر ظروفه ومخاوفه الإنسانية دون استخفاف، وتمتنع عن الشماتة بضعفه أو تعميم الخطأ عليه، وتحفظ له حقه الكامل في الأمان والكرامة. وليست هذه الرحمة تهاونًا مع الظلم ولا قبولًا بالأذى، بل هي قوة أخلاقية رفيعة تمنع الخلاف من أن يتحول إلى قسوة متبادلة تفسد الفضاء العام وتؤذي الجميع.',
        bodyEn:
          'Building directly upon the foundational Mercy entry in Book 2, this closing chapter answers a demanding practical question: what does mercy look like toward someone who differs sharply in religion, opinion, or culture? Compassion toward allies comes naturally; disciplined mercy toward dissenters keeps their full humanity intact inside your sight, speech, and conduct even amid disagreement—choosing words that clarify conviction without wounding dignity, recognizing human pressures behind unfamiliar views, refusing gloating during hardship, and safeguarding equal rights. Such mercy never excuses injustice or tolerates abuse; it acts as steady moral strength stopping disagreement from hardening into mutual cruelty.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scriptural_applied_mercy',
        headingAr: 'الهدي القرآني والنبوي في الرحمة العملية بالمخالفين والمسالمين',
        headingEn: 'Quranic and Prophetic Exemplars of Mercy Across Difference',
        epistemicTag: 'Q',
        bodyAr:
          'يُقدّم القرآن الكريم عالمية الرحمة النبوية بوصفها الغاية الكبرى للرسالة: ﴿وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ﴾ (سورة الأنبياء: 107)، ويربط بين اللين في الخطاب وبين اجتماع القلوب وتماسكها: ﴿وَلَوْ كُنتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ﴾ (سورة آل عمران: 159). وفي السنة النبوية الصحيحة المتفق عليها تتجلّى أمثلة عملية بالغة الوضوح: مثل وقف النبي صلى الله عليه وسلم لجنازة يهودي مرّت أمامه وقوله في تذكير بليغ بالكرامة الإنسانية: «أَلَيْسَتْ نَفْسًا» (صحيح البخاري: 1312؛ صحيح مسلم: 961)، وقوله الجامع: «مَن لَا يَرْحَمُ لَا يُرْحَمُ» (صحيح البخاري: 5997؛ صحيح مسلم: 2318). وترسم هذه المواقف الصريحة قاعدةً عملية لا تتزعزع: إن الرحمة بالإنسان لا تنتظر تشابه الهوية أو تطابق الرأي كي تتحقق.',
        bodyEn:
          'The Quran frames Prophetic mission as universal compassion: "And We have not sent you except as a mercy to the worlds" (Surah al-Anbiya, 21:107), linking gentle disposition directly to social cohesion: "If you had been rude and harsh in heart, they would have disbanded from about you" (Surah Aal Imran, 3:159). Authentic Prophetic practice offers unforgettable concrete models—most vividly when the Prophet stood respectfully as a Jewish funeral passed and answered his companions simply: "Was it not a soul?" (Sahih al-Bukhari 1312; Sahih Muslim 961), alongside his universal principle: "Whoever does not show mercy will not be shown mercy" (Sahih al-Bukhari 5997; Sahih Muslim 2318). Human reverence precedes agreement.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_guardrails_of_mercy',
        headingAr: 'ضوابط الرحمة وتكاملها مع العدل والحزم عند علماء التراث',
        headingEn: 'Classical Safeguards Balancing Mercy With Justice and Clarity',
        epistemicTag: 'T',
        bodyAr:
          'يؤكّد الشاطبي في «الموافقات» أن الرحمة المقاصدية لا تعمل بمعزل عن العدل؛ فالرفق بالمخالف المسالم أصل راسخ، لكن تمكين الظالم من الاستمرار في ظلمه ليس رحمةً بل إضرار بالمجتمع والمظلوم. ويبيّن ابن مسكويه في «تهذيب الأخلاق» أن الفضائل تعتدل بالتوسط الحكيم؛ فالرحمة التي تتجرد من التمييز والعقل تنحرف إلى ضعف يغري بالتعدي، تمامًا كما ينحرف الحزم المجرد من الرحمة إلى قسوة وبطش. كما يوصي ابن حزم بقياس معاملتنا للمخالف بميزان الإنصاف الذي نرضاه لأنفسنا لو كنا في موضعه، مما يقي القلب من الكبر والتحيز ويحفظ نقاء الميزان الأخلاقي في كل بيئة.',
        bodyEn:
          'Classical ethics anchors mercy firmly beside justice. Al-Shatibi stresses that safeguarding peaceful dissenters reflects true purpose, whereas leaving active oppressors unchecked harms both victims and society. Ibn Miskawayh frames virtue as disciplined balance: mercy stripped of discernment degenerates into weak permissiveness inviting exploitation, just as firmness stripped of mercy hardens into cruelty. Ibn Hazm offers a timeless mirror—measuring how we treat a dissenter by the exact equity we would hope to receive if roles were reversed—guarding character against quiet arrogance.',
        citationIds: ['REF-T-009', 'REF-T-003', 'REF-T-004'],
      },
      {
        key: 'empirical_compassion_intergroup',
        headingAr: 'أدلة علم النفس حول التعاطف الفاعل وتقليل التحيز في الفضاء المشترك',
        headingEn: 'Empirical Research on Active Compassion and Intergroup Perspective-Taking',
        epistemicTag: 'P',
        bodyAr:
          'تقدم أبحاث علم النفس الاجتماعي والعصبي صورةً واضحةً عن شروط نجاح الرحمة بين المختلفين دون احتراق أو تزييف؛ إذ يميّز سينغر وكليميكي (2014) بين «ضيق التعاطف» المنهك الذي يقود إلى الانسحاب والانغلاق، وبين «الرحمة الفاعلة» القائمة على التوازن الداخلي والرغبة الهادئة في التخفيف عن الآخرين. كما يوضّح باتسون وأحمد (2009) أن تبني منظور المخالف بعين إنسانية عادلة يحسن المواقف الاجتماعية تجاه المجموعات المغايرة، غير أنه يحتاج دائمًا إلى سند من القواعد العادلة التي تمنع الاستغلال. وتبيّن دراسة دوفيديو وزملائه (2009) أن الجمع بين احترام التمايز وبين المودة المدنية المشتركة يعزّز ثقة الأقليات والأغلبيات على حد سواء. وتقدّم هذه الأدلة أطرًا مساعدة لفهم التعايش اليومي لا بديلًا عن المعيار الشرعي.',
        bodyEn:
          'Empirical research illuminates why disciplined compassion succeeds where vague sentiment falters. Singer and Klimecki (2014) distinguish exhausting "empathic distress," which drives withdrawal or burnout, from regulated "compassion," which sustains calm, practical goodwill. Batson and Ahmad (2009) demonstrate that grounded perspective-taking improves attitudes across group divides when paired with structural fairness rather than sentimental slogans. Dovidio, Gaertner, and Saguy (2009) likewise confirm that honoring distinct identities inside a shared, equitable civic space reinforces mutual trust for minorities and majorities alike. Empirically, these findings guide daily coexistence practices without replacing normative ethics.',
        citationIds: ['REF-P-078', 'REF-P-115', 'REF-P-112'],
      },
      {
        key: 'shared_space_matrix_practice',
        headingAr: 'مصفوفة التطبيق اليومي في البيت والعمل والسوق والفضاء الرقمي',
        headingEn: 'Daily Practice Matrix: Home, Work, Commerce, and Digital Commons',
        epistemicTag: 'I',
        bodyAr:
          'تظهر ثمار الرحمة بالمخالف في أربع ساحات مترابطة تحمي الفضاء المشترك يوميًا: في الأسرة عبر الإصغاء لآراء الأبناء والأقارب وتجنب الإقصاء والتقريع القاسي، وفي العمل عبر التقييم النزيه وتقسيم الأعباء بعدل وحفظ روح الفريق رغم التنوع، وفي السوق والخدمات عبر الصدق في الوصف والرحمة في التعامل والتزام العقود مع كل عميل، وفي الفضاء الرقمي عبر النقد الموضوعي الهادئ دون تنمر أو تشهير أو تجريد من الإنسانية. وتظل ثلاثة ضوابط حارسة لهذا كله: عدم التنازل عن القناعات الثابتة باسم المجاملة، وعدم السكوت على الظلم أو الأذى الفعلي باسم الرحمة، وعدم اختزال إنسان كامل في خطأ واحد أو خلاف فكري عابر.',
        bodyEn:
          'Applied mercy reshapes four everyday arenas sustaining shared civic life: at home, listening patiently to differing perspectives among family members without shaming; at work, evaluating merit fairly and protecting team dignity across diverse styles; in commerce and public service, honoring contracts, truthful descriptions, and courtesy toward every customer; and online, offering calm issue-focused critique free of bullying or dehumanizing ridicule. Three steady guardrails govern all four spaces: never surrendering core convictions merely to flatter, never excusing real harm or oppression in the name of mercy, and never reducing a whole human life to one mistake or passing disagreement.',
        bulletsAr: [
          'تمييز كرامة الإنسان الثابتة عن تقييم رأيه أو موقفه الفكري في جميع النقاشات.',
          'حفظ ضابط العدل والحزم عند وجود تعدٍّ فعلي أو عنف أو انتهاك لحقوق الضعفاء.',
          'استحضار الصدق واللطف في التعامل اليومي بالسوق والعمل والمؤسسات مع كل مختلف.',
          'إيقاف التعميمات والأحكام القاسية في المحادثات الأسرية والرقمية وإعطاء فرصة للتفاهم.',
        ],
        bulletsEn: [
          'Keeping unchanging human dignity separate from critical evaluation of an argument or opinion.',
          'Pairing mercy with firm justice and protective boundaries whenever real harm or abuse occurs.',
          'Practicing steady honesty and courtesy across shops, offices, and public services for every neighbor.',
          'Interrupting harsh generalizations in family chats and online forums to preserve fair understanding.',
        ],
        citationIds: ['REF-I-001'],
      },
      {
        key: 'protecting_common_good_through_mercy',
        headingAr: 'الرحمة المنضبطة كصمّام أمان للاستقرار الأسري والمجتمعي الطويل',
        headingEn: 'Disciplined Mercy as a Long-Term Safeguard for Shared Stability',
        epistemicTag: 'I',
        bodyAr:
          'تُثبت التجربة الإنسانية أن المجتمعات التي تُدار بالقسوة المتبادلة وتصفية الحسابات سرعان ما تستنزف طاقتها في صراعات دائرية لا منتصر فيها، بينما تمنح الرحمة المنضبطة بالعدل مساحةً لتدارك الأخطاء وتخفيف التراكم النفسي وبناء مستقبل مشترك أكثر أمانًا. ولا يعني هذا تغييب الحقائق أو تزييف التاريخ أو إهمال جراح المظلومين، بل يعني الجمع الحكيم بين صراحة التوثيق وعدالة المساءلة وبين فتح باب السلام والكرامة لمن أراد العيش بإنصاف وهدوء. فكل كلمة رفيعة تُطفئ شرارة قطيعة، وكل موقف عادل يحمي مخالفًا مسالمًا، يسهم في صيانة الفضاء العام ليعيش فيه الأبناء والأحفاد بقدر أوسع من الطمأنينة والثقة والإنسانية. وتُختتم بذلك منظومة «السماحة والتعايش» بمبدأ عملي متكامل يوحّد بين قوة الحق ورفق المعاملة في كل بيت ومدرسة وساحة عامة.',
        bodyEn:
          'Human history repeatedly shows that communities governed by mutual harshness and endless score-settling exhaust themselves in destructive cycles with no true winner, whereas mercy disciplined by justice creates room to mend mistakes, ease bitterness, and build steadier shared futures. Practicing such mercy never erases facts, sanitizes real offenses, or overlooks victims’ pain; it holds truthful accountability firmly beside gracious dignity for everyone willing to live peacefully and fairly. Every restrained word that cools escalating friction—and every principled stand protecting a peaceful dissenter’s rights—helps preserve a shared civic home where future generations grow up with greater security, trust, and authentic humanity. In uniting unwavering ethical clarity with everyday gentleness toward neighbors of differing faith, opinion, and culture, this closing chapter anchors Tolerance and Coexistence not as abstract idealism, but as practical daily stewardship sustained across homes, classrooms, workplaces, markets, and digital spaces alike.',
        citationIds: ['REF-I-001', 'REF-P-078'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الرحمة بالمخالف دليلًا على ضعف الموقف أو غياب الثبات على الحق.',
      'توسيع معنى الرحمة ليشمل السكوت عن الظلم والاعتداء وإفلات المعتدي من المساءلة.',
      'الظن بأن الرحمة تقتضي مداهنة الناس أو إخفاء الاختلافات الفكرية الحقيقية.',
    ],
    misconceptionsEn: [
      'Viewing mercy toward dissenters as weakness of conviction or retreat from truth.',
      'Stretching mercy into silent tolerance of injustice, harm, or impunity for abusers.',
      'Assuming compassionate coexistence requires flattery or pretending real disagreements do not exist.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق بين هذا المدخل وبين التأصيل العام للرحمة في الكتاب الثاني؟',
        a: 'يركز المدخل التأسيسي في كتاب أخلاق الفارس على مفهوم الرحمة الكلي وميزانها النفسي والشرعي، بينما يطبق هذا الفصل تلك القيمة تحديدًا في التعامل اليومي مع المخالف في الدين والرأي والثقافة وحماية الفضاء المشترك.',
      },
      {
        q: 'هل يجوز التغاضي عن إيذاء متكرر لشخص مختلف بدعوى الرحمة؟',
        a: 'لا؛ الرحمة الحقيقية تحمي المظلوم وتوقف الأذى بالقانون والعدل، ولا تجيز تحويل اللطف إلى غطاء لاستمرار التجاوز أو الاستغلال.',
      },
      {
        q: 'كيف يتصرف الإنسان إذا لم يبادله الطرف المخالف الرحمة نفسها؟',
        a: 'يظل متمسكًا بأخلاقه وحدوده الواقية دون مبادلة الإساءة بإساءة؛ فثباتك على العدل والرحمة يحمي قلبك ومكانتك ويدفع التجاوز بالقنوات المشروعة الهادئة.',
      },
    ],
    faqsEn: [
      {
        q: 'How does this chapter differ from the foundational Mercy article in Book 2?',
        a: 'The Book 2 anchor establishes Mercy conceptually across knightly ethics and psychology; this chapter applies that foundation concretely to everyday conduct with those differing in religion, view, or culture.',
      },
      {
        q: 'Should repeated harm by someone who differs be overlooked in the name of mercy?',
        a: 'No. Authentic mercy protects victims and halts wrongdoing through lawful, fair boundaries rather than shielding ongoing exploitation or abuse.',
      },
      {
        q: 'How should someone respond when mercy is not reciprocated?',
        a: 'Hold steady to your own integrity and protective limits without mirroring hostility; addressing violations through calm, lawful channels guards both safety and moral character.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-T-003', 'REF-T-004', 'REF-P-078', 'REF-P-115', 'REF-P-112', 'REF-I-001'],
  },
};
