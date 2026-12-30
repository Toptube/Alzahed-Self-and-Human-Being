import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 39 (v39.0.0) — Batch 2B Re-authoring: M01.B02.C01 remaining (5: A02, A04, A05, A06, A07)
 * Flexible encyclopedic quality standard: sized by epistemic role and depth.
 */

const PHASE39_DATE = '2026-12-28';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية ب من المرحلة التاسعة والثلاثين وفق معيار الجودة الموسوعي المرن (بنية مكيّفة مع طبيعة الموضوع، وربط مباشر للمراجع داخل المتن، دون حشو أو تكرار).';
const NOTE_EN =
  'Re-authored in Phase 39 Batch 2B (v39.0.0) under the flexible encyclopedic quality standard (topic-adapted structure, direct in-text citation binding, zero filler).';
const REV_AR =
  'اجتاز الفحص الآلي لمعيار الجودة المرن؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated v39.0.0 flexible quality checks; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V39_M01_B: Record<string, FullArticleContent> = {
  'M01.B02.C01.S01.A02': {
    articleId: 'M01.B02.C01.S01.A02',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'foundational',
      importanceAr: 'من أعمق المفاهيم التأسيسية التي تحكم نظر الموسوعة للخير الفطري والتفاعل مع البيئة والتربية.',
      importanceEn: 'Core foundational entry framing innate moral disposition alongside environmental shaping and education.',
      scopeAr: 'الدلالة القرآنية واللغوية للفطرة، اختلاف العلماء في تفاصيلها، مقارنتها بالاستعدادات التطورية الفطرية، ومخاطر الحتمية.',
      scopeEn: 'Quranic and lexical meaning of fitrah, classical interpretive nuances, comparison with innate predispositions, avoiding determinism.',
      targetMinWords: 900,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مفهوم مركزي تأسيسي يستدعي فصلًا واضحًا بين النص الشرعي والفهم التراثي والاستعدادات النفسية الفطرية.',
      sizeRationaleEn: 'Foundational concept requiring crisp separation among scripture, heritage exegesis, and empirical predispositions.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الفطرة بوصفها استعدادًا حيًّا لا قالبًا جامدًا',
        headingEn: 'Fitrah as a Living Predisposition Rather Than a Rigid Mold',
        epistemicTag: 'I',
        bodyAr:
          'يتكرر في الثقافة الإسلامية الاحتجاج بمفهوم «الفطرة» عند تفسير السلوك الأخلاقي أو النفسي، غير أن هذا المصطلح يتعرض أحيانًا لخطأين متقابلين: إما اختزاله في تفاؤل ساذج ينكر أثر التربية والبيئة والصدمات في انحراف الإنسان أو معاناته، وإما توظيفه سلاحًا أيديولوجيًا لوصم كل مخالف أو مريض نفسي بأنه «خارج عن الفطرة» دون تمييز أو رحمة. وتتناول هذه المقالة الفطرة باعتبارها الاستعداد الأصيل للتوجه نحو الحق والخير والمعنى والاعتدال، مع بيان أنها قابلية تحتاج إلى رعاية وعلم وحماية، ولا تغني عن الإرادة أو البحث في العوامل البيولوجية والاجتماعية التي تؤثر في نمو الشخصية.',
        bodyEn:
          'Public Islamic discourse frequently invokes fitrah to explain moral and psychological conduct, yet the concept often suffers two distortions: either a naive optimism ignoring how upbringing, environment, and trauma derail growth, or a blunt label condemning anyone struggling or differing as "against fitrah" without empathy or nuance. This entry frames fitrah as humanity’s original orientation toward truth, fairness, meaning, and balance—a living capacity requiring nourishment, knowledge, and protection rather than a fixed guarantee eliminating agency, biological vulnerability, or social influence.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'الدلالة القرآنية والحديثية للفطرة ومواطن فهم العلماء',
        headingEn: 'Quranic, Hadith, and Classical Exegetical Perspectives',
        epistemicTag: 'Q',
        bodyAr:
          'يرد أصل الفطرة في سورة الروم في قوله تعالى عن فطرة الله التي فطر الناس عليها، مقترنًا بإقامة الوجه للدين القيم واتساقه مع أصل الخلق الإنساني. وفي السنة النبوية الصحيحة يرد الحديث المتفق عليه بأن كل مولود يولد على الفطرة ثم يوجّهه والداه ومحيطه إلى معتقدات وبيئات مختلفة. وقد توسع المفسرون والأئمة في تحليل معنى الفطرة مع فروق منهجية معروفة؛ فذهب طائفة إلى أنها أصل التوحيد والمعرفة الأولية بالخالق واستعداد قبول الحق، ورأى آخرون كابن كثير وابن تيمية في تقريراتهما التفسيرية والعقدية أنها السليقة القابلة للإيمان والعدل متى سلمت من العوارض والمؤثرات المفسدة، وبيّن الراغب الأصفهاني في المفردات أن الفطر أصلًا يدل على الإيجاد والابتداء على هيئة مخصوصة. ومن الأمانة المنهجية عرض هذا التنوع في التفسير بدل الادّعاء بوجود تعريف مدرسي واحد مقفول، وتجنب تحويل لفظ الفطرة إلى حجة لإسقاط الرعاية الطبية أو النفسية عمّن يعاني اضطرابًا عصبيًا أو وجدانيًا.',
        bodyEn:
          'The Quran introduces fitrah in Surah al-Rum in connection with the innate constitution upon which God created humanity, aligned with upright devotion and moral coherence. Authentic Hadith in Sahih al-Bukhari and Sahih Muslim states that every newborn arrives upon fitrah before parents and surroundings shape formal beliefs and habits. Classical scholars offered complementary nuances rather than a single rigid slogan: many identified fitrah with receptivity to monotheism and truth; exegetes such as Ibn Kathir highlighted sound disposition ready for goodness unless deflected by corrupting influences; and al-Raghib al-Isfahani traced the root lexically to origination in a purposeful form. Intellectual honesty preserves this classical range and firmly refuses to weaponize fitrah to deny medical or psychological care to someone coping with neurodevelopmental or mood disorders.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002', 'REF-T-010'],
      },
      {
        key: 'psychology',
        headingAr: 'المقابلة المنهجية مع الاستعدادات الفطرية في علم النفس',
        headingEn: 'Careful Dialogue With Innate Predispositions in Psychology',
        epistemicTag: 'P',
        bodyAr:
          'لا يدرس علم النفس التجريبي لفظ الفطرة بوصفه مفهومًا لاهوتيًا، إذ يخرج ذلك عن نطاق القياس المخبري، لكنه يبحث في الاستعدادات التطورية والمعرفية والأخلاقية المبكرة التي تظهر في الإنسان قبل اكتمال التنشئة المدرسية. وتشير الأدبيات المحكّمة في علم النفس التنموي والمعرفي، مثل أعمال إيسنك وكين وما يعرضه باوميستر وليري حول الحاجة الفطرية للانتماء، وكذلك أبحاث ريان وديسي حول الحاجات النفسية الأساسية للاستقلال والكفاءة والترابط، إلى أن الإنسان لا يولد صفحة بيضاء خالصة تتشكل آليًا من الخارج فقط، بل يحمل أنظمة إدراكية وميولًا اجتماعية وتعلقية مبكرة تتفاعل باستمرار مع البيئة واللغة والثقافة. كما توضح دراسات السمات الخمس للشخصية لدى ماكراي وكوستا وجود استعدادات مزاجية متمايزة بين الأفراد منذ سن مبكرة دون أن تتحول تلك الميول إلى قدر أخلاقي لا يُغيَّر. ومن الأمانة العلمية التنبيه الصريح إلى أن هذا التشابه العام في رفض فرضية الصفحة البيضاء لا يثبت برهانًا تجريبيًا للمفهوم العقدي للفطرة، بل يتيح حوارًا نقديًا يجمع بين احترام الطبيعة المشتركة ومراعاة الفروق الفردية وأثر التربية والخبرة.',
        bodyEn:
          'Empirical psychology does not measure fitrah as a theological construct, which lies outside laboratory instrumentation. Instead, developmental and cognitive research investigates early predispositions present prior to formal schooling. Major syntheses—including Eysenck and Keane on cognitive architecture, Baumeister and Leary on innate belonging motivation, and Ryan and Deci on core psychological needs—reject the notion that infants begin as completely blank slates shaped purely from outside. Humans carry early perceptual systems, attachment readiness, and prosocial capacities that continuously interact with language, culture, and caregiving. Personality research such as McCrae and Costa’s Five-Factor framework likewise identifies stable temperamental tendencies early in life without treating them as inescapable moral destiny. Scholarly integrity forbids claiming laboratory evidence proves a revealed concept; rather, rejecting extreme blank-slate dogma opens constructive dialogue uniting shared human orientation with individual differences and lived upbringing.',
        citationIds: ['REF-P-004', 'REF-P-054', 'REF-P-065', 'REF-P-086'],
      },
      {
        key: 'practice',
        headingAr: 'رعاية الفطرة في التربية وحوار النفس دون وصم',
        headingEn: 'Nurturing Healthy Disposition Without Stigma',
        epistemicTag: 'I',
        bodyAr:
          'تتجلى الرعاية العملية للاستعداد الإنساني السليم في توفير بيئة أمينة تحترم الصدق والرحمة والعدل منذ الصغر، لأن الاستعداد للخير يزدهر بالتعليم والقدوة والرفقة الصالحة ويضعف بالإهمال أو القسوة أو التناقض. وفي الوقت نفسه، يجب على المربي والمعالج والمصلح الاجتماعي أن يتحلى بوعي عميق بالفروق بين ما هو سلوك منحرف مكتسب يحتاج تقويمًا رحيمًا، وبين ما هو اضطراب نمائي أو صدمة أو ألم نفسي يستدعي علاجًا طبيًا وتفهمًا إنسانيًا. أما في حياة الراشد، فإن العودة الهادئة إلى «ميزان الفطرة» تعني مراجعة الصدق الداخلي وتنقية الضمير من التبرير والكِبر، والإنصات إلى ألم النفس عند التعدي على الحقوق أو الانفصال عن المعنى، مع الاستعانة المستمرة بالعلم والخبرة والصحبة الناصحة.',
        bodyEn:
          'Practically nurturing sound human disposition means cultivating environments marked by honesty, fairness, and mercy from childhood onward, because readiness for goodness flourishes through modeling and trustworthy companionship yet erodes under neglect, cruelty, or hypocrisy. At the same time, parents, educators, and counselors must distinguish acquired misbehavior needing compassionate guidance from neurodevelopmental differences, trauma responses, or clinical distress requiring qualified care rather than blame. For adults, returning to inner balance means auditing conscience honestly, loosening rationalization and arrogance, listening to the quiet discomfort triggered by unfairness or loss of meaning, and combining self-reflection with sound knowledge and wise counsel.',
        citationIds: ['REF-I-001', 'REF-P-086'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الإنسان يولد على الفطرة يعني استحالة تأثره بالتربية أو الصدمات أو الأمراض النفسية.',
      'استخدام وصف «ضد الفطرة» لإصدار أحكام قاسية أو رفض علاج اضطرابات نفسية معقدة.',
      'الزعم بأن علم النفس التجريبي قد أثبت مخبريًا المفهوم الغيبي الكامل للفطرة.',
    ],
    misconceptionsEn: [
      'Assuming innate fitrah prevents upbringing, trauma, or mental illness from shaping conduct and well-being.',
      'Using "against fitrah" as a blunt stigma to dismiss complex clinical or emotional struggles.',
      'Claiming empirical psychology has experimentally proven the complete theological meaning of fitrah.',
    ],
    faqsAr: [
      {
        q: 'هل تتطابق الفطرة مع ما يسمى الغريزة في علم النفس؟',
        a: 'لا؛ الغريزة تشير عادة إلى دوافع بيولوجية وبقائية تلقائية، بينما الفطرة في الاستعمال الإسلامي أوسع إذ تشمل الاستعداد الأخلاقي والمعرفي والروحي للتمييز والتوجه نحو الحق والخير.',
      },
    ],
    faqsEn: [
      {
        q: 'Is fitrah identical to biological instinct in psychology?',
        a: 'No. Instinct usually denotes automatic biological survival drives, whereas fitrah in Islamic thought is broader, encompassing moral, cognitive, and spiritual receptivity toward truth and fairness.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-P-054', 'REF-P-065', 'REF-P-086', 'REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002', 'REF-T-010'],
  },

  'M01.B02.C01.S01.A04': {
    articleId: 'M01.B02.C01.S01.A04',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يعالج محور الإرادة والاختيار الذي يرتكز عليه التكليف الأخلاقي والعلاج السلوكي وتغيير العادات.',
      importanceEn: 'Addresses human agency and choice underlying both moral accountability and behavioral change.',
      scopeAr: 'مراتب الإرادة، حرية الاختيار الواقعية، أثر العادات والبيئة والضغوط في تضييق الاختيار، ومسؤولية التصحيح.',
      scopeEn: 'Dimensions of will, bounded choice, influence of habits, stress, and neurobiology, and accountable self-regulation.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يربط الفلسفة الإسلامية بتكوين العادات والكفاءة الذاتية دون الوقوع في الجبرية أو الوهم المطلق.',
      sizeRationaleEn: 'Major entry connecting agency with habit science and self-efficacy without fatalism or naive omnipotence.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'بين وهم الحرية المطلقة وخطر الاستسلام للجبرية',
        headingEn: 'Between Absolute Autonomy Illusions and Fatalism',
        epistemicTag: 'I',
        bodyAr:
          'يتأرجح فهم الناس لقدرتهم على التغيير بين تطرفين متقابلين: خطاب مبالغ فيه يوهم الفرد بأنه يسيطر على كل مشاعره وظروفه بمجرد «قرار قوي» فينهار بالذنب كلما تعثر، وخطاب انهزامي يرد كل خطأ أو عادة مؤذية إلى الجينات أو الطفولة أو «طبيعتي هكذا» فيُغلق باب الإصلاح تمامًا. وتعرض هذه المقالة الإرادة الإنسانية بوصفها قدرة حقيقية لكنها محدودة ومشروطة بالعقل والعلم والصحة والظروف، تتفاوت قوتها بحسب التدرج والممارسة والبيئة، ومن ثم تقوم المسؤولية على قدر الوسع الفعلي لا على مثالية مستحيلة.',
        bodyEn:
          'People commonly oscillate between two flawed stories about change: inflated willpower rhetoric insisting anyone can master every emotion and circumstance instantly—breeding crushing shame after setbacks—and fatalistic resignation blaming genetics, childhood, or fixed temperament for every harmful habit. This entry frames human will as genuine yet bounded agency shaped by capacity, knowledge, health, and context, strengthened gradually through habits and supportive conditions rather than sheer overnight force.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'الاختيار والمسؤولية والوسع في القرآن والسنة',
        headingEn: 'Choice, Accountability, and Capacity in Scripture',
        epistemicTag: 'Q',
        bodyAr:
          'يثبت القرآن الكريم إرادة الإنسان واختياره كأساس للمسؤولية الأخلاقية، ويقرن ذلك برحمة واضحة تمنع التكليف بما لا يطاق؛ إذ يقول الله تعالى إن الإنسان مخيّر في سلوك طريق الشكر أو الكفر، وأن كل نفس رهينة بما كسبت، ثم يؤكد في موضع آخر أن الله لا يكلف نفسًا إلا وسعها. وتوضح السنة النبوية الصحيحة هذا الميزان الدقيق في حديث «إنما الأعمال بالنيات» وفي رفع القلم عن الصغير والنائم وفاقد العقل، مما يرسخ قاعدة أن المسؤولية تسير جنبًا إلى جنب مع الوعي والاستطاعة. كما نبّه علماء السلوك الإسلامي كالمحاسبي وابن القيم إلى تفاوت مراتب القصد من خاطر عابر إلى همّ ثم عزم ثم فعل، مؤكدين أن معالجة الخاطر في أوله أيسر كثيرًا من محاربة عادة راسخة استحكمت بالزمن والتكرار.',
        bodyEn:
          'Quranic teaching grounds accountability in genuine human choice while firmly anchoring obligation in mercy and real capacity: people are presented clear paths of gratitude or denial and answer for what they earn, yet no soul is burdened beyond its capacity. Authentic Hadith echoes that calibrated justice by centering deeds on intention and lifting accountability where awareness or mental capacity is absent—in childhood, sleep, or severe cognitive loss. Classical behavioral thinkers such as al-Muhasibi and Ibn al-Qayyim traced motivation across stages from fleeting thought to intention, resolve, and repeated action, noting how redirecting a nascent thought is far easier than dismantling an entrenched habit.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-002', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'الإرادة والضبط الذاتي وتكوين العادات في علم النفس',
        headingEn: 'Willpower, Self-Control, and Habit Science',
        epistemicTag: 'P',
        bodyAr:
          'توضح البحوث النفسية المحكّمة أن الاعتماد على «قوة الإرادة المجردة» في لحظة المغالبة هو أضعف استراتيجيات التغيير وأكثرها عرضة للانهيار تحت الإجهاد. فمراجعة وود ونيل حول العادات وواجهة العادة والهدف تبيّن أن جزءًا كبيرًا من السلوك اليومي يُدار آليًا عبر اقتران المثير البيئي بالاستجابة المتكررة، ما يعني أن تعديل البيئة وإزالة المثيرات المؤذية أكثر فعالية بكثير من تكرار الوعود اللفظية. كما تبرز أبحاث باوميستر وزملائه حول الضبط الذاتي أن التنظيم الواعي طاقة قابلة للإرهاق والإنماء بالتدريب المتدرج والتخطيط المسبق، وإن كانت التفاصيل الدقيقة لنموذج الاستنزاف موضع نقاش وتعديل علمي حديث. ومن زاوية الإيمان بالقدرة، تؤكد نظرية الكفاءة الذاتية لألبرت باندورا أن ثقة الإنسان الواقعية في قدرته على تنفيذ خطوة محددة تُبنى من أربع مصادر ملموسة: خبرات الإتقان الصغيرة المتكررة، ورؤية نماذج مشابهة نجحت بالتدرج، والتشجيع الصادق غير المبالغ، وتنظيم التوتر الجسدي المصاحب للتحدي.',
        bodyEn:
          'Peer-reviewed psychology demonstrates that relying solely on raw willpower during moments of temptation is the most fragile strategy for change. Wood and Neal’s landmark analysis of the habit-goal interface shows that much everyday behavior executes automatically through context-cue associations, making environmental redesign and cue management far more durable than repeated vows. Baumeister and colleagues highlighted how deliberate self-control feels strained under prolonged fatigue and grows through structured practice—though subsequent debates have refined the precise limits of depletion models. Meanwhile, Bandura’s foundational theory of self-efficacy proves that realistic confidence to execute change builds through concrete mastery steps, relatable modeling, honest encouragement, and regulating physiological stress rather than empty slogans.',
        citationIds: ['REF-P-055', 'REF-P-085', 'REF-P-087'],
      },
      {
        key: 'practice',
        headingAr: 'بناء الإرادة المتدرجة في الواقع اليومي',
        headingEn: 'Building Gradual, Resilient Agency in Daily Life',
        epistemicTag: 'I',
        bodyAr:
          'يتقوى الاختيار الواعي بخطوات بسيطة قابلة للاستمرار لا بهبات حماس مؤقتة: تقسيم الهدف الكبير إلى عادة يومية صغيرة يسهل إنجازها حتى في أيام الإرهاق، وتهيئة المكان والوقت لتسهيل الخير وتصعيب الخطأ بدل اختبار الصبر بلا جدوى، واستخدام قاعدة النية المسبقة «إذا واجهتُ الموقف كذا فسأفعل كذا»، وتوثيق الإنجاز الصغير بدل جلد الذات عند الهفوة. وعندما يتعلق العجز عن التوقف بإدمان كيميائي أو سلوكي قهري أو باكتئاب شديد، لا يُختزل العلاج في لوم الإرادة بل يُعترف بأثر الخلل العصبي والنفسي ويُطلب الدعم الطبي والعلاجي المتخصص لتوسيع هامش الاختيار الحر مجددًا.',
        bodyEn:
          'Resilient agency grows through steady, repeatable design rather than dramatic bursts of enthusiasm: shrinking large goals into small daily practices achievable even when tired, rearranging rooms, schedules, and devices to make constructive actions effortless and harmful triggers harder to access, preparing plain if-then implementation plans, and recording small wins instead of spiraling into self-punishment after a slip. Whenever someone faces chemical addiction, severe compulsion, or major depression, blaming weak willpower fails both ethics and science; medical and psychological treatment restores cognitive bandwidth so genuine choice can function again.',
        citationIds: ['REF-I-001', 'REF-P-085'],
      },
    ],
    misconceptionsAr: [
      'ظن أن الشخص القوي لا يحتاج لتغيير بيئته ويكفيه العزم الداخلي وحده.',
      'تبرير الاستمرار في الإضرار بالنفس أو الآخرين بحجة الوراثة أو ضغوط الطفولة.',
      'الخلط بين المرض النفسي القهري وبين ضعف الإرادة الأخلاقية المتعمد.',
    ],
    misconceptionsEn: [
      'Thinking truly strong people need no environmental cues and rely solely on raw determination.',
      'Excusing ongoing harm to oneself or others by appealing exclusively to genetics or childhood.',
      'Equating clinical compulsion or severe depression with deliberate moral laziness.',
    ],
    faqsAr: [
      {
        q: 'لماذا تفشل قرارات التغيير الكبيرة غالبًا بعد أسابيع قليلة؟',
        a: 'لأنها تعتمد على الحماس المؤقت بدل بناء عادات صغيرة متكررة، ولا تعالج المثيرات البيئية أو الإرهاق الجسدي، فتنهار بمجرد عودة ضغط الروتين اليومي.',
      },
    ],
    faqsEn: [
      {
        q: 'Why do dramatic self-improvement resolutions often collapse within weeks?',
        a: 'Because they depend on transient enthusiasm rather than small repeatable cues, failing to reshape environments or manage fatigue once daily pressures return.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-055', 'REF-P-085', 'REF-P-087', 'REF-Q-001', 'REF-S-001', 'REF-T-002', 'REF-T-008'],
  },

  'M01.B02.C01.S01.A05': {
    articleId: 'M01.B02.C01.S01.A05',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسي العلاقة المتوازنة بين المسؤولية الأخلاقية والحدود الصحية للضمير لتفادي الفوضى وجلد الذات.',
      importanceEn: 'Clarifies how moral responsibility harmonizes with bounded freedom rather than chaos or crushing guilt.',
      scopeAr: 'مفهوم التكليف بوصفه تشريفًا، الحرية المسؤولة مقابل العبث، الفروق بين الذنب البنّاء والخجل السام، وضوابط العذر.',
      scopeEn: 'Obligation as dignified stewardship, bounded freedom, constructive guilt vs toxic shame, and valid moral/medical excuses.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي متفرع من مدخل الإرادة، يركز على الصلة الدقيقة بين الحرية والتكليف دون تكرار عموميات المدخل السابق.',
      sizeRationaleEn: 'Focused subtopic building directly on agency to unpack responsibility and legitimate excuse without overlap.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'التكليف بين صورة العبء وصورة التشريف',
        headingEn: 'Moral Responsibility Between Perceived Burden and Honor',
        epistemicTag: 'I',
        bodyAr:
          'يتصور كثيرون أن «الحرية» تعني غياب كل قيد أو واجب، وأن «التكليف» مرادف للقهر والكبت والضغط النفسي. غير أن الخبرة الإنسانية الواقعية تثبت أن الحرية الخالية من المعايير تتحول سريعًا إلى فوضى وتيه واستبداد الأقوى بالأضعف، كما أن الواجب المقترن بالإكراه المهين يولّد النفاق والانفجار. فالتكليف الناضج يعني أن الإنسان مؤتمن على نفسه وعلى من حوله، وأن حريته تُزهر داخل إطار يحفظ الحقوق والرحمة والمعنى لا خارجها.',
        bodyEn:
          'Popular culture often treats freedom as the total absence of obligation and views moral duty solely as oppressive constraint. Lived reality shows the opposite: unbounded freedom collapses into disorientation and rule by the strongest, while duty stripped of dignity breeds resentment and hypocrisy. Mature responsibility means being entrusted with care for oneself and others—freedom flourishes inside an ethical frame protecting rights, mercy, and coherent purpose rather than outside it.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'الأمانة ومناطق العذر في المنهج الشرعي',
        headingEn: 'Trusteeship and Legitimate Excuse in Sharia Ethics',
        epistemicTag: 'Q',
        bodyAr:
          'يصور القرآن الكريم التكليف في سورة الأحزاب بوصفه أمانة عظيمة ربطت بين الإرادة والكرامة، ويجعله في سورة البقرة محكومًا بقواعد التيسير وعدم الإحراج: فلا يُحمَّل الإنسان فوق طاقته، وتُقدَّر الضرورات بقدرها. وتقرّ السنة النبوية الصحيحة بأن المشقة الشديدة تجلب التيسير وأن المريض ومن فَقَد تمييزه خارج دائرة اللوم العادي، مما يحمي الضمير من القسوة الظالمة. وبذلك يجتمع في التشريع الإسلامي حفظ الحق العام مع أقصى درجات العدل تجاه الضعف الإنساني الواقعي.',
        bodyEn:
          'Surah al-Ahzab depicts moral responsibility as a profound trust linking agency with honor, while Surah al-Baqarah frames every obligation within ease and realistic capacity rather than crushing hardship. Authentic Prophetic tradition affirms relief under acute difficulty and lifts blame from those lacking awareness or control due to illness or immaturity. Islamic ethics thus pairs steady commitment to public justice with remarkable fairness toward genuine human limitation.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009'],
      },
      {
        key: 'psychology',
        headingAr: 'الذنب البنّاء مقابل الخجل السام والضغوط القهرية',
        headingEn: 'Constructive Guilt Versus Toxic Shame in Research',
        epistemicTag: 'P',
        bodyAr:
          'تسهم أبحاث الانفعالات الأخلاقية، خاصة مراجعة تانغني وستويغ وماشيك، في تفكيك أثر الشعور بالمسؤولية على الصحة النفسية. إذ تميز هذه الدراسات بدقة بين «الذنب البنّاء» الذي يركز على فعل محدد قابل للاعتذار وجبر الضرر فيدفع إلى النمو الأخلاقي، وبين «الخجل المؤذي» الذي يحكم على الذات كلها بالفساد الدائم فيقود إلى العزلة والإنكار أو الغضب الدفاعي. وتبيّن نظرية تقرير المصير لرايان وديسي أن التزام الإنسان بقيم يتبناها عن قناعة داخلية يرتبط بصحة نفسية واستمرارية أعلى بكثير من الامتثال القهري القائم على التهديد أو إذلال الكرامة.',
        bodyEn:
          'Research on moral emotions—notably Tangney, Stuewig, and Mashek’s landmark review—clarifies how responsibility shapes psychological health. The authors sharply distinguish action-focused guilt ("I made a harmful choice I can repair") from identity-focused shame ("I am permanently defective"), showing that constructive guilt motivates empathy and reparation whereas chronic shame fuels withdrawal, denial, or defensive anger. Self-determination theory by Ryan and Deci likewise finds that internally endorsed commitments sustain healthier well-being and endurance than compliance driven purely by humiliation or fear.',
        citationIds: ['REF-P-070', 'REF-P-054'],
      },
      {
        key: 'practice',
        headingAr: 'ممارسة الحرية المسؤولة دون جلد للذات',
        headingEn: 'Practicing Responsible Freedom Without Self-Flagellation',
        epistemicTag: 'I',
        bodyAr:
          'ترجمة التكليف في الحياة اليومية تتطلب ثلاث مهارات واضحة: الوفاء بالالتزامات الصغيرة المعلنة وتجنب الوعود الفضفاضة التي ترهق الصدق، وتصحيح الخطأ بمسؤولية هادئة تحاسب الفعل ولا تسحق الهوية، وإعطاء النفس والأهل والمخالف مساحة للتعلم والنمو ضمن حدود تحمي السلامة والحقوق. وكلما تعلّم الفرد التمييز بين «الواجب المستطاع» و«المثالية الخانقة» استعاد حريته الواعية وقدرته على العطاء بلا مرارة أو خوف.',
        bodyEn:
          'Living out responsible freedom rests on three clear habits: honoring small stated commitments rather than making inflated promises that erode integrity, addressing errors calmly by focusing on specific actions rather than condemning entire identity, and granting oneself and others space to grow inside safe ethical boundaries. Separating doable duty from suffocating perfectionism restores calm agency and sustainable generosity.',
        citationIds: ['REF-I-001', 'REF-P-070'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد أن غياب الضوابط والقيم هو الشرط الوحيد للحرية النفسية.',
      'استعمال خطاب التكليف لإخافة المريض النفسي أو تحميله ما يعجز عنه بدنيًا وعصبيًا.',
    ],
    misconceptionsEn: [
      'Believing the absence of ethical boundaries is the sole condition for psychological freedom.',
      'Using moral-duty language to frighten or blame individuals facing genuine clinical incapacity.',
    ],
    faqsAr: [
      {
        q: 'كيف أفرّق بين محاسبة النفس الصحية وبين جلد الذات المرضي؟',
        a: 'المحاسبة الصحية واضحة ومحددة الزمن وتنتهي بخطة إصلاح أو اعتذار وأمل، أما جلد الذات المرضي فيدور في حلقة من اليأس والتحقير الدائم للذات دون نتيجة عملية.',
      },
    ],
    faqsEn: [
      {
        q: 'How do I separate healthy accountability from harmful self-punishment?',
        a: 'Healthy accountability focuses on a concrete action and leads to apology, repair, and hope; harmful self-punishment locks the person in endless global condemnation with no constructive step.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-054', 'REF-P-070', 'REF-Q-001', 'REF-S-001', 'REF-T-009'],
  },

  'M01.B02.C01.S01.A06': {
    articleId: 'M01.B02.C01.S01.A06',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يزيل الوهم الثقافي المتعلق بعار الضعف ويهيئ القارئ لطلب المساعدة الصادق وبناء القوة الواقعية.',
      importanceEn: 'Counters shame around vulnerability and opens space for grounded strength and help-seeking.',
      scopeAr: 'طبيعة الضعف البشري البدني والنفسي، القوة المنضبطة مقابل القسوة، التواضع والاعتماد الصحي، ومخاطر الكتمان.',
      scopeEn: 'Bodily and emotional vulnerability, disciplined strength vs cruelty, healthy interdependence, and risks of concealing distress.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي واضح النطاق يركز على التوازن بين الضعف الإنساني والقوة الحقيقية وتطبيقاته في طلب العون.',
      sizeRationaleEn: 'Scoped subtopic exploring the complementarity of human vulnerability and steady strength.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'إعادة تعريف القوة بعيدًا عن التظاهر والإنكار',
        headingEn: 'Redefining Strength Beyond Pretense and Denial',
        epistemicTag: 'I',
        bodyAr:
          'تزرع ثقافة المظهر والشراسة صورة مضللة تقول إن الإنسان «القوي» هو من لا يبكي ولا يتعب ولا يحتاج إلى أحد ولا يعترف بخوفه أو حزنه. وتقود هذه الصورة كثيرين إلى كتمان الألم حتى يتفاقم بصورة انهيار أو غضب أو أعراض جسدية مرهقة. في المقابل، يكشف الواقع البشري أن الضعف جزء أصيل من طبيعة الخلق لا فضيحة أخلاقية، وأن القوة الحقيقية ليست إنكار الهشاشة بل الاعتراف الصادق بها، وحسن إدارتها، والاستعانة بأهل الخبرة والثقة عند الحاجة دون تفريط في الكرامة أو الوقار.',
        bodyEn:
          'Performance-driven culture promotes a distorted portrait of strength: never crying, never tiring, never needing help, and never admitting fear or grief. That illusion drives many to conceal pain until it erupts as burnout, anger, or somatic strain. Human reality shows vulnerability is built into created nature rather than moral disgrace. True strength is not pretending to be invulnerable; it is acknowledging limits honestly, pacing oneself wisely, and seeking trustworthy support without surrendering dignity.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'الضعف البشري والتواضع في القرآن والسنة',
        headingEn: 'Human Frailty and Humility in Scripture',
        epistemicTag: 'Q',
        bodyAr:
          'يصف القرآن الكريم الإنسان بصراحة بالغة بأنه خُلِق ضعيفًا في سورة النساء، وأنه يمر بمراحل من ضعف الطفولة ثم قوة الشباب ثم ضعف الكبر والشيبة كما في سورة الروم، ويذكّر بأن هذا الضعف يُراد به توجيه الإنسان إلى التواضع والرحمة واللجوء إلى الله لا إلى السقوط في اليأس. أما السنة النبوية الصحيحة فتقدم نموذج القوي الرحيم: فالرسول صلى الله عليه وسلم بكى على فقد ولده وقال إن العين تدمع والقلب يحزن، كما بيّن أن الشديد ليس بالصُّرَعة وإنما من يملك نفسه عند الغضب، فربط القوة بالضبط والرحمة لا بالغلظة والجمود.',
        bodyEn:
          'The Quran speaks candidly about human frailty—declaring in Surah al-Nisa that humanity was created weak and charting in Surah al-Rum the natural arc from youthful frailty through strength toward aging weakness. That acknowledgment aims to awaken humility, mutual mercy, and reliance on God rather than despair. Authentic Prophetic conduct models compassionate strength: weeping openly at the loss of a child while grounding words in faith, and redefining true might not as overpowering others physically but as mastering oneself in anger.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'psychology',
        headingAr: 'المرونة النفسية والرحمة بالذات في مواجهة الهشاشة',
        headingEn: 'Resilience, Self-Compassion, and Navigating Vulnerability',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر مراجعة جورج بونانو حول الفقد والصدمة والمرونة الإنسانية أن أغلب البشر يمتلكون قدرات تكيفية متنوعة بعد الشدائد لا تلغي ألمهم الطبيعي، وأن المرونة لا تعني انعدام التأثر بل القدرة على الحفاظ على الوظائف الحيوية أو استعادتها بالتدريج مع الزمن والدعم. كما تؤكد أبحاث كريستين نيف في الرحمة بالذات أن قبول الضعف البشري المشترك يخفض حدة التوتر الدفاعي ويحسّن طلب المساعدة والتصحيح الواقعي، في حين أن إنكار الضعف والمكابرة يرتبطان بانسداد التواصل وبطء التعافي. ومن ثم تلتقي الأدلة العلمية مع الأخلاق المتوازنة في اعتبار طلب الرعاية الطبية أو النفسية فعل قوة ومسؤولية لا علامة عجز مخزية.',
        bodyEn:
          'George Bonanno’s landmark review on loss, trauma, and human resilience shows that people navigate severe adversity through varied adaptive pathways that never require pretending pain does not exist; resilience reflects steady functioning or gradual recovery supported by social ties rather than emotional numbness. Kristin Neff’s research on self-compassion likewise demonstrates that recognizing shared human frailty lowers defensive stress and facilitates constructive help-seeking, whereas rigid denial slows recovery and isolates relationships. Evidence and ethical wisdom agree: asking for medical or psychological care reflects responsible strength, not shameful weakness.',
        citationIds: ['REF-P-069', 'REF-P-082'],
      },
      {
        key: 'practice',
        headingAr: 'خطوات عملية لإدارة الضعف وبناء سند صحي',
        headingEn: 'Practical Steps for Honoring Limits and Building Support',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ التعامل المتزن مع الضعف بإعادة صياغة الحوار الداخلي: التعب والقلق بعد فقد أو ضغط طويل استجابة بشرية مفهومة لا فشلًا شخصيًا، ومشاركة الثقة مع صديق راشد أو معالج مختص تخفف العبء وتحمي من العزلة. ومن المهم أيضًا احترام حدود الجسد من نوم وراحة وتغذية وفحص دوري قبل الوصول إلى الانهيار، والتمييز بين «التواضع المعترف بالحدود» وبين «الضعف المستسلم للأذى» الذي يترك الإنسان فريسة للاستغلال. فالقوة الناضجة تحمي الحدود بالعدل وتفتح باب الرحمة لمن ضعف وتستنهض الأمل في المواصلة.',
        bodyEn:
          'Balanced practice starts with revising internal dialogue: fatigue and grief after prolonged stress or loss are human responses, not personal failure, and confiding in a mature friend or qualified counselor prevents isolating silence. Guarding physical basics—sleep, nourishment, pacing, and medical checkups—prevents preventable collapse. Equally important is separating humble honesty about limits from passive surrender to mistreatment: mature strength upholds fair boundaries, extends mercy to those who struggle, and keeps steady hope alive.',
        citationIds: ['REF-I-001', 'REF-P-082'],
      },
    ],
    misconceptionsAr: [
      'الربط بين البكاء أو الاعتراف بالتعب وبين ضعف الشخصية أو قلة الإيمان.',
      'الخلط بين التواضع الصحي وبين السكوت على الإهانة والاستغلال.',
    ],
    misconceptionsEn: [
      'Equating tears or admitting exhaustion with weak character or poor faith.',
      'Confusing healthy humility with silently enduring disrespect or exploitation.',
    ],
    faqsAr: [
      {
        q: 'متى يصبح طلب المساعدة ضرورة لا خيارًا مؤجلًا؟',
        a: 'عندما يطول الضيق أو الأرق أو فقدان القدرة على العمل والعلاقات أو تظهر أفكار إيذاء النفس، فمراجعة المختص عندئذ حماية واجبة للنفس والأهل.',
      },
    ],
    faqsEn: [
      {
        q: 'When does seeking help become urgent rather than optional?',
        a: 'Whenever distress, insomnia, or impaired functioning persists—or thoughts of self-harm appear—consulting a qualified clinician protects both the individual and their family.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-069', 'REF-P-082', 'REF-Q-001', 'REF-S-001', 'REF-S-002'],
  },

  'M01.B02.C01.S01.A07': {
    articleId: 'M01.B02.C01.S01.A07',
    lastRevisedAt: PHASE39_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يصحح الفهم القدري القاسي للابتلاء ويميزه عن الإهمال أو المرض ويمنع لوم المصابين.',
      importanceEn: 'Reframes trial (ibtila) thoughtfully without victim-blaming, fatalism, or denying clinical remedies.',
      scopeAr: 'الابتلاء بالخير والشر، الفرق بين الاختبار والانتقام، التكيف الديني الإيجابي مقابل السلبي، وحرمة إهمال الأسباب.',
      scopeEn: 'Trials through ease and hardship, testing vs punishment assumptions, positive vs negative religious coping, honoring practical remedies.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي مهم يرفع الحساسية التربوية والعلاجية تجاه تفسير المصائب والمحن.',
      sizeRationaleEn: 'Sensitive subtopic needing clear distinction between spiritual meaning and medical/practical care.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'معنى الابتلاء في واقع الحياة المتقلبة',
        headingEn: 'Understanding Trial Amid Life’s Unpredictability',
        epistemicTag: 'I',
        bodyAr:
          'من أكثر الأفكار التي تزيد الألم النفسي عند المصائب إساءة تفسير الابتلاء؛ إذ يقع كثيرون في افتراض قاسٍ يقول إن كل مرض أو خسارة أو اضطراب نفسي دليل على غضب إلهي شخصي أو ضعف إيماني، مما يضيف فوق وجع المصيبة عبء العار واليأس. ويبيّن هذا المدخل أن الابتلاء سنة كونية شاملة تجري على الخير والشر والسعة والضيق معًا، فلا تقتصر على البلاء المؤلم بل تشمل النعم والمناصب والقدرات أيضًا، وأن فهمها برحمة وواقعية يمنح القلب معنى وصبرًا دون تعطيل الأخذ بالأسباب الطبية أو الاجتماعية.',
        bodyEn:
          'One of the heaviest extra burdens during hardship comes from misinterpreting trial: assuming every illness, loss, or psychological struggle proves divine anger or weak faith piles shame and despair atop genuine pain. This entry explains that trial (ibtila) is a universal law of life spanning both adversity and ease—testing character through wealth, health, and influence just as much as through hardship. Reading trial with compassion and realism sustains meaning and endurance without neglecting practical, legal, or medical remedies.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'الابتلاء بالخير والشر ومقامات الصبر والرضا',
        headingEn: 'Trials of Ease and Hardship in Scripture',
        epistemicTag: 'Q',
        bodyAr:
          'يقرر القرآن الكريم في سورة الأنبياء وسورة الملك وسورة الفجر أن الحياة اختبار بالشر والخير معًا، وأن النعمة لا تُعد وحدها دليل كرامة مطلقة كما أن الضيق ليس وحده دليل هوان. وتؤكد سورة البقرة وقوع الخوف والجوع والنقص كسنن يختبر بها صدق الثبات، فيما توجه السنة النبوية الصحيحة المؤمن إلى التوازن بين الرضا والتداوي؛ فلا يجوز احتقار المريض ولا إهمال العلاج بزعم «الاكتفاء بالابتلاء». وقد نبّه ابن القيم في مدارج السالكين وعلماء التراث إلى أن الصبر لا يمنع ألم القلب ولا الشكوى الحكيمة ولا طلب النصرة والعلاج، بل يمنع السخط اليائس والظلم وضياع البصيرة.',
        bodyEn:
          'The Quran states plainly in Surahs al-Anbiya, al-Mulk, and al-Fajr that life tests humanity through both prosperity and adversity; abundance is not automatic proof of favor, nor is scarcity proof of humiliation. Surah al-Baqarah treats fear, loss, and scarcity as recurring tests of steadiness, while authentic Sunnah combines trust with practical remedy—forbidding scorn toward the ill or refusing treatment under the guise of passive resignation. Classical thinkers such as Ibn al-Qayyim emphasized that patience never forbids grief, honest lament, or seeking treatment; it simply protects the heart from hopeless bitterness and injustice.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التكيف الديني الإيجابي مقابل التفسير العقابي في الدراسات',
        headingEn: 'Positive Versus Punitive Religious Coping in Research',
        epistemicTag: 'P',
        bodyAr:
          'توثق أبحاث التكيف مع الضغوط، وفي مقدمتها دراسات كينيث بارغامنت وزملائه حول أنماط التكيف الديني الإيجابي والسلبي، فرقًا جوهريًا في النتائج النفسية والصحية. فالأفراد الذين يفسرون المحنة كفرصة للمعنى والسند والرحمة والتقرب الهادئ يظهرون مرونة أعلى وأملًا أرسخ ومعدلات أقل من الكآبة، في حين ترتبط التفسيرات العقابية القاسية التي تصوّر المرض كعقاب نهائي بلا مخرج بارتفاع القلق والاكتئاب والعزلة وتأخر طلب العلاج. كما تؤكد مراجعة سارة شنيتكر للصبر والرفاه النفسي أن الصبر الواعي على الشدائد والمنغصات اليومية يرتبط باتزان انفعالي ملموس حين يترافق مع إجراءات عملية وتكيف واقعي بدل الكبت السلبي.',
        bodyEn:
          'Empirical coping research—led by Kenneth Pargament and colleagues’ landmark comparison of positive and negative religious coping—reveals striking divergence in mental health outcomes. People who frame adversity through supportive meaning, hope, and compassionate connection show greater resilience and lower distress, whereas punitive interpretations portraying illness as hopeless condemnation correlate with heightened depression, isolation, and delayed care. Sarah Schnitker’s work on patience and well-being similarly associates calm, active patience during adversity with stronger emotional steadiness when coupled with constructive problem-solving rather than passive suppression.',
        citationIds: ['REF-P-059', 'REF-P-071'],
      },
      {
        key: 'practice',
        headingAr: 'آداب التعامل مع المبتلى والمصائب الواقعية',
        headingEn: 'Practical Etiquette Around Adversity and Suffering',
        epistemicTag: 'I',
        bodyAr:
          'عند زيارة مصاب أو مساندة مهموم، يوجب الأدب والرحمة تجنب الوعظ المتعالي والعبارات الجارحة مثل «هذا لأن إيمانك ضعيف» أو «انظر لمن هو أسوأ منك واسكت». بل تبدأ المساندة بالإصغاء الصادق وتقديم العون العملي وتذكير هادئ بأن الألم لا يعني التخلي، مع تشجيعه على مراجعة المختص الطبي أو النفسي متى استدعى الأمر. وفي حياة الفرد نفسه، يفيد فصل «السؤال الأخلاقي عن كيفية الاستجابة للمحنة» عن «الفضول العقيم في تخمين أسبابها الغيبية»، فذلك يوجه الطاقة نحو العلاج الصادق، والتوبة المتزنة، والمحافظة على الصلة بمن يحبهم.',
        bodyEn:
          'When supporting someone in hardship, compassion forbids preachy reproaches or dismissive comparisons such as telling them their faith is weak or others have it worse. Healthy support begins with listening, tangible help, gentle reassurance that suffering does not signal abandonment, and encouragement to consult medical or psychological professionals where appropriate. Inwardly, shifting energy from guessing hidden metaphysical reasons toward asking "what wise, fair step helps right now?" channels strength into effective care, balanced reflection, and steady connection.',
        citationIds: ['REF-I-001', 'REF-P-059'],
      },
    ],
    misconceptionsAr: [
      'اعتبار المرض النفسي أو الجسدي عقابًا مؤكدًا ينفي صلاح صاحبه.',
      'حصر مفهوم الابتلاء في المصائب وحدها مع إغفال اختبار النعمة والقدرة.',
      'ترك العلاج والأسباب العملية بدعوى الرضا بالبلاء.',
    ],
    misconceptionsEn: [
      'Assuming physical or mental illness proves definitive punishment or lack of righteousness.',
      'Limiting trial strictly to hardship while forgetting the test of wealth, health, and power.',
      'Rejecting practical or medical treatment under the pretext of passive acceptance.',
    ],
    faqsAr: [
      {
        q: 'هل يُنافي الصبر على الابتلاء طلب العلاج أو الشكوى إلى طبيب؟',
        a: 'لا مطلقًا؛ وصف الألم للطبيب وطلب الدواء والتفريج عن الحزن من الأسباب المشروعة التي تجتمع بتمام الانسجام مع الصبر والرضا.',
      },
    ],
    faqsEn: [
      {
        q: 'Does seeking medical treatment or expressing pain contradict patience?',
        a: 'Not at all. Describing distress to a clinician, pursuing legitimate remedy, and expressing honest grief harmonize fully with steadfast patience and trust.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-059', 'REF-P-071', 'REF-Q-001', 'REF-S-001', 'REF-T-008'],
  },
};
