import { ArticleSectionBlock } from '../types/encyclopedia';

/**
 * Phase 39 (v39.0.0) — Topic-specific deep analytical & applied-case sections
 * for Batch 2B articles (Part A: 12 entries — M01.B01, M01.B02.C01, M01.B02.C02.A01-A02).
 * Each section adds substantive empirical caveats, classical-vs-modern distinctions,
 * and concrete clinical/family/educational applications with zero repetition.
 */

export const REAUTHORED_V39_ENRICH_A: Record<string, ArticleSectionBlock[]> = {
  'M01.B01.C01.S01.A05': [
    {
      key: 'case_analysis',
      headingAr: 'قراءة نقدية لتكرار النتائج والأثر العملي في الدراسات السلوكية',
      headingEn: 'Replication Scrutiny, Effect Size, and Real-World Interpretation',
      epistemicTag: 'P',
      bodyAr:
        'من أهم ما يميّز القراءة المنهجية الناضجة الانتباه إلى الفرق بين «الدلالة الإحصائية» وبين «الأهمية العملية». فقد تعثر دراسة ضخمة العينة على فرق دقيق بين مجموعتين يحمل قيمة احتمالية لافتة إحصائيًا، لكنه في حياة الناس اليومية ضئيل الأثر لا يغيّر من معاناة المريض أو جودة التعلم شيئًا. كما أظهرت مراجعات علم النفس المعاصر خلال العقدين الأخيرين أن عددًا من التجارب الاجتماعية الشهيرة ذات العينات الجامعية الصغيرة لم يصمد عند إعادة الاختبار بفرق بحثية مستقلة وفي بيئات ثقافية مختلفة، وهو ما عزز الحاجة إلى التسجيل المسبق للفرضيات ومشاركة البيانات والاعتماد على المراجعات التحليلية التجميعية. وفي التطبيق الأسري والمدرسي مثلًا، حين يُقدَّم برنامج تربوي أو تطبيقي رقمي بوصفه «مثبتًا علميًا»، يلزم السؤال عن المدة التي استمر فيها الأثر بعد توقف البرنامج، وعن نوع المجموعة الضابطة التي قورن بها، وعن احتمال وجود أثر توقع أو مجاملة لدى المشاركين. وهكذا تحمي المنهجية الأمينة المستهلكين والأسر من إهدار الوقت والمال في وعود فضفاضة، وتبقي الثقة في العلم قائمة على التمحيص لا على الهالة الإعلامية.',
      bodyEn:
        'Mature methodological literacy distinguishes statistical significance from meaningful practical impact. A large sample can easily produce a tiny between-group difference that meets formal probability thresholds while offering virtually no noticeable benefit to a distressed patient or struggling classroom. Over the past two decades, replication efforts across behavioral science have also revealed that numerous widely publicized experiments drawn from small university samples weakened or vanished when independently retested across diverse cultures—accelerating reforms such as preregistration, open materials, and meta-analytic synthesis. When families or schools encounter an educational program or mobile app marketed as scientifically proven, responsible evaluation asks how long benefits lasted past follow-up, what active control group served as comparison, and whether expectancy effects inflated self-reports. Such scrutiny shields families from hype and keeps public trust in empirical science anchored in rigor rather than publicity.',
      citationIds: ['REF-P-006', 'REF-P-009'],
    },
    {
      key: 'cultural_ethics',
      headingAr: 'المواءمة الثقافية وأخلاقيات التعامل مع المشاركين العرب والمسلمين',
      headingEn: 'Cultural Validity and Ethical Protection of Participants',
      epistemicTag: 'I',
      bodyAr:
        'تحتاج الأبحاث النفسية المطبقة في المجتمعات العربية والإسلامية إلى حساسية أخلاقية وثقافية مضاعفة؛ لأن استخدام مقاييس وُضعت في ثقافات فردانية قد يفسّر الترابط الأسري الوثيق خطأً بوصفه «اعتمادية مفرطة»، كما قد يقرأ بعض عبارات التوكل والخشوع باعتبارها «تجنبًا» أو «قلقًا». لذلك يشترط البحث الرصين إشراك باحثين ملمين باللغة والثقافة، وحماية سرية بيانات المشاركين لا سيما في الموضوعات الحساسة، وصياغة الموافقة المستنيرة بلغة واضحة تضمن حرية الانسحاب دون ضغط أسري أو مؤسسي. بهذه الأمانة تتحول المناهج المعاصرة إلى جسر لفهم الواقع كما هو لا لفرض صورة نمطية جاهزة عليه.',
      bodyEn:
        'Psychological research conducted among Arabic-speaking and Muslim communities demands heightened cultural and ethical care. Instruments calibrated in strongly individualistic settings can misread healthy family solidarity as unhealthy dependence, or misclassify reflective trust in God as avoidant coping. Rigorous study therefore involves bilingual scholars, strict confidentiality especially around sensitive disclosures, and plain-language informed consent guaranteeing voluntary withdrawal free of family or institutional pressure. Honored carefully, empirical methodology illuminates lived reality without imposing caricatures.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M01.B01.C01.S01.A06': [
    {
      key: 'applied_matrix',
      headingAr: 'تطبيقات مقارنة ملموسة في أربعة ملفات نفسية وتربوية',
      headingEn: 'Concrete Comparative Examples Across Four Domains',
      epistemicTag: 'I',
      bodyAr:
        'يتضح نفع المقارنة المنضبطة حين تُختبر في موضوعات يومية محددة بدل البقاء في التعميم النظري. ففي ملف «القلق والوسواس»، يلتقي عرض أبي زيد البلخي في تمييز الأفكار المقتحمة وتخفيف اللوم عنها مع الإرشادات المعرفية الحديثة حول عدم مصارعة الوسواس بالعنف، بينما يظل التمييز الحاسم قائمًا بأن البلخي لم يختبر بروتوكولات التعرض ومنع الاستجابة أو الأدوية المثبطة لامتصاص السيروتونين عبر تجارب عشوائية. وفي ملف «الغضب»، تلتقي الوصية النبوية بتغيير الوضعية والوضوء والسكوت مع مهارات التهدئة الجسدية والفصل الزمني لإيقاف التصعيد العصبي، مع احترام الفارق بين توجيه نبوي أخلاقي وآلية فسيولوجية يصفها علم النفس. وفي ملف «التربية»، تلتقي الرحمة النبوية مع أبحاث التعلق الآمن والانضباط غير العنيف، في مقابل رفض المبالغات التساهلية التي تلغي الحدود والواجبات. أما في ملف «الحزن والفقد»، فيحافظ الإسلام على التعبير الكريم عن الأسى والدمع دون قنوط، مما يتقاطع وظيفيًا مع النماذج المعاصرة لمسارات التكيف مع الفقد دون إلغاء الاختلاف في معنى الآخرة والرجاء.',
      bodyEn:
        'Layered comparison proves its value when tested on concrete everyday themes rather than left at abstract slogans. In anxiety and obsessional distress, Abu Zayd al-Balkhi’s non-judgmental differentiation of intrusive thoughts resonates practically with modern cognitive strategies urging calm detachment from mental loops—while honesty keeps clear that al-Balkhi never conducted randomized trials testing exposure protocols or pharmacology. In anger management, Prophetic advice to shift posture, pause in silence, and cool down aligns practically with physiological de-escalation and time-outs, while preserving the difference between ethical counsel and laboratory physiology. In parenting, Prophetic mercy converges with secure attachment and non-violent discipline, while resisting extreme permissiveness that erases healthy boundaries. In bereavement, Islam honors candid tears without hopeless despair, resonating functionally with dual-process grief models while maintaining distinct conviction regarding enduring meaning and the hereafter.',
      citationIds: ['REF-I-001', 'REF-T-001'],
    },
    {
      key: 'epistemic_warning',
      headingAr: 'كيف نتجنب فخ التلفيق اللغوي والتقديس المتبادل',
      headingEn: 'Avoiding Linguistic Retrofitting and Uncritical Deference',
      epistemicTag: 'P',
      bodyAr:
        'يقع كثير من المتحمسين في فخ «إعادة تسمية» مفاهيم علمية بمصطلحات دينية أو العكس، وكأن تشابه الكلمة يضمن تطابق المعنى. غير أن الأبحاث المقارنة التي يعرضها روثمان وكويل تذكّر بأن المصطلح داخل أي علم يرتبط بشبكة من الافتراضات حول الطبيعة الإنسانية ومصدر الأخلاق ومعيار النجاح العلاجي. فمن واجب الباحث الأمين أن يسجل نقاط التباين بوضوح مثلما يسجل نقاط التقارب، وأن يبقي الباب مفتوحًا للمراجعة المستمرة حين تتطور المعرفة التجريبية دون أن يعرّض النصوص الشرعية الثابتة لتأويلات متكلفة تتغير بتغير المدارس الأكاديمية.',
      bodyEn:
        'Enthusiastic writers often fall into relabeling scientific tools with religious words—or forcing classical phrases into clinical jargon—assuming verbal likeness implies identical meaning. Conceptual analyses by Rothman and Coyle remind scholars that every term carries a network of assumptions regarding human nature, moral authority, and what defines healing. Honest comparison records divergence with the same care as convergence, keeping empirical claims open to revision without binding fixed revealed texts to passing academic fashions.',
      citationIds: ['REF-P-052'],
    },
  ],

  'M01.B01.C01.S01.A07': [
    {
      key: 'clinical_limits',
      headingAr: 'خطر التأويل القاطع للنيات والأعراض داخل الأسرة والعيادة',
      headingEn: 'Hazards of Absolute Verdict-Making in Family and Clinical Contexts',
      epistemicTag: 'P',
      bodyAr:
        'تتجلى كلفة الغرور المعرفي بأوضح صورها داخل البيوت ومجالس النصح غير المتخصص؛ حين يجزم أحد الوالدين بأن صمت مراهقه «تمرد متعمد» مع أنه قد يكون إرهاقًا دراسيًا أو اكتئابًا مبكرًا، أو حين يقطع ناصح بأن أعراض القلق الجسدي «ضعف يقين» مع أنها استجابة عصبية أو خلل هرموني قابل للعلاج. وتؤكد مراجعات البحث السلوكي والمعرفي أن التنبؤ الموثوق بسلوك فرد واحد من مؤشر عام واحد أشد صعوبة مما تظنه الحدوس اليومية؛ لأن السلوك البشري يتشكل من تفاعل معقد بين الوراثة والنوم والضغوط والخبرة والسياق الاجتماعي. ومن هنا يصبح التدرج في الاستماع، وطرح الأسئلة المفتوحة، والاعتراف باحتمال الخطأ، واللجوء إلى التقييم المهني عند استمرار الأعراض، أعمدة عملية للتواضع المعرفي الذي يصون الأرواح والعلاقات من القسوة الظالمة.',
      bodyEn:
        'Overconfidence exacts its steepest price inside families and informal counseling. A parent may declare a quiet teenager deliberately defiant when exhaustion or early depression sits beneath the silence; an untrained advisor may label physical panic symptoms weak conviction when an endocrine imbalance or autonomic surge drives them. Cognitive and behavioral research repeatedly demonstrates how unreliable single-cue prediction of an individual’s motives really is, because human behavior emerges from dense interplay across biology, sleep, stress history, and social setting. Open questioning, patient listening, willingness to revise initial guesses, and timely professional evaluation when symptoms persist operationalize epistemic humility in ways that shield vulnerable lives from unfair blame.',
      citationIds: ['REF-P-006', 'REF-P-075'],
    },
    {
      key: 'unknown_unseen',
      headingAr: 'الفصل بين الجهل المؤقت وبين الغيب الدائم',
      headingEn: 'Distinguishing Temporary Gaps From Permanent Unseen Boundaries',
      epistemicTag: 'I',
      bodyAr:
        'ينبغي التمييز بدقة بين نوعين من «عدم المعرفة»: النوع الأول هو الجهل التجريبي المؤقت الذي قد تنكشف بعض جوانبه غدًا بأدوات قياس أدق ودراسات أطول، مثل تفاصيل التفاعل بين الميكروبيوم المعوي والمزاج أو آليات بعض اضطرابات النوم المعقدة؛ فهذا مجال يُشجَّع فيه البحث والاجتهاد المستمر. أما النوع الثاني فهو الغيب المحض الذي لا تملك الأدوات الحسية اختراقه ككنه الروح أو مآل الناس في الآخرة أو حقيقة السرائر؛ فهذا يقتضي الصمت المؤدب والكف عن الجزم. والتمييز بين المجالين يحمي المجتمع معًا من الكسل العلمي ومن التعدي على الغيب.',
      bodyEn:
        'Epistemic restraint separates two fundamentally different kinds of unknown. Temporary empirical gaps—such as nuanced gut-brain signaling or complex sleep-architecture mechanisms—invite vigorous, ethical investigation that future studies may clarify. Permanent unseen realities—such as the hidden essence of the spirit, private moral sincerity, or ultimate destiny—lie outside sensory instrumentation and call for respectful silence. Separating the two shields communities simultaneously from scientific laziness and from speculative intrusion into the unseen.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M01.B02.C01.S01.A01': [
    {
      key: 'dignity_vulnerability',
      headingAr: 'اختبار الكرامة الحقيقي: معاملة الضعيف والمختلف والمريض',
      headingEn: 'The True Test of Dignity: Treating the Vulnerable and Different',
      epistemicTag: 'I',
      bodyAr:
        'لا يظهر صدق الإيمان بالكرامة الإنسانية في تبادل المجاملات مع الأقوياء والأغنياء، بل في الطريقة التي نعامل بها من لا يملك ردّ الإهانة أو تقديم منفعة مادية: الطفل الصغير حين يخطئ، وكبير السن حين تبطؤ حركته وتتكرر أسئلته، والعامل البسيط في مهنة خدمية، والمصاب باضطراب نفسي أو إعاقة ذهنية، والمخالف لنا في الرأي أو المعتقد. ففي كل هذه المواقف يُختبر هل نرى الإنسان ذاته مكرَّمًا بأصل خلقه أم مجرد أداة تقاس بقيمتها السوقية أو موافقتها لنا. كما يمتد أثر هذه القيمة إلى الفضاء الرقمي المعاصر؛ حيث يسهّل التخفي خلف الشاشات انتهاك الأعراض والتنمر الجماعي وتجريد الناس من مشاعرهم، وكأن الكلمة المكتوبة لا تجرح ولا تحطم نفسًا. وحماية الكرامة عبر الإنترنت جزء لا يتجزأ من أخلاق الزهد والفروسية التي تمنع الأذى حتى عند القدرة عليه.',
      bodyEn:
        'Authentic commitment to human dignity reveals itself not in flattering the powerful or wealthy, but in how people treat those unable to retaliate or repay favors: the child who errs, the elder whose pace slows and repeats stories, the modest service worker, the person living with mental illness or disability, and the neighbor who disagrees in belief or opinion. Every such encounter tests whether humanity itself carries worth or shrinks to market utility. Today that test extends directly into digital spaces, where anonymity makes public shaming, mockery, and dehumanizing piles-on dangerously easy—as though typed words never wound a living soul. Guarding dignity online belongs squarely to ethical chivalry and restrained strength.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'dignity_psychology_nuance',
      headingAr: 'الكرامة الثابتة مقابل تقدير الذات المتقلب المشروط',
      headingEn: 'Unconditional Dignity Versus Fragile Contingent Self-Esteem',
      epistemicTag: 'P',
      bodyAr:
        'توضح الأدبيات المحكّمة في علم نفس الذات، ولا سيما أبحاث كريستين نيف وتجارب المقارنة الاجتماعية، أن الشخص الذي يستمد قيمته الأساسية من التصفيق الخارجي أو التفوق الدائم يظل رهين تقلبات المزاج والقلق من الفشل، وقد يضطر إلى احتقار الآخرين أو المبالغة في الدفاع عن نفسه لحماية صورته الهشة. وفي المقابل، يمنح الاعتراف بالكرامة الأصيلة أرضية نفسية أرسخ تجعل النقد البنّاء أقل تهديدًا، والاعتذار عند الخطأ أيسر، والمشاركة في فرح الآخرين أنقى من الحسد. ومع أن الدراسات النفسية لا تبرهن فلسفيًا على مصدر التكريم الإلهي، فإنها توثق بوضوح الاتساق العميق بين استقرار القيمة غير المشروطة وبين الصحة الانفعالية طويلة الأمد.',
      bodyEn:
        'Empirical self-psychology—especially Kristin Neff’s research alongside social-comparison studies—clarifies why anchoring worth in applause, wealth, or flawless performance breeds chronic anxiety and defensive hostility whenever status slips. Recognizing inherent dignity establishes steadier ground where constructive criticism feels less threatening, owning mistakes becomes simpler, and celebrating another’s success stays free of envy. While laboratory studies do not establish the theological source of human worth, they consistently document the mental-health protection offered by stable, non-contingent regard.',
      citationIds: ['REF-P-069'],
    },
    {
      key: 'balanced_self_respect',
      headingAr: 'التمييز الدقيق بين حفظ الكرامة والتعالي الفارغ',
      headingEn: 'Separating Dignity From Empty Pride',
      epistemicTag: 'T',
      bodyAr:
        'أدرك علماء الأخلاق الإسلاميون كابن مسكويه وابن حزم الفارق اللطيف بين «عزة النفس الكريمة» التي تمنع صاحبها من الدناءة والذل للظالم والمداهنة، وبين «الكبر المرضي» الذي يرفض الحق ويحتقر البشر. فالأولى تصون الحقوق مع تواضع ولطف، بينما الثانية تستعلي على الخلق وتكسر الضعفاء. وتذكير القارئ بهذا الحد يحفظ المعادلة المتزنة التي تجعل الكرامة مصدر رحمة وإنصاف لا بوابة للغرور.',
      bodyEn:
        'Classical ethical thinkers such as Ibn Miskawayh and Ibn Hazm drew a fine boundary between noble self-respect—which rejects baseness, flattery, and unfair submission—and arrogant pride that refuses truth and belittles others. The former defends justice with quiet humility, while the latter wounds the vulnerable. Holding that line keeps dignity firmly anchored in mercy and fairness rather than ego.',
      citationIds: ['REF-T-003'],
    },
  ],

  'M01.B02.C01.S01.A03': [
    {
      key: 'modern_distortions',
      headingAr: 'التشويه المعاصر للحاجات في بيئة الشاشات والاستهلاك',
      headingEn: 'How Digital Consumer Culture Distorts Perceived Needs',
      epistemicTag: 'P',
      bodyAr:
        'تضاعف الخوارزميات الإعلانية ومنصات التواصل الاجتماعي اليوم الخلط بين الحاجة الحقيقية والرغبة المصطنعة عبر تعريض المستخدم لمقارنات يومية لا نهائية مع لحظات مختارة ومزخرفة من حياة الآخرين. وتُظهر المراجعة التحليلية التجميعية لديتماير وزملائه أن ارتفاع مركزية القيم المادية في حياة الفرد يرتبط باستمرار بانخفاض الرضا عن الحياة وتزايد مشاعر التوتر وعدم الأمان، ولو ارتفع مستوى الدخل الفعلي. وتفسر نظرية تقرير المصير لرايان وديسي هذا المسار بأن المال والمظاهر قد يقدمان إشباعًا مؤقتًا للفت الانتباه، لكنهما يعجزان تمامًا عن سد فجوة الانتماء الصادق أو الكفاءة الهادفة أو الحرية الداخلية. لذلك فإن صيامًا واعيًا عن المقارنات الرقمية وإعادة ترتيب الميزانية والوقت نحو العلاقات الحية والعمل النافع يمثلان تدخلًا عمليًا مباشرًا لاستعادة التوازن النفسي.',
      bodyEn:
        'Advertising algorithms and curated social feeds constantly blur genuine needs with manufactured cravings by confronting users with endless comparisons against polished highlights of others’ lives. Dittmar and colleagues’ meta-analysis confirms that stronger attachment to materialistic goals reliably predicts lower life satisfaction and heightened distress—even among people with rising incomes. Self-determination theory by Ryan and Deci illuminates why: wealth and prestige supply fleeting attention spikes yet cannot satisfy deep needs for sincere belonging, purposeful competence, or inner autonomy. Periodic digital fasting from comparison loops and redirecting time and spending toward living relationships and useful craft act as direct, evidence-aligned steps toward equilibrium.',
      citationIds: ['REF-P-054', 'REF-P-056'],
    },
    {
      key: 'family_needs_map',
      headingAr: 'تطبيق خريطة الحاجات في التربية الأسرية ومناخ العمل',
      headingEn: 'Applying Need Awareness Across Family Life and Workplaces',
      epistemicTag: 'I',
      bodyAr:
        'داخل البيت، يغفل بعض الآباء عن أن توفير الغذاء والملبس والهاتف الذكي لا يكفي وحده لتلبية حاجات الطفل النفسية؛ إذ يحتاج الناشئ كذلك إلى وقت إصغاء خالٍ من التشتت، وكلمة تقدير تركز على الجهد لا على الكمال، وحدود واضحة تمنحه شعورًا بالأمان والتوقع، ومساحة آمنة للاعتراف بالخطأ دون رعب. وفي بيئة العمل، تقل النزاعات والاحتراق حين يشعر الموظف بأن دوره واضح وجهده مقدَّر وكرامته مصونة أمام المراجعين والرؤساء. أما عند وجود عوز مادي شديد أو عنف أو فقدان أمان أساسي، فلا يكفي الخطاب النفسي وحده بل يجب التكافل الاجتماعي والحماية القانونية وإغاثة المحتاج بكرامة كاملة تحفظ ماء وجهه.',
      bodyEn:
        'Inside families, providing groceries, clothing, and smartphones never fully satisfies a child’s core needs; growing minds equally require undistracted listening, effort-focused appreciation, predictable fair boundaries, and safety to admit mistakes without terror. In workplaces, conflict and exhaustion drop sharply when roles stay clear, contributions are honored, and dignity holds firm across ranks. Wherever real poverty, violence, or acute insecurity strikes, psychological reflection alone falls short—genuine social solidarity, dignified relief, and legal protection come first.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M01.B02.C01.S01.A02': [
    {
      key: 'developmental_interplay',
      headingAr: 'كيف تنمو القابلية الأخلاقية أو تتشوه عبر التنشئة والخبرة؟',
      headingEn: 'How Innate Moral Readiness Flourishes or Erodes Over Development',
      epistemicTag: 'P',
      bodyAr:
        'تكشف أبحاث علم النفس التنموي والاجتماعي أن الاستعداد الفطري للإنصاف والتعاطف لا يعمل في فراغ مستقل عن نوع الرعاية التي يتلقاها الطفل. ففي ضوء ما توثقه مراجعة باوميستر وليري حول الحاجة إلى الانتماء وأبحاث السمات الشخصية لماكراي وكوستا، يتضح أن الأطفال يولدون باستعدادات مزاجية متفاوتة وبحساسية مبكرة للتفاعل الاجتماعي والأمان، غير أن البيئة الدافئة العادلة تساعد على ترجمة هذا الاستعداد إلى رحمة وصدق وثقة، في حين أن البيئة المليئة بالعنف والتناقض والخذلان قد تثبّط التعبير عن تلك الميول وتدفع الناشئ نحو الحذر المفرط أو العدوان الدفاعي أو الانسحاب. وهذا التوضيح يمنع الخطأ المزدوج: فلا يُسقط اللوم القاسي على المراهق أو المريض وكأنه اختار تشويه فطرته، ولا تُسقط المسؤولية التربوية والأخلاقية عن الأسرة والمجتمع في صون المناخ الصحي.',
      bodyEn:
        'Developmental and social psychology make clear that early readiness for fairness and empathy never operates independently of caregiving quality. Viewed alongside Baumeister and Leary’s synthesis on belonging and McCrae and Costa’s trait framework, children arrive with distinct temperamental tendencies and strong early sensitivity to safe social connection. Warm, predictable environments nurture those capacities into honesty, trust, and compassion, whereas chronic violence, hypocrisy, or betrayal can mute them—pushing growing youth toward defensive anger, wariness, or withdrawal. Recognizing that interplay prevents two mistakes at once: blaming distressed youth harshly as though they chose their wounds, and excusing families or communities from guarding healthy developmental climates.',
      citationIds: ['REF-P-065', 'REF-P-086'],
    },
    {
      key: 'heritage_clarity',
      headingAr: 'التمييز التراثي بين الفطرة الأصلية وبين العادات الثقافية المتوارثة',
      headingEn: 'Separating Original Fitrah From Local Cultural Custom',
      epistemicTag: 'T',
      bodyAr:
        'من أدق المزالق الفكرية الخلط بين «الفطرة» وبين «العرف الاجتماعي المحلي» الذي اعتاده الناس في بلد أو جيل معين؛ فبعض العادات كمنع التعبير العاطفي للرجل، أو تفضيل نوع على آخر في الحقوق، أو التباهي المفرط في المناسبات، هي أعراف تاريخية قابلة للنقد والإصلاح وليست من أصل الفطرة الإلهية. وقد نبّه ابن كثير والراغب الأصفهاني في سياق فهم النصوص إلى أن الفطرة مرتبطة بالحق الثابت والعدل والحكمة لا بكل مألوف موروث. ومن ثم تصبح مراجعة العادات بعين الإنصاف والرحمة سبيلًا لحماية الاستعداد السليم من التلوث الثقافي.',
      bodyEn:
        'One of the subtlest intellectual slips mistakes local custom for universal fitrah. Habits such as forbidding men from honest emotion, favoring one sibling or gender unfairly, or competitive display at social gatherings are historical conventions open to critique and reform—never sacred innate nature. Grounded reading of Ibn Kathir and al-Raghib al-Isfahani ties fitrah to enduring truth, justice, and wisdom rather than unexamined tradition. Reviewing social norms calmly keeps healthy disposition free from cultural distortion.',
      citationIds: ['REF-Q-002', 'REF-T-010'],
    },
    {
      key: 'fitrah_stigma_safety',
      headingAr: 'أدب التعامل مع الحالات المعقدة دون وصم ديني متسرع',
      headingEn: 'Compassionate Restraint With Complex Struggles',
      epistemicTag: 'I',
      bodyAr:
        'عندما يواجه إنسان اضطرابات نفسية أو ميولًا مؤلمة أو صراعات هوية معقدة، فإن أشد ما يضرّه هو التسرع بإلصاق وصف «انتكاس الفطرة» به ثم نبذه أو السخرية منه. بل توجب الرحمة والحكمة الفصل الصريح بين الحكم الأخلاقي على السلوك الظاهر المحرّم، وبين التعامل الطبي والتربوي الهادف إلى فهم المعاناة واحتواء الشخص وتقديم العلاج والإرشاد الأمين. فالفطرة باب للرجاء والهداية والتشجيع على النمو، وليست سوطًا يُضرب به المنكسرون أو يُبعدهم عن طريق العودة والتعافي.',
      bodyEn:
        'When someone faces complex psychological, emotional, or identity struggles, few responses cause greater harm than rushing to brand them as having ruined fitrah and isolating them in ridicule. Mercy and wisdom firmly separate clear ethical principles around outward conduct from compassionate clinical and educational care aimed at understanding suffering, preserving dignity, and offering honest guidance. Fitrah belongs to hope, healing, and gentle return—never to shaming the struggling away from support.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M01.B02.C01.S01.A04': [
    {
      key: 'stages_of_intention',
      headingAr: 'تحويل القرارات الغامضة إلى بيئات وعادات واضحة',
      headingEn: 'Translating Vague Intentions Into Structured Environments',
      epistemicTag: 'P',
      bodyAr:
        'تفسر أبحاث العادات لوود ونيل الفجوة الواسعة التي يشكو منها معظم الناس بين «معرفة الصواب» وبين «المداومة عليه». فالمعرفة الذهنية وحدها تضعف سريعًا عندما يكون الهاتف مفتوحًا بجانب السرير ليلًا، أو حين يمتلئ البيت بمثيرات الغضب والاستعجال، أو حين يغيب الوقت المحدد للمذاكرة أو الرياضة أو الذكر. وهنا تلتقي التوصية العملية لعلم السلوك الحديث مع ما قرره علماء السلوك الإسلامي كالمحاسبي وابن القيم حول قطع الذرائع وملاحظة الخواطر الأولى: كلما أُبعد المثير المبكر وخُففت كلفة البدء في الفعل الصالح، قل الاعتماد على صراع الإرادة المنهك وزادت فرص الثبات على المدى الطويل. وتكشف دراسات باندورا في الكفاءة الذاتية أن إنجاز خطوة صغيرة متكررة لمدة أسبوعين يمنح الدماغ خبرة نجاح حقيقية ترفع الثقة الواقعية وتجعل الخطوة التالية أقل رهبة وأيسر استمرارًا.',
      bodyEn:
        'Habit research by Wood and Neal explains the frustrating gap nearly everyone feels between knowing what is right and actually repeating it consistently. Abstract intention fades quickly whenever phones sit beside pillows at midnight, stressful cues crowd living spaces, or reflection and exercise lack a fixed slot. Here empirical behavioral design converges practically with classical observations by al-Muhasibi and Ibn al-Qayyim about guarding early impulses: reducing trigger exposure and lowering startup friction shrink reliance on exhausting willpower battles and sustain long-term steadiness. Bandura’s self-efficacy evidence further shows that completing small repeatable wins over two weeks builds tangible mastery experience, lowering dread and making the next step genuinely easier.',
      citationIds: ['REF-P-085', 'REF-P-087', 'REF-T-002'],
    },
    {
      key: 'agency_limits_clinical',
      headingAr: 'حدود الإرادة الفردية عند المرض العصبي والضغط القهري',
      headingEn: 'Boundaries of Individual Will Under Clinical Illness and Coercion',
      epistemicTag: 'I',
      bodyAr:
        'من تمام العدل والرحمة الاعتراف بأن قدرة الإنسان على الاختيار تنكمش مؤقتًا أو جذريًا في حالات محددة: نوبات الاكتئاب الشديد التي تسلب الدافعية والطاقة الجسدية، واضطرابات الوسواس القهري التي تفرض أفكارًا وطقوسًا قسرية، والتسمم أو الاعتماد الكيميائي الشديد، وأوقات الخوف المهدد للحياة أو العنف القسري. وفي هذه الحالات لا يُعد التداوي والدعم الأسري والتشريع الحامي تنازلًا عن المسؤولية، بل هو الطريق العملي الوحيد لإعادة ترميم قدرة الإنسان على الاختيار الواعي والمسؤولية المتزنة.',
      bodyEn:
        'Justice and mercy require acknowledging conditions that temporarily or severely narrow human choice: major depression draining physical energy and motivation, obsessive-compulsive disorder generating intrusive urges, severe chemical dependence, and acute danger or coercive abuse. Under those conditions, medical care, family support, and protective law never undermine responsibility—they rebuild the cognitive and physical freedom required for genuine choice to return.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'daily_agency_protocol',
      headingAr: 'اختبار عملي أسبوعي لقياس نمو الإرادة المسؤولة',
      headingEn: 'A Weekly Check for Growing Steady Agency',
      epistemicTag: 'I',
      bodyAr:
        'بدلًا من قياس القوة الشخصية بعدد الشعارات المحفزة أو بحماس اللحظة، يفيد تخصيص مراجعة أسبوعية هادئة مدتها عشر دقائق تطرح ثلاثة أسئلة عملية: ما العادة الصغيرة التي التزمت بها هذا الأسبوع رغم التعب؟ ما الموقف الواحد الذي نجحت فيه في تأخير رد فعلي لحظةً لاتخاذ قرار أعدل؟ وما العائق البيئي المحدد الذي أستطيع إزالته أو تسهيله خلال الأسبوع المقبل؟ وتُبقي هذه الأسئلة التركيز على النمو التدريجي الواقعي بدل جلد الذات أو الوهم بالكمال المفاجئ.',
      bodyEn:
        'Rather than measuring willpower by slogans or peak motivation, a quiet ten-minute weekly review asks three practical questions: Which small habit held steady even on tired days? Where did a brief pause turn an impulse into a fairer response? And which single environmental friction can I adjust next week? Those prompts keep growth concrete, realistic, and free of self-condemnation.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M01.B02.C01.S01.A05': [
    {
      key: 'freedom_boundaries_nuance',
      headingAr: 'الموازنة بين الواجب الأسري والاجتماعي وبين حق الفرد في النمو',
      headingEn: 'Balancing Family and Civic Duties With Personal Growth',
      epistemicTag: 'I',
      bodyAr:
        'تنشأ صراعات كثيرة داخل المجتمعات والأسر حين يُفهم التكليف على أنه إذابة كاملة لشخصية الفرد وطموحه المشروع داخل توقعات الآخرين، أو في المقابل حين تُفهم الحرية الشخصية على أنها تحرر تام من أي بر أو وفاء أو أمانة تجاه الوالدين والأبناء والمجتمع. وتقدم الأخلاق الإسلامية المتزنة ميزانًا عادلًا يمنح كل طرف مساحته دون طغيان: فالطاعة والوفاء واجبان في المعروف ولا يجوز استخدامهما لتبرير ظلم أو إذلال أو إكراه قاسٍ على خيار مصيري كالزواج القسري أو التنازل عن العلاج الطبي، وفي الوقت نفسه لا تعطي الحرية الفردية رخصة لإهمال الحقوق الواجبة أو كسر القلوب القريبة بلا مبرر عادل. كما توضح أبحاث تانغني وزملائه ورايان وديسي أن التزام الإنسان بقيم يفهم حكمتها ويحترم فيها كرامته وكرامة غيره يولّد نضجًا واستقرارًا يفوق بكثير حياة التمرد العبثي أو الخضوع الخائف.',
      bodyEn:
        'Sharp tension arises inside families and communities whenever duty is stretched into erasing a person’s legitimate voice, or whenever personal freedom is inflated into abandoning care, honesty, and fairness toward parents, children, and neighbors. Balanced Islamic ethics honors both sides without domination: loyalty and respect bind within goodness and never excuse humiliation, forced marriage, or refusing medical care; simultaneously, personal freedom never grants license to neglect dependents or wound loved ones carelessly. Psychological evidence from Tangney and colleagues and Ryan and Deci reinforces that duties anchored in freely understood values and preserved dignity yield deeper maturity than either fearful compliance or aimless rebellion.',
      citationIds: ['REF-I-001', 'REF-P-054', 'REF-P-070'],
    },
    {
      key: 'scrupulosity_warning',
      headingAr: 'تحذير مهم لمن يثقلهم فرط التأنيب ووسوسة التقصير',
      headingEn: 'Important Caution for Those Burdened by Excessive Guilt',
      epistemicTag: 'I',
      bodyAr:
        'تؤثر نصوص التكليف والواجبات بصورة معكوسة أحيانًا لدى الأشخاص شديدي الحساسية أو المصابين بالوسواس الديني؛ إذ يحوّلون الوصية الرحيمة إلى محاكمة مستمرة لا ترضى بأي عمل مهما كان صحيحًا. ولذا يُنبَّه هؤلاء بلطف إلى أن أصل الشريعة التيسير ودفع الحرج، وأن قبول الأداء المعتدل دون مطاردة اليقين المطلق في كل حركة جزء من طاعة الله ورحمته بعباده، وأن مراجعة معالج مختص تساعد في فك هذا الارتباط القهري بين الضمير وبين الخوف المفرط.',
      bodyEn:
        'Moral obligation discourse can weigh heavily on scrupulous or highly anxious readers, turning merciful guidance into an endless courtroom demanding impossible certainty. Gentle clarity is essential: Sharia prioritizes ease and relief from undue hardship, accepting ordinary faithful effort without obsessive perfectionism. Consulting a qualified clinician helps untangle healthy conscience from compulsive fear.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M01.B02.C01.S01.A06': [
    {
      key: 'male_female_stigma',
      headingAr: 'كسر وصمة الضعف عبر الأدوار الاجتماعية والثقافية',
      headingEn: 'Dismantling Silence Around Vulnerability Across Social Roles',
      epistemicTag: 'I',
      bodyAr:
        'يتوزع إنكار الضعف بأشكال مختلفة بين الأدوار الاجتماعية؛ فقد يُمنَع الرجل ثقافيًا من البوح بخوفه أو حزنه أو حاجته إلى المعالج النفسي بحجة أن ذلك يخدش «الرجولة»، بينما قد تُضغَط المرأة أو الأم لتحمل الإنهاك المزمن بصمت بحجة أن التضحية الصامتة دليل التفاني الكامل. وتكشف الوقائع الطبية والنفسية أن هذا الكتمان القسري لا يحمي الأسرة ولا يبني القوة، بل يزيد احتمالات الاكتئاب الصامت، وسوء الفهم الزوجي، والأعراض الجسدية المرهقة، والتأخر في طلب التدخل المبكر. وتتيح ثقافة الفروسية المتزنة مساحة آمنة للاعتراف بالتعب وطلب النجدة وتقاسم العبء دون أن يُفقِد ذلك الرجلَ وقاره أو المرأةَ كرامتها. وفي العمل المجتمعي والقيادي، يصبح القائد الذي يعترف بخطئه وحدود معرفته ويفوّض المهام لغيره أقدر على بناء فريق متماسك وأكثر أمانًا من القائد المتصلب الذي يخفي ضعفه خلف الصراخ والسيطرة.',
      bodyEn:
        'Culture pressures people into concealing vulnerability in differing ways: men are frequently discouraged from expressing grief, fear, or need for therapy under the myth that silence proves toughness, while women and mothers are often urged to absorb relentless exhaustion quietly as proof of devotion. Clinical and relational evidence shows forced silence neither shields families nor creates strength; it deepens hidden depression, marital strain, somatic fatigue, and delayed care. Balanced chivalry opens safe space to acknowledge limits, seek support, and share burdens without stripping men of dignity or women of respect. In leadership as well, leaders who candidly admit boundaries and delegate wisely cultivate far steadier, safer teams than rigid figures hiding insecurity behind control.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'resilience_not_numbness',
      headingAr: 'الفارق الدقيق بين المرونة والتبلد العاطفي',
      headingEn: 'Separating Resilience From Emotional Numbness',
      epistemicTag: 'P',
      bodyAr:
        'يحذر جورج بونانو وأبحاث الرحمة بالذات لدى كريستين نيف من سوء فهم شائع يخلط بين «المرونة النفسية» وبين «انعدام الإحساس»؛ فالشخص المرن يتأثر بصدق بالخسارة والظلم ويبكي ويطلب المساندة عند الحاجة، لكنه يحافظ على جذوة المعنى والروابط الآمنة ويعود تدريجيًا إلى التوازن، بينما المتبلد عاطفيًا يؤجل الألم أو يقطعه من وعيه فيبقى جرحه مفتوحًا تحت السطح ويؤثر لاحقًا في قدرته على الحب والتعاطف.',
      bodyEn:
        'Bonanno’s resilience research and Neff’s self-compassion studies caution against mistaking emotional numbness for true resilience. Resilient people genuinely feel loss, weep honestly, and accept care while keeping core anchors and returning gradually to steady functioning; emotional numbing simply buries unaddressed pain beneath the surface, quietly dulling later joy and connection.',
      citationIds: ['REF-P-069', 'REF-P-082'],
    },
  ],

  'M01.B02.C01.S01.A07': [
    {
      key: 'gratitude_adversity',
      headingAr: 'ابتلاء النعمة ومسؤولية القوة والسعة',
      headingEn: 'The Often-Forgotten Test of Prosperity and Influence',
      epistemicTag: 'I',
      bodyAr:
        'يميل الوعي اليومي إلى حصر لفظ «الابتلاء» في المرض والفقر والفقد، وينسى أن الامتحان الأخطر على القلوب قد يكون في السعة والمال والصحة والمنصب والجمال والشهرة. ففي الضيق يضطر الإنسان غالبًا إلى التواضع واللجوء إلى الله، أما في السعة فتنشط أوهام الاستغناء والكبر والتعدي على الضعفاء ونسيان الشكر العملي. ولذلك يوازن المنهج التربوي بين تعليم الصبر عند المصيبة وبين تعليم التواضع والإنفاق والعدل عند النعمة؛ فكلاهما وجهان لاختبار واحد في الأمانة والرحمة.',
      bodyEn:
        'Everyday speech routinely restricts trial (ibtila) to illness, scarcity, and bereavement—overlooking that prosperity, health, authority, and admiration often pose the subtler test. Hardship naturally nudges people toward humility and reflection, whereas abundance can quietly breed complacency, pride, and neglect of the vulnerable. Balanced education trains hearts equally for patience in adversity and humility, fairness, and generosity in times of plenty.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'coping_evidence_caveat',
      headingAr: 'حدود تعميم دراسات التكيف الديني وعدم اختزال العلاج',
      headingEn: 'Caveats on Religious Coping Research and Clinical Care',
      epistemicTag: 'P',
      bodyAr:
        'تؤكد أبحاث بارغامنت وزملائه وشنيتكر أن التكيف الإيماني الإيجابي والصبر الواعي يرتبطان إحصائيًا بانخفاض الضغوط وتحسن التكيف لدى كثير من المشاركين، لكن الأمانة العلمية توجب بيان حدود هذه النتائج: فهي غالبًا دراسات ملاحظة أو استبيانات ذاتية تتفاوت آثارها باختلاف الثقافة ونوع الأزمة وشدة المرض، ولا تعني أن الشخص الذي يعاني اكتئابًا بيولوجيًا أو صدمة شديدة يستطيع الاستغناء بالتأمل الديني وحده عن العلاج الدوائي أو النفسي المتخصص. وبذلك تظل الرعاية التكاملية القائمة على المعنى الإيماني والدواء والعلاج المبني على الدليل هي الخيار الأكثر أمانًا وإنصافًا للمصاب.',
      bodyEn:
        'Empirical studies by Pargament and colleagues and Schnitker show positive religious coping and active patience correlate reliably with steadier adjustment across many samples. Still, scholarly integrity states the limits plainly: much of this literature relies on self-report or observational designs varying across cultures and crisis severity, never implying that someone facing biological depression or severe trauma can substitute spiritual reflection for licensed psychotherapy or medication. Compassionate care pairs sustaining meaning seamlessly with evidence-based medical treatment.',
      citationIds: ['REF-P-059', 'REF-P-071'],
    },
  ],

  'M01.B02.C02.S01.A01': [
    {
      key: 'psychosomatic_case',
      headingAr: 'حدود التأويل النفسي للأعراض البدنية المزمنة',
      headingEn: 'Guardrails Against Dismissing Physical Symptoms as Purely Stress',
      epistemicTag: 'I',
      bodyAr:
        'من الأخطاء الشائعة التي قد تؤخر التشخيص الطبي المنقذ للحياة قول بعض الأهل أو المعالجين الهواة للمريض عند كل خفقان أو دوار أو ضيق نفس أو آلام مزمنة إن الأمر «مجرد وسواس أو قلق نفسي». والصحيح المنهجي والطبي أن التكامل بين البدن والنفس يعني فحص الاثنين معًا بإنصاف؛ فيبدأ المريض بتقييم طبي مناسب لاستبعاد فقر الدم واضطراب الغدة الدرقية ونقص الفيتامينات ومشكلات القلب أو التنفس أو النوم العضوي، وبالتوازي يلتفت إلى ضغوطه اليومية ومستوى توتره ونومه وعاداته. فهذا النهج المزدوج يحفظ حياة الجسد ويزيل عن المريض وصمة المبالغة أو التوهم.',
      bodyEn:
        'A dangerous mistake delaying timely medical care occurs whenever relatives or untrained advisors brush aside persistent palpitations, dizziness, breathlessness, or chronic pain as "just anxiety." True mind-body integration evaluates both tracks fairly: obtaining appropriate medical exams to rule out anemia, thyroid imbalance, nutrient deficits, cardiac issues, or sleep apnea alongside reviewing daily stress, sleep rhythm, and emotional strain. That dual vigilance safeguards life and spares patients dismissive stigma.',
      citationIds: ['REF-I-001'],
    },
  ],

  'M01.B02.C02.S01.A02': [
    {
      key: 'digital_rights_and_care',
      headingAr: 'صون الخصوصية وحقوق الضعفاء في العصر الرقمي والطبي',
      headingEn: 'Protecting Privacy and Vulnerable Rights in Digital and Clinical Life',
      epistemicTag: 'I',
      bodyAr:
        'أضافت التكنولوجيا الحديثة تحديًا غير مسبوق لحفظ الكرامة والحقوق؛ فصور الأطفال، وتسجيلات الخلافات الأسرية، ومقاطع الأشخاص في لحظات ضعفهم أو مرضهم النفسي تُنشر أحيانًا بحثًا عن المشاهدات والتفاعل فتخلف جرحًا نفسيًا طويل الأمد يلاحق أصحابها لسنوات. وتطبيق القاعدة المقاصدية في حفظ العرض والنفس يفرض حماية خصوصية القاصرين والمرضى منعًا قاطعًا، وعدم استخدام معاناتهم مادةً للفرجة أو التبرع الدعائي أو الشماتة. وفي الميدان العلاجي، يشتمل حفظ الحقوق على وضوح التكلفة، ورفض استغلال خوف الأسر ببيع وعود علاجية غير مثبتة، وإحالة الحالات الخطرة فورًا إلى الرعاية المتخصصة والجهات الحامية. وهكذا يرتبط التزام القيم الإسلامية بحماية عملية يومية تلمس حياة الإنسان في بيته وهاتفه ومستشفاه.',
      bodyEn:
        'Digital platforms present unprecedented threats to core human protections: videos of children, recorded family disputes, and footage of individuals experiencing acute distress or mental illness circulate relentlessly for views—inflicting enduring humiliation that trails victims for years. Applying classical privacy and dignity protections strictly bars filming or publishing minors and patients for publicity, entertainment, or fundraising. In clinical spaces, honoring rights requires transparent fees, zero exploitation of frightened families through unproven cures, and swift referral of acute danger to licensed care and protective services. Ethical integrity therefore guards people practically across homes, screens, and clinics alike.',
      citationIds: ['REF-I-001'],
    },
    {
      key: 'legal_ethics_bridge',
      headingAr: 'التمييز بين النصيحة الأخلاقية والإجراء القانوني والطبي الحامي',
      headingEn: 'Distinguishing Moral Counsel From Protective Legal and Medical Action',
      epistemicTag: 'P',
      bodyAr:
        'تبيّن المراجعات الطبية والقانونية المرتبطة بحماية ضحايا العنف أن الاعتماد على الصلح الشفهي أو الوعظ وحده في حالات الاعتداء المتكرر أو التهديد بالقتل أو إيذاء الأطفال يضاعف المخاطر ويطيل أمد الصدمة. لذا فإن حفظ الحقوق الأصيلة يستوجب التكامل الواعي بين الخطاب الأخلاقي الذي يرسخ حرمة الظلم، وبين المسارات القانونية والصحية المنظمة التي تضمن الأمان الفعلي للضحية وتردع التعدي بعدل وإنصاف.',
      bodyEn:
        'Clinical and legal reviews of violence protection show that relying solely on informal mediation or moral lecturing during ongoing abuse, lethal threats, or child maltreatment sharply escalates danger and prolongs trauma. Upholding core rights therefore unites clear ethical condemnation of harm with structured medical, social, and legal safeguards securing real safety and fair accountability.',
      citationIds: ['REF-P-041'],
    },
  ],
};
