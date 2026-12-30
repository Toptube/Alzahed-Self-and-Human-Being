import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M06.B02.A06 & M06.B03 (Part A: A02–A05)
 * Person-Centered Therapy, Navigating Sadness, Managing Anger, OCD & Intrusions, Working Through Fear.
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع فصل معرفي صارم بين التأصيل الشرعي والرؤية النفسية والدليل الطبي والتوجيه الروحي.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, enforcing strict separation across scriptural framing, psychology, clinical evidence, and spiritual care.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو الطبية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and clinical specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M06_B02_B03_A: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M06.B02.C01.S01.A06': {
    articleId: 'M06.B02.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح أسس العلاج المتمركز حول الشخص وحدوده العلمية والتقييم النقدي المتوازن لافتراضاته القيمية.',
      importanceEn: 'Explains the core tenets, empirical standing, and balanced ethical review of person-centered therapy.',
      scopeAr: 'القبول الإيجابي غير المشروط والتعاطف والأصالة، الأدلة السريرية، التمييز عن التساهل الأخلاقي، وحدود الاستخدام.',
      scopeEn: 'Empathy, congruence, and unconditional positive regard; empirical outcomes; moral boundaries; and clinical limits.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل منهجي معرفي لمدارس العلاج النفسي المعاصرة ضمن المجلد السادس.',
      sizeRationaleEn: 'Balanced clinical school subtopic within Volume VI.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'core_definition_and_origin',
        headingAr: 'التعريف بالعلاج المتمركز حول الشخص وسياقه التاريخي',
        headingEn: 'Definition and Historical Context of Person-Centered Therapy',
        epistemicTag: 'P',
        bodyAr:
          'ينتمي العلاج المتمركز حول الشخص إلى التيار الإنساني الذي نشأ في منتصف القرن العشرين استجابةً لمدارس كانت ترى الإنسان محكومًا بدوافع لاواعية صلبة أو استجابات سلوكية آلية فحسب. ويقوم هذا المنهج على فرضية علاجية واضحة ترى أن الإنسان يمتلك قدرة كامنة على النمو وإعادة اكتشاف اتزانه حين يجد مناخًا علاجيًا آمنًا يخلو من التهديد والمحاكمة المتسرعة. لذلك يتحول دور المعالج في هذا الإطار من خبير يملي الحلول الجاهزة إلى شريك مهني يصغي بعمق ويساعد المستفيد على سماع صوته الداخلي وفهم خياراته بوضوح أكبر.\n\nوتكمن أهمية عرض هذا المنهج في موسوعة الزاهد في توضيح ما يقدمه فعلًا من مهارات تواصل إنسانية عالية القيمة، وفي الوقت نفسه رسم حدوده الواقعية ومراجعة افتراضاته الفلسفية بعين علمية هادئة لا تقبل الانبهار الأعمى ولا الرفض المتعجل.',
        bodyEn:
          'Person-centered therapy emerged in mid-twentieth-century humanistic psychology in response to paradigms that viewed people largely as prisoners of rigid unconscious drives or mechanical conditioning. Its central clinical premise holds that individuals possess genuine capacity for growth and self-correction when met inside a safe, non-threatening therapeutic climate. Within this frame, the practitioner steps back from lecturing or dictating quick fixes and serves instead as a steady, attentive partner helping the client hear internal experience more clearly and weigh personal choices responsibly.\n\nPresenting this modality accurately matters for Zahed because it highlights genuinely valuable relational competencies while calmly reviewing both empirical boundaries and philosophical assumptions—avoiding uncritical enthusiasm on one side and dismissive caricature on the other.',
        citationIds: ['REF-P-007', 'REF-P-021'],
      },
      {
        key: 'three_core_conditions',
        headingAr: 'الشروط العلاجية الثلاثة: التعاطف والأصالة والقبول الإيجابي',
        headingEn: 'Three Core Conditions: Empathy, Congruence, and Positive Regard',
        epistemicTag: 'P',
        bodyAr:
          'يرتكز نجاح الجلسة المتمركزة حول الشخص على ثلاثة أركان مهنية مترابطة. أولها التعاطف الدقيق، أي قدرة المعالج على دخول عالم المستفيد الشعوري وفهم ما يختبره من داخله ثم عكس ذلك بلغة صادقة تشعر المراجع بأنه مفهوم حقًا لا مُصنَّف آليًا. وثانيها الأصالة أو التطابق، وتعني شفافية المعالج واتساقه الإنساني فلا يتكلم خلف قناع بارد مصطنع يثير الريبة، مع بقائه منضبطًا في حدوده المهنية.\n\nوثالثها القبول الإيجابي غير المشروط، أي احترام كرامة الإنسان بوصفه إنسانًا يستحق الإصغاء والرعاية بصرف النظر عن ضعفه أو حيرته أو أخطائه السابقة. وهذا القبول المهني لا يعني أبدًا مباركة الأذى أو إلغاء المساءلة الأخلاقية، بل يفتح مساحة آمنة تُمكّن المراجع من مواجهة أخطائه بصدق بدل الهروب والإنكار خوفًا من الرفض والعار.',
        bodyEn:
          'Practice rests on three interdependent therapeutic conditions. First, accurate empathy invites the clinician to grasp the client’s felt world from the inside and reflect it faithfully so the person feels genuinely understood rather than hurriedly categorized. Second, congruence refers to sincere human transparency—speaking without a stiff, theatrical mask while preserving clear professional boundaries and focus on the client’s needs.\n\nThird, unconditional positive regard honors the inherent worth of the person sitting across the room regardless of confusion, vulnerability, or past missteps. Professionally understood, such regard never endorses harmful conduct or erases ethical accountability; it simply lowers shame and defensiveness enough that clients can examine painful mistakes candidly instead of retreating into secrecy or denial.',
        citationIds: ['REF-P-007', 'REF-P-016'],
      },
      {
        key: 'empirical_standing_and_alliance',
        headingAr: 'موقع الدليل العلمي: التحالف العلاجي وحدود الفاعلية المنفردة',
        headingEn: 'Empirical Evidence: Therapeutic Alliance and Standalone Limits',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد المراجعات التلويّة الواسعة في أبحاث العلاج النفسي أن جودة التحالف العلاجي — المبنية على الدفء والتعاطف والثقة المتبادلة والاتفاق على الأهداف — تمثّل أحد أقوى المتغيرات المشتركة التي تتنبأ بتحسن المرضى عبر مدارس العلاج المختلفة كلها. ولهذا يظل إسهام العلاج المتمركز حول الشخص حاضرًا داخل التدريب السريري الحديث بوصفه قاعدة تواصل لا غنى عنها في أي مقابلة نفسية محترفة.\n\nغير أن الدليل البحثي نفسه يكشف بوضوح أن الإصغاء التعاطفي غير الموجّه وحده قد لا يكفي لعلاج الاضطرابات الشديدة أو الأعراض النوعية المعقدة مثل الوسواس القهري الحاد أو نوبات الهلع المستمرة أو الذهان أو الإدمان العضوي الشديد؛ إذ تتطلب هذه الحالات غالبًا بروتوكولات منظمة مثل التعرض ومنع الاستجابة أو العلاج الدوائي المتخصص بجانب دفء العلاقة الإنسانية.',
        bodyEn:
          'Broad meta-analytic psychotherapy reviews confirm that the quality of the therapeutic alliance—built on warmth, accurate empathy, trust, and shared goals—stands among the strongest predictors of positive outcomes across diverse clinical schools. In that respect, person-centered relational skills remain indispensable foundations inside modern clinical training regardless of a practitioner’s theoretical orientation.\n\nAt the same time, empirical evidence clearly delineates limits: nondirective empathy alone frequently proves insufficient for severe or highly specific conditions such as entrenched obsessive-compulsive rituals, persistent panic, psychosis, bipolar illness, or severe substance dependence. Those presentations generally demand structured interventions—such as cognitive behavioral protocols, exposure techniques, or physician-managed medication—layered onto a compassionate, respectful alliance.',
        citationIds: ['REF-P-021', 'REF-P-008'],
      },
      {
        key: 'islamic_ethical_dialogue',
        headingAr: 'مراجعة فلسفية متزنة في ضوء القيم الإنسانية والمنهج الإسلامي',
        headingEn: 'Balanced Philosophical Dialogue with Islamic Moral Anthropology',
        epistemicTag: 'I',
        bodyAr:
          'يلتقي الأسلوب المتمركز حول الشخص مع الأدب الأخلاقي والتربوي الإسلامي في تقدير الكرامة الفردية، ورفض الإكراه والفضيحة، واعتماد الرفق والإصغاء العميق بوصفهما بابًا لفتح القلوب المغلقة. غير أن التحليل المعرفي الأمين ينبّه إلى نقطة افتراق فلسفية واضحة: فالتصور الإنساني التقليدي يميل أحيانًا إلى جعل المشاعر الذاتية للفرد المعيار الأعلى والوحيد للصواب والخطأ، بينما يرى المنظور الإسلامي أن الإنسان يجمع بين فطرة كريمة تسترشد بالوحي والعقل وبين أهواء تحتاج إلى تهذيب ومجاهدة.\n\nولذلك لا يُرفَض المنهج ولا يُؤخَذ باختزال؛ بل تُستثمر مهاراته العالية في الاحتواء والاستماع وتنمية الوعي الذاتي داخل إطار قيمي واضح يحفظ توازن الفرد بين احترام مشاعره والالتزام بالحق والعدل وعدم الإضرار بنفسه أو بغيره.',
        bodyEn:
          'Person-centered practice resonates deeply with Islamic moral guidance wherever it honors inherent dignity, avoids coercion and humiliation, and practices gentle listening as a doorway to trust. Careful philosophical review nonetheless flags an important divergence: classical humanistic assumptions sometimes elevate subjective personal feeling into the sole arbiter of truth and virtue, whereas an Islamic framework views human nature as honorable yet fallible—best guided through revelation, reason, and honest moral reflection alongside inner awareness.\n\nAccordingly, Zahed neither dismisses nor idolizes this school. Practitioners can draw richly on its relational presence and clarity-building listening while keeping an explicit ethical horizon that balances emotional respect with justice, truthfulness, and protection against harm to self or others.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
      {
        key: 'ethical_boundaries_and_harm',
        headingAr: 'ضوابط السلامة: متى لا يكفي الحياد غير الموجّه',
        headingEn: 'Safety Boundaries: When Nondirective Neutrality Is Unsafe',
        epistemicTag: 'P',
        bodyAr:
          'يمثّل الخلط بين التعاطف المهني والحياد السلبي أمام الأخطار الحقيقية خطأً سريريًا جسيمًا. فحين يصرح المستفيد بتخطيط لإيذاء نفسه أو التعدي على طفل أو شريك أو تعاطي مواد مهددة للحياة، يصبح الاكتفاء بعكس المشاعر والانتظار إهمالًا مهنيًا لا يقبل التبرير؛ بل تقتضي أخلاقيات الرعاية تفعيل التقييم المباشر للخطورة وبناء خطة أمان عاجلة والإحالة إلى الطب النفسي أو جهات الحماية وفق القانون.\n\nكما يُنصح المستفيد نفسه بالوعي بحقه في السؤال عن منهج المعالج وأهدافه، وطلب دمج استراتيجيات عملية أكثر تحديدًا إذا مرّت جلسات طويلة دون أي تحسن ملموس في قدرته على النوم والعمل وإدارة علاقاته اليومية.',
        bodyEn:
          'Confusing empathetic listening with passive neutrality in the face of grave danger constitutes a serious lapse in care. Whenever a client discloses plans for self-harm, violence against a child or partner, or life-threatening substance misuse, merely reflecting emotions and waiting is unacceptable; ethical standards demand immediate risk assessment, concrete safety planning, and referral to psychiatric or protective services as required by law.\n\nClients themselves also benefit from knowing they can ask how a clinician structures care, track realistic progress over time, and request more active evidence-based strategies or a specialist consultation whenever prolonged nondirective sessions leave daily functioning unimproved.',
        citationIds: ['REF-P-008', 'REF-P-021'],
      },
      {
        key: 'everyday_relational_transfer',
        headingAr: 'نقل روح الإصغاء المحترم إلى الأسرة والعمل والمجتمع',
        headingEn: 'Translating Respectful Listening Beyond the Clinic',
        epistemicTag: 'I',
        bodyAr:
          'رغم أن العلاج المتمركز حول الشخص ممارسة مهنية منظمة لا ينبغي للهاوي أن ينتحلها في قضايا سريرية معقدة، فإن روحه الإنسانية تقدّم نفعًا واسعًا للحياة اليومية في البيت والمدرسة وبيئة العمل. فتقليل المقاطعة التلقائية، وإصغاء الأب لابنه دون محاكمة لحظية، والاعتراف بثقل شعور الصديق الحزين قبل تقديم النصيحة السريعة، كلها مهارات تخفف التوتر وتمنح العلاقات دفئًا ناضجًا.\n\nوهكذا يبقى لكل مستوى موضعه الأمين: مهارات الإصغاء المتعاطف تثري النسيج الاجتماعي للناس عامة، بينما تبقى الجلسات العلاجية المنظمة والقرارات الطبية حقًا محصورًا بالمختصين المؤهلين حمايةً لكرامة المريض وسلامته.',
        bodyEn:
          'Although formal person-centered therapy belongs strictly to trained clinicians addressing appropriate needs, its relational ethos carries generous value for everyday family, classroom, and workplace life. Pausing premature interruption, hearing a teenager out before rushing into verdicts, and acknowledging a grieving friend’s ache before offering quick advice all soften defensiveness and deepen human trust.\n\nKeeping boundaries crisp preserves the best of both worlds: compassionate listening enriches ordinary relationships across the community, while structured assessment, therapy, and medical care remain anchored with licensed specialists committed to patient dignity and safety.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
    ],
    refIds: ['REF-P-007', 'REF-P-021', 'REF-P-016', 'REF-P-008', 'REF-I-001'],
  },

  'M06.B03.C01.S01.A02': {
    articleId: 'M06.B03.C01.S01.A02',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم الحد الفاصل والآمن بين الحزن الإنساني الطبيعي وبين نوبة الاكتئاب التي تستلزم تقييمًا سريريًا.',
      importanceEn: 'Draws a compassionate, accurate line between ordinary human sadness and clinical depression requiring assessment.',
      scopeAr: 'وظيفة الحزن، التأصيل القرآني في رفع العتاب عن الألم، الدليل المعرفي السلوكي، وعلامات طلب الرعاية الطبية.',
      scopeEn: 'Adaptive sadness, Quranic validation of grief, evidence-based behavioral activation, and clinical referral signs.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل نفسي تطبيقي عالي الأهمية لتصحيح الوصمة حول الحزن والاكتئاب.',
      sizeRationaleEn: 'Essential applied care subtopic reducing stigma around sadness and depression.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'human_nature_of_sadness',
        headingAr: 'الحزن بوصفه استجابة إنسانية مفهومة لا ضعفًا في الشخصية',
        headingEn: 'Sadness as an Intelligible Human Signal Rather Than Weakness',
        epistemicTag: 'I',
        bodyAr:
          'يتعرض كثير من الناس لشعور مضاعف بالذنب عند الحزن بسبب خطاب متعجل يساوي بين الابتسامة الدائمة وبين قوة الإيمان أو نجاح الشخصية. غير أن الحزن الطبيعي استجابة عاطفية أصيلة ترافق الخسارة والخذلان والإرهاق أو تغير الظروف، وتؤدي وظيفة نفسية نافعة حين تدفع الإنسان إلى التمهل وإعادة تقييم أولوياته وطلب المساندة من المحيطين.\n\nولهذا تبدأ الرعاية السليمة بتسمية الشعور بصدق دون استعجال قمعه أو تهويله، لأن إنكار الألم النفسي لا يمحوه بل يحوّله إلى توتر مكتوم أو انطفاء وجداني يثقل الجسد والعلاقات مع مرور الأيام.',
        bodyEn:
          'Many people carry needless guilt on top of grief because shallow cultural slogans equate nonstop cheerfulness with strong faith or personal resilience. Authentic human sadness is an intelligible response to disappointment, loss, exhaustion, or painful transition; it slows the pace enough for reflection, honors what mattered, and signals a healthy need for closeness and support.\n\nConstructive care therefore begins by naming sorrow honestly without rushing either to silence or catastrophize it. Suppressing legitimate pain rarely removes it—instead it often surfaces later as bodily fatigue, irritable distance, or heavy emotional numbness.',
        citationIds: ['REF-P-019', 'REF-Q-001'],
      },
      {
        key: 'quranic_validation_of_sorrow',
        headingAr: 'القرآن الكريم يقرّ بألم الحزن دون لوم على الدموع الصادقة',
        headingEn: 'Quranic Validation of Sorrow Without Moral Shaming',
        epistemicTag: 'Q',
        bodyAr:
          'يحفظ القرآن الكريم نماذج بالغة الصدق للأنبياء الذين عاشوا الحزن العميق وضيق الصدر دون أن يُعدّ ذلك نقصًا في رسالتهم أو ضعفًا في صلتهم بالله؛ فبكى يعقوب عليه السلام حزنًا على فراق يوسف، وضاق صدر النبي صلى الله عليه وسلم بتكذيب قومه. وتكشف هذه النصوص عن رحمة تشريعية وتربوية تفرق بين حزن القلب الطبيعي والدمعة الصادقة وبين اليأس القاطع أو التمرد على العدل الإلهي.\n\nويحرّر هذا الفصل المعرفي المريضَ من الوصمة القاسية التي تدفعه إلى إخفاء ألمه، إذ يفتح له باب الشكوى المشروعة والدعاء الهادئ مع البحث المسؤول عن الأسباب العملية والطبية حين يطول الانطفاء.',
        bodyEn:
          'The Quran preserves remarkably candid portraits of prophets experiencing deep sorrow and heavy hearts without casting grief as spiritual failure—from Jacob’s prolonged ache over Joseph to the Prophet’s distress amid rejection. Revealed framing distinguishes naturally tender sorrow and honest tears from total despair or abandonment of trust in God’s mercy.\n\nRestoring that distinction frees hurting believers from cruel moral shame that forces suffering into hiding. It welcomes sincere prayer and quiet patience alongside practical and clinical avenues of support whenever heaviness persists.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'sadness_vs_depression',
        headingAr: 'التمييز العملي بين الحزن العابر والاكتئاب السريري',
        headingEn: 'Distinguishing Everyday Sadness from Clinical Depression',
        epistemicTag: 'P',
        bodyAr:
          'توضح المراجع التشخيصية الحديثة أن الحزن العابر يرتبط عادةً بسبب مفهوم، وتخف حدته تدريجيًا مع الوقت والدعم، ويبقى معه الإنسان قادرًا على الإحساس بلحظات ارتياح صغيرة أو التفاعل مع أحبائه ومهامه الأساسية. أما نوبة الاكتئاب السريري فتتسم بانخفاض عميق وممتد في المزاج أو فقدان واضح للقدرة على الاستمتاع يستمر أسبوعين على الأقل لمعظم ساعات اليوم.\n\nوغالبًا ما تصاحب الاكتئاب أعراض بيولوجية ومعرفية واضحة مثل اضطراب النوم أو الشهية، والبطء أو الثقل البدني الشديد، وتدني التركيز، والشعور الجارف بعدم القيمة أو الذنب غير الواقعي، وأحيانًا أفكار تتعلق بتمني الموت. ولا يُعد الاكتئاب مجرد مزاج عابر يمكن حله بعبارة قُم وابتسم، بل حالة صحية قابلة للعلاج الفعّال متى قُيّمت مبكرًا.',
        bodyEn:
          'Standard diagnostic references distinguish passing sadness—typically tied to recognizable causes, softened over time by comfort, and punctuated by brief moments of warmth or functioning—from clinical depression, which involves pervasive low mood or marked loss of pleasure lasting most of the day for at least two consecutive weeks.\n\nClinical depression frequently pulls biological and cognitive systems along with it: disrupted sleep or appetite, heavy physical fatigue, impaired concentration, disproportionate self-blame or worthlessness, and at times recurring thoughts of death. Treating a real health condition with dismissive advice like cheer up or try harder delays proven recovery that early evaluation can reliably unlock.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'evidence_based_self_care_and_cbt',
        headingAr: 'مبادئ التنشيط السلوكي وإعادة التقييم المعرفي المدعومة بالدليل',
        headingEn: 'Behavioral Activation and Cognitive Strategies Backed by Evidence',
        epistemicTag: 'P',
        bodyAr:
          'تُثبت المراجعات العلمية في العلاج المعرفي السلوكي أن الانسحاب الكلي من النشاط اليومي وانتظار عودة الرغبة قبل الحركة يغذيان دوامة الحزن والاكتئاب، بينما يساعد التنشيط السلوكي المتدرج — أي العودة إلى خطوات يومية صغيرة وواقعية تمنح قدرًا من المعنى أو الحركة الجسدية أو التواصل البشري — على كسر الخمول وتنشيط الدافعية بالتدريج.\n\nكما تسهم المراجعة الهادئة للأفكار القاتمة المعمّمة مثل لا شيء سيتغير أبدًا أو أنا عبء على الجميع في استبدال الأحكام المطلقة بقراءات أكثر دقة وإنصافًا. وإلى جانب ذلك تظل أساسيات النوم المنتظم والتعرض لضوء النهار والتغذية المتوازنة والمشي اليومي ركائز بيولوجية مساندة ذات أثر ملموس.',
        bodyEn:
          'Meta-analytic research on cognitive behavioral therapy shows that retreating completely from daily life while waiting for motivation to return deepens low mood, whereas gentle behavioral activation—resuming small, manageable routines offering contact, movement, or modest purpose—gradually rekindles energy and outlook.\n\nCalmly testing sweeping negative thoughts such as nothing will ever improve or I am only a burden likewise helps replace harsh generalizations with fairer perspectives. Alongside those skills, steady sleep timing, morning daylight, nourishing meals, and light regular movement act as practical biological supports that meaningfully steady mood.',
        citationIds: ['REF-P-024', 'REF-P-019'],
      },
      {
        key: 'compassionate_accompaniment',
        headingAr: 'كيف يساند الأهل والأصدقاء الشخص الحزين دون إيذاء غير مقصود',
        headingEn: 'Supporting Someone Through Sorrow Without Unintended Harm',
        epistemicTag: 'I',
        bodyAr:
          'تضاعف النصائح المتعجلة والمقارنات القاسية — من قبيل غيرك مصيبته أكبر أو ضعف إيمانك هو السبب — شعور العزلة والاختناق لدى المتألم. فالمساندة الناضجة تبدأ بالحضور الصادق والاستماع الصبور وتقديم مساعدة عملية ملموسة في المهام اليومية المرهقة، ثم فتح الباب بلطف لفكرة التحدث إلى مختص دون ضغط أو إكراه إذا طال الثقل.\n\nكما يُنصح المحيطون بالانتباه إلى تجنب الوصمة أو نشر خصوصية قريبهم بين الجيران والأقارب؛ فالصمت المحب والستر الأمين يعينان المتألم على استرداد توازنه بأمان وكرامة.',
        bodyEn:
          'Rushed advice and stinging comparisons—reminding someone that others have it worse or blaming weak faith—deepen isolation instead of lifting pain. Mature support favors quiet presence, patient listening, tangible help with exhausting everyday tasks, and gentle openness to professional evaluation whenever heaviness lingers.\n\nProtecting confidentiality inside extended family circles equally shields dignity. Trustworthy steadiness and kindness give a grieving or hurting loved one space to regain strength without feeling judged or exposed.',
        citationIds: ['REF-P-019', 'REF-Q-001'],
      },
      {
        key: 'when_to_seek_urgent_help',
        headingAr: 'المؤشرات السريرية التي تستدعي تقييمًا طبيًا أو تدخلًا عاجلًا',
        headingEn: 'Clinical Thresholds Calling for Prompt or Urgent Evaluation',
        epistemicTag: 'P',
        bodyAr:
          'تتوجب استشارة الطبيب أو الاختصاصي النفسي المرخّص دون تردد متى استمر الحزن الثقيل أو فقدان الشغف أكثر من أسبوعين مع تعطّل واضح للعمل أو الدراسة أو الرعاية الشخصية، أو عند تدهور النوم والوزن بصورة حادة، أو تكرار نوبات البكاء واليأس دون استجابة للدعم المعتاد.\n\nأما إذا ظهرت أفكار تتعلق بإيذاء النفس أو التخطيط لإنهاء الحياة، فهذه حالة طارئة تستلزم طلب مساعدة طبية عاجلة والبقاء قرب شخص موثوق فورًا. ولا ينبغي لأي تفسير ديني أو اجتماعي أن يؤخر حماية النفس الإنسانية أو يمنع المريض من الانتفاع بالعلاج النفسي والدوائي الموثوق عند حاجته إليه.',
        bodyEn:
          'Consulting a licensed physician or mental health specialist becomes essential whenever heavy sadness or numbness persists past two weeks with impaired work, study, or self-care, or when sharp shifts in sleep, weight, or energy refuse to ease through ordinary support.\n\nAny active thoughts or plans involving self-harm represent an urgent medical emergency calling for immediate crisis support and staying close to a trustworthy person. No cultural reluctance or misread religious advice should ever delay protecting human life or receiving proven psychological and medical treatment.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-024'],
      },
    ],
    refIds: ['REF-P-019', 'REF-Q-001', 'REF-P-001', 'REF-P-002', 'REF-P-024'],
  },

  'M06.B03.C01.S01.A03': {
    articleId: 'M06.B03.C01.S01.A03',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يقدم فهمًا متكاملًا للغضب يفرق بين الشعور المشروع وبين العدوان المدمر ويزوّد القارئ بأدوات تنظيم عملية.',
      importanceEn: 'Provides a balanced guide to anger separating legitimate feeling from destructive aggression with evidence-based regulation tools.',
      scopeAr: 'وظيفة الغضب، السنة النبوية الصحيحة في ضبطه، الآليات المعرفية والفسيولوجية، العنف ومؤشرات التقييم المتخصص.',
      scopeEn: 'Protective signal of anger, authentic Prophetic regulation steps, cognitive-physiological mechanisms, and violence boundaries.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تطبيقي حساس يخدم الصحة الفردية وسلامة الأسرة.',
      sizeRationaleEn: 'Sensitive applied subtopic safeguarding personal composure and family safety.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'anger_signal_vs_harm',
        headingAr: 'التمييز بين الغضب بوصفه إنذارًا طبيعيًا وبين العدوان المدمر',
        headingEn: 'Separating Anger as a Protective Signal from Destructive Aggression',
        epistemicTag: 'I',
        bodyAr:
          'الغضب انفعال إنساني طبيعي يطلق إشارة تنبيه عند التعرض لظلم أو انتهاك حدود أو إحباط متراكم، فليس الغضب في ذاته مرضًا ولا رذيلة مطلقة. وإنما ينشأ الضرر حين يغيب الوعي بالفرق بين الشعور الداخلي المشروع وبين السلوك الخارجي العدواني الذي يتخذ صورة الصراخ المهين أو التهديد أو التكسير أو الضرب أو الانتقام الماكر.\n\nكما أن الكبت القسري المزمن الذي يجبر الإنسان على ابتلاع كل إهانة دون تعبير صحي لا يمثل حلمًا محمودًا، بل يراكم احتقانًا قد ينفجر لاحقًا في نوبة مدمرة أو يتحول إلى أعراض جسدية وتوتر داخلي دائم. والغاية الرشيدة هي إدارة الغضب بوعي يحمي الحقوق ويصون الكرامة من غير أذى.',
        bodyEn:
          'Anger is a normal human signal sounding an alarm in the face of injustice, boundary violations, or accumulated frustration; the emotion itself is neither pathology nor automatic vice. Real harm begins when the line blurs between legitimate inner protest and outward aggression expressed through verbal abuse, intimidation, breaking objects, physical violence, or calculated revenge.\n\nAt the opposite extreme, chronic suppression that forces someone to swallow repeated mistreatment without healthy voice is not noble patience—it banks resentment that often erupts later or settles into bodily tension. Wise regulation channels anger truthfully while protecting dignity and refusing harm.',
        citationIds: ['REF-P-024', 'REF-P-021'],
      },
      {
        key: 'prophetic_guidance_on_anger',
        headingAr: 'الهدي النبوي العملي في كظم الغيظ وخفض الاستثارة الجسدية',
        headingEn: 'Practical Prophetic Guidance on Restraint and Physical De-Escalation',
        epistemicTag: 'S',
        bodyAr:
          'تقدم السنة النبوية الصحيحة وصايا بالغة الدقة العملية عند اشتعال الغضب: فالوصية الوجيزة لا تغضب تشير إلى إغلاق باب الاسترسال في الانفعال واتخاذ القرارات تحته، وربط القوة الحقيقية بملك النفس عند الغضب يعيد تعريف الشجاعة بعيدًا عن البطش والتهور. كما تتضمن السنة إرشادات جسدية ملموسة لخفض حرارة الاستثارة مثل تغيير وضعية الجسم من الوقوف إلى الجلوس والاضطجاع، أو الإمساك عن الكلام لحظة الفوران حتى تهدأ النبرة.\n\nوتنسجم هذه الخطوات بصورة لافتة مع ما تصفه العلوم السلوكية المعاصرة اليوم من أثر التوقف المؤقت وتهدئة الجسد في كسر تصاعد الجهاز العصبي قبل اندلاع رد فعل لا يمكن التراجع عنه.',
        bodyEn:
          'Authentic Prophetic guidance offers remarkably grounded de-escalation steps for heated moments: the concise counsel not to surrender to anger cautions against letting rage steer choices, while redefining true strength as self-command during provocation overturns impulsive bravado. Practical bodily measures—shifting posture from standing to sitting or reclining and holding speech back during peak fury—interrupt physical momentum before words turn cruel.\n\nThose classic steps harmonize noticeably with contemporary behavioral science regarding brief pauses and physical calming to break autonomic escalation before irreversible harm happens.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-004'],
      },
      {
        key: 'cognitive_and_physiological_loop',
        headingAr: 'فهم حلقة الغضب: المحفزات والأفكار الآلية واستثارة الجسد',
        headingEn: 'Understanding the Anger Loop: Triggers, Appraisals, and Arousal',
        epistemicTag: 'P',
        bodyAr:
          'ينطلق الغضب غالبًا عبر سلسلة متسارعة تبدأ بموقف مستفز أو ضغط متراكم كقلة النوم والجوع والإرهاق المهني، ثم تمر بتفسير ذهني سريع يحوّل خطأ الآخر إلى إهانة متعمدة أو مؤامرة شخصية، فتستجيب عضلات الجسد والقلب والتنفس بدفعة عالية من التوتر تهيئ للمواجهة. ويكشف التحليل المعرفي السلوكي أن رصد الإشارات المبكرة لهذا التصاعد — كشدّ الفك أو تسارع النبض أو ضيق الصوت — هو اللحظة الذهبية التي يمكن للإنسان فيها التدخل قبل فقدان السيطرة.\n\nوبموازاة ذلك يساعد فحص الدوافع العميقة على اكتشاف أن الغضب الظاهر يخفي أحيانًا مشاعر أكثر هشاشة كالخوف من الخسارة أو الإحساس بالعجز أو جرح الكرامة.',
        bodyEn:
          'Anger rarely strikes out of nowhere; it moves along a rapid sequence beginning with an immediate trigger layered onto fatigue, hunger, or background stress, followed by an instant appraisal casting another’s mistake as deliberate disrespect or hostility, sparking surge-level physiological tension. Cognitive behavioral analysis highlights early bodily cues—clenched jaws, racing pulse, tightening voice—as the golden window for intervention before composure snaps.\n\nLooking slightly beneath the surface frequently reveals that fiery anger is guarding softer, more vulnerable feelings such as fear of abandonment, helplessness, or bruised self-respect.',
        citationIds: ['REF-P-024'],
      },
      {
        key: 'practical_regulation_toolkit',
        headingAr: 'مهارات عملية لتنظيم الغضب والتعبير الحازم بلا عدوان',
        headingEn: 'Concrete Regulation Tools and Non-Aggressive Assertiveness',
        epistemicTag: 'P',
        bodyAr:
          'تبدأ الإدارة الفعالة بمهارة الانسحاب المؤقت المعلن بأدب؛ إذ يتفق الفرد مع الطرف الآخر على أخذ هدنة قصيرة من خمس عشرة إلى ثلاثين دقيقة للهدوء ثم العودة للحوار، مع تجنب الهروب الدائم أو الصمت العقابي الطويل. وخلال هذه الهدنة تساعد تمارين التنفس البطيء العميق وتبريد الوجه بالماء والمشي الهادئ في خفض وتيرة الاستثارة البيولوجية.\n\nوبعد عودة الصفاء العقلي يصبح التعبير الحازم هو البديل الراشد عن الانفجار: وصف السلوك المزعج بوضوح وتحديد الأثر الشخصي وطلب تعديل عملي محدد دون سب أو تعميم أو نبش للماضي كله.',
        bodyEn:
          'Reliable regulation starts with a respectful, stated time-out: agreeing to step back for fifteen to thirty minutes solely to cool down before returning to resolve the issue—avoiding silent stonewalling or abandonment. Slow extended exhales, splashing cool water, or taking a brief walk actively lower physiological arousal during that pause.\n\nOnce reasoning comes back online, composed assertiveness replaces explosion: naming the concrete action, explaining its real impact, and requesting a realistic change without insults, global labels, or dragging up years of old grievances.',
        citationIds: ['REF-P-024', 'REF-P-021'],
      },
      {
        key: 'violence_red_line',
        headingAr: 'خط أحمر صارم ضد العنف والإرهاب النفسي تحت أي ذريعة',
        headingEn: 'Zero Tolerance for Violence and Intimidation Under Any Excuse',
        epistemicTag: 'I',
        bodyAr:
          'لا يقبل الموقف الأخلاقي والشرعي لهذه الموسوعة أي تبرير للضرب أو التهديد أو تحطيم الممتلكات أو إهانة الزوجة أو الأبناء أو المرؤوسين بزعم فورة الغضب أو صعوبة الطبع. فالشعور بالغضب قد يقع دون اختيار، أما العدوان البدني واللفظي فهو فعل مسؤول يُحاسَب عليه صاحبه ويستلزم التوقف الفوري والاعتذار الصادق وإصلاح الضرر.\n\nوعلى الطرف المتضرر ألا يتنازل عن حقه في الأمان والكرامة بدعوى الصبر السلبي؛ بل يكون طلب الحماية والمساعدة المهنية والقانونية خطوة مشروعة تحمي الأسرة كلها من تكرار الأذى.',
        bodyEn:
          'This encyclopedia holds an uncompromising ethical boundary against striking, threatening, destroying property, or verbally degrading a spouse, child, or subordinate under the excuse of losing one’s temper. Sudden surges of anger may arrive uninvited, yet physical and verbal violence remain accountable actions requiring immediate stoppage, honest apology, and repair.\n\nNor should those subjected to recurring intimidation be urged into passive silence under the banner of patience; seeking safety alongside qualified professional or legal protection safeguards the entire household from escalating harm.',
        citationIds: ['REF-S-001', 'REF-P-021'],
      },
      {
        key: 'when_professional_help_matters',
        headingAr: 'متى يستدعي الغضب المتكرر تقييمًا نفسيًا أو طبيًا متخصصًا',
        headingEn: 'When Recurring Anger Calls for Specialist Evaluation',
        epistemicTag: 'P',
        bodyAr:
          'ينبغي التوجه إلى اختصاصي نفسي أو طبيب مرخّص حين يصبح الغضب متكررًا إلى حد يهدد الاستقرار الوظيفي أو الأسري، أو عندما تفشل محاولات الضبط الذاتي المتكررة، أو يرافقه فقدان للذاكرة لحظة النوبة أو خوف دائم لدى أفراد الأسرة. فقد تكون نوبات الهياج أحيانًا مؤشرًا ثانويًا لاكتئاب غير معالج، أو قلق مزمن، أو صدمة سابقة، أو اضطراب في النوم أو الغدة الدرقية أو تعاطي مواد منبهة.\n\nويتيح التقييم الشامل وضع خطة علاجية تحفظ سلامة الجميع وتمنح الشخص نفسه فرصة حقيقية للعيش بسكينة وتحرر من الندم المتكرر.',
        bodyEn:
          'Professional assessment is strongly warranted whenever frequent outbursts endanger work or family stability, self-directed strategies repeatedly fall short, or household members live in chronic fear. Severe irritability can also mask underlying conditions including untreated depression, chronic anxiety, unresolved trauma, sleep deprivation, thyroid or metabolic imbalance, or substance effects.\n\nComprehensive evaluation protects everyone around the person while offering genuine relief from exhausting cycles of eruption and remorse.',
        citationIds: ['REF-P-021', 'REF-P-024'],
      },
    ],
    refIds: ['REF-P-024', 'REF-P-021', 'REF-S-001', 'REF-S-002', 'REF-S-004'],
  },

  'M06.B03.C01.S01.A04': {
    articleId: 'M06.B03.C01.S01.A04',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يفصل بدقة رحيمة بين الورع الشرعي وبين الوسواس القهري والأفكار الاقتحامية ويوجه إلى العلاج المثبت علميًا.',
      importanceEn: 'Compassionately separates genuine religious conscience from OCD and intrusive thoughts while pointing to proven care.',
      scopeAr: 'طبيعة الأفكار الاقتحامية، تراث البلخي والمحاسبي وابن القيم، التعرض ومنع الاستجابة، ومتى نحتاج للطبيب النفسي.',
      scopeEn: 'Mechanics of intrusive thoughts, al-Balkhi heritage, ERP and CBT evidence, and medical care thresholds.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي النفع لمرضى الوسواس والخلط الشائع بين المرض وضعف الإيمان.',
      sizeRationaleEn: 'High-impact subtopic relieving scrupulosity stigma and guiding proper care.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'intrusive_thoughts_reality',
        headingAr: 'حقيقة الأفكار الاقتحامية والفرق بينها وبين القصد الشخصي',
        headingEn: 'Understanding Intrusive Thoughts Versus Personal Intent',
        epistemicTag: 'P',
        bodyAr:
          'تتجلى معاناة الوسواس في تدفق أفكار أو صور أو شكوك ملحة وغير مرغوبة تتسلل إلى الوعي قسرًا وتثير قلقًا شديدًا أو اشمئزازًا، وقد تتخذ طابعًا عباديًا في الطهارة والصلاة أو طابعًا أخلاقيًا أو مخاوف من التلوث والأذى. والمبدأ العلمي الحاسم الذي يرفع عبئًا ثقيلًا عن المريض هو أن ورود الفكرة القهرية لا يعبر إطلاقًا عن حقيقة رغبة الإنسان أو فساد أخلاقه أو ضعف دينه، بل يحدث التضخم غالبًا لأن صاحبها شديد الحساسية تجاه الخطأ ويقاوم الفكرة بذعر مفرط.\n\nوكلما تعامل المريض مع هذه الخواطر على أنها دليل إدانة وبذل جهدًا محمومًا لطردها أو التحقق منها، ازدادت قوة إلحاحها واشتعلت حلقة الاستنزاف اليومي.',
        bodyEn:
          'Obsessive-compulsive distress centers on unwanted, repetitive thoughts, images, or doubts that barge into awareness against a person’s wishes and ignite intense anxiety or disgust—often clustering around ritual purity, prayer, moral guilt, contamination, or feared harm. One pivotal clinical truth brings immediate relief: an intrusive thought does not reveal hidden desire, moral decay, or weak faith. Such intrusions cling most fiercely precisely when conscientious individuals treat them as alarming verdicts and fight desperately to banish or neutralize them.\n\nThe harder a sufferer strains to erase the thought or achieve absolute certainty, the louder and stickier the cycle becomes.',
        citationIds: ['REF-P-023', 'REF-P-024'],
      },
      {
        key: 'classical_islamic_heritage',
        headingAr: 'وعي التراث الإسلامي المبكر بتمييز الوسوسة المرضية عن التكليف',
        headingEn: 'Early Islamic Heritage Distinguishing Obsessional Illness from Duty',
        epistemicTag: 'T',
        bodyAr:
          'سبق التراث الإسلامي قرونًا طويلة في رصد هذه الظاهرة وتحرير المبتلين بها من اللوم الشرعي؛ ففصّل أبو زيد البلخي في مصالح الأبدان والأنفس الأعراض الوسواسية بوصفها عارضًا نفسيًا له جذور ذهنية ومزاجية يحتاج إلى رفق وتدخل علاجي، وبيّن الفقهاء والمحققون قاعدة أن ما يستحكم من شكوك مرضية في الوضوء أو الصلاة أو العقيدة لا يثبت به إثم بل يُؤمر صاحبه بالإعراض عنها والبناء على اليقين واليسر.\n\nويمنح هذا التراث المريض سندًا أخلاقيًا رفيعًا يؤكد له أن رحمة الشريعة تقف إلى جانب تعافيه، ولا تكلّفه إعادة العبادة عشر مرات أو عذاب الضمير على خواطر لا يملك منعها.',
        bodyEn:
          'Islamic scholarship recognized obsessional distress centuries before modern manuals: Abu Zayd al-Balkhi documented obsessional complaints as genuine psychological afflictions meriting gentle care rather than reproach, and classical jurists consistently relieved distressed believers from rigid doubt—directing them to ignore compulsive repetition around ablution or prayer and rest upon practical certainty.\n\nRecovering this humane heritage reassures sufferers that authentic religious mercy supports their healing rather than demanding endless prayer restarts or self-torment over involuntary thoughts.',
        citationIds: ['REF-T-002'],
      },
      {
        key: 'scrupulosity_vs_piety',
        headingAr: 'الفصل الدقيق بين الورع الواعي وبين الوسواس القهري الديني',
        headingEn: 'Separating Healthy Conscience from Religious Scrupulosity',
        epistemicTag: 'I',
        bodyAr:
          'الورع الحقيقي يثمر طمأنينة واتزانًا وتيسيرًا على النفس والناس ويزيد المحبة والعمل الصالح، بينما ينتج الوسواس القهري الديني توترًا خانقًا واستنزافًا للوقت وعجزًا عن الخشوع وشكًا مزمنًا لا يهدأ مهما كرّر الشخص الفعل أو سأل المفتين. ومن العلامات الفارقة لجوء المصاب إلى طلب الطمأنة المتكررة يوميًا حول المسألة نفسها؛ فالإجابة تُريحه دقائق معدودة ثم يعود السؤال بصيغة جديدة أشد إلحاحًا.\n\nولهذا يتحتم على الموجهين والمفتين الحذر من إغراق صاحب الوسواس بتفاصيل فقهية دقيقة تزيد حلقة الشك، وتوجيهه بلطف إلى الرخص والتيسير والعلاج السلوكي المختص.',
        bodyEn:
          'Healthy moral conscience brings steadiness, proportion, mercy, and constructive action; religious scrupulosity breeds relentless dread, wasted hours, fractured concentration, and doubts that refuse to settle no matter how often rituals are repeated or scholars consulted. A hallmark warning sign is repetitive reassurance-seeking over the same question—yielding minutes of relief before a fresh variation of doubt resurfaces.\n\nClergy and counselors therefore help most by refraining from feeding endless legalistic fine-tuning and guiding the sufferer gently toward compassionate simplicity and specialized behavioral care.',
        citationIds: ['REF-T-002', 'REF-P-023'],
      },
      {
        key: 'erp_and_cbt_protocol',
        headingAr: 'العلاج المبني على الدليل: التعرض ومنع الاستجابة وإعادة البناء',
        headingEn: 'Evidence-Based Recovery: ERP and Cognitive Approaches',
        epistemicTag: 'P',
        bodyAr:
          'يُعد العلاج المعرفي السلوكي المدعوم بتقنية التعرض التدريجي ومنع الاستجابة خط العلاج النفسي الأول والأقوى فعالية للوسواس القهري وفق الإرشادات السريرية المعتمدة. وتقوم فكرته على تدريب الدماغ تدريجيًا — وبإشراف مختص وتدرّج إنساني — على السماح للفكرة أو الشك بالحضور دون تنفيذ الطقس القهري كإعادة الغسل أو الفحص المتكرر أو طلب الطمأنينة الفورية.\n\nومع تكرار هذا التدريب الآمن يكتشف الجهاز العصبي بالتجربة المباشرة أن القلق ينخفض تلقائيًا دون الحاجة إلى الطقس، وأن الاحتمال المخيف لا يتحقق، فيستعيد المريض حريته ووقته بالتدريج. أما التوجيه العشوائي بمجاهدة الفكرة وطردها بقوة فغالبًا ما يزيدها عنادًا.',
        bodyEn:
          'Clinical guidelines consistently identify cognitive behavioral therapy featuring graded exposure and response prevention as the first-line psychological intervention for obsessive-compulsive disorder. Under trained guidance, patients practice allowing distressing doubts to sit briefly without performing the neutralizing ritual—whether repeated washing, checking, praying again, or chasing reassurance.\n\nThrough repeated, paced experience, the nervous system learns directly that anxiety subsides naturally without rituals and feared catastrophes do not follow, gradually returning time and freedom. By contrast, straining aggressively to force intrusive thoughts out of mind almost always amplifies them.',
        citationIds: ['REF-P-023', 'REF-P-024'],
      },
      {
        key: 'medical_role_and_medication',
        headingAr: 'دور الطبيب النفسي والعلاج الدوائي في الحالات المتوسطة والشديدة',
        headingEn: 'Role of Psychiatry and Medication in Moderate to Severe OCD',
        epistemicTag: 'P',
        bodyAr:
          'في الحالات التي تستهلك فيها الوساوس ساعات طويلة يوميًا أو تعوق العمل والدراسة أو تصاحبها علامات اكتئاب وإرهاق شديد، يصبح التقييم لدى طبيب نفسي مرخّص خطوة حكيمة وضرورية. فقد يُوصي الطبيب بأدوية منظمة للناقلات العصبية تُسهم في خفض ضجيج الإلحاح القهري وشدة القلق، مما يمهّد الطريق أمام المريض للاستفادة الفعلية من جلسات العلاج السلوكي.\n\nويُتخذ القرار الدوائي دائمًا بموافقة مستنيرة وشرح واضح للجرعات والآثار الجانبية والمدة المتوقعة دون إيقاف مفاجئ أو تعديل ذاتي، ولا يُعد تناول الدواء بأي حال ضعفًا في الصبر أو التوكل.',
        bodyEn:
          'Whenever compulsions consume hours each day, derail study or livelihood, or run alongside severe exhaustion and depression, consulting a licensed psychiatrist is a wise, protective step. Targeted physician-prescribed medications help quiet the neurobiological urgency of obsessive loops, often creating enough breathing room for patients to engage effectively in behavioral therapy.\n\nMedication decisions proceed through transparent informed consent covering dosing, timelines, and possible side effects, with no abrupt self-discontinuation—and accepting medical care never reflects weakness in patience or faith.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'family_response_without_enabling',
        headingAr: 'كيف تتعامل الأسرة مع المصاب دون إرهاق أو تغذية الطقوس',
        headingEn: 'Compassionate Family Support Without Reinforcing Rituals',
        epistemicTag: 'I',
        bodyAr:
          'تميل الأسرة بدافع المحبة إلى مجاراة الطقوس القهرية — كالإجابة عشرات المرات عن أسئلة الطهارة أو تنظيف البيت بطريقة استثنائية — لتخفيف توتر المصاب مؤقتًا، لكن الأبحاث تؤكد أن هذه المسايرة تغذي المرض وتوسع دائرته على المدى البعيد. وتتمثل المساندة الحكيمة في إظهار التعاطف الثابت مع ألم الشخص مع الامتناع اللطيف عن تغذية الطقس، وتشجيعه على متابعة الخطة العلاجية المعتمدة والاحتفاء بكل خطوة شجاعة يخطوها نحو التحرر.\n\nوبهذا الوعي تتحد الأسرة والطبيب والمرشد في صف واحد يحفظ للمصاب كرامته ويعيده إلى صفاء حياته وعبادته.',
        bodyEn:
          'Loving relatives often accommodate rituals—answering purity doubts twenty times or enforcing special household rules—hoping to soothe suffering in the moment, yet clinical evidence shows accommodation inadvertently strengthens the disorder over time. Wise support unites steady warmth for the person with gentle refusal to feed compulsions, cheering small courageous steps forward inside a structured treatment plan.\n\nWhen family, clinician, and trustworthy spiritual guide align around compassionate clarity, patients reclaim both everyday peace and calm, unburdened worship.',
        citationIds: ['REF-P-023', 'REF-T-002'],
      },
    ],
    refIds: ['REF-P-023', 'REF-P-024', 'REF-T-002', 'REF-P-001', 'REF-P-002'],
  },

  'M06.B03.C01.S01.A05': {
    articleId: 'M06.B03.C01.S01.A05',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يتناول آلية الخوف الصحي والقلق المرضي ويزيل الوهم القائل إن الشجاعة تعني انعدام الخوف، مع شرح التدرج العلاجي.',
      importanceEn: 'Clarifies protective fear versus disabling anxiety, dispelling myths around courage and detailing graded exposure.',
      scopeAr: 'الاستجابة الفسيولوجية، دائرة التجنب، التعرض التدريجي، التمييز عن المخاطر الواقعية، ومعايير طلب المساعدة.',
      scopeEn: 'Physiological alarm, avoidance cycle, graded facing of fear, real-danger boundaries, and referral signs.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عملي وعلمي لتجاوز القلق والمخاوف المعيقة بأمان.',
      sizeRationaleEn: 'Applied clinical subtopic supporting calm recovery from disabling fears.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'fear_protective_alarm',
        headingAr: 'الخوف جهاز إنذار فطري قد يصبح مفرط الحساسية',
        headingEn: 'Fear as an Innate Alarm That Can Become Over-Sensitive',
        epistemicTag: 'P',
        bodyAr:
          'صُممت استجابة الخوف في الإنسان لحماية حياته عند مواجهة خطر حقيقي داهم، فتسرّع ضربات القلب والتنفس وتشد العضلات لتهيئة البدن للتحرك السريع. غير أن هذا الجهاز الوقائي قد يزداد حساسية فيعطي إنذارًا قويًا أمام مواقف غير خطرة فعليًا، كالحديث أمام مجموعة، أو ركوب المصعد، أو التواجد في مكان مزدحم، أو مجرد الإحساس بنبض متسارع بعد إرهاق عابر.\n\nولا يدل فرط الاستجابة هذا على جبن أخلاقي أو خلل في الشخصية، بل يمثل خللًا في معايرة التقدير والتعلم العصبي يمكن إعادة ضبطه تدريجيًا بأساليب مدروسة تعيد الهدوء إلى الجسد والعقل.',
        bodyEn:
          'Fear evolved as an indispensable survival alarm preparing the body to react quickly when genuine danger strikes—quickening heart rate, sharpening breathing, and bracing muscles. Yet that protective system can grow over-sensitive, sounding full sirens during ordinary non-dangerous situations such as speaking before a group, entering an elevator, crossing crowded spaces, or noticing a benign rapid heartbeat after fatigue.\n\nHeightened alarm reactivity never signals cowardice or defective character; it reflects a recalibration problem in nervous-system learning that responds steadily to structured, compassionate training.',
        citationIds: ['REF-P-023', 'REF-P-001'],
      },
      {
        key: 'avoidance_trap',
        headingAr: 'كيف يغذي التجنب المؤقت دوامة الخوف المزمن',
        headingEn: 'How Short-Term Avoidance Locks Long-Term Fear in Place',
        epistemicTag: 'P',
        bodyAr:
          'أخطر ما يرسخ المخاوف غير الواقعية ليس الموقف المخيف نفسه، بل الراحة السريعة الخادعة التي يشعر بها الشخص لحظة الهروب أو التجنب. فكلما غادر الفرد المكان أو ألغى المناسبة أو احتمى بمرافق دائم خوفًا من القلق، التقط الدماغ رسالة ضمنية تقول إن الموقف كان فعلًا قاتلًا وإن النجاة تحققت فقط بفضل الانسحاب. وبهذا تتقلص مساحة حياة الإنسان عامًا بعد عام حتى يصبح أسيرًا لقائمة متزايدة من القيود.\n\nويظهر التوازن المعرفي في التفريق الصريح بين الحذر العقلي من خطر موضوعي حقيقي — وهو أمر مطلوب وحكيم — وبين التجنب القلق لمواقف آمنة يوسّع الدائرة الوهمية للخوف.',
        bodyEn:
          'What keeps irrational fear alive is rarely the feared moment itself, but the swift, deceptive relief delivered by dodging it. Each time someone leaves a safe venue, cancels an obligation, or insists on a constant safety escort, the brain absorbs an unintended lesson: the place really was lethal, and escape was the only reason disaster was avoided. Over months and years, life quietly shrinks inside widening walls.\n\nSound discernment always separates prudent caution toward genuine physical danger—which deserves full respect—from anxious avoidance of safe everyday settings that steadily magnifies fear.',
        citationIds: ['REF-P-023'],
      },
      {
        key: 'graded_exposure_principle',
        headingAr: 'مبدأ المواجهة التدريجية الآمنة وبناء الثقة الواقعية',
        headingEn: 'Graded Exposure and Rebuilding Realistic Confidence',
        epistemicTag: 'P',
        bodyAr:
          'لا تقوم الشجاعة العملية على إلقاء الشخص قسرًا في أشد موقف يرعبه، لأن الصدمة العشوائية قد تعمق الخوف، بل تعتمد على بناء سُلّم متدرج يبدأ بخطوة خفيفة تحتمل قدرًا يسيرًا من الانزعاج ويمتد بصورة منظمة نحو التحديات الأكبر. وخلال البقاء الهادئ في الخطوة المختارة دون هروب فوري يبدأ الجهاز العصبي في التعلّم التجريبي بأن الأعراض الجسدية مزعجة لكنها مؤقتة وغير مؤذية.\n\nويُستحسن ممارسة هذا التدرج مع اختصاصي نفسي مؤهل متى كانت نوبات الخوف شديدة أو تعيق التنقل والعمل، بحيث يصمم السلم بدقة ويراجع التقدم دون تعجّل أو قهر.',
        bodyEn:
          'Evidence-based courage never dumps someone harshly into their worst terror, which risks reinforcing panic. Instead, graded exposure builds a personalized ladder starting with a manageable step that stirs only modest discomfort and ascending deliberately as confidence settles. By staying calmly inside a chosen step instead of fleeing immediately, the nervous system learns firsthand that physical symptoms feel alarming yet peak and pass without catastrophe.\n\nPartnering with a licensed therapist proves especially helpful whenever intense panic restricts travel, study, or work—ensuring pacing stays respectful, steady, and effective.',
        citationIds: ['REF-P-023', 'REF-P-017'],
      },
      {
        key: 'courage_and_meaning',
        headingAr: 'معنى الشجاعة الحقيقية والسكينة الروحية أمام المجهول',
        headingEn: 'True Courage and Quiet Resilience in the Face of Uncertainty',
        epistemicTag: 'I',
        bodyAr:
          'يرسّخ الفهم الإنساني والأخلاقي المتزن حقيقة طالما غابت عن الشعارات المتكلفة: الشجاعة لا تعني خلو القلب تمامًا من الخوف، بل تعني التقدم الرشيد نحو ما ينفع الإنسان رغم وجود قدر من الرهبة. كما يسهم المعنى الروحي والذكر الهادئ والاتزان القيمي في تخفيف أوهام السيطرة الكاملة على المستقبل، فالإنسان يبذل أسبابه بوعي ثم يستقر في قبول محدودية طاقته البشرية دون يأس.\n\nولا يُستعمل هذا الخطاب القيمي أبدًا لإنكار الحاجة إلى النوم الكافي أو الفحص العضوي أو الجلسات النفسية، بل يعمل مساندًا يعطي الرحلة عمقًا وطمأنينة.',
        bodyEn:
          'Grounded moral wisdom corrects a widespread myth: genuine courage never means feeling zero fear; it means walking calmly toward worthwhile action while modest trembling remains present. Quiet spiritual grounding, measured reflection, and ethical purpose soften illusions of total control over tomorrow—encouraging sincere practical effort paired with humble peace before human limits.\n\nThat moral horizon never dismisses adequate sleep, medical rule-outs, or structured psychotherapy; it stands alongside them, lending depth and quiet steadiness to recovery.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'breathing_and_grounding',
        headingAr: 'مهارات التهدئة الجسدية السريعة أثناء ذروة الاستثارة',
        headingEn: 'Practical Grounding and Breath Regulation During Acute Spikes',
        epistemicTag: 'I',
        bodyAr:
          'عندما يتصاعد القلق فجأة يصبح إطالة الزفير الهادئ عبر التنفس البطني أداة مباشرة لتهدئة الجهاز العصبي وإعادة إشارة الأمان إلى القلب والدماغ. كما تساعد مهارات التثبيت الحسي — كتركيز الانتباه في ملامسة القدمين للأرض أو ملاحظة تفاصيل محددة في الغرفة المحيطة — على سحب الذهن من دوامة التوقعات الكارثية والعودة إلى اللحظة الواقعية الآمنة.\n\nومن المهم التنبيه إلى أن هذه الأدوات تُستخدم لتمكين الشخص من البقاء الواعي ومواصلة يومه، لا بوصفها طقسًا إلزاميًا يُشعره بأنه سيهلك إن لم يمارسه في الثانية نفسها.',
        bodyEn:
          'When alarm surges suddenly, gently lengthening exhales through relaxed breathing sends a direct calming signal back toward heart and brain. Grounding skills—feeling both feet anchored against the floor or quietly naming neutral visual details in the room—pull attention out of spiraling worst-case forecasts into the safe physical present.\n\nCrucially, these techniques help a person stay steady and continue living rather than turning into frantic safety rituals that reinforce the false belief that ordinary anxiety is fatal.',
        citationIds: ['REF-I-001', 'REF-P-023'],
      },
      {
        key: 'medical_ruleouts_and_care',
        headingAr: 'استبعاد الأسباب العضوية ومتى يتوجب التقييم الطبي النفسي',
        headingEn: 'Medical Rule-Outs and Thresholds for Clinical Care',
        epistemicTag: 'P',
        bodyAr:
          'قبل حصر نوبات الخفقان المفاجئ أو ضيق التنفس والدوخة في إطار القلق النفسي، توصي الممارسة السريرية السليمة بإجراء تقييم طبي يستبعد الأسباب العضوية المشابهة كاضطرابات القلب أو الغدة الدرقية أو فقر الدم أو آثار بعض المنبهات والأدوية. ومتى تأكدت السلامة العضوية وبقيت نوبات الهلع أو المخاوف المعيقة تتكرر وتحدّ من العمل والعلاقات أو تجبر الشخص على ملازمة المنزل، يصبح التدخل المتخصص بالعلاج المعرفي السلوكي مع إمكانية العلاج الدوائي عند اللزوم طريقًا موثوقًا لاستعادة الاتزان.\n\nوتظل المبادرة المبكرة بالعلاج أفضل بكثير من الانتظار الطويل حتى تتعمق دوائر التجنب والإرهاق.',
        bodyEn:
          'Before assuming sudden palpitations, chest tightness, dizziness, or breathlessness reflect purely psychological panic, sound clinical practice advises medical evaluation to rule out somatic mimics such as cardiac issues, thyroid imbalance, anemia, or stimulant and medication effects. Once organic causes are addressed and recurring panic or phobias continue restricting travel, work, or relationships, structured cognitive behavioral care—paired with physician-managed medication when warranted—offers dependable relief.\n\nSeeking assessment early prevents avoidance habits from hardening over years and restores ordinary freedom far sooner.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
    ],
    refIds: ['REF-P-023', 'REF-P-001', 'REF-P-017', 'REF-I-001', 'REF-P-002'],
  },
};
