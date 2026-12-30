import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M03.B02 (Part B: A06, A07, A08, A09)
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

export const REAUTHORED_V40_M03_B02_B: Record<string, FullArticleContent> = {
  'M03.B02.C01.S01.A06': {
    articleId: 'M03.B02.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يعالج تضخيم الاحتمالات الصغيرة وتحويلها إلى كوارث حتمية تستنزف الطمأنينة والبدن.',
      importanceEn: 'Addresses inflating small risks into inevitable catastrophes draining peace and daily energy.',
      scopeAr: 'مفهوم التهويل، حلقة التفسير الكارثي والقلق، التمييز بين الحذر الواقعي والكارثية، والتوكل مع الأخذ بالأسباب.',
      scopeEn: 'Catastrophizing mechanics, threat appraisal loops, prudence vs. panic, and calm trust paired with practical planning.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي محدد ضمن التشوهات المعرفية المولدة للقلق.',
      sizeRationaleEn: 'Focused subtopic on catastrophizing and grounded risk calibration.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'التهويل: حين يقفز العقل فورًا إلى أسوأ نهاية ممكنة',
        headingEn: 'Catastrophizing: Jumping Straight to the Worst Possible Ending',
        epistemicTag: 'I',
        bodyAr:
          'التهويل أو التفكير الكارثي هو عادة معرفية تقفز بالذهن من إشارة صغيرة أو موقف غامض إلى أسوأ سيناريو متخيَّل مع معاملته بوصفه النتيجة الأرجح أو الحتمية. فألم عابر في الرأس يتحول في الخيال إلى مرض عضال، وتأخر رسالة عمل يترجم فورًا إلى فصل وشيك وإفلاس، وخطأ بسيط في محاضرة أو حديث يبدو في لحظة التوتر كفضيحة لا تُنسى. والمفارقة أن الإنسان لا يكتفي بتخيل الكارثة، بل يختبر جسديًا وأخلاقيًا قدرًا كبيرًا من الألم والانقباض كما لو كانت قد وقعت بالفعل. وهكذا يسرق التهويل حاضر الإنسان بحجة الاستعداد للمستقبل، ويعطّل قدرته على التصرف الهادئ في الواقع القائم. وليس المطلوب من الإنسان أن يصبح غافلًا أو مستهترًا بالمخاطر الحقيقية، بل أن يفرّق بين التخطيط المتزن الذي يتناسب مع احتمال الحدث وبين السيناريو المرعب الذي يضخّم الخطر بلا دليل، ويبقي الجسد في حالة استنفار مزمن لا تخدم لا الصحة ولا الحكمة.',
        bodyEn:
          'Catastrophizing is a cognitive habit that leaps from a small clue or ambiguous moment directly to the worst imaginable outcome and treats that disaster as likely or guaranteed. A mild headache becomes a terminal illness in imagination, a delayed message at work signals imminent firing and ruin, and one awkward slip during a talk feels like permanent disgrace. Remarkably, the body and mind absorb substantial panic and exhaustion as if the feared catastrophe were already unfolding. Catastrophizing thus steals present steadiness in the name of preparing for tomorrow, shrinking the clarity needed to handle real problems well. The healthy alternative is never carelessness or denying genuine hazards; it is distinguishing proportionate planning anchored to actual likelihood from alarmist scripts that lock the nervous system on high alert without solid evidence.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'cognitive_science',
        headingAr: 'التقييم المهدِّد وتصاعد القلق ونوبات الهلع',
        headingEn: 'Threat Appraisal Loops in Anxiety and Panic Research',
        epistemicTag: 'P',
        bodyAr:
          'تشرح أدبيات العلاج المعرفي السلوكي كيف يؤدي التهويل دور المحرك المزدوج للقلق المزمن ونوبات الهلع؛ ففي نموذجه الكلاسيكي لفهم نوبات الهلع، أوضح ديفيد كلارك أن التفسير الكارثي السريع للإحساسات الجسدية الطبيعية — كخفقان القلب أو ضيق النفس العابر — يرفع مستوى الخوف فجأة، فيضاعف إفراز الاستثارة الجسدية، مما يغذي القناعة الكارثية في حلقة مغلقة. وبالمثل، بيّن آرون بيك أن التفكير الكارثي يقوم على خطأين متزامنين: المبالغة الشديدة في تقدير احتمال وقوع الضرر وحجمه، والتقليل المخلّ من تقدير قدرة الإنسان ومجتمعه على التكيف والتعامل مع الصعوبة إن وقعت فعلًا. وتؤكد مراجعات هوفمان وزملائه أن اختبار التوقعات الكارثية تدريجيًا ومقارنتها بالأدلة الواقعية يمثل أحد أنجع المسارات لكسر هذه الحلقة، شريطة استبعاد الأسباب الطبية الحقيقية عبر الفحص المختص عند وجود أعراض جسدية جديدة أو مقلقة.',
        bodyEn:
          'Cognitive-behavioral research demonstrates how catastrophizing acts as a core engine behind both chronic worry and panic. In his landmark cognitive model of panic, David Clark showed that interpreting ordinary bodily sensations—such as a racing pulse or momentary dizziness—as signs of imminent catastrophe instantly spikes fear, amplifying physical arousal and locking the person into a self-reinforcing loop. Similarly, Aaron Beck observed that catastrophizing rests on a double distortion: inflating both the likelihood and severity of harm while drastically underestimating personal and social capacity to cope if hardship actually occurs. Meta-analytic reviews by Hofmann and colleagues confirm that gently testing catastrophic forecasts against real evidence effectively softens this cycle—always alongside proper medical evaluation whenever new or concerning physical symptoms arise.',
        citationIds: ['REF-P-100', 'REF-P-003', 'REF-P-024'],
      },
      {
        key: 'heritage_grounding',
        headingAr: 'دفع الوساوس والتهويل بالبصيرة وحسن الظن والتوكل',
        headingEn: 'Countering Alarmism Through Prudence and Grounded Trust',
        epistemicTag: 'T',
        bodyAr:
          'حذّر التراث الإسلامي النفسي من استدراج النفس إلى مخاوف متوهمة قبل وقوعها؛ وقد عدّ أبو زيد البلخي في مصالح الأبدان والأنفس توقع الشر وتضخيم المكاره قبل حلولها من أشد ما يفسد راحة النفس وينهك البدن، مؤكدًا أن أكثر ما يرهق الإنسان في حياته مخاوف لا تتحقق أو تقع أهون مما صوّرها الخيال. وفي القرآن الكريم يذكّرنا الخطاب الإلهي بوضوح أن التخويف المستمر وإيقاع الفقر والانهيار في النفس من مسالك الإرباك والوسوسة، بينما يُبنى القرار الإيماني المتزن على السكينة، والتثبت بالأخبار، والأخذ بالسبب المتاح، ثم تفويض النتيجة إلى الله الرحيم. وقد جمع ابن القيم في إغاثة اللهفان بين استبصار حيل الوهم وبين تقوية القلب باليقين والعمل الحاضر الذي يصرف الذهن عن التوقعات الخيالية العقيمة.',
        bodyEn:
          'Classical Islamic psychological writing likewise warned against dwelling inside imagined disasters before they arrive. As early scholarship reflected in Abu Zayd al-Balkhi’s tradition emphasized—and as documented in modern historical analysis by Awaad and Ali—anticipating worst-case calamities drains inner peace and bodily strength, since most feared outcomes either never materialize or arrive far milder than panic predicted. Quranic guidance frames persistent dread of ruin and scarcity as a pathway of destabilizing whispering, anchoring steadiness instead in verification, calm preparation, and trusting God with outcomes beyond human control. In Ighathat al-Lahfan, Ibn Qayyim emphasized uniting clear awareness of deceptive anxiety with steady present action.',
        citationIds: ['REF-P-050', 'REF-Q-001', 'REF-T-007'],
      },
      {
        key: 'practice',
        headingAr: 'ثلاث خطوات هادئة لنزع فتيل السيناريو الكارثي',
        headingEn: 'Three Calm Steps to Defuse a Catastrophic Scenario',
        epistemicTag: 'I',
        bodyAr:
          'عندما يبدأ ذهنك في نسج قصة كارثية، توقف ودوّن ثلاثة أسئلة قصيرة: ما الاحتمال الواقعي المبني على خبرتي السابقة وسجل الأحداث؟ ما السيناريو الوسط الأكثر ترجيحًا بين أفضل احتمال وأسوأ احتمال؟ ولو وقع الأسوأ فعلًا بنسبة ضئيلة، فما أول خطوة عملية أو من الشخص المختص الذي سأستعين به للتعامل معه؟ كما يفيد إغلاق الأخبار المثيرة المتتابعة قبل النوم، والتفريق بين الاستعداد العملي لخطة واضحة وبين الاجترار الذي يكرر الخوف دون إنتاج أي فعل نافع. ومتى أصبح التهويل يعطّل النوم أو العمل أو يدفع لتجنب الأماكن والمواقف، تكون الاستشارة النفسية المتخصصة خطوة مسؤولة وذكية.',
        bodyEn:
          'When your mind begins scripting disaster, pause and jot down three grounding answers: what is the realistic probability based on past evidence and base rates; what middle outcome sits most plausibly between best and worst cases; and even if the unlikely worst occurred, what first step or trusted support would help handle it? Stepping back from sensational news feeds before sleep and separating concrete planning from repetitive rumination further restores calm. Whenever catastrophic worry repeatedly disrupts sleep, work, or daily movement, seeking licensed psychological care is a wise and responsible move.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن توقع الأسوأ دائمًا يحمي الإنسان من الصدمة، بينما الواقع أنه يضاعف المعاناة قبل الحدث وبعده.',
      'تفسير التوتر الجسدي الحاد باعتباره دليلًا يقينيًا على وقوع كارثة طبية أو حياتية وشيكة.',
      'الخلط بين التحوط المالي أو الصحي الحكيم وبين الهوس المستمر بملاحقة المخاطر النادرة.',
    ],
    misconceptionsEn: [
      'Believing expecting disaster softens pain, when it usually doubles suffering before anything happens.',
      'Reading intense bodily anxiety as definitive proof of imminent medical or personal ruin.',
      'Confusing prudent health or financial planning with obsessive monitoring of rare hazards.',
    ],
    faqsAr: [
      {
        q: 'هل يجب تجاهل كل قلق من المستقبل؟',
        a: 'لا؛ فالقلق المعتدل يدفعنا للتخطيط والحماية وأخذ الأسباب، أما التهويل فيتجاوز ذلك إلى شلل وخيال كارثي لا يستند إلى دليل.',
      },
      {
        q: 'متى أراجع طبيبًا عند الشعور بأعراض جسدية مخيفة؟',
        a: 'أي عرض جسدي جديد أو حاد يستحق تقييمًا طبيًا مباشرًا للاطمئنان واستبعاد الأسباب العضوية قبل نسبته إلى القلق وحده.',
      },
    ],
    faqsEn: [
      {
        q: 'Should all concern about the future be dismissed?',
        a: 'No. Moderate caution motivates sensible preparation; catastrophizing goes far beyond caution into paralyzing worst-case conviction.',
      },
      {
        q: 'When should frightening physical symptoms receive medical review?',
        a: 'Any new or intense physical symptom merits direct medical evaluation to rule out organic causes before attributing it solely to anxiety.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-003', 'REF-P-024', 'REF-P-050', 'REF-P-100', 'REF-Q-001', 'REF-T-007'],
  },

  'M03.B02.C01.S01.A07': {
    articleId: 'M03.B02.C01.S01.A07',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يفكك ميل الذهن إلى قراءة النوايا والتأويل الجائر للمواقف الغامضة وتأثيره المدمر على العلاقات.',
      importanceEn: 'Unpacks jumping to harsh motives and misreading ambiguous events across relationships.',
      scopeAr: 'مفهوم التفسير الخاطئ والإسناد العدائي، قراءة الأفكار، أثر السياق والتعب، وحسن الظن والتثبت في الأخلاق الإسلامية.',
      scopeEn: 'Misattribution and hostile attribution biases, mind-reading, fatigue/context factors, and Islamic norms of fair assumption and verification.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي محدد يعالج سببًا رئيسيًا للنزاعات الأسرية والاجتماعية اليومية.',
      sizeRationaleEn: 'Focused subtopic addressing a primary driver of everyday interpersonal friction.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'الفجوة بين ما حدث فعلًا وبين القصة التي نخترعها حوله',
        headingEn: 'The Gap Between What Happened and the Story We Attach to It',
        epistemicTag: 'I',
        bodyAr:
          'نادرًا ما نصل إلى كامل المعلومات حول تصرفات الآخرين أو أسباب الأحداث اليومية؛ فحين يمر زميل دون تحية، أو يتأخر صديق في الرد على رسالة، أو تبدو نبرة قريب حادة بعض الشيء، لا نرى في الغالب سوى قشرة الحدث الظاهرة. وهنا يبدأ العقل سريعًا بملء الفراغ بقصة تفسيرية تبدو مقنعة داخليًا. والمشكلة تنشأ عندما يغلب على هذه القصة التفسير الشخصي العدائي — أي قراءة الموقف الغامض بوصفه إهانة متعمدة أو خيانة أو رفضًا — فتشتعل مشاعر الغضب والقطيعة رغم أن السبب الحقيقي قد يكون إرهاقًا شديدًا أو تشتت ذهن أو ظرفًا عائليًا ضاغطًا لم نعلم به أصلًا. وهذا ما يوضح لماذا تُبنى قطائع طويلة وصراعات مؤلمة في البيوت والعمل على سوء تأويل لم يُختبَر بسؤال هادئ واحد.',
        bodyEn:
          'We rarely possess complete information about other people’s behavior or everyday events. When a colleague walks past without waving, a friend replies late, or a relative sounds terse, we only witness the thin surface of the moment—and the mind swiftly fills the missing space with a story. Trouble starts when that automatic story leans toward hostile personalization, interpreting ambiguity as deliberate disrespect, betrayal, or rejection. Anger and estrangement ignite even when the actual cause was exhaustion, distraction, or an unspoken family burden. Long feuds and painful misunderstandings inside homes and workplaces frequently rest on untested interpretations that a single calm question could have cleared.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'psychology',
        headingAr: 'أخطاء الإسناد والتأويل الشخصي في علم النفس المعرفي والاجتماعي',
        headingEn: 'Attribution Errors and Mind-Reading in Psychological Science',
        epistemicTag: 'P',
        bodyAr:
          'تميّز أبحاث علم النفس المعرفي والاجتماعي بين نوعين متكررين من التفسير الخاطئ: الخطأ الأول هو قراءة الأفكار، حين يظن المرء أنه يعرف يقينًا ما يدور في نية الطرف الآخر دون دليل أو سؤال صريح؛ والخطأ الثاني هو الإسناد العدائي أو التخصيص، حيث تُنسب الأخطاء العارضة أو التقصير العام إلى طبع سيئ مقصود وموجه ضد الذات تحديدًا. وكما بيّن تفرسكي وكانمان في دراسة الاستدلالات السريعة، فإن الحالة الذهنية الراهنة للفرد — كالضغط أو قلة النوم أو جراح سابقة غير ملتئمة — ترجّح استدعاء التفسيرات الأشد قسوة بسرعة تفوق التفسير المتوازن. وفي دراسة العلاقات الزوجية والأسرية، يؤكد غوتمان وليفنسون أن تفسير تعثر الشريك بصفة دائمة سلبية يدفع العلاقة نحو الاحتقار والدفاعية، بينما يفتح التفسير السياقي الرحيم باب التفاهم والإصلاح.',
        bodyEn:
          'Cognitive and social psychology highlight two common misattribution traps: mind-reading, assuming certainty about another person’s hidden intent without asking, and hostile or overly personal attribution, crediting ambiguous missteps to deliberate malice directed at oneself. Consistent with Tversky and Kahneman’s account of fast heuristics, a person’s own state—stress, sleep debt, or unresolved past hurt—rapidly tilts interpretation toward harsher stories. In family and marital research, Gottman and Levenson likewise observe that attributing a partner’s slip to permanent bad character feeds contempt and defensiveness, whereas context-aware charity preserves space for honest repair.',
        citationIds: ['REF-P-075', 'REF-P-030', 'REF-P-004'],
      },
      {
        key: 'islamic_ethics',
        headingAr: 'الأصل الأخلاقي في حسن الظن وحرمة التأويل الظالم',
        headingEn: 'Fair Assumption and Guarding Against Unjust Suspicion',
        epistemicTag: 'T',
        bodyAr:
          'يضع القرآن الكريم قاعدة صريحة لحفظ النسيج الاجتماعي حين ينهى عن التوسع في الظن السيئ ويؤكد أن بعض الظن إثم، وحين يشترط التبيّن قبل اتخاذ موقف عدائي أو نقل خبر قد يظلم بريئًا. وليس المراد بحسن الظن السذاجة العمياء أمام أذى متكرر أو خطر واضح على النفس والكرامة؛ بل المراد التمييز العادل بين البينة الظاهرة وبين الوهم والريبة في المواقف الغامضة التي تحتمل أكثر من وجه. وقد حث السلف والأئمة كالمحاسبي وابن حزم على التماس العذر الصادق في الهفوات العابرة وفحص ما يحمل القلب على إساءة التأويل، من حسد أو كبر أو خوف غير معالَج.',
        bodyEn:
          'Quranic ethics places a clear safeguard around community trust by warning against indulging unjust suspicion and requiring careful verification before acting on ambiguous reports. Fair assumption never means naive blindness toward repeated abuse or verified danger; it means distinguishing genuine evidence from hasty conjecture when an ordinary moment could carry several benign explanations. Classical thinkers such as al-Muhasibi and Ibn Hazm urged granting charitable explanations for ambiguous slips while calmly inspecting inner envy, pride, or old fears that sharpen cynical suspicion.',
        citationIds: ['REF-Q-001', 'REF-T-001', 'REF-T-004'],
      },
      {
        key: 'practice',
        headingAr: 'قاعدة «ثلاثة تفسيرات ممكنة وسؤال واحد هادئ»',
        headingEn: 'The Rule of Three Explanations and One Calm Question',
        epistemicTag: 'I',
        bodyAr:
          'كلما ضايقك موقف غامض، ألزم ذهنك بتوليد ثلاثة تفسيرات معقولة على الأقل قبل أن تعتمِد أي رد فعل: تفسير محايد يرتبط بالإرهاق أو النسيان، وتفسير سياقي يخص ظروف الطرف الآخر، ثم احتمال وجود خطأ أو سوء تفاهم قابل للتصحيح. وإذا كان الأمر يهمك فعلًا أو يتكرر، فاطرح سؤالًا وصفيًا هادئًا دون اتهام مثل: «لاحظت أنك كنت مستعجلًا اليوم، هل هناك أمر يشغلك؟». وبذلك تجمع بين حفظ كرامتك ووضوح حدودك وبين عدل قلبك وراحة بالك.',
        bodyEn:
          'Whenever an ambiguous interaction stings, generate at least three plausible explanations before reacting: a neutral account tied to fatigue or oversight, a contextual burden inside the other person’s day, and the possibility of an honest misunderstanding worth clarifying. When the issue genuinely matters or recurs, ask one calm descriptive question free of accusation: "You seemed rushed earlier—is everything alright?" That habit unites healthy boundaries with fairness and peace of mind.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار سرعة سوء الظن ذكاءً وحصافة بدل كونها انحيازًا قد يظلم الأبرياء ويُفقد الصداقات.',
      'الخلط بين حسن الظن وبين السكوت على أذى موثق ومتكرر يهدد الأمان والكرامة.',
      'الظن بأن الإنسان قادر على قراءة النوايا الداخلية بثقة تامة من نبرة صوت أو نظرة عابرة.',
    ],
    misconceptionsEn: [
      'Mistaking cynical quick suspicion for street-smart wisdom rather than a bias risking unfairness.',
      'Confusing charitable interpretation of ambiguity with ignoring verified, repeated harm.',
      'Believing one can read hidden motives reliably from a single glance or hurried tone.',
    ],
    faqsAr: [
      {
        q: 'هل يُعدّ حسن الظن تهاونًا مع من يسيء إليّ؟',
        a: 'لا؛ حسن الظن يخص المواقف الغامضة غير المحسومة، أما الضرر المتعمد المتكرر فيُواجَه بالوضوح والحدود الحكيمة وحفظ الحقوق.',
      },
      {
        q: 'ماذا أفعل إذا تألمت من موقف واكتشفت لاحقًا أني أسأت فهمه؟',
        a: 'الاعتراف الهادئ بسوء الفهم وشكر الطرف الآخر على التوضيح يقوّي الثقة ويعوّد العقل على التروي مستقبلًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Does charitable assumption mean excusing real mistreatment?',
        a: 'No. Fair assumption applies to ambiguous moments lacking proof; verified repeated harm calls for clear boundaries and fair protection.',
      },
      {
        q: 'What if I reacted sharply and later learn I misread the moment?',
        a: 'A simple honest acknowledgment and thanks for clarifying builds deeper trust and trains greater patience next time.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-004', 'REF-P-030', 'REF-P-075', 'REF-Q-001', 'REF-T-001', 'REF-T-004'],
  },

  'M03.B02.C01.S01.A08': {
    articleId: 'M03.B02.C01.S01.A08',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يربط التفكير السليم بالفعل المسؤول من خلال إطار منضبط لاتخاذ القرارات الشخصية والمهنية.',
      importanceEn: 'Links clear thinking to responsible action through a structured decision-making framework.',
      scopeAr: 'موازنة التحليل والحدس والقيم، تجنب الندم المشلول والتسرع، الذاكرة العاملة، المشورة والاستخارة والأخذ بالأسباب.',
      scopeEn: 'Balancing analysis, intuition, and values; managing regret; working-memory limits; counsel, ethical discernment, and action.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي عملي يخدم سائر قرارات الزواج والعمل والتربية.',
      sizeRationaleEn: 'Major applied entry supporting life, family, and professional decisions.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'القرار الرشيد: ليس ضمان الكمال بل جودة المسار والمآل',
        headingEn: 'Sound Decisions: Quality of Process Over Guaranteed Perfection',
        epistemicTag: 'I',
        bodyAr:
          'يتخذ الإنسان يوميًا مئات القرارات البسيطة وبضعة قرارات كبرى تغيّر مجرى حياته المهنية والأسرية والمالية. وغالبًا ما يضل التفكير في القرارات بسبب أحد عيبين متقابلين: الاندفاع المتسرع تحت ضغط الانفعال أو إغراء اللحظة، أو الشلل التحليلي المزمن الذي يؤجل الحسم بحثًا عن يقين كامل لا وجود له في عالم الواقع. والمعيار العلمي والأخلاقي الناضج لا يقيس جودة القرار بنتيجته المصادفة وحدها — فقد ينجح قرار متهور مصادفة، وقد يتعثر قرار مدروس بسبب ظرف طارئ — بل يقيسها بجودة المعلومات المجموعة، ووضوح المعايير والقيم، والعدل في تقدير المخاطر، وصدق الجهد المبذول قبل الحسم.\n\nكما يساعد التمييز بين القرارات «القابلة للتراجع» وتلك «ذات الأثر الممتد الصعب التراجع» على توزيع الطاقة الذهنية بحكمة. فالأولى لا تستحق أيامًا من التردد المنهك بل تجربة صغيرة وتعلمًا سريعًا، بينما تستحق الثانية ترويًا، وفحصًا للأدلة، ومشورة أهل الخبرة والأمانة، وهدوءًا انفعاليًا بعيدًا عن لحظات الغضب أو النشوة العارضة.',
        bodyEn:
          'Every day brings hundreds of routine choices alongside a handful of pivotal decisions reshaping family, work, and financial life. Poor judgment usually leans toward one of two poles: impulsive haste driven by mood or social pressure, or chronic analysis paralysis stalling action in search of impossible certainty. Mature scientific and ethical standards refuse to grade decisions purely by hindsight luck—a reckless gamble can succeed briefly, and a careful choice can meet unforeseen hardship. Sound decision quality is judged by clear criteria, honest evidence gathered before acting, alignment with core values, and proportionate risk awareness.\n\nDistinguishing reversible choices from hard-to-reverse commitments further protects mental energy. Reversible choices deserve timely small experiments rather than weeks of agony, while weighty long-term decisions earn deliberate calm, trustworthy expert counsel, and distance from heated anger or passing excitement.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'decision_science',
        headingAr: 'سيكولوجية الاختيار والذاكرة العاملة وإدارة الندم',
        headingEn: 'Decision Science, Working Memory, and Regret Research',
        epistemicTag: 'P',
        bodyAr:
          'تكشف دراسات الحكم تحت عدم اليقين التي قادها تفرسكي وكانمان أن البشر يفرطون في التأثر بتأطير السؤال وبالخوف من الخسارة مقارنة بالفرص المتكافئة. كما تُظهر مراجعات آلان بادلي حول الذاكرة العاملة أن سعة المعالجة الذهنية الآنية محدودة؛ ولذلك فإن إبقاء سبعة متغيرات مالية وعاطفية متداخلة داخل الرأس وحده يغذي التشتت والإرهاق ويميل بالقرار نحو الحل الأسهل عاطفيًا لا الأصح موضوعيًا. فالتدوين الكتابي المنظم للخيارات والبدائل ليس رفاهية شكلية، بل أداة معرفية تحرّر الذاكرة العاملة من الازدحام.\n\nأما خوف الندم الذي يعطّل كثيرًا من القرارات فقد تناولته أبحاث زيلينبرغ وزملائه حول سيكولوجية الندم، موضحة أن توقع الندم يؤثر بقوة في الاختيارات وقد يدفع المرء إما إلى تجنب المبادرة كليًا أو إلى قرارات دفاعية مكلفة. ويكمن العلاج في التمييز بين «المراجعة التعلمية» التي تستخلص درسًا نافعًا مما مضى، وبين «الندم المدمر» الذي يحاكم قرار الأمس بمعطيات اليوم التي لم تكن متاحة أصلًا وقتها.',
        bodyEn:
          'Judgment research led by Tversky and Kahneman shows how framing effects and loss aversion subtly skew choices away from balanced appraisal. Alan Baddeley’s landmark synthesis of working memory clarifies another key constraint: conscious mental capacity is finite, so juggling half a dozen competing financial, relational, and ethical factors purely inside one’s head invites overload and reactive shortcuts. Putting options and criteria down on paper genuinely relieves working-memory strain.\n\nFear of regret also paralyzes major commitments. Zeelenberg and colleagues’ research on the psychology of regret documents how anticipated regret pushes people toward excessive avoidance or defensive compromises. Calm wisdom separates constructive review—extracting practical lessons for future choices—from unfair self-punishment that blames yesterday’s decision for outcomes unknowable at the time.',
        citationIds: ['REF-P-075', 'REF-P-096', 'REF-P-079'],
      },
      {
        key: 'islamic_guidance',
        headingAr: 'المشورة والاستخارة والعزم بعد التروي في الهدي الإسلامي',
        headingEn: 'Consultation, Discernment, and Steady Resolve in Islam',
        epistemicTag: 'T',
        bodyAr:
          'يجمع المنهج الإسلامي في اتخاذ القرارات الكبرى بين ثلاث ركائز مترابطة تمنح القلب سكينة وعقلانية في آنٍ واحد: أولها «المشورة» بطلب رأي أصحاب الخبرة والأمانة والنظر المستقل؛ وثانيها «الاستخارة» بتفويض الخير إلى الله وطلب الهداية مع استبعاد هوى النفس؛ وثالثها «العزم والتوكل» بعد استقرار الترجيح، حتى لا يبقى الإنسان متذبذبًا يفتح باب الوسوسة بعد كل خطوة. كما يؤصل الإمام الشاطبي في الموافقات فقه الموازنات والنظر في المآلات، فلا يكتفي العاقل بحسن ظاهر الفعل الأول بل يقدّر آثاره المتوقعة القريبة والبعيدة على نفسه وأسرته ومجتمعه.',
        bodyEn:
          'Islamic decision ethics weaves together three stabilizing pillars: sincere consultation with knowledgeable, trustworthy advisers free from personal bias; prayerful discernment releasing ego-attachment to one preferred outcome; and calm resolve paired with trust in God once the weight of evidence settles—closing the door on endless second-guessing. Classical jurist al-Shatibi further emphasized weighing foreseeable consequences carefully rather than judging choices purely by immediate surface appeal.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009'],
      },
      {
        key: 'practice',
        headingAr: 'نموذج عملي من خمس خطوات لحسم القرار المهم',
        headingEn: 'A Practical Five-Step Protocol for Important Decisions',
        epistemicTag: 'I',
        bodyAr:
          'حدّد المشكلة والهدف بوضوح في جملة واحدة. دوّن ثلاثة خيارات واقعية على الأقل تشمل خيار التعديل المرحلي بدل حصر الذهن في «نعم أو لا» فقط. اكتب أبرز معايير القرار — القيم، الكلفة، الأثر الأسري، القابلية للتراجع — وقارن الخيارات بصدق. استشر مختصًا أو عاقلًا أمينًا وأعطه الحقائق كما هي دون توجيهه للإجابة التي تهواها. وأخيرًا، إذا بلغت حدّ الكفاية من المعلومات فاحسم القرار ومضِ بهدوء مع إبقاء خطة مراجعة بعد مدة محددة.',
        bodyEn:
          'First, state the real decision and objective in one plain sentence. Second, write at least three realistic options including a staged trial rather than trapping yourself in a rigid yes-or-no binary. Third, compare them openly against core criteria—ethics, cost, family impact, and reversibility. Fourth, consult a trustworthy knowledgeable voice with unfiltered facts rather than steering them toward your preference. Fifth, once sufficient evidence is gathered, decide steadily and set a reasonable date to review progress.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن القرار الجيد هو الذي يزيل جميع المخاطر ويضمن نتيجة مثالية مئة بالمئة.',
      'تأويل الاستخارة بأنها تلغي الحاجة إلى البحث وجمع المعلومات والمشورة المهنية.',
      'الحكم على صحة قرار قديم اعتمادًا فقط على تطورات لم يكن ممكنًا معرفتها مسبقًا.',
    ],
    misconceptionsEn: [
      'Believing a good decision eliminates all risk and guarantees flawless outcomes.',
      'Treating prayerful discernment as a substitute for gathering facts and expert counsel.',
      'Judging an earlier decision harshly using hindsight facts unavailable when it was made.',
    ],
    faqsAr: [
      {
        q: 'متى أعرف أني أطيل التفكير دون فائدة حقيقية؟',
        a: 'حين تصبح تعيد تدوير نفس المعلومات دون إضافة دليل جديد أو رأي مختلف، أو حين يؤجل الانتظار نفسه فرصة أوسع أو يراكم ضررًا.',
      },
      {
        q: 'هل يجب تجنب اتخاذ القرارات المصيرية أثناء الغضب أو الحزن الشديد؟',
        a: 'نعم؛ فذروة الانفعال تضيّق الانتباه وتعزز التحيزات. الأفضل تأجيل الحسم النهائي حتى يهدأ البدن والذهن إن لم يوجد خطر عاجل.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I tell when reflection has turned into stalling?',
        a: 'When you keep recycling identical facts without adding new evidence or outside perspective, or when delay itself imposes growing cost.',
      },
      {
        q: 'Should major decisions wait during acute anger or grief?',
        a: 'Yes, whenever safety allows. Peak emotional arousal narrows attention and fuels regretful choices; pausing restores clear proportion.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-075', 'REF-P-079', 'REF-P-096', 'REF-Q-001', 'REF-S-001', 'REF-T-009'],
  },

  'M03.B02.C01.S01.A09': {
    articleId: 'M03.B02.C01.S01.A09',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يختم كتاب أنماط التفكير بتقديم الأدوات العملية لتجديد القناعات السلبية غير العادلة.',
      importanceEn: 'Closes the Book of Thinking Patterns with evidence-based methods for reframing unhelpful beliefs.',
      scopeAr: 'تعريف إعادة البناء المعرفي، الفارق عن القمع والتزييف، الأدلة من CBT وACT، والمحاسبة الهادئة في التراث.',
      scopeEn: 'Defining cognitive restructuring, distinction from suppression or forced cheerfulness, CBT/ACT nuance, and classical reflective examination.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع فرعي تطبيقي محدد النطاق يجمع ثمار باب أنماط التفكير.',
      sizeRationaleEn: 'Focused applied subtopic consolidating practical cognitive restructuring skills.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'framing',
        headingAr: 'تغيير أنماط التفكير: ترميم البوصلة لا طمس الواقع',
        headingEn: 'Cognitive Restructuring: Calibrating the Compass, Not Erasing Reality',
        epistemicTag: 'I',
        bodyAr:
          'لا يعني تغيير أنماط التفكير أن يُقنع الإنسان نفسه بأكاذيب مريحة أو يحاول إجبار ذهنه على الصمت القسري كلما خطرت فكرة مؤلمة. بل هو عملية معرفية هادئة ومنهجية تهدف إلى رصد الأفكار التلقائية المعمّمة أو القاسية، ثم اختبار مدى عدالتها وصدقها أمام الأدلة الواقعية، واستبدالها بتأويلات أوسع وأكثر إنصافًا واتزانًا. وبمرور التكرار والممارسة اليومية، يخف الصوت التلقائي الجالد للذات أو المشكك بكل الناس، وتتحول الاستجابة العقلية إلى عادة راسخة أكثر رحمة ودقة. ولهذا يمثل هذا المدخل خلاصة تطبيقية لمفاهيم التحيزات والتعميم والتهويل التي بُسطت في الأبواب السابقة.',
        bodyEn:
          'Changing thinking patterns never means feeding oneself comforting untruths or forcing painful thoughts to disappear on command. It is a calm, systematic practice of noticing automatic harsh or distorted beliefs, testing them fairly against observable evidence, and formulating broader, more accurate interpretations. Through steady repetition, the reflex of self-condemnation or sweeping suspicion loosens, replaced by steadier mental habits balancing honesty with compassion. This entry therefore serves as the practical capstone unifying earlier discussions of bias, overgeneralization, and catastrophizing.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'clinical_evidence',
        headingAr: 'التكامل بين إعادة التقييم المعرفي والمرونة النفسية في الأدلة الحديثة',
        headingEn: 'Balancing Restructuring and Cognitive Flexibility in Evidence',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد المراجعات التلوية الكبرى لفعالية العلاج المعرفي السلوكي التي عرضها هوفمان وزملاؤه، استنادًا إلى أطر آرون بيك، أن إعادة البناء المعرفي تسهم بفاعلية في تخفيف طيف واسع من مشكلات القلق والاكتئاب حين تُطبَّق بتدريب عملي ومختبَرات سلوكية واقعية لا بمجرد ترديد نظري. وفي الوقت ذاته، تقدّم مدرسة العلاج بالتقبل والالتزام (هايز وستروزال) توازنًا نقديًا مفيدًا؛ إذ تشير إلى أن بعض الأفكار المقلقة لا تحتاج دائمًا إلى مجادلة طويلة قد تزيد التصاق الذهن بها، بل يكفي أحيانًا ملاحظتها باعتبارها «مجرد فكرة عابرة» ثم المضي نحو السلوك المنسجم مع القيم. وتجتمع المقاربتان على رفض الكبت والانغماس في آنٍ واحد.',
        bodyEn:
          'Broad meta-analytic reviews of cognitive-behavioral therapy compiled by Hofmann and colleagues, building on Aaron Beck’s foundations, show cognitive restructuring meaningfully eases anxiety and depressive loops when paired with real-world behavioral experiments rather than abstract lecturing. Alongside it, Acceptance and Commitment Therapy formulated by Hayes and colleagues adds valuable nuance: not every intrusive thought requires a lengthy debate that inadvertently keeps it center stage. Sometimes observing a thought lightly as a passing mental event while moving toward valued action works better. Both traditions reject rigid suppression and helpless entanglement alike.',
        citationIds: ['REF-P-024', 'REF-P-003', 'REF-P-018'],
      },
      {
        key: 'heritage',
        headingAr: 'محاسبة الخواطر ومراجعة القناعات في التراث الإسلامي',
        headingEn: 'Examining Inner Thoughts in Classical Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'في التراث التربوي والنفسي الإسلامي، قدّم الحارث المحاسبي وابن الجوزي في صيد الخاطر ممارسة دقيقة لملاحظة «الخواطر» عند بداياتها قبل أن تستحيل قناعة راسخة أو سلوكًا متكررًا. ويقوم هذا المنهج على الصدق التام مع الذات في غير قسوة يائسة ولا تبرير واهٍ، ومقابلة الخاطر الموهِم بالبينة والحكمة والعمل الصالح، مما يجعل التزكية النفسية عملية تجديد مستمر للوعي والمعتقدات العملية لا طقسًا عارضًا.',
        bodyEn:
          'Classical Islamic moral psychology—exemplified by al-Muhasibi and Ibn al-Jawzi’s captured reflections—similarly advocated observing early passing thoughts before they harden into settled convictions or harmful routines. That practice pairs uncompromising honesty with steady mercy, meeting deceptive impressions with evidence, wise reflection, and constructive action rather than harsh despair or careless denial.',
        citationIds: ['REF-T-001', 'REF-T-016'],
      },
      {
        key: 'practice',
        headingAr: 'سجل مبسط لتحديث نمط تفكير واحد كل أسبوع',
        headingEn: 'A Simple Weekly Practice for Reframing One Habitual Thought',
        epistemicTag: 'I',
        bodyAr:
          'اختر موقفًا واحدًا متكررًا يثير ضيقك، واكتب أربعة أسطر: ما الحدث الموضوعي؟ ما الفكرة التلقائية التي قفزت إلى ذهني؟ ما الدليل الذي يدعمها وما الدليل الذي يخالفها؟ وما الصياغة الجديدة الأكثر إنصافًا وعملية؟ جرّب بعد ذلك خطوة سلوكية صغيرة تختبر الصياغة الجديدة في الواقع؛ فالتغيير الحقيقي يُبنى بالخبرة الحية لا بالقراءة وحدها.',
        bodyEn:
          'Pick one recurring trigger and jot four brief lines: what objectively happened; what automatic thought jumped in; what evidence supports or weakens that thought; and what fairer, workable phrasing fits the whole picture. Follow with one small real-world action testing the new framing—lasting cognitive shifts grow through lived experience rather than reading alone.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'توقع اختفاء الأفكار السلبية تلقائيًا إلى الأبد بعد تمرين واحد أو قراءة مقال.',
      'الخلط بين إعادة البناء المعرفي وبين مجادلة الذات بعنف أو السخرية من المشاعر.',
      'الاكتفاء بالتفكير الذهني دون تجربة سلوكية حقيقية تثبت النتيجة.',
    ],
    misconceptionsEn: [
      'Expecting negative thoughts to vanish permanently after one worksheet or article.',
      'Confusing cognitive reframing with harsh self-arguing or mocking one’s own feelings.',
      'Staying purely inside mental debate without small behavioral tests in real life.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي إعادة البناء المعرفي لعلاج الاضطرابات الشديدة؟',
        a: 'في الحالات المتوسطة والشديدة أو الأفكار القهرية الملحّة، يجب تنفيذ هذه الأدوات تحت إشراف معالج مختص مرخّص وبالتكامل مع التقييم الطبي عند اللزوم.',
      },
      {
        q: 'ماذا أفعل مع الفكرة المزعجة التي تعود رغم فحصها المنطقي؟',
        a: 'لاحظها بهدوء دون مصارعة حادة، سمِّها «فكرة مكررة»، وأعد توجيه انتباهك إلى مهمة عملية ذات قيمة في اللحظة الحالية.',
      },
    ],
    faqsEn: [
      {
        q: 'Is self-guided reframing enough for severe clinical conditions?',
        a: 'No. Moderate to severe conditions or persistent intrusive obsessions call for licensed clinical care integrated with medical evaluation when needed.',
      },
      {
        q: 'What helps when an unwanted thought returns even after logical review?',
        a: 'Acknowledge it lightly without fierce wrestling, label it a familiar recurring thought, and gently redirect attention toward a meaningful present task.',
      },
    ],
    refIds: ['REF-I-001', 'REF-P-003', 'REF-P-018', 'REF-P-024', 'REF-T-001', 'REF-T-016'],
  },
};
