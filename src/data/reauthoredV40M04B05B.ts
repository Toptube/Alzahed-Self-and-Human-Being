import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M04.B05 (Part B: A06–A08 + C02.S01.A01 + C02.S01.A02)
 * Moral & Character Education — Independence, Faith-Based Growth, Constructive Correction,
 * Mercy as Foundation, Home-School-Community Partnership.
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

export const REAUTHORED_V40_M04_B05_B: Record<string, FullArticleContent> = {
  'M04.B05.C01.S01.A06': {
    articleId: 'M04.B05.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح كيف يُربى الاستقلال المتزن الذي يجمع الاعتماد على النفس مع طلب المشورة وبر الوالدين.',
      importanceEn: 'Clarifies balanced autonomy uniting self-reliance with wise counsel and family closeness.',
      scopeAr: 'الفرق بين الاستقلال الصحي والقطيعة الفردانية، خطوات سحب الدعم التدريجي، اتخاذ القرار وحل المشكلات، وحذر الحماية المفرطة.',
      scopeEn: 'Healthy autonomy versus aloof individualism, gradual scaffolding release, decision practice, and guarding against overprotection.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي يصحح الخلط بين البر والتبعية المفرطة.',
      sizeRationaleEn: 'Focused subtopic separating honoring parents from prolonged dependency.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'independence_balanced',
        headingAr: 'الاستقلال الصحي تكامل مع الأسرة لا تمرد عليها',
        headingEn: 'Healthy Independence as Mature Connection Rather Than Rebellion',
        epistemicTag: 'I',
        bodyAr:
          'يتخوف بعض الآباء والأمهات من فكرة تنمية الاستقلال ظنًا أنهم يفقدون بها صلة الرحم أو البر أو هيبة التوجيه. وفي المقابل تصور بعض الاتجاهات المتطرفة الاستقلال بوصفه انقطاعًا كاملًا عن الأسرة واستغناءً عن كل نصيحة. والمعنى الناضج المتوازن يقف بوضوح في الوسط: الاستقلال هو قدرة الفرد المتنامية على التفكير واتخاذ القرار وتحمل التبعات والاعتماد على نفسه في شؤونه اليومية، مع احتفاظه بالاحترام والمودة والاستشارة الحكيمة دون تبعية مشلولة ولا قطيعة جافة.',
        bodyEn:
          'Parents sometimes worry that encouraging independence loosens love, respect, or closeness, while extreme individualism portrays autonomy as cold detachment needing no counsel. Mature balance holds steady ground in between: healthy independence means growing capacity to think, decide, manage daily life, and shoulder outcomes while keeping warm affection, gratitude, and wise consultation intact.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
      {
        key: 'scaffolding_release',
        headingAr: 'التحرير التدريجي للمهارة في ضوء النمو المعرفي والاجتماعي',
        headingEn: 'Gradual Release of Responsibility in Developmental Science',
        epistemicTag: 'P',
        bodyAr:
          'يتوافق مبدأ سحب الدعم التدريجي عند فيجوتسكي مع أبحاث الكفاءة الذاتية عند باندورا وتطور الإدراك عند بياجيه: نُري الطفل أولًا كيف تُنجز المهمة، ثم نؤديها معه جنبًا إلى جنب، ثم يباشرها بإشراف هادئ، وأخيرًا يتولاها مستقلًا مع بقاء باب السؤال مفتوحًا. وحين يُختزل هذا السلم بسبب الاستعجال أو الخوف المفرط من وقوع خطأ صغير، يتأخر نضج القرار ويزداد القلق عند مواجهة عالم الجامعة والعمل.',
        bodyEn:
          'Gradual scaffolding described by Vygotsky pairs cleanly with Bandura self-efficacy and Piaget maturation: demonstrate first, practice side by side, watch warmly from nearby, and step back as steadiness settles—leaving the door open for questions. Skipping that ladder out of impatience or perfectionism delays real judgment and sharpens anxiety once university or work arrives.',
        citationIds: ['REF-P-014', 'REF-P-017', 'REF-P-013'],
      },
      {
        key: 'overprotection_costs',
        headingAr: 'كلفة الحماية الزائدة في إضعاف الشجاعة والمرونة',
        headingEn: 'Hidden Cost of Overprotection on Courage and Resilience',
        epistemicTag: 'P',
        bodyAr:
          'قد تنبع الحماية المفرطة من محبة حقيقية أو خوف قديم لدى الوالدين، ولكن نتيجتها الواقعية أن يتلقى الطفل رسالة صامتة مقلقة مفادها أن العالم شديد الخطورة وأنه أضعف من مواجهته وحده. ومن ثم يشب مترددًا في أبسط قرارات حياته، وسريع الانهيار أمام الرفض أو الاختلاف أو الإحباط البسيط. ويتيح التدرج في خوض تحديات آمنة اكتشاف القدرة الذاتية وبناء مرونة تصمد أمام الحياة.',
        bodyEn:
          'Overprotection typically grows from sincere love or parental worry, yet sends a quiet distressing signal: the world is too dangerous and you are too fragile to cope. Over time children hesitate over minor choices and feel shaken by ordinary friction or disappointment. Graduated, safe challenges restore belief in personal strength and forge practical resilience.',
        citationIds: ['REF-P-016', 'REF-P-017'],
      },
      {
        key: 'decision_making_practice',
        headingAr: 'تدريب الناشئ على الاختيار ومراجعة النتائج بواقعية',
        headingEn: 'Practicing Decisions and Calmly Reviewing Outcomes',
        epistemicTag: 'I',
        bodyAr:
          'يتمرن الاستقلال في ساحات آمنة يوميًا: اختيار الملابس المناسبة للجو، وتنظيم وقت المذاكرة، وتدبير مصروف محدود، وطرح رأي مدعوم بسبب في قرار أسري، وحل خلاف بسيط مع زميل تحت إشراف بعيد. فكل اختيار صغير يعلم الناشئ أن يزن البدائل قبل الفعل ويتحمل أثر قراره بهدوء بعده.',
        bodyEn:
          'Decision muscles strengthen in low-stakes daily choices: picking weather-fit clothes, sequencing homework blocks, budgeting modest pocket money, voicing a reasoned view in family plans, and resolving minor peer friction with light coaching—teaching children to weigh options before acting and own outcomes gracefully afterward.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
      {
        key: 'honoring_elders_with_agency',
        headingAr: 'اجتماع المودة والاستقلالية في الأسرة الممتدة',
        headingEn: 'Warmth and Healthy Agency Across Generations',
        epistemicTag: 'I',
        bodyAr:
          'أجمل ثمرة لتربية الاستقلال هي انتقال علاقة الوالدين بالابن عند رشده من علاقة أمر وطاعة إلى علاقة صداقة ومودة واستشارة متبادلة يحترم فيها كل طرف حدود الآخر وكرامته. وتبقى الصلة متينة عامرة بالوفاء لأنها تقوم على الحب الحر والامتنان الصادق لا على التبعية أو الخوف.',
        bodyEn:
          'The loveliest harvest of healthy autonomy appears in adulthood, when parent-child bonds ripen from command and obedience into mutual affection, honored boundaries, and grateful counsel—staying deeply loyal precisely because closeness rests on free love rather than anxious dependency.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
    ],
    misconceptionsAr: [
      'الخلط بين بر الوالدين وبين تعطيل عقل الشاب وحرمانه من اتخاذ قراراته المباحة.',
      'الظن بأن الاستقلال يعني الانعزال وعدم قبول مشورة المختصين أو الأكبر سنًا.',
      'اتخاذ القرارات عن الطفل بدعوى توفير الوقت ثم الشكوى من اعتماده المفرط لاحقًا.',
    ],
    misconceptionsEn: [
      'Equating honoring parents with surrendering lawful personal judgment.',
      'Assuming independence refuses wise counsel from elders or specialists.',
      'Making every decision to save minutes today, then lamenting dependency years later.',
    ],
    faqsAr: [
      { q: 'كيف نساعد مراهقًا شديد التردد في اتخاذ أبسط قرار؟', a: 'طرح خيارين واضحين ومتكافئين مبدئيًا، ومناقشة ميزة كل خيار وعواقبه دون فرض الجواب، وتشجيعه على تحمل تجربة خياره والتعلم منها.' },
      { q: 'متى يجب أن يتدخل الوالدان ويوقفا قرار الابن؟', a: 'عندما يترتب على القرار خطر حقيقي جسدي أو أخلاقي أو مالي فادح لا يستطيع تحمله بعد، مع توضيح السبب بهدوء واحترام.' },
    ],
    faqsEn: [
      { q: 'How can parents coach an overly hesitant teenager?', a: 'Start with two balanced choices, talk calmly through pros and trade-offs without grabbing the wheel, and affirm learning from whichever safe choice they try.' },
      { q: 'When should parents step in and override a teen choice?', a: 'Whenever genuine physical, ethical, or severe harm exceeds their capacity to carry, explaining the protective reason clearly and respectfully.' },
    ],
    refIds: ['REF-I-001', 'REF-P-016', 'REF-P-014', 'REF-P-017', 'REF-P-013', 'REF-P-054'],
  },

  'M04.B05.C01.S01.A07': {
    articleId: 'M04.B05.C01.S01.A07',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يؤصل للتربية الإيمانية القائمة على المحبة والسكينة والجمال لا الترهيب والضغط القسري.',
      importanceEn: 'Grounds faith-based character growth in love, wonder, and tranquility rather than fear or coercion.',
      scopeAr: 'بداية الإيمان بالرحمة والشكر، الهدي القرآني والنبوي في التبشير والتيسير، التدرج مع النضج المعرفي، تجنب التنفير والوسواس، وربط الإيمان بالأخلاق والعمل.',
      scopeEn: 'Beginning with mercy and gratitude, Prophetic ease, developmental pacing, avoiding alienation or scrupulosity, and uniting faith with lived kindness.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي حساس يوجّه كيف تُغرس العلاقة بالله بطمأنينة وصدق وعمق.',
      sizeRationaleEn: 'Major guiding entry shaping a serene, sincere, lifelong relationship with faith.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'faith_growth_vision',
        headingAr: 'التربية الإيمانية بناء محبة وطمأنينة لا قائمة مخاوف وتكاليف قسرية',
        headingEn: 'Faith-Based Growth as Love and Serenity Rather Than Fear',
        epistemicTag: 'I',
        bodyAr:
          'تُعد التربية الإيمانية في أسمى معانيها رحلة تعرّف هادئ للقلب البشري إلى خالقه الرحمن الرحيم، وإدراكًا عميقًا لمعنى الحياة والأمانة والجمال والعدل في الكون. غير أن كثيرًا من الممارسات المتعجلة تقلب هذا الجمال رأسًا على عقب حين تبدأ في الطفولة المبكرة بالتهديد بالعذاب والرقابة الصارمة، أو حين تضغط على الناشئ بكمٍّ ثقيل من الطقوس والواجبات قبل أن يتذوق معنى الحب والشكر والألفة. فتغرس التربية الرصينة الإيمان كما تُغرس الشجرة: تبدأ بجذر المحبة والأمان في الطفولة، ثم يشتد جذع الفهم والمسؤولية في التمييز والمراهقة، لتثمر خلقًا طيبًا وعبادة صادقة في الرشد.',
        bodyEn:
          'Faith-based character growth at its finest invites the human heart into warm familiarity with a Merciful Creator—illuminating purpose, dignity, gratitude, and justice. Hurried practices sometimes invert that beauty, opening early childhood with frightening warnings or heavy ritual pressure before a youngster ever tastes love, wonder, and belonging. Sound formation grows faith like a tree: rooting affection and safety first in childhood, strengthening understanding and responsibility through discernment and youth, and bearing steady character and sincere worship across adulthood.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'prophetic_ease_and_glad_tidings',
        headingAr: 'التبشير والتيسير وربط الإيمان برؤية النعم في التراث الإسلامي',
        headingEn: 'Ease, Glad Tidings, and Gratitude in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'حفل القرآن الكريم والسنة الصحيحة بالمنهج التربوي الحكيم الذي يقدّم التبشير على التنفير والتيسير على التعسير، ويعرّف الناس بأسماء الله الدالة على الرحمة واللطف والستر والعفو قبل مقامات المحاسبة. وفي وصية النبي صلى الله عليه وسلم بتبشير الناس وتيسير أمورهم قاعدة ذهبية لكل أب ومعلم. كما ربط الغزالي ومسكويه وابن القيم التربية الروحية بتنقية القلب ومجاهدة النفس بالرفق والأنس بالذكر وتأمل آيات الكون، مؤكّدين أن العبادة التي تُؤدى كسخرة ثقيلة لا تثمر سعادة ولا استقامة دائمة.',
        bodyEn:
          'The Quran and authentic Prophetic tradition consistently place glad tidings ahead of harshness and ease ahead of strain—introducing divine mercy, gentleness, forgiveness, and protection long before stern accountability. Classical scholars including Al-Ghazali, Miskawayh, and Ibn al-Qayyim likewise tied spiritual growth to serene reflection over creation, thankful remembrance, and patient refinement of character—teaching that worship performed purely as grim chore rarely sustains joy or steadiness.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-T-003', 'REF-T-008'],
      },
      {
        key: 'developmental_faith_alignment',
        headingAr: 'مراعاة النضج العمري في فهم الإيمان وطرح الأسئلة الكبرى',
        headingEn: 'Aligning Spiritual Teaching With Developmental Readiness',
        epistemicTag: 'I',
        bodyAr:
          'يحتاج طفل الخامسة إلى صورة حسية دافئة عن الله الذي يحفظه ويرى إحسانه ويحب الرحمة والصدق، بينما ينتقل المراهق إلى أسئلة المعنى والحكمة والعدل والهوية في عصر التعدد والشكوك الرقمية. ومن الحكمة عدم إغلاق باب التساؤلات في المراهقة بالاتهام أو الترهيب؛ لأن السؤال الصادق الباحث عن الفهم يفتح طريق إيمان أعمق وأثبت حين يقابله راشد مطمئن يستمع بأدب ويجيب بحكمة وأمانة علمية.',
        bodyEn:
          'A five-year-old needs a warm, tangible sense of God watching over them and loving kindness and truthfulness, while adolescents naturally step into deeper questions about meaning, justice, suffering, and purpose amid plural digital voices. Shutting down honest questions with accusation or dread only weakens faith; calm listening paired with truthful, humble answers builds far sturdier conviction.',
        citationIds: ['REF-I-001', 'REF-T-008'],
      },
      {
        key: 'linking_faith_to_character',
        headingAr: 'وحدة الإيمان والأخلاق في واقع البيت والتعامل اليومي',
        headingEn: 'Uniting Faith With Everyday Character and Kindness',
        epistemicTag: 'T',
        bodyAr:
          'يفقد التدين مصداقيته سريعًا في عين الناشئ إذا رأى انفصالًا صارخًا بين المحافظة على المظهر الديني وبين سوء الخلق أو القسوة أو أكل الحقوق أو الغش في البيت والعمل. لذلك تُعد استقامة الوالدين في الرحمة والوفاء والاعتذار وحفظ اللسان أبلغ درس إيماني؛ إذ يرى الابن بأم عينه أن القرب من الله يجعل الإنسان ألطف قلبًا وأصدق حديثًا وأكثر عدلًا وإنصافًا.',
        bodyEn:
          'Religious teaching loses credibility quickly whenever youngsters spot a sharp gap between outward observance and harshness, unfairness, or dishonesty at home or work. Watching parents live gently, speak truthfully, keep promises, and apologize humbly forms the most convincing lesson of all—proving closeness to God shapes kinder hearts and steadier justice.',
        citationIds: ['REF-S-001', 'REF-T-003'],
      },
      {
        key: 'preventing_burnout_and_alienation',
        headingAr: 'تجنب الإكراه والوسواس والحفاظ على بهجة العلاقة بالله',
        headingEn: 'Preventing Religious Burnout, Alienation, and Scrupulosity',
        epistemicTag: 'I',
        bodyAr:
          'كثير من حالات النفور الديني في مطلع الشباب تنشأ لا من رفض الفكرة ذاتها بل من تراكم ذكريات الإهانة والمقارنة والإكراه الجسدي واللفظي أو ربط كل خطأ عارض بسخط إلهي فوري. وتحمي الأسرة أبناءها حين تحترم إيقاعهم، وتحيي المناسبات الإيمانية بالفرح والاجتماع الجميل، وتبقي باب التوبة والعودة رحبًا مفتوحًا في كل ظرف، وتفصل بين التدرج التربوي وبين الضغط النفسي القهري.',
        bodyEn:
          'Much spiritual fatigue in early adulthood springs not from rejecting faith itself but from accumulated memories of shaming, comparison, harsh coercion, or framing ordinary slips as instant divine rejection. Homes protect living devotion by honoring personal pacing, marking sacred seasons with warmth and joy, keeping repentance generously open, and never confusing compulsion with genuine love.',
        citationIds: ['REF-I-001', 'REF-T-005'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن البدء بتفاصيل العذاب والتخويف في الطفولة المبكرة يحمي الابن مستقبلًا.',
      'الفصل بين التربية الإيمانية والالتزام العملي باللطف والأمانة والإنصاف.',
      'اعتبار أسئلة المراهق الفكرية علامة ضلال تستوجب القطيعة والتوبيخ.',
    ],
    misconceptionsEn: [
      'Assuming early focus on terrifying warnings secures stronger future devotion.',
      'Separating spiritual observance from everyday honesty, gentleness, and fairness.',
      'Treating honest adolescent questions as hostility warranting sharp scolding.',
    ],
    faqsAr: [
      { q: 'كيف نحبب الصلاة للطفل دون صراع يومي؟', a: 'البدء بالقدوة الهادئة ومشاركة الأوقات الطيبة، والاحتفاء بالخطوات الصغيرة، والصبر المتدرج دون ضرب أو إذلال أو تحويل الصلاة إلى سبب للصراخ.' },
      { q: 'كيف نتصرف إذا فتر التزام مراهق فجأة؟', a: 'الحفاظ على المودة والاحترام وعدم قطع الجسور، والسؤال بهدوء عن ما يشغله نفسيًا أو فكريًا، والاستعانة بمربٍ حكيم ومحبب عند الحاجة.' },
    ],
    faqsEn: [
      { q: 'How can families nurture love for prayer without daily battles?', a: 'Begin with serene example, inviting warmth, celebrating small steps, and patient consistency free of shouting or humiliation.' },
      { q: 'What helps if a teenager spiritual practice suddenly cools?', a: 'Preserve warm connection without cutting off dialogue, explore quietly what weighs on mind or heart, and invite a wise, gentle mentor when helpful.' },
    ],
    refIds: ['REF-I-001', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-T-003', 'REF-T-008', 'REF-P-092'],
  },

  'M04.B05.C01.S01.A08': {
    articleId: 'M04.B05.C01.S01.A08',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح منهجية التصحيح التربوي البناء الذي يحفظ الكرامة ويعالج السبب ويقوي العلاقة.',
      importanceEn: 'Outlines constructive correction preserving dignity, addressing root causes, and strengthening trust.',
      scopeAr: 'التصحيح الفردي السري، الهدي النبوي في علاج الزلات، الفرق بين نقد الفعل وهدم الذات، وإغلاق الملف بعد الإصلاح.',
      scopeEn: 'Private correction, Prophetic repair style, critiquing action versus person, and clean closure afterward.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي تطبيقي للأب والمعلم في إدارة الأخطاء السلوكية اليومية.',
      sizeRationaleEn: 'Applied subtopic guiding parents and educators through everyday missteps.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'constructive_correction_core',
        headingAr: 'التصحيح البناء يُصلح المسار دون كسر الإنسان',
        headingEn: 'Constructive Correction Mends Course Without Breaking Dignity',
        epistemicTag: 'I',
        bodyAr:
          'يتحدد أثر التصحيح لا بصوته العالي ولا بطول عباراته، بل بقدرته على أن يُنير للمخطئ البديل الصائب ويُبقيه محتفظًا باحترامه لنفسه وثقته بالموجّه. فحين يُصاغ التقويم في جو هادئ يركز على الفعل المحدد ويعرض كيف يُصلَح الخطأ، يتقبله العقل وتبدأ الإرادة بالتغير الحقيقي. أما التشهير أو الإهانة أو السخرية فتستثير الدفاعية والعداوة وتصرف الذهن عن مراجعة الخطأ إلى حماية الكرامة المجروحة.',
        bodyEn:
          'Correction works not through volume or length, but through its power to light up a better path while keeping the learner dignity and trust intact. When guidance focuses calmly on a specific action and concrete repair, minds stay open to change. Public shaming or sarcasm instead sparks defensiveness, diverting energy away from learning toward protecting wounded pride.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
      {
        key: 'prophetic_private_correction',
        headingAr: 'أدب الستر والتوجيه المباشر الرحيم في السنة النبوية',
        headingEn: 'Privacy and Gentle Directness in Prophetic Correction',
        epistemicTag: 'T',
        bodyAr:
          'كان الهدي النبوي يتخير في كثير من الأحيان عبارة عامة هادئة مثل ما بال أقوام يفعلون كذا دون فضح اسم المخطئ، ويجمع في التعامل الفردي بين قصر العبارة ووضوح المبدأ ولطف النبرة. كما ركّز ابن حزم وابن الجوزي على أن النصيحة التي تُبذل علنًا للتشهير تفقد إخلاصها وتتحول إلى تعيير ينفر القلوب، على حين تقع النصيحة المستورة الهادئة موقع القبول والإصلاح.',
        bodyEn:
          'Prophetic guidance routinely corrected errors gently without naming or humiliating individuals publicly—asking thoughtfully why some people choose a certain habit—while keeping private reminders concise, clear, and warm. Classical moralists Ibn Hazm and Ibn al-Jawzi emphasized likewise that public scolding turns counsel into shaming, whereas discreet kindness wins honest acceptance.',
        citationIds: ['REF-S-001', 'REF-T-004', 'REF-T-016'],
      },
      {
        key: 'feedback_science',
        headingAr: 'قواعد التغذية الراجعة الناجحة في علم النفس التربوي',
        headingEn: 'Principles of Effective Feedback in Educational Psychology',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث روجرز والتعلم التربوي أن التقويم الأشد نفعًا يجتمع فيه التوقيت المناسب، والوضوح العملي، والانفصال عن الحكم على الشخصية. فلا ينفع قول كن مؤدبًا أو توقف عن الإهمال بقدر ما ينفع وصف السلوك المطلوب: من فضلك انتظر دورك في الحديث دون مقاطعة. كما يتطلب الإصلاح إعطاء فرصة حقيقية للمحاولة الجديدة مع تقدير التحسن الجزئي دون انتظار الكمال الفوري.',
        bodyEn:
          'Feedback research echoing Rogers underscores timing, concrete clarity, and separating behavior from worth. Vague scolding like behave yourself rarely teaches skill; naming the exact alternative—please wait until your sibling finishes speaking—equips real action. Recognizing partial improvement also sustains momentum far better than demanding instant flawlessness.',
        citationIds: ['REF-P-016', 'REF-I-001'],
      },
      {
        key: 'emotional_safety_during_correction',
        headingAr: 'تهدئة الانفعال قبل التصحيح وإفساح مجال لسماع السبب',
        headingEn: 'Calming Emotion First and Hearing Context',
        epistemicTag: 'I',
        bodyAr:
          'تقع كثير من الأخطاء بدافع غير ما يظهر للعين: كالتعب الشديد أو سوء الفهم أو الغيرة أو الرغبة في المزاح الذي خرج عن حده. لذا فإن فتح سؤال هادئ مثل أخبرني ماذا حدث قبل أن تقرر يساعد على معالجة الجذر الحقيقي وتقويم الفهم الخطأ دون ظلم أو تسرع.',
        bodyEn:
          'Many missteps stem from hidden causes—fatigue, misunderstanding, jealousy, or jokes gone too far. Asking calmly what happened before rendering verdicts uncovers the actual root, preventing unfair assumptions while keeping communication transparent.',
        citationIds: ['REF-I-001', 'REF-P-016'],
      },
      {
        key: 'clean_closure',
        headingAr: 'طي الصفحة بعد الإصلاح لبناء الثقة المستدامة',
        headingEn: 'Clean Closure After Repair',
        epistemicTag: 'I',
        bodyAr:
          'من أرقى مهارات التربية التوقف عن فتح الأرشيف القديم في كل جدال لاحق. فمتى فُهم الخطأ وأُصلح أثره بصدق، يُطوى ملفه ليبدأ الطفل من جديد بصفحة بيضاء تعزز إيمانه بإمكانية التغيير والتجدد.',
        bodyEn:
          'One hallmark of mature guidance is refusing to drag closed mistakes back into fresh arguments. Once a slip is understood and genuinely repaired, closing the ledger warmly reinforces belief in fresh starts and steady growth.',
        citationIds: ['REF-I-001', 'REF-T-004'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن التصحيح العلني أمام الإخوة أو الفصل أشد ردعًا ونفعًا.',
      'تذكير الطفل بسجل أخطائه القديمة في كل مرة يقع في خطأ جديد.',
      'الاكتفاء بوصف الخطأ دون توضيح البديل العملي المطلوب.',
    ],
    misconceptionsEn: [
      'Assuming public reprimand teaches lessons faster than private counsel.',
      'Replaying a ledger of past mistakes during every new disagreement.',
      'Condemning a behavior without naming the concrete replacement skill.',
    ],
    faqsAr: [
      { q: 'ماذا إذا وقع الخطأ أمام مجموعة من الأطفال وكان لا بد من إيقافه فورًا؟', a: 'إيقاف السلوك المؤذي بلطف وحزم موجز فورًا لحماية الجميع، ثم تأجيل الشرح والتوجيه التفصيلي إلى جلسة خاصة هادئة.' },
      { q: 'هل يعني التصحيح الرحيم التغاضي عن الأذى المتعمد؟', a: 'كلا؛ بل يُصان الحق وتُطبق العاقبة المنطقية العادلة مع حفظ الكرامة والهدوء.' },
    ],
    faqsEn: [
      { q: 'What if harmful behavior happens publicly and needs stopping right away?', a: 'Halt harm firmly and briefly in the moment to safeguard everyone, then hold the fuller teaching conversation privately afterward.' },
      { q: 'Does respectful correction overlook deliberate unkindness?', a: 'No; rights remain protected and fair logical consequences stand—simply delivered with composure and dignity.' },
    ],
    refIds: ['REF-I-001', 'REF-P-016', 'REF-S-001', 'REF-T-004', 'REF-T-016', 'REF-P-036'],
  },

  'M04.B05.C02.S01.A01': {
    articleId: 'M04.B05.C02.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يؤصل لقاعدة أن الرحمة أصل سابق ومحيط يضبط الحزم والتأديب ويحميه من التحول إلى قسوة.',
      importanceEn: 'Establishes mercy as the overarching foundation guiding firm discipline and guarding against harshness.',
      scopeAr: 'الفرق بين الرحمة والتسيب، التأصيل القرآني والنبوي والمقاصدي للرحمة، علاقة الرحمة بالأمان والتعلق، وكيفية الجمع العملي بين الحزم والدفء.',
      scopeEn: 'Mercy versus permissiveness, Quranic and Prophetic foundations, links to secure attachment, and uniting firmness with warmth.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع تأسيسي ختامي يجمع روح المجلد الرابع في ميزان الرحمة والحزم.',
      sizeRationaleEn: 'Anchor closing entry integrating Volume IV core ethic of mercy paired with clarity.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'mercy_not_permissiveness',
        headingAr: 'الرحمة أصل التربية وليست ضعفًا ولا تسيبًا',
        headingEn: 'Mercy as the Root of Upbringing Rather Than Weakness',
        epistemicTag: 'I',
        bodyAr:
          'يتردد لدى بعض المربين وهم قديم يقول إن الرحمة تُفسد الطفل وتضيع هيبة البيت، وإن الحزم لا يتحقق إلا بتقليص اللطف والابتسام. غير أن التحليل التربوي والنفسي والشرعي يكشف أن الضد الحقيقي للرحمة ليس الحزم، بل القسوة؛ وأن الضد الحقيقي للحزم ليس الرحمة، بل التسيب. فالوالد الرحيم يضع حدودًا واضحة لحماية ابنه كما يضع الجسر حواجز جانبية تمنع السقوط في النهر، لا بدافع القمع بل بدافع المحبة والحرص على السلامة والكرامة. وبذلك تغدو الرحمة المظلة الواسعة التي يُمارس تحتها التعليم والنظام والعتاب والإصلاح دون أذى أو إذلال.',
        bodyEn:
          'An old myth warns that mercy spoils children and weakens household respect, implying firmness thrives only when warmth shrinks. Sound ethical and psychological insight clarifies the true opposites: the opposite of mercy is cruelty—not firmness—and the opposite of firmness is permissiveness—not mercy. Merciful parents set clear guardrails much like side rails along a bridge protecting travelers from falling, acting out of devotion rather than control. Mercy forms the generous sky beneath which structure, teaching, and correction operate safely.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'quranic_prophetic_mercy',
        headingAr: 'أسبقية الرحمة في الهداية القرآنية والسيرة النبوية',
        headingEn: 'Primacy of Mercy in Quranic and Prophetic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'يفتتح المسلمون كل سورة تقريبًا بالرحمة، وقد أرسل الله نبيه رحمة للعالمين لا فظًا ولا غليظ القلب، مذكّرًا إياه بأن القسوة تنفّر الناس وتشتتهم من حوله ولو كان الحق في يده. وفي السيرة الصحيحة أن الرحمة تُنزع من قلب من يبخل بها على الصغار، وأن من لا يَرحم لا يُرحم. ويؤكد ابن خلدون في ملاحظاته التربوية العميقة أن القهر والشدة يفسدان معاني الإنسانية في المتعلم، فيعلّمانه المكر والخوف والنفاق بدل الشجاعة والصدق والوفاء.',
        bodyEn:
          'Nearly every Quranic chapter opens with divine mercy, and the Prophet was sent as mercy to the worlds—explicitly reminded that harshness scatters hearts even around truth itself. Authentic narrations link tenderness toward children directly to receiving mercy. Ibn Khaldun similarly observed in his educational chapters that crushing severity corrupts human spirit, teaching learners evasion, fear, and pretense rather than courage and sincerity.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-014'],
      },
      {
        key: 'attachment_and_authoritative_balance',
        headingAr: 'تلاقي الرحمة مع الحزم في نموذج التربية الدافئة المنضبطة',
        headingEn: 'Warmth and Firmness United in Attachment and Authoritative Care',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد عقود من أبحاث علم النفس التربوي والتعلق عند بولبي أن أنجح نمط تربوي لنمو الصحة النفسية والكفاءة الاجتماعية والأخلاقية هو النمط الذي يجمع بين دفء وجداني عالٍ وقواعد واضحة متسقة. فعندما يشعر الطفل بأنه محبوب ومقبول ومسموع، يتولد لديه استعداد داخلي لتقبل الحدود دون صراع مستمر؛ لأن القاعدة تأتي من حليف يحرص على خيره لا من خصم يترصده. كما تحمي الرحمة الجهاز العصبي من فرط التوتر المزمن، فتظل دوائر التعلم والتعاطف مفتوحة للعمل والنمو.',
        bodyEn:
          'Decades of attachment and parenting research echoing Bowlby confirm that children flourish best under authoritative warmth—high emotional tenderness paired with crisp, consistent limits. Feeling deeply loved, respected, and heard makes youngsters far more willing to accept boundaries without endless battles, because limits arrive from a trusted ally rather than an adversary. Mercy also eases chronic stress reactivity, keeping learning and empathy alive.',
        citationIds: ['REF-E-001', 'REF-I-001'],
      },
      {
        key: 'practical_harmony',
        headingAr: 'كيف يبدو الجمع بين الرحمة والحزم في موقف يومي واحد؟',
        headingEn: 'What Mercy Paired With Firmness Looks Like in One Moment',
        epistemicTag: 'I',
        bodyAr:
          'تتجلى هذه المعادلة في عبارات بسيطة وحاسمة في آن واحد: أنا أحبك وأفهم أنك غاضب لأن وقت اللعب انتهى، ولكن الضرب غير مسموح وسنضع الألعاب جانبًا الآن ونستريح قليلًا. فالجملة الأولى تحتضن الشعور بالرحمة، والثانية تحفظ الحد بالحزم الهادئ دون شتم أو تبرير مطوّل أو تهديد بالهجر. وبالممارسة اليومية يصبح هذا الصوت المتوازن بوصلة أمان داخلية يقتدي بها الطفل في معاملته مع إخوته وأقرانه وأبنائه في المستقبل.',
        bodyEn:
          'That balance rings out in simple everyday phrasing: I love you and see you are upset playtime ended, yet hitting is not allowed—we are putting the toys aside now and taking a calm breath. The first half holds the feeling in mercy; the second holds the boundary with calm firmness, free of insults or threats of abandonment. Repeated daily, that voice settles inside children as the tone they eventually carry toward peers and their own future families.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'mercy_toward_parents',
        headingAr: 'الرحمة بالوالدين والمربين أساس استمرارها في البيت',
        headingEn: 'Mercy Toward Caregivers Sustains Mercy at Home',
        epistemicTag: 'I',
        bodyAr:
          'لا يستطيع القلب المنهك المحاصر باللوم والكمال أن يفيض رحمة طوال اليوم دون استراحة وإسناد. لذا تمتد قاعدة الرحمة أولًا إلى الوالدين والمعلمين أنفسهم: تقاسم التعب بين الزوجين، وقبول الحدود البشرية الطبيعية، وطلب المساندة عند الإجهاد، وتجديد التفاؤل والرجاء بعد كل يوم شاق. فحين يعيش المربي في كنف الرحمة يبذلها لأبنائه بطبيعية وصدق واتساق.',
        bodyEn:
          'Exhausted hearts trapped under relentless guilt struggle to pour warmth all day without rest or backup. Mercy therefore starts with caregivers too: sharing burdens fairly between partners, honoring human limits, welcoming support during strain, and resetting hope after hard days. Rested, supported adults offer children steadier, truer gentleness.',
        citationIds: ['REF-I-001', 'REF-T-014'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الرحمة تلغي الحدود والقواعد أو تشجع على الفوضى.',
      'تأجيل الحنان واللطف حتى ينهي الطفل واجباته ويحقق الكمال.',
      'ظن المربي أن الشدة المستمرة تصنع أبناء أقوياء مستقلين.',
    ],
    misconceptionsEn: [
      'Thinking mercy cancels boundaries or invites chaos.',
      'Withholding warmth as a prize until children perform flawlessly.',
      'Assuming relentless harshness builds stronger, steadier adults.',
    ],
    faqsAr: [
      { q: 'كيف نحفظ الهيبة والاحترام دون قسوة؟', a: 'بالثبات في المبادئ والصدق في الوعود والهدوء في الصوت والاتساق في التطبيق؛ فالهيبة الحقيقية تنبع من العدل والاتزان لا من الصوت العالي.' },
      { q: 'هل تصلح قاعدة الرحمة قبل الحزم مع المراهقين أيضًا؟', a: 'نعم، بل تتضاعف حاجتها؛ فالمراهق يقاوم السيطرة الجافة لكنه ينفتح للحوار والحدود العادلة الصادرة عن محبة واحترام ظاهر.' },
    ],
    faqsEn: [
      { q: 'How do parents keep genuine respect without harshness?', a: 'Through steady principles, kept promises, composed tone, and consistent follow-through; true authority grows from fairness rather than raised voices.' },
      { q: 'Does mercy-before-firmness still apply to teenagers?', a: 'Yes—even more powerfully; teens resist controlling force yet engage openly with fair boundaries anchored in visible respect and care.' },
    ],
    refIds: ['REF-I-001', 'REF-E-001', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-014', 'REF-P-078'],
  },

  'M04.B05.C02.S01.A02': {
    articleId: 'M04.B05.C02.S01.A02',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح أن التربية مشروع تكاملي مشترك بين البيت والمدرسة والمجتمع يمنع التضارب القيمي.',
      importanceEn: 'Shows upbringing as a shared alliance linking home, school, and community without conflicting messages.',
      scopeAr: 'حدود أدوار كل مؤسسة، التكافل المجتمعي في الإسلام، التواصل الإيجابي، وتجنب تبادل الاتهامات.',
      scopeEn: 'Clear institutional roles, communal stewardship in Islam, respectful communication, and avoiding blame loops.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي تطبيقي يختم المجلد الرابع برؤية شاملة للمحيط التربوي.',
      sizeRationaleEn: 'Applied closing subtopic uniting the full developmental ecosystem.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'shared_ecosystem',
        headingAr: 'الناشئ ينمو داخل منظومة متكاملة لا في جزيرة معزولة',
        headingEn: 'A Young Person Grows Inside a Shared Ecosystem, Not an Island',
        epistemicTag: 'I',
        bodyAr:
          'يتعثر النمو التربوي حين يلقي كل طرف بالمسؤولية كاملة على غيره: البيت يلوم المدرسة وحدها على السلوك والتحصيل، والمدرسة تشكو إهمال الأسرة، والمجتمع يكتفي بالمراقبة والنقد. غير أن الواقع يثبت أن الطفل يتلقى رسائله يوميًا من هذه الدوائر الثلاث معًا؛ فإذا تعارضت معاييرها أو تخاصمت فيما بينها أُصيب الناشئ بالحيرة والازدواجية، بينما تمنحه الشراكة الهادئة بيئة متماسكة تحفظ أمنه وقيمه.',
        bodyEn:
          'Upbringing stalls whenever partners trade blame: families faulting schools alone, schools lamenting homes, and neighborhoods standing aside to criticize. In reality children absorb daily messages across all three circles together; when standards clash openly, youngsters feel confused and split, whereas respectful alignment anchors safety and coherence.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
      {
        key: 'communal_stewardship_islam',
        headingAr: 'التكافل التربوي ومسؤولية الجماعة في التراث الإسلامي',
        headingEn: 'Communal Stewardship and Shared Care in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'يرى التصور الإسلامي والاجتماعي عند ابن خلدون أن تربية الأجيال وتهذيب طبائعها مسؤولية تضامنية يتعاون فيها الوالدان والمعلمون وأهل الحي والمسجد والمصلحون. فالحماية الاجتماعية للطفل، وتوقير المعلم وحفظ كرامته، وإفساح مساحات آمنة للأنشطة الرياضية والثقافية والتطوعية، كلها روافد متكاملة تُعين الأسرة على رسالتها في عصر تتسارع فيه المؤثرات الخارجية.',
        bodyEn:
          'Islamic civic thought echoed by Ibn Khaldun treats raising future generations as a shared trust joining parents, teachers, neighbors, mosques, and mentors. Safeguarding children publicly, honoring educators dignity, and building safe spaces for sport, learning, and service all reinforce households amid fast-moving modern pressures.',
        citationIds: ['REF-Q-001', 'REF-T-014'],
      },
      {
        key: 'ecological_consistency',
        headingAr: 'أثر الاتساق بين البيت والمدرسة في الدافعية والأمان',
        headingEn: 'How Home-School Consistency Lifts Belonging and Motivation',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث التعلم الاجتماعي والتفاعل البيئي المستلهمة من فيجوتسكي وباندورا أن الطلاب يظهرون أفضل تكيف وأعلى دافعية وأقل سلوكيات مقلقة عندما يلمسون تواصلًا محترمًا وبنّاءً بين أسرهم ومعلميهم. فالمتابعة الدورية الهادئة—لا فقط عند اندلاع أزمة أو هبوط درجة—تتيح اكتشاف صعوبات التعلم أو التنمر أو القلق الاجتماعي مبكرًا وتقديم دعم منسق وسريع.',
        bodyEn:
          'Research grounded in Vygotsky and Bandura shows learners display steadier adjustment, stronger motivation, and fewer conduct struggles when they see respectful, constructive rapport linking parents and teachers. Routine calm check-ins—not only during crises—catch emerging learning gaps, bullying, or anxiety early for coordinated support.',
        citationIds: ['REF-P-014', 'REF-P-017', 'REF-P-001'],
      },
      {
        key: 'respecting_roles',
        headingAr: 'تحديد الأدوار دون تعدٍّ أو تقليص للهيبة المتبادلة',
        headingEn: 'Honoring Distinct Roles Without Undermining Respect',
        epistemicTag: 'I',
        bodyAr:
          'تنجح الشراكة حين يعرف كل طرف حدوده باحترام: الأسرة تملك المسؤولية الأولى عن الأمان العاطفي والقيم والعادات اليومية؛ والمدرسة تقدم البناء المعرفي والمهاري والمجال الاجتماعي المنظم؛ والمجتمع يوفر القدوات والمساحات الآمنة والدعم الوقائي. ولذلك يضر الطفل كثيرًا انتقاص الوالدين من المعلم أمامه، كما يضره تجاهل المعلم لظروف الأسرة ومخاوفها.',
        bodyEn:
          'Partnership shines when every partner honors clear lanes: families hold primary stewardship for emotional safety, core values, and daily routines; schools guide academic mastery and structured peer life; communities offer safe spaces, mentors, and preventive support. Trashing a teacher in front of a child—or dismissing a family concerns—erodes everyone authority.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'practical_partnership_steps',
        headingAr: 'قواعد تواصل بسيطة تمنع تحول الملاحظات إلى نزاع',
        headingEn: 'Simple Communication Habits Turning Concerns Into Solutions',
        epistemicTag: 'I',
        bodyAr:
          'الالتزام بعقلية الفريق—هدفنا المشترك مصلحة هذا الطفل—والاستماع المتبادل قبل التسرع في الحكم، وتوثيق الاتفاقات العملية البسيطة ومتابعتها بلطف، وإشراك الطفل نفسه في الخطة بما يناسب عمره، تحول الشراكة من لقاءات متوترة إلى شبكة أمان حقيقية تصحب الناشئ نحو رشد مستقر ومسهم.',
        bodyEn:
          'Entering meetings as teammates united around the child wellbeing, listening before concluding, writing down small shared next steps, and involving the youngster age-appropriately turn tense conferences into reliable safety nets guiding steady adulthood.',
        citationIds: ['REF-I-001', 'REF-P-014'],
      },
    ],
    misconceptionsAr: [
      'اعتبار دفع الرسوم المدرسية تفويضًا كاملًا يسقط دور الأسرة التربوي.',
      'التحدث بسوء عن المعلم أو إدارة المدرسة أمام الأبناء عند أول خلاف.',
      'حصر التواصل بين البيت والمدرسة في لحظات الشكوى والعقاب فقط.',
    ],
    misconceptionsEn: [
      'Treating school tuition as outsourcing complete moral upbringing.',
      'Criticizing teachers harshly in front of children over ordinary disagreements.',
      'Restricting home-school contact strictly to complaints and crises.',
    ],
    faqsAr: [
      { q: 'ماذا يفعل الوالد إذا ظلم المعلم ابنه بالفعل؟', a: 'الاستماع المتزن للطفل أولًا، ثم التواصل الخاص المحترم مع المعلم أو الإدارة لتقصي الحقيقة وحفظ حق الطفل دون فضيحة أو انتقاص من قيمة التعليم.' },
      { q: 'كيف يسهم المجتمع المحلي في دعم الأسر؟', a: 'عبر الأندية الهادفة، والبرامج التطوعية والثقافية الآمنة، والمبادرات الخيرية التي تسند الأسر المتعففة وأصحاب الاحتياجات الخاصة.' },
    ],
    faqsEn: [
      { q: 'How should parents handle a genuine unfairness at school?', a: 'Hear the child evenly first, then meet privately and respectfully with the teacher or administration to verify facts and safeguard the child fairly without attacking schooling itself.' },
      { q: 'How can local neighborhoods practically support families?', a: 'Through safe youth sports, libraries, volunteer programs, and compassionate relief networks backing stretched households and children with special needs.' },
    ],
    refIds: ['REF-I-001', 'REF-P-014', 'REF-Q-001', 'REF-T-014', 'REF-P-017', 'REF-P-001'],
  },
};
