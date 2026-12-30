import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B01 (Part A: A01–A04)
 * Men & Women — Psychological Needs, Individual Variation, Communication, Mutual Respect.
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع مراعاة الرحمة والعدل والكرامة الإنسانية ونبذ الصور النمطية أو تبرير الظلم.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, grounding human relationships in mercy, justice, mutual dignity, and rejection of stereotypes or coercion.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو الاجتماعية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and relational specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M07_B01_A: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B01.C01.S01.A01': {
    articleId: 'M07.B01.C01.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يؤصل للحاجات النفسية المشتركة بين الرجل والمرأة بعيدًا عن القوالب الجامدة والاختزال الثقافي.',
      importanceEn: 'Grounds shared psychological needs of men and women free of rigid stereotypes or cultural reductionism.',
      scopeAr: 'الكرامة الإنسانية القرآنية، فرضية التشابه الجندري، الحاجة للأمان والتقدير والاستقلال، والتطبيق في الأسرة والمجتمع.',
      scopeEn: 'Quranic human dignity, gender similarities hypothesis, core needs for safety and respect, and everyday application.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تأسيسي لمجلد العلاقات الإنسانية والأسرة.',
      sizeRationaleEn: 'Opening relational subtopic anchoring Volume VII.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'shared_human_core',
        headingAr: 'الحاجات النفسية المشتركة أساسًا لفهم الرجل والمرأة',
        headingEn: 'Shared Human Needs as the True Starting Point',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ القراءة الرصينة للخصائص والاحتياجات النفسية بين الرجل والمرأة من حقيقة كثيراً ما تطمسها المبالغات الشعبية والخطب الانطباعية: أن الطرفين يشتركان في القاعدة النفسية الإنسانية نفسها قبل أي فروق متوسطة أو أدوار اجتماعية متغيرة. فكلاهما يحتاج إلى الأمان العاطفي، والتقدير الصادق، والإنصات المحترم، والقدرة على الاختيار المسؤول، والحماية من الإذلال والتهميش، والإحساس بأن لوجوده معنى وقيمة داخل أسرته ومجتمعه.\n\nوحين يغيب هذا المشترك الإنساني العميق ينجرف النقاش سريعًا إلى مقارنات حادة تصور كل جنس كأنّه كوكب منفصل لا يفهم الآخر، مما يزرع الريبة ويبرّر الجفاء والتعالي بدل فتح أبواب الرحمة والتعاون العادل.',
        bodyEn:
          'A disciplined look at psychological traits and needs between men and women begins with a reality often buried beneath pop stereotypes: both share the same deep human foundation before any average group differences or shifting social roles enter the picture. Men and women alike require emotional safety, genuine appreciation, respectful listening, room for responsible agency, protection from humiliation, and the steady assurance that their presence carries real worth inside family and community.\n\nWhenever that shared humanity disappears from view, conversation slides into exaggerated claims painting men and women as rival species—breeding suspicion, emotional distance, and rigid excuses for neglect rather than fair cooperation.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
      {
        key: 'quranic_equal_dignity',
        headingAr: 'الكرامة والتكامل في المنظور القرآني والتفسير الرشيد',
        headingEn: 'Equal Moral Dignity and Complementarity in Quranic Framing',
        epistemicTag: 'Q',
        bodyAr:
          'يقرر القرآن الكريم وحدة الأصل الإنساني والمسؤولية الأخلاقية بين الذكر والأنثى بوضوح قاطع؛ فقد خُلق الجميع من نفس واحدة وكُرِّم بنو آدم جميعًا بغير استثناء، وتخاطب آيات الجزاء والأمر بالمعروف والرحمة المؤمنين والمؤمنات على قدم المساواة في القيمة والأجر والمحاسبة. ويفصل المنهج التحريري للزاهد بدقة بين دلالة التكريم القرآني والتعاون العادل وبين ما قد يتسلل إلى بعض الأعراف المحلية من تقليل لقدرات المرأة أو قسوة غير مبررة على مشاعر الرجل.\n\nكما يوضّح التفسير المنضبط أن الإقرار بالتنوع والتكامل لا يسوّغ أبدًا الاستعلاء أو الإكراه أو سلب أحد الطرفين إنسانيته وصوته المشروع.',
        bodyEn:
          'The Quran grounds men and women in one shared origin and equal moral worth: humanity springs from a single soul, dignity belongs to all descendants of Adam without exception, and verses on faith, ethical agency, mercy, and reward address believing men and women side by side. Rigorous editorial framing separates that revealed dignity from cultural habits that belittle women’s capacities or mock men’s emotional vulnerability.\n\nHonest exegesis makes equally clear that appreciating complementary strengths never justifies dominance, coercion, or silencing either partner’s rightful voice.',
        citationIds: ['REF-Q-001', 'REF-Q-002'],
      },
      {
        key: 'gender_similarities_evidence',
        headingAr: 'الدليل البحثي: فرضية التشابه الجندري وتداخل التوزيعات',
        headingEn: 'Empirical Evidence: The Gender Similarities Hypothesis',
        epistemicTag: 'P',
        bodyAr:
          'كشفت المراجعة التلويّة الشهيرة لجانيت شيبلي هايد حول عشرات المراجعات العلمية السابقة أن الرجال والنساء يتشابهون في الغالبية العظمى من المتغيرات النفسية المعرفية والشخصية والوجدانية، وأن الفروق المتوسطة الموجودة في بعض الجوانب — حين تثبت إحصائيًا — تكون غالبًا صغيرة إلى متوسطة ومتأثرة بقوة بالسياق الثقافي والتدريب والتوقعات الأسرية، كما تشهد تداخلًا واسعًا جدًا بين المجموعتين.\n\nوتفيد هذه النتيجة العلمية القارئ مباشرةً في كسر التعميم القسري؛ إذ لا يصح الافتراض المسبق بأن رجلًا معينًا عديم الحساسية لمجرد جنسه، ولا بأن امرأة معينة أقل قدرة على التحليل الهادئ واتخاذ القرار، بل يُفهم كل إنسان من خلال واقع شخصيته وخبرته.',
        bodyEn:
          'Janet Shibley Hyde’s landmark synthesis of dozens of meta-analyses demonstrates that men and women are far more alike than different across the great majority of cognitive, personality, and relational variables. Where statistically detectable average gaps appear, they generally range from small to moderate, show massive overlap between individuals, and shift substantially across cultures, upbringing, and opportunity.\n\nThat evidence directly shields families from lazy stereotyping: no individual man should be presumed emotionally obtuse simply because he is male, and no individual woman should be presumed less analytical or decisive simply because she is female. People deserve to be understood as actual persons.',
        citationIds: ['REF-P-029'],
      },
      {
        key: 'need_for_safety_and_belonging',
        headingAr: 'الحاجة إلى الأمان النفسي والاعتراف بالجهد دون إذلال',
        headingEn: 'Core Needs for Safety, Belonging, and Visible Recognition',
        epistemicTag: 'E',
        bodyAr:
          'يشترك الجنسان في حاجة عميقة إلى أن يكون البيت والعلاقات القريبة مساحة أمان لا ساحة ترقّب وتهديد؛ فالسخرية المستمرة، وتجاهل الجهد المبذول، والمقارنة المهينة بالآخرين تضعف الثقة وتغلق باب الصدق عند الطرفين معًا. وقد تختلف أحيانًا طرق التعبير عن الألم أو الحاجة بحسب التربية السائدة؛ فقد يميل بعض الرجال إلى الصمت والانسحاب بينما تميل بعض النساء إلى طلب الحديث المباشر، غير أن الدافع الداخلي واحد وهو البحث عن الطمأنينة والقبول.\n\nوتظهر الحكمة العلائقية في قراءة الحاجة الحقيقية خلف الأسلوب الظاهري بدل التراشق بالاتهامات والصفات الجاهزة.',
        bodyEn:
          'Both men and women depend deeply on close relationships feeling like shelter rather than courtrooms. Ongoing sarcasm, chronic invisibility of daily effort, and humiliating comparisons erode confidence and shut down candor for everyone. Socialization sometimes colors outward style—some men retreat toward silence while some women seek immediate conversation—yet the inner longing remains identical: reassurance, dignity, and belonging.\n\nRelational maturity reads the human need resting beneath surface habits instead of trading rigid labels or blaming someone’s gender.',
        citationIds: ['REF-E-001', 'REF-I-001'],
      },
      {
        key: 'emotional_expression_myths',
        headingAr: 'تحرير الرجال من قسر القسوة والنساء من وصمة الانفعال',
        headingEn: 'Freeing Men from Forced Stoicism and Women from Dismissal',
        epistemicTag: 'I',
        bodyAr:
          'تلحق الصور النمطية ضررًا مزدوجًا بالطرفين معًا: فهي تضغط على كثير من الرجال لكبت الحزن والخوف والإنهاك بزعم أن الرجولة تمنع الشكوى أو البكاء أو طلب المساعدة النفسية، مما يرفع احتمالات الغضب المكتوم أو الانعزال أو تأخر تشخيص الاكتئاب. وفي الوقت نفسه توصَم مشاعر النساء الصادقة أو اعتراضهن العادل أحيانًا بالمبالغة والعاطفية لإسكات حقهن في النقاش الهادئ.\n\nوتقوم التربية الإنسانية المتزنة على إفساح المجال أمام الرجل والمرأة معًا للتعبير الرزين عن مشاعرهما، والتمتع بحق الإنصات العادل، وطلب الرعاية النفسية والطبية بلا حرج.',
        bodyEn:
          'Rigid stereotypes injure both sides simultaneously. Men face relentless pressure to bury sadness, fear, or exhaustion under myths claiming strength forbids tears or clinical support—raising risks of irritability, isolation, and untreated distress. Women, meanwhile, too often see legitimate feelings or principled disagreement waved away as overly emotional to sidestep fair dialogue.\n\nBalanced human respect restores full dignity to everyone: room to voice emotion calmly, right to be heard fairly, and freedom to seek psychological or medical care without shame.',
        citationIds: ['REF-I-001', 'REF-P-029'],
      },
      {
        key: 'autonomy_and_shared_growth',
        headingAr: 'احترام الكفاءة الشخصية والتنمية المتبادلة داخل الأسرة',
        headingEn: 'Respecting Personal Competence and Shared Growth',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث العلاقات الصحية أن الازدهار طويل الأمد يقوم على شعور كل فرد بأن مواهبه ومبادراته وتطلعاته المهنية والعلمية محترَمة ومدعومة، لا محاصَرة أو مُختَزلة في دور ضيق يُلغي شخصيته. وحين يتعاون الزوجان أو الإخوة أو الزملاء على أساس التقدير المتبادل والتخطيط المرن، يقل الشعور بالاستنزاف والمرارة ويترسخ الرضا عن العلاقة.\n\nكما يُغني احترام الفروق الفردية بين الأشخاص داخل الجنس الواحد الأسرةَ عن القوالب المستوردة أو العادات الموروثة التي لم تعد تلائم واقع الحياة المتجدد.',
        bodyEn:
          'Healthy relationship research confirms that lasting vitality flourishes when each person’s gifts, judgment, and aspirations feel respected rather than squeezed into a narrow box that erases individuality. When spouses, siblings, or colleagues build flexible cooperation grounded in visible fairness, exhaustion and quiet bitterness shrink while mutual satisfaction deepens.\n\nAttending closely to real individuals—rather than inherited caricatures—frees families to craft arrangements that truly fit who they are.',
        citationIds: ['REF-P-008', 'REF-P-029'],
      },
      {
        key: 'justice_and_anti_coercion',
        headingAr: 'ميزان العدل والرحمة في التعامل اليومي بين الجنسين',
        headingEn: 'Justice and Mercy as the Non-Negotiable Daily Measure',
        epistemicTag: 'Q',
        bodyAr:
          'في كل نقاش حول الخصائص النفسية والاحتياجات، تبقى البوصلة الأخلاقية لموسوعة الزاهد ثابتة لا تتزحزح: لا يجوز أبدًا توظيف أي وصف نفسي أو ديني أو بيولوجي لتبرير الاستبداد أو التسلط أو العنف أو حرمان إنسان من حقوقه وكرامته. فالفهم العلمي للمشاعر والدوافع يهدف إلى زيادة الرحمة والتعاطف وحل الخلافات بعدل، وليس إلى ترسيخ التمييز أو فرض السيطرة.\n\nومتى اجتمع الصدق العلمي مع الرحمة القرآنية والاحترام العملي، تحولت الفوارق البشرية الصغيرة من مصدر نزاع إلى مساحة للتكامل الإنساني الراقي.',
        bodyEn:
          'Across every discussion of gender traits and emotional needs, Zahed holds one immovable ethical standard: no psychological label, biological generalization, or religious quote may ever be twisted to excuse domination, abuse, coercion, or denial of rightful dignity. Understanding human feeling exists to deepen mercy, fair listening, and practical peace—never to police or diminish anyone.\n\nWhen empirical honesty meets revealed compassion and everyday respect, modest human differences turn from battlegrounds into quiet opportunities for partnership.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-008', 'REF-Q-001', 'REF-Q-002', 'REF-P-029', 'REF-E-001'],
  },

  'M07.B01.C01.S01.A02': {
    articleId: 'M07.B01.C01.S01.A02',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسخ مبدأ الفروق الفردية بوصفه الترياق العلمي والأخلاقي ضد التعميم المضر على أساس الجنس أو النمط الشخصي.',
      importanceEn: 'Establishes individual variation as the scientific and ethical antidote to harmful gender or personality stereotyping.',
      scopeAr: 'التباين داخل المجموعة الواحدة، أثر السياق والتجربة، الفهم التراثي للطباع، وتطبيقه في التوقعات الأسرية والعملية.',
      scopeEn: 'Within-group variance, environmental shaping, heritage observations on temperament, and fair household expectations.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل معرفي أساسي لفهم تنوع الشخصيات داخل العلاقات الإنسانية.',
      sizeRationaleEn: 'Foundational subtopic grounding fair judgment across diverse personalities.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'within_group_variation',
        headingAr: 'التباين بين الأفراد داخل الجنس الواحد يفوق المتوسطات العامة',
        headingEn: 'Why Variation Within Groups Far Exceeds Average Gaps',
        epistemicTag: 'P',
        bodyAr:
          'من أكثر الأخطاء المنهجية شيوعًا في أحاديث الأسرة والمجتمع نقل «متوسط إحصائي عام» بين الرجال والنساء كما لو كان قانونًا ثابتًا ينطبق على كل شخص بعينه. والحقيقة الإحصائية والنفسية المقررة أن الفروق الفردية داخل مجموعة الرجال أنفسهم، وداخل مجموعة النساء أنفسهن، أكبر بكثير عادةً من أي فرق متوسط بين المجموعتين.\n\nفقد تجد رجلًا هادئ الطبع ميالًا للإصغاء والرعاية المنزلية الدقيقة، وزوجة حازمة بارعة في التخطيط المالي واتخاذ القرارات السريعة؛ وليس في أيٍّ من ذلك شذوذ ولا خلل، بل تعبير طبيعي عن ثراء الطبيعة البشرية وتنوع مواهبها.',
        bodyEn:
          'One of the commonest reasoning errors in everyday life is treating a broad group average as though it predicted every single person sitting across the table. Psychological and statistical evidence firmly shows that variation among men—and variation among women—vastly exceeds most average gaps between men and women.\n\nA thoughtful, soft-spoken man deeply attuned to caregiving and a brisk, strategically minded woman skilled at rapid crisis decisions embody zero defect or anomaly; they simply reflect the ordinary breadth of human temperament and talent.',
        citationIds: ['REF-P-029', 'REF-P-006'],
      },
      {
        key: 'nature_nurture_interaction',
        headingAr: 'تشكل الطباع بتفاعل الفطرة والتربية والخبرات الحياتية',
        headingEn: 'How Temperament Interacts with Upbringing and Experience',
        epistemicTag: 'P',
        bodyAr:
          'لا تتكون شخصية الإنسان من عامل واحد معزول، بل تنسجها خيوط متشابكة تشمل الاستعدادات المزاجية الفطرية، وأسلوب التربية في الطفولة، والبيئة الثقافية والاقتصادية، وتجارب النجاح أو الجرح العاطفي، والإرادة الواعية في تهذيب السلوك. لذلك قد تتغير ملامح كثيرة من طريقة تواصل الإنسان وإدارته للغضب أو المال عبر سنوات العمر حين يتوفر له مناخ آمن للتعلم والنضج.\n\nولهذا يخطئ من يحكم على طبع شريكه أو ابنه حكمًا نهائيًا لا يقبل التطور، كما يخطئ من يطالب الجميع بالتحول إلى نسخة متطابقة تلغي خصوصيتهم.',
        bodyEn:
          'Personality never grows from one isolated cause; it weaves innate temperamental leanings together with early caregiving, cultural expectations, economic context, pivotal joys or wounds, and deliberate moral effort. Because human habits remain plastic across adulthood, how someone handles money, conflict, or closeness can genuinely refine inside a safe environment encouraging growth.\n\nFixed fatalistic verdicts miss that dynamism—just as rigid demands forcing everyone into one carbon-copy mold erase authentic individuality.',
        citationIds: ['REF-P-006', 'REF-P-029'],
      },
      {
        key: 'heritage_temperament_awareness',
        headingAr: 'مراعاة اختلاف الطباع والهمم في التراث التربوي الإسلامي',
        headingEn: 'Respecting Diverse Temperaments in Classical Islamic Pedagogy',
        epistemicTag: 'T',
        bodyAr:
          'حفل التراث الإسلامي بوعي عملي رفيع باختلاف الناس في القدرات والميول والطباع، سواء في التوجيه النبوي المراعي لظرف كل سائل أو في نصائح العلماء والمربين حول توزيع الأدوار والتعليم وفق استعداد كل نفس. فليست القيم والأخلاق قالبًا يفرض صوتًا واحدًا أو هواية واحدة، بل مبادئ كلية عادلة تتسع للشخص الانطوائي والاجتماعي، والعملي السريع والمتأمل الدقيق.\n\nويحرّر هذا الوعي الأسرة من إرغام الأبناء أو الأزواج على تقمّص أدوار مصطنعة تتنافى مع فطرتهم الشخصية وتولّد قلقًا واحتراقًا صامتًا.',
        bodyEn:
          'Classical Islamic pedagogy displayed lively awareness of individual differences in temperament, stamina, and aptitude—evident in Prophetic counsel calibrated to each listener and scholarly advice matching education and duties to genuine readiness. Shared ethics never demand identical personalities; universal principles comfortably embrace both quiet reflectors and energetic organizers, brisk problem-solvers and patient listeners.\n\nRemembering that breadth spares households from squeezing spouses or children into borrowed scripts that quietly spark anxiety and burnout.',
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
      {
        key: 'avoiding_comparison_in_family',
        headingAr: 'خطر المقارنات العائلية وأثرها في تآكل الثقة والود',
        headingEn: 'How Household Comparisons Erode Confidence and Warmth',
        epistemicTag: 'I',
        bodyAr:
          'تشتعل كثير من الخلافات الزوجية والتربوية حين يُقاس الشريك أو الابن بقريب أو صديق أو نموذج متخيّل على المنصات الرقمية دون أي اعتبار لاختلاف التاريخ والظروف والطباع. فالمقارنة المهينة لا تدفع الإنسان غالبًا إلى التطور، بل تشعل الدفاعية والغيرة والشعور بالرفض المزمن.\n\nوتقترح التربية الحكيمة استبدال المقارنة بالأشخاص بتقويم السلوك والأثر نفسه: ما الذي ينجح الآن في حياتنا المشتركة؟ وما الذي يحتاج إلى تعديل مرن يراعي قدرات كل فرد ووقته؟',
        bodyEn:
          'Countless family conflicts ignite when a spouse or child gets measured against a relative, neighbor, or curated online image blind to differing history, health, and temperament. Stingy comparisons seldom inspire improvement; they breed defensiveness, resentment, and quiet shame.\n\nConstructive dialogue swaps person-to-person ranking for calm shared review: what already works inside our home, and what modest adjustment fits our actual strengths and bandwidth?',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
      {
        key: 'practical_listening_to_uniqueness',
        headingAr: 'كيف نكتشف خصوصية الطرف الآخر بالحوار بدل الافتراض المسبق',
        headingEn: 'Discovering Another Person Through Curious Inquiry, Not Assumptions',
        epistemicTag: 'I',
        bodyAr:
          'أبسط مفتاح لفهم الفروق الفردية وأكثرها فاعلية هو استبدال الجزم المسبق بالسؤال المهذب والإنصات الحقيقي: كيف تحب أن ترتاح بعد يوم متعب؟ ما الذي يشعرك بالتقدير فعلًا؟ ما أكثر ما يضغطك عند الخلاف؟ فكثير من الأزواج يعيشون سنوات طويلة وهم يقدمون للآخر ما يحبونه هم شخصيًا لا ما يريحه فعلًا، ثم يستغربون فتور العلاقة.\n\nوعندما يتعلم الطرفان خريطة الآخر الخاصة تزدهر الألفة وتقل احتمالات سوء الفهم اليومي إلى حد بعيد.',
        bodyEn:
          'The simplest antidote to guessing wrong about loved ones is trading assumptions for genuine curiosity: how do you actually unwind after an exhausting day? What gestures make you feel truly seen? What overwhelms you during conflict? Many couples pass years offering the care they personally prefer while missing what actually comforts their partner.\n\nLearning the real person sitting beside you dramatically lowers recurring misunderstandings and renews effortless warmth.',
        citationIds: ['REF-I-001', 'REF-T-014'],
      },
      {
        key: 'flexible_roles_and_fairness',
        headingAr: 'مرونة توزيع الأدوار العائلية بما يحقق العدل ويمنع الاحتراق',
        headingEn: 'Flexible Role Negotiation Built on Fairness and Sustainability',
        epistemicTag: 'P',
        bodyAr:
          'في ظل تغيرات العمل والدراسة ومسؤوليات رعاية الأبناء والمسنين، يظل التوزيع الجامد الذي يتجاهل الطاقة الفعلية والظروف الصحية لكل فرد مصدرًا متكررًا للظلم والإنهاك. ويتحقق الاستقرار الأعلى حين تُناقَش المهام المنزلية والمالية والتربوية بشفافية ومودة بحيث يشعر الطرفان بأن العبء موزع بإنصاف حقيقي وقابل للمراجعة كلما تغيرت المرحلة الحياتية.\n\nوتبرهن المراجعات الاجتماعية أن المرونة المصحوبة بالاحترام تحمي صحة الأسرة وتمنح كل فرد مجالًا للنمو المتوازن.',
        bodyEn:
          'As career demands, caregiving duties, health, and schooling shift across decades, rigid role scripts blind to actual energy create chronic overload and quiet injustice. Enduring households revisit practical responsibilities transparently so both partners feel effort is balanced fairly and remains open to recalibration whenever life stages change.\n\nEvidence consistently confirms that respectful flexibility guards individual well-being and deepens lifelong partnership.',
        citationIds: ['REF-P-029', 'REF-I-001'],
      },
      {
        key: 'respect_across_differences',
        headingAr: 'احترام الاختلاف بوصفه علامة نضج لا تهديدًا للهوية',
        headingEn: 'Welcoming Individual Difference as Maturity, Not Threat',
        epistemicTag: 'I',
        bodyAr:
          'حين يكتمل نضج الإنسان لا يعود يخشى اختلاف طبع من يحبه عنه؛ بل يرى في هذا التنوع ثراءً يوسّع أفقه ويختبر سعة صدره وعدله. فلا يحاول تحويل الهادئ إلى صاخب ولا المنظم الدقيق إلى عفوي متهور، بل يبحث عن أرضية مشتركة تحفظ القيم الأخلاقية الكبرى وتفتح مساحة رحبة للخصوصية الإنسانية الكريمة.',
        bodyEn:
          'Mature individuals stop treating another person’s differing style as a personal threat; they experience genuine variety as room that widens perspective and exercises fairness. Rather than reshaping a quiet partner into an extrovert or a planner into a spontaneous risk-taker, mature bonds anchor shared core values while honoring generous space for distinct human ways of being.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
    ],
    refIds: ['REF-P-029', 'REF-P-006', 'REF-T-014', 'REF-I-001'],
  },

  'M07.B01.C01.S01.A03': {
    articleId: 'M07.B01.C01.S01.A03',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح أسس التواصل الإنساني الآمن بين الرجل والمرأة ويفكك أنماط الاستنزاف الصامت أو الصدامي.',
      importanceEn: 'Clarifies safe interpersonal communication between men and women while breaking draining conflict loops.',
      scopeAr: 'قول الخير والإصغاء القرآني، أبحاث غوتمان وليفنسون في التنبؤ بانهيار التواصل، لغة التوضيح والطلب المباشر، والحدود الصحية.',
      scopeEn: 'Kind speech in revelation, Gottman-Levenson research on destructive patterns, clear requests, and safe repair.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل مهاري تطبيقي حاسم لسلامة العلاقات الأسرية والاجتماعية.',
      sizeRationaleEn: 'Core practical communication subtopic for Volume VII.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'communication_as_lifeline',
        headingAr: 'التواصل الصادق شريان العلاقة لا مجرد تبادل معلومات سريعة',
        headingEn: 'Honest Communication as Relationship Lifeline, Not Mere Logistics',
        epistemicTag: 'I',
        bodyAr:
          'يتقلص التواصل داخل كثير من البيوت مع ضغط الحياة إلى أسئلة إدارية جافة حول المواعيد والمصاريف والطلبات اليومية، بينما تختفي المحادثات الدافئة التي تنقل المشاعر الحقيقية والمخاوف والآمال. ومع اتساع هذا الفراغ الصامت يبدأ كل طرف في تأويل نبرة الآخر ووجهه وفق مخاوفه الخاصة لا وفق الواقع.\n\nوالتواصل الصحي يتجاوز كثرة الكلام إلى جودته؛ أي أن يشعر كل إنسان بأن حديثه مسموع بصدق دون مقاطعة سريعة أو سخرية أو تهميش لمشاعره.',
        bodyEn:
          'Under daily fatigue, conversation inside many homes shrinks into dry logistics—groceries, schedules, bills—while real sharing of hopes, fatigue, and tenderness quietly fades. Inside that widening silence, people begin decoding sighs and glances through private fears rather than actual intent.\n\nHealthy communication depends less on talking nonstop than on safety and quality: the shared confidence that honest words will be received without ridicule, swift interruption, or dismissal.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
      {
        key: 'quranic_ethics_of_speech',
        headingAr: 'أدب الكلمة الطيبة والحسن والرفق في القرآن الكريم',
        headingEn: 'Ethics of Gentle, Clear, and Dignified Speech in the Quran',
        epistemicTag: 'Q',
        bodyAr:
          'يؤسس القرآن الكريم لميثاق رفيع في التخاطب الإنساني يأمر بالقول الحسن والقول السديد والقول الليّن والبعد عن الغمز والسخرية والظن السيئ والتجسس والغيبة. فالكلمة القاسية قد تصيب جرحًا أعمق وأطول عمرًا من الخسارة المادية، بينما يملك التعبير الهادئ العادل قدرة عجيبة على إطفاء التوتر وبناء الثقة.\n\nويلزم هذا الأدب الرجل والمرأة معًا في جميع علاقاتهم الأسرية والاجتماعية، إذ يربط حفظ اللسان بصيانة الكرامة ومنع إشاعة الكراهية داخل النفوس.',
        bodyEn:
          'The Quran weaves a rigorous ethics of human speech—calling for gracious, truthful, calm, and clear words while warning explicitly against mockery, harsh suspicion, spying, and backbiting. Cruel remarks often leave bruises that outlast material losses by years, whereas steady fair wording cools tension and rebuilds safety.\n\nThat moral discipline rests equally upon men and women across household and civic life, treating restraint of tongue as frontline protection of human dignity.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'gottman_destructive_patterns',
        headingAr: 'الأنماط التواصلية المدمرة في أبحاث غوتمان وليفنسون',
        headingEn: 'Destructive Interaction Patterns Identified in Empirical Research',
        epistemicTag: 'P',
        bodyAr:
          'رصدت الدراسات الطولية الرائدة لجون غوتمان وروبرت ليفنسون أربعة أنماط سلوكية ترتبط بقوة عالية بتدهور العلاقات الطويلة واحتمال تفككها: النقد الشخصي الذي يهاجم هوية الآخر بدل وصف سلوك محدد، والازدراء أو الاحتقار عبر السخرية والتنقص، والدفاعية التي تنكر أي مسؤولية وتردّ الاتهام باتهام مضاد، والتجميد أو الانسحاب الحاجز الذي يقطع التواصل تمامًا ويغلق باب التفاهم.\n\nوتكتسب هذه المعرفة قيمة وقائية كبرى لأنها تحوّل الخلاف الغامض إلى علامات ملموسة يمكن للطرفين رصدها وتعديلها مبكرًا قبل استفحال الجفاء.',
        bodyEn:
          'Landmark longitudinal studies by John Gottman and Robert Levenson identified four communication patterns strongly linked to relationship erosion and later dissolution: harsh criticism attacking character instead of a specific action, contempt conveyed through mockery or superiority, defensiveness deflecting all accountability with counter-blame, and stonewalling that shuts dialogue down behind a blank wall.\n\nNaming those patterns early carries practical preventive power—turning vague unhappiness into concrete habits couples and families can recognize and replace before coldness hardens.',
        citationIds: ['REF-P-030'],
      },
      {
        key: 'active_listening_and_validation',
        headingAr: 'مهارة الإصغاء الفاعل والاعتراف بمشاعر الآخر قبل الرد',
        headingEn: 'Active Listening and Validating Experience Before Advising',
        epistemicTag: 'P',
        bodyAr:
          'يبدأ التحول الحقيقي في التواصل حين يتوقف المستمع عن تحضير دفاعه أو نصيحته أثناء كلام الطرف الآخر، ويمنح انتباهه الكامل لفهم الفكرة والشعور معًا. ثم يعيد تلخيص ما سمعه بلغة لطيفة تؤكد وصول الرسالة: إنني أسمع أنك شعرت بالإرهاق وعدم التقدير اليوم. ولا يعني هذا الاعتراف بالضرورة الموافقة على كل استنتاج، لكنه يخفض التوتر فورًا ويفتح المجال لحوار عقلاني متكافئ.\n\nوتؤكد أبحاث الدعم العلائقي أن الإحساس بأنك مفهوم يخفف وطأة الضغط النفسي حتى قبل حل المشكلة العملية.',
        bodyEn:
          'Communication transforms the moment a listener stops rehearsing counter-arguments mid-sentence and focuses genuinely on grasping both content and feeling. Briefly reflecting back what landed—it sounds like you felt stretched thin and overlooked today—calms nervous tension instantly. Validation never requires agreeing with every conclusion; it simply signals respect enough for balanced problem-solving to begin.\n\nRelational support studies confirm that feeling genuinely heard lowers physiological stress even before practical solutions arrive.',
        citationIds: ['REF-P-020', 'REF-P-030'],
      },
      {
        key: 'clear_requests_vs_mind_reading',
        headingAr: 'التعبير المباشر عن الحاجة بدل توقع قراءة الأفكار',
        headingEn: 'Clear Direct Requests Instead of Expecting Mind Reading',
        epistemicTag: 'I',
        bodyAr:
          'تتراكم خيبات الأمل كثيرًا لأن كل طرف يتمنى من الآخر أن يستنتج ما يحتاجه تلقائيًا بدعوى أنه لو كان يحبني لفهم وحده. غير أن الواقع النفسي يؤكد أن أوضح المحبين قد يخطئون في تخمين الاحتياجات وسط الانشغال والتعب. ولذلك يمثل الانتقال من التلميح الغاضب والصمت المشحون إلى الطلب الهادئ المحدد خطوة ناضجة تريح الطرفين معًا وتزيد فرص الاستجابة الصادقة.',
        bodyEn:
          'Disappointments pile up quickly when loved ones assume true affection ought to produce automatic mind reading. In reality, even deeply caring partners frequently misread subtle hints amid busy weeks and fatigue. Shifting from brooding silence or sharp sarcasm toward direct, gentle requests spares both people guesswork and markedly raises odds of warm follow-through.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
      {
        key: 'repair_attempts_in_conflict',
        headingAr: 'قوة مبادرات الإصلاح المبكرة أثناء تصاعد النزاع',
        headingEn: 'Early Repair Attempts That Cool Escalating Friction',
        epistemicTag: 'P',
        bodyAr:
          'لا تتميز العلاقات المستقرة بغياب الخلاف تمامًا، بل بقدرة الطرفين على إرسال وقبول إشارات تهدئة بسيطة قبل اشتعال الانفجار: كالقول بهدوء لنأخذ نفسًا ونبدأ من جديد، أو الاعتراف السريع بأن نبرتي ارتفعت وأعتذر، أو الاتفاق على استراحة مؤقتة قصيرة مع موعد واضح لاستئناف النقاش. وهذه اللمسات البسيطة تمنع تحول خلاف عابر على تفصيل صغير إلى شرخ ممتد في الثقة.',
        bodyEn:
          'Stable bonds stand out less for avoiding every clash than for offering and accepting modest repair signals before tension boils over: let’s take a breath and restart, my tone got sharp and I’m sorry, or let’s pause twenty minutes and revisit this calmly. Small repairs routinely keep ordinary friction from tearing lasting holes in trust.',
        citationIds: ['REF-P-030', 'REF-P-020'],
      },
      {
        key: 'non_negotiable_safety_line',
        headingAr: 'حدود الأمان: حين لا يُسمح بأن يستمر الحوار تحت الإهانة أو التهديد',
        headingEn: 'Safety Boundaries When Speech Turns Into Abuse or Threat',
        epistemicTag: 'I',
        bodyAr:
          'يفترض الحوار الناجح وجود قدر أدنى من الأمان والاحترام المتبادل؛ فإن تحول الكلام إلى شتم مهين أو ترهيب أو تحقير متعمد أو تهديد بالأذى الجسدي والمالي، فلا يُعد هذا مجرد سوء مهارة تواصل بل اعتداء يستلزم وضع حد فوري وحازم لحماية الكرامة والسلامة، وطلب وساطة آمنة أو دعم مهني متخصص متى تكرر الأمر.',
        bodyEn:
          'Productive dialogue requires baseline safety and mutual decency. Whenever conversation degenerates into degrading slurs, intimidation, ongoing contempt, or threats of physical or financial harm, the problem transcends communication technique into mistreatment requiring firm protective boundaries and qualified external help.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-020', 'REF-Q-001', 'REF-P-030'],
  },

  'M07.B01.C01.S01.A04': {
    articleId: 'M07.B01.C01.S01.A04',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجعل الاحترام المتبادل قاعدة ثابتة لصيانة الكرامة الإنسانية حتى عند الاختلاف الشديد أو انتهاء العلاقة.',
      importanceEn: 'Anchors mutual respect as the non-negotiable foundation protecting dignity even through disagreement or separation.',
      scopeAr: 'الاحترام في القرآن والسنة الصحيحة، خطورة الازدراء، الاحترام في الخلاف والخصوصية، ورفض الإذلال باسم القوامة أو البر.',
      scopeEn: 'Mutual honor in revelation, empirical hazard of contempt, respect amid disagreement and privacy, and anti-coercion boundaries.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل أخلاقي وتطبيقي محوري لعلاقات الأسرة والمجتمع.',
      sizeRationaleEn: 'Core ethical subtopic securing dignity across relationships.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'respect_beyond_mood',
        headingAr: 'الاحترام التزام أخلاقي ثابت لا يتوقف على صفاء المزاج أو الاتفاق',
        headingEn: 'Respect as a Steady Duty Independent of Passing Mood',
        epistemicTag: 'I',
        bodyAr:
          'يتصور البعض أن الاحترام يظهر فقط حين تسير الأمور بهدوء وحين يتوافق الطرفان في الرأي والمشاعر، بينما تكشف لحظات التعب أو الغضب أو تعارض المصالح معدن الاحترام الحقيقي. فالإنسان الناضج يحفظ كرامة الطرف الآخر في أوقات الاختلاف بقدر ما يحفظها في أوقات الود؛ فلا يعمد إلى إذلاله أمام الناس، ولا يكشف أسراره، ولا يبتز ضعفه أو حاجته المالية والعاطفية.\n\nولا يدوم الحب وحده طويلًا إذا انهار الاحترام، بينما قد تنجح علاقة هادئة متينة وتستمر بسلام حين يبقى التقدير والكرامة مصونين في كل حال.',
        bodyEn:
          'Anyone can act politely when days feel easy and opinions match; real respect proves itself during exhaustion, disagreement, and bruised expectations. Mature people guard another’s dignity just as steadily during tension as during warmth—refusing public humiliation, airing private wounds, or leveraging emotional and financial vulnerability.\n\nWarm affection rarely survives once respect collapses, whereas steady mutual honor protects peace even through difficult seasons.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
      {
        key: 'quran_sunnah_mutual_honor',
        headingAr: 'الاحترام المتبادل وحفظ الكرامة في القرآن والسنة الصحيحة',
        headingEn: 'Mutual Honor and Kind Companionship in Revelation',
        epistemicTag: 'S',
        bodyAr:
          'يرسخ القرآن الكريم معاشرة المعروف وحسن الخلق والرفق وحفظ كرامة الإنسان بصرف النظر عن جنسه أو دوره داخل البيت، كما تحفظ السنة النبوية الصحيحة وصايا صريحة في الإحسان إلى الأهل والتواضع وخفض الجناح والعدل في المعاملة وتوقير الكبير ورحمة الصغير. ولا تصدر عن هذه النصوص الشرعية أي إجازة للاستعلاء أو التحقير أو التسلط؛ بل تجعل رقي الخلق في الحياة اليومية المعيار العملي الأصدق لقوة الإيمان وكمال الإنسان.\n\nولذلك يمثّل التلاعب بنص شرعي لفرض الإهانة أو الطاعة العمياء المذلة تحريفًا صريحًا لمقصد الرحمة والعدل.',
        bodyEn:
          'The Quran commands honorable living and gracious fairness across family life regardless of gender or role, while authentic Prophetic guidance overflows with explicit counsel toward gentleness, humility, equity, honoring elders, and cherishing children—holding everyday kindness at home as a primary measure of moral integrity.\n\nTwisting sacred phrasing to excuse arrogance, shaming, or coerced submission directly contradicts the core purpose of mercy and justice.',
        citationIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002', 'REF-S-004', 'REF-S-005'],
      },
      {
        key: 'contempt_as_poison',
        headingAr: 'خطر الازدراء والسخرية على تماسك العلاقة والصحة النفسية',
        headingEn: 'Why Contempt and Mockery Poison Both Bonds and Health',
        epistemicTag: 'P',
        bodyAr:
          'أثبتت بحوث جون غوتمان أن الازدراء — الذي يظهر في السخرية وتقليب العينين والتنقص من عقل الآخر أو أصله أو مظهره — يمثّل أخطر مؤشر منفرد لتدهور العلاقات وفتور المودة؛ لأنه ينقل رسالة قاتلة مفادها أنا أعلى منك ولا أراك أهلًا للمساواة الإنسانية. وعندما يشعر الفرد بهذه النظرة الفوقية تتراجع مناعته النفسية وتزداد مشاعر الغربة والقلق أو الانفجار العدواني الدفاعي.\n\nوتقتضي حماية البيوت إيقاف المزاح الثقيل والانتقاد الساخر فورًا واستبدالهما بلغة واضحة تحفظ وقار الطرفين.',
        bodyEn:
          'Gottman’s longitudinal research ranks contempt—sarcasm, eye-rolling, name-calling, or treating someone as intellectually or morally lesser—as the single most corrosive predictor of relational breakdown. It broadcasts an unmistakable verdict of superiority that shreds trust, deepens emotional loneliness, and fuels either despair or sharp counter-attack.\n\nSafeguarding homes means retiring biting jokes and belittling remarks promptly in favor of plain, dignified candor.',
        citationIds: ['REF-P-030'],
      },
      {
        key: 'respecting_privacy_and_time',
        headingAr: 'تجليات الاحترام اليومي في الخصوصية والوقت والحدود',
        headingEn: 'Everyday Respect in Privacy, Time, and Personal Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'يتجسد الاحترام في تفاصيل يومية ملموسة غالبًا ما يُستهان بأثرها: كاحترام خصوصية الرسائل والأغراض الشخصية، والاستئذان قبل إدخال ضيوف أو اتخاذ قرارات مالية مشتركة، وتقدير قيمة وقت الطرف الآخر والوفاء بالمواعيد، وعدم إذاعة مشكلات البيت على مسامع الأصدقاء أو المنصات الرقمية. وحين يعيش الإنسان وسط هذه الضمانات البسيطة يتعزز شعوره بالأمان والانتماء وتزول الحاجة للتكتم القلق.',
        bodyEn:
          'True respect breathes inside modest daily habits too often shrugged off: guarding personal messages and belongings, consulting before hosting guests or committing shared funds, honoring schedules and promises, and refusing to broadcast private household friction to outside friends or social feeds. Reliable small courtesies build unmistakable security and loosen anxious secrecy.',
        citationIds: ['REF-I-001'],
      },
      {
        key: 'dignity_during_disagreement',
        headingAr: 'الاختلاف بكرامة: فصل الفكرة عن قيمة الإنسان',
        headingEn: 'Disagreeing Gracefully by Separating Ideas from Worth',
        epistemicTag: 'I',
        bodyAr:
          'ليس من شرط الاحترام أن يتفق الرجل والمرأة على كل قرار ورأي، بل الشرط أن تبقى نبرة الصوت وألفاظ العتاب خالية من التجريح والتصنيف الشخصي. فالعبارة الرزينة التي تقول أختلف معك في هذه الخطة ولدي اقتراح آخر تبني حلًا وتصون الود، بينما العبارة الهجومية التي تقول أنت أناني ولا تفهم شيئًا تهدم الكرامة وتحوّل الحوار إلى معركة كسب عناد.',
        bodyEn:
          'Respect never requires uniform agreement; it asks only that tone and wording protect worth during friction. Saying I see this plan differently and want to share another option invites collaboration, whereas attacking character—you are selfish and never think straight—turns problem-solving into an unwinnable battle over pride.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
      {
        key: 'respect_in_separation',
        headingAr: 'صيانة الاحترام حتى عند تعثر العلاقة أو الانفصال',
        headingEn: 'Preserving Decency Even When Relationships End',
        epistemicTag: 'Q',
        bodyAr:
          'يظهر الرقي الأخلاقي الحقيقي عند انتهاء علاقة زوجية أو شراكة؛ إذ يوجّه القرآن الكريم إلى التسريح بإحسان وعدم نسيان الفضل بين الناس ومنع الإضرار والتشهير واستخدام الأبناء أداة للانتقام المتبادل. وهذه القاعدة السامية تحمي كرامة الطرفين وتمنح الأطفال فرصة حقيقية للعبور النفسي السليم رغم ألم الفراق.',
        bodyEn:
          'Deepest moral character reveals itself when bonds come to a close. Quranic guidance explicitly urges dignified parting, remembering prior kindness, refusing spite or defamation, and shielding children from becoming weapons between estranged adults. Decency at an ending honors both histories and protects the next generation’s emotional ground.',
        citationIds: ['REF-Q-001', 'REF-S-005'],
      },
      {
        key: 'reciprocal_not_one_sided',
        headingAr: 'التبادلية شرط أساسي لا يُستعاض عنها بخضوع طرف واحد',
        headingEn: 'Reciprocity, Never One-Sided Submission',
        epistemicTag: 'I',
        bodyAr:
          'يكشف العنوان نفسه حقيقة المبدأ: الاحترام «متبادل» بالضرورة. فحين يُطالَب طرف واحد دائمًا بابتلاع الإهانة والصبر الصامت بينما يُعفى الطرف الآخر من أبسط آداب الذوق والاعتذار، يتحول الحديث عن الاحترام إلى غطاء للظلم. والمناخ العائلي والاجتماعي الصحيح يضع المعيار نفسه أمام الجميع: من يتوقع الكرامة والإنصات يمنحهما بأمانة وعدل.',
        bodyEn:
          'Mutual respect earns its name strictly through reciprocity. Asking one person to swallow ongoing humiliation in quiet endurance while excusing another from basic courtesy or apology turns the language of respect into cover for injustice. Healthy families hold everyone to one steady standard: those who expect dignity and fair listening extend the same freely.',
        citationIds: ['REF-I-001', 'REF-S-002'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-030', 'REF-Q-001', 'REF-Q-002', 'REF-S-001', 'REF-S-002', 'REF-S-004', 'REF-S-005'],
  },
};
