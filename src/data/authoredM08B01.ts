import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 36 — Volume VIII, Book 1 (M08.B01): العلاقات الإنسانية (Human Relationships)
 * Opening Volume VIII internally (10/10 entries in M08.B01 only).
 *
 * Official live structure verified from BOOK_BY_ID['M08.B01'] (10 entries, 1 chapter, 1 section):
 *   Part 1 (M08.B01, P01) — Chapter 1 (M08.B01.C01.S01 — 10 entries):
 *     - A01 التعارف (Getting to Know Others) [standard]
 *     - A02 الصداقة (Friendship) [standard]
 *     - A03 الصحبة (Companionship) [standard]
 *     - A04 الجوار (Neighborliness) [standard]
 *     - A05 صلة الرحم (Kinship Ties) [elevated]
 *     - A06 الاحترام (Respect) [standard]
 *     - A07 الثقة (Trust) [standard]
 *     - A08 التسامح (Forgiveness) [elevated]
 *     - A09 الاعتذار (Apology) [standard]
 *     - A10 المصالحة (Reconciliation) [elevated]
 *
 * Purity & integrity invariants:
 *   - Independent AR & EN prose (zero Latin in AR, zero Arabic in EN).
 *   - Zero raw technical IDs, zero HTML tags, zero REF-T-006.
 *   - Every refId is cited in sections[].citationIds (and vice versa).
 *   - Clear epistemic separation: revealed text, Prophetic guidance, heritage reflection,
 *     social custom, and empirical social psychology.
 *   - No attribution of modern empirical models to Islam by mere resemblance.
 *   - No justification of harm, coercion, or forced reconciliation under kinship/forgiveness slogans.
 *   - Human specialist review remains strictly NOT STARTED.
 */

const PHASE36_DATE = '2026-12-28';

export const AUTHORED_M08_B01: Record<string, FullArticleContent> = {
  // 1. M08.B01.C01.S01.A01 — التعارف [standard]
  'M08.B01.C01.S01.A01': {
    articleId: 'M08.B01.C01.S01.A01',
    lastRevisedAt: PHASE36_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والثلاثين (افتتاح المجلد الثامن — الكتاب الأول فقط: العلاقات الإنسانية): يؤصّل مدخل التعارف بوصفه قيمة قرآنية في التنوع الإنساني، ويفصل بوضوح بين دلالة النص القرآني وبين نتائج أبحاث علم النفس الاجتماعي حول التماس بين المجموعات، دون إسقاط نظريات معاصرة على الوحي.',
    editorialNoteEn:
      'Phase 36 authoring (opening Volume 8 — Book 1 only: Human Relationships): grounds mutual acquaintance as a Quranic principle of human diversity while strictly distinguishing revealed scripture from contemporary social-psychology research on intergroup contact.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الاجتماعية أو اللغوية البشرية بعد. مطابقة الطبعات الورقية للمراجع التراثية قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, social, and linguistic reviews have not started yet. Print-edition collation of heritage works remains pending.',
    sections: [
      {
        key: 'quranic_acquaintance',
        headingAr: 'التعارف في الأصل القرآني وإلغاء التفاضل الشكلي',
        headingEn: 'Mutual Acquaintance in Scripture and Equal Human Dignity',
        epistemicTag: 'Q',
        bodyAr:
          'يضع القرآن الكريم مقصد التعارف بوصفه الغاية الأخلاقية والاجتماعية من التنوع البشري في قوله تعالى: ﴿يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ﴾ (سورة الحجرات: 13). فالآية تخاطب البشرية جمعاء، وتقرّر أن الاختلاف في النسب والثقافة واللغة ليس ذريعة للتعالي أو الصدام أو التهميش، بل ساحة للتبادل والتعلم والتعاون على المعروف. ويُلزم المنهج التحريري الفصل الدقيق بين هذا الأصل الإيماني الكلي وبين النظريات الاجتماعية الحديثة؛ إذ تُقدّم الآية معيارًا قيميًا للعدل والتقوى لا يعترف بأي تفاضل عرقي أو طبقي، بينما تدرس العلوم الاجتماعية آليات تكوّن الصور النمطية وسبل خفض التحيز تجريبيًا.',
        bodyEn:
          'The Quran frames mutual acquaintance as the moral purpose of human diversity: addressing all humanity, it affirms that people were created from male and female and formed into nations and tribes so that they may know one another, with honor before God resting solely on moral integrity and God-consciousness (Surah al-Hujurat, 49:13). Lineage, language, and cultural origin are therefore neither grounds for supremacy nor pretexts for exclusion, but occasions for learning and fair cooperation. Methodologically, this normative scriptural foundation remains distinct from empirical social psychology: scripture sets the ethical standard of dignity and justice, whereas empirical research examines how stereotypes form and how prejudice shifts under measured conditions.',
        citationIds: ['REF-Q-001', 'REF-T-014'],
      },
      {
        key: 'intergroup_contact_evidence',
        headingAr: 'أدلة علم النفس الاجتماعي حول التماس المتكافئ وخفض التحيز',
        headingEn: 'Empirical Evidence on Equitable Contact and Prejudice Reduction',
        epistemicTag: 'P',
        bodyAr:
          'أظهر التحليل التلوي الواسع الذي أجراه بيتيغرو وتروب، وشمل خمسمائة وخمس عشرة دراسة وسبعمائة وثلاث عشرة عينة مستقلة، أن التواصل الإيجابي المباشر بين المجموعات المختلفة يرتبط بانخفاض ذي دلالة في التحيز والأحكام المسبقة. وتزداد فاعلية هذا التواصل بصورة واضحة عندما تتوافر شروط التكافؤ في المكانة داخل الموقف، ووجود أهداف مشتركة، وتعاون حقيقي بدلًا من التنافس الصفري، ودعم مؤسسي أو اجتماعي يشجع على الاحترام. ومع ذلك، توضح الأمانة العلمية أن مجرد التواجد الجغرافي الصوري أو اللقاء العابر المشحون بالتوتر قد يعزّز الانحياز بدل تقليله إذا غاب الإنصاف أو سادت علاقات القوة غير المتكافئة.',
        bodyEn:
          'Pettigrew and Tropp’s landmark meta-analysis—synthesizing 515 studies and 713 independent samples—found that constructive contact between different groups reliably correlates with lower prejudice. Effects become notably stronger when contact involves equal status within the shared setting, common goals, genuine cooperation rather than zero-sum rivalry, and supportive social or institutional norms. Scientific honesty also stresses limits: mere physical proximity or tense, unequal encounters do not automatically dissolve bias and can sometimes reinforce distrust when power asymmetries or unaddressed grievances persist.',
        citationIds: ['REF-P-045'],
      },
      {
        key: 'practicing_acquaintance',
        headingAr: 'ممارسة التعارف الراشد والانضباط الأخلاقي',
        headingEn: 'Practicing Mature Acquaintance with Ethical Restraint',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب التعارف الناضج تحررًا من نزعة التصنيف السريع ومبادرةً مهذبة لفهم سياق الآخر قبل إصدار الأحكام عليه. كما يحمي الزهد عن التفاخر بالنسب أو المكانة الإنسان من استغلال المقارنة الاجتماعية في بناء العلاقات. ولا يعني الانفتاح على الآخر التنازل عن القيم أو تعريض النفس للإساءة، بل الجمع بين رحابة الصدر ووضوح الحدود الأخلاقية والمهنية، وتجنب الخلط بين الفضول المحترم وبين التطفل على الخصوصيات الشخصية.',
        bodyEn:
          'Mature acquaintance calls for resisting snap categorization and making an honest effort to understand another person’s context before judging. Inner detachment from boasting over status or lineage prevents relationships from turning into arenas of vanity. Openness never requires abandoning personal ethics or enduring disrespect; rather, it unites generosity of spirit with clear personal boundaries and respects the line between thoughtful curiosity and intrusive questioning.',
        bulletsAr: [
          'بدء التعارف بالإنصات الهادئ والأسئلة المفتوحة المحترمة دون استجواب أو تحفيز للجدل.',
          'مراجعة الانطباعات الأولى وتفادي تعميم تصرف فرد واحد على مجتمع أو ثقافة كاملة.',
          'تعزيز المساحات المشتركة التي تجمع المختلفين حول عمل نافع أو مسؤولية مجتمعية متكافئة.',
        ],
        bulletsEn: [
          'Beginning new encounters with attentive listening and respectful open-ended questions rather than interrogation.',
          'Revisiting first impressions and resisting the urge to generalize one person’s conduct to an entire group.',
          'Supporting shared civic or educational settings built around equal dignity and constructive goals.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن التنوع الثقافي أو الفكري يهدد الهوية بالضرورة وأن العزلة الكاملة تحمي القيم.',
      'الاعتقاد بأن مجرد التواجد في مكان واحد كافٍ تلقائيًا لإزالة الأحكام المسبقة دون تكافؤ أو تعاون.',
    ],
    misconceptionsEn: [
      'Assuming cultural or intellectual diversity inevitably threatens identity and that total isolation best protects values.',
      'Believing passive proximity automatically eliminates prejudice without fairness, respect, or shared purpose.',
    ],
    faqsAr: [
      {
        q: 'هل يشمل التعارف التعامل مع من يختلفون معنا في الدين أو الثقافة؟',
        a: 'نعم؛ فالخطاب القرآني في سورة الحجرات موجه إلى الناس كافة، والتعارف القائم على العدل والاحترام وحفظ الكرامة يشمل كل إنسان مع بقاء لكل طرف خصوصية معتقده وقيمه.',
      },
      {
        q: 'ماذا أفعل عندما أشعر بتحفّظ أو صورة نمطية تجاه مجموعة معينة؟',
        a: 'الخطوة الأولى هي الاعتراف الهادئ بالانحياز بوصفه عادة إدراكية شائعة، ثم التثبت عبر المعرفة الموثوقة والتفاعل المباشر المتوازن مع الأفراد دون تعميم.',
      },
    ],
    faqsEn: [
      {
        q: 'Does mutual acquaintance apply across religious and cultural differences?',
        a: 'Yes. The Quranic address speaks to all humanity, encouraging respectful, equitable engagement across difference while allowing every person to uphold personal faith and conscience.',
      },
      {
        q: 'How should someone handle an initial stereotype toward an unfamiliar group?',
        a: 'Start by calmly recognizing the bias as a common cognitive shortcut, then test assumptions through reliable information and balanced individual encounters rather than broad generalizations.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-014', 'REF-P-045', 'REF-I-001'],
  },

  // 2. M08.B01.C01.S01.A02 — الصداقة [standard]
  'M08.B01.C01.S01.A02': {
    articleId: 'M08.B01.C01.S01.A02',
    lastRevisedAt: PHASE36_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والثلاثين (الكتاب الأول من المجلد الثامن: العلاقات الإنسانية): يتناول الصداقة بوصفها علاقة اختيارية تقوم على الصدق والوفاء والاتزان العاطفي، مع عرض النتائج الوبائية والنفسية للدعم الاجتماعي دون المبالغة السببية أو الخلط بين الصداقة والعلاج السريري.',
    editorialNoteEn:
      'Phase 36 authoring (Volume 8, Book 1: Human Relationships): explores friendship as a voluntary bond grounded in honesty, loyalty, and reciprocity, presenting health-psychology findings on social connection without overstating causation or treating friendship as clinical therapy.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الاجتماعية أو اللغوية البشرية بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, social, and linguistic reviews have not started yet. Print-edition collation of heritage works remains pending.',
    sections: [
      {
        key: 'friendship_ethics_heritage',
        headingAr: 'أسس الصداقة في التراث الأخلاقي والهدي النبوي',
        headingEn: 'Foundations of Friendship in Moral Heritage and Prophetic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'احتلّت الصداقة مكانة بارزة في أدبيات الأخلاق الإسلامية، إذ يبيّن ابن مسكويه في تهذيب الأخلاق أن أمتن الصداقات ما قام على الفضيلة والتعاضد على الخير لا على المنفعة العابرة أو المتعة اللحظية وحدها، كما يحذّر ابن حزم الأندلسي في الأخلاق والسير من التسرع في منح الأسرار أو مطالبة الصديق بالكمال المطلق الذي لا يتحقق في بشر. وتستند هذه القراءة التراثية إلى روح الهدي النبوي في صدق الأخوة وحفظ الغيب ونصرة المودة بالعدل والرفق. ويميز التحرير العلمي بين هذه الملاحظات الفلسفية والتربوية الثرية وبين التحليل التجريبي المعاصر الذي يقيس أثر شبكات الدعم في المؤشرات الصحية والنفسية.',
        bodyEn:
          'Friendship occupies a central place in classical Islamic ethics. In Tahdhib al-Akhlaq, Ibn Miskawayh argued that the most enduring friendships grow from shared virtue and mutual support for the good rather than fleeting utility or pleasure alone. In al-Akhlaq wa al-Siyar, Ibn Hazm cautioned against hastily confiding deep secrets or demanding flawless perfection from human friends. Both thinkers echoed Prophetic teachings emphasizing loyalty, discretion, and fair-minded affection. Editorially, these classical ethical reflections stand distinct from modern epidemiological designs measuring health outcomes across social networks.',
        citationIds: ['REF-T-003', 'REF-T-004', 'REF-S-001'],
      },
      {
        key: 'social_connection_health',
        headingAr: 'الروابط الاجتماعية والصحة النفسية والجسدية',
        headingEn: 'Social Connection, Mental Well-Being, and Physical Health',
        epistemicTag: 'P',
        bodyAr:
          'قدّمت المراجعة التحليلية التلوية التي أعدّها هولت-لونستاد وزملاؤها دليلًا كميًا بارزًا عبر مائة وثمانٍ وأربعين دراسة شملت أكثر من ثلاثمائة وثمانية آلاف مشارك؛ إذ ارتبطت جودة الروابط الاجتماعية وتكاملها بارتفاع ملحوظ في احتمالات البقاء على قيد الحياة بنحو خمسين بالمئة مقارنة بالروابط الأضعف، وهو أثر يقارب في وزنه الإحصائي عددًا من عوامل الخطر الصحية المعروفة. غير أن القراءة المنهجية الرصينة تُلزمنا بالتمييز بين الارتباط القوي وبين السببية البسيطة؛ إذ تؤثر الصحة الجسدية والظروف الاقتصادية وإمكانية الوصول إلى الرعاية في القدرة على بناء الصداقات وصونها كما تؤثر الصداقات في تخفيف الضغط النفسي وتشجيع العادات الصحية.',
        bodyEn:
          'Holt-Lunstad, Smith, and Layton’s landmark meta-analysis—combining 148 studies and 308,849 participants—reported a 50 percent greater likelihood of survival among individuals with stronger social relationships compared with those experiencing weaker social integration, a magnitude comparable to several established behavioral health risk factors. Disciplined methodology cautions against collapsing strong observational association into simplistic causation: baseline health, economic stability, and mobility shape social access, even as supportive friendships buffer stress and encourage protective habits.',
        citationIds: ['REF-P-046'],
      },
      {
        key: 'healthy_friendship_practice',
        headingAr: 'علامات الصداقة الصحية والحدود الواقية',
        headingEn: 'Hallmarks of Healthy Friendship and Protective Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'تقوم الصداقة الناضجة على حضور متبادل لا على استنزاف أحادي الاتجاه، وتقبل الاختلاف في الرأي والظروف دون عقاب بالقطيعة أو الابتزاز العاطفي. كما تتجلى الفروسية والرحمة في الصداقة عبر ستر العيوب والتماس الأعذار في غير أذى، والصدق اللطيف عند النصيحة، والقدرة على التراجع الهادئ إذا تحوّلت العلاقة إلى ساحة إهانة أو تجنّب للمسؤولية. ويبقى الدعم الصديق رصيدًا إنسانيًا ثمينًا لا يحلّ محل الرعاية النفسية أو الطبية المتخصصة عند ظهور اضطرابات أو أزمات تتطلب مختصًا مرخّصًا.',
        bodyEn:
          'Mature friendship rests on mutual presence rather than one-sided depletion, making room for differing opinions and life seasons without silent punishment or emotional manipulation. Chivalry and mercy appear in protecting privacy, offering honest counsel gently, and stepping back with dignity if a bond turns habitually demeaning or coercive. Supportive friends remain an invaluable human resource, though never a substitute for licensed medical or psychological care when serious distress arises.',
        bulletsAr: [
          'موازنة الجهد في التواصل والسؤال بحيث لا يتحمل طرف واحد عبء العلاقة دائمًا.',
          'حفظ أسرار الصديق وعدم تداول عثراته في مجالس التسلية أو مواقع التواصل.',
          'تشجيع الصديق على استشارة المختصين عند استمرار الأرق أو الحزن المعطّل للحياة.',
        ],
        bulletsEn: [
          'Sharing effort and outreach reciprocally so one person does not carry the entire bond.',
          'Guarding confidences rather than turning a friend’s struggles into casual gossip or online content.',
          'Encouraging professional help whenever persistent distress or functional impairment exceeds ordinary peer support.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'قياس جودة الصداقة بكثرة المتابعين أو سرعة الاستجابة الفورية على المنصات الرقمية.',
      'الاعتقاد بأن الصديق الوفي مطالب بحمل جميع أزمات الآخر النفسية بدلًا من مساندته وتوجيهه للمختص عند اللزوم.',
    ],
    misconceptionsEn: [
      'Measuring friendship quality by online follower counts or instant messaging availability.',
      'Assuming a loyal friend must carry every clinical crisis personally instead of offering warmth and encouraging expert care.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي صداقة واحدة أو اثنتان لتحقيق الدعم الاجتماعي الصحي؟',
        a: 'نعم في كثير من الحالات؛ فالأبحاث تبرز أن عمق الثقة وجودة الإحساس بالمؤازرة أهم بكثير من تضخيم عدد العلاقات السطحية.',
      },
      {
        q: 'كيف أنسحب من صداقة أصبحت مؤذية أو مستنزفة دون ظلم أو تشويه؟',
        a: 'بالتدرج الهادئ، وتوضيح الحدود بلغة محترمة ومختصرة، وتجنّب التشهير أو إفشاء الأسرار، مع الحفاظ على الكرامة والأمان.',
      },
    ],
    faqsEn: [
      {
        q: 'Can one or two deep friendships provide meaningful social support?',
        a: 'Often yes. Research underscores that depth of trust and felt reliability matter far more than accumulating a large circle of superficial contacts.',
      },
      {
        q: 'How can someone step back from a draining or harmful friendship respectfully?',
        a: 'Through calm, clear boundaries, brief honest communication when safe, gradual distance, and absolute refusal to retaliate or disclose past confidences.',
      },
    ],
    refIds: ['REF-T-003', 'REF-T-004', 'REF-S-001', 'REF-P-046', 'REF-I-001'],
  },

  // 3. M08.B01.C01.S01.A03 — الصحبة [standard]
  'M08.B01.C01.S01.A03': {
    articleId: 'M08.B01.C01.S01.A03',
    lastRevisedAt: PHASE36_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والثلاثين (الكتاب الأول من المجلد الثامن: العلاقات الإنسانية): يفرّق بين الصداقة الفردية الخاصة وبين الصحبة بوصفها البيئة الاجتماعية الأوسع التي تشكّل العادات والقيم بالقدوة والملاحظة، مع التمييز الصريح بين الهدي النبوي ونظرية التعلم الاجتماعي الحديثة.',
    editorialNoteEn:
      'Phase 36 authoring (Volume 8, Book 1: Human Relationships): differentiates companionship as the broader peer environment shaping habits and norms from individual friendship, separating Prophetic imagery from contemporary social cognitive theory.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو الحديثية أو النفسية أو اللغوية البشرية بعد. مطابقة الطبعات الورقية للصحيحين قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, Hadith, psychological, and linguistic reviews have not started yet. Print-edition collation of Bukhari and Muslim remains pending.',
    sections: [
      {
        key: 'prophetic_companionship',
        headingAr: 'مثل الجليس الصالح والجليس السوء في السنة النبوية',
        headingEn: 'The Prophetic Parable of Good and Harmful Companionship',
        epistemicTag: 'S',
        bodyAr:
          'صوّر النبي صلى الله عليه وسلم أثر البيئة المحيطة في تكوين الإنسان عبر تشبيه بليغ رواه البخاري ومسلم من حديث أبي موسى الأشعري رضي الله عنه: «إنما مثل الجليس الصالح والجليس السوء كحامل المسك ونافخ الكير؛ فحامل المسك إما أن يحذيك، وإما أن تبتاع منه، وإما أن تجد منه ريحًا طيبة، ونافخ الكير إما أن يحرق ثيابك، وإما أن تجد منه ريحًا خبيثة» (صحيح البخاري 5534، وصحيح مسلم 2628 — مع حفظ التنبيه بأن مطابقة أرقام الطبعات الورقية لا تزال قيد المراجعة البشرية). ويكشف التشبيه أن التأثير لا يقتصر على التوجيه المباشر والوعظ، بل يتسرب بالجو العام والحديث المتكرر والمعايير التي يراها المرء عادية حوله.',
        bodyEn:
          'Authentic Prophetic tradition illustrates the formative power of everyday company through a vivid parable narrated by Abu Musa al-Ash’ari: a righteous companion resembles a carrier of musk—either gifting fragrance, selling it, or leaving a pleasant scent—whereas a harmful companion resembles a bellows-blower—either scorching one’s garment or imparting foul smoke (Sahih al-Bukhari 5534; Sahih Muslim 2628; print-edition pagination collation pending). The image highlights that social influence operates subtly through repeated atmosphere, speech, and tacit norms rather than overt instruction alone.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'social_modeling_science',
        headingAr: 'البيئة الاجتماعية والتعلم بالملاحظة في علم النفس الحديث',
        headingEn: 'Peer Environments and Observational Learning in Social Science',
        epistemicTag: 'P',
        bodyAr:
          'تشرح نظرية المعرفة الاجتماعية التي أسسها ألبرت باندورا كيف يتعلّم الإنسان أنماط التفكير وضبط الانفعال والعادات اليومية عبر ملاحظة النماذج المتكررة في بيئته الاجتماعية وما تلقاه من تعزيز أو استهجان. كما تلفت أبحاث التحيزات الاجتماعية وتكوين الجماعات إلى أن التعرّض المستمر لسخرية أو تطبيع مع الأذى يرفع قابلية التساهل مع ذلك السلوك، في حين تقوّي المجالس المتزنة الكفاءة الذاتية والانضباط الأخلاقي. ولا يُنسب نموذج باندورا إلى التراث الإسلامي، وإنما يُستعرض بوصفه تفسيرًا تجريبيًا مستقلًا لآلية التأثر بالصحبة والبيئة، مع الإقرار بأن للإنسان دائمًا قدرة متفاوتة على الوعي والاختيار ومقاومة الضغط.',
        bodyEn:
          'Albert Bandura’s social cognitive theory explains how individuals acquire habits, emotional scripts, and behavioral standards by observing modeled behavior in their surroundings and noting social reinforcement or disapproval. Social-psychology research similarly observes that routine immersion in cynicism or normalized harm gradually lowers resistance to such conduct, whereas steadier peer environments nurture self-efficacy and conscientiousness. Rather than projecting Bandura’s theory back into revelation, this encyclopedia presents it as an independent empirical account of how social context interacts with human agency and choice.',
        citationIds: ['REF-P-017'],
      },
      {
        key: 'choosing_and_shaping_company',
        headingAr: 'اختيار الصحبة دون تعالٍ أو انغلاق اجتماعي',
        headingEn: 'Choosing Company Wisely Without Arrogance or Isolation',
        epistemicTag: 'I',
        bodyAr:
          'يميز المنهج التربوي والأخلاقي المتوازن بين اليقظة في اختيار البطالة والمجالس القريبة وبين التعالي على الناس أو ازدراء المخطئين. فابن مسكويه يذكّر بأن إصلاح العادات يسهل كثيرًا في بيئة تسند الخير وتتيح المحاسبة اللطيفة، لكن ذلك لا يسوّغ القطيعة المتكبرة ولا التخلي عن الواجب الاجتماعي في العمل والجوار. وتتمثل الحكمة العملية في إقامة دوائر متدرجة: دائرة قريبة عميقة تُنتقى بعناية للأمانة والرشد، ودائرة عامة أوسع يُعامل فيها الجميع باللطف والعدل والرحمة مع وعي الفرد بما ينقله أو يتأثر به.',
        bodyEn:
          'Balanced ethical discernment distinguishes intentional care in choosing close companions from smug detachment or looking down on struggling people. Classical ethicists like Ibn Miskawayh emphasized how supportive circles make good habits far easier to sustain, without authorizing elitist withdrawal from civic life. Practically, healthy social architecture uses concentric circles: a trusted inner circle selected for integrity and wisdom, and a broader everyday circle met with fairness, kindness, and clear awareness of mutual influence.',
        bulletsAr: [
          'مراقبة أثر المجلس على اللغة اليومية والانفعال: هل يتركني أكثر اتزانًا وإنصافًا أم أكثر غضبًا وتشاؤمًا؟',
          'الجمع بين الوعي بحماية القيم والرفق بالناس في الدوائر المهنية والعامة دون احتقار أحد.',
          'المبادرة لأن يكون الفرد نفسه جليسًا آمنًا يرتفع بلغة الحوار ويطفئ الغيبة والخصومة.',
        ],
        bulletsEn: [
          'Checking the emotional residue of regular gatherings: do they leave me steadier and fairer, or sharper and more cynical?',
          'Protecting core values while maintaining gracious courtesy toward diverse coworkers and neighbors.',
          'Choosing to act as a trustworthy companion oneself by elevating speech and declining gossip.',
        ],
        citationIds: ['REF-T-003', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'تفسير الحث على الصحبة الصالحة باعتباره دعوة إلى الانعزال عن المجتمع أو الحكم الأخلاقي القاسي على كل مختلف.',
      'الاعتقاد بأن الفرد معصوم تمامًا من التأثر التدريجي بنبرة المجالس أو المنصات التي يتابعها يوميًا.',
    ],
    misconceptionsEn: [
      'Interpreting guidance on good company as permission for elitist isolation or harsh judgment of imperfect neighbors.',
      'Assuming personal willpower makes anyone completely immune to the gradual pull of daily peer and media norms.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد التفاعل اليومي في العمل أو الدراسة مع أشخاص مختلفي القيم صحبة ضارة؟',
        a: 'لا؛ فالتعاون المهني والدراسي المحترم ضرورة حياتية وقيمة إيجابية. العناية بالانتقاء تتعلق أساسًا بالدائرة القريبة التي تشاركك قيمك وقراراتك وتستغرق وقتك الحميمي.',
      },
      {
        q: 'ما العلامة الأوضح لتأثر الإنسان سلبًا بدائرة مجالس معينة؟',
        a: 'تطبيع الغيبة أو الاستهزاء أو المخاطرة المؤذية تدريجيًا حتى يصبح ما كان مرفوضًا قبل أشهر يبدو عاديًا ومقبولًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Does working or studying alongside people with different values constitute harmful company?',
        a: 'No. Respectful civic, academic, and workplace collaboration is healthy and necessary; selective discernment applies primarily to the intimate inner circle shaping core habits and decisions.',
      },
      {
        q: 'What is the clearest sign that a peer circle is eroding one’s standards?',
        a: 'Gradual normalization of gossip, mockery, or reckless behavior until actions that once felt unacceptable begin to seem ordinary.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-P-017', 'REF-T-003', 'REF-I-001'],
  },

  // 4. M08.B01.C01.S01.A04 — الجوار [standard]
  'M08.B01.C01.S01.A04': {
    articleId: 'M08.B01.C01.S01.A04',
    lastRevisedAt: PHASE36_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والثلاثين (الكتاب الأول من المجلد الثامن: العلاقات الإنسانية): يؤصّل حق الجار في القرآن والسنة الصحيحة ويبرزه كعنصر أساسي في الأمن النفسي والهدوء والخصوصية اليومية، دون خلط بين الصبر على الهفوات البسيطة وبين التغاضي عن الإيذاء الخطير.',
    editorialNoteEn:
      'Phase 36 authoring (Volume 8, Book 1: Human Relationships): anchors neighborly duties in Quranic and Prophetic sources while framing quiet safety, privacy, and mutual respect as pillars of everyday psychological well-being.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو الحديثية أو الاجتماعية أو اللغوية البشرية بعد. مطابقة الطبعات الورقية للصحيحين قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, Hadith, social, and linguistic reviews have not started yet. Print-edition collation of Bukhari and Muslim remains pending.',
    sections: [
      {
        key: 'neighbor_scriptural_rights',
        headingAr: 'حقوق الجوار في القرآن الكريم والسنة الصحيحة',
        headingEn: 'Neighborly Rights in the Quran and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'أدرج القرآن الكريم الإحسان إلى الجار ضمن منظومة الحقوق الاجتماعية الكبرى مباشرة بعد التوحيد وبر الوالدين والقربى، فقال تعالى: ﴿وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ وَالْجَارِ ذِي الْقُرْبَىٰ وَالْجَارِ الْجُنُبِ﴾ (سورة النساء: 36)، بما يشمل الجار القريب والجار البعيد دون حصر في صلة الدم أو المذهب. وجاءت السنة الصحيحة مؤكدة لعظمة هذا الحق في أحاديث متفق عليها؛ منها قوله صلى الله عليه وسلم: «ما زال جبريل يوصيني بالجار حتى ظننت أنه سيورثه» (البخاري 6014 و6015، ومسلم 2624 و2625)، وقوله: «من كان يؤمن بالله واليوم الآخر فلا يؤذ جاره» (البخاري 6018، ومسلم 47)، والتحذير المشدد: «والله لا يؤمن... الذي لا يأمن جاره بوائقه» (البخاري 6016). وتبقى أرقام الطبعات الورقية خاضعة للمراجعة البشرية اللاحقة.',
        bodyEn:
          'The Quran places kindness toward neighbors directly alongside core ethical obligations following devotion to God and care for parents, explicitly naming both the near neighbor and the distant neighbor (Surah al-Nisa, 4:36)—a framing encompassing proximity regardless of kinship or belief. Authentic Sunnah intensifies this mandate: the Prophet reported that Gabriel repeatedly urged care for the neighbor until it seemed the neighbor might be granted inheritance (Sahih al-Bukhari 6014–6015; Sahih Muslim 2624–2625); linked faith in God and the Last Day to refraining from harming one’s neighbor (Bukhari 6018; Muslim 47); and warned gravely against anyone whose neighbor fears their mischief or betrayal (Bukhari 6016; print pagination pending).',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'psychology_neighborhood_safety',
        headingAr: 'الأثر النفسي والاجتماعي لأمن الجوار والخصوصية',
        headingEn: 'Psychological and Social Value of Neighborhood Safety and Privacy',
        epistemicTag: 'P',
        bodyAr:
          'يُبرز علم النفس الصحي وأدبيات الدعم الاجتماعي، كما في التحليل التلوي لهولت-لونستاد وزملائها، أن الاندماج الآمن في النسيج الاجتماعي المحلي يرتبط بتحسن مؤشرات الصحة وتقليل الشعور بالعزلة المزمنة. فالشقة أو المنزل يمثلان ملاذ الاستعادة العصبية والنفسية بعد ضغط العمل والدراسة؛ ومن ثم فإن الإزعاج الصوتي المستمر أو التعدي على المواقف أو انتهاك الخصوصية البصرية والإلكترونية يحوّل المساحة الآمنة إلى مصدر توتر يومي مزمن يرفع الاستثارة النفسية والنزاعات بين الأسر. وفي المقابل، يخفف الجوار المحترم الذي يصون الخصوصية ويبادر بالسند المعتدل عند المرض أو الطارئ من أعباء الوحدة، لا سيما لدى كبار السن والأسر الناشئة.',
        bodyEn:
          'Health-psychology synthesis, exemplified by Holt-Lunstad and colleagues’ meta-analysis, links embeddedness in safe everyday social networks with stronger well-being and reduced chronic isolation. Because the home functions as a psychological refuge for rest and emotional recovery, persistent noise intrusion, parking disputes, or breaches of visual and digital privacy steadily turn refuge into chronic stress. Conversely, considerate neighborliness—respecting quiet hours while remaining quietly available during illness or emergencies—reduces loneliness especially among older adults and young families.',
        citationIds: ['REF-P-046'],
      },
      {
        key: 'civic_neighbor_ethics',
        headingAr: 'قواعد الجوار اليومي وتوازن الاحتمال والحدود',
        headingEn: 'Everyday Neighborly Ethics: Balancing Forbearance and Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'لا يعني حسن الجوار تحوّل الجيران إلى رقباء يتدخلون في تفاصيل الحياة الخاصة؛ بل إن أرقى صور الرحمة والفروسية في الجوار الجمع بين كف الأذى وصيانة الستر والهدوء، والتغاضي اللطيف عن الهفوات العابرة التي لا يدوم التعايش بغيرها. أما عند تكرار التعديات المؤثرة في السلامة أو الراحة اليومية أو حقوق الأطفال وكبار السن، فيكون الحل الراشد عبر التواصل المهذب الواضح أولًا، ثم الوساطة السكنية أو القنوات القانونية الرسمية المنظمة في بلد الإقامة، دون انتقام شخصي أو تحريض أو تشهير في مجموعات السكان الرقمية.',
        bodyEn:
          'Good neighborliness never turns residents into intrusive monitors of one another’s private lives. Its finest expression unites non-harm, quiet discretion, and graceful tolerance of minor, occasional inconveniences. When repeated violations undermine safety, sleep, or vulnerable household members, mature stewardship starts with calm, direct conversation where safe, escalating if needed to building governance or official local legal channels rather than personal retaliation or shaming inside neighborhood group chats.',
        bulletsAr: [
          'مراعاة أوقات السكينة والنوم وتخفيف الأصوات العالية وتنسيق أعمال الصيانة مسبقًا.',
          'حفظ الخصوصية البصرية والأسرية والامتناع عن التصوير أو نشر أخبار الجيران رقميًا.',
          'إبداء قدر هادئ من المبادرة الإنسانية عند المرض أو السفر أو وجود كبار سن يعيشون بمفردهم.',
        ],
        bulletsEn: [
          'Honoring quiet hours, managing noise thoughtfully, and giving courteous notice before repairs.',
          'Protecting visual and family privacy by never filming or gossiping about neighbors in digital chats.',
          'Offering discreet, respectful support during illness, travel, or for older neighbors living alone.',
        ],
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'حصر الإحسان إلى الجار فيمن يشبهنا دينيًا أو ثقافيًا مع إهمال الحق الثابت للجار الآخر.',
      'الخلط بين حسن الجوار وبين الصمت القسري على الأذى المتكرر أو التهديد الأمني.',
    ],
    misconceptionsEn: [
      'Restricting neighborly kindness exclusively to those sharing one’s own faith, ethnicity, or social class.',
      'Confusing neighborly patience with remaining silent under recurring harassment, danger, or property harm.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الترفع عن الانخراط المفرط في زيارات الجيران قطيعة مذمومة؟',
        a: 'لا؛ فالأصل في الجوار السلام وكف الأذى والخصوصية والمؤازرة عند الحاجة، أما كثافة الزيارات فمسألة اختيارية تختلف باختلاف الظروف والطباع دون إثم.',
      },
      {
        q: 'كيف أتعامل مع جار يكرر الإزعاج رغم التنبيه الهادئ؟',
        a: 'بالتوثيق الهادئ للوقائع دون استفزاز أو رد بالأذى، ثم اللجوء إلى إدارة المجمع السكني أو الجهات التنظيمية والقانونية المعتمدة محليًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Is maintaining polite privacy instead of frequent visiting considered neglect of neighborly duty?',
        a: 'No. Core obligations center on safety, non-harm, courtesy, and help when needed; frequency of socializing rightly varies by household temperament and schedule.',
      },
      {
        q: 'How should recurring disruptive behavior be addressed after calm conversation fails?',
        a: 'Avoid retaliation or public shaming; document incidents objectively and use formal residential management or lawful local channels.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-046', 'REF-T-009', 'REF-I-001'],
  },

  // 5. M08.B01.C01.S01.A05 — صلة الرحم [elevated]
  'M08.B01.C01.S01.A05': {
    articleId: 'M08.B01.C01.S01.A05',
    lastRevisedAt: PHASE36_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والثلاثين (الكتاب الأول من المجلد الثامن: العلاقات الإنسانية): صُنِّف بحساسية مرتفعة لأن إساءة توظيف واجب صلة الرحم تُستعمل أحيانًا للضغط على المتضررين كي يتحملوا الأذى أو الاستغلال. يفصل النص بدقة بين أصل الصلة المشروع وبين أشكال التفاعل الآمنة التي تحفظ الكرامة والسلامة.',
    editorialNoteEn:
      'Phase 36 authoring (Volume 8, Book 1: Human Relationships): rated elevated sensitivity because kinship duties are sometimes misused to pressure harmed relatives into enduring abuse or exploitation. Explicitly distinguishes the honored obligation of maintaining ties from safe, proportionate boundary-setting.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ يتطلب هذا المدخل مراجعة شرعية وفقهية ونفسية واجتماعية بشرية مستقلة قبل أي نشر عام، ومطابقة الطبعات الورقية للمراجع الجزئية.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; requires independent human Sharia, juristic, psychological, and social reviews prior to any public release, plus print-edition collation of partially verified sources.',
    sections: [
      {
        key: 'kinship_scripture',
        headingAr: 'مكانة صلة الرحم في القرآن والسنة النبوية الصحيحة',
        headingEn: 'The Place of Kinship Ties in the Quran and Authentic Sunnah',
        epistemicTag: 'Q',
        bodyAr:
          'يعظّم القرآن الكريم شأن الأرحام ويحذّر من قطعها بغير وجه حق، كما في قوله تعالى: ﴿وَالَّذِينَ يَصِلُونَ مَا أَمَرَ اللَّهُ بِهِ أَن يُوصَلَ﴾ (سورة الرعد: 21)، وقوله: ﴿فَهَلْ عَسَيْتُمْ إِن تَوَلَّيْتُمْ أَن تُفْسِدُوا فِي الْأَرْضِ وَتُقَطِّعُوا أَرْحَامَكُمْ﴾ (سورة محمد: 22). وفي الصحيح يؤكد النبي صلى الله عليه وسلم أن الصلة الحقة تتجاوز المعاملة بالمثل حين يقول: «ليس الواصل بالمكافئ، ولكن الواصل الذي إذا قُطعت رحمه وصلها» (صحيح البخاري 5991 — ومطابقة الطبعة الورقية قيد الانتظار). غير أن التحرير الفقهي الدقيق يبيّن أن «الصلة» ليس لها شكل جامد واحد؛ فهي تتحقق بالزيارة أو الاتصال أو السؤال أو الإهداء أو الدعاء بحسب العرف والقدرة وانتفاء الضرر الجسيم.',
        bodyEn:
          'The Quran honors those who join what God has commanded to be joined (Surah al-Ra’d, 13:21) and cautions against severing kinship ties carelessly (Surah Muhammad, 47:22). In Sahih al-Bukhari (5991; print pagination pending), the Prophet elevates sincere kinship beyond mere tit-for-tat reciprocity: the true maintainer of ties reaches out even when others pull away. Careful juristic understanding, however, recognizes that maintaining ties is not locked into one rigid format; depending on custom, capacity, and safety, it may take the form of visiting, calling, sending greetings, offering aid, or sincere goodwill.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'kinship_safety_limits',
        headingAr: 'الفرق بين البر والوصل وبين القبول بالإيذاء أو الاستغلال',
        headingEn: 'Distinguishing Kinship Care from Tolerating Harm or Exploitation',
        epistemicTag: 'T',
        bodyAr:
          'تؤكد القواعد المقاصدية المستمدة من أصول الشريعة، كما فصّلها الشاطبي في الموافقات، أن درء المفسدة ودفع الضرر عن النفس والأبناء والمال أصل معتبر لا يُعطل باسم الأخلاق أو التقاليد. ولذا فإن توظيف نصوص صلة الرحم لإلزام شخص بالحضور في مجالس تهينه، أو السماح بتدخلات تخرب بيته، أو الاستمرار في تمويل استغلال مالي، أو تعريض أطفاله لأذى جسدي أو نفسي، يمثل خلطًا خطيرًا بين الواجب الشرعي وبين العرف القهري. ويختلف العلماء في حدود القدر المجزئ من الصلة عند الخلاف الشديد؛ مما يؤكد عدم جواز ادعاء إجماع يوجب المخالطة الكاملة في كل حال، ويدعو إلى استشارة أهل الفتوى الموثوقين في الوقائع الخاصة.',
        bodyEn:
          'Within higher-objectives jurisprudence elaborated by al-Shatibi in al-Muwafaqat, preventing real harm to one’s dignity, children, safety, and livelihood stands as a foundational principle that moral exhortations cannot override. Invoking kinship verses to compel someone into humiliating gatherings, invasive interference in their marriage, chronic financial exploitation, or exposure of children to harm dangerously confuses revealed ethics with coercive custom. Jurists themselves differ on the minimum sufficient form of connection during severe conflict, underscoring that no blanket consensus mandates unrestricted contact under active harm; specific high-stakes cases warrant qualified juristic counsel.',
        citationIds: ['REF-T-009', 'REF-P-046'],
      },
      {
        key: 'healthy_kinship_boundaries',
        headingAr: 'نماذج متدرجة للوصل الآمن وحفظ الكرامة',
        headingEn: 'Graduated Models of Safe Kinship and Healthy Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'تحمي الحدود المتدرجة صلة الرحم من التمزق الكلي أو الانفجار العاطفي؛ إذ يستطيع الإنسان أن يحفظ قلبه من الحقد وأن يؤدي واجب السلام والمعروف بالصورة الآمنة دون فتح باب الإساءة. فالعلاقة التي يسودها الود تُوصل بعمق وزيارات متبادلة، والعلاقة المتوترة غير الآمنة نفسيًا تُدار بلقاءات قصيرة في مناسبات عامة أو تواصل هاتفي محدود، وأما في حالات العنف أو التهديد أو الخطر على الأطفال فتُعطى الأولوية المطلقة للسلامة والقانون وتُدار أي صلة ممكنة عبر قنوات غير مباشرة إن أمكنت بأمان.',
        bodyEn:
          'Graduated boundaries protect kinship bonds from collapsing into either total rupture or destructive resentment. Warm, trustworthy relatives deserve generous presence and mutual support; chronically tense or intrusive relatives may call for shorter visits in shared settings or brief phone check-ins; and where violence, threats, or danger to children exist, personal safety and lawful protection take absolute priority, restricting any goodwill to strictly safe indirect channels.',
        bulletsAr: [
          'تكييف وسيلة التواصل وزمنه بما يحفظ المودة ويمنع الاحتكاك المؤذي أو الاستنزاف المالي.',
          'حماية الزوج أو الزوجة والأبناء من الإهانة وعدم جعل إرضاء الأقارب على حساب أمان الأسرة الصغيرة.',
          'الامتناع عن تبني شعارات إلقاء الذنب حين يضع أحد الأفراد حدًا محترمًا يمنع الأذى.',
        ],
        bulletsEn: [
          'Adjusting contact format and duration to preserve goodwill while preventing chronic conflict or financial exploitation.',
          'Shielding spouses and children from disrespect rather than sacrificing household safety to appease extended relatives.',
          'Refusing guilt-driven rhetoric against family members who establish calm, protective boundaries.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن صلة الرحم تلغي حق الإنسان في الخصوصية أو تفرض الصمت على الإهانة والاستغلال.',
      'الظن بأن تقليل اللقاءات لحماية النفس والأبناء من أذى متكرر يُعد دائمًا قطيعة محرمة بلا تفصيل.',
    ],
    misconceptionsEn: [
      'Assuming kinship duties erase personal privacy or mandate enduring insults and exploitation silently.',
      'Assuming reduced contact to protect oneself or children from repeated harm automatically equals forbidden estrangement.',
    ],
    faqsAr: [
      {
        q: 'هل يكفي السلام الهاتفي أو الرسالة في الأعياد عند وجود أذى نفسي متكرر في اللقاءات؟',
        a: 'في كثير من الظروف المؤذية قد يكون التواصل المحدود والآمن وسيلة راشدة لحفظ أصل الصلة ودفع الضرر، ومع ذلك تُعرض الوقائع الخاصة الدقيقة على أهل العلم الموثوقين أو المختصين.',
      },
      {
        q: 'ماذا أفعل إذا ضغط عليّ الآخرون لقطع علاقتي بأقارب لم يسيئوا لي؟',
        a: 'العدل يقتضي معاملة كل فرد بما يستحقه وعدم تعميم خصومة شخص واحد على الأسرة الممتدة بأكملها، مع الحفاظ على وضوح الحدود أمام من ينقل الخلافات.',
      },
    ],
    faqsEn: [
      {
        q: 'Can brief calls or holiday greetings suffice when in-person visits consistently trigger harm?',
        a: 'In many harmful dynamics, measured remote contact wisely preserves baseline goodwill while preventing real harm; complex personal situations should still be discussed with trustworthy scholars or counselors.',
      },
      {
        q: 'How should someone respond when pressured to cut off relatives who have caused no harm?',
        a: 'Fairness treats each person according to their own conduct rather than punishing an entire extended family for one member’s conflict.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009', 'REF-P-046', 'REF-I-001'],
  },

  // 6. M08.B01.C01.S01.A06 — الاحترام [standard]
  'M08.B01.C01.S01.A06': {
    articleId: 'M08.B01.C01.S01.A06',
    lastRevisedAt: PHASE36_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والثلاثين (الكتاب الأول من المجلد الثامن: العلاقات الإنسانية): يؤصّل الاحترام في مبدأ الكرامة الإنسانية الثابتة، ويميز بوضوح بين احترام الإنسان بوصفه إنسانًا وبين الموافقة على آرائه أو سلوكياته.',
    editorialNoteEn:
      'Phase 36 authoring (Volume 8, Book 1: Human Relationships): grounds respect in inherent human dignity and sharply separates honoring a person’s dignity from endorsing every opinion or action they hold.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو الاجتماعية أو اللغوية البشرية بعد. مطابقة المراجع التراثية قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, social, and linguistic reviews have not started yet. Heritage print collation remains pending.',
    sections: [
      {
        key: 'dignity_and_respect',
        headingAr: 'الكرامة الإنسانية أصلًا ثابتًا للاحترام المتبادل',
        headingEn: 'Inherent Human Dignity as the Foundation of Mutual Respect',
        epistemicTag: 'Q',
        bodyAr:
          'يتأسس الاحترام في الرؤية القرآنية على التكريم الإلهي الثابت لبني آدم جميعًا: ﴿وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ﴾ (سورة الإسراء: 70)، ثم يتجسد في آداب التعامل اليومي الصارمة التي تحرّم السخرية والتنابز والغمز بالآخرين: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا لَا يَسْخَرْ قَوْمٌ مِّن قَوْمٍ عَسَىٰ أَن يَكُونُوا خَيْرًا مِّنْهُمْ﴾ (سورة الحجرات: 11). ويظهر من هذا التأصيل أن الاحترام ليس مكافأة تُمنح للموافق فقط أو لذوي النفوذ والمال، بل حق إنساني يصون العرض والنفس عند الاتفاق والاختلاف. وتُحكم اللغة التحريرية الفصل بين هذا التكريم الأصيل وبين أي تقاليد هرمية تُجيز إذلال الضعفاء أو الصغار أو العمال تحت ذريعة الهيبة.',
        bodyEn:
          'Quranic ethics anchors respect in universal human dignity—declaring that humanity has been honored (Surah al-Isra, 17:70)—and translates that principle into concrete speech discipline barring mockery, derision, and degrading labels (Surah al-Hujurat, 49:11). Respect is therefore neither a prize reserved for those who agree with us nor a privilege of wealth and status, but a baseline obligation owed to every person. Editorially, this principle stands directly opposed to hierarchical customs that rationalize humiliating subordinates, children, or service workers in the name of authority.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'respect_disagreement_psychology',
        headingAr: 'علم نفس الاحترام وإدارة الاختلاف دون إقصاء',
        headingEn: 'Psychology of Respect and Managing Disagreement Without Dehumanization',
        epistemicTag: 'P',
        bodyAr:
          'تشير أبحاث العلاقات بين المجموعات والتواصل الاجتماعي، بما فيها التحليل التلوي لبيتيغرو وتروب، إلى أن حفظ التكافؤ والمكانة داخل الحوار يخفض الاستنفار الدفاعي ويتيح للطرفين سماع الحجج بدلًا من الانغلاق العدائي. كما تكشف دراسة الاحترام في العلاقات القريبة أن الخلاف الفكري المدار بنبرة هادئة لا يهدد تماسك العلاقة بالقدر الذي تهددها فيه تعبيرات الازدراء والسخرية وتصغير القيمة. وبذا يميّز العلم النفسي بين نقد الفكرة أو السلوك بدقة موضوعية وبين مهاجمة جوهر الشخص وهويته.',
        bodyEn:
          'Intergroup and relational research, including Pettigrew and Tropp’s meta-analysis, shows that preserving equal standing inside conversations reduces defensive reactivity and enables genuine listening rather than hardened hostility. Similarly, relationship science demonstrates that calm disagreement over ideas rarely fractures bonds as severely as contempt, sarcasm, or belittling remarks. Sound psychological practice therefore separates sharp, honest critique of an idea or behavior from attacks on a person’s fundamental worth.',
        citationIds: ['REF-P-045'],
      },
      {
        key: 'daily_respect_discipline',
        headingAr: 'تطبيقات الاحترام في البيت والعمل والفضاء الرقمي',
        headingEn: 'Practicing Respect Across Home, Workplace, and Digital Spaces',
        epistemicTag: 'I',
        bodyAr:
          'يظهر الاحترام الصادق في التفاصيل اليومية التي لا تجذب التصفيق: طريقة مناداة العامل البسيط، وعدم مقاطعة المتحدث، وحفظ وقت الآخرين ومواعيدهم، والامتناع عن السخرية من لهجة أو مظهر أو خطأ لغوي. وفي الفضاء الرقمي تتجلى الفروسية والزهد عن الجدال الاستعراضي في مخاطبة المخالفين بلغة تُرضي الضمير الحي، ورفض الانجرار إلى حملات التشهير أو تحطيم السمعة عند الخلافات العابرة. ولا يمنع الاحترام أبدًا الحزم الصادق عند وضع الحدود أو الدفاع عن الحقوق أو الاعتراض على الظلم.',
        bodyEn:
          'Authentic respect shines in unapplauded daily details: how one addresses service workers, refraining from interrupting speakers, honoring others’ time, and never mocking accents, appearances, or slips of the tongue. Online, chivalry and freedom from performative outrage mean speaking to dissenters in language one can defend with a clear conscience and refusing to join shaming piles. Respect never forbids firmness in naming injustice, defending rights, or maintaining personal boundaries.',
        bulletsAr: [
          'مناقشة الحجة أو السلوك المحدد وتجنب وصم الشخص بعبارات التعميم أو التهكم.',
          'إظهار التقدير والتهذيب للمرؤوسين وكبار السن والغرباء بذات الدرجة الممنوحة لأصحاب المكانة.',
          'إيقاف الحوار بهدوء إذا انحدر إلى شتيمة أو إذلال، مع حفظ حق الرد المنصف عبر القنوات المعتبرة.',
        ],
        bulletsEn: [
          'Addressing specific claims or behaviors without attaching contemptuous labels to the speaker’s identity.',
          'Extending equal courtesy to subordinates, elders, and strangers as to prominent figures.',
          'Pausing conversation calmly when it descends into insult while preserving fair, dignified advocacy.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار احترام المخالف اعترافًا بصحة آرائه أو تنازلًا عن الثوابت والمبادئ.',
      'ربط الاحترام بالخوف والصمت القسري بدلًا من المودة والحدود الواضحة والمتبادلة.',
    ],
    misconceptionsEn: [
      'Assuming respectful treatment of someone who disagrees signals agreement with all their views.',
      'Confusing genuine respect with fearful submission enforced by intimidation or silence.',
    ],
    faqsAr: [
      {
        q: 'هل يستحق الشخص الذي أساء لي أن يُعامل بالاحترام؟',
        a: 'نعم، مع الحفاظ الكامل على حقك في الحماية والعدل والاعتراض؛ فرفض الرد بالشتيمة أو الإذلال يصون كرامتك أنت ويحفظ مسار الإنصاف نظيفًا.',
      },
      {
        q: 'كيف أختلف مع شخص أكبر مني سنًا أو مكانة دون عقوق أو تملق؟',
        a: 'بالتقديم المهذب لتقدير فضله ومقامه، ثم عرض الرأي المخالف بهدوء ودليل واضح ولغة قصيرة خالية من الاستفزاز.',
      },
    ],
    faqsEn: [
      {
        q: 'Does someone who acted wrongly still warrant dignified treatment?',
        a: 'Yes, alongside full protection of your rights and accountability. Declining to retaliate with humiliation safeguards your own integrity and keeps justice clean.',
      },
      {
        q: 'How can one disagree with an elder or authority figure without disrespect or sycophancy?',
        a: 'Lead with sincere acknowledgment of their standing, then state your differing view calmly, concisely, and supported by clear reasoning.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-045', 'REF-I-001'],
  },

  // 7. M08.B01.C01.S01.A07 — الثقة [standard]
  'M08.B01.C01.S01.A07': {
    articleId: 'M08.B01.C01.S01.A07',
    lastRevisedAt: PHASE36_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والثلاثين (الكتاب الأول من المجلد الثامن: العلاقات الإنسانية): يفرّق بين الثقة بوصفها استعدادًا واعيًا لتقبّل قدر من الهشاشة وبين الجدارة بالثقة المبنية على الأدلة والوفاء بالعهد، مع استعراض نموذج ماير وديفيس وسكورمان دون نسبته إلى التراث.',
    editorialNoteEn:
      'Phase 36 authoring (Volume 8, Book 1: Human Relationships): differentiates trust as a conscious willingness to accept vulnerability from evidence-based trustworthiness, presenting Mayer, Davis, and Schoorman’s model independently of revealed texts.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو التنظيمية أو اللغوية البشرية بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, organizational, and linguistic reviews have not started yet. Print-edition collation of heritage sources remains pending.',
    sections: [
      {
        key: 'trustworthiness_model',
        headingAr: 'بنية الثقة والجدارة بالثقة في علم النفس الاجتماعي',
        headingEn: 'Structure of Trust and Trustworthiness in Social Science',
        epistemicTag: 'P',
        bodyAr:
          'قدّم ماير وديفيس وسكورمان أحد أكثر الأطر العلمية تأثيرًا في التمييز بين «الثقة» وبين «الجدارة بالثقة». فالثقة هي استعداد طرف ما لتقبّل قدر من القابلية للضرر بناءً على توقع إيجابي من الطرف الآخر، أما الجدارة بالثقة فتستند إلى ثلاثة أركان متمايزة قابلة للملاحظة: القدرة (الكفاءة الفعلية لإنجاز المطلوب)، وحسن النية (الاهتمام الصادق بمصلحة الآخر لا استغلاله)، والنزاهة (الثبات على مبادئ واضحة والاتساق بين القول والفعل). ويكشف هذا التفريق سبب فشل بعض العلاقات رغم صفاء النية؛ إذ قد يكون الإنسان صادق النية لكنه يفتقر إلى الكفاءة أو التنظيم اللازم للوفاء بالعهد.',
        bodyEn:
          'Mayer, Davis, and Schoorman established one of the most influential empirical distinctions in social science: differentiating trust (one party’s willingness to be vulnerable based on positive expectations of another) from perceived trustworthiness, which rests on three observable pillars—ability (competence in the relevant domain), benevolence (genuine care for the other’s welfare beyond self-interest), and integrity (consistent adherence to fair, honest principles). This framework explains why trust can falter even among sincere people: good intentions alone cannot compensate for missing skill or chronic unreliability.',
        citationIds: ['REF-P-047'],
      },
      {
        key: 'covenant_and_honesty',
        headingAr: 'الأمانة والوفاء بالعهد والتوازن مع الاحتياط المشروع',
        headingEn: 'Trustworthiness, Keeping Covenants, and Prudent Safeguards',
        epistemicTag: 'Q',
        bodyAr:
          'يؤسس القرآن الكريم قاعدة الوفاء بالعهود وحفظ الأمانات في قوله تعالى: ﴿وَأَوْفُوا بِعَهْدِ اللَّهِ إِذَا عَاهَدتُّمْ﴾ (سورة النحل: 91)، ويحذّر في الوقت ذاته من السذاجة المضرة التي تضيع الحقوق عند المعاملات المالية والموثقة. ويكتمل هذا المعنى بما قرّرته السنة الصحيحة في صون الأمانة وصدق الوعد، وما أوصى به ابن حزم من اختبار الناس بالمواقف الفعلية لا بمجرد طلاوة اللسان. وبذا يُفصل تحريريًا بين «حسن الظن الأخلاقي» الذي يحول دون اتهام النوايا بغير بيّنة، وبين «التحقق العملي وتوثيق العقود» الذي يقي العلاقات من النزاعات وسوء الفهم.',
        bodyEn:
          'The Quran firmly mandates honoring covenants (Surah al-Nahl, 16:91) while also encouraging transparent documentation in consequential dealings rather than careless blind trust. Classical thinkers such as Ibn Hazm similarly advised discerning reliability through repeated conduct rather than persuasive words alone. Editorially, moral goodwill—declining to accuse hidden motives without evidence—remains completely compatible with prudent verification, written agreements, and healthy accountability that prevent misunderstandings and protect both parties.',
        citationIds: ['REF-Q-001', 'REF-T-004'],
      },
      {
        key: 'gradual_trust_building',
        headingAr: 'بناء الثقة المتدرج وإدارتها بعد الخيبات',
        headingEn: 'Building Trust Gradually and Calibrating It After Breaches',
        epistemicTag: 'I',
        bodyAr:
          'تُبنى الثقة الصادقة بالتدريج عبر تراكم الوعود الصغيرة المنفذة والاعتراف المبكر بالقصور قبل أن يتفاقم، وتنهار بسرعة حين يُكتشف الإخفاء أو المماطلة أو التلاعب بالمعلومات. ويوضح ماير وزملاؤه أن الثقة عملية ديناميكية تتحدث باستمرار وفق النتائج الواقعية؛ ولذلك لا يُطلب من الإنسان أن يمنح ثقة مطلقة من اليوم الأول، ولا أن يعيش في شك مرضي يحرمه من كل تعاون. وعند وقوع خرق، يُميَّز بدقة بين هفوة كفاءة يمكن تداركها بالتدريب والمتابعة وبين خرق نزاهة متكرر يفرض تشديد الضمانات أو إنهاء الشراكة بأمان.',
        bodyEn:
          'Durable trust accumulates gradually through kept small promises and early transparency about limits, and erodes swiftly through concealment or manipulation. Because trust functions dynamically as an evidence-updated loop, mature judgment avoids both naive instant surrender and cynical hyper-suspicion. After a breach, discernment differentiates an occasional lapse in ability—often repairable through training and clearer checkpoints—from repeated violations of integrity that justify firm safeguards or clean disengagement.',
        bulletsAr: [
          'مطابقة حجم الثقة الممنوحة مع سجل المواقف الفعلية في المجال ذاته لا الانبهار بالظاهر.',
          'توثيق الاتفاقات المالية والمهنية بوضوح صيانةً للمودة لا تعبيرًا عن سوء الظن.',
          'التفريق بين الاعتذار اللفظي السريع وبين السلوك المتسق الممتد لإعادة بناء الموثوقية.',
        ],
        bulletsEn: [
          'Scaling trust to observed track records within the specific domain rather than charisma or charm.',
          'Documenting financial and work agreements clearly as protection for goodwill, not suspicion.',
          'Weighing restored trustworthiness by sustained conduct over time rather than quick verbal assurances.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين توثيق العقود والضمانات المالية وبين انعدام الإيمان أو سوء الظن.',
      'الظن بأن الاعتذار وحده يلزم الطرف المتضرر بإعادة كامل الثقة فورًا قبل رؤية دليل عملي مستمر.',
    ],
    misconceptionsEn: [
      'Treating written agreements and accountability safeguards as signs of distrust or lack of goodwill.',
      'Assuming a single apology obligates someone to restore full trust immediately before seeing sustained reliability.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن الوثوق بشخص في جانب معين دون الوثوق به في جانب آخر؟',
        a: 'نعم؛ فالجدارة بالثقة نوعية؛ قد يكون الصديق أمينًا وصادقًا جدًا في حفظ الأسرار لكنه غير منضبط في الالتزامات المالية أو المواعيد العملية.',
      },
      {
        q: 'متى يصبح انعدام الثقة مشكلة تستدعي مراجعة نفسية متخصصة؟',
        a: 'عندما يتحول الحذر الطبيعي إلى شك قهري مستمر يعطّل كل العلاقات رغم انعدام القرائن الواقعية، أو عند اقترانه بآثار صدمة سابقة مؤلمة لم تُعالج.',
      },
    ],
    faqsEn: [
      {
        q: 'Can someone be trustworthy in one domain but not in another?',
        a: 'Yes. Trustworthiness is domain-specific: a friend may be deeply loyal and discreet yet unreliable with financial deadlines or logistical planning.',
      },
      {
        q: 'When might low trust warrant professional psychological support?',
        a: 'When cautious judgment hardens into relentless, distressing suspicion across safe relationships—especially following unresolved trauma or betrayal.',
      },
    ],
    refIds: ['REF-P-047', 'REF-Q-001', 'REF-T-004', 'REF-I-001'],
  },

  // 8. M08.B01.C01.S01.A08 — التسامح [elevated]
  'M08.B01.C01.S01.A08': {
    articleId: 'M08.B01.C01.S01.A08',
    lastRevisedAt: PHASE36_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والثلاثين (الكتاب الأول من المجلد الثامن: العلاقات الإنسانية): صُنِّف بحساسية مرتفعة لمنع استغلال قيمة التسامح في إسقاط حقوق المتضررين أو الضغط على ضحايا الإيذاء للمسامحة القسرية المتعجلة. يفصل بوضوح بين تحرير القلب من الضغينة وبين المساءلة العادلة وإعادة بناء الثقة.',
    editorialNoteEn:
      'Phase 36 authoring (Volume 8, Book 1: Human Relationships): rated elevated sensitivity to prevent misusing forgiveness rhetoric to erase justice or pressure survivors of harm into premature pardon. Clearly separates releasing bitterness from accountability and restored trust.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ يتطلب مراجعة شرعية وفقهية ونفسية وحقوقية بشرية مستقلة قبل أي نشر عام، ومطابقة الطبعات الورقية للتراث.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; requires independent human Sharia, juristic, psychological, and rights-aware reviews prior to any public release, plus heritage print collation.',
    sections: [
      {
        key: 'forgiveness_justice_quran',
        headingAr: 'التسامح المقترن بالعدل في القرآن الكريم',
        headingEn: 'Forgiveness Balanced with Justice in Quranic Ethics',
        epistemicTag: 'Q',
        bodyAr:
          'لا يعرض القرآن الكريم العفو بوصفه إلغاءً للحق أو تبرئةً للظالم، بل يجعله خيارًا كريمًا تسبقه مشروعية الإنصاف، في قوله تعالى: ﴿وَجَزَاءُ سَيِّئَةٍ سَيِّئَةٌ مِّثْلُهَا فَمَنْ عَفَا وَأَصْلَحَ فَأَجْرُهُ عَلَى اللَّهِ إِنَّهُ لَا يُحِبُّ الظَّالِمِينَ﴾ (سورة الشورى: 40). وفي ربط «عفا» بـ«أصلح» دلالة بالغة الأهمية؛ إذ يبيّن السياق أن العفو الأفضل هو ما يُسهم في صلاح النفوس والعلاقات لا ما يُشجع الظالم على التمادي. كما تؤكد قواعد الشاطبي المقاصدية أن صيانة الحقوق وردّ المظالم وحماية الضعفاء مقاصد أصيلة، فلا يصح أن تُستخدم آيات العفو أداة ضغط اجتماعي لإسكات المتضرر أو تبرير الإفلات من المساءلة القانونية.',
        bodyEn:
          'The Quran never frames forgiveness as erasing justice or excusing wrongdoing; rather, it anchors pardon alongside lawful redress: while harm carries proportionate recompense, whoever pardons and reconciles wisely has reward with God—and the verse closes immediately by stating that God does not love wrongdoers (Surah al-Shura, 42:40). Pairing pardon with constructive betterment signals that mercy serves moral repair rather than enabling further abuse. Viewed through al-Shatibi’s higher-objectives framework, protecting rights and preventing harm remain indispensable; forgiveness verses must never be wielded socially to silence harmed parties or bypass accountability.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'forgiveness_psychology',
        headingAr: 'المسامحة بوصفها عملية نفسية لا قرارًا قسريًا',
        headingEn: 'Forgiveness as a Gradual Psychological Process, Not Forced Compliance',
        epistemicTag: 'P',
        bodyAr:
          'تُعرّف أبحاث ماكولو وزملائه المسامحة البينية بوصفها تحوّلًا دافعيًا داخليًا تتناقص فيه الرغبة في الانتقام والقطيعة العدائية مع انفتاح محسوب على الخير، وتبيّن أن هذا التحوّل يرتبط بدرجة التعاطف وسياق العلاقة وحجم الأذى وصدق الاعتذار. كما يؤكد الباحثون التفريق الصريح بين «المسامحة» كعملية داخلية قد تساعد المتضرر على التحرر من الاجترار والمرارة، وبين «المصالحة» أو «استعادة الثقة» اللتين تتطلبان توقف الأذى ومسؤولية واضحة وأمانًا فعليًا من الطرف المخطئ. ولا يجوز طبيًا أو نفسيًا مطالبة ضحايا الصدمة أو العنف بالتسامح السريع بوصفه شرطًا للشفاء أو الإيمان.',
        bodyEn:
          'McCullough and colleagues define interpersonal forgiveness as a motivational shift in which urges toward retaliation and hostile avoidance gradually diminish while space for goodwill opens, noting links to empathy, relationship context, severity of harm, and sincere repentance. Empirical research draws an essential line separating internal forgiveness—which may relieve chronic rumination and bitterness—from external reconciliation or restored trust, both of which depend on ceased harm, accountability, and verifiable safety. Clinically and ethically, survivors of trauma or abuse must never be pressured into rapid forgiveness as a condition for healing or faith.',
        citationIds: ['REF-P-043'],
      },
      {
        key: 'wise_forgiveness_practice',
        headingAr: 'خطوات ممارسة التسامح الحكيم دون تضييع الحقوق',
        headingEn: 'Practicing Wise Forgiveness While Protecting Dignity and Rights',
        epistemicTag: 'I',
        bodyAr:
          'يُعد التسامح الناضج شكلًا من الزهد عن إبقاء النفس أسيرةً لمرارة الأمس والبحث المستمر عن التشفي، لكنه يقترن بالفروسية في قول الحقيقة والدفاع عن المظلومين. ويمكن للإنسان أن يعفو في قلبه عن زلة بشرية غير متكررة مع التزام الهدوء، كما يمكنه أن يتنازل عن الغضب المستهلك لصحته بينما يواصل المطالبة بحقوقه القانونية أو المالية أو يحافظ على مسافة تحمي أسرته.',
        bodyEn:
          'Wise forgiveness embodies inner freedom from staying trapped in chronic resentment, paired with moral courage in speaking truth and defending dignity. A person may freely overlook an honest, non-recurring lapse—or equally release corrosive anger internally while still pursuing lawful restitution and maintaining protective distance for family safety.',
        bulletsAr: [
          'تسمية الأذى بصدق والسماح بمرور الحزن أو الغضب الطبيعي دون لوم الذات أو إنكار الواقع.',
          'الفصل الصريح بين التنازل عن الانتقام الشخصي وبين إسقاط الحقوق المالية أو القانونية أو معايير الأمان.',
          'منح عملية التعافي والمسامحة وقتها الكافي دون إخضاعها لضغط المحيطين أو الاستعجال العاطفي.',
        ],
        bulletsEn: [
          'Naming the harm honestly and honoring natural grief or anger rather than suppressing reality.',
          'Separating renunciation of personal vengeance from surrendering legal rights, restitution, or safety.',
          'Allowing forgiveness and recovery to unfold at an honest pace free from external coercion.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن التسامح يعني التظاهر بأن الإساءة لم تقع أو العودة الفورية إلى علاقة خطرة.',
      'وصم المتألم الذي لم يستطع المسامحة بعد بضعف الإيمان أو قسوة القلب.',
    ],
    misconceptionsEn: [
      'Believing forgiveness means pretending harm never happened or immediately resuming an unsafe relationship.',
      'Labeling a grieving or injured person who cannot forgive yet as hard-hearted or weak in faith.',
    ],
    faqsAr: [
      {
        q: 'هل يمكنني أن أسامح شخصًا داخليًا وأظل بعيدًا عنه لحماية سلامتي؟',
        a: 'نعم؛ فالمسامحة الداخلية تحرير لنفسك من الغل والاجترار، أما القرب والتواصل فمشروطان بتوقف الأذى وتوافر الأمان والثقة الفعلية.',
      },
      {
        q: 'هل يسقط العفو الأخلاقي حق الإبلاغ عن الجريمة أو العنف؟',
        a: 'لا؛ فالحقوق المتعلقة بسلامة النفس والأطفال والمجتمع تتطلب إجراءات قانونية وحمائية رسمية، ولا يجوز تعطيلها باسم العفو الخاص.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it possible to forgive someone internally while keeping permanent distance for safety?',
        a: 'Yes. Internal forgiveness frees your heart from consuming bitterness, whereas ongoing proximity strictly depends on stopped harm, accountability, and safety.',
      },
      {
        q: 'Does moral forgiveness cancel the right or duty to report violence or crime?',
        a: 'No. Matters involving personal, child, or public safety require formal protective and legal procedures that private pardon cannot replace.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-043', 'REF-I-001'],
  },

  // 9. M08.B01.C01.S01.A09 — الاعتذار [standard]
  'M08.B01.C01.S01.A09': {
    articleId: 'M08.B01.C01.S01.A09',
    lastRevisedAt: PHASE36_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والثلاثين (الكتاب الأول من المجلد الثامن: العلاقات الإنسانية): يبرز الاعتذار كفضيلة شجاعة لتحمّل المسؤولية وجبر الضرر، ويعرض عناصر الاعتذار الفعّال وفق دراسة ليويكي وبولين ولاونت مع الفصل عن عبارات المجاملة أو التبرير الدفاعي.',
    editorialNoteEn:
      'Phase 36 authoring (Volume 8, Book 1: Human Relationships): frames apology as courageous ownership of harm and repair, synthesizing Lewicki, Polin, and Lount’s six-element empirical model while contrasting true apology with defensive excuses.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو الحديثية أو النفسية أو اللغوية البشرية بعد. مطابقة الطبعات الورقية للتراث قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, Hadith, psychological, and linguistic reviews have not started yet. Print-edition collation of heritage works remains pending.',
    sections: [
      {
        key: 'apology_components_science',
        headingAr: 'العناصر الستة للاعتذار الفعّال في البحث العلمي',
        headingEn: 'The Six Elements of Effective Apology in Empirical Research',
        epistemicTag: 'P',
        bodyAr:
          'أظهرت الدراسة التجريبية التي أجراها ليويكي وبولين ولاونت أن الاعتذار ليس كلمة عابرة، بل بنية تواصلية مؤلفة من ستة عناصر متكاملة ترفع احتمالات ترميم الثقة كلما حضرت بصدق: التعبير عن الندم، وتوضيح ما حدث دون مراوغة، والاعتراف المباشر بالمسؤولية، والتعهد بعدم التكرار، وعرض جبر الضرر، وطلب الصفح باحترام. وكشفت النتائج أن العنصرين الأعلى وزنًا على الإطلاق هما الاعتراف الصريح بالمسؤولية ثم عرض إصلاح الضرر العملي؛ إذ تضعف جدوى الاعتذار كثيرًا إذا استُبدل الاعتراف بكلمات فضفاضة مثل «أعتذر إن كنت قد شعرت بالضيق». كما لاحظ الباحثون أن انتهاكات الكفاءة أسهل ترميمًا من انتهاكات النزاهة التي تتطلب صبرًا وبرهانًا أطول.',
        bodyEn:
          'Empirical experiments by Lewicki, Polin, and Lount demonstrated that effective apologies are structured acts built around six components: expressing regret, explaining what happened honestly, acknowledging responsibility, declaring repentance or non-recurrence, offering tangible repair, and requesting forgiveness respectfully. Notably, acknowledging responsibility ranked as the single most impactful component, followed closely by offering repair—showing why vague deflections such as "sorry you felt upset" rarely restore trust. Violations of competence also proved easier to repair through apology than violations of moral integrity, which require sustained behavioral evidence.',
        citationIds: ['REF-P-048'],
      },
      {
        key: 'accountability_heritage_sunnah',
        headingAr: 'ردّ الحقوق والاعتراف بالخطأ في الهدي النبوي والتراث',
        headingEn: 'Restitution and Owning Error in Prophetic Guidance and Ethics',
        epistemicTag: 'S',
        bodyAr:
          'ترسّخ السنة النبوية والتقاليد الأخلاقية الإسلامية أن جبر المظلمة لا يكتمل بمجرد الندم السري حين يتعلق الأمر بحق إنسان آخر، بل يتطلب الاعتراف بالخطأ وردّ الحقوق وطلب السماح في غير إذلال للنفس. كما يحذّر ابن حزم في الأخلاق والسير من الكِبر الخفي الذي يحول بين المرء وبين التراجع عن خطئه رغم وضوحه، مبينًا أن الإقرار بالحق شرف لا نقصان. وتُميّز الموسوعة تحريريًا بين «الاعتذار الصادق» الذي يحفظ كرامة الطرفين وبين «جلد الذات القهري» أو التذلل الذي يسحق القيمة الشخصية لصاحبه.',
        bodyEn:
          'Prophetic ethics and classical moral writings emphasize that repairing wrongs committed against another person involves more than private regret—it calls for truthful acknowledgment, tangible restitution, and dignified reconciliation. Ibn Hazm observed in al-Akhlaq wa al-Siyar that hidden pride often keeps people defending obvious errors, whereas stepping back toward truth reflects honor rather than defeat. Editorially, dignified apology remains distinct from compulsive self-flagellation or groveling that strips away healthy self-respect.',
        citationIds: ['REF-S-001', 'REF-T-004'],
      },
      {
        key: 'practicing_sincere_apology',
        headingAr: 'ممارسة الاعتذار الشجاع وتجنب الاعتذار المتلاعب',
        headingEn: 'Practicing Courageous Apology and Avoiding Manipulative Ones',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب الاعتذار الناضج تحررًا من وهم الكمال الزائف ومن الخوف من خسارة الصورة الاجتماعية؛ وتلك خلاصة الفروسية والزهد معًا في الحياة العلائقية. والاعتذار الصادق يُقدَّم دون كلمة «ولكن» التي تنسف الاعتراف عبر تحميل الضحية شطرًا من اللوم، ويُمنح الطرف الآخر حق اختيار وقت استجابته دون إلحاح أو غضب إذا لم يتقبّل الاعتذار فورًا.',
        bodyEn:
          'Mature apology requires letting go of defensive perfectionism and ego protection—uniting chivalry with humble restraint. A sincere apology drops the erasing "but" that shifts blame back onto the injured party, and respects the other person’s freedom to take time before responding without pressuring them into instant warmth.',
        bulletsAr: [
          'تسمية الفعل الخاطئ وأثره بوضوح دون تبرير أو تقليل من حجم الألم.',
          'تقديم خطوة عملية ملموسة لإصلاح الضرر أو منع تكراره بدلًا من الاكتفاء بالعاطفة.',
          'احترام حق المتضرر في الصمت أو التمهّل وعدم معاقبته على عدم قبوله السريع.',
        ],
        bulletsEn: [
          'Naming the specific mistake and its impact plainly without minimizing the pain caused.',
          'Offering concrete repair or preventive change rather than relying purely on emotional expression.',
          'Respecting the injured party’s right to respond gradually without reacting angrily to hesitation.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الاعتذار دليل ضعف أو هزيمة يجرّئ الآخرين على استغلال الشخص.',
      'الظن بأن تكرار الاعتذار اللفظي دون تغيير السلوك الفعلي يُعد كافيًا لترميم العلاقة.',
    ],
    misconceptionsEn: [
      'Viewing sincere apology as weakness or humiliation that invites disrespect.',
      'Assuming repeated verbal apologies without behavioral change can sustain genuine trust.',
    ],
    faqsAr: [
      {
        q: 'ما الذي أفعلُه إذا اعتذرتُ بصدق ورفض الطرف الآخر قبول الاعتذار؟',
        a: 'أنت أديت مسؤوليتك الأخلاقية كاملة؛ احترم حقه في التريث أو الحدود، والتزم بالتغيير الفعلي والابتعاد عن الإلحاح أو استجداء الرضا.',
      },
      {
        q: 'هل يجب أن أعتذر عن أمور لم أرتكبها فقط لإرضاء الطرف الآخر وإنهاء الخلاف؟',
        a: 'لا؛ فالاعتذار الصادق يكون عما يخصّك من خطأ أو تقصير فعلي. الاعتذار الدائم عما لم تفعله يضعف الحدود الصحية ويزيّف حقيقة الخلاف.',
      },
    ],
    faqsEn: [
      {
        q: 'What should I do after offering a sincere apology that is not immediately accepted?',
        a: 'Honor your moral responsibility calmly: respect their pace and boundaries, follow through on genuine change, and avoid pressuring or resenting them for hesitating.',
      },
      {
        q: 'Should someone apologize for things they did not do merely to keep peace?',
        a: 'No. Honest apology owns real personal error or neglect; habitually taking false blame erodes healthy boundaries and distorts the underlying conflict.',
      },
    ],
    refIds: ['REF-P-048', 'REF-S-001', 'REF-T-004', 'REF-I-001'],
  },

  // 10. M08.B01.C01.S01.A10 — المصالحة [elevated]
  'M08.B01.C01.S01.A10': {
    articleId: 'M08.B01.C01.S01.A10',
    lastRevisedAt: PHASE36_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة السادسة والثلاثين (ختام الكتاب الأول من المجلد الثامن: العلاقات الإنسانية): صُنِّف بحساسية مرتفعة لضمان ألا يُفهم الإصلاح أو المصالحة باعتبارهما تسوية شكلية تُجبر المتضرر على التنازل عن حقه أو البقاء في علاقة خطرة. يعرض نموذج شنابل ونادلر للمصالحة القائمة على الاحتياجات ومعايير الوساطة المنصفة.',
    editorialNoteEn:
      'Phase 36 authoring (closing Volume 8, Book 1: Human Relationships): rated elevated sensitivity to ensure reconciliation is never confused with superficial appeasement or forced continuation of unsafe relationships. Synthesizes Shnabel and Nadler’s needs-based model alongside equitable mediation standards.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ يتطلب مراجعة شرعية وفقهية ونفسية واجتماعية بشرية مستقلة قبل أي نشر عام، ومطابقة الطبعات الورقية للمراجع الجزئية.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; requires independent human Sharia, juristic, psychological, and social reviews prior to any public release, plus print-edition collation of partially verified sources.',
    sections: [
      {
        key: 'quranic_fair_reconciliation',
        headingAr: 'الإصلاح المنصف في القرآن الكريم وضوابطه الأخلاقية',
        headingEn: 'Fair Reconciliation and Ethical Safeguards in the Quran',
        epistemicTag: 'Q',
        bodyAr:
          'لا يدعو القرآن الكريم إلى «صلح شكلي» يطوي الظلم تحت السجاد، بل يشترط العدل والإنصاف صراحةً حين يقول تعالى: ﴿فَأَصْلِحُوا بَيْنَهُمَا بِالْعَدْلِ وَأَقْسِطُوا إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ ۝ إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ﴾ (سورة الحجرات: 9–10). فالجمع بين الأخوّة والقسط يعني أن المودة لا تقوم على إخفاء المظلمة أو إسكات الطرف الأضعف، بل على تثبيت الحقوق وصيانة الكرامة. ومن المنظور المقاصدي عند الشاطبي، فإن أي وساطة أو مصالحة تُعرّض أحد الأطراف لاستمرار التهديد أو الإكراه أو العنف تفقد مشروعيتها الأخلاقية؛ إذ يسبق حفظ الأمان والنفس كل مسعى للتآلف الشكلي.',
        bodyEn:
          'The Quran never endorses cosmetic peacemaking that buries injustice; instead, it pairs reconciliation explicitly with justice and equity: make peace between contesting parties with justice and act equitably, for God loves those who uphold fairness, while honoring brotherhood (Surah al-Hujurat, 49:9–10). Uniting solidarity with equity means lasting peace cannot rest on silencing the weaker side. Through al-Shatibi’s higher-objectives lens, any mediation or reconciliation attempt exposing a party to ongoing threats, coercion, or violence forfeits moral legitimacy because protecting life and dignity precedes every effort toward reunion.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'needs_based_reconciliation',
        headingAr: 'نموذج المصالحة القائم على الاحتياجات وشروط الوساطة العادلة',
        headingEn: 'Needs-Based Reconciliation and Fair Mediation Conditions',
        epistemicTag: 'P',
        bodyAr:
          'يوضّح النموذج القائم على الاحتياجات الذي طوّره شنابل ونادلر أن الصراع يهدّد موردين نفسيين مختلفين لدى الطرفين: إذ يعاني المتضرر أساسًا من تهديد شعوره بالقوة والكرامة والقدرة على التحكم في مصيره، مما يجعل حاجته الأولى هي التمكين والإنصاف والاعتراف بحقه، في حين يشعر المخطئ بتهديد صورته الأخلاقية فيسعى لاستعادة القبول بعد الإقرار الصادق بالخطأ. وتؤكد دراسات الوساطة الأسرية والاجتماعية، مثل مراجعة إيمري وسبارا وغروفر، أن الحوار التوفيقي لا يصلح إلا عند تكافؤ القدرة على التفاوض وخلو الجلسة من الخوف والتهديد، وإلا تحوّلت المصالحة إلى أداة ضغط غير عادلة.',
        bodyEn:
          'Shnabel and Nadler’s needs-based model demonstrates that conflict threatens distinct psychological resources for each side: harmed parties experience threats to agency, power, and dignity—calling primarily for empowerment, fairness, and clear acknowledgment—whereas offending parties face threats to moral standing, seeking renewed acceptance only after genuine accountability. Likewise, mediation research reviewed by Emery, Sbarra, and Grover confirms that conciliatory dialogue works equitably only when safety and balanced negotiating capacity exist; otherwise, mediation risks becoming an instrument of unfair pressure.',
        citationIds: ['REF-P-049', 'REF-P-044'],
      },
      {
        key: 'safe_reconciliation_practice',
        headingAr: 'مسار رأب الصدع الآمن ومتى تكون المصالحة غير مناسبة',
        headingEn: 'Safe Steps to Repair Relationships and When Reconciliation Is Unwise',
        epistemicTag: 'I',
        bodyAr:
          'يتجلّى تكامل العلاقات الإنسانية في القدرة على الجمع بين الحرص على وصل القلوب وبين الشجاعة في الاعتراف بحدود الإصلاح. ففي الخلافات الاعتيادية بين الأقران والزملاء والأقارب، يسير الإصلاح الرشيد عبر التوقف عن التصعيد، والاستماع المنصف لكل رواية، وتحديد الخطأ والالتزامات القادمة بوضوح، ومتابعة التنفيذ الفعلي. أما حين يغيب الأمان، أو يستمر التلاعب والإنكار والعنف، أو تنعدم الإرادة الحرة لأحد الطرفين، فإن المصالحة المباشرة تصبح غير مناسبة، ويكون المسار الأرحم هو الحماية الرسمية والفصل الآمن وحفظ الكرامة دون تأثيم.',
        bodyEn:
          'Healthy human relationships unite eagerness to mend bonds with honesty about the limits of repair. For ordinary disputes among friends, colleagues, or relatives, sound reconciliation proceeds through de-escalation, fair listening to each account, naming clear wrongs and future commitments, and tracking follow-through. Whenever safety is absent, denial and coercion persist, or one side lacks genuine freedom to decline, direct reconciliation is inappropriate; the wiser and more merciful path is formal protection, safe separation, and dignified boundaries free of blame.',
        bulletsAr: [
          'التأكد المسبق من خلو الموقف من التهديد أو الإكراه أو اختلال القوة الخطر قبل أي لقاء تصالحي.',
          'تمكين الطرف المتضرر من عرض أثر الخلاف بحرية دون مقاطعة أو مطالبة مبكرة بـ«تجاوز الماضي».',
          'تثبيت التزامات عملية واضحة ومحددة زمنيًا بدلًا من الاكتفاء بالمصافحة العاطفية المؤقتة.',
        ],
        bulletsEn: [
          'Confirming the absence of threats, coercion, or dangerous power imbalances before scheduling any joint meeting.',
          'Empowering the harmed person to articulate impact freely without premature pressure to "move on."',
          'Setting concrete, time-bound behavioral commitments rather than relying solely on emotional handshakes.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار رفض المصالحة مع شخص يرفض التوقف عن الإيذاء دليلًا على العناد أو ضعف الخلق.',
      'الاكتفاء بالمجالسة الودية وطمس الحقوق باعتباره إصلاحًا ناجحًا ودائمًا.',
    ],
    misconceptionsEn: [
      'Treating refusal to reconcile with someone who continues causing harm as stubbornness or poor character.',
      'Equating a forced polite truce that buries unaddressed injustice with authentic, lasting reconciliation.',
    ],
    faqsAr: [
      {
        q: 'ما الفارق بين التسامح الفردي والمصالحة الثنائية؟',
        a: 'التسامح قرار داخلي يتخذه المتضرر لتحرير نفسه من الضغينة، أما المصالحة فعملية ثنائية تشترط إقرارًا صادقًا بالخطأ وتوقفًا للأذى وتوافقًا حرًا من الطرفين.',
      },
      {
        q: 'كيف يوازن الوسيط بين الحياد والإنصاف؟',
        a: 'لا يعني الحياد المساواة بين الظالم والمظلوم أو تجاهل الوقائع؛ بل يعني الاستماع العادل مع التزام الحق ومنع الإكراه وإيقاف الوساطة فور ظهور خطر أو عنف.',
      },
    ],
    faqsEn: [
      {
        q: 'What distinguishes personal forgiveness from mutual reconciliation?',
        a: 'Forgiveness is an internal choice made by the injured person to release bitterness; reconciliation is a mutual process requiring honest accountability, ceased harm, and voluntary agreement from both sides.',
      },
      {
        q: 'How does a fair mediator balance impartiality with justice?',
        a: 'Impartiality never flattens harm into false equivalence. It means listening fairly while upholding truth, rejecting coercion, and halting mediation immediately if danger or abuse appears.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-049', 'REF-P-044', 'REF-I-001'],
  },
};
