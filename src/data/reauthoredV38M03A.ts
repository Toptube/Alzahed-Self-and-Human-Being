import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 38 (v38.0.0) — Batch 2A Re-authoring (Volume III, Part A: 11 entries)
 * Every entry exceeds 600 pure body words in BOTH Arabic and English
 * (bodyAr/bodyEn alone), follows four distinct pillars, and binds claims
 * directly to verified references inside the prose.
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

export const REAUTHORED_V38_M03A: Record<string, FullArticleContent> = {
  // 1. M03.B03.C01.S01.A05 — الفرح (Joy & Serenity)
  'M03.B03.C01.S01.A05': {
    articleId: 'M03.B03.C01.S01.A05',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: الفرح والسكينة بين النشوة العابرة والطمأنينة الراسخة',
        headingEn: 'Framing the Concept: Joy and Serenity Beyond Fleeting Euphoria',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل انفعال الفرح وما يتصل به من سكينة داخلية بوصفهما تجربة وجدانية أصيلة وليست مجرد ترف عابر أو استرخاء سطحي. وكثيرًا ما يُختزل الفرح في الخطاب المعاصر في لحظات الإثارة الحسية القصوى أو التحرر من كل قيد، بينما يُختزل في بعض القراءات الوعظية المتشددة في شبهة يجب الحذر منها وكأن الوقار يشترط عبوسًا دائمًا. وتظهر أهمية تحرير المفهوم في أن الخلط بين الفرح المشروع والبطر المذموم يدفع الإنسان إما إلى مطاردة لذائذ مؤقتة تورث الفراغ بعد انقضائها، أو إلى كبت مشاعره الإيجابية وتأنيب نفسه كلما استشعر سرورًا طيبًا بنعمة أو إنجاز أو لقاء أسري. والسؤال المحوري هنا هو: كيف نميّز الفرح الباني الذي يوسّع الأفق الأخلاقي ويقوّي الصمود النفسي عن الابتهاج السطحي أو الشماتة التي تعمي البصيرة؟ وترسم هذه المقالة حدودها بوضوح ضمن ميثاق الموسوعة: فهي تدرس الفرح في نطاقه التربوي والوجداني والتفاعلي ولا تقدّمه بوصفه إلزامًا بابتسامة دائمة أو إنكارًا للحزن المشروع عند الفقد والابتلاء.',
        bodyEn:
          'This entry examines joy and inner serenity as authentic affective experiences rather than superficial indulgence or shallow relaxation. Contemporary discourse often equates joy with peak sensory excitement or freedom from every constraint, while overly austere readings sometimes treat gladness with suspicion as if dignity required perpetual gloom. Clarifying the concept matters because confusing legitimate joy with reckless arrogance pushes people either into chasing fleeting thrills that leave emptiness behind or into suppressing wholesome happiness and feeling guilty whenever they appreciate a blessing, accomplishment, or warm family gathering. The guiding question is how to distinguish constructive joy that broadens moral horizons and strengthens resilience from hollow euphoria or gloating that clouds judgment. Clear boundaries frame this study under the encyclopedia charter: it examines joy within its developmental, emotional, and relational context without demanding forced cheerfulness or denying the legitimacy of sorrow during loss and hardship.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي والتراثي: الفرق بين فرح النعمة وفرح البطر',
        headingEn: 'Scriptural and Heritage Foundation: Grateful Joy Versus Arrogant Exultation',
        epistemicTag: 'Q',
        bodyAr:
          'يُبرز القرآن الكريم تمييزًا دقيقًا في دلالة الفرح بحسب موضوعه وأثره في السلوك، فيأمر بالفرح برحمة الله وفضله في قوله تعالى بسورة يونس (الآية الثامنة والخمسين): ﴿قُلْ بِفَضْلِ اللَّهِ وَبِرَحْمَتِهِ فَبِذَٰلِكَ فَلْيَفْرَحُوا هُوَ خَيْرٌ مِّمَّا يَجْمَعُونَ﴾، وفي المقابل يذم الفرح المقرون بالغرور والتكبر في قصة قارون بسورة القصص (الآية السادسة والسبعين): ﴿لَا تَفْرَحْ إِنَّ اللَّهَ لَا يُحِبُّ الْفَرِحِينَ﴾. فالفرح الممدوح يردّ القلب إلى الاعتراف بالنعمة والعدل مع الناس، بينما يفضي الفرح المذموم إلى التعالي ونسيان الضعف البشري. وقد فصل ابن قيم الجوزية في «مدارج السالكين» هذه الثنائية بعناية، موضحًا أن سرور القلب بما ينفعه في معاده ومعاشه من الطاعة والعلم وصلة الرحم هو وقود يجدد الهمة ويخفف عناء الطريق، بخلاف فرح النفس بالاستعلاء أو الاستيلاء العابر الذي يتبعه خوف الفقد وحسرة الزوال. كما نبّه ابن الجوزي في «صيد الخاطر» إلى أن الاعتدال في الترويح المباح يرفع السآمة عن النفس ويحفظ صفاء الذهن لمواصلة العمل الجاد، لأن تحميل النفس فوق طاقتها دون فسحة سرور طيبة يولّد النفور والانقطاع لا الرصانة.',
        bodyEn:
          'The Quran draws a precise distinction in joy depending on its object and behavioral fruit. It explicitly commands rejoicing in divine grace and mercy in Surah Yunus (10:58), declaring that joy superior to material accumulation, while cautioning in the account of Korah in Surah al-Qasas (28:76) against exulting with arrogance and forgetfulness. Praiseworthy joy returns the heart to gratitude and fairness toward others, whereas blameworthy exultation breeds superiority and amnesia regarding human vulnerability. Classical scholar Ibn al-Qayyim elaborated this polarity in his treatise on spiritual stations, observing that gladness of heart over beneficial knowledge, faithful conduct, and loving kinship renews energy and lightens the journey, unlike prideful celebration over temporary dominance that breeds fear of loss and bitter regret. Ibn al-Jawzi likewise noted in his reflective essays that measured, wholesome recreation relieves mental fatigue and preserves clarity for serious work, because pressing the soul relentlessly without restorative delight generates aversion and burnout rather than steady maturity.',
        citationIds: ['REF-Q-001', 'REF-T-008', 'REF-T-016'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: نظرية التوسيع والبناء وآليات السكينة',
        headingEn: 'Psychological and Scientific Analysis: Broaden-and-Build Mechanisms',
        epistemicTag: 'P',
        bodyAr:
          'قدّمت أبحاث الانفعالات الإيجابية المحكّمة نقلةً معرفية في فهم وظيفة الفرح والسكينة. ففي دراسة باربرا فريدريكسون التأسيسية المنشورة عام ألفين وواحد حول نظرية التوسيع والبناء، تبيّن أن المشاعر الإيجابية المتزنة كالفرح والرضا والسكينة لا تقتصر أهميتها على الشعور اللطيف اللحظي، بل توسّع مؤقتًا مخزون الفرد من الانتباه والتفكير المرن والمبادرات السلوكية، وتبني على المدى الطويل موارد نفسية واجتماعية وجسدية دائمة تشمل القدرة على حل المشكلات وتعميق الروابط الإنسانية والتعافي الأسرع من آثار الإجهاد. فعلى خلاف انفعالات التهديد كالغضب والذعر التي تضيّق البصر لإتاحة استجابة دفاعية عاجلة، يتيح الفرح المتوازن استكشاف حلول إبداعية وتكوين شبكات دعم حقيقية. ومع ذلك تشير الأدبيات العلمية بوضوح إلى حدود مهمة تحول دون التبسيط: فالسعي القهري لرفع درجة السعادة أو إخفاء المشاعر السلبية في كل ظرف قد يأتي بنتيجة عكسية تزيد القلق وتُضعف التقبل الواقعي، كما أن الفرح المتزن يتأثر بالسياق الثقافي والدعم الاجتماعي والأمان المعيشي، ولا يختصر أسبابه في تمارين فردية معزولة عن عدالة العلاقات وظروف الحياة.',
        bodyEn:
          'Peer-reviewed affective science has shifted how psychologists understand the function of joy and serenity. In Barbara Fredrickson’s landmark 2001 paper introducing the broaden-and-build theory of positive emotions, evidence shows that balanced positive states such as joy, contentment, and calm serenity do far more than provide pleasant moments: they momentarily widen an individual’s scope of attention, flexible thinking, and behavioral options, and over time they build durable psychological, social, and physiological resources including creative problem-solving, deeper interpersonal bonds, and quicker recovery from stress arousal. Whereas threat emotions such as anger and panic narrow perceptual focus to drive urgent defense, steady joy opens space for exploration and supportive relationships. Yet empirical literature states firm limits against simplistic slogans. Compulsively chasing constant happiness or masking painful emotions often backfires by elevating anxiety and blocking honest adaptation. Furthermore, enduring joy is shaped by cultural meaning, relational safety, and material security, so it cannot be reduced solely to solitary mindset drills disconnected from real living conditions.',
        citationIds: ['REF-P-067'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي المتوازن: تنمية الفرح الطيب وحفظ الاعتدال',
        headingEn: 'Balanced Practice: Cultivating Wholesome Joy With Steadiness',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ تنمية الفرح الناضج من مهارات يومية بسيطة تحترم الطبيعة البشرية دون تكلّف. ومن أولها ممارسة التذوّق الواعي للّحظات الطيبة الصغيرة؛ كالوقوف برهة لتأمل وجبة هادئة أو حديث ودود أو نجاح جزئي بدل القفز الفوري إلى قائمة المهام التالية، لأن العجلة المستمرة تحرم الذاكرة من تثبيت الخبرة الإيجابية. ومنها أيضًا إشراك الآخرين في مصادر السرور عبر الكلمة الطيبة والهدية البسيطة وتقاسم أخبار النجاح بحياء وتقدير للفضل، مما يحوّل الفرح الفردي إلى رابطة اجتماعية دافئة. ويفيد الفرد أن يراجع دوافعه عند كل ابتهاج: هل يزيده هذا الفرح رحمة وتواضعًا وشكرًا، أم يثير في نفسه رغبةً في التباهي أو إغاظة الآخرين؟ وفي أوقات الانكسار أو الفقد لا ينبغي إرغام النفس على التصنّع؛ بل يُجمع بين الصدق مع الألم المشروع وبين إبقاء نافذة صغيرة للأمل والجمال الممكن، مع إدراك الفارق الواضح بين التفاوت الطبيعي في المزاج وبين حالات الخمول الشديد وفقدان المتعة المستمر أسابيع طويلة الذي يستدعي استشارة اختصاصي نفسي أو طبيب مرخّص للتقييم والدعم المهني المناسب.',
        bodyEn:
          'Cultivating mature joy begins with modest daily practices that respect human rhythm without theatrics. One effective habit is deliberate savoring of ordinary goodness—pausing briefly to notice a calm meal, a kind conversation, or a partial milestone instead of rushing immediately to the next task—so memory can consolidate positive experience. Sharing wholesome moments with others through warm words, thoughtful gestures, and humble gratitude also transforms private delight into durable relational warmth. A helpful reflective check asks whether a given excitement increases mercy, humility, and thankfulness or fuels boasting and rivalry. During seasons of grief or setback, pretending to be cheerful undermines honesty; steadier care honors legitimate sorrow while keeping a small window open for realistic hope and modest comfort. Finally, practical wisdom distinguishes everyday dips in mood from persistent, weeks-long inability to feel pleasure accompanied by exhaustion, which warrants evaluation and professional support from a licensed mental health clinician or physician.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الوقار الديني والعبوس الدائم مع أن الشرع يأمر بالفرح بفضل الله ورحمته.',
      'اعتبار الفرح والسكينة التزامًا بكبت الحزن أو تجاهل الأزمات الواقعية.',
    ],
    misconceptionsEn: [
      'Equating religious dignity with perpetual gloom even though scripture explicitly invites rejoicing in divine grace.',
      'Treating joy and serenity as a demand to suppress honest grief or ignore real hardships.',
    ],
    faqsAr: [
      {
        q: 'كيف أفرّق عمليًا بين الفرح المشروع والفرح بالبطر؟',
        a: 'راقب أثره في قلبك وسلوكك؛ فالفرح المشروع يورث الشكر والتواضع والإحسان للناس، أما البطر فيدفع للاستعلاء والانتقاص من الآخرين أو الغفلة عن الحقوق.',
      },
      {
        q: 'هل يعيب المؤمن أن يشعر بالضيق أحيانًا رغم سعيِه للسكينة؟',
        a: 'لا؛ فالضيق استجابة إنسانية طبيعية للألم والضغط، والمطلوب إدارته بحكمة وطلب الدعم عند استمراره لا التظاهر بانعدامه.',
      },
    ],
    faqsEn: [
      {
        q: 'How can one distinguish wholesome joy from arrogant exultation in practice?',
        a: 'Observe its behavioral fruit: grateful joy fosters humility and kindness toward others, whereas arrogant exultation fuels boasting, dismissal of others, and neglect of duties.',
      },
      {
        q: 'Does experiencing distress contradict seeking inner serenity?',
        a: 'No. Distress is a natural human response to loss and pressure; healthy maturity addresses it honestly and seeks support when persistent rather than pretending it does not exist.',
      },
    ],
    refIds: ['REF-I-001', 'REF-Q-001', 'REF-T-008', 'REF-T-016', 'REF-P-067'],
  },

  // 2. M03.B03.C01.S01.A08 — الخجل (Shyness & Shame)
  'M03.B03.C01.S01.A08': {
    articleId: 'M03.B03.C01.S01.A08',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: التمييز الضروري بين الحياء والخجل والعار النفسي',
        headingEn: 'Framing the Concept: Separating Modesty, Shyness, and Toxic Shame',
        epistemicTag: 'I',
        bodyAr:
          'يتطلب بحث «الخجل» تحريرًا مصطلحيًا حاسمًا لأن الاستعمال اليومي يخلط بين ثلاث ظواهر مختلفة جذريًا في معناها وأثرها: الحياء الأخلاقي، والخجل الاجتماعي العابر، والعار النفسي المعيق. فالحياء قوة وعيٍ وقيم تدفع الإنسان إلى اجتناب القبيح وحفظ الكرامة دون شلّ لقدرته على الكلام أو المطالبة بحقه، بينما يشير الخجل الاجتماعي إلى انكماش وحرج عند المواجهة أو الظهور أمام الغرباء وقد يكون سمة مزاجية لطيفة أو عائقًا عند اشتداده، أما العار النفسي فهو حكم قاسٍ وشامل يدمغ الذات كلها بالنقص والرفض فيولّد التواري والعزلة وربما الدفاع العدواني. وتظهر خطورة هذا الخلط في التربية الأسرية؛ فقد يُمدح طفل شديد القلق الاجتماعي بوصفه خجولًا مؤدبًا فيُترك دون مساعدة حتى تتعطل مهاراته الدراسية والمهنية، وقد يُنتقد آخر لديه حياء رصين فيُدفع إلى الجرأة المبتذلة. ويهدف هذا المدخل إلى رسم الفواصل الواضحة بين هذه الحالات لتمكين القارئ والمربي من تنمية الحياء الباني ومعالجة الخجل المعيق وتفكيك العار المؤذي، مع الحفاظ على حدود الإرشاد التربوي غير التشخيصي.',
        bodyEn:
          'Examining shyness and shame requires crisp conceptual boundaries because everyday speech blends three distinct experiences: moral modesty, social shyness, and corrosive shame. Moral modesty is a value-guided awareness that turns a person away from indecency while preserving dignity, clarity of speech, and willingness to uphold rightful claims. Social shyness refers to discomfort or behavioral inhibition in novel or evaluative encounters; in mild form it is a harmless temperament variation, though severe forms restrict participation. Shame, by contrast, is a global, harsh condemnation of the entire self as defective or unworthy, breeding withdrawal, secrecy, or defensive anger. Blurring these realities carries real costs in parenting and schools: a deeply anxious child may be praised as polite and left unsupported until academic and social functioning suffer, while a dignified youth may be pressured toward brash display. This entry maps each construct clearly so readers and educators can nurture principled modesty, ease disabling shyness, and disarm harmful shame within non-diagnostic educational boundaries.',
        citationIds: ['REF-T-010'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي واللغوي: الحياء بوصفه خُلقًا فاعلًا لا ضعفًا عاجزًا',
        headingEn: 'Scriptural and Lexical Foundation: Modesty as Moral Strength',
        epistemicTag: 'S',
        bodyAr:
          'يُعدّ الحياء في الهدي النبوي شعبةً أصيلة من الإيمان ومفتاحًا لحسن السلوك، كما جاء في الحديث المتفق عليه في صحيح البخاري (كتاب الإيمان) أن النبي صلى الله عليه وسلم قال: «الإِيمَانُ بِضْعٌ وَسِتُّونَ شُعْبَةً، وَالْحَيَاءُ شُعْبَةٌ مِنَ الإِيمَانِ»، وفي حديث آخر في صحيح البخاري (كتاب الأدب): «الحَيَاءُ لاَ يَأْتِي إِلَّا بِخَيْرٍ». ويلتقط الراغب الأصفهاني في «مفردات ألفاظ القرآن» الدقة اللغوية لهذا المفهوم؛ فمادة الحياء تعود إلى الانقباض عن القبائح والحرص على كمال الحياة المعنوية، أي إنها حركة حية لحماية القيمة وليست انكسارًا سلبيًا أمام البشر. ولذلك يفرّق الفقه والتربية الإسلامية بين الحياء المحمود وبين العجز الذي يمنع المسلم من السؤال عن الحق أو تعلم دينه أو رد المظالم؛ إذ كان الصحابة والصحابيات يسألون النبي صلى الله عليه وسلم في أدق شؤونهم التربوية والشرعية دون أن يوقعهم ذلك في الجرأة الفظة. ومن ثم فإن الخوف من سخرية الناس عند السؤال النافع، أو السكوت عن اعتداء صريح بدعوى الخجل، لا يندرج في الحياء الشرعي المحمود بل يحتاج إلى تقوية للشجاعة الأدبية وحسن البيان.',
        bodyEn:
          'In authentic Prophetic teaching, modesty stands as a vital branch of faith and a safeguard of conduct. A well-known narration recorded in Sahih al-Bukhari (Book of Faith) affirms that faith consists of over sixty branches and that modesty is one of them, while another report in the Book of Manners states that modesty brings nothing except good. Classical lexicographer al-Raghib al-Isfahani illuminated the linguistic root behind this term in his Quranic vocabulary lexicon: it relates to life and pulling back from what is morally ugly, signifying alert protection of integrity rather than passive paralysis in front of people. Accordingly, Islamic ethics distinguishes praiseworthy modesty from timidity that blocks asking honest questions, acquiring necessary knowledge, or addressing injustice. Companions—men and women alike—sought clarification from the Prophet on sensitive personal and legal matters without becoming abrasive or shameless. Remaining silent in the face of clear harm or avoiding useful learning out of fear of ridicule is therefore not virtuous modesty, but inhibition calling for principled courage and clear communication.',
        citationIds: ['REF-S-001', 'REF-T-010'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: الفرق بين الشعور بالذنب والعار والقلق الاجتماعي',
        headingEn: 'Psychological and Scientific Analysis: Guilt, Shame, and Social Anxiety',
        epistemicTag: 'P',
        bodyAr:
          'توضح مراجعة جون برايس تانغني وزميليه في دورية علم النفس السنوية عام ألفين وسبعة الفرق التجريبي العميق بين انفعال الذنب وانفعال العار بوصفهما انفعالين أخلاقيين متباينين. ففي الذنب ينصبّ التقويم على الفعل المحدد («لقد ارتكبتُ خطأً يمكن إصلاحه»)، وهو ما يحفّز على الاعتذار والتعويض وتغيير المسار. أما في العار فينصبّ التقويم القاسي على الذات بأكملها («أنا إنسان سيئ أو معيب»)، وهو ما يدفع إلى التواري والانكماش وتجنب المواجهة، بل أحيانًا إلى إلقاء اللوم على الآخرين دفاعًا عن كرامة مهددة. وعلى المستوى السريري توثّق المراجع التصنيفية المعاصرة مثل الدليل التشخيصي والإحصائي للاضطرابات النفسية والتصنيف الدولي للأمراض أن الخجل الاجتماعي حين يتحول إلى خوف شديد ومستمر من تقييم الآخرين يؤدي إلى تجنب المواقف الدراسية والمهنية، فإنه قد يرقى إلى اضطراب القلق الاجتماعي، وهو حالة قابلة للعلاج بفاعلية وليست ضعفًا أخلاقيًا. كما يبيّن آرون بيك في أدبيات العلاج المعرفي أن الأفكار التلقائية مثل «سيضحك الجميع مني» أو «خطئي الصغير يفضح قلة قدارتي» تغذّي حلقة التجنّب التي تحرم الشخص من فرصة اكتشاف أمان المواقف الواقعية.',
        bodyEn:
          'Tangney, Stuewig, and Mashek’s 2007 review of moral emotions in the Annual Review of Psychology demonstrates a decisive empirical contrast between guilt and shame. Guilt targets a specific behavior—judging that one did something wrong that can be repaired—which tends to motivate apology, amends, and behavioral change. Shame, however, delivers a harsh global verdict on the entire self as defective or unworthy, promoting hiding, withdrawal, and sometimes defensive hostility when pride feels threatened. At the clinical boundary, diagnostic frameworks including the fifth revised edition of the Diagnostic and Statistical Manual of Mental Disorders and the eleventh revision of the International Classification of Diseases recognize that social shyness crosses into social anxiety disorder when intense, persistent fear of scrutiny impairs schooling, employment, or relationships—a treatable condition rather than a moral failing. Aaron Beck’s cognitive therapy framework further clarifies how automatic predictions such as "everyone will ridicule me" drive avoidance cycles that block corrective feedback and keep threat beliefs artificially strong.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-070'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق التربوي والسلوكي: التدرج اللطيف وفصل الفعل عن قيمة الذات',
        headingEn: 'Educational and Behavioral Practice: Gradual Exposure and Self-Separation',
        epistemicTag: 'P',
        bodyAr:
          'يتعامل النهج المتوازن مع هذه المشاعر الثلاثة كلّ بحسب طبيعته. فالحياء الأخلاقي يُغذّى بالقدوة الحسنة وبثّ لغة الاحترام المتبادل داخل الأسرة دون توبيخ علني أو استهزاء بأجساد الأبناء وخواطرهم. أما العار المؤذي فيُفكَّك بتغيير اللغة الداخلية من حكم شامل على الشخص إلى تقييم محدد للسلوك؛ فبدل قول «أنا فاشل» يُقال «أحتاج إلى تحسين هذه المهارة في العرض»، مع ممارسة الاعتذار الواضح عن الأخطاء دون إذلال للنفس. وفي ما يخص الخجل الاجتماعي المعيق فإن أنجع وسيلة عملية هي التعرّض التدريجي المخطط: البدء بمواقف منخفضة التوتر مثل إلقاء التحية أو طرح سؤال واحد في مجموعة صغيرة، ثم التدرج نحو الحديث الأطول أو المشاركة في مجلس أوسع مع رصد الدليل الواقعي بعد كل محاولة بدل الاعتماد على التخيلات المتشائمة قبلها. ويُنصح المربون بتجنّب وصف الطفل أمام الآخرين بأنه «خجول لا يتكلم» لأن التكرار يرسّخ الهوية القيدية، وبتوجيه من يعاني تجنبًا شديدًا يعطّل دراسته أو عمله أو علاقاته إلى تقييم تخصصي لدى معالج نفسي معتمد يقدم برامج علاج معرفي سلوكي منظمة.',
        bodyEn:
          'A balanced response addresses each phenomenon according to its nature. Principled modesty grows through calm modeling and mutual respect at home rather than public shaming or mockery of children’s questions and bodies. Toxic shame loosens when inner and parental speech shifts from global identity labels to concrete behavioral feedback—replacing "I am defective" with "I need better preparation for this conversation"—paired with straightforward apologies free of self-humiliation. For disabling social shyness, the most reliable practical strategy is planned gradual exposure: starting with low-stakes steps such as offering a greeting or asking one question in a small group, then progressively taking on fuller discussions while noting real outcomes afterward rather than trusting fearful forecasts beforehand. Parents and teachers do well to avoid announcing labels like "he is too shy to speak" in front of peers, as repetition hardens limiting identities. When severe avoidance persistently disrupts study, work, or close relationships, consulting a licensed clinician trained in cognitive behavioral approaches provides structured, effective care.',
        citationIds: ['REF-P-003', 'REF-P-070'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين الحياء الشرعي الذي يثمر الكرامة والشجاعة وبين العار النفسي الذي يورث الانكماش واليأس.',
      'افتراض أن الخجل الاجتماعي الشديد لا يتغير لأنه طبيعة ثابتة لا تفيد معها التدريبات التدريجية.',
    ],
    misconceptionsEn: [
      'Equating virtuous modesty—which protects dignity and courage—with toxic shame that causes hiding and despair.',
      'Assuming severe social shyness is permanent and unchangeable through gradual skill-building or therapy.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الحياء المانع من قول الحق أو السؤال عن العلم محمودًا؟',
        a: 'لا؛ فالحياء المحمود يحمي من القبيح ولا يمنع من المطالبة بالحق أو تعلم ما ينفع الفرد وأسرته.',
      },
      {
        q: 'متى يحتاج الخجل الاجتماعي إلى استشارة اختصاصي نفسي؟',
        a: 'حين يمتد الخوف والتجنب أشهرًا ويعطّل الدراسة أو العمل أو العلاقات أو يسبب نوبات قلق جسدية قوية عند المواجهة.',
      },
    ],
    faqsEn: [
      {
        q: 'Is shyness that stops someone from asking questions or stating rightful boundaries virtuous modesty?',
        a: 'No. Principled modesty turns a person away from harm and indecency; it does not require silence over rightful needs or beneficial learning.',
      },
      {
        q: 'When should social shyness prompt professional consultation?',
        a: 'When fear and avoidance persist for months, impair schooling, work, or relationships, or trigger intense physical distress during ordinary encounters.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-010', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-070'],
  },

  // 3. M03.B03.C01.S01.A09 — الإحباط (Frustration)
  'M03.B03.C01.S01.A09': {
    articleId: 'M03.B03.C01.S01.A09',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: طبيعة الإحباط عندما يصطدم السعي بالعوائق',
        headingEn: 'Framing the Concept: Understanding Frustration When Effort Meets Obstacles',
        epistemicTag: 'I',
        bodyAr:
          'الإحباط تجربة نفسية يومية تنشأ حين يندفع الإنسان نحو هدف ذي قيمة ثم يصطدم بعائق خارجي أو قصور داخلي يمنع الوصول أو يؤخّر النتيجة المنتظرة. ولا تكمن خطورة الإحباط في لحظة الضيق الأولية نفسها، بل في الطريقة التي يفسّر بها المرء هذا التعطّل ويدير انفعاله بعده. فقد يتحول الإحباط غير المفهوم إلى غضب عارم على المحيطين، أو إلى استسلام مبكر ومقارنة مؤذية، أو إلى تشكيك شامل في الكفاءة الذاتية وجدوى المحاولة أصلًا. وتزداد حساسية الموضوع في بيئات العمل والدراسة والتربية الحديثة التي تروّج للنجاح الفوري والنتائج المضمونة، مما يجعل كثيرًا من الشباب أقل استعدادًا لتحمّل المسارات الطويلة وتعثّر المراحل الأولى. ويعالج هذا المدخل الإحباط بوصفه إشارة طبيعية تدعو إلى مراجعة التوقعات وتعديل الخطة وتطوير الصبر الفاعل، مع رسم حدّ واضح يفصل بين الضجر الموقفي العابر وبين اليأس المزمن أو الأعراض الاكتئابية التي تحتاج إلى دعم مهني متخصص.',
        bodyEn:
          'Frustration is an ordinary human reaction that arises when someone invests effort toward a valued goal and hits an external barrier or internal limitation that blocks or delays the expected result. The real danger lies less in the initial flash of annoyance than in how the person interprets the setback and manages the emotion that follows. Unexamined frustration can escalate into misdirected anger, premature quitting, painful comparisons, or sweeping doubts about one’s competence and the point of trying. The issue carries heightened weight in contemporary academic, career, and parenting environments saturated with promises of instant results, leaving many people underprepared for slow progress and early setbacks. This entry treats frustration as a natural signal calling for recalibrated expectations, strategic adjustment, and active patience, while maintaining a clear boundary between passing situational disappointment and chronic hopelessness or depressive symptoms that require licensed professional support.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'المنظور التراثي والأخلاقي: الصبر الفاعل وفقه المهل في بلوغ الغايات',
        headingEn: 'Heritage and Ethical Perspective: Active Patience and Realism About Timing',
        epistemicTag: 'T',
        bodyAr:
          'يحلل التراث الإسلامي النفسي ظاهرة الضجر واستعجال الثمرة باعتبارها أحد أوسع أبواب استنزاف الهمة وإضعاف البصيرة. وفي كتاب «صيد الخاطر» يرصد ابن الجوزي بدقة حالة النفس حين تملّ طول الطريق أو يتأخر عليها جواب ما ترجوه؛ فيبيّن أن الاستعجال يعمي الإنسان عن التقدّم الهادئ الذي تحقق فعلًا، ويحثّه على قطع المسير قبل نضج النتائج، وأن أنجع علاج لذلك هو تقسيم الطريق إلى منازل قريبة وتذكير النفس بحقيقة الابتلاء والتدرج في سنن الكون والحياة. فلا تنبت البذرة في يومها، ولا تستقيم مهارة راسخة دون تعثّر متكرر يعلّم صاحبه ما لا تعلّمه البدايات السهلة. ويؤكد هذا الفهم التراثي أن الصبر الممدوح ليس خمولًا ورضا بالعجز، بل هو ثبات وجداني يسمح باستئناف السعي برشد وهدوء، وتفريقٌ بين ما يملكه العبد من إخلاص العمل وإتقان الوسيلة وبين النتائج الخارجة عن تحكمه الكامل، مما يحفظ الكرامة الإنسانية من الانهيار عند كل عقبة عارضة.',
        bodyEn:
          'Classical Islamic moral psychology examined impatience and premature discouragement as major drains on resolve and clarity. In his reflective treatise capturing fleeting thoughts, Ibn al-Jawzi observed how the soul grows weary when a road runs longer than expected or hoped-for outcomes arrive late. Impatience blinds a person to steady gains already made and tempts abrupt abandonment right before fruition; its soundest remedy is breaking the path into manageable stages and remembering that gradual unfolding governs both nature and human learning. A seed does not sprout overnight, and durable competence never forms without repeated friction that teaches lessons easy beginnings cannot offer. This heritage perspective insists that praiseworthy patience is never passive resignation; it is steady emotional containment that allows renewed, wiser effort while clearly distinguishing what lies within personal stewardship—honest work and sound methods—from final outcomes beyond total human control.',
        citationIds: ['REF-T-016'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: توقّع الكفاءة الذاتية والتمييز بين أنماط الصبر',
        headingEn: 'Psychological and Scientific Analysis: Self-Efficacy and Forms of Patience',
        epistemicTag: 'P',
        bodyAr:
          'تشرح أدبيات علم النفس المعرفي والاجتماعي لماذا يواجه شخصان العائق نفسه باستجابتين متباينتين تمامًا. ففي النظرية المعرفية الاجتماعية التي أرساها ألبرت باندورا، تلعب الكفاءة الذاتية المدركة دورًا محوريًا في تحديد مقدار المثابرة عند مواجهة الصعوبات؛ فالمتعلم أو العامل الذي يعزو الإخفاق إلى استراتيجية قابلة للتعديل يتعامل مع الإحباط كفرصة للتعلم وإعادة التنظيم، بينما يراه من ينسب التعثّر إلى عجز ذاتي دائم دليلًا على حتمية الهزيمة. وتضيف أبحاث الانتباه والوظائف التنفيذية الموثّقة لدى إيسنك وكين أن الإحباط المرتفع يستنزف موارد الذاكرة العاملة ويزيد التصلب الذهني مما يصعّب ابتكار بدائل حلّ جديدة أثناء لحظة التوتر. وفي دراسة سارة شنيتكر عام ألفين واثني عشر حول الصبر والرفاه النفسي، اتضح أن الصبر ليس سمة واحدة بل يتوزع بين صبر شخصي مع الآخرين، وصبر في الشدائد الكبرى، وصبر في الإزعاجات اليومية، وأن هذه القدرة ترتبط بوضوح بتراجع الانفعال الغاضب وتحسّن السعي المتدرج نحو الأهداف وتحقيق الرضا النفسي عند مواجهة المعوّقات الواقعية.',
        bodyEn:
          'Cognitive and social psychology clarify why two people respond completely differently to the same barrier. In Albert Bandura’s social cognitive framework, perceived self-efficacy strongly governs persistence under pressure: individuals who attribute a setback to an adjustable strategy treat frustration as diagnostic feedback, whereas those attributing setbacks to fixed personal inadequacy interpret the same delay as proof of inevitable failure. Research on attention and executive function synthesized by Eysenck and Keane adds that intense frustration taxes working memory and narrows cognitive flexibility, making creative alternative solutions harder to spot while aroused. Sarah Schnitker’s 2012 empirical study of patience and well-being further distinguishes interpersonal patience, life-hardship patience, and daily-hassle patience, linking higher patience directly to lower anger reactivity, steadier long-term goal pursuit, and stronger psychological satisfaction when reality moves more slowly than planned.',
        citationIds: ['REF-P-004', 'REF-P-017', 'REF-P-071'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: إدارة العائق دون انفجار أو استسلام',
        headingEn: 'Practical Application: Navigating Barriers Without Outburst or Collapse',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ الإدارة الرشيدة للإحباط بفترة تهدئة قصيرة قبل اتخاذ أي قرار أو توجيه لوم؛ فالتوقف دقائق معدودة لإبطاء التنفس وتسمية الشعور بدقة («أنا محبط لأن الجدول تأخر») يخفض احتمال الردود المتسرعة. بعد ذلك يفيد تنفيذ مراجعة واقعية من ثلاث خطوات: ما الجزء الخارج عن سيطرتي تمامًا؟ وما الجزء القابل للتعديل في الخطة أو الموارد؟ وما أصغر خطوة مفيدة يمكن تنفيذها اليوم؟ ويساعد تفكيك الهدف الكبير إلى وحدات قصيرة قابلة للقياس على إعادة بناء الإحساس بالكفاءة ومنع الشعور بالعجز الكلي. كما يكتسب الإنسان مناعة أكبر حين يتدرّب على التمييز بين المثابرة الذكية وبين التصلّب العقيم؛ فإذا تكررت العقبة رغم تحسين الأسلوب فقد تكون الحكمة في تغيير المسار أو طلب إرشاد خبير أو إسناد جزء من المهمة لا في مضاعفة الإنهاك. وفي البيئات الأسرية يجدر بالوالدين عدم إسراع التدخل لإزالة كل عقبة صغيرة عن الطفل، بل مرافقته بدفء بينما يتدرب على تحمّل الضيق المؤقت وتجربة حل آخر، مع ملاحظة أن الإحباط المقرون بفقدان شامل للأمل أو اضطراب النوم والوظيفة يتطلب استشارة اختصاصي نفسي معتمد. ويتحسّن التكيّف الأسري والمهني كذلك عندما تُرسم التوقعات الزمنية والمادية بواقعية منذ البداية بدل الوعود المتضخّمة التي ترفع احتمالات الصدمة والإحباط المتكرر، لأن الشفافية المسبقة تمنح النفس استعدادًا هادئًا وتُبقي مساحة للمرونة وتبادل الدعم.',
        bodyEn:
          'Sound frustration management opens with a brief cooling interval before speaking or deciding: pausing for several minutes, slowing breathing, and naming the feeling accurately ("I feel frustrated because the timeline slipped") lowers the odds of impulsive reactions. Next, a structured three-step audit restores agency: identify what lies entirely outside control, isolate what can be adjusted in strategy or resources, and select the smallest workable step available today. Breaking ambitious goals into short measurable checkpoints rebuilds momentum and protects against all-or-nothing despair. Maturity also differentiates intelligent persistence from rigid stubbornness; when repeated effort under improved methods hits the same wall, wisdom may mean revising the path, seeking mentoring, or sharing the workload rather than multiplying exhaustion. Within families, caregivers help children grow resilient by remaining warmly present while letting them tolerate modest setbacks and try a second approach rather than rescuing them instantly. Whenever frustration hardens into pervasive hopelessness, sleep disruption, or functional impairment, licensed clinical support is warranted. Shared resilience in families and workplaces also climbs sharply when timelines, budgets, and effort expectations are set candidly from the start rather than inflated with promises that guarantee repeated shock. Clear realism softens surprise, protects mutual trust, and keeps energy available for calm adjustment and cooperative support.',
        citationIds: ['REF-I-001', 'REF-P-071'],
      },
    ],
    misconceptionsAr: [
      'اعتبار الصبر على الإحباط استسلامًا سلبيًا وقبولًا بالفشل مع أنه تنظيم للانفعال يسمح بتعديل الخطة.',
      'تفسير كل عائق على أنه دليل قاطع على عدم الكفاءة أو علامة على أن الطريق خاطئ بالكامل.',
    ],
    misconceptionsEn: [
      'Equating patience under frustration with passive surrender rather than emotional steadiness that enables strategic revision.',
      'Interpreting every setback as proof of personal incompetence or evidence that the entire path must be abandoned.',
    ],
    faqsAr: [
      {
        q: 'هل من الصحيح إبعاد الأطفال عن كل ما يثير إحباطهم؟',
        a: 'لا؛ فالحماية المفرطة تحرم الطفل من فرصة بناء التحمّل، والأفضل دعمه وجدانيًا أثناء مواجهة تحديات تناسب عمره.',
      },
      {
        q: 'كيف أعرف أن وقت تعديل الخطة قد حان بدل الاستمرار فيها؟',
        a: 'عندما تتأكد أنك اختبرت أساليب متعددة ومستنيرة وظلّ العائق البنيوي قائمًا أو تجاوزت التكلفة النفسية والمادية الجدوى المتوقعة.',
      },
    ],
    faqsEn: [
      {
        q: 'Should parents shield children from every frustrating task?',
        a: 'No. Overprotection blocks resilience; warm coaching through age-appropriate challenges teaches calm recovery and flexible problem-solving.',
      },
      {
        q: 'How can one tell when to adjust a goal rather than push harder?',
        a: 'When informed, varied attempts repeatedly hit the same structural barrier or when psychological and material costs outweigh realistic value.',
      },
    ],
    refIds: ['REF-T-016', 'REF-P-004', 'REF-P-017', 'REF-P-071', 'REF-I-001'],
  },

  // 4. M03.B03.C01.S01.A10 — الخذلان (Disappointment & Betrayal)
  'M03.B03.C01.S01.A10': {
    articleId: 'M03.B03.C01.S01.A10',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: ما الذي يميّز الخذلان عن خيبة الأمل العادية؟',
        headingEn: 'Framing the Concept: Disappointment Versus Relational Betrayal',
        epistemicTag: 'I',
        bodyAr:
          'يتشكل شعور الخذلان حين تنهار ثقة أو توقّع علائقي كان صاحبه يعوّل عليه في لحظة ضعف أو حاجة أو شراكة، فتجتمع في القلب صدمة المفاجأة مع ألم الفقدان المعنوي. ويختلف الخذلان عن خيبة الأمل العابرة تجاه حدث خارجي؛ لأن خيبة الأمل قد تتعلق بظرف طبيعي أو نتيجة مسابقة، بينما يمسّ الخذلان صورة الإنسان عن الأمان في علاقاته وعن قدرته على قراءة الناس من حوله. وتتجلى أهميته في أن الجرح الناتج عنه، إذا لم يُعالَج بوعي، يميل إلى التمدد عبر تعميمين قاسيين: إما إغلاق باب الثقة تمامًا والانكفاء على العزلة، وإما تعظيم الشك في الذات وتوجيه اللوم الجائر إلى النفس وحدها. وترمي هذه المقالة إلى تحليل الخذلان في أبعاده الأخلاقية والعلائقية والنفسية لمساعدة القارئ على استيعاب الصدمة دون فقدان البصيرة أو القدرة على التمييز بين الأشخاص، مع التأكيد أن حالات الخيانة الجسيمة أو الأذى العاطفي المتكرر تتجاوز الإرشاد العام وتتطلب دعمًا مهنيًا متخصصًا وحماية للحدود.',
        bodyEn:
          'Feeling let down or betrayed strikes when trusted support or relational expectation collapses precisely during vulnerability, need, or partnership, fusing surprise with acute moral grief. It differs from ordinary disappointment over external events: disappointment might follow weather canceling a trip or losing a contest, whereas betrayal wounds a person’s sense of relational safety and confidence in their own judgment of people. Its significance lies in the tendency of unhealed relational wounds to harden into two damaging generalizations: slamming shut the door to trust altogether through isolation, or turning blame ruthlessly inward as though betrayal proved personal foolishness. This article examines disappointment and betrayal across ethical, relational, and psychological dimensions so readers can process shock without losing discernment or painting every human being with one brush. Severe betrayal, abuse, or repeated emotional harm extend beyond general education and warrant boundary protection and specialized clinical support.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'المنظور التراثي والأخلاقي: حفظ المروءة وتنزيل الناس منازلهم',
        headingEn: 'Heritage and Ethical Perspective: Realistic Expectations and Guarded Dignity',
        epistemicTag: 'T',
        bodyAr:
          'تناول علماء الأخلاق في التراث الإسلامي ألم انقطاع المودّة وتبدّل الإخوان بكثير من الصدق والاتزان النفسي. ففي «الأخلاق والسير في مداواة النفوس» نصح ابن حزم الأندلسي بتعديل التوقعات من البشر وترك التعليق المطلق بوفاء لم يختبره الزمن، لأن الناس عرضة للضعف والخوف وتقلب المصالح، وحذّر من الانخداع بالكلام المعسول وحده دون ميزان المواقف الفعلية. كما نبّه ابن الجوزي في «صيد الخاطر» إلى أن العبد الذي يسند طمأنينته كلها إلى الخَلق يضاعف جراحه حين يتخلّون عنه، وأن ربط القلب أولًا بكمال الخالق وحفظه لا يعني الجفاء مع الناس، بل يمنح الإنسان قدرة أكبر على الصفح عند الهفوات والاتزان عند الجفاء. وتدعو هذه الحكمة التراثية إلى مسارين متكاملين: إنصاف من قصّر بعجز لا بسوء قصد، وصيانة النفس من تكرار تسليم الأمان الكامل لمن أثبتت المواقف المتتابعة نقضه للعهود، لأن المروءة تجتمع مع الحذر الرشيد ولا تستلزم السذاجة المتكررة.',
        bodyEn:
          'Classical Muslim moralists wrote candidly about the sting of broken loyalty and shifting friendships. In his treatise on character and remedies for the soul, Ibn Hazm counseled calibrating expectations of human beings and avoiding absolute emotional reliance on untested promises, since people fluctuate under fear, weakness, and competing interests. Smooth speech alone, he observed, is a poor substitute for proven reliability under stress. Ibn al-Jawzi added in his reflective writings that staking one’s entire peace on fellow creatures magnifies anguish whenever they falter; anchoring ultimate trust in divine steadiness does not promote cold detachment from humanity, but equips a person to forgive minor lapses and stay grounded through neglect. Together these insights teach two balanced disciplines: giving fair grace to those who fell short through genuine limitation rather than malice, while refraining from handing repeated full trust to anyone whose consistent conduct breaks commitments. Honor pairs naturally with wise caution rather than blind repetition.',
        citationIds: ['REF-T-004', 'REF-T-016'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: خرق التوقعات، والتعلق، وأثر الندم وخيبة الأمل',
        headingEn: 'Psychological and Scientific Analysis: Broken Expectations and Attachment',
        epistemicTag: 'P',
        bodyAr:
          'يفهم علم النفس هذا الألم عبر تلاقي مسارين علميين مترابطين: سيكولوجية خرق التوقعات ونظرية التعلق. ففي دراسة مارسيل زيلينبرغ وزملائه عام ألفين حول الندم وخيبة الأمل، يظهر فرق وجداني واضح بين الانفعالين؛ إذ يرتبط الندم بالتفكير في قرار شخصي كان يمكن تغييره مما يثير رغبة في تصحيح المسار أو لوم الذات، بينما تنشأ خيبة الأمل والخذلان من فشل نتيجة أو طرف خارجي كان متوقعًا منه أداء دوره، فتُشعل شعورًا بالعجز والرغبة في الانسحاب وحماية النفس. وتضيف نظرية التعلق التي وضع أسسها جون بولبي أن شدة وقع الخذلان لا تتحدد بحجم الحادثة الظاهرية فحسب، بل بمستوى القرب العاطفي والاعتمادية السابقة في العلاقة؛ لأن انكسار الثقة مع شريك حياة أو والد أو صديق عمر يفعّل أنظمة التهديد والإنذار كما لو كان خطرًا وجوديًا يهدد الأمان الأساسي. وتوضح هذه القراءة لمَ يعيد الخذلان فتح جروح قديمة، ولماذا يحتاج التعافي إلى استعادة الإحساس بالأمان التدريجي بدل الاكتفاء بعبارات نسيان متسرعة.',
        bodyEn:
          'Psychological research illuminates this pain through the intersection of expectancy-violation research and attachment theory. Zeelenberg and colleagues’ 2000 investigation of regret and disappointment shows a sharp experiential divide: regret centers on a choice one believes could have been made differently, triggering self-blame or corrective longing, whereas disappointment follows a shortfall in an expected outcome or trusted agent, eliciting helplessness, withdrawal, and protective distance. John Bowlby’s attachment framework adds that the severity of betrayal depends not solely on the visible incident but on the depth of prior emotional reliance. When trust fractures with a spouse, parent, or lifelong friend, core threat and alarm systems activate as though foundational safety itself were in danger. This explains why a single breach can revive older unresolved wounds and why genuine recovery requires gradually rebuilding felt safety rather than rushing past pain with slogans about moving on immediately.',
        citationIds: ['REF-E-001', 'REF-P-079'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: التعافي المتدرج دون تحجّر أو تكرار الأذى',
        headingEn: 'Practical Application: Gradual Healing Without Hardening or Repeating Harm',
        epistemicTag: 'I',
        bodyAr:
          'يمرّ التعافي الصحي من الخذلان بمراحل متدرجة لا يُختصر فيها الألم بالقوة. تبدأ المرحلة الأولى بالاعتراف الصادق بالجرح وتسميته وتقبّل الحزن الطبيعي المصاحب لفقدان الصورة المثالية عن العلاقة، ثم فصل مسؤولية الفاعل عن تقييم الذات؛ فأمانة الإنسان وحسن نيته لا تصبحان عيبًا لمجرد أن غيره لم يحفظ العهد. وبعد هدوء الصدمة الأولى تأتي مرحلة الفرز العاقل للأدلة: هل كان ما حدث خطأً معزولًا يعترف به صاحبه ويستعد لإصلاحه، أم نمطًا متكررًا من النقض والإنكار؟ ففي الحالة الأولى قد يكون التسامح المقترن بحدود أوضح طريقًا للترميم، وفي الحالة الثانية يُعد التباعد المهذّب وحماية الأسرار والمصالح إجراءً حكيمًا لا يناقض حسن الخلق. كما يُنصح بتدريج الثقة في العلاقات المستقبلية بحيث تُبنى على ملاحظة الثبات بمرور الوقت بدل الانفتاح الكلي الفوري، ومشاركة الألم مع مستشار أمين أو اختصاصي نفسي معتمد إذا أثر الجرح على النوم أو الثقة اليومية أو القدرة على إقامة روابط صحية جديدة. ويسهم توثيق الخاطرة أو التحدث الهادئ مع مستمع أمين محايد في تحويل الألم الصامت المبهم إلى فهم متماسك يمكن تحمله وتجاوزه بسلام. كما أن الحفاظ على الروتين اليومي الأساسي من النوم والغذاء والعمل المتوازن يحمي الجسد والعقل من الانهيار أثناء فترات الحزن العلائقي، ويبقي نافذة التعلّم والتجدد مفتوحة أمام علاقات مستقبلية تقوم على الوضوح والتكافؤ والوفاء المتبادل.',
        bodyEn:
          'Healthy recovery from betrayal unfolds in deliberate stages rather than forced toughness. It starts with naming the wound honestly and allowing natural grief over the loss of the relationship as it once felt, followed by separating the other party’s choices from one’s own worth: acting sincerely and trusting in good faith are not flaws simply because someone broke a covenant. Once initial shock subsides, sober evaluation examines patterns rather than excuses: was the breach an isolated failure accompanied by accountability and repair, or a recurring pattern of neglect and denial? Isolated failure may allow cautious forgiveness paired with clearer boundaries, whereas persistent betrayal justifies dignified distance and protection of one’s private trust and well-being without violating ethical character. Moving forward, trust is safest when rebuilt gradually through observed consistency over time rather than instant full exposure. When betrayal impairs sleep, daily trust, or the ability to form safe relationships, consulting a trusted advisor or licensed clinician offers essential support. Putting the experience on paper or unpacking it with a calm, trustworthy confidant also turns vague private ache into coherent understanding that can gradually heal. Guarding basic rhythms of sleep, nutrition, and steady work keeps mind and body anchored through seasons of relational grief while leaving the door open for healthier future bonds built on clarity and mutual reliability.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'مساواة الحذر الرشيد بعد الخذلان بسوء الظن المرضي أو قطيعة الناس جميعًا.',
      'تفسير التسامح الشرعي على أنه إلزام بالعودة إلى نفس مستوى الثقة والانكشاف دون أدلة إصلاح.',
    ],
    misconceptionsEn: [
      'Equating measured caution after betrayal with pathological paranoia or cutting off humanity altogether.',
      'Interpreting forgiveness as an obligation to restore identical access and trust without genuine accountability.',
    ],
    faqsAr: [
      {
        q: 'هل يجب أن أسامح فورًا بعد خذلان شديد؟',
        a: 'لا يُلزم الإنسان بالقفز فوق جرحه فورًا؛ فالصفح مسار قلبي يبدأ بحماية الحدود والهدوء، ولا يعني التنازل عن حق الأمان أو تجاهل تكرار الأذى.',
      },
      {
        q: 'كيف أحمي نفسي من أن يتحول الخذلان إلى قسوة على الجميع؟',
        a: 'بتمييز الشخص الذي نقض العهد عن غيره، وربط الثقة بالتدرّج والمواقف بدل التعميمات المطلقة من مثل «كل الناس خائنون».',
      },
    ],
    faqsEn: [
      {
        q: 'Must someone forgive immediately after a severe betrayal?',
        a: 'No. Healing cannot be rushed; letting go of bitterness is a gradual process grounded in calm boundaries and does not erase safety or ignore ongoing harm.',
      },
      {
        q: 'How can one prevent betrayal from hardening into universal cynicism?',
        a: 'Keep responsibility tied to the specific individual who broke trust and calibrate future trust through gradual consistency rather than sweeping claims about everyone.',
      },
    ],
    refIds: ['REF-T-004', 'REF-T-016', 'REF-E-001', 'REF-P-079', 'REF-I-001'],
  },

  // 5. M03.B03.C01.S01.A11 — الامتنان (Gratitude)
  'M03.B03.C01.S01.A11': {
    articleId: 'M03.B03.C01.S01.A11',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: الامتنان كوعيٍ بالنعم لا كإنكار للمشقة',
        headingEn: 'Framing the Concept: Gratitude as Lucid Recognition, Not Denial',
        epistemicTag: 'I',
        bodyAr:
          'يتجاوز الامتنان مجرّد التلفظ بعبارات الشكر الاجتماعية الآلية؛ إنه موقف إدراكي ووجداني يلتقط ما في حياة الإنسان من عطاء وتيسير وفضل متبادل دون أن يعمى عن الصعوبات القائمة. وتكتسب دراسة الامتنان وزنًا متزايدًا في عالم تتسابق فيه المنصات الرقمية على إبراز النقص والمقارنة والتنافس، مما يجعل العين البشرية تتعود تلقائيًا على رصد ما يغيب وإغفال ما هو حاضر من صحة ومأوى ومودّة. وفي الوقت نفسه يحتاج المفهوم إلى حماية صريحة من التوظيف السطحي الذي يُعرف بالإيجابية السامة، حيث يُستخدم شعار الشكر لإسكات المظلوم أو مطالبة المرهق بكتمان وجعه وكأن الامتنان يناقض طلب الحق أو التعبير عن الحزن. ويقدّم هذا المدخل الامتنان بوصفه ممارسة ناضجة تجمع بين الاعتراف الصادق بالنعمة وتقدير أسبابها الإنسانية والربانية وبين الواقعية الرحيمة عند مواجهة الأزمات، مع رسم حدود واضحة لا تجعل منه بديلًا عن العدالة أو العلاج المهني.',
        bodyEn:
          'Gratitude stretches far beyond polite social phrasing; it is a cognitive and emotional stance that actively recognizes gifts, ease, and mutual kindness in one’s life without denying real hardship. Studying gratitude matters urgently in an environment where digital platforms relentlessly spotlight scarcity, status, and comparison, training human attention to scan automatically for what is missing while overlooking present health, shelter, and affection. At the same time, the concept must be protected from hollow misuse—so-called toxic positivity—that weaponizes gratitude to silence legitimate grievance or shame exhausted people for voicing pain, as though thankfulness forbade seeking justice or mourning loss. This entry frames gratitude as a mature practice joining honest appreciation of blessings and human kindness with compassionate realism during crisis, clearly preserving the boundary between healthy reflection, fair problem-solving, and professional mental health care.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'المنظور التراثي والأخلاقي: أركان الشكر بين القلب واللسان والجوارح',
        headingEn: 'Heritage and Ethical Perspective: Gratitude in Heart, Speech, and Action',
        epistemicTag: 'T',
        bodyAr:
          'يشغّل مفهوم الشكر مكانةً مركزية في التزكية الإسلامية تتجاوز الشعور الباطني إلى التزام أخلاقي متكامل. فقد أوضح ابن قيم الجوزية في «مدارج السالكين» أن الشكر يقوم على ثلاثة أركان متلازمة لا يغني أحدها عن الآخر: اعتراف القلب بالنعمة ونسبتها إلى المنعم، والثناء باللسان وإظهار الفضل وتقدير أسبابه من الناس، وتسخير الجوارح والوقت والمال في ما يرضي الله وينفع الخلق. وبذلك يفترق الشكر التراثي عن الرضا المخدّر؛ لأنه يولّد مسؤولية عملية وبذلًا وإصلاحًا بدل الركون إلى الكسل أو اللامبالاة. كما يبرز هذا التحليل أن العرفان تجاه إحسان البشر جزء لا يتجزأ من أخلاق الشكر، لأن تهميش معروف الوالدين والزوج والأصدقاء والزملاء يضعف الروابط الإنسانية ويزرع الجفاف الاجتماعي، في حين أن التعبير الصريح عن التقدير يعيد إحياء الأمان والمبادرة الطيبة داخل الأسرة والمجتمع دون تكلّف أو مبالغة.',
        bodyEn:
          'In classical Islamic ethics, gratitude occupies a central place extending far past inward sentiment into integrated moral conduct. In his analysis of spiritual stations, Ibn al-Qayyim explained that true thankfulness rests upon three inseparable pillars: acknowledging the blessing in the heart and tracing it to its ultimate Giver, voicing appreciation openly with the tongue—including honoring the human hands through whom kindness arrives—and stewarding one’s capacities, time, and resources in constructive service. Framed this way, heritage gratitude never acts as a sedative encouraging passivity; it generates active stewardship and fairness. Equally vital is honoring human benevolence: neglecting to appreciate parents, spouses, friends, or colleagues erodes relational warmth and encourages cynicism, whereas straightforward, sincere acknowledgment restores trust and mutual generosity within households and communities without flattery or exaggeration.',
        citationIds: ['REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: نتائج التجارب على اليوميات والرفاه العلائقي',
        headingEn: 'Psychological and Scientific Analysis: Experimental Gratitude Evidence',
        epistemicTag: 'P',
        bodyAr:
          'وثّق علم النفس التجريبي آثار ممارسة الامتنان في دراسات منضبطة لعلّ أبرزها بحث روبرت إيمونز ومايكل ماكولوه عام ألفين وثلاثة المنشور في مجلة الشخصية وعلم النفس الاجتماعي، حيث قُسم المشاركون عشوائيًا إلى مجموعات تدوّن أسبوعيًا إما ما تشعر تجاهه بالامتنان أو ما أزعجها أو أحداثًا محايدة. وأظهرت النتائج أن مجموعة الامتنان أبلغت عن تفاؤل أعلى ومؤشرات أفضل للرفاه الذاتي وأعراض جسدية مزعجة أقل وتقدّم أوضح نحو الأهداف الشخصية، فضلًا عن استعداد أكبر لتقديم الدعم الاجتماعي للآخرين. وتتقاطع هذه الملاحظات مع تأكيدات كارل روجرز وأبراهام ماسلو حول قيمة التقدير الأصيل للتجربة الحية وتراجع الاعتماد المرضي على المقارنة والاستحقاق الوهمي في صون الصحة النفسية. غير أن الأبحاث اللاحقة تنبّه بإنصاف إلى حدود حجم الأثر: فمذكرات الامتنان أداة مساندة معتدلة الفاعلية وليست علاجًا سحريًا للاكتئاب الشديد أو الصدمات أو الفقر القاسي، وتؤتي ثمارها القصوى حين تكون صادقة ومحددة ومتكيفة مع واقع الشخص لا مجرد نسخ ميكانيكي لعبارات مكررة.',
        bodyEn:
          'Experimental psychology has documented gratitude’s effects through controlled trials, most notably Robert Emmons and Michael McCullough’s 2003 study in the Journal of Personality and Social Psychology. Across randomized groups recording weekly blessings, hassles, or neutral events, participants practicing gratitude reported higher optimism, stronger subjective well-being, fewer bothersome physical complaints, steadier progress toward personal goals, and greater willingness to support others. These findings align with earlier humanistic insights from Abraham Maslow and Carl Rogers regarding the value of fresh appreciation of lived experience over rigid entitlement and chronic comparison. At the same time, methodological reviews rightly highlight modest effect sizes and clear boundaries: gratitude journaling is a helpful everyday support rather than a standalone cure for severe depression, trauma, or acute economic hardship. Its benefits peak when reflections are specific, sincere, and anchored in lived reality instead of turning into repetitive, mechanical slogans.',
        citationIds: ['REF-P-015', 'REF-P-016', 'REF-P-058'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: تحويل التقدير إلى عادة يومية صادقة',
        headingEn: 'Practical Application: Turning Appreciation Into an Honest Daily Habit',
        epistemicTag: 'I',
        bodyAr:
          'لتجنب تحول الامتنان إلى واجب ثقيل أو عبارات جوفاء، يُنصح بتخصيص دقائق محدودة مرتين أو ثلاث مرات أسبوعيًا لكتابة ثلاثة أمور محددة تستحق التقدير مع سبب واحد واضح لكل منها؛ إذ يعمّق التحديد أثر الذكرى مقارنة بالعموميات الجاهزة مثل «الحمد لله على الصحة فقط». ويفيد كثيرًا نقل الامتنان من الدفتر الخاص إلى العلاقة الحية عبر إرسال رسالة قصيرة أو قول كلمة واضحة لأحد الوالدين أو الشريك أو الزميل تحدد الفعل الذي أثّر فيك إيجابًا. وفي أوقات الأزمات لا يُشترط افتعال السرور، بل يكفي التقاط نافذة صغيرة حقيقية للثبات كوجود شخص أمين يسمعك أو توفر مساعدة طبية أو فرصة للراحة، مع مواصلة العمل على حل المشكلة أو طلب الدعم المهني. كما ينبغي في تربية الأبناء ربط الشكر بتقدير الجهد وتفهم من يفتقرون إلى بعض النعم، مما يصنع حسًا متزنًا بالمسؤولية والتكافل يجمع بين الرضا والرحمة دون مقارنة متكلفة. وبذلك يتحول الامتنان من تمرين ذهني محدود في لحظة هدوء إلى عدسة تربوية واجتماعية دائمة توازن بين رؤية ما أُعطي لك وبين الإنصاف لمن يبذلون الجهد من حولك. وعندما يتربى الفرد والأسرة على ملاحظة التفاصيل العادية كأمان البيت وتعاون الأخوة وتيسّر الدواء والعلم، تتقلّص حدة السخط المقارن ويتسع الصدر للاحتمال والإحسان، دون أن تُسلب من الإنسان حريته في إصلاح النقص أو المطالبة بحقوقه العادلة أو طلب الرعاية النفسية حين يتعقد الألم.',
        bodyEn:
          'To keep gratitude genuine rather than turning it into a chore or hollow mantra, practicing two or three times per week often works better than forced daily repetition: note three specific blessings along with one concrete reason each mattered, because specificity deepens encoding far beyond vague generic phrases. Equally rewarding is shifting appreciation out of private notebooks into real relationships by sending a short message or voicing clear thanks to a parent, spouse, friend, or colleague naming the exact gesture that helped. During acute crisis, forcing cheerful thoughts feels dishonest; instead, it suffices to notice one steady anchor—a loyal listener, access to medical care, or an hour of rest—while actively addressing the problem or seeking clinical help. When raising children, pairing gratitude with recognition of human effort and awareness of others’ needs cultivates balanced stewardship and empathy free of guilt or artificial comparison. Over time, gratitude shifts from an isolated reflective exercise into an enduring relational lens balancing awareness of what one holds against fair recognition of the people whose effort sustains daily life. Households that practice noticing ordinary gifts—safe shelter, cooperative siblings, accessible learning, dependable care—experience less comparative resentment and wider capacity for patience and generosity. Crucially, that calm appreciation never strips away anyone’s freedom to address genuine wrongs, request fair support, or seek clinical care when emotional pain runs deep.',
        citationIds: ['REF-I-001', 'REF-P-058'],
      },
    ],
    misconceptionsAr: [
      'استعمال الامتنان كأداة لإسكات الشكوى المشروعة أو إنكار الظلم والألم النفسي الحقيقي.',
      'حصر الشكر في الكلمات الذهنية دون التعبير عنه للناس أو توظيف النعم في الإحسان.',
    ],
    misconceptionsEn: [
      'Using gratitude to silence legitimate grievances or deny genuine injustice and emotional pain.',
      'Limiting thankfulness to private thoughts without voicing appreciation to others or practicing stewardship.',
    ],
    faqsAr: [
      {
        q: 'هل يفقد تمرين الامتنان أثره إذا تحول إلى قائمة يومية روتينية؟',
        a: 'نعم قد يضعف أثره مع التكرار الآلي، لذلك يُنصح بالتنويع والاكتفاء بمرتين أو ثلاث أسبوعيًا مع ذكر تفاصيل دقيقة ومتجددة.',
      },
      {
        q: 'كيف أمارس الامتنان أثناء مرور بحزن أو ضائقة حقيقية؟',
        a: 'لا تُلزم نفسك بإنكار الحزن؛ بل اعترف بالضائقة أولًا، ثم لاحظ أي دعم أو ثبات صغير يرافقك دون مقارنة مؤذية.',
      },
    ],
    faqsEn: [
      {
        q: 'Can gratitude journaling lose effectiveness if done mechanically every day?',
        a: 'Yes. Routine repetition can dull reflection; focusing on two or three weekly sessions with fresh, concrete details sustains depth.',
      },
      {
        q: 'How can someone practice gratitude during genuine grief or hardship?',
        a: 'Do not deny the pain; acknowledge the hardship honestly first, then notice small steady anchors of care or relief without guilt.',
      },
    ],
    refIds: ['REF-T-008', 'REF-P-015', 'REF-P-016', 'REF-P-058', 'REF-I-001'],
  },

  // 6. M03.B03.C01.S01.A12 — التعاطف (Empathy & Compassion)
  'M03.B03.C01.S01.A12': {
    articleId: 'M03.B03.C01.S01.A12',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: التعاطف الواعي مقابل الذوبان الانفعالي واللامبالاة',
        headingEn: 'Framing the Concept: Grounded Compassion Versus Emotional Contagion',
        epistemicTag: 'I',
        bodyAr:
          'يتناول هذا المدخل التعاطف والرحمة بوصفهما حجر أساس في جودة العلاقات الإنسانية والعمل التربوي والإغاثي والصحي. غير أن الاستخدام الدارج كثيرًا ما يجمع تحت كلمة «التعاطف» حالتين متباينتين في أثرهما النفسي: القدرة على فهم شعور الآخر وتقديم عون رصين يحفظ كرامته، والانجراف العاطفي التام داخل ألمه حتى ينهك المتعاطف ويعجز عن المساعدة الفاعلة. ومن ناحية مقابلة، قد يتخوف بعض الناس من إظهار الرحمة خشية استغلالهم أو اتهامهم بالضعف، فينحدرون إلى برود وجداني يفقر البيت وبيئة العمل من الأمان. وتبرز حاجة القارئ هنا إلى تمييز دقيق يحمي المربين والأطباء ومقدمي الرعاية والأصدقاء من الاحتراق النفسي، ويصوغ نموذجًا راشدًا للتعاطف يجمع بين رقة القلب ووضوح الحدود والمسؤولية الواقعية عن الذات والآخر معًا، دون إلغاء الحاجة إلى الدعم المهني في حالات الأذى أو الأزمات الحرجة.',
        bodyEn:
          'This entry examines empathy and compassion as foundations of healthy relationships, education, healthcare, and community support. Everyday usage often merges two sharply different states under the single label of empathy: perceiving another person’s experience clearly enough to offer steady, dignified help, versus absorbing their distress so completely that the helper becomes overwhelmed and ineffective. At the opposite extreme, fear of seeming weak or being exploited leads some people into emotional detachment that starves families and workplaces of warmth and safety. Readers—especially parents, teachers, clinicians, caregivers, and friends—benefit from clear distinctions that prevent burnout while nurturing genuine care. This article articulates a grounded model joining tenderness of heart with clean personal boundaries, recognizing mutual responsibility without substituting informal sympathy for crisis protection or professional clinical care.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي والإنساني: الرحمة المقرونة بالإنصاف والحكمة',
        headingEn: 'Scriptural and Humanistic Foundation: Mercy Paired With Fairness',
        epistemicTag: 'S',
        bodyAr:
          'تضع السنة النبوية الصحيحة الرحمة والمحبة المتبادلة في صميم بنية المجتمع المسلم، كما في الحديث الثابت في صحيح البخاري (كتاب الأدب): «لَا يَرْحَمُ اللَّهُ مَنْ لَا يَرْحَمُ النَّاسَ»، وحديث «مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ...» المتفق عليه في معناه والمروي في الصحيحين. وفي هذا التصور النبوي تتجاوز الرحمة شعورًا لحظيًا رقيقًا لتصبح استجابة أخلاقية متزنة تشمل الإنصات للضعيف، وحفظ ستره، وإغاثته بقدر الوسع، دون إهدار الحقوق أو تعطيل العدل. كما يبرز في السيرة النبوية أن النبي صلى الله عليه وسلم كان يوازن بين أعمق مشاعر الرأفة بالمرضى والصغار والمكلومين وبين الحزم الواضح عند انتهاك الحقوق أو التواكل أو الأذى. وبالمثل تؤكد أدبيات منظمة الصحة العالمية في الإرشاد الوقائي أن الاستماع الهادئ الخالي من الأحكام الجارحة والمهينات يُعد عاملًا محوريًا في تخفيف العزلة ومساندة المتأزمين، بشرط إقرانه بالإحالة السريعة للمختصين عند ظهور مؤشرات خطر أو انهيار حاد.',
        bodyEn:
          'Authentic Prophetic teachings anchor mercy and mutual care at the core of communal life. Sahih al-Bukhari (Book of Manners) records the principle that God does not show mercy to those who withhold mercy from people, and authentic reports in the two canonical collections liken believers in mutual affection, compassion, and care to a single living body. In this Prophetic ethic, compassion moves beyond a fleeting tender feeling to steady moral action: listening to the vulnerable, protecting privacy, and offering feasible assistance without abandoning fairness or truth. Across Prophetic conduct, deep tenderness toward children, the sick, and the grieving worked seamlessly beside principled firmness whenever rights were violated or harm needed stopping. Similarly, World Health Organization preventive guidance underscores that calm, nonjudgmental listening serves as a meaningful protective factor against isolation during distress, provided caring listeners promptly connect individuals to qualified professionals whenever crisis warning signs emerge.',
        citationIds: ['REF-S-001', 'REF-E-002'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التمييز العصبي والسلوكي بين العدوى الانفعالية والرحمة',
        headingEn: 'Psychological and Scientific Analysis: Neural Distinctions of Empathy and Compassion',
        epistemicTag: 'P',
        bodyAr:
          'أضافت أبحاث علم الأعصاب الاجتماعي نقلة حاسمة في فهم ظاهرة الاحتراق العاطفي عند مقدمي الرعاية. ففي المراجعة المحكّمة لتانيا سينغر وأولغا كليميكي عام ألفين وأربعة عشر في دورية علم الأحياء المعاصر، تبيّن وجود فرق واضح بين «المعاناة التعاطفية» التي تمثّل عدوى انفعالية تجعل المرء يشعر بذات الألم المرهق الذي يعيشه الآخر فتثير الرغبة في الانسحاب والتجنب، وبين «الرحمة الفاعلة» التي تجمع بين الوعي بألم الآخر وبين الدفء والرغبة الهادئة في المساعدة وتنشّط شبكات دماغية مرتبطة بالرعاية والصمود والمبادرة الإيجابية. وتنسجم هذه النتيجة مع ما أبرزته أدبيات كارل روجرز حول الفهم التعاطفي الدقيق الذي يمسك بعالم الآخر «كما لو كان» عالمه دون أن يفقد المعالج أو المستمع إدراكه الحقيقي لشرط «كما لو»، أي دون ذوبان الحدود الشخصية. كما توضح أبحاث الإدراك الاجتماعي التي لخصها إيسنك وكين أن قراءة مشاعر الآخرين عرضة للخطأ والافتراضات الشخصية إذا لم تُختبر بالسؤال المفتوح والإنصات المتأني.',
        bodyEn:
          'Social neuroscience has introduced a decisive insight for preventing caregiver burnout. In Tania Singer and Olga Klimecki’s 2014 review in Current Biology, researchers distinguish "empathic distress"—an automatic emotional contagion that mirrors another person’s suffering and drives exhaustion and withdrawal—from active "compassion," which combines clear awareness of suffering with warmth, steadiness, and motivation to help while engaging neural circuits associated with care and resilience. This empirical distinction mirrors Carl Rogers’s classic emphasis on accurate empathic understanding: stepping into another person’s frame of reference as if it were one’s own without ever losing the crucial "as if" boundary separating self from other. Cognitive research synthesized by Eysenck and Keane further cautions that guessing someone else’s inner state relies on fallible inferences unless checked through open questions and attentive listening rather than hasty mind-reading.',
        citationIds: ['REF-P-004', 'REF-P-016', 'REF-P-078'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: خطوات الإنصات الرحيم دون إنهاك أو تسلّط',
        headingEn: 'Practical Application: Steps for Compassionate Listening Without Burnout',
        epistemicTag: 'I',
        bodyAr:
          'يمارس الفرد التعاطف الرشيد عبر ثلاث خطوات مترابطة. أولها الحضور والإنصات المخلص دون مقاطعة أو قفز سريع لإصدار النصائح والحلول الجاهزة؛ فكثير من المتألمين يحتاجون بدايةً إلى أن يُفهم حجم شعورهم قبل سماع خطط العلاج. وثانيها التحقق اللفظي المتواضع عبر أسئلة تعكس احترام خصوصية الآخر مثل «هل فهمتُ أن أكثر ما يثقل عليك الآن هو شعورك بالوحدة في هذا القرار؟»، بدل الجزم بأفكار غير مفحوصة. وثالثها ضبط الحدود الواقعية لمعرفة ما يمكن تقديمه فعلًا من وقت أو مال أو إسناد دون وعود فوق الطاقة، مع تذكير النفس باستمرار أن تحمّل ألم الآخرين نيابةً عنهم لا يشفيهم بل يضعف القادر على المساندة. ويحتاج مقدمو الرعاية اليومية في الأسر والمستشفيات والمدارس إلى استراحات مقننة ومشاركة الأعباء، كما تجدر الإحالة فورًا إلى مختص مؤهل أو خط دعم أزمات حين يتضمّن الحديث تهديدًا بإيذاء النفس أو الغير أو عنفًا منزليًا أو أعراضًا نفسية شديدة. ومن المفيد كذلك في البيئات المدرسية والمهنية بناء ثقافة تتقاسم العبء وتوفّر الإشراف الدوري للعاملين في خطوط المساعدة الأولى، لأن الاعتماد على جهد فرد واحد مرهَق مهما كان نبيلًا يعرّضه لتبلّد الإحساس أو الانفجار غير المتوقع. أما في الحياة اليومية فيكفي غالبًا أن يتحلى المستمع بنبرة هادئة وسؤال صادق واستعداد واقعي للمساندة حتى يشعر المتألم بأنه ليس وحيدًا في مواجهة محنته، وتبقى قيمة الرحمة الحقيقية في استمرارها وتوازنها لا في استهلاك صاحبها لحظيًا ثم انسحابه.',
        bodyEn:
          'Healthy compassion rests on three connected practices. First comes attentive presence without interrupting or leaping straight into premature fixes, since distressed people usually need their experience heard before receiving advice. Second comes humble checking through tentative reflections—such as asking whether feeling alone in the decision is the heaviest part—rather than declaring certainty about someone’s hidden feelings. Third comes honest boundary setting to clarify what time, practical support, or financial help is genuinely sustainable without overpromising, remembering that absorbing another person’s agony rarely heals them and quickly depletes the helper. Everyday caregivers in families, schools, and clinics require scheduled rest and shared responsibility to stay steady. Whenever a conversation touches thoughts of self-harm, threats to others, abuse, or severe psychiatric symptoms, compassionate care explicitly includes immediate referral to qualified professionals or local crisis services. Schools, clinics, and workplaces strengthen humane care when they distribute emotional loads across teams and offer regular supervision for frontline helpers; leaning endlessly on one noble yet exhausted person invites numbness or sudden breakdown. In ordinary friendships and families, a steady voice, an open question, and realistic follow-through reliably convey to suffering loved ones that they are not alone. Durable compassion earns its strength from pacing and sustainability rather than burning brightly in one dramatic moment and disappearing afterward.',
        citationIds: ['REF-E-002', 'REF-P-078', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن التعاطف الصادق يقتضي أن يذوب المستمع في حزن المتألم وينهك معه.',
      'تفسير وضع الحدود الصحية في العلاقات الإغاثية على أنه قسوة أو أنانية.',
    ],
    misconceptionsEn: [
      'Believing genuine empathy requires dissolving into the other person’s distress and collapsing alongside them.',
      'Viewing healthy boundaries in helping relationships as coldness or selfishness.',
    ],
    faqsAr: [
      {
        q: 'ما الفرق العملي بين المواساة المرهقة والرحمة البانية؟',
        a: 'المواساة المرهقة تنقل القلق إلى داخلك فتفقدك الوضوح، أما الرحمة البانية فتعترف بالألم بصدق وتحتفظ بهدوء يتيح المساعدة الحقيقية أو الإحالة المناسبة.',
      },
      {
        q: 'هل يجب أن أجد حلًا لكل مشكلة يحكيها لي صديق أو قريب؟',
        a: 'لا؛ فالإنصات الصادق والتحقق الهادئ من المشاعر يكفيان في كثير من المواقف، ويكتفي الدور الإنساني بإبداء الاستعداد للمساعدة ضمن الوسع.',
      },
    ],
    faqsEn: [
      {
        q: 'What is the practical difference between draining contagion and constructive compassion?',
        a: 'Emotional contagion pulls distress inside until clarity fails; constructive compassion acknowledges pain honestly while retaining enough calm to help or refer appropriately.',
      },
      {
        q: 'Must a listener solve every problem a friend or relative shares?',
        a: 'No. Calm, respectful listening often provides the strongest relief, paired with realistic help within sustainable limits.',
      },
    ],
    refIds: ['REF-S-001', 'REF-E-002', 'REF-P-004', 'REF-P-016', 'REF-P-078', 'REF-I-001'],
  },

  // 7. M03.B04.C01.S01.A03 — الفراسة المكتسبة (Acquired Observation Skill)
  'M03.B04.C01.S01.A03': {
    articleId: 'M03.B04.C01.S01.A03',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: قراءة المؤشرات كمهارة قابلة للتدريب لا كموهبة غامضة',
        headingEn: 'Framing the Concept: Observation Skill as Trainable Discipline',
        epistemicTag: 'I',
        bodyAr:
          'تُطرح «الفراسة المكتسبة» هنا بوصفها مهارة ملاحظة واستدلال تدريجي تتكون بالخبرة والهدوء وفحص القرائن لا بوصفها إلهامًا خفيًا أو قدرة خارقة على قراءة النوايا. فالمشهد الاجتماعي والثقافي مليء بادعاءات مبهرجة توهم المتابعين بإمكانية كشف كذب الإنسان أو ماضيه كله من إيماءة عين أو وضعية جلوس واحدة، مما يفتح الباب أمام أحكام متسرعة وظالمة في الأسرة والعمل والمقابلات. وعلى النقيض تمامًا، يبني هذا المدخل الفهم على التمييز الصارم بين رصد الملاحظة السلوكية المحددة وبين القفز إلى استنتاج أخلاقي شامل عن شخصية الآخر. والهدف هو تمكين المربي والمحاور وصاحب القرار من تحسين جودة انتباهه للتفاصيل الظاهرة وتصويب استنتاجاته باستمرار، مع الالتزام بحدود التواضع المعرفي والإنصاف وعدم تحويل الانطباع الشخصي إلى إدانة نهائية. وتمنح هذه المنهجية القارئ أداة وسطية راشدة تجمع بين اليقظة الاجتماعية وحفظ الإنصاف دون الانزلاق إلى أوهام الفراسة الخارقة أو التسرع المضر بالعلاقات.',
        bodyEn:
          'Acquired observation skill—often discussed under classical acquired insight—refers to a learnable discipline of attentive watching and cautious inference built through experience and evidence checking, never to occult intuition or mind-reading. Popular content routinely exaggerates the idea that anyone can expose deceit or diagnose a person’s whole character from a single eye movement or posture, fueling hasty and unfair judgments across families, workplaces, and interviews. By contrast, this entry separates concrete behavioral observation sharply from sweeping moral conclusions about another person’s inner essence. The objective is helping educators, counselors, interviewers, and everyday decision-makers sharpen attention to observable cues while steadily testing their interpretations, honoring epistemic humility and fairness rather than treating private impressions as final verdicts. This disciplined framework gives readers a steady middle path uniting alert interpersonal perception with fairness—avoiding both exaggerated mind-reading myths and reckless snap judgments.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'المنظور التراثي: الخبرة الإنسانية وشروط صحة الاستدلال بالظواهر',
        headingEn: 'Heritage Perspective: Social Experience and Disciplined Inference',
        epistemicTag: 'T',
        bodyAr:
          'يُبرز ابن خلدون في «المقدمة» كيف تتراكم الملكة الإدراكية لدى الإنسان عبر الممارسة المتكررة ومخالطة الناس وملاحظة أثر البيئات والعوائد في الأخلاق والأنماط السلوكية. فالفهم الصائب للناس في منظوره ليس مجرد ذكاء نظري معزول في الكتب، بل خبرة عملية تزداد دقةً كلما اتّسعت معاينة الحالات المتنوعة وتعرّف الناظر إلى الفروق بين الطبع الأصيل والتأثر الطارئ بظروف المعيشة أو الضغط الاجتماعي. وتؤكد هذه القراءة التراثية الواقعية أن الخبرة وحدها قد تخطئ إذا لم تقترن بمراجعة النفس والتمييز بين القرائن المتضافرة وبين الظن المنفرد. ومن هنا يتبين أن الحساسية الاجتماعية النقية تنمو بالصبر وطول المعايشة وتواضع الاعتراف بالخطأ عند تبين خلاف المتوقع، وهو مسار تربوي وعقلي مفتوح للجميع وليس حكرًا على فئة أو ادعاءً فوق المراجعة العلمية والأخلاقية.',
        bodyEn:
          'In his celebrated Prolegomena, Ibn Khaldun illuminated how practical discernment develops through sustained social engagement and careful observation of how environments, livelihoods, and habits shape outward behavior. Understanding people accurately is not purely abstract book knowledge; it matures into a refined skill as an observer encounters diverse contexts and learns to separate enduring dispositions from temporary reactions driven by pressure or social setting. At the same time, this classical realism recognizes that experience can still mislead when divorced from self-correction and careful weighing of converging clues rather than isolated hunches. Genuine interpersonal perception therefore grows through patience, longitudinal observation, and humility when reality contradicts expectation—an open, learnable craft fully accountable to ethical and empirical scrutiny.',
        citationIds: ['REF-T-014'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: التعلم بالملاحظة، وقوة الانتباه، ومخاطر الضوضاء التفسيرية',
        headingEn: 'Psychological and Scientific Analysis: Observational Learning and Noise',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم النفس المعرفي والاجتماعي ومناهج البحث كيف تتشكّل مهارة الملاحظة الدقيقة وما حدودها الحقيقية. ففي مراجعة إيسنك وكين للعمليات الإدراكية، يعتمد التقاط القرائن المهمة على توجيه الانتباه الانتقائي وخبرات الذاكرة الطويلة، لكن الإدراك البشري ذاته مهيأ لملء الفراغات بالافتراضات المسبقة والأنماط المألوفة حتى عندما تكون الأدلة ناقصة. وتضيف النظرية المعرفية الاجتماعية لألبرت باندورا أن الناس يكتسبون قدرًا كبيرًا من كفاءتهم الاجتماعية عبر مراقبة النماذج وتصحيح التوقعات في ضوء التغذية الراجعة الواقعية. غير أن مراجع مناهج البحث في العلوم السلوكية لغرافِتر وفورزانو تحذّر بشدة من «أخطاء الملاحظة» التي تقع عند غياب خط أساس سلوكي أو عند التحيّز للتأكيد بحيث يلاحظ الشخص ما يثبت رأيه الأول ويغفل ما ينقضه؛ ولهذا فإن قيمة أي انطباع مهني ترتفع فقط حين يرتبط بسلوك متكرر موثّق عبر مواقف متعددة ومقارَن بسياق الشخص المعتاد.',
        bodyEn:
          'Cognitive science, social learning theory, and behavioral research methods together clarify how reliable observation develops and where it breaks down. Eysenck and Keane’s synthesis of cognitive psychology explains that noticing subtle cues depends on selective attention and organized long-term knowledge, yet human perception automatically fills missing gaps with prior expectations and familiar scripts even when evidence is sparse. Albert Bandura’s social cognitive theory shows that interpersonal competence improves when observers examine real behavior and recalibrate their hypotheses through honest feedback. Yet methodology textbooks such as Gravetter and Forzano highlight stubborn threats to observational accuracy: absence of a personal baseline, selective recall, and confirmation bias that registers only details matching a first hunch while ignoring disconfirming signs. Consequently, an observation gains real reliability only when anchored in repeated, documented behavior across contexts and compared against the individual’s own normal baseline.',
        citationIds: ['REF-P-004', 'REF-P-006', 'REF-P-017'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: بناء ملاحظة عادلة قابلة للمراجعة',
        headingEn: 'Practical Application: Building Fair, Testable Observation Habits',
        epistemicTag: 'I',
        bodyAr:
          'يعتمد تطوير الملاحظة المنضبطة على أربع عادات عملية. الأولى تحديد «خط الأساس» للشخص نفسه قبل تأويل أي تغير؛ فتباطؤ الكلام أو قلة التواصل البصري قد يكونان طبعًا معتادًا لدى أحدهم وإشارة إجهاد لدى آخر. والثانية وصف السلوك المحسوس قبل تفسيره في الملاحظات أو القرارات؛ فنقول «تأخر في تسليم المهمة ثلاث مرات وتحدث بنبرة متعبة» بدل القول «هو شخص لا مبالٍ». والثالثة البحث المتعمّد عن تفسيرين بديلين على الأقل لكل إشارة مقلقة؛ كالإرهاق الجسدي أو ظروف البيت أو ضغط العمل. والرابعة اختبار الفرضية بسؤال هادئ ومحترم حين تسمح العلاقة بذلك، ثم تعديل الرأي بمرونة عند ظهور معلومة جديدة. وتفيد هذه الطريقة المربين في رصد تغير مزاج الأبناء بهدوء دون استجواب مخيف، وتفيد المديرين والباحثين في تقليل الأحكام العشوائية، دون أن تحلّ محل التقييم النفسي أو الطبي المقنّن عند الاشتباه بصعوبات نمائية أو صحية. كما يجدر بالملاحظ المحترف أو المربي الاحتفاظ بسجلّ هادئ للتصويبات الفردية؛ فمراجعة المواقف التي خالفت فيها الحقيقةُ الانطباعَ الأول تكسر ثقة الأنا الزائدة وتصقل حسّ الاعتدال. ويُعدّ إدراك الفروق الثقافية والنمائية حاجزًا إضافيًا ضد الخطأ؛ لأن أساليب التعبير عن الخجل أو الاحترام أو التركيز تتنوع كثيرًا بين الأسر والمجتمعات والأعمار، ومن غير الإنصاف إلصاق تفسير واحد ثابت بسلوكيات مختلفة المنشأ. وبذلك تغدو الملاحظة المكتسبة أداة فهم متواضعة تحمي العلاقات وتثري الحوار بدل أن تتحوّل إلى أداة تفتيش قاسية أو حكم استباقي يظلم الآخرين. وهكذا تزداد دقة الفهم البشري بتراكم التجربة المقترنة بالإنصاف والتواضع المعرفي.',
        bodyEn:
          'Disciplined observation grows through four practical habits. First, establish each person’s own baseline before interpreting shifts: soft speech or sparse eye contact may be an ordinary trait in one person and a stress signal in another. Second, record concrete behavior separately from interpretation—stating "missed three deadlines and spoke with visible fatigue" instead of "lacks commitment." Third, generate at least two alternative explanations for any puzzling cue, such as sleep loss, family pressure, or unclear instructions. Fourth, test hypotheses gently with respectful open questions where appropriate and revise conclusions promptly when new facts appear. These practices help parents notice shifts in a child’s mood without intimidating interrogation and help leaders reduce arbitrary judgments, while never replacing standardized clinical or medical assessment when developmental or health concerns arise. Seasoned educators and interviewers also keep an honest mental log of moments when reality contradicted their initial impression; revisiting missed calls humbles overconfidence and sharpens discrimination over time. Recognizing cultural and developmental variation builds an extra layer of protection, since norms for expressing deference, fatigue, focus, or shyness diverge widely across families, ages, and communities—making single universal interpretations unreliable. Practicing observation with that discipline turns it into a modest instrument serving fairness and dialogue rather than intrusive policing or premature judgment that erodes trust and dignity.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن إشارة جسدية واحدة مثل تجنب النظر تكفي لإثبات الكذب أو كشف الشخصية.',
      'خلط الخبرة السلوكية المكتسبة بالحدس المعصوم الذي لا يحتاج إلى تحقق أو سؤال.',
    ],
    misconceptionsEn: [
      'Believing a single body-language cue such as looking away proves deception or reveals total character.',
      'Equating acquired social observation with infallible intuition exempt from verification.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن تحسين مهارة ملاحظة الناس عبر التدريب؟',
        a: 'نعم، بشرط أن يتركز التدريب على رصد السلوك المتكرر وفحص خط الأساس ومراجعة الأخطاء بدل حفظ قوائم مبسطة للغة الجسد.',
      },
      {
        q: 'لماذا ينجح بعض الأشخاص في تكوين انطباعات دقيقة رغم قصر الوقت؟',
        a: 'غالبًا لثراء خبرتهم السابقة وملاحظتهم لأكثر من إشارة متضافرة، لكنهم مع ذلك يبقون عرضة للخطأ إذا امتنعوا عن الاختبار والسؤال.',
      },
    ],
    faqsEn: [
      {
        q: 'Can people improve observational accuracy through training?',
        a: 'Yes, when training focuses on repeated behaviors, personal baselines, and feedback-based self-correction rather than rigid body-language checklists.',
      },
      {
        q: 'Why do experienced people sometimes read situations accurately very quickly?',
        a: 'Rich prior exposure helps them combine multiple converging cues rapidly, yet they remain fallible unless willing to check assumptions.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-004', 'REF-P-006', 'REF-P-017', 'REF-I-001'],
  },

  // 8. M03.B04.C01.S01.A04 — الفرق بين الفراسة وسوء الظن (Firasah vs. Suspicion)
  'M03.B04.C01.S01.A04': {
    articleId: 'M03.B04.C01.S01.A04',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: خط الأمان الفاصل بين البصيرة والارتياب الجائر',
        headingEn: 'Framing the Concept: The Protective Line Between Insight and Suspicion',
        epistemicTag: 'I',
        bodyAr:
          'يتخذ بعض الناس من مفهوم «الفراسة» أو «الحذر الذكي» غطاءً لتبرير سوء الظن الدائم وتتبع العثرات وإساءة تفسير نوايا المحيطين بهم. وفي المقابل يخشى آخرون من وضع أي حدود دفاعية خشية اتهامهم بالتجسس أو سوء الظن، فيقعون فريسة الاستغلال وتكرار الأذى. ومن هنا تنشأ ضرورة هذا المدخل في رسم خط فاصل صريح بين ثلاثة أمور: البصيرة المسؤولة التي تلاحظ القرائن الظاهرة وتطلب التثبّت برفق، وسوء الظن الذي يبني إدانة نهائية في غياب الدليل ويختلق مقاصد خبيثة لا دليل عليها، والحذر المهني أو الأسري المشروع الذي يتخذ احتياطات تنظيمية عادلة لحماية الحقوق دون طعن في ضمائر الناس. ويهدف البحث إلى ترسيخ ثقافة العدل والتحقق والرحمة في التعامل مع المواقف الغامضة دون تفريط في أمن الفرد ومصالحه. وبذلك يحفظ الإنسان حذره المشروع دون أن يسمم قلبه بالارتياب المزمن أو يظلم الآخرين بقراءات لم تثبت صحتها.',
        bodyEn:
          'People sometimes wrap chronic suspicion, fault-finding, and hostile guesses about others’ motives in the dignified label of "insight" or "street smarts." Conversely, others hesitate to set ordinary protective boundaries out of fear of seeming judgmental, leaving themselves exposed to repeated exploitation. This entry draws a firm operational line among three distinct stances: responsible discernment that notices concrete clues and seeks gentle verification, destructive suspicion that convicts motives without evidence and invents hidden malice, and legitimate practical caution that builds fair safeguards without impugning anyone’s conscience. Its aim is strengthening justice, verification, and mercy when facing ambiguous encounters while safeguarding legitimate rights and safety. That clear line lets people keep wise practical safeguards while protecting their hearts from chronic suspicion and others from unproven verdicts.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'scripture',
        headingAr: 'التأصيل الشرعي والتراثي: الأمر بالتحقق والنهي عن الظن الآثم',
        headingEn: 'Scriptural and Heritage Foundation: Verification Over Hostile Guesswork',
        epistemicTag: 'Q',
        bodyAr:
          'يقيم القرآن الكريم سدًا أخلاقيًا منيعًا أمام الانسياق وراء الظنون السيئة فيقول في سورة الحجرات (الآية الثانية عشرة): ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِّنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ﴾، ويقرنه بالنهي الصريح عن التجسس والغيبة حمايةً لكرامة الإنسان وأمنه المعنوي. وفي الحديث الثابت في صحيح البخاري (كتاب الأدب): «إِيَّاكُمْ وَالظَّنَّ، فَإِنَّ الظَّنَّ أَكْذَبُ الْحَدِيثِ»، تنبيهٌ حاسم إلى أن المخيلة المذعورة أو المتحاملة تخترع قصصًا لا صلة لها بالواقع. وقد فصّل الحارث المحاسبي في «الرعاية لحقوق الله» آلية تسلّل سوء الظن إلى القلب؛ فبيّن أنه يتغذى على الكِبر أو الغيرة أو التسرّع، وأنه يُقاس ببساطة بأثره: فالبصيرة الإيمانية تبعث على الستر والنصيحة والتواضع، بينما يدفع الظن الفاسد صاحبه إلى التشفّي وإفشاء التهمة والتلذذ بإدانة الآخرين، ولذا كان التثبّت وإحسان الظن فيما يحتمل الخير أصلًا شرعيًا لحماية القلوب والمجتمعات.',
        bodyEn:
          'The Quran builds a firm ethical barrier against unchecked suspicion in Surah al-Hujurat (49:12), instructing believers to avoid much conjecture because some conjecture is sin, and linking that warning directly to prohibitions against spying and backbiting to shield human dignity. Authentic Prophetic guidance in Sahih al-Bukhari (Book of Manners) sharpens the point: beware of suspicion, for suspicion is the most deceptive form of speech—highlighting how anxious or biased imagination fabricates narratives detached from reality. Classical moral psychologist al-Harith al-Muhasibi mapped this inner trap in his treatise on guardianship of God’s rights, showing how hostile suspicion feeds on pride, envy, or haste and can be tested by its fruit: principled discernment inclines toward fairness, discretion, and honest clarification, whereas corrupt suspicion fuels gloating, rumor-spreading, and delight in condemning others. Verification and charitable reading where multiple interpretations fit therefore stand as foundational protections of hearts and communities.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-001'],
      },
      {
        key: 'psychology',
        headingAr: 'التحليل النفسي والعلمي: الاستدلالات المختصرة والتحيزات المعرفية',
        headingEn: 'Psychological and Scientific Analysis: Heuristics and Cognitive Biases',
        epistemicTag: 'P',
        bodyAr:
          'كشفت أبحاث علم الحكم واتخاذ القرار عن الأسباب العقلية التي تجعل سوء الظن يبدو لصاحبه مقنعًا للغاية رغم وهن أدلته. ففي الدراسة التأسيسية لعاموس تفرسكي ودانيال كانمان عام ألف وتسعمائة وأربعة وسبعين المنشورة في مجلة العلوم حول الاستدلالات المختصرة والتحيزات، تبيّن أن العقل البشري يعتمد تحت الغموض وضيق الوقت على قواعد اختصار سريعة مثل التمثيلية والتوفر والارتساء؛ فإذا استحضر المرء حادثة خيانة قديمة أو خاف من تكرار الخسارة صار يسترجع المؤشرات المقلقة بسهولة أكبر ويبالغ في تقدير احتمال وقوع الغدر الحالي. ثم يعمّق التحيّز التأكيدي هذا المسار حين لا يبحث الفرد إلا عمّا يؤيد توقعه السلبي ويفسّر الصمت أو التأخر أو التعب الجسدي كدليل إضافي على المؤامرة. وتوضح هذه الآلية العلمية أن الشعور القوي باليقين لا يساوي صحة الحكم، وأن التريّث وجمع القرائن المتوازنة ضرورة عقلية لحماية الإنسان من قرارات علائقية ومهنية مدمّرة.',
        bodyEn:
          'Decision-science research explains why hostile suspicion often feels utterly convincing to the thinker despite fragile evidence. In Amos Tversky and Daniel Kahneman’s landmark 1974 Science paper on heuristics and biases under uncertainty, investigators demonstrated how human judgment relies on rapid mental shortcuts—such as availability, representativeness, and anchoring—when navigating ambiguity and time pressure. When a vivid past betrayal or fear of loss sits near the surface of memory, alarming cues come to mind disproportionately easily, inflating perceived probability that treachery is happening again. Confirmation bias compounds the error by selectively spotlighting details that fit the fearful theory while explaining away silence, exhaustion, or misunderstanding as further proof of malice. Empirical judgment research thus underscores a humbling rule: intense inner certainty does not equal accuracy, making deliberate slowing and balanced evidence checks essential guards against destructive relational and workplace decisions.',
        citationIds: ['REF-P-075'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: اختبار التمييز العادل في المواقف الغامضة',
        headingEn: 'Practical Application: A Fair Verification Test for Ambiguous Situations',
        epistemicTag: 'I',
        bodyAr:
          'عند نشوء خاطر يثير الشك في نية شخص آخر، يفيد المرور بأربع خطوات وقائية قبل النطق بأي حكم أو اتخاذ موقف عدائي. الخطوة الأولى هي الفصل الصريح بين الواقعة المرصودة («لم يرد على الرسالة طوال يومين») وبين القصة المفسّرة («إنه يتجاهلني عمدًا ويستعد للغدر»). والخطوة الثانية هي طرح ثلاثة تفسيرات محايدة أو معذورة على الأقل؛ كضغط العمل أو ظرف صحي أو سوء فهم تقني. والخطوة الثالثة هي الموازنة بين الحذر التنظيمي وحسن الظن الأخلاقي؛ فيحق للمرء أن يوثّق العقود ويحفظ أسراره ويطلب تأكيدات واضحة دون أن يتّهم الآخر في نيته أو يشوّه سمعته. والخطوة الرابعة هي التثبت المباشر بسؤال لطيف ومحايد عند الحاجة بدل البوح بالظن لأطراف ثالثة. وإذا تكرر الارتياب المرضي وتملّك الفرد رغم وضوح الأدلة المعاكسة، أو عكّر استقرار أسرته وعمله، يُنصح بالتوجه إلى اختصاصي نفسي معتمد لتقييم جذور القلق أو الصدمات السابقة. وعند التباس الأمر في بيئات العمل أو الأسرة، يسهم وضع قواعد واضحة ومعلنة مسبقًا للتواصل والمساءلة في خفض المساحة التي تتكاثر فيها الظنون والتأويلات؛ فالوضوح الإجرائي يحمي الطرفين معًا. أما في التربية اليومية فيتعلّم الأبناء حسن الظن المتزن حين يسمعون آباءهم يمتنعون عن الجزم بنوايا الغائبين ويعترفون باحتمال العذر والسهو دون سذاجة، مما يبني مناخًا أخلاقيًا آمنًا يسوده التحقق والإنصاف ويقلّل من الشائعات والخصومات التي تمزّق الروابط الاجتماعية وتنهك القلوب. فالمعيار الأمين يجمع بين حراسة الحقوق والتثبّت العادل.',
        bodyEn:
          'Whenever an ambiguous event triggers suspicion toward another person’s motives, four preventive steps protect both fairness and safety. First, separate the observable fact ("the message went unanswered for two days") cleanly from the invented story ("they are deliberately plotting dismissal"). Second, list at least three neutral or charitable explanations—such as workload, illness, or a missed notification. Third, balance practical safeguards with ethical charity: keeping clear contracts, protecting sensitive information, and requesting written clarity are fully legitimate without indicting anyone’s conscience or spreading rumors. Fourth, clarify directly with a calm, neutral question when stakes matter rather than recruiting third parties into speculation. If pervasive, unshakable suspicion persists despite clear disconfirming evidence and strains family or work life, consulting a licensed mental health specialist helps evaluate underlying anxiety, prior trauma, or related clinical patterns. Inside workplaces and extended families, publishing clear, shared expectations around communication and accountability shrinks the ambiguity where rumors and hostile guesses multiply—procedural transparency protects every party equally. In everyday parenting, children absorb balanced discernment by hearing adults refrain from judging absent people’s motives and openly allow honest oversight or fatigue without sliding into naivety. That habit builds a principled climate grounded in verification and fairness, sparing families and communities from corrosive gossip, unnecessary quarrels, and quiet mistrust that exhausts hearts.',
        citationIds: ['REF-I-001', 'REF-P-075'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن قوة الإحساس الداخلي بالسلبية تكفي دليلًا على إدانة الآخرين واعتبارها فراسة.',
      'افتراض أن حسن الظن يقتضي التخلي عن العقود والتوثيق وحماية الحقوق القانونية.',
    ],
    misconceptionsEn: [
      'Treating the intensity of an inner negative hunch as proof of guilt and calling it insight.',
      'Assuming ethical charity forbids written agreements, verification, or legitimate legal safeguards.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد التوثيق المالي أو القانوني سوء ظن؟',
        a: 'لا؛ فالتوثيق وتنظيم العقود من الحذر المشروع وحفظ الحقوق، وقد أمر به القرآن في آية الدين دون طعن في أمانة الأطراف.',
      },
      {
        q: 'كيف أتعامل مع شخص يسيء الظن بي دائمًا؟',
        a: 'بالوضوح الهادئ والشفافية المعقولة، ووضع حدود تحميك من التفتيش الدائم أو الاستجواب المهين دون الانجرار إلى جدل مستنزف.',
      },
    ],
    faqsEn: [
      {
        q: 'Do written contracts or documentation represent distrust or sin?',
        a: 'No. Clear documentation is legitimate stewardship protecting mutual rights without questioning anyone’s honor.',
      },
      {
        q: 'How should one respond to someone who habitually assumes the worst?',
        a: 'Respond with calm transparency and clear boundaries against constant interrogation while avoiding exhausting defensive cycles.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-P-075', 'REF-I-001'],
  },

  // 9. M03.B04.C01.S01.A07 — التواصل اللفظي وغير اللفظي (Verbal & Non-Verbal Communication)
  'M03.B04.C01.S01.A07': {
    articleId: 'M03.B04.C01.S01.A07',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: تكامل الكلمة والنبرة والسياق في نقل المعنى',
        headingEn: 'Framing the Concept: Integrating Words, Tone, and Context',
        epistemicTag: 'I',
        bodyAr:
          'يتشكل التواصل الإنساني من منظومة متفاعلة تتعاضد فيها الألفاظ المنطوقة والمكتوبة مع نبرة الصوت وإيقاع الكلام وملامح الوجه ووضعية الجسد والمسافة الشخصية والسياق الثقافي. ومع ذلك تنتشر في ثقافة التدريب السريع شعارات مبتسرة مثل الادعاء الجامد بأن نسبةً ساحقة من كل رسالة لا تعود إلى الكلمات نفسها، وهو تعميم خاطئ يفرغ الدقة اللفظية من قيمتها ويضخّم أوهام قراءة الجسد. وفي الواقع يتغير وزن كل قناة بحسب طبيعة الموقف: ففي شرح مبدأ علمي أو بند عقدي تتصدر الكلمة الدقيقة، بينما في طمأنة طفل خائف أو تهدئة نزاع أسري تتقدم النبرة الدافئة والحضور الجسدي المنسجم. ويعالج هذا المدخل التواصل اللفظي وغير اللفظي بوصفهما جناحين لا غنى لأحدهما عن الآخر لصنع التفاهم وحفظ الكرامة ومنع سوء التفسير داخل البيت والمدرسة وبيئة العمل. فوعي التكامل بين اللفظ والنبرة والسياق يحسّن جودة الإصغاء ويخفض الخلافات اليومية التي تنشأ بسبب الاستعجال أو سوء التأويل.',
        bodyEn:
          'Human communication operates as an interactive system uniting spoken and written words with vocal tone, pacing, facial cues, posture, personal distance, and cultural context. Yet popular workshops frequently repeat oversimplified slogans claiming that nearly all meaning comes from body language rather than words—a distortion that undermines verbal precision and inflates confidence in amateur body-reading. In reality, each channel shifts in weight according to context: precise words lead when explaining a technical concept or contractual clause, whereas warm tone and calm posture carry decisive weight when reassuring a frightened child or easing family tension. This entry frames verbal and non-verbal channels as inseparable partners essential for mutual understanding, dignity, and reduced conflict across households, classrooms, and workplaces. Grasping how words, tone, and context reinforce one another strengthens listening and prevents needless conflicts sparked by rushed guesswork or misreading.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychology',
        headingAr: 'الأبعاد التطورية واللغوية: دور التفاعل الاجتماعي في بناء المعنى',
        headingEn: 'Developmental and Linguistic Grounding: Shared Meaning Through Interaction',
        epistemicTag: 'P',
        bodyAr:
          'أبرزت أعمال ليف فيغوتسكي حول الفكر واللغة أن الكلام ليس مجرد وعاء ينقل أفكارًا جاهزة من ذهن إلى آخر، بل هو أداة حية تنظّم الانتباه والتفكير وتتشكل ضمن التفاعل الاجتماعي والثقافي المتبادل. فالقواعد اللغوية الدقيقة تمنح الإنسان قدرةً على التعبير عن التدرّج والاحتمال والمشاعر المركّبة التي لا تكفي الإشارات الجسدية وحدها لحملها. وفي المقابل أظهرت كتابات كارل روجرز حول العلاقات المساندة أن «التوافق» أو الانسجام بين ما يقوله الإنسان بلسانه وما يظهر في نبرته وحضوره الجسدي يصنع الأمان النفسي؛ فعندما يقول الوالد أو المدير «لا بأس، تفضل بالحديث» بنبرة قاسية أو مع الانشغال المستمر بالهاتف، يلتقط المستمع فورًا رسالة التناقض فينكمش عن البوح. ولذلك فإن جودة التواصل لا تُقاس بفصاحة العبارة وحدها ولا بلطف الإيماءة منفردة، بل بصدق الاتساق بين القصد واللفظ والسلوك في سياق العلاقة.',
        bodyEn:
          'Lev Vygotsky’s classic scholarship on thought and language demonstrates that speech is far more than a pipe transferring finished ideas between minds; it is an active social instrument organizing attention, reflection, and shared cultural meaning. Nuanced language enables human beings to articulate gradations, possibilities, boundaries, and complex emotions that gestures alone cannot convey. Complementing that insight, Carl Rogers’s work on helping relationships highlights the power of congruence—alignment between what someone says verbally and what tone, eye contact, and posture communicate. When a parent or manager says "go ahead, I am listening" while speaking sharply or scrolling continuously on a phone, the listener immediately registers contradiction and withdraws. Effective communication therefore relies neither on eloquence alone nor on isolated gestures, but on honest alignment linking intent, words, and presence inside real context.',
        citationIds: ['REF-P-014', 'REF-P-016'],
      },
      {
        key: 'research',
        headingAr: 'التحليل العلمي والمنهجي: قيود تأويل الإشارات غير اللفظية والتنوع الثقافي',
        headingEn: 'Empirical and Methodological Analysis: Limits and Cultural Diversity',
        epistemicTag: 'P',
        bodyAr:
          'تحثّ أبحاث علم النفس المعرفي ومناهج البحث السلوكي على قدر عالٍ من التحفظ العلمي قبل الجزم بمعنى أي إشارة غير لفظية. فكما توثّق مراجعات إيسنك وكين، فإن فهم الرسالة في المواقف الواقعية يجمع بين المعالجة الصاعدة من الإشارات الحسية والمعالجة الهابطة من التوقعات والسياق الثقافي؛ إذ قد يعني تجنّب التواصل البصري في ثقافة معينة التهذيب واحترام الكبار، بينما يفسَّر خطأً في ثقافة أخرى كإشارة ارتباك أو إخفاء للحقيقة. وكذلك توضح قواعد القياس العلمي لدى غرافِتر وفورزانو أن ربط إيماءة مفردة مثل تشبيك الذراعين بمعنى نفسي ثابت كالدفاعية يفتقر إلى الصدق والموثوقية، لأن السلوك نفسه قد ينتج عن البرد أو التعب أو العادة الجسدية المريحة. ومن ثم فإن المنهج الرصين يستند إلى مراقبة مجموعات مترابطة من المؤشرات مع إعطاء الأولوية للوضوح اللفظي الصريح والسؤال التأكيدي عند كل غموض.',
        bodyEn:
          'Cognitive psychology and behavioral research methodology both call for rigorous caution before assigning fixed meanings to non-verbal cues. As Eysenck and Keane synthesize, real-world comprehension blends sensory input with contextual expectations and cultural norms: averting gaze can signal respect and modesty in one community yet be misread as discomfort or evasion in another. Gravetter and Forzano’s methodological standards likewise emphasize that tying a single posture—such as crossed arms—to one fixed state like defensiveness lacks reliability and validity, because the exact same posture may reflect cold air, fatigue, or physical comfort. Sound communication science therefore attends to clusters of cues within context while granting priority to clear spoken statements and explicit checking questions whenever ambiguity arises.',
        citationIds: ['REF-P-004', 'REF-P-006'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: رفع الوضوح وخفض سوء الفهم اليومي',
        headingEn: 'Practical Application: Increasing Clarity and Reducing Everyday Misreading',
        epistemicTag: 'I',
        bodyAr:
          'يرتقي التواصل اليومي عبر أربع ممارسات ملموسة يمكن تطبيقها فورًا في البيت ومحل العمل. أولاها توحيد القناة مع الرسالة: عند طلب أمر مهم أو مناقشة خلاف حساس يُغلق الهاتف أو يُترك جانبًا، وتُراعى نبرة هادئة تتوافق مع الاحترام المطلوب. وثانيتها استخدام عبارات مباشرة وواضحة حول الاحتياج والحد بدل التلميحات الغامضة أو الصمت العقابي الذي يفتح باب الظنون. وثالثتها مهارة إعادة الصياغة الهادئة للتحقق من الفهم مثل «تقصد أنك تحتاج يومين إضافيين للإنهاء، صحيح؟»، مما يختصر ساعات من الاحتقان الناتج عن سوء التفسير. ورابعها الحرص على القنوات المكتوبة في القرارات الإدارية والمواعيد والمبالغ المالية، والميل إلى اللقاء المباشر أو المكالمة عند الخلافات العاطفية حيث تغيب النبرة والملامح في الرسائل النصية. وتذكّر هذه القواعد بأن التواصل السليم مسؤولية مشتركة تُبنى بالتدريب والتسامح عند الزلات اللفظية غير المقصودة. وفي سياق العلاقات الأسرية ومجالس التربية، ينفع الانتباه إلى الفروق الفردية في أنماط التواصل؛ فبعض الأشخاص يعبرون عن المودة بالعمل الصامت أو تقديم الخدمة أكثر من الكلام المباشر، بينما يحتاج آخرون إلى لفظ صريح وملامح دافئة ليشعروا بالأمان. ويساعد فتح حوار صريح بين الطرفين حول هذه التفضيلات على تجنّب جروح متراكمة مصدرها اختلاف اللغة لا ضعف المحبة. كما يُنصح بالتريث قبل تأويل فتور النبرة أو قصر الرد، وطلب توضيح هادئ ومباشر عند الحاجة بدل البناء على تخمينات ذهنية متسرعة. ومع الصبر والتوضيح المباشر تتعزز المودة ويقلّ سوء الفهم بين الناس.',
        bodyEn:
          'Everyday communication improves immediately through four concrete habits. First, align physical presence with the message: during meaningful requests or delicate discussions, put phones aside and keep tone steady and respectful. Second, replace vague hints or silent withdrawal with plain, courteous statements of needs and boundaries so listeners do not have to guess. Third, paraphrase briefly to verify comprehension—"so you need two extra days to finish, right?"—preventing hours of friction born from simple mishearing. Fourth, match the medium to the task: rely on clear written records for schedules, commitments, and agreements, while choosing face-to-face talk or voice calls for emotionally delicate matters where plain text strips out warmth and tone. Above all, healthy communication treats clarity as a shared craft built through patience and willingness to repair unintentional slips. Within family and educational relationships, noticing individual communication styles prevents needless pain: some people convey warmth mainly through quiet service and reliability rather than fluent speech, whereas others need plain words and visible softness to feel secure. Discussing those preferences openly defuses years of hurt rooted in mismatched styles rather than lacking affection. Equally wise is pausing before reading flat tone or brief replies as hostility; a calm, direct check-in clears ambiguity rapidly before anxious guesswork hardens into silent resentment or avoidable conflict. Patience and plain check-ins build lasting warmth while cutting needless conflict.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
    ],
    misconceptionsAr: [
      'الاعتماد على نسبة رقمية ثابتة ومعمَّمة تزعم أن الكلمات لا تمثل إلا جزءًا هامشيًا من كل تواصل.',
      'تفسير تشبيك الذراعين أو قلة التواصل البصري كدليل ثابت على الكذب أو العداء دون مراعاة السياق والثقافة.',
    ],
    misconceptionsEn: [
      'Repeating a rigid universal percentage claiming spoken words account for only a tiny fraction of all communication.',
      'Reading crossed arms or brief eye contact as fixed proof of deceit or hostility without considering comfort or culture.',
    ],
    faqsAr: [
      {
        q: 'لماذا تكثر الخلافات عبر الرسائل النصية مقارنة بالحديث المباشر؟',
        a: 'لأن النص يخلو من نبرة الصوت وإيقاع الكلام وملامح الوجه، فيملأ القارئ الفراغ غالبًا بتوقعاته الحالية أو مزاجه اللحظي.',
      },
      {
        q: 'ما أبسط خطوة لتقليل التناقض بين كلامي ولغة جسدي؟',
        a: 'إعطاء الطرف الآخر انتباهًا فعليًا خاليًا من المشتتات أثناء الحديث، وتحديد وقت آخر إن كنت مرهقًا أو مشغولًا حقًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Why do misunderstandings escalate faster over text messages than in speech?',
        a: 'Written messages omit vocal tone, pacing, and facial warmth, prompting readers to fill missing cues using their current mood or assumptions.',
      },
      {
        q: 'What is the simplest step to align words with non-verbal presence?',
        a: 'Offer undivided, distraction-free attention during key talks, or kindly schedule another moment when genuinely busy or exhausted.',
      },
    ],
    refIds: ['REF-P-004', 'REF-P-006', 'REF-P-014', 'REF-P-016', 'REF-I-001'],
  },

  // 10. M03.B04.C01.S01.A08 — الفروق بين الانطباع والتقييم العلمي (Impression vs. Scientific Assessment)
  // [FIXES LEGACY UNCITED REF-I-001!]
  'M03.B04.C01.S01.A08': {
    articleId: 'M03.B04.C01.S01.A08',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: لماذا لا يصلح الانطباع الشخصي بديلًا عن التقييم المنضبط؟',
        headingEn: 'Framing the Concept: Why Impressions Cannot Replace Structured Assessment',
        epistemicTag: 'I',
        bodyAr:
          'يتخذ الإنسان يوميًا عشرات القرارات السريعة اعتمادًا على انطباعه الشخصي؛ ومع أن ذلك يخدم التفاعل الاجتماعي العادي، فإن الخطر الفادح يبدأ حين يُمنح الانطباع الأول أو الرأي الانفرادي سلطة «تقييم نفسي» أو حكم تشخيصي أو قرار مصيري في التوظيف والتعليم والأسرة. ويؤكّد الميثاق التأسيسي للموسوعة التزامًا منهجيًا صارمًا بالفصل بين الملاحظة الشخصية التربوية وبين التقييم العلمي والسريري المرخّص، لأن خلط الطبقتين يعرّض الناس إما لوصمٍ ظالم يستند إلى انحياز اللحظة، أو لحرمانٍ من مساعدة طبية ونفسية مستحقة. ويعرض هذا المدخل الفروق الجوهرية بين الانطباع الشخصي والتقييم العلمي من حيث المعايير والصدق والثبات والمساءلة المهنية، ليمنح القارئ والمربي وصاحب القرار بوصلةً تحمي كرامة الأفراد وترفع عدالة الأحكام. ويحمي الالتزام بهذا الفاصل المنهجي الأسر والمدارس والمؤسسات من ظلم التسرّع، كما يوجّه أصحاب الحاجات الحقيقية نحو التقييم المهني الموثوق في وقت مبكر.',
        bodyEn:
          'People make dozens of swift daily choices guided by personal impressions, and in ordinary social navigation those cues have clear practical utility. Serious harm begins, however, when a first impression or solitary opinion claims the authority of psychological assessment, clinical diagnosis, or decisive judgment in hiring, schooling, or family life. The encyclopedia’s foundational charter strictly separates everyday personal observation from licensed scientific and clinical assessment, because blurring those layers exposes individuals either to unfair labeling driven by momentary bias or to missed medical and psychological care. This entry maps the core differences between informal impressions and structured assessment across standardization, validity, reliability, and ethical accountability so readers, educators, and leaders can protect human dignity and strengthen fair decision-making. Respecting this boundary shields families, schools, and workplaces from rushed injustice while guiding people with real difficulties toward trustworthy professional evaluation early.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'science_philosophy',
        headingAr: 'فلسفة العلم ومنهج البحث: معايير الدليل مقابل الانحياز الإدراكي',
        headingEn: 'Philosophy of Science and Methodology: Standards of Evidence',
        epistemicTag: 'P',
        bodyAr:
          'توضح مراجع فلسفة العلم مثل مدخل بيتر غودفري سميث أن المعرفة العلمية تكتسب مصداقيتها لا من قوة قناعة صاحبها، بل من قابليتها للاختبار العلني والنقد والتصحيح والمقارنة بأدلة مستقلة. وينسحب هذا المبدأ مباشرةً على قياس السمات والقدرات الإنسانية؛ إذ تفصل كتب مناهج البحث السلوكي لغرافِتر وفورزانو ثلاثة شروط أساسية تغيب غالبًا عن الانطباعات الفردية: «التقنين» الذي يوحّد ظروف التطبيق والتصحيح، و«الثبات» الذي يضمن تقارب النتائج عند إعادة القياس أو اختلاف المقيّمين، و«الصدق» الذي يتحقق من أن الأداة تقيس بالفعل ما تدّعي قياسه لا مظهرًا خارجيًا كاللباقة أو الجرأة. وتكشف مراجعات علم النفس المعرفي لدى إيسنك وكين أن الانطباع الأول يتأثر بقوة بتأثير الهالة والتشابه الشخصي والذكريات المتاحة والمزاج اللحظي، وهي مصادر خطأ منهجي لا يتنبّه لها القائم بالانطباع مهما بلغ ذكاؤه أو طول خبرته.',
        bodyEn:
          'Philosophy-of-science scholarship such as Peter Godfrey-Smith’s introductory text explains that scientific claims earn credibility not from how strongly an observer believes them, but from public testability, critical scrutiny, falsifiability, and convergence across independent evidence. That exact principle governs human measurement. Behavioral methodology standards synthesized by Gravetter and Forzano highlight three safeguards routinely absent from private impressions: standardization (uniform administration and scoring), reliability (consistent results across occasions or raters), and validity (confirming that an instrument truly measures the target construct rather than polish, charm, or confidence). Cognitive research reviewed by Eysenck and Keane further shows that personal impressions are heavily skewed by halo effects, perceived similarity, vivid memories, and passing mood—systematic biases that remain largely invisible even to intelligent, seasoned judges.',
        citationIds: ['REF-P-004', 'REF-P-006', 'REF-P-009'],
      },
      {
        key: 'clinical_standards',
        headingAr: 'المعايير السريرية: كيف يُبنى التقييم التشخيصي المسؤول؟',
        headingEn: 'Clinical Standards: Building Responsible Diagnostic Evaluation',
        epistemicTag: 'P',
        bodyAr:
          'يرتقي التقييم السريري في أطر الطب وعلم النفس المعاصرين إلى عملية تكاملية متعددة المصادر والمراحل تتناقض تمامًا مع الحكم الانطباعي السريع. فالمراجع التصنيفية العالمية مثل الدليل التشخيصي والإحصائي للاضطرابات النفسية والتصنيف الدولي للأمراض لا تجيز إصدار أي تشخيص بناءً على سمة منفردة أو لقاء عابر؛ بل تشترط استيفاء مجموعات أعراض محددة ومدة زمنية واضحة ومستوى فعلي من الأذى أو التعطل الوظيفي، مع استبعاد الأسباب العضوية أو الآثار الجانبية للأدوية أو التغيرات الثقافية الطبيعية التي قد تشبه العرض الظاهري. وعلاوةً على ذلك يعتمد المختص المؤهل على مقابلة سريرية متدرجة وتاريخ تطوري وأدوات مقننة ومعلومات من مصادر متعددة عند الحاجة، ويمارس التفريق التشخيصي لاستبعاد الاحتمالات المشابهة، ويبقي تقييمه قابلًا للمراجعة والتحديث كلما استجدّت معطيات سريرية أو علاجية. كما تمنع المراجعة المتعددة المصادر وقوع الفرد ضحية خطأ وحيد أو تفسير متسرّع قد يلازم سجله سنوات طويلة دون مراجعة عادلة.',
        bodyEn:
          'Within contemporary medicine and clinical psychology, formal evaluation functions as an integrative, multi-source process utterly unlike snap judgment. Global classification systems including the fifth revised edition of the Diagnostic and Statistical Manual of Mental Disorders and the eleventh revision of the International Classification of Diseases explicitly prohibit diagnosing from a single trait or brief encounter. They require defined symptom clusters, clear duration thresholds, measurable functional impairment or distress, and careful ruling out of medical conditions, medication effects, or culturally expected reactions that may mimic clinical signs. Qualified clinicians combine structured interviews, developmental history, validated instruments, and collateral reports when appropriate, weigh differential explanations systematically, and keep every working formulation open to revision as new clinical evidence emerges. Multi-source review further guards against single-rater errors or rushed interpretations clinging unfairly to someone’s educational, career, or health record.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: قواعد التوازن للأسر والمدرسين وأصحاب القرار',
        headingEn: 'Practical Application: Guardrails for Families, Schools, and Leaders',
        epistemicTag: 'I',
        bodyAr:
          'يستطيع المربي والمدير والمحاور استثمار الفارق بين الطبقتين في قرارات يومية أكثر عدالة. ففي التوظيف والاختيار، تُدعم المقابلات الشخصية بمعايير مكتوبة وأسئلة موحّدة وعينات عمل فعلية لتقليل أثر الانجذاب الشخصي أو التشابه الخلفي. وفي المدرسة والأسرة، تُصاغ الملاحظات كأوصاف سلوكية مبدئية تدعو للاستكشاف («يبدو أنه يفقد التركيز خلال المهام الكتابية الطويلة») بدل إلصاق ألقاب تشخيصية غير مشروعة («ابني مصاب بتشتت الانتباه» أو «هذا الطالب كسول»). وعند وجود تعثّر دراسي أو اجتماعي أو تغير انفعالي مستمر يعيق الحياة اليومية، يُحال الأمر إلى تقييم تخصصي مرخّص يشرح للأسرة خطواته ونتائجه وحدوده بلغة شفافة. وتضمن هذه الممارسة احترام قيمة الانطباع بوصفه نقطة بداية متواضعة للتساؤل فقط، مع إسناد القرارات المصيرية إلى البينة المنظمة والأمانة العلمية. وتبرز قيمة هذا الفرز أيضًا في مواجهة المحتوى السريع عبر المنصات الرقمية الذي يشجّع القراء غير المتخصصين على تشخيص أنفسهم أو شركائهم وأبنائهم بمجرد قراءة قائمة مختصرة من الصفات العامة. فكلما ارتفع أثر القرار على سمعة الإنسان أو مساره التعليمي أو صحته النفسية، ازدادت الحاجة الأخلاقية والقانونية إلى الالتزام بأدوات مقننة وجهة متخصصة مسؤولة تحفظ السرية وتتيح حق المراجعة والتظلم. ويجتمع في هذا المنهج صدق التواضع المعرفي مع أعلى معايير الحماية العملية لحقوق الأفراد وكرامتهم الإنسانية. وبهذا الوضوح تبقى الثقة في التقييم العلمي قائمةً على المنهج الصادق والشفافية الكاملة لا على الانطباع الشخصي أو التسرع العابر. وتصون هذه الشفافية حقوق الفرد وتحفظ للبحث العلمي هيبته ومصداقيته.',
        bodyEn:
          'Families, educators, and leaders can translate this distinction into fairer daily decisions. In hiring and selection, personal interviews become far more equitable when supported by written criteria, consistent questions, and real work samples that curb similarity bias and halo effects. At home and school, remarks stay anchored in tentative behavioral observations ("he seems to lose focus during long writing tasks") rather than unlicensed diagnostic labels ("my child has attention deficit" or "that student is lazy"). Whenever academic, social, or emotional difficulties persist and disrupt functioning, referral to a licensed specialist ensures transparent evaluation with clear explanation of methods and limits. Treating personal impressions purely as modest starting questions—while entrusting consequential conclusions to structured evidence—protects both fairness and human dignity. This clear boundary grows even more urgent amid fast-moving digital media encouraging non-specialists to diagnose themselves, spouses, or children after scrolling past a short checklist of generic traits. The higher the stakes of a decision for someone’s reputation, schooling, employment, or mental health, the stronger the ethical and practical duty to rely on standardized instruments and accountable licensed professionals who safeguard confidentiality and permit review. Combining epistemic humility with transparent evaluation standards honors scientific integrity while protecting real people from stigma, misdirection, and unfair verdicts.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
    ],
    misconceptionsAr: [
      'الاعتماد على طول الخبرة الشخصية كمبرر لتجاوز الأدوات المقننة والتقييم متعدد المصادر.',
      'توظيف مصطلحات التشخيص النفسي الدقيقة في الخلافات الأسرية أو الوصف الانطباعي اليومي.',
    ],
    misconceptionsEn: [
      'Assuming years of personal experience eliminate the need for standardized tools and multi-source evaluation.',
      'Dropping clinical diagnostic labels casually during family disputes or informal everyday descriptions.',
    ],
    faqsAr: [
      {
        q: 'هل يعني ذلك أن الانطباع الشخصي بلا فائدة تمامًا؟',
        a: 'لا؛ فله دور مفيد كمؤشر أولي يفتح باب التساؤل أو الاحتياط المؤقت، لكنه لا يصلح وحده لإثبات تشخيص أو إصدار إدانة دائمة.',
      },
      {
        q: 'ما العلامة الأساسية التي تميز التقييم العلمي الموثوق؟',
        a: 'وضوح المنهج والأدوات المستخدمة، ووجود شروط صدق وثبات وتقنين، واستبعاد التفسيرات البديلة، وقابلية التقرير للمراجعة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does this mean personal impressions hold zero practical value?',
        a: 'No. They work well as modest early prompts for closer inquiry or temporary caution, but never as sole grounds for diagnosis or permanent condemnation.',
      },
      {
        q: 'What marks a trustworthy scientific evaluation?',
        a: 'Transparent methodology, validated and reliable instruments, systematic checking of alternative explanations, and reports open to review.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-006', 'REF-P-009', 'REF-I-001'],
  },

  // 11. M03.B04.C02.S01.A02 — حدود اختبارات الشخصية الشائعة ومخاطر القولبة (Limits of Popular Personality Tests)
  'M03.B04.C02.S01.A02': {
    articleId: 'M03.B04.C02.S01.A02',
    lastRevisedAt: PHASE38_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    sections: [
      {
        key: 'framing',
        headingAr: 'تأطير المفهوم: الانتشار الجماهيري لا يصنع صدقًا علميًا',
        headingEn: 'Framing the Concept: Popular Reach Does Not Equal Scientific Validity',
        epistemicTag: 'I',
        bodyAr:
          'تحظى اختبارات الشخصية المنتشرة عبر الإنترنت ومنصات التواصل والورش التدريبية السريعة بشعبية لافتة لأنها تمنح المستخدم شعورًا فوريًا بالوضوح وتصنع لغة مشتركة ممتعة للحديث عن الذات والآخرين. لكن هذه الجاذبية تخفي خطرًا حقيقيًا حين تُعامل النتائج بوصفها قوالب ثابتة تحدّد مصير التخصص الجامعي أو التوظيف أو توافق الزواج أو قدرة الإنسان على التغير والتزكية. ويعالج هذا المدخل حدود الاختبارات النمطية الشائعة ومخاطر القولبة ضمن معايير الميثاق التحريري للموسوعة: فيحترم الفائدة الاستكشافية المحدودة لإثارة التأمل، ولكنه يرسم حدًا علميًا وأخلاقيًا صارمًا يمنع اختزال النفس الإنسانية الحية في أربعة حروف أو لون محدد أو نمط واحد جامد يحرمها من حرية النمو والمسؤولية الأخلاقية. ويعيد هذا النقد الهادئ للاختبارات الجماهيرية اعتبار الإنسان كائنًا حرًا متجددًا لا يُحصر في بطاقة تصنيف عابرة أو وصف سطحي متداول.',
        bodyEn:
          'Popular personality quizzes circulating across social media, web platforms, and brief workshops command huge appeal because they deliver instant labels and playful vocabulary for talking about oneself and others. Yet that charm creates genuine risk when scores are treated as fixed destinies governing university majors, hiring, marriage compatibility, or a person’s capacity for moral and personal growth. This entry evaluates the limits of popular typological tests and the hazards of stereotyping under the encyclopedia’s editorial charter. It acknowledges their modest icebreaker value for self-reflection while setting a firm scientific and ethical boundary against reducing a living human soul to four letters, a color code, or a rigid box that quietly shrinks accountability and growth. This sober critique restores recognition of every person as a living, adaptable being who cannot fairly be boxed inside a casual four-letter card or viral label.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'methodology',
        headingAr: 'النقد المنهجي وفلسفة القياس: مشكلة الفئات الحادة والثبات الضعيف',
        headingEn: 'Methodological Critique: Artificial Categories and Weak Stability',
        epistemicTag: 'P',
        bodyAr:
          'تكشف قواعد القياس السلوكي ومنهج البحث العلمي التي يقرّرها غرافِتر وفورزانو عن أربع ثغرات رئيسية تضعف كثيرًا من الاختبارات الجماهيرية غير المقنّنة. الأولى «التصنيف القاطع» الذي يفرض على الفرد أن يكون إما انطوائيًا أو منبسطًا أو مفكرًا أو عاطفيًا، مع أن القياس النفسي المحكم يُثبت أن معظم السمات الإنسانية تتوزّع على متصل تدريجي يتجمع حوله أغلب الناس في الوسط لا على طرفين حادّين. والثانية ضعف «ثبات إعادة التطبيق»؛ إذ كثيرًا ما يتغير نمط الشخص نفسه بعد أسابيع قليلة إذا أعاد الاختبار في مزاج أو ضغط مهني مختلف. والثالثة الاعتماد على التقرير الذاتي وحده، مما يجعل النتيجة مرآةً لصورة الشخص المرغوبة عن نفسه أو لمرحلته الحالية أكثر من كونها قياسًا موضوعيًا. والرابعة ظاهرة التعميم الفضفاض التي تصف سمات شائعة عند معظم البشر بعبارات جذابة تشعر القارئ بأن الوصف فصلٌ دقيق لحياته. وتبيّن أدبيات فلسفة العلم لبيتر غودفري سميث أن أي أداة تصنيفية تفتقر إلى قابلية التكرار والصدق التنبؤي المستقل لا يصح تقديمها بوصفها حقيقة علمية راسخة.',
        bodyEn:
          'Behavioral methodology standards outlined by Gravetter and Forzano expose four recurring weaknesses in popular, unstandardized personality inventories. First is artificial dichotomization: forcing people into either introvert or extrovert, thinker or feeler, even though rigorous psychometrics shows most human traits follow continuous distributions where the majority clusters near the middle rather than at sharp extremes. Second is weak test-retest stability, where the same person receives a different label weeks later simply due to shifted mood or workplace context. Third is reliance on unverified self-report, capturing idealized self-image or passing life roles rather than objective behavior. Fourth is vague, flattering description phrased broadly enough that almost anyone feels uniquely seen. Philosophy-of-science principles discussed by Peter Godfrey-Smith reinforce the verdict: any classificatory tool lacking reproducible evidence and independent predictive validity cannot honestly be presented as settled scientific truth.',
        citationIds: ['REF-P-006', 'REF-P-009'],
      },
      {
        key: 'clinical_distinction',
        headingAr: 'الفصل عن التقييم السريري وأخطار القولبة والتبرير السلبي',
        headingEn: 'Distinction From Clinical Evaluation and Risks of Labeling',
        epistemicTag: 'P',
        bodyAr:
          'لا تمتّ الاختبارات التجارية أو الإنترنتية الشائعة بصلة إلى التقييم السريري المعتمد في الدليل التشخيصي والإحصائي للاضطرابات النفسية؛ فهي لا تكشف اضطرابات نفسية ولا ترصد جذور القلق أو الصدمات ولا تحدد الأهلية الزوجية أو المهارة القيادية في الحياة الواقعية. والأخطر من قصورها العلمي هو أثرها الاجتماعي والنفسي عند التحول إلى «قولبة»؛ فقد يختفي خلفها الشخص لتبرير تقصيره بقوله «أنا لا أفي بالوعود لأن نمطي عفوي»، أو يتحول إلى وسيلة إقصاء ضد الأبناء والشركاء والموظفين بقولهم «لن يتفق معنا لأن نمطه مختلف». وهذه القولبة تتعارض مع الفهم العلمي لمرونة السلوك وتعلّم المهارات، كما تتعارض مع التصور الأخلاقي لإمكانية التهذيب والتدرّب وتغيير العادات عبر الجهد والمجالسة الصالحة والبيئة المساندة.',
        bodyEn:
          'Popular commercial or online personality quizzes bear no equivalence to clinical evaluation grounded in frameworks such as the fifth revised edition of the Diagnostic and Statistical Manual of Mental Disorders. They cannot detect psychiatric conditions, diagnose trauma or mood disorders, or reliably predict marital harmony or leadership effectiveness. More troubling than their scientific weakness is the social cost of rigid labeling. Labels easily become excuses stalling growth—"I miss commitments because my type is spontaneous"—or tools for prematurely dismissing children, partners, or employees as "incompatible." Such stereotyping clashes with empirical evidence on behavioral plasticity and skill learning, and equally conflicts with the moral conviction that character and habits remain open to deliberate refinement through effort, sound companionship, and supportive environments.',
        citationIds: ['REF-P-001', 'REF-P-006'],
      },
      {
        key: 'practice',
        headingAr: 'التطبيق العملي: كيف نتعامل مع نتائج الاختبارات بوعي ومسؤولية؟',
        headingEn: 'Practical Application: Engaging Test Results Wisely and Responsibly',
        epistemicTag: 'I',
        bodyAr:
          'للاستفادة المتزنة من أي مقياس نفسي دون الوقوع في أسره، يُنصح بتطبيق أربعة ضوابط بسيطة. الأول التحقق من طبيعة الأداة ومصدرها: هل هي اختبار ترفيهي وتأملي عام أم مقياس سيكومتري محكّم يطبّقه ويفسّره مختص مؤهل؟ والثاني قراءة النتيجة بوصفها «نقطة بداية للحوار» تطرح أسئلة عن التفضيلات الحالية لا حكمًا قطعيًا على الهوية أو القدرات. والثالث الامتناع التام عن استخدام النتائج الجماهيرية في القرارات المصيرية مثل رفض مرشح للعمل أو إنهاء خطبة أو حصر ابن في تخصص دراسي واحد؛ إذ تقتضي الأمانة الاعتماد على الكفاءة الفعلية والقيم والأخلاق والتجربة الميدانية. والرابع تذكّر مبدأ الفروق الفردية مع قابلية التطوّر: فمن يميل مثلًا إلى الهدوء يستطيع تطوير مهارات العرض والقيادة بالتدريب، ومن يميل إلى العفوية يستطيع بناء أنظمة تنظيم عملية دون أن يخون أصله أو يظلم نفسه. وينسحب هذا الحذر أيضًا على سياقات التوجيه الدراسي والمهني وبرامج التدريب المؤسسي؛ فالتنبيه الصريح إلى أن الأداة غير مصممة للاستبعاد الوظيفي يحمي المؤسسة من قرارات منحازة تفرّط في مواهب واعدة لمجرد اختلاف تفضيلاتها اللفظية عن قالب مثالي متخيّل. كما يتيح للمربي أن يشرح للشاب والفتاة أن نضج الشخصية عملية ممتدة تتأثر بالعلم والصحبة والتجارب والمسؤوليات الواقعية، وأن أفضل مرآة لمعرفة الذات ليست اختبارًا سريعًا ينتهي في عشر دقائق، بل ملاحظة الأفعال المتكررة في المواقف الضاغطة واستشارة أهل الحكمة الصادقين. فالكرامة الإنسانية وقدرة التعلم أوسع بكثير من أي اختبار تصنيف سريع أو قالب جاهز.',
        bodyEn:
          'Four modest guardrails allow balanced engagement with personality tools without becoming trapped by them. First, check the tool’s status and credentials: is it a casual reflective quiz or a peer-reviewed psychometric instrument administered and interpreted by a qualified professional? Second, treat any output strictly as a conversation starter illuminating current preferences rather than a final verdict on identity or capability. Third, avoid basing high-stakes choices—rejecting job applicants, ending engagements, or locking children into single academic tracks—on popular quiz results; fairness relies on actual competence, shared values, ethics, and lived track records. Fourth, hold individual differences alongside plasticity: a quiet person can build confident public-speaking skills, and a spontaneous person can master practical planning systems without feeling broken or boxed in. That caution extends directly to career counseling and corporate workshops: stating plainly that casual typologies are unfit for screening protects organizations from biased choices that discard capable candidates simply for answering differently from an imagined ideal. For parents and mentors guiding youth, it opens space to explain that character matures across decades through learning, companionship, real obligations, and honest reflection. Ultimately, a far truer mirror than any ten-minute internet quiz is observing how one behaves consistently under ordinary pressure alongside candid counsel from trustworthy people who care.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'استخدام نتائج اختبارات الأنماط الأربعة أو الإنترنت في حسم قرارات الزواج والتوظيف.',
      'الاعتقاد بأن نمط الشخصية قدر ثابت لا يمكن تعديله بالتدريب والتربية والبيئة.',
    ],
    misconceptionsEn: [
      'Using popular four-letter or online quiz results to settle marriage compatibility or hiring decisions.',
      'Believing a personality label is a fixed destiny immune to skill-building, upbringing, and environment.',
    ],
    faqsAr: [
      {
        q: 'هل يُمنع خوض اختبارات الشخصية الشائعة تمامًا؟',
        a: 'لا مانع من استخدامها على سبيل الاستئناس والتأمل الشخصي الخفيف بشرط إدراك حدودها وعدم اتخاذها دليلًا علميًا أو سببًا للأحكام.',
      },
      {
        q: 'ما الذي يجعل الأداة النفسية المهنية أكثر موثوقية؟',
        a: 'نشر دراسات الصدق والثبات الخاصة بها، واستخدامها لمقاييس متدرجة لا فئات حادة، وتفسير نتائجها بيد مختص يربطها بسياق الحياة الفعلي.',
      },
    ],
    faqsEn: [
      {
        q: 'Should people avoid popular personality quizzes altogether?',
        a: 'Light reflective use as a conversation prompt is harmless provided users respect their strict limits and never treat outputs as scientific proof or verdicts.',
      },
      {
        q: 'What distinguishes a rigorous professional psychometric tool?',
        a: 'Published validity and reliability evidence, continuous trait scoring instead of sharp boxes, and interpretation by a qualified specialist grounded in lived context.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-006', 'REF-P-009', 'REF-I-001'],
  },
};
