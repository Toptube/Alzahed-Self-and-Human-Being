import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B04 (Part B: A06–A09)
 * Family Dialogue, Discipline & Limits, Character Building at Home, Autonomy & Duty.
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع مراعاة الرحمة والعدل والكرامة الإنسانية وحماية الأطفال دون تبرير القسوة أو الأذى.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, centering children’s safety, mercy, fairness, and dignity without ever excusing abuse or harsh coercion.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو التربوية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and parenting specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M07_B04_B: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B04.C01.S01.A06': {
    articleId: 'M07.B04.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجعل الحوار الأسري المفتوح أداة وقائية يومية تبني ثقة الأطفال وتحميهم من الكتمان والوقوع في المخاطر.',
      importanceEn: 'Cultivates open family dialogue as daily protection shielding children from fearful secrecy and external harm.',
      scopeAr: 'الإنصات دون استجواب، الأسئلة المفتوحة المناسبة للعمر، الاعتراف بالأخطاء، ومشاركة القصص والقيم.',
      scopeEn: 'Listening without interrogation, open-ended questions, safe error repair, and shared family stories.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل مهاري تطبيقي لتقوية التواصل الآمن بين الوالدين والأطفال.',
      sizeRationaleEn: 'Applied family communication subtopic fostering trust and openness.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'dialogue_builds_trust_channel',
        headingAr: 'الحوار المبكر يبني قناة أمان تعتصم بها الأسرة وقت الأزمات',
        headingEn: 'Early Dialogue Builds the Trusted Channel Needed in Hard Times',
        epistemicTag: 'P',
        bodyAr:
          'يتمنى كثير من الآباء أن يبوح لهم أبناؤهم بكل ما يقلقهم أو يتعرضون له من ضغوط في المدرسة أو عبر الإنترنت عند سن المراهقة، غير أن هذا الانفتاح لا ينبت فجأة حين تقع الأزمة؛ بل يُزرَع في سنوات الطفولة عبر مئات المحادثات اليومية البسيطة التي يختبر فيها الطفل أن كلامه مسموع ومحترم دون سخرية أو غضب مفاجئ.\n\nوحين يطمئن الصغير إلى أن الخطأ يُعالج بالحوار والتصحيح الهادئ لا بالفضيحة والضرب، يصبح والداه أول ملجأ يقصده عند الخوف أو الحيرة.',
        bodyEn:
          'Parents naturally hope teenagers will confide troubles from school or online life—yet openness never sprouts overnight during a crisis. It takes root throughout childhood across hundreds of small conversations teaching children their voice earns calm attention rather than ridicule or instant fury.\n\nWhen kids learn missteps draw steady repair instead of humiliation, parents stay the first safe harbor whenever real trouble hits.',
        citationIds: ['REF-P-014', 'REF-P-038'],
      },
      {
        key: 'open_questions_not_interrogation',
        headingAr: 'الأسئلة المفتوحة اللطيفة بديلًا عن التحقيق الروتيني الممل',
        headingEn: 'Warm Open Questions Instead of Stiff Daily Interrogation',
        epistemicTag: 'I',
        bodyAr:
          'تغلق الأسئلة الآلية القصيرة — كيف كانت المدرسة؟ بخير. هل ذاكرت؟ نعم — باب الحكي الحقيقي سريعًا. أما الأسئلة المفتوحة الهادئة فتفتح نوافذ أرحب لمشاركة التجربة والشعور: ما أمتع لحظة مررت بها اليوم؟ من جلس بجانبك وقت الغداء؟ وهل حدث موقف أزعجك أو أربكك؟ كما تساعد مشاركة الأب أو الأم لتفاصيل يومهما بلطف على تحويل الحديث إلى تبادل إنساني متكافئ لا استجوابًا من طرف واحد.',
        bodyEn:
          'Closed checklist prompts—How was school? Fine—slam conversation shut. Curious open questions unlock richer stories: What made you laugh today? Who sat beside you at lunch? Did anything feel awkward? Sharing small pieces of your own day turns talk into warm exchange rather than police questioning.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
      {
        key: 'listening_through_conflict',
        headingAr: 'صيانة نبرة الحوار الهادئ وأثرها في أمن الأطفال كما يظهر البحث',
        headingEn: 'Research Links Calm Family Dialogue Directly to Child Calm',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث غرولنيك ورايان وهارولد وسيلرز أن البيوت التي تسودها لغة التفسير والاحترام والاستماع المتبادل تُخرج أطفالًا أعلى ثقة بالنفس وتنظيمًا انفعاليًا وأقل عرضة للقلق والسلوك العدواني مقارنة بالبيوت التي تعتمد على الصراخ والتهديد أو الصمت العقابي.',
        bodyEn:
          'Research from Grolnick, Ryan, Harold, and Sellers connects respectful explanatory family talk directly with stronger self-regulation and lower anxiety compared with shouting, threats, or icy silence.',
        citationIds: ['REF-P-038', 'REF-P-034'],
      },
      {
        key: 'quranic_gentle_counsel',
        headingAr: 'أسلوب الموعظة الرقيقة والقول الكريم في القرآن الكريم',
        headingEn: 'Gentle Counsel and Warmth in Quranic Dialogue',
        epistemicTag: 'Q',
        bodyAr:
          'يُبرز القرآن الكريم نموذج الحوار الأبوي الرقيق في وصايا لقمان لابنه، حيث تسبق كلمة المحبة والشفقة يا بني كل نصيحة أخلاقية أو تربوية، مما يشعر المتلقي بأنه محل حب وعناية لا محل اتهام. ويؤكد هذا الأسلوب الرفيع أن رقة المدخل تُعدّ شرطًا نفسيًا جوهريًا لوصول القيمة إلى القلب.',
        bodyEn:
          'The Quran illustrates tender parental counsel through Luqman’s address—opening guidance with affection before setting moral expectations—reminding families that warmth prepares the heart to receive truth.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'safe_reaction_to_bad_news',
        headingAr: 'ضبط رد الفعل الأول عند اعتراف الطفل بخطأ أو مخالفة',
        headingEn: 'Mastering Your First Reaction When a Child Confesses a Mistake',
        epistemicTag: 'I',
        bodyAr:
          'أخطر لحظة تحسم صراحة الطفل في السنوات التالية هي الدقائق الثلاث التي تعقب اعترافه بخطأ؛ فإن قوبل بقول شكرًا أنك أخبرتني بصدق والآن لنصلح الأمر معًا، يتعلم الصدق والشجاعة. أما إذا قوبل بانهيار وغضب وعقاب قاسٍ فستكون رسالته الواضحة في المرة القادمة: الكذب والإخفاء أكثر أمانًا.',
        bodyEn:
          'The three minutes right after a child admits a slip decide future honesty. Responding with gratitude for truth before calmly repairing the problem deepens courage; exploding guarantees better hiding next time.',
        citationIds: ['REF-I-001', 'REF-P-038'],
      },
      {
        key: 'family_table_and_screen_free',
        headingAr: 'حماية طقوس بسيطة يومية يزدهر فيها الحديث التلقائي',
        headingEn: 'Protecting Simple Screen-Free Anchors for Everyday Talk',
        epistemicTag: 'I',
        bodyAr:
          'يساعد اجتماع الأسرة حول وجبة يومية بلا هواتف، أو جلسة قصيرة قبل النوم، أو نزهة مشي أسبوعية على توليد أحاديث عفوية غنية قد لا تظهر أبدًا في الاجتماعات الرسمية الثقيلة. فالأطفال ينفتحون كثيرًا حين يشعرون بالاسترخاء وهم يلعبون أو يتحركون بجانب والديهم.',
        bodyEn:
          'Screen-free dinners, bedtime chats, or unhurried walks spark honest openness children seldom risk inside stiff sit-down meetings—relaxed side-by-side moments naturally loosen hesitation.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
      {
        key: 'welcoming_hard_questions',
        headingAr: 'الترحيب بأسئلة الطفل الفكرية والإيمانية والاجتماعية الصعبة',
        headingEn: 'Welcoming Curious Big Questions Without Alarm or Shaming',
        epistemicTag: 'I',
        bodyAr:
          'حين يطرح الصغير سؤالًا كبيرًا أو محرجًا حول الحياة أو الموت أو الدين أو ما سمعه في المدرسة، يبقى الهدوء والصدق والإقرار أحيانًا بجملة لا أعرف الآن وسنبحث عنها معًا أمتن وأكثر أمانًا من الزجر أو الإجابات المرتبكة.',
        bodyEn:
          'Meeting curious questions about life, faith, or school talk with calm honesty—and comfortably saying I’ll look that up with you—keeps inquiry anchored safely at home rather than pushed toward strangers.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    refIds: ['REF-P-014', 'REF-P-038', 'REF-I-001', 'REF-P-034', 'REF-Q-001'],
  },

  'M07.B04.C01.S01.A07': {
    articleId: 'M07.B04.C01.S01.A07',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم معالم التوجيه والحزم الرحيم ويرفض بحسم تام العقاب البدني والإهانة استنادًا إلى الدليل العلمي والهدي النبوي.',
      importanceEn: 'Replaces physical punishment and humiliation with calm, clear discipline rooted in empirical evidence and Prophetic mercy.',
      scopeAr: 'مراجعات غرشوف ونورمان، الهدي النبوي في عدم الضرب، العواقب الطبيعية والمنطقية، وتفادي التصعيد عند غضب الوالدين.',
      scopeEn: 'Gershoff and Norman meta-analyses, Prophetic restraint from striking, logical consequences, and parent self-regulation.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية لحماية الأطفال من العقاب المؤذي وإرشاد الآباء لبدائل فعالة.',
      sizeRationaleEn: 'High-sensitivity subtopic protecting children through constructive discipline.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'discipline_teaches_not_hurts',
        headingAr: 'التأديب الحقيقي يعني التعليم والتهذيب لا الإيلام والانتقام',
        headingEn: 'True Discipline Teaches Wisdom Rather Than Inflicting Pain',
        epistemicTag: 'I',
        bodyAr:
          'يُخلَط كثيرًا بين «الحدود والحزم التربوي» وبين «العقاب المؤذي والصراخ والضرب»، فالبعض يظن أنه إن لم يضرب الطفل فقد تركه فوضويًا بلا تربية. والحقيقة التربوية والنفسية أن التأديب بمعناه الأصيل يهدف إلى تعليم الطفل ضبط النفس واحترام حقوق الآخرين وفهم نتائج أفعاله، لا إلى تفريغ غضب الكبار أو إذلال جسده وكرامته.\n\nفالأطفال يحتاجون فعلًا إلى قواعد واضحة وثابتة تحميهم وتوجّههم، لكنهم يحتاجونها مقترنة بالسكينة والاحترام لا بالرهبة والعنف.',
        bodyEn:
          'People frequently confuse firm limits with harsh punishment, assuming abstaining from hitting invites chaos. True discipline exists to teach self-command, accountability, and respect for others—never to discharge adult rage or humiliate a small body.\n\nChildren genuinely thrive on clear, steady boundaries—delivered with calm dignity rather than fear or pain.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'gershoff_norman_evidence',
        headingAr: 'الدليل التلوي الصريح حول أضرار الضرب والإيذاء على نمو الطفل',
        headingEn: 'Clear Meta-Analytic Evidence Against Spanking and Physical Harm',
        epistemicTag: 'P',
        bodyAr:
          'أكدت المراجعة التلوية الكبرى لإليزابيث غرشوف وأندرو غروغان-كيلور — التي غطت عقودًا من الأبحاث وعشرات الآلاف من الأطفال — أن الضرب العقابي لا يثمر انضباطًا داخليًا أفضل بل يرتبط بزيادة العدوانية والسلوك المعادي للمجتمع ومشكلات الصحة النفسية وتدهور العلاقة مع الوالدين وزيادة احتمال التطور نحو الإساءة البدنية الأشد. وتتقاطع هذه النتائج بوضوح مع مراجعة روزانا نورمان وزملائها حول المخاطر طويلة المدى للإساءة الجسدية والعاطفية على صحة الإنسان في الرشد.',
        bodyEn:
          'Elizabeth Gershoff and Andrew Grogan-Kaylor’s landmark meta-analysis spanning decades of research demonstrates that spanking fails to produce better lasting behavior and instead links consistently with higher aggression, defiance, mental health risk, strained parent-child ties, and escalation toward harsher physical abuse. Norman and colleagues’ review underscores the enduring adult health toll of childhood physical and emotional maltreatment.',
        citationIds: ['REF-P-036', 'REF-P-037'],
      },
      {
        key: 'prophetic_restraint_model',
        headingAr: 'رحمة السنة النبوية الصحيحة: نموذج تربوي خالٍ من الضرب والإهانة',
        headingEn: 'Prophetic Example: Gentle Moral Guidance Without Striking',
        epistemicTag: 'S',
        bodyAr:
          'يحفظ الصحيح من السنة النبوية شهادة أنس بن مالك الذي خدم النبي عشر سنوات كاملة ولم يُزجَر بلفظة قاسية ولا لوم مهين، فضلًا عن عدم ضرب النبي طفلًا أو امرأة أو خادمًا بيده قط. كما تؤكد مقاصد حفظ النفس والكرامة والعقل أن إيذاء الطفل أو إذلاله باسم التربية يتصادم مباشرةً مع روح الرحمة والقدوة الحسنة التي تقوم عليها الرسالة الأخلاقية.\n\nوتظل هذه السيرة العملية حجة بالغة الدلالة تمنع أي تبرير ديني أو عرفي للبطش بالأطفال.',
        bodyEn:
          'Authentic Prophetic biography preserves Anas ibn Malik’s moving testimony of ten childhood years spent in gentle service without harsh rebukes—and that the Prophet never struck a child, woman, or servant. Core moral mandates protecting life and dignity leave zero justification for hurting children in religion’s name.',
        citationIds: ['REF-S-002', 'REF-T-009'],
      },
      {
        key: 'logical_natural_consequences',
        headingAr: 'البدائل الفعالة: العواقب الطبيعية والمنطقية المتناسبة مع الخطأ',
        headingEn: 'Effective Alternatives: Natural and Logical Consequences',
        epistemicTag: 'I',
        bodyAr:
          'يتعلم الطفل المسؤولية بأسرع وأهدأ صورة حين ترتبط نتيجة الخطأ بالفعل نفسه وبهدوء دون تشفي أو صراخ: من سكب الماء يشارك في تجفيفه، ومن أساء استعمال اللعبة تُحفَظ مؤقتًا حتى يعود مستعدًا للالتزام، ومن أهان أخاه يصلح الخطأ باعتذار ومبادرة لطيفة. هذه العواقب المنطقية تُعلّم التفكير والسببية بدل تعليم الخوف أو الكذب لتفادي العقوبة.',
        bodyEn:
          'Kids absorb accountability far faster through calm, related consequences than pain: spilled water gets wiped together, misused toys rest briefly until calm returns, hurt feelings call for honest repair. Logical consequences cultivate cause-and-effect thinking rather than sneaky avoidance.',
        citationIds: ['REF-I-001', 'REF-P-036'],
      },
      {
        key: 'parents_regulating_own_anger',
        headingAr: 'ضبط غضب الوالدين أول خطوة قبل محاسبة الطفل على خطئه',
        headingEn: 'Regulating Adult Anger First Before Guiding the Child',
        epistemicTag: 'E',
        bodyAr:
          'تقع معظم التجاوزات العقابية حين يتعب الوالد أو يغضب من ضغوط العمل والمال فيصبّ توتره على أضعف شخص في الغرفة. ومن الحكمة العملية أخذ هدنة صغيرة لدقيقتين للتنفس العميق وتبريد النبرة قبل التحدث مع الطفل؛ فالحزم الصامت الواضح أعمق أثرًا بكثير من الصراخ الهستيري الذي يربك الطفل ويفقد الوالد هيبته.',
        bodyEn:
          'Most harsh punishments erupt when exhausted adults dump outside stress onto the smallest person in the room. Taking ninety seconds to steady breathing before correcting preserves real calm authority and shields children from fear.',
        citationIds: ['REF-E-003', 'REF-I-001'],
      },
      {
        key: 'prevention_over_punishment',
        headingAr: 'الوقاية عبر الروتين الواضح ومدح السلوك الإيجابي مبكرًا',
        headingEn: 'Prevention Through Clear Routines and Positive Notice',
        epistemicTag: 'I',
        bodyAr:
          'تنخفض الحاجة إلى العقاب والتصحيح كثيرًا حين تُنظَّم حياة الطفل بروتين متوقع للنوم والأكل واللعب، وحين ينبه قبل تغيير النشاط بخمس دقائق، وحين يلاحظ الوالدان سلوكياته الهادئة واللطيفة فيمدحانها بوضوح بدل اقتصار الانتباه على لحظات الخطأ وحدها.',
        bodyEn:
          'Steady sleep, meals, five-minute transition warnings, and noticing kind choices before mischief erupts eliminate a huge share of daily battles.',
        citationIds: ['REF-I-001', 'REF-P-036'],
      },
      {
        key: 'never_hitting_and_seeking_help',
        headingAr: 'إصلاح المسار وطلب الدعم التربوي والنفسي عند تكرار الانفجار',
        headingEn: 'Repairing Course and Seeking Support When Temper Feels Unmanageable',
        epistemicTag: 'P',
        bodyAr:
          'إذا شعر الأب أو الأم أن أعصابهما تنهار باستمرار وأن اللجوء للضرب أو الصراخ يتكرر رغم الندم، فإن طلب استشارة تربوية أو دعم نفسي للتعامل مع الاحتراق والإرهاق خطوة شجاعة تنقذ الأطفال وتحمي مستقبل العلاقة الأسرية كلها.',
        bodyEn:
          'Whenever exhausted parents find themselves losing control and swinging toward yelling or hitting despite deep remorse, seeking parenting coaching or mental health support bravely protects both children and family bonds.',
        citationIds: ['REF-P-037', 'REF-E-003'],
      },
    ],
    refIds: ['REF-I-001', 'REF-T-009', 'REF-P-036', 'REF-P-037', 'REF-S-002', 'REF-E-003'],
  },

  'M07.B04.C01.S01.A08': {
    articleId: 'M07.B04.C01.S01.A08',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يربط بناء الشخصية بالقدوة الحية وتكوين العادات الأخلاقية لا بالتلقين النظري المجرد.',
      importanceEn: 'Grounds character building at home in living example and daily habit rather than abstract lecturing.',
      scopeAr: 'موروث ابن مسكويه، أساليب غرولنيك ورايان، غرس الصدق والرحمة والشجاعة، وإصلاح الخطأ دون إذلال.',
      scopeEn: 'Ibn Miskawayh character ethics, Grolnick & Ryan internalization, daily habits, and honest repair.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تربوي وتأصيلي لصياغة الضمير الحي والأخلاق المتزنة.',
      sizeRationaleEn: 'Character-formation subtopic integrating heritage and modern evidence.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'character_caught_not_lectured',
        headingAr: 'الشخصية تُغرس بالقدوة اليومية والعادة أكثر من المحاضرات',
        headingEn: 'Character Is Caught in Everyday Living Far More Than Lectures',
        epistemicTag: 'I',
        bodyAr:
          'يتشكل ضمير الطفل وأخلاقه اليومية عبر ملاحظته الدقيقة لسلوك والديه في المواقف العادية غير المصطنعة: كيف يتكلمان مع عامل التوصيل، وهل يفيان بالوعد، وهل يعترفان بالخطأ دون كذب، وكيف يتصرفان عند ضغط المال أو تعارض المصالح. ومن ثم فإن التناقض بين الموعظة النظرية والفعل الفعلي يعلم الطفل النفاق المبكر بينما تصقل القدوة الصادقة شخصية راسخة ونقية.\n\nفبناء الشخصية ليس حصة إلقاء أسبوعية، بل مناخ أخلاقي حي يتنفسه الطفل في تفاصيل البيت كله.',
        bodyEn:
          'Children absorb character from watching unguarded moments: how parents speak to delivery workers, keep quiet promises, admit mistakes honestly, or handle tight budgets. Gaps between speeches and habits quickly breed cynicism, whereas sincere living example quietly builds steady integrity.\n\nCharacter grows inside the moral climate of ordinary home life rather than weekly sermons.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'classical_habit_formation',
        headingAr: 'التربية بالتدرج وتكوين العادات عند ابن مسكويه والتراث الأخلاقي',
        headingEn: 'Gradual Habit Formation in Ibn Miskawayh’s Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يؤكد ابن مسكويه في تهذيب الأخلاق أن الفضيلة ليست فكرة نظرية تُحفَظ باللسان، بل ملكة راسخة تتكوّن بتكرار الأفعال الكريمة وتدرج النفس في الصبر والصدق والإنصاف والرحمة داخل بيئة تحبب الخير وتنفر من الأذى دون قهر. وينبه التراث كذلك إلى أن التهذيب يراعي طبيعة الطفل وعمره فيبدأ بالمهام اليسيرة ويتسع مع نمو الوعي والعقل.',
        bodyEn:
          'In Tahdhib al-Akhlaq, Ibn Miskawayh taught that virtue settles into durable character through gentle repeated practice of truthfulness, fairness, patience, and kindness inside a welcoming environment—never harsh compulsion. Classical pedagogy matches practice patiently to age and temperament.',
        citationIds: ['REF-T-003', 'REF-P-017'],
      },
      {
        key: 'internalizing_values_research',
        headingAr: 'تحويل القيم الخارجية إلى ضمير داخلي في أبحاث غرولنيك ورايان',
        headingEn: 'Internalizing Values Without Fear in Grolnick and Ryan’s Research',
        epistemicTag: 'P',
        bodyAr:
          'تكشف دراسات غرولنيك ورايان أن الأطفال يتبنون القيم الأسرية عن قناعة داخلية حين يفهمون المعنى الأخلاقي خلف القاعدة — لا نؤذي الناس لأن الأذى يؤلمهم ويفسد ثقتنا — وحين تُصان كرامتهم واستقلاليتهم أثناء التوجيه. أما الفرض القسري القائم على العقاب وحده فيصنع طاعة خارجية تختفي بمجرد غياب الرقيب.',
        bodyEn:
          'Grolnick and Ryan’s work shows children internalize core ethics deeply when adults explain humane reasons—we keep promises because trust matters—inside warm autonomy-supportive bonds. Fear alone produces brittle compliance vanishing the instant supervision leaves.',
        citationIds: ['REF-P-038'],
      },
      {
        key: 'quranic_moral_horizon',
        headingAr: 'الربط القرآني بين الصدق والرحمة والعدل وبناء الإنسان الكريم',
        headingEn: 'Quranic Anchoring of Truth, Mercy, and Justice in Formation',
        epistemicTag: 'Q',
        bodyAr:
          'يدمج الخطاب القرآني الإيمان العميق بسلوك يومي ملموس قوامه الصدق وحفظ الأمانة وبر الوالدين والإنصاف وإغاثة الضعيف والتواضع. ويسهم عرض هذه القيم للطفل بلغة الرحمة والجمال والقدوة العملية في صناعة علاقة محبة صادقة بين ضميره وبين الخير.',
        bodyEn:
          'Quranic teaching weaves faith seamlessly into concrete mercy, fairness, honesty, humility, and care for the vulnerable. Presenting values through warmth and beauty nurtures sincere love for goodness rather than fearful obligation.',
        citationIds: ['REF-Q-001', 'REF-T-003'],
      },
      {
        key: 'cultivating_empathy_and_service',
        headingAr: 'تدريب الطفل عمليًا على التعاطف وخدمة الآخرين دون استعلاء',
        headingEn: 'Practicing Empathy and Humble Service in Real Life',
        epistemicTag: 'I',
        bodyAr:
          'يتعزز التعاطف حين ينخرط الطفل في أعمال خير ملموسة تناسب سنه: كترتيب ألعاب للتبرع بها، أو زيارة قريب مسن، أو مساعدة جار، أو المشاركة في تنظيف محيط الحديقة والمدرسة. هذه الخبرات الواقعية توسّع قلبه فوق الأنانية الضيقة وتغرس فيه لذة النفع والكرامة.',
        bodyEn:
          'Empathy expands through concrete hands-on service—donating outgrown toys, visiting older relatives, helping neighbors, tidying shared spaces—lifting kids naturally beyond narrow self-focus.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'integrity_around_mistakes',
        headingAr: 'الشجاعة في الاعتراف بالخطأ بوصفها حجر زاوية لبناء الشخصية',
        headingEn: 'Honest Ownership of Mistakes as Cornerstone of Strength',
        epistemicTag: 'I',
        bodyAr:
          'تعلم الشخصية القوية أن الشرف لا يقوم على ادّعاء العصمة، بل على شجاعة الاعتراف بالزلة وإصلاحها بتواضع. وحين يسمع الطفل والديه يقولان أعتذر لقد أخطأت، يكتسب درسًا نادرًا يجعل التطور الشخصي ميسورًا وبلا مكابرة.',
        bodyEn:
          'Real strength rests not on claiming flawlessness but on owning missteps humbly and making amends. Hearing a parent apologize plainly hands a child lifelong freedom to grow.',
        citationIds: ['REF-I-001', 'REF-P-038'],
      },
      {
        key: 'balanced_character_outcome',
        headingAr: 'الجمع بين اللطف والصلابة: شخصية لا تُقهر ولا تظلم',
        headingEn: 'Uniting Kindness and Backbone: Neither Harsh Nor Fragile',
        epistemicTag: 'I',
        bodyAr:
          'تثمر هذه التربية المتزنة إنسانًا ناعم القلب تجاه الضعيف وصلبًا عند حدود الحق والكرامة: يحترم الآخرين، ويدافع عن نفسه بلباقة، ويختار الخير عن بصيرة داخلية لا تحت سوط الخوف أو إرضاء المظاهر.',
        bodyEn:
          'Balanced upbringing nurtures a person both tender toward vulnerability and steady beside fairness—respectful, dignified, and guided by inner conscience rather than fear or show.',
        citationIds: ['REF-T-003', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-017', 'REF-T-003', 'REF-P-038', 'REF-Q-001'],
  },

  'M07.B04.C01.S01.A09': {
    articleId: 'M07.B04.C01.S01.A09',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يربي الطفل بالتدرج على الاستقلال العملي وتحمّل المسؤولية دون حماية زائدة تعيقه أو إلقاء عبء فوق طاقته.',
      importanceEn: 'Cultivates gradual autonomy and responsibility in children free of overprotection or premature overload.',
      scopeAr: 'مخاطر الحماية المفرطة، دعم الاستقلال عند غرولنيك ورايان، سُلّم المسؤوليات اليومية، وتقويم التعثر بلطف.',
      scopeEn: 'Limits of overprotection, Grolnick & Ryan scaffolding, age-matched chores, and graceful learning from slips.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل ختامي تطبيقي لكتاب تربية الأطفال داخل الأسرة في المجلد السابع.',
      sizeRationaleEn: 'Closing applied subtopic completing M07.B04.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'balanced_autonomy_goal',
        headingAr: 'غاية التربية الصحيحة إعداد إنسان مستقل ونافع لا تابع قلق',
        headingEn: 'Raising Capable, Accountable Humans Rather Than Anxious Dependents',
        epistemicTag: 'P',
        bodyAr:
          'يتحرك الوالدان بحب غامر لحماية طفلهما، لكن الإفراط في تذليل كل عقبة صغيرة والقيام بواجباته نيابة عنه — كربط الحذاء وحل الواجب وترتيب الحقيبة وحسم خلافاته البسيطة — يرسل له رسالة خفية مدمرة مفادها أنت عاجز لا تستطيع وحدك. وعلى الطرف المقابل، يدفع التكليف الفجائي بمهام كبيرة تفوق قدرات عمره الطفلَ إلى الشعور بالفشل والانسحاب.\n\nوتقوم التربية الواعية على التدرج الذكي الذي يمنح الطفل خطوة استقلال جديدة كلما أتقن السابقة.',
        bodyEn:
          'Devoted parents naturally ache to smooth every bump—yet persistently tying shoes, packing bags, rescuing homework, or fixing every playground spat whispers one corrosive message: you cannot handle life alone. Conversely, dumping oversized adult loads too early leaves children overwhelmed and discouraged.\n\nWise upbringing scaffolds autonomy steadily, adding one attainable step each time the previous skill takes root.',
        citationIds: ['REF-P-038', 'REF-P-014'],
      },
      {
        key: 'autonomy_support_science',
        headingAr: 'مبدأ التدرج في بحوث غرولنيك ورايان والمهارات التنفيذية',
        headingEn: 'Empirical Links Between Scaffolding and Self-Regulation',
        epistemicTag: 'P',
        bodyAr:
          'تثبت دراسات ويندي غرولنيك وريتشارد رايان أن الأطفال الذين يُعطَون خيارات محددة ومناسبة لعمرهم — هل تفضل بدء الواجب الآن أم بعد نصف ساعة؟ — ويشاركون في مهام عملية يومية، ينمون قدرة أقوى على التنظيم الذاتي والثقة بالكفاءة والمبادرة مقارنة بالأطفال الخاضعين لتحكم دقيق مستمر أو متروكين بلا توجيه.',
        bodyEn:
          'Grolnick and Ryan’s research confirms children given modest, age-appropriate choices and authentic tasks build markedly stronger self-regulation, felt competence, and initiative than peers either micro-managed nonstop or left without structure.',
        citationIds: ['REF-P-038', 'REF-P-013'],
      },
      {
        key: 'prophetic_trust_in_youth',
        headingAr: 'الثقة التربوية وتكليف الصغار بمسؤوليات مناسبة في السنة النبوية',
        headingEn: 'Calibrated Trust and Responsibility in Prophetic Guidance',
        epistemicTag: 'S',
        bodyAr:
          'تعكس السنة النبوية الصحيحة أسلوبًا راقيًا في إسناد المهام المناسبة لصغار السن والفتيان وتشجيع مبادراتهم ومنحهم مكانة واحترامًا في المجالس والمهام العملية، مما يغرس في قلوبهم عزة النفس والشعور بأنهم عناصر نافعة داخل المجتمع لا عبء صامت.',
        bodyEn:
          'Authentic Sunnah models assigning modest real duties to young helpers and treating them with dignity inside gatherings—fostering pride in usefulness rather than silent passivity.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'age_appropriate_ladder',
        headingAr: 'سُلّم المسؤوليات المنزلية المتدرج عبر سنوات الطفولة',
        headingEn: 'Age-Matched Everyday Responsibilities at Home',
        epistemicTag: 'I',
        bodyAr:
          'تبدأ المسؤولية بلمسات بسيطة مبهجة: يضع الصغير ألعابه في الصندوق ويناول المناديل، ثم في سنوات المدرسة يرتب سريره وحقيبته ويشارك في تجهيز الطاولة، ومع الاقتراب من المراهقة يتولى إدارة مصروفه وتنظيم وقته ومهمات منزلية منتظمة والمشاركة في خدمة الأسرة والمجتمع. هذا التدرج يبني عضلة الاعتماد على النفس بصورة طبيعية وممتعة.',
        bodyEn:
          'Ownership begins joyfully with putting blocks away and setting napkins, expands in grade school to beds, backpacks, and simple table help, and matures by pre-teen years toward managing small budgets, study schedules, and steady household upkeep.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
      {
        key: 'safe_mistakes_as_teachers',
        headingAr: 'السماح بالتعثر الصغير الآمن بوصفه معلمًا لا يُقدّر بثمن',
        headingEn: 'Allowing Small Safe Stumbles to Build Real Wisdom',
        epistemicTag: 'I',
        bodyAr:
          'حين ينسى الطفل دفتره مرة أو يضيع مصروفه الأسبوعي على لعبة رديئة في بداية الأسبوع، يكون أفضل تدخل تربوي تركه يختبر النتيجة الطبيعية الصغيرة بتعاطف دون سخرية أو إنقاذ متسرع. هذه الخسائر اليسيرة الآمنة تحميه لاحقًا من قرارات مالية وشخصية كارثية في الرشد.',
        bodyEn:
          'Allowing modest safe natural outcomes—forgetting a library book or spending weekly allowance on day one—taught with empathy instead of mockery builds judgment that prevents far costlier mistakes in adulthood.',
        citationIds: ['REF-I-001', 'REF-P-038'],
      },
      {
        key: 'protecting_against_parentification',
        headingAr: 'تحذير مهم: تجنب تحميل الطفل مسؤوليات الكبار العاطفية أو المادية',
        headingEn: 'Guardrail: Avoiding Unfair Overload or Parentification',
        epistemicTag: 'I',
        bodyAr:
          'لا يعني تشجيع المسؤولية تحويل الطفل إلى راعٍ بديل لوالديه أو مصلح لخلافاتهم الزوجية أو عامل يُحرَم من اللعب والتعليم والطفولة. فالمسؤولية التربوية دائمًا مناسبة للسن ومحدودة وتبقى معها حق الطفولة في اللهو والراحة والحماية محفوظًا بالكامل.',
        bodyEn:
          'Encouraging ownership never means pushing kids into adult caregiving, mediating marital crises, or sacrificing schooling and play. Healthy duties honor developmental limits and protect genuine childhood.',
        citationIds: ['REF-I-001', 'REF-P-013'],
      },
      {
        key: 'closing_m07_b04_horizon',
        headingAr: 'ثمرة الاستقلال المسؤول في بناء جيل واثق ونافع',
        headingEn: 'Raising Confident, Compassionate Stewards for Tomorrow',
        epistemicTag: 'S',
        bodyAr:
          'هكذا يختتم الكتاب الرابع من المجلد السابع برؤية رحيمة متماسكة: أطفال مُحتوون آمنون محبوبون بعدل، يتعلمون الحوار والانضباط بلا عنف، ويكتسبون تدريجيًا أجنحة الاستقلال والهمة ليكونوا إضافة خير لبيوتهم ومجتمعهم.',
        bodyEn:
          'Book four closes with one coherent vision: held, safe, fairly cherished children guided without violence who steadily grow sturdy wings of competence and kindness for their future homes and communities.',
        citationIds: ['REF-S-002', 'REF-P-038'],
      },
    ],
    refIds: ['REF-P-038', 'REF-P-014', 'REF-P-013', 'REF-S-001', 'REF-S-002', 'REF-I-001'],
  },
};
