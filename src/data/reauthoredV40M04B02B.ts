import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M04.B02 (Part B: A06–A11)
 * Childhood Psychology — Early Learning, Discipline & Reward, Mistakes, Confidence,
 * Protecting Children from Abuse (HIGH SENSITIVITY), Non-Violent Dignified Parenting.
 */

const PHASE40_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية ج من المرحلة الأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع ربط مباشر للمراجع داخل المتن وتكييف البنية مع طبيعة الموضوع.';
const NOTE_EN =
  'Re-authored in Phase 40 Batch 2C (v40.0.0) under the flexible encyclopedic quality standard established in v39.0.0, with topic-adapted structure and direct in-text citation binding.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو اللغوية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 40 quality verification; human Sharia, psychological, and linguistic specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V40_M04_B02_B: Record<string, FullArticleContent> = {
  'M04.B02.C01.S01.A06': {
    articleId: 'M04.B02.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح أسس التعلم المبكر الطبيعي ويحمي الطفل من الضغط الأكاديمي المتسرع.',
      importanceEn: 'Clarifies foundations of healthy early learning while protecting children from premature academic pressure.',
      scopeAr: 'الفضول الفطري، التدرج وتقارب النمو مع القصة واللعب، الشراكة الاجتماعية، الفروق الفردية، والفرق بين الرغبة في التعلم وقلق الأداء.',
      scopeEn: 'Innate curiosity, gradual story- and play-based readiness, social scaffolding, individual pacing, and curiosity versus performance anxiety.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي يربط علم النفس النمائي بالرفق التربوي المبكر.',
      sizeRationaleEn: 'Focused subtopic linking developmental readiness with gentle early pedagogy.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'early_learning_essence',
        headingAr: 'كيف يتعلم الطفل فعلًا في سنواته الأولى؟',
        headingEn: 'How Young Children Actually Learn in the Early Years',
        epistemicTag: 'I',
        bodyAr:
          'يتعلم الطفل الصغير بفطرة متقدة تبحث عن المعنى والسبب والملموس لا عن الأوراق المجردة والحفظ القسري. فكل سؤال يطلقه حول السماء أو الحشرات أو كيفية عمل الآلات يعبر عن عقل نشط يبني شبكته المعرفية خطوة خطوة. ويكمن جوهر التعلم المبكر الناجح في حفظ جذوة هذا الفضول وتوسيع اللغة والتفكير عبر الحوار والقصة والحركة والتجربة المباشرة، مع احترام الجاهزية العصبية للطفل حتى لا تتحول أولى لقاءاته بالعلم إلى تجربة ضغط ونفور مبكر.',
        bodyEn:
          'Young children learn with lively curiosity hungry for tangible meaning and causes rather than dry worksheets and forced memorization. Every earnest question about clouds, insects, or how doors latch signals an active mind constructing knowledge step by step. The heart of healthy early learning lies in protecting that spark—enriching language and reasoning through stories, conversation, movement, and hands-on discovery aligned with neural readiness so schooling starts as wonder rather than premature strain.',
        citationIds: ['REF-I-001', 'REF-P-013'],
      },
      {
        key: 'gradualism_classical_wisdom',
        headingAr: 'أصل التدرج ومراعاة الطاقة الذهنية في التراث التعليمي الإسلامي',
        headingEn: 'Gradualism and Learner Readiness in Islamic Educational Heritage',
        epistemicTag: 'T',
        bodyAr:
          'أولى علماء التربية المسلمون، ومنهم ابن خلدون في مقدمته والغزالي، مسألة التدرج في التعليم عناية فائقة؛ إذ أوضح ابن خلدون أن خلط المسائل المعقدة على المتعلم في أول الطريق أو إرهاقه بكثرة التكرار القاسي يورث البلادة والنفور من العلم نفسه، بينما يُفتح الذهن بالانتقال اللطيف من البسيط المألوف إلى المركب المتدرج. كما حذروا من التنافس المهين بين الصغار، معتبرين أن سلامة القلب ومحبة المعرفة أسمى من حفظ كلمات لا يستوعب الطفل معناها.',
        bodyEn:
          'Classical Muslim educators such as Ibn Khaldun in the Muqaddimah and Al-Ghazali placed gradualism at the center of sound instruction. Ibn Khaldun warned that flooding beginners with dense abstractions or harsh repetition breeds exhaustion and dislike of learning itself, whereas minds open steadily when guided from familiar basics toward layered understanding. Both rejected humiliating comparisons, prioritizing serene hearts and lasting love of knowledge ahead of hollow rote recitation.',
        citationIds: ['REF-T-014', 'REF-T-005'],
      },
      {
        key: 'scaffolding_and_language',
        headingAr: 'السقالات التربوية وأثر القراءة الحوارية والبيئة الغنية',
        headingEn: 'Scaffolding, Dialogic Reading, and Rich Everyday Talk',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث فيجوتسكي حول منطقة النمو الممكنة أن الطفل يحرز أفضل تقدمه عندما يشاركه راشد دافئ مهام أعلى بقليل من مستواه الحالي ثم يسحب دعمه تدريجيًا كلما استقرت المهارة. وتبرز القراءة الحوارية اليومية—التي يتوقف فيها الأهل لسؤال الطفل عن مشاعر الشخصيات وتوقعاته—بوصفها من أقوى الروافد العلمية لتوسيع المفردات والفهم السردي والتعاطف المبكر. وفي المقابل تعجز التطبيقات السريعة على الشاشات عن تعويض الدفء اللغوي المتبادل الذي ينشأ من النظر والاستجابة الفورية لصوت الطفل.',
        bodyEn:
          'Vygotsky research on the zone of proximal development shows children advance best when a supportive adult shares tasks just beyond independent reach, gradually stepping back as competence consolidates. Daily dialogic reading—pausing to ask what characters feel or what might happen next—ranks among the strongest evidence-backed ways to expand vocabulary, narrative logic, and early empathy. Passive screen apps cannot replicate that living verbal back-and-forth anchored in eye contact and responsive pacing.',
        citationIds: ['REF-P-014', 'REF-P-004'],
      },
      {
        key: 'readiness_and_pressure',
        headingAr: 'مخاطر التسريع الأكاديمي المفرط واحترام الفروق الفردية',
        headingEn: 'Risks of Premature Acceleration and Respecting Pacing',
        epistemicTag: 'P',
        bodyAr:
          'يميل بعض الأهل بدافع المحبة أو التنافس الاجتماعي إلى دفع الصغير للقراءة والكتابة والحساب المعقد قبل أن تنضج العضلات الدقيقة والانتباه الطويل. غير أن الأبحاث النمائية لا تُظهر تفوقًا دائمًا يبرر هذا الضغط المبكر، بل تنبّه إلى احتمالات قلق الأداء والملل المزمن وفقدان الثقة بالنفس حين يتعثر الطفل فيما يفوق طوره. ويسمح احترام التفاوت الطبيعي في وتيرة النمو باكتشاف مواهب الطفل الحقيقية ورصد أي صعوبة نمائية فعلية تستدعي تقييمًا هادئًا مبكرًا بعيدًا عن التوبيخ.',
        bodyEn:
          'Driven by love or peer competition, parents sometimes push toddlers into heavy reading, writing, or arithmetic before fine motor skills and steady attention mature. Developmental research shows little lasting academic advantage justifying premature pressure—while documenting higher risks of performance anxiety, frustration, and eroded self-confidence. Honoring varied pacing celebrates genuine strengths while enabling calm early detection of real learning difficulties without blame.',
        citationIds: ['REF-P-006', 'REF-P-013'],
      },
      {
        key: 'home_habits',
        headingAr: 'تحويل الحياة اليومية إلى بيئة تعلم محبة وممتعة',
        headingEn: 'Turning Everyday Life into a Warm Learning Environment',
        epistemicTag: 'I',
        bodyAr:
          'يتغذى التعلم المبكر بأبسط ما في البيت: إشراك الطفل في عدّ الفاكهة أو ترتيب المائدة، والمشي في الحي لملاحظة الفصول والأشجار، والإصغاء الصبور لأسئلته الكثيرة مع الاعتراف الصادق بقول لا أعلم هيا نبحث معًا. فهذه الثقافة تمنح الصغير شجاعة الفكر وأدب البحث وتثبت له أن التعلم رحلة ممتدة ممتعة لا عقوبة يومية يهرع منها إلى الهرب.',
        bodyEn:
          'Early learning flourishes through ordinary home rhythms: counting fruit while preparing meals, noticing seasons and trees on neighborhood walks, and answering eager questions patiently—including modeling intellectual honesty by saying, I do not know yet, let us find out together. This climate nurtures curious courage and joyful humility, teaching children that learning is a welcoming lifelong journey rather than a grim daily chore.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن كثرة الواجبات في سن الروضة تضمن التفوق الدراسي في المراحل العليا.',
      'تفسير كثرة أسئلة الطفل على أنها إزعاج أو عناد بدل عدها دليل يقظة عقلية.',
      'المقارنة بين وقت تعلم القراءة لدى طفلين باعتباره معيارًا حاسمًا للذكاء.',
    ],
    misconceptionsEn: [
      'Assuming heavy worksheets in preschool guarantee superior outcomes in later grades.',
      'Treating a child endless questions as nuisance rather than healthy cognitive curiosity.',
      'Judging intelligence harshly by comparing exact ages when two children begin reading.',
    ],
    faqsAr: [
      { q: 'ما أفضل هدية تعليمية لطفل ما قبل المدرسة؟', a: 'الوقت المتفرغ للقراءة الحوارية والقصص واللعب التخيلي والحركي مع الكبار أعمق أثرًا من معظم الأجهزة والأدوات المكلفة.' },
      { q: 'كيف نرد عندما يسأل الطفل سؤالًا يفوق عمره أو لا نعرف إجابته؟', a: 'تقديم إجابة صادقة ومبسطة تناسب عمره أو البحث المشترك معه، دون إرباكه بالكذب أو إسكاته بعصبية.' },
    ],
    faqsEn: [
      { q: 'What is the richest learning gift for a preschooler?', a: 'Unhurried adult time for dialogic reading, storytelling, imaginative play, and outdoor movement outshines almost any costly gadget.' },
      { q: 'How should parents answer questions beyond a child age or their own knowledge?', a: 'Offer a truthful, simple reply suited to their level or look it up together calmly, avoiding fabricated answers or harsh dismissal.' },
    ],
    refIds: ['REF-I-001', 'REF-P-013', 'REF-T-014', 'REF-T-005', 'REF-P-014', 'REF-P-004', 'REF-P-006', 'REF-P-017'],
  },

  'M04.B02.C01.S01.A07': {
    articleId: 'M04.B02.C01.S01.A07',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يصلح الخلط الخطير بين التأديب التربوي الرحيم وبين العقاب البدني أو الإذلال النفسي.',
      importanceEn: 'Corrects the harmful confusion between dignified guiding discipline and physical or humiliating punishment.',
      scopeAr: 'الفرق بين التوجيه والعقاب، الرفق النبوي، أدلة أضرار العقاب البدني، فاعلية العواقب المنطقية والمدح الواعي، ومهارات ضبط غضب الوالدين.',
      scopeEn: 'Discipline versus punishment, Prophetic gentleness, empirical evidence on corporal punishment harms, logical consequences and praise, and parental self-regulation.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع محوري وحساس في التوجيه الأسري تتراكم حوله أخطاء شائعة.',
      sizeRationaleEn: 'Major family-guidance topic surrounded by entrenched misconceptions and high practical stakes.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'discipline_vs_punishment',
        headingAr: 'التأديب تعليم وتقويم لا انتقام وتخويف',
        headingEn: 'Discipline as Teaching and Guidance Rather Than Revenge',
        epistemicTag: 'I',
        bodyAr:
          'يتصل معنى التأديب في أصله اللغوي والتربوي بالأدب والتهذيب والتعليم المستمر الذي يُعين الصغير على ضبط نفسه وتبصر عواقب أفعاله، بينما يختزل العقاب في إنزال ألم أو حرمان أو إحراج لردع السلوك سريعًا دون بناء قناعة داخلية. وحين يفشل المربي في التمييز بين الاثنين، ينتهي به الحال إلى السيطرة اللحظية المشحونة بالخوف لا إلى التربية الحقيقية؛ إذ يتوقف الطفل عن الخطأ أمام العين المراقبة ثم يعود إليه سرًا أو يتحول إلى ممارسة القسوة على الأضعف منه. أما التأديب الحكيم فيهدف إلى تعليم المهارة الغائبة وحفظ كرامة الإنسان مع بقاء الحد الأخلاقي ثابتًا واضحًا.',
        bodyEn:
          'Discipline stems from roots meaning teaching, refinement, and steady guidance helping a young person master self-control and understand real consequences. Punishment, by contrast, leans on pain, sharp deprivation, or humiliation to halt conduct quickly without building inward conscience. Collapsing those two delivers short-lived fear rather than real upbringing: children pause only while watched, then hide mistakes or pass harshness onward toward weaker peers. Wise discipline teaches the missing skill while keeping dignity whole and boundaries unmistakably firm.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'prophetic_gentleness_discipline',
        headingAr: 'منهج الرفق والتأديب المتدرج في السيرة النبوية',
        headingEn: 'Prophetic Gentleness and Graduated Correction in Islam',
        epistemicTag: 'T',
        bodyAr:
          'تقدم السيرة النبوية شهادة ناصعة لا تقبل التأويل على تغليب الرفق وتجنب العنف مع الأطفال؛ فقد روى أنس بن مالك أنه خدم النبي عشر سنين لم يضربه فيها قط ولم يقل له أف ولا عاتبه بعنف. كما يؤكد الهدي النبوي أن الرفق ما كان في شيء إلا زانه وما نُزع من شيء إلا شانه. وفي الفهم المقاصدي للتأديب يُلاحظ أن أي وسيلة تكسر نفس الطفل أو تغرس فيه الكراهية للوالد أو للعبادة تناقض جوهر الرحمة الذي هو غاية الرسالة، ومن ثم تصبح الكلمة الهادئة، والتغافل التربوي الذكي عن الزلات العابرة، والقدوة العملية، أقوم وأنفذ أثرًا من الضرب والزجر.',
        bodyEn:
          'Authentic Prophetic biography leaves unmistakable testimony prioritizing gentleness over force with children: Anas ibn Malik narrated serving the Prophet for ten full years without ever being struck or sharply scolded. Prophetic wisdom affirms universally that gentleness adorns whatever it touches while its absence diminishes it. Within ethical reflection, any tactic breaking a child spirit or breeding hatred toward parents or faith contradicts the mercy anchoring the message itself—making calm words, wise overlooking of minor slips, and lived example far more enduring than blows or shouting.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-005'],
      },
      {
        key: 'evidence_on_punishment_and_reward',
        headingAr: 'أضرار العقاب البدني وحدود المكافآت المادية المفرطة',
        headingEn: 'Harms of Corporal Punishment and Limits of Excessive Material Rewards',
        epistemicTag: 'P',
        bodyAr:
          'تكشف عشرات الدراسات الطولية والسريرية في علم النفس أن العقاب البدني والإهانات اللفظية يرفعان احتمالات القلق والعدوانية وتراجع الثقة بالنفس واضطراب العلاقة بين الوالد والطفل، دون أن يحققا تفوقًا في تعلم السلوك الأخلاقي الحقيقي. فحين يتعلم الصغير أن القوي يحل خلافه باليد أو الصوت المرتفع، تتعزز لديه النمذجة السلوكية للعنف وفق ما توضحه نظرية التعلم الاجتماعي لباندورا. وعلى الجانب المقابل، رغم فائدة التشجيع والمدح الصادق، فإن تحويل كل عمل صالح أو واجب يومي إلى صفقة مالية ومكافآت مفرطة يضعف الدافعية الداخلية ويجعل الطفل يساوم على الصدق والتعاون.',
        bodyEn:
          'Extensive longitudinal and clinical psychology research documents that corporal punishment and verbal humiliation heighten anxiety, aggression, fragile self-worth, and strained parent-child ties without delivering stronger moral internalization. Through Bandura social learning lens, striking a child unintentionally models solving conflict through power and force. Conversely, while sincere encouragement helps greatly, turning every ordinary duty or kindness into a cash transaction weakens intrinsic motivation and trains children to bargain over basic integrity.',
        citationIds: ['REF-P-095', 'REF-P-017', 'REF-P-006'],
      },
      {
        key: 'logical_consequences',
        headingAr: 'الحدود الحازمة والعواقب المنطقية والمدح الواعي للجهد',
        headingEn: 'Firm Calm Boundaries, Logical Consequences, and Process Praise',
        epistemicTag: 'P',
        bodyAr:
          'يجمع الأسلوب الأنجح علميًا بين الدفء العاطفي والوضوح الحازم. فبدل الصراخ أو العقاب العشوائي غير المرتبط بالفعل، يُستعان بالعواقب المنطقية العادلة والمعلنة مسبقًا: من يسكب الماء عمدًا أو يكسر ترتيب اللعب يساعد في التنظيف، ومن يسيء استخدام الجهاز الزمني يتوقف عنه لفترة قصيرة محددة بهدوء. كما أن مدح الجهد والنية والأمانة مثل لقد حاولت بصبر وأعدت الترتيب يغرس دافعية أعمق بكثير من المديح المبالغ فيه أو المقارن. ويضاف إلى ذلك أهمية اختيار لحظة الهدوء للحوار والتعليم لأن عقل الطفل المذعور أو الغاضب لا يستقبل النصيحة.',
        bodyEn:
          'The most effective evidence-based style pairs emotional warmth with clear, predictable firmness. Rather than shouting or arbitrary penalties disconnected from conduct, families use fair, pre-announced logical consequences: intentional spills get cleaned together, and misused screen privileges pause briefly without drama. Praising specific effort and honesty—such as noticing patience or fair sharing—nourishes deeper growth than inflated labels. Timing matters too: teaching works once calm returns, because a frightened or flooded child brain cannot absorb moral lectures.',
        citationIds: ['REF-P-004', 'REF-P-016'],
      },
      {
        key: 'parental_self_regulation',
        headingAr: 'ضبط انفعال الوالد بوصفه الشرط الأول للتأديب الحكيم',
        headingEn: 'Parental Self-Regulation as the First Condition of Guidance',
        epistemicTag: 'I',
        bodyAr:
          'لا يصدر التأديب الناجح من نفس فائرة بالغضب والتوتر؛ فكثيرًا ما يُسمى تفريغ غضب الكبار تأديبًا وهو في حقيقته فقدان مؤقت لضبط النفس. لذا فإن أصدق خدمة تربوية يقدمها الوالد لطفله هي تعلم إيقاف اللحظة قبل الرد، وأخذ نفس عميق، وخفض النبرة، وتأجيل القرار التربوي دقائق حتى يصفو الذهن. وإذا شعر أحد الوالدين بأنه يفقد سيطرته المتكررة أو يلجأ للقسوة رغبةً في السيطرة ثم يندم، فإن طلب دعم متخصص في مهارات التربية وإدارة الغضب خطوة شجاعة ومسؤولة تحفظ سلامة الأطفال والأسرة بأكملها.',
        bodyEn:
          'Wise guidance cannot flow from an adult overflowing with rage; often what gets called discipline is merely adult frustration venting onto a smaller target. The greatest practical gift a parent gives a child is learning to pause before reacting, slow breathing, lower volume, and wait a few minutes before deciding consequences. Whenever a caregiver notices repeated loss of control or cycles of harshness followed by regret, seeking specialized parenting or anger-management support is a courageous act safeguarding the entire home.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الحزم التربوي يستحيل بلا صراخ أو ضرب أو إذلال.',
      'استخدام العقاب فور الغضب ظنًا أن السرعة وحدها تجدي دون فهم سياق الخطأ.',
      'ربط كل سلوك يومي طبيعي بمكافأة مادية أو هدية فورية مما يضعف المسؤولية الذاتية.',
    ],
    misconceptionsEn: [
      'Believing firm boundaries are impossible without shouting, striking, or shaming.',
      'Delivering consequences immediately in anger without pause or context.',
      'Tying every ordinary duty to material rewards, eroding intrinsic responsibility.',
    ],
    faqsAr: [
      { q: 'كيف نضع حدودًا حازمة إذا رفض الطفل الانصياع بهدوء؟', a: 'الاحتفاظ بنبرة ثابتة غير غاضبة، وتكرار القاعدة باقتضاب، وتطبيق العاقبة المنطقية المعلنة مسبقًا دون جدال طويل أو إهانة.' },
      { q: 'هل يُعد التجاهل الكامل أو الحرمان من المحبة وسيلة تأديب سليمة؟', a: 'كلا؛ فالقاطع العاطفي والحرمان من المودة يضربان الأمان النفسي للطفل ويورثان القلق والخوف من الهجر.' },
    ],
    faqsEn: [
      { q: 'How do parents hold firm limits when a child calmly refuses?', a: 'Keep voice steady rather than angry, restate the boundary briefly, and follow through with the pre-agreed logical consequence without long battles or shaming.' },
      { q: 'Is withdrawing affection or silent treatment a healthy consequence?', a: 'No; cutting off warmth attacks a child emotional security and fuels lasting anxiety around abandonment.' },
    ],
    refIds: ['REF-I-001', 'REF-P-017', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-P-095', 'REF-P-006', 'REF-P-004', 'REF-P-016', 'REF-P-008'],
  },

  'M04.B02.C01.S01.A08': {
    articleId: 'M04.B02.C01.S01.A08',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يحوّل الخطأ من لحظة خوف وكذب إلى فرصة تعلّم ونضج ومساءلة رحيمة.',
      importanceEn: 'Transforms mistakes from triggers for fear and lying into learning moments of repair and accountability.',
      scopeAr: 'التمييز بين الخطأ العارض والمتعمد، التوجيه النبوي الرحيم، الفصل بين الفعل وهوية الطفل، وثقافة الاعتذار والتصحيح العملي.',
      scopeEn: 'Separating honest slips from deliberate harm, Prophetic correction, separating action from identity, and repair habits.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي تطبيقي يكمل فهم التأديب والثقة وبناء الصدق.',
      sizeRationaleEn: 'Applied subtopic complementing guidance, trust, and honesty entries.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'mistakes_as_learning',
        headingAr: 'الخطأ جزء لا يتجزأ من تعلم الإنسان ونموه',
        headingEn: 'Mistakes as an Unavoidable Part of Human Learning',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر الطفل وهو يتعلم المشي فلا يُعاقَب، غير أنه ما إن يكبر قليلًا حتى يُقابل سقوط الكوب أو خطأ الحساب أو زلة اللسان بغضب مفرط يجعل الخطأ قرينًا بالخجل والخوف. والرؤية التربوية الناضجة تدرك أن العقول النامية لا تتقن المهارات الجديدة إلا عبر التجربة والوقوع في الأخطاء وتصحيح المسار. فالفصل الواعي بين الزلة غير المقصودة، وبين الجهل بالقاعدة، وبين التعمد المؤذي، هو مفتاح العدل التربوي الذي يحمي صدق الطفل ويبقيه قادرًا على المصارحة بدل اللجوء إلى الكذب والكتمان.',
        bodyEn:
          'No parent scolds a toddler for tumbling while learning to walk—yet only a few years later a spilled cup, math error, or careless word can draw disproportionate fury turning mistakes into shame. Mature pedagogy remembers that growing minds acquire skills through trial, error, and patient refinement. Separating unintentional slips, unfamiliar rules, and deliberate harm anchors fair parenting that keeps children honest and open instead of training secrecy and cover-ups.',
        citationIds: ['REF-I-001', 'REF-P-013'],
      },
      {
        key: 'prophetic_correction_style',
        headingAr: 'رحمة التصحيح وستر الزلات في الهدي النبوي',
        headingEn: 'Merciful Correction and Preserving Dignity in Prophetic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'تتجلى براعة التوجيه النبوي في معاملة الأخطاء بسكينة تحفظ الكرامة ولا تفضح المخطئ أمام الناس. فعندما أخطأ غلام في أدب الطعام نال توجيهًا مباشرًا رفيقًا في ثلاث عبارات قصيرة واضحة دون سخرية أو تحقير. كما تربي الأخلاق الإسلامية الكبار على التغافل الحكيم عن الهفوات البسيطة، وإتاحة باب التوبة والاستدراك بعد الزلة، وتذكير النفس بأن كل إنسان خطاء وأن الخير في من يتعلم ويستقيم. وبذلك يربط هذا المنهج الخطأ بالرحمة والمسؤولية لا باليأس والوصم.',
        bodyEn:
          'Prophetic guidance mastered correcting mistakes with calm dignity rather than public embarrassment. When a youngster erred in table manners, correction arrived in three short, gentle, direct cues free of mockery or shouting. Islamic moral tradition likewise prizes wise overlooking of minor slips, generous room to repent and mend wrongs, and humble awareness that every human errs—framing mistakes as calls to honest growth rather than permanent shame.',
        citationIds: ['REF-S-001', 'REF-T-004', 'REF-T-016'],
      },
      {
        key: 'shame_vs_guilt_psychology',
        headingAr: 'الفرق النفسي بين الخجل الهدام والشعور الصحي بالمسؤولية',
        headingEn: 'Psychological Contrast Between Toxic Shame and Healthy Accountability',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث علم النفس الانفعالي والأخلاقي وجود فارق جوهري بين عبارتين تبدوان متشابهتين: أنت مهمل أو سيء وبين هذا الفعل أضر بأخيك ونحتاج أن نصلحه. فالعبارة الأولى تولّد خجلًا سامًا يستهدف هوية الطفل وقيمته فيدفعه إلى الإنكار أو الغضب الدفاعي أو احتقار الذات، بينما تعلّمه الثانية شعورًا صحيًا بالمسؤولية يدفعه إلى الاعتذار الصادق وتصحيح الضرر دون كراهية لنفسه. كما يظهر من منظور التعلم الاجتماعي أن رد فعل الوالدين تجاه أخطائهما هما يحدد بدرجة كبيرة ما إذا كان الطفل سيخفي أخطاءه أم يثق بإمكانية إصلاحها.',
        bodyEn:
          'Emotional and moral psychology draws a decisive line between two reactions: saying you are careless or bad versus saying this action hurt your sibling and we need to make it right. The first breeds toxic shame targeting identity—triggering denial, defensive anger, or quiet self-contempt. The second builds constructive accountability prompting sincere apology and repair without hating oneself. From a social-learning view, how parents handle their own mistakes powerfully shapes whether children hide slips or trust honest repair.',
        citationIds: ['REF-P-016', 'REF-P-017'],
      },
      {
        key: 'practical_repair_steps',
        headingAr: 'خطوات عملية لإدارة الخطأ وبناء عادة الصدق والإصلاح',
        headingEn: 'Practical Steps for Repair and Honest Accountability',
        epistemicTag: 'I',
        bodyAr:
          'حين يقع خطأ واضح ينجح المسار الهادئ التالي: التهدئة أولًا والتأكد من عدم وجود أذى عاجل، ثم الاستماع لرواية الطفل دون مقاطعة، وبعد ذلك تسمية الفعل وأثره بوضوح بعيدًا عن التعميم والوصم، ثم إشراكه في خطوة إصلاح عملية مناسبة لعمره كالاعتذار أو الترتيب أو التعويض البسيط، وأخيرًا طي الصفحة وعدم تذكيره بالحادثة في كل خلاف قادم. وتغلق هذه الخطوات دائرة التعلم بسلام وتمنح الطفل دليلًا حيًا على أن الصدق هو أقصر طريق نحو الطمأنينة والاحترام.',
        bodyEn:
          'When a clear mistake occurs, a steady sequence works reliably: settle emotions and ensure immediate safety first, hear the child account without cutting in, name the specific action and its impact without sweeping labels, agree on an age-appropriate step of repair—apology, tidying, or small restitution—and finally close the chapter without dragging the slip into future arguments. This completes the learning cycle cleanly, proving firsthand that honesty opens the shortest path back to calm and trust.',
        citationIds: ['REF-I-001', 'REF-P-004'],
      },
      {
        key: 'encouraging_courageous_truth',
        headingAr: 'حماية الشجاعة على الاعتراف والابتعاد عن القمع الخانق',
        headingEn: 'Protecting Courage to Confess Mistakes',
        epistemicTag: 'I',
        bodyAr:
          'أكبر ثمار التعامل الرحيم مع الأخطاء هو نشوء شجاعة الاعتراف الصادق عندما يتورط الطفل في مأزق أكبر في مراهقته أو حياته. فالطفل الذي يُستقبل اعترافه بانفجار مرعب يتعلم سريعًا أن ينقذ نفسه بالكذب واللجوء إلى الغرباء، أما من اعتاد أن البيت يناقش الخطأ بحزم رحيم ثم يساعد في الإصلاح فيظل مفتوحًا لمشورة والديه عند أصعب القرارات. وهكذا تغدو كيفية استقبال الكسر الصغير اليوم استثمارًا مباشرًا في صدق العلاقة وأمانها لسنوات طويلة قادمة.',
        bodyEn:
          'The finest harvest of merciful error-handling appears years later when a teenager faces a truly hard dilemma and dares to speak the truth at home. A child whose confessions trigger terrifying explosions quickly learns to hide trouble behind lies or risky strangers; a child accustomed to calm firmness and shared repair keeps coming back to parents when stakes matter most. How a home handles a spilled glass today invests directly in trust and safety a decade ahead.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن تذكير الطفل بأخطائه القديمة أمام الضيوف يعلمه الانضباط والحياء.',
      'المساواة في ردة الفعل بين الكوب المنكسر سهوًا وبين الاعتداء المتعمد.',
      'الاعتقاد بأن قبول اعتذار الطفل وطي الصفحة يعني التساهل مع تكرار الضرر.',
    ],
    misconceptionsEn: [
      'Thinking public reminders of past errors teach humility and discipline.',
      'Reacting identically to an accidental spill and deliberate unkindness.',
      'Assuming accepting an apology and moving forward encourages repeated harm.',
    ],
    faqsAr: [
      { q: 'ماذا نفعل إذا تكرر الخطأ نفسه رغم الهدوء والشرح؟', a: 'التحقق من كون الطفل يفهم البديل العملي فعلًا، واستبعاد وجود تشتت أو إجهاد أو تعمد لفت الانتباه، مع تثبيت عاقبة منطقية واضحة ومتسقة دون غضب أو إهانة.' },
      { q: 'هل يجب على الوالد أن يعتذر لطفله إذا أخطأ في حقه؟', a: 'نعم؛ فاعتذار الوالد الهادئ لا ينتقص من هيبته بل يرسخ احترامه ويعطي الطفل نموذجًا حيًا على الشجاعة الأخلاقية.' },
    ],
    faqsEn: [
      { q: 'What if the exact same mistake keeps repeating despite calm talks?', a: 'Check whether the child truly grasps the alternative habit, rule out fatigue or unmet needs, and apply one clear, consistent logical consequence without anger or shaming.' },
      { q: 'Should parents apologize when they wrong a child?', a: 'Yes; a calm sincere apology strengthens rather than diminishes authority and hands the child a living blueprint of moral courage.' },
    ],
    refIds: ['REF-I-001', 'REF-P-013', 'REF-S-001', 'REF-T-004', 'REF-T-016', 'REF-P-016', 'REF-P-017', 'REF-P-004', 'REF-P-008'],
  },

  'M04.B02.C01.S01.A09': {
    articleId: 'M04.B02.C01.S01.A09',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح الفارق بين الثقة الواقعية القائمة على الكفاءة وبين المديح المفرط الذي يصنع هشاشة أو غرورًا.',
      importanceEn: 'Separates grounded confidence rooted in genuine competence from inflated praise breeding fragility or vanity.',
      scopeAr: 'تعريف الكفاءة الذاتية وتقدير الذات، التواضع والكرامة الإسلامية، أثر المدح الدقيق للجهد، منح فرص الإنجاز المستقل، وحماية الطفل من المقارنة.',
      scopeEn: 'Self-efficacy and self-esteem, Islamic dignity and humility, process-focused praise, graduated independence, and escaping comparison traps.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي واضح يصحح أساليب النفخ الكلامي ويؤصل لثقة حقيقية متزنة.',
      sizeRationaleEn: 'Focused subtopic replacing hollow cheerleading with authentic, resilient confidence.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'real_confidence_defined',
        headingAr: 'الثقة الحقيقية تقوم على الخبرة والأمان لا على التضخيم اللفظي',
        headingEn: 'Real Confidence Rests on Earned Experience Rather Than Flattery',
        epistemicTag: 'I',
        bodyAr:
          'تُعرّف الثقة النفسية المتزنة بأنها القناعة الهادئة لدى الطفل بأن قيمته الإنسانية مصونة وإن تعثر، وبأن لديه قدرة نامية على التعلم والمحاولة وطلب المساعدة وتجاوز التحديات خطوة بخطوة. وهي بذلك تختلف جذريًا عن الغرور أو النفخ الكلامي الذي يحصل حين يُقصف الطفل يوميًا بعبارات مثل أنت الأذكى على الإطلاق من غير أساس عملي. فالثقة الحقيقية مرنة وتقبل الخطأ والنقد البناء، أما الهشاشة المغلفة بالثناء المبالغ فيه فتنهار سريعًا أمام أول تحدٍ صعب أو زميل أكثر براعة.',
        bodyEn:
          'Healthy confidence denotes a child calm trust that personal worth stays secure even after setbacks, paired with growing belief in their capacity to learn, try, ask for help, and tackle hard steps over time. It differs sharply from inflated self-importance fed by hollow flattery like declaring a child smarter than everyone else regardless of effort. Grounded confidence welcomes coaching and bends resiliently under challenge; brittle vanity shatters at the first tough assignment or more skilled peer.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'dignity_and_humility_islam',
        headingAr: 'الجمع بين عزة النفس والتواضع في التربية الإسلامية',
        headingEn: 'Uniting Dignity and Humility in Islamic Character Education',
        epistemicTag: 'T',
        bodyAr:
          'توازن الأخلاق الإسلامية بدقة بالغة بين حفظ كرامة الإنسان واستثمار قدراته وبين التواضع والاعتراف بنعمة الله وفضل المعلمين والرفاق. فلا يُربَّى الطفل على الذلة واحتقار الذات بدعوى التواضع، ولا يُربَّى على الكبر والاستعلاء بدعوى بناء الشخصية؛ بل يكتسب ثقته من إحساسه الصادق بالأمانة والمروءة والسعي للخير، مع تذكير لطيف بأن المواهب أمانات نافعة لا أسباب للتفاخر على الآخرين.',
        bodyEn:
          'Islamic character education balances dignity with humility seamlessly. Children are neither pushed into self-contempt under the guise of modesty nor inflated into arrogance under the banner of self-esteem. Instead, steady inner assurance grows from integrity, kindness, and genuine effort—reminding young hearts gently that talents are trusts meant for service rather than grounds to look down upon anyone.',
        citationIds: ['REF-Q-001', 'REF-T-003'],
      },
      {
        key: 'self_efficacy_bandura',
        headingAr: 'الكفاءة الذاتية وقيمة النجاحات الصغيرة المتدرجة',
        headingEn: 'Self-Efficacy and Graduated Mastery Experiences',
        epistemicTag: 'P',
        bodyAr:
          'أوضح ألبرت باندورا أن أقوى مصدر لبناء الكفاءة الذاتية هو خبرات الإتقان الفعلية، أي أن ينجز الطفل مهمة مناسبة لمستواه ثم يرى أثر جهده مباشرة. كما يساهم التشجيع الواقعي المحدد للخطوات والقدوات القريبة في تعزيز الإيمان بإمكانية التعلم. ومن ثم فإن المبالغة في إنقاذ الطفل وحل مشكلاته بالنيابة عنه تسرق منه فرص اكتشاف قدرته وتبث فيه رسالة صامتة مفادها أنه أضعف من أن يتصرف وحده، بينما تفتح المهام المتدرجة باب الجرأة والثقة الصلبة.',
        bodyEn:
          'Albert Bandura showed that the strongest source of self-efficacy lies in lived mastery experiences—completing an age-fit challenge and witnessing one own effort pay off directly. Realistic encouragement naming concrete strategies and observing relatable role models reinforce that belief. Constantly rescuing children or doing tasks for them unintentionally broadcasts a quiet message that they are too fragile to manage, whereas graduated challenges forge authentic, steady assurance.',
        citationIds: ['REF-P-017', 'REF-P-016'],
      },
      {
        key: 'praise_and_comparisons',
        headingAr: 'لغة المدح الناضج وتحرير الطفل من فخ المقارنة المستمرة',
        headingEn: 'Thoughtful Praise and Freedom from Constant Comparison',
        epistemicTag: 'P',
        bodyAr:
          'يرى الباحثون أن المدح الذي يركّز على العملية والمثابرة والتخطيط مثل أعجبني صبرك في إعادة المحاولة يشجع الطفل على خوض التحديات الصعبة، على حين يدفع مدح الذكاء الثابت أحيانًا إلى تجنب المخاطرة خوفًا من فقدان اللقب. ولا تقل خطورة المقارنة بين الأطفال في الأسرة والمدرسة عن خطورة السخرية؛ فهي تُنشئ حساسية مفرطة تجاه نظرات الآخرين وتؤجج الحسد. لذلك يظل القياس الأعدل هو مقارنة الطفل بأدائه هو نفسه أمس، مع الاحتفاء بتقدمه الصغير ومساعدته على رؤية نقاط قوته وتحدياته بصدق.',
        bodyEn:
          'Research demonstrates that praising process, persistence, and strategy—such as noticing patience through revision—encourages children to embrace hard tasks, whereas praising fixed smartness can tempt kids to avoid risk lest they lose the label. Constant comparisons across siblings or classmates prove nearly as damaging, breeding hypersensitive self-consciousness and quiet resentment. The fairest benchmark compares a child gently against their own earlier progress while honoring genuine strengths honestly.',
        citationIds: ['REF-P-004', 'REF-P-006'],
      },
      {
        key: 'practical_steps_confidence',
        headingAr: 'ممارسات يومية تنمّي الثقة والاعتماد الهادئ على النفس',
        headingEn: 'Everyday Practices Fostering Quiet Self-Reliance',
        epistemicTag: 'I',
        bodyAr:
          'تزدهر الثقة حين يُمنح الطفل فرصًا يومية لأخذ القرار المناسب لعمره، وحين يُستمع إلى رأيه في حوارات الأسرة البسيطة، وحين يُكلف بمسؤوليات حقيقية يشعر معها بأنه عنصر نافع في البيت لا ضيف سلبي. كما يعين تعليمه مهارة طلب المساعدة دون خجل على تحريره من وهم الكمال. وتظل أعظم ركيزة للثقة هي شعور الصغير بأن والديه يثقان بنواياه وقدرته على النمو حتى في الأيام التي لا تسير فيها النتائج كما يرجو.',
        bodyEn:
          'Confidence blooms when children receive daily chances to make age-safe choices, speak up in family conversations, and carry small real duties proving they contribute meaningfully at home rather than sitting passively by. Coaching them to ask for help comfortably likewise relieves perfectionist pressure. Above all, the quiet bedrock remains knowing parents believe in their goodness and capacity to grow even on days results fall short.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تكرار كلمات أنت الأفضل والأذكى بلا جهد فعلي يبني ثقة صحية.',
      'حل واجبات الطفل وتجاوز العقبات عنه بدعوى المحبة مما يعطل كفاءته الذاتية.',
      'الخلط بين الثقة بالنفس وبين الجرأة غير المؤدبة أو التعالي على الآخرين.',
    ],
    misconceptionsEn: [
      'Assuming repeating you are the smartest without real effort builds durable confidence.',
      'Completing tasks for children out of warmth, unintentionally stalling self-efficacy.',
      'Confusing quiet self-assurance with disrespect or superiority over others.',
    ],
    faqsAr: [
      { q: 'كيف نساعد طفلًا يرفض المحاولة خشية الفشل؟', a: 'تقسيم المهمة إلى خطوات صغيرة ميسّرة، والاحتفاء بالمحاولة ذاتها لا بالنتيجة الكاملة، ومشاركة قصص حقيقية عن تعثر الكبار وتعلمهم بالتكرار.' },
      { q: 'هل يؤثر الخجل الاجتماعي الطبيعي في ثقة الطفل؟', a: 'كلا؛ فكثير من الأطفال الهادئين المتحفظين يمتلكون ثقة داخلية متينة، وما يحتاجونه هو وقت كافٍ للتأقلم وعدم دفعهم بالإحراج إلى الأضواء.' },
    ],
    faqsEn: [
      { q: 'How can parents help a child who avoids trying out of fear of failure?', a: 'Break challenges into smaller reachable steps, celebrate effort itself rather than perfection, and share real stories of adults learning through repetition.' },
      { q: 'Does ordinary shyness mean a child lacks self-confidence?', a: 'No; many quiet, thoughtful children hold sturdy inward confidence and simply benefit from warm-up time rather than being pushed onstage abruptly.' },
    ],
    refIds: ['REF-I-001', 'REF-P-017', 'REF-Q-001', 'REF-T-003', 'REF-P-016', 'REF-P-004', 'REF-P-006', 'REF-P-014'],
  },

  'M04.B02.C01.S01.A10': {
    articleId: 'M04.B02.C01.S01.A10',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'مدخل عالي الحساسية لحماية الأطفال من جميع صور الإيذاء الجسدي والنفسي والجنسي والرقمي والإهمال.',
      importanceEn: 'High-sensitivity safeguarding entry protecting children from physical, emotional, sexual, digital abuse, and neglect.',
      scopeAr: 'تعريف الإيذاء وأنواعه، أمانة حفظ النفس في الإسلام، آثار الصدمة المبكرة، التربية الوقائية بالوعي والحدود، التصرف الآمن عند الشك أو البوح، ومسؤولية الحماية المهنية.',
      scopeEn: 'Defining abuse types, Islamic duty to protect the vulnerable, early trauma impacts, body-safety prevention, safe disclosure response, and professional safeguarding.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع شديد الحساسية يمس سلامة الطفل وحقوقه الأساسية ويتطلب وضوحًا وقائيًا وإجرائيًا صارمًا.',
      sizeRationaleEn: 'High-sensitivity safeguarding topic demanding unmistakable clarity, zero blame, and protective action guidance.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'safeguarding_definition',
        headingAr: 'تعريف إيذاء الطفل ومسؤولية الحماية المطلقة للراشدين',
        headingEn: 'Defining Child Abuse and Adults Absolute Duty to Protect',
        epistemicTag: 'I',
        bodyAr:
          'لا يقتصر إيذاء الطفل على الضرب الظاهر وحده، بل يشمل كل فعل أو تقصير يصدر عن بالغ أو شخص في موقع سلطة أو قريب يلحق ضررًا بسلامة الطفل الجسدية أو النفسية أو الجنسية أو يهدد نموه الطبيعي. وتندرج تحته صور متعددة: الإيذاء الجسدي، والإيذاء النفسي والعاطفي كالتحقير والتهديد المستمر، والإيذاء أو الاستغلال الجنسي بأشكاله الواقعية والرقمية، والإهمال المزمن لحاجات الطفل الأساسية من غذاء وعلاج وحماية وإشراف. وينبغي التشديد بوضوح قاطع لا يقبل المجاملة على أن الطفل لا يتحمل أي مسؤولية عن الإيذاء الذي يقع عليه مهما كان عمره أو سلوكه أو ملابساته، وأن حماية الأطفال واجب أخلاقي وإنساني وقانوني مطلق يتقدم على حفظ السمعة الزائفة أو الخوف من الفضيحة.',
        bodyEn:
          'Child abuse extends far beyond visible hitting to encompass any act or serious failure by an adult, caregiver, or person in power that harms a child physical, emotional, or sexual safety or undermines healthy development. Recognized forms include physical abuse, emotional abuse such as persistent humiliation or threats, sexual abuse or exploitation offline and online, and chronic neglect of essential nourishment, healthcare, supervision, or safety. One moral principle stands absolute: a child is never responsible for abuse inflicted upon them regardless of age, behavior, or circumstances, and protecting a child safety always outranks false reputation concerns or fear of gossip.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
      {
        key: 'islamic_protection_vulnerable',
        headingAr: 'حفظ النفس والعرض ومنع الظلم في مقاصد الشريعة الإسلامية',
        headingEn: 'Safeguarding Life, Dignity, and the Vulnerable in Islamic Law',
        epistemicTag: 'T',
        bodyAr:
          'يُعد حفظ النفس وحفظ العقل وحفظ العرض والمال من المقاصد الكلية العليا التي اتفقت عليها الشريعة الإسلامية، ويزداد التحريم وتشتد المسؤولية حين يقع الظلم أو الخيانة على ضعيف أو قاصر لا يملك دفع الأذى عن نفسه. فالتستر على المعتدي بدعوى القرابة أو الستر الخاطئ يُعد خيانة للأمانة وإعانةً على استمرار الضرر في حق الطفل وغيره من الأطفال، إذ إن الستر المشروع لا يكون أبدًا على ظالم معتدٍ يستغل طفولة بريئة. وتفرض القيم الشرعية والإنسانية كفالة الطفل المصون في بيئة آمنة، وإيقاف الأذى فورًا، وإنصاف المتضرر بالعلاج والرعاية والحماية النظامية.',
        bodyEn:
          'Protecting life, intellect, and human dignity stands among the supreme objectives of Islamic law—carrying heightened accountability whenever harm strikes a vulnerable child unable to self-defend. Concealing an abuser to shield family name or under misplaced appeals to discretion betrays sacred trust and enables ongoing harm against both that victim and other children; ethical privacy never protects ongoing injustice against the innocent. Both Sharia ethics and humane responsibility demand stopping harm promptly, safeguarding the child, and securing medical, psychological, and lawful protection.',
        citationIds: ['REF-T-009', 'REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'trauma_impacts_and_signs',
        headingAr: 'آثار الصدمة المبكرة ومؤشرات قد تستدعي يقظة مسؤولة',
        headingEn: 'Impacts of Early Harm and Signs Calling for Attentive Care',
        epistemicTag: 'P',
        bodyAr:
          'توثّق الدراسات الصحية الكبرى—ومنها بحوث الخبرات الضارة في الطفولة لفيليتي وزملائه—أن التعرض للإيذاء أو الإهمال المزمن قد يترك آثارًا ممتدة على الصحة الجسدية والنفسية وتنظيم الانفعال والنوم والثقة بالنفس إن لم يُتدخل لحماية الطفل وعلاجه مبكرًا. ولا تعني كل علامة منفردة وقوع إيذاء يقيني، لكن ملاحظة تغيرات غير مفسرة ومستمرة تستوجب انتباهًا هادئًا واستشارة مختص، مثل الكدمات المتكررة بأعذار غير مقنعة، أو التغير المفاجئ الشديد في المزاج والسلوك، أو الخوف البالغ من شخص أو مكان محدد، أو النكوص المفاجئ إلى عادات عمر أصغر، أو المعرفة الجنسية غير المناسبة للسن، أو محاولات الإيذاء الرقمي والتواصل السري المريب.',
        bodyEn:
          'Major public-health evidence—including landmark adverse-childhood-experience research by Felitti and colleagues—shows that abuse and chronic neglect can leave enduring impacts on physical health, sleep, emotional regulation, and trust unless protection and healing arrive early. No single behavior proves abuse automatically, yet persistent unexplained shifts merit calm attention and qualified review: recurring bruises with inconsistent explanations, sudden stark mood or behavior changes, intense fear around a specific person or place, abrupt regression to younger habits, age-inappropriate sexual knowledge, or suspicious secretive digital contacts.',
        citationIds: ['REF-P-095', 'REF-P-001', 'REF-P-008'],
      },
      {
        key: 'prevention_and_body_safety',
        headingAr: 'التربية الوقائية الهادئة وحدود الجسد والأمان الرقمي',
        headingEn: 'Calm Preventive Education: Body Boundaries and Digital Safety',
        epistemicTag: 'P',
        bodyAr:
          'تثبت أبحاث الوقاية أن تعليم الأطفال حدود جسدهم بلغة هادئة وواضحة ومناسبة للعمر يقلل مخاطر الاستغلال دون نشر الرعب. ويشمل ذلك تعريف الطفل بأسماء أجزاء الجسد الصحيحة بلطف، وتوضيح أن المناطق الخاصة لا يحق لأحد لمسها أو تصويرها أو طلب لمسها إلا لفحص طبي ضروري بحضور الوالد، والتمييز الواضح بين المفاجآت اللطيفة وبين الأسرار السيئة التي تخيف أو تتصل بالجسد ويجب إخبار راشد موثوق بها فورًا. كما تقتضي الوقاية المعاصرة متابعة الأمان الرقمي، ومنع مشاركة صور الأطفال علنًا دون احتراز، وتعليم الصغار عدم الاستجابة لرسائل الغرباء أو إرسال الصور لأي كان، وتوسيع دائرة الراشدين الآمنين الذين يستطيع الطفل اللجوء إليهم.',
        bodyEn:
          'Prevention science affirms that calm, age-appropriate body-safety education lowers exploitation risk without instilling panic. Key pillars include teaching respectful accurate names for body parts, explaining clearly that private areas belong to oneself and may never be touched, photographed, or shown except for necessary medical care with a trusted parent present, and separating fun surprises from unsafe secrets that cause fear or discomfort and must always be told immediately. Modern safeguarding equally protects digital spaces: avoiding risky public posting of child photos, cautioning against stranger messages or sharing images, and naming multiple safe adults the child can approach anytime.',
        citationIds: ['REF-P-002', 'REF-P-006'],
      },
      {
        key: 'safe_disclosure_and_emergency',
        headingAr: 'ماذا نفعل عند بوح الطفل أو الاشتباه؟ سلامة الطفل أولًا',
        headingEn: 'Responding Safely to Disclosure or Suspicion: Safety First',
        epistemicTag: 'I',
        bodyAr:
          'إن لحظة بوح الطفل بتعرضه لأذى هي من أخطر اللحظات التي تحدد مسار تعافيه. فإذا تحدث طفل أو ظهرت شبهة جدية، تكون القواعد الفاصلة: ابقَ هادئًا واستمع بتصديق ولطف دون استجواب ضاغط أو لوم أو غضب، وطمئن الطفل بقولك أنا أصدقك ولست مخطئًا وأنت شجاع لأنك أخبرتني. لا تواجه المشتبه به منفردًا بطريقة تعرض الطفل للخطر، ولا تعد الطفل بكتمان الأمر لأن الأمان يتقدم على السرية. وعند وجود خطر عاجل يُتَّخذ إجراء حماية فوري بالتواصل مع خدمات الطوارئ أو خطوط حماية الطفل المختصة في البلد، وتوثيق الملاحظات بموضوعية دون تصوير غير مشروع أو استجواب متكرر، واللجوء إلى رعاية طبية ونفسية متخصصة بالصدمة. تذكّر أن هذا المدخل توعوي وقائي ولا يُغني عن التبليغ القانوني أو التقييم الطبي والنفسي المرخص.',
        bodyEn:
          'The moment a child discloses harm powerfully shapes recovery. If a child speaks up or serious suspicion arises, clear safety steps apply immediately: stay calm, listen warmly, and believe without pressuring, interrogating, or blaming; reassure the child clearly that they are believed, not at fault, and brave for speaking. Do not confront a suspected perpetrator alone in a way that endangers the child, and never promise to keep abuse secret because safety outranks secrecy. In immediate danger, contact emergency services or local official child-protection hotlines right away, record objective observations without repeated questioning, and arrange licensed medical and trauma-informed psychological care. This educational entry provides safeguarding awareness only and never replaces mandatory reporting or licensed clinical assessment.',
        citationIds: ['REF-I-001', 'REF-E-002', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن المعتدي يكون دائمًا غريبًا في الشارع بينما تقع معظم الحالات من دائرة مألوفة.',
      'لوم الطفل أو التشكيك في بوحه بدعوى حماية سمعة الأسرة أو تجنب الإحراج.',
      'الظن بأن الحديث الهادئ عن حدود الجسد يفسد براءة الطفل أو يخيفه دون مبرر.',
    ],
    misconceptionsEn: [
      'Assuming perpetrators are always strangers when most abuse involves someone known to the child.',
      'Blaming a child or silencing disclosure to protect family image or avoid embarrassment.',
      'Believing calm body-safety education corrupts innocence rather than protecting it.',
    ],
    faqsAr: [
      { q: 'ماذا أفعل فورًا إذا أخبرني طفل أن قريبًا أذاه؟', a: 'الاستماع الهادئ وتصديقه وطمأنته أنه غير مذنب، وضمان ابتعاده الفوري عن الخطر، وعدم التحقيق معه بصورة ضاغطة، والتواصل فورًا مع الجهات المختصة بحماية الطفل والطبيب المختص.' },
      { q: 'هل يمكن للطفل أن يتعافى من آثار الإيذاء المبكر؟', a: 'نعم؛ توفر الحماية السريعة، والتصديق الدافئ، والعلاج النفسي المتخصص بالصدمة، والبيئة الأسرية المستقرة فرصة حقيقية للتعافي وبناء الثقة مجددًا.' },
    ],
    faqsEn: [
      { q: 'What is the immediate step if a child discloses harm by a relative?', a: 'Stay calm, believe and reassure them they did nothing wrong, secure immediate physical safety, avoid intrusive questioning, and contact official child-protection services and medical care promptly.' },
      { q: 'Can children recover after early abuse?', a: 'Yes; swift protection, warm validation, steady safe caregiving, and licensed trauma-informed therapy offer genuine hope for healing and restored trust.' },
    ],
    refIds: ['REF-I-001', 'REF-P-002', 'REF-T-009', 'REF-Q-001', 'REF-S-001', 'REF-P-095', 'REF-P-001', 'REF-P-008', 'REF-P-006', 'REF-E-002'],
  },

  'M04.B02.C01.S01.A11': {
    articleId: 'M04.B02.C01.S01.A11',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يؤصل لنموذج عملي واضح للتربية الكريمة الخالية من العنف الجسدي واللفظي والإذلال.',
      importanceEn: 'Establishes a clear practical model for dignified parenting free of physical violence and humiliation.',
      scopeAr: 'حقيقة العنف اللفظي والنفسي والجسدي، الكرامة في الإسلام، كيف يورث العنف الخوف أو العدوان، مهارات البدائل الهادئة، وكسر حلقة القسوة بين الأجيال.',
      scopeEn: 'Physical, verbal, and emotional harshness, human dignity in Islam, intergenerational harm cycles, calm firm alternatives, and breaking harsh traditions.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي تطبيقي يستجيب لأحد أخطر التحديات التربوية المعاصرة.',
      sizeRationaleEn: 'Major practical entry addressing one of the most consequential everyday parenting challenges.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'dignified_parenting_vision',
        headingAr: 'كرامة الطفل أساس ثابت لا تسقطه أخطاء الطفولة',
        headingEn: 'Child Dignity as a Non-Negotiable Ground Across Every Error',
        epistemicTag: 'I',
        bodyAr:
          'تقوم التربية دون عنف أو إذلال على حقيقة إنسانية وأخلاقية واضحة: أن الطفل إنسان كامل الكرامة وإن كان قليل الخبرة ومحدود القدرة، وأن دوره أن يتعلم من راشد أمين يحميه لا أن يخاف منه أو يتعرض لصفعاته وسخريته. ولا تعني هذه التربية التسيب أو غياب النظام كما يروج بعض المتخوفين؛ بل هي تربية عالية الانضباط تستند إلى القوة الهادئة، والوضوح في الحدود، والاتساق في التطبيق، والاحترام المتبادل، بعيدًا عن العنف الجسدي أو القهر اللفظي الذي ينتزع الثقة ويزرع الرهبة بدل المحبة والضمير الحي.',
        bodyEn:
          'Non-violent, dignified parenting rests on a clear ethical truth: a child possesses full human dignity even while young, inexperienced, and still learning, deserving guidance from a trustworthy protector rather than fear, blows, or sarcasm. Contrary to skeptics fears, dignified upbringing never means permissiveness or absent rules; it embodies high-standard guidance grounded in calm strength, unmistakably clear boundaries, consistent follow-through, and mutual respect—leaving behind violence and shaming that substitute dread for living conscience.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
      {
        key: 'islamic_dignity_no_humiliation',
        headingAr: 'تكريم بني آدم وتحريم الأذى والإذلال في التربية الإسلامية',
        headingEn: 'Human Honor and Rejection of Humiliation in Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يرتبط حفظ كرامة الطفل مباشرةً بقول الله تعالى ولقد كرمنا بني آدم، وبتحريم الأذى والظلم والسخرية والتنابز بالألقاب. وحين يرفع والد صوته بألفاظ نابية أو يصف ابنه بالفاشل أمام الناس أو يضربه بدافع التفريغ عن التوتر، فإنه يتجاوز حدّ الرفق المشروع ويكسر أمانة الرعاية التي استُؤمن عليها. كما تثبت السيرة النبوية أن أعظم أثر تربوي تحقق بالسكينة والحكمة وإعطاء الطفل قيمة ومكانة، وأن التربية بالهيبة المحبّبة أرسخ وأطول عمرًا من الطاعة القسرية المذعورة.',
        bodyEn:
          'Respecting child dignity aligns directly with the Quranic declaration honoring all children of Adam and prohibiting injustice, mockery, and hurtful nicknames. When an adult resorts to harsh insults, public shaming, or frustrated hitting, stewardship crosses over into harm undermining the trust placed in caregivers. Prophetic practice confirms that lasting character grows through composure, wise mercy, and genuine respect—building affectionate reverence infinitely sturdier than terrified compliance.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'subtle_violence_and_science',
        headingAr: 'أشكال العنف الخفية وآثارها التراكمية في الدماغ والسلوك',
        headingEn: 'Hidden Forms of Harshness and Cumulative Psychological Impacts',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم النفس التربوي أن الأذى لا يأتي فقط من الضرب الجسدي الذي يترك علامة ظاهرة؛ إذ تترك الإهانات اللفظية المستمرة، والتقليل من القيمة، والتهديد بالطرد أو عدم الحب، والعقاب بالصمت القاسي آثارًا غائرة على احترام الذات وعلى نظام استجابة التوتر في الدماغ. كما يكشف البحث عن حلقة انتقال العنف عبر الأجيال: كثير ممن تلقوا تربية قاسية يجدون أنفسهم في لحظة الإجهاد يكررون الأسلوب ذاته رغم كراهيتهم له، لأنهم لم يتعلموا بدائل عملية هادئة. ومن هنا تكتسب معرفة الأدوات البديلة قيمة وقائية تمتد للأحفاد.',
        bodyEn:
          'Developmental research emphasizes that harm extends beyond visible physical blows: chronic belittling, insulting labels, threats of abandonment, and icy silent treatment carve deep wounds into self-worth and stress-response wiring. Longitudinal studies also trace intergenerational echoes: adults raised with harshness frequently replay those exact reactions under fatigue despite genuinely hating them, simply lacking rehearsed alternatives. Learning calm guidance skills therefore carries generational healing reaching future grandchildren.',
        citationIds: ['REF-P-095', 'REF-P-017', 'REF-P-005'],
      },
      {
        key: 'practical_alternatives',
        headingAr: 'بدائل عملية واضحة وقت العناد والتوتر اليومي',
        headingEn: 'Concrete Calm Alternatives During Defiance and Daily Tension',
        epistemicTag: 'P',
        bodyAr:
          'لتطبيق التربية الكريمة على أرض الواقع يحتاج الوالدان إلى خطوات محددة ومبسطة: النزول لمستوى نظر الطفل عند التوجيه، واستخدام جمل قصيرة تصف القاعدة بدل المحاضرات الطويلة، ومنح خيارات آمنة محدودة تعزز شعوره بالكرامة مثل أترتب الغرفة الآن أم بعد عشر دقائق، واللجوء إلى العاقبة المنطقية الهادئة دون جدال، ومراعاة العوامل الجسدية الخفية كالجوع أو النعاس أو تراكم الملل التي تثير كثيرًا من نوبات العناد. فحين يصبح القائد هادئًا وحاسمًا، يهدأ الصراع تلقائيًا في معظم المواقف.',
        bodyEn:
          'Putting dignified parenting into daily motion relies on simple, concrete habits: stepping down to eye level, using crisp sentences naming the boundary rather than long speeches, offering safe bounded choices preserving agency—such as tidying now or in ten minutes—applying calm logical consequences without bickering, and checking hidden triggers like hunger, fatigue, or sensory overload driving many tantrums. Calm, steady leadership lowers escalation far more reliably than raised volume.',
        citationIds: ['REF-P-004', 'REF-P-006'],
      },
      {
        key: 'breaking_the_cycle',
        headingAr: 'كسر حلقة القسوة والاعتذار الصادق وطلب المساندة',
        headingEn: 'Breaking Harsh Cycles Through Repair and Support',
        epistemicTag: 'I',
        bodyAr:
          'قد يعترف كثير من الآباء والأمهات بأنهم لا يريدون الصراخ أو الضرب لكنهم يعجزون أمام الإرهاق وضغوط الحياة. وتبدأ الخطوة الأولى نحو التغيير بالتعاطف مع الذات دون تبرير للعنف: الاعتراف بأن التغيير مهارة تتعلم بالتدرج، والاستعانة بتقنيات تهدئة قصيرة قبل الرد، وطلب الدعم المتوازن بين الزوجين لتقاسم التعب، والاعتذار الصريح للطفل بعد أي تجاوز. ومتى تعذر كسر نمط القسوة أو الغضب المتصاعد وحده، فإن الاستعانة بمستشار أسري أو مختص نفسي مرخص تعد قرارًا راقيًا يحفظ أطفال البيت وسلامته المعنوية.',
        bodyEn:
          'Many conscientious parents admit they dislike shouting or striking yet feel overwhelmed under exhaustion and relentless stress. Real change begins without self-condemnation or excusing harm: recognizing calm guidance as a trainable skill, taking brief breathing pauses before answering, sharing fatigue fairly between partners, and offering sincere apologies whenever lines are crossed. Whenever entrenched anger proves too heavy to shift alone, working with a licensed family counselor or psychologist acts as a wise safeguard protecting both children and parents.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن العنف يقتصر على الضرب الشديد وأن السخرية والشتيمة لا تؤذي.',
      'الظن بأن التوقف عن الضرب والصراخ يجعل الطفل متمردًا بلا ضوابط أو أخلاق.',
      'الاستسلام لعبارة هكذا تربينا ونجحنا لتبرير استمرار القسوة وتجاهل أثرها.',
    ],
    misconceptionsEn: [
      'Assuming harm applies only to severe hitting while insults and mockery leave no scars.',
      'Fearing that stopping violence and shouting guarantees spoiled, unruly children.',
      'Using the slogan we were hit and turned out fine to defend continuing harsh cycles.',
    ],
    faqsAr: [
      { q: 'ماذا يفعل الوالد إذا انفعل وصرخ بالخطأ ثم ندم؟', a: 'المبادرة بالاعتذار الهادئ للطفل بعد تهدئة النفس، وشرح أن الصراخ لم يكن صائبًا مع التمسك بالقاعدة الأصلية بلطف، ثم التدرب على إشارة إيقاف سريعة للمرات القادمة.' },
      { q: 'كيف نقنع شريك الحياة أو الأسرة الكبيرة بالتوقف عن الضرب؟', a: 'بالحوار الهادئ البعيد عن لحظة الخلاف، وتقديم بدائل عملية ميسورة، وإبراز القيمة النبوية والنتائج العلمية بهدوء وصبر دون استعلاء أو لوم.' },
    ],
    faqsEn: [
      { q: 'What helps after a parent loses temper, shouts, and feels regret?', a: 'Once calm, apologize sincerely to the child, name that shouting was wrong while keeping the core boundary intact kindly, and plan a brief pause cue for next time.' },
      { q: 'How can parents encourage a spouse or older relatives to drop harsh methods?', a: 'Speak calmly away from heated moments, share practical alternative tools, and gently connect Prophetic mercy with steady developmental outcomes without lecturing.' },
    ],
    refIds: ['REF-I-001', 'REF-P-016', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-095', 'REF-P-017', 'REF-P-005', 'REF-P-004', 'REF-P-006', 'REF-P-008'],
  },
};
