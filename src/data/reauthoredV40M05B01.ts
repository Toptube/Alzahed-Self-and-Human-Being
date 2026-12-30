import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M05.B01 (A02, A03, A04, A06, A07)
 * Mental Health Foundations — Equilibrium, Adaptation, Resilience, Determinants, When to Seek Help.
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

export const REAUTHORED_V40_M05_B01: Record<string, FullArticleContent> = {
  'M05.B01.C01.S01.A02': {
    articleId: 'M05.B01.C01.S01.A02',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح معنى الاتزان النفسي بوصفه توازنًا حيًا مرنًا لا جمودًا خاليًا من المشاعر.',
      importanceEn: 'Defines psychological equilibrium as dynamic balance rather than flat emotional numbness.',
      scopeAr: 'مفهوم الاتزان الديناميكي، البعد الروحي والبلخي، متصل الصحة النفسية عند كيز، وممارسات حفظ التوازن.',
      scopeEn: 'Dynamic equilibrium, Al-Balkhi heritage on body-soul balance, Keyes mental health continuum, and daily steadying habits.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي يصحح الوهم بأن الاتزان يعني انعدام الحزن أو القلق تمامًا.',
      sizeRationaleEn: 'Focused subtopic correcting myths equating balance with permanent cheerfulness.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'equilibrium_dynamic',
        headingAr: 'الاتزان النفسي توازن حي مرن لا خلوًّ تام من الألم',
        headingEn: 'Psychological Equilibrium as Dynamic Flexibility Rather Than Numbness',
        epistemicTag: 'I',
        bodyAr:
          'يتوهم كثير من الناس أن الشخص المتزن نفسيًا هو من لا يحزن ولا يغضب ولا يمر بأيام ثقيلة أبدًا. غير أن الفهم العلمي والإنساني الرصين يعرّف الاتزان النفسي بأنه قدرة ديناميكية مرنة على استيعاب تقلبات الحياة ومشاعرها الطبيعية—من فرح وحزن وقلق وغضب مشروع—دون أن يفقد الإنسان بصلته القيمية أو وظيفته اليومية أو قدرته على استعادة هدوئه بعد العاصفة. فالأمر يشبه اتزان راكب الدراجة أو ميزان الجسد الحيوي: يتعدل باستمرار عبر الحركة الواعية لا بالتجمد والإنكار.',
        bodyEn:
          'Popular expectations often picture a balanced person as permanently cheerful, untouched by grief, worry, or anger. Sound science and wisdom instead define psychological equilibrium as dynamic resilience—feeling life full emotional range honestly while retaining moral compass, daily functioning, and capacity to steady oneself after storms. Like balancing a bicycle or physiological homeostasis, stability grows through mindful adjustment rather than rigid emotional suppression.',
        citationIds: ['REF-I-001', 'REF-P-098'],
      },
      {
        key: 'balkhi_body_soul_balance',
        headingAr: 'تكامل البدن والنفس ومفهوم الاعتدال عند أبي زيد البلخي',
        headingEn: 'Body-Soul Harmony and Moderation in Abu Zayd al-Balkhi',
        epistemicTag: 'T',
        bodyAr:
          'سبق أبو زيد البلخي في مصالح الأبدان والأنفس كثيرًا من المفاهيم المعاصرة حين أكد أن صحة النفس تشبه صحة البدن في حاجتها إلى الوقاية وحفظ الاعتدال ومعالجة الأعراض الطارئة كالحزن والغضب والفزع والوسوسة قبل استحكامها. وبيّن أن الخلل في النوم أو الطعام أو الإجهاد البدني ينعكس فورًا على هدوء النفس، كما تنعكس آلام النفس على صحة البدن. ويجتمع هذا التأصيل مع الهدي النبوي في التوسط وعدم تحميل النفس فوق طاقتها وإعطاء الجسد والأهل حقهم.',
        bodyEn:
          'Centuries ago Abu Zayd al-Balkhi framed mental wellbeing alongside physical health in Masalih al-Abdan wa al-Anfus—calling for preventive balance and timely care for sorrow, anger, fear, and intrusive worry before they deepen. Observing two-way traffic between bodily fatigue and inner distress mirrors modern health psychology and echoes Prophetic counsel honoring moderation and rest for body, family, and soul.',
        citationIds: ['REF-T-002', 'REF-S-001'],
      },
      {
        key: 'keyes_continuum',
        headingAr: 'متصل الصحة النفسية والتمييز بين التوازن والفتور',
        headingEn: 'The Mental Health Continuum Between Flourishing and Languishing',
        epistemicTag: 'P',
        bodyAr:
          'أوضح كوري كيز في نموذجه المعروف أن الصحة النفسية ليست مجرد غياب أعراض المرض، بل تمتد على متصل يبدأ بالذبول والانطفاء الداخلي ويصل إلى الازدهار النفسي والاجتماعي الذي يجمع بين الرضا الهادئ، والمعنى الشخصي، وجودة العلاقات، والفاعلية في المجتمع. ويعني ذلك أن الإنسان قد لا يستوفي معايير اضطراب سريري ومع ذلك يحتاج إلى رعاية وقائية تعيد إليه حيويته وتوازنه اليومي.',
        bodyEn:
          'Corey Keyes mental-health continuum clarifies that wellbeing is more than the absence of disorder; it spans from languishing to flourishing across emotional ease, personal meaning, warm social ties, and civic contribution. Someone may fall outside clinical diagnostic thresholds yet still benefit enormously from preventive habits restoring calm and vitality.',
        citationIds: ['REF-P-098', 'REF-P-015'],
      },
      {
        key: 'physiological_regulation',
        headingAr: 'أسس التوازن العصبي والنوم والحدود اليومية',
        headingEn: 'Sleep, Nervous System Pacing, and Daily Boundaries',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث علم الأعصاب المعرفي أن الاتزان الوجداني يرتكز على أسس بيولوجية بسيطة ومؤثرة: نوم ليلي منتظم يرمّم شبكات ضبط الانفعال، وحركة بدنية معتدلة تفرّغ التوتر الفسيولوجي، وتغذية متوازنة، وفترات انقطاع حقيقي عن الضجيج الرقمي والمهام المرهقة. فكثير من التوتر الحاد يتفاقم لأن الإنسان يطالب عقله بالهدوء بينما يحرم جسده من أبسط شروط الترميم.',
        bodyEn:
          'Neuroscience confirms that emotional steadiness rests on unglamorous physical anchors: consistent sleep restoring prefrontal emotion brakes, moderate movement discharging tension, balanced nourishment, and screen-free recovery pauses. People frequently demand calm from exhausted minds while denying their bodies baseline rest.',
        citationIds: ['REF-P-005', 'REF-P-098'],
      },
      {
        key: 'restoring_balance_care',
        headingAr: 'متى تكفي العناية الذاتية ومتى يلزم الدعم المهني؟',
        headingEn: 'When Daily Care Suffices and When Professional Support Helps',
        epistemicTag: 'I',
        bodyAr:
          'تساعد العادات الوقائية والتأمل الروحي والصداقات الدافئة في حفظ الاتزان أثناء الضغوط العادية. أما عند استمرار الاضطراب الشديد في المزاج أو النوم أو القلق لأسابيع طويلة، أو تعذر أداء المهام الأساسية، فتصبح مراجعة طبيب أو مختص نفسي مرخص خطوة حكيمة ومسؤولة لاستعادة العافية دون وصم أو تأجيل.',
        bodyEn:
          'Reflective faith, warm friendships, and steady routines sustain balance through ordinary storms. Whenever intense distress, sleep collapse, or functional strain lingers for weeks, consulting a licensed physician or mental-health professional becomes a wise, stigma-free step restoring wellbeing.',
        citationIds: ['REF-I-001', 'REF-P-098'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الإنسان المتزن نفسيًا لا يشعر بالقلق أو الحزن أو الغضب أبدًا.',
      'الاعتقاد بأن كبت المشاعر المزعجة وإنكارها يحقق السكينة الداخلية.',
      'فصل التوازن النفسي عن النوم والغذاء والراحة الجسدية.',
    ],
    misconceptionsEn: [
      'Equating balance with never feeling anxious, sad, or frustrated.',
      'Believing emotional suppression builds lasting inner calm.',
      'Separating mental equilibrium from sleep, nutrition, and physical pacing.',
    ],
    faqsAr: [
      { q: 'ما علامة فقدان الاتزان الذي يستدعي وقفة؟', a: 'استمرار التوتر أو الحزن أو العصبية أو الأرق أسابيع طويلة مع تراجع القدرة على العمل أو العناية بالذات أو العلاقات.' },
      { q: 'هل يعيق الالتزام بالتوازن الشعور بالحزن عند الفقد؟', a: 'كلا؛ فالحزن الرحيم عند الفقد استجابة إنسانية صحية، والاتزان هو السماح به ومواساته دون استسلام لليأس المطلق.' },
    ],
    faqsEn: [
      { q: 'What signals mean balance needs extra attention?', a: 'Weeks of persistent sadness, irritability, anxiety, or poor sleep beginning to disrupt work, self-care, or close relationships.' },
      { q: 'Does emotional balance forbid deep grief after loss?', a: 'No; honest grief honors love, and balance simply holds space for mourning without collapsing into permanent despair.' },
    ],
    refIds: ['REF-I-001', 'REF-P-098', 'REF-T-002', 'REF-S-001', 'REF-P-015', 'REF-P-005'],
  },

  'M05.B01.C01.S01.A03': {
    articleId: 'M05.B01.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح الفرق بين التكيف الصحي المرن وبين الخضوع السلبي للأذى أو التصلب المقاوم للتغير.',
      importanceEn: 'Separates healthy flexible adaptation from passive submission to harm or rigid resistance.',
      scopeAr: 'مفهوم التكيف النفسي، التكيف المعرفي والسلوكي، حدود التكيف أمام الظلم، وعلاقته بالقبول الواعي.',
      scopeEn: 'Defining adaptation, cognitive and behavioral coping, ethical boundaries against abusive conditions, and grounded acceptance.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل فرعي واضح في علم النفس الوقائي وإدارة التحولات.',
      sizeRationaleEn: 'Focused subtopic illuminating healthy adjustment to change and strain.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'adaptation_defined',
        headingAr: 'التكيف الصحي مرونة واعية لا استسلام للضرر',
        headingEn: 'Healthy Adaptation as Wise Flexibility Rather Than Submission',
        epistemicTag: 'I',
        bodyAr:
          'يعني التكيف النفسي قدرة الإنسان على تعديل توقعاته وعاداته وأساليب تفكيره وسلوكه استجابة لتغير الظروف—كالانتقال إلى بلد جديد، أو تغير العمل، أو المرض المزمن، أو فقد قريب—بحيث يحافظ على كرامته وصحته وفاعليته. ولا يصح أبدًا الخلط بين التكيف الصحي وبين التعايش الصامت مع الإهانة أو الإيذاء أو الظلم؛ إذ يشمل التكيف الناضج معرفة متى نغيّر ما يمكن تغييره، ومتى نصبر ونتأقلم مع ما لا نملكه، ومتى نغادر البيئة المؤذية حفاظًا على السلامة.',
        bodyEn:
          'Psychological adaptation describes the capacity to adjust expectations, habits, and coping strategies in response to shifting life conditions—relocation, job change, chronic illness, or bereavement—while protecting dignity and steadiness. Healthy adjustment must never be confused with quietly tolerating abuse or ongoing harm; mature flexibility discerns what can be changed, what calls for patient acceptance, and which unsafe environments must be left for safety.',
        citationIds: ['REF-I-001', 'REF-P-003'],
      },
      {
        key: 'acceptance_and_wisdom_heritage',
        headingAr: 'التسليم الواعي والبحث عن الحكمة في التراث الأخلاقي',
        headingEn: 'Active Acceptance and Composure in Classical Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يفرّق الأدب الأخلاقي الإسلامي، ومنه ملاحظات ابن حزم في الأخلاق والسير، بين الجزع الذي يضاعف الألم وبين التقبل الواعي الصابر الذي يحفظ صفاء العقل للبحث عن أنفع تصرف ممكن. فالرؤية الإيمانية تمنح الإنسان مرونة عميقة لأنها تجعل الأقدار المتقلبة جزءًا من سياق أوسع من الحكمة والرحمة، دون تعطيل السعي العملي أو الأخذ بالأسباب المشروعة.',
        bodyEn:
          'Classical Islamic reflections such as Ibn Hazm Al-Akhlaq wa al-Siyar distinguish frantic panic—which multiplies suffering—from patient clear-eyed acceptance preserving judgment for practical next steps. Faith anchors deep flexibility by situating hard turns within broader meaning while keeping wise, lawful effort fully engaged.',
        citationIds: ['REF-T-004', 'REF-I-001'],
      },
      {
        key: 'cognitive_coping',
        headingAr: 'دور التقييم المعرفي واستراتيجيات التكيف الفعالة',
        headingEn: 'Cognitive Appraisal and Adaptive Coping Strategies',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث العلاج المعرفي عند بيك وأدبيات علم النفس المعرفي أن حدة المعاناة مع التغير تتأثر بالطريقة التي يفسر بها العقل الحدث؛ فالتهويل والتعميم مثل انتهت حياتي كلها يغلقان أبواب التكيف، بينما تفتح إعادة التقييم الواقعية مساحة للتحرك المتدرج. ويفرق الباحثون بين التكيف الموجه لحل المشكلة حين تكون قابلة للإصلاح، والتكيف الموجه لتنظيم الانفعال والدعم الاجتماعي حين يكون الحدث فوق السيطرة كالفقد أو المرض.',
        bodyEn:
          'Cognitive-therapy insights from Beck and coping research show distress tracks not only objective events but how minds appraise them; catastrophic phrasing shuts options down, whereas balanced realism opens room to maneuver. Effective coping pairs problem-focused action where conditions can improve with emotion-focused soothing and social support where pain cannot simply be fixed.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'maladaptive_patterns',
        headingAr: 'التمييز بين التكيف النافع وبين التكيف الدفاعي الضار',
        headingEn: 'Separating Helpful Adjustment From Harmful Avoidance',
        epistemicTag: 'P',
        bodyAr:
          'تبدو بعض الحيل كالهروب الكامل أو الإنكار الطويل أو الإدمان الرقمي أو الانعزال مريحة لساعات قليلة، لكنها تعطل التكيف الحقيقي وتراكم الخسائر. وفي المقابل يساعد التدرج الصبور، والحفاظ على روتين بسيط، وطلب المساندة من الأسرة والأصدقاء الموثوقين، على العبور الآمن عبر المراحل الانتقالية.',
        bodyEn:
          'Quick escapes—prolonged denial, isolation, or compulsive numbing—may bring fleeting relief yet block real adjustment and deepen cost over time. Patient pacing, simple daily anchors, and reaching out to trustworthy allies support far steadier crossings through transition.',
        citationIds: ['REF-E-001', 'REF-P-003'],
      },
      {
        key: 'when_transition_hurts',
        headingAr: 'طلب الدعم المهني عند تعثر التكيف بعد الصدمة أو الانتقال',
        headingEn: 'Seeking Care When Transitions Remain Overwhelming',
        epistemicTag: 'I',
        bodyAr:
          'إن احتياج الإنسان إلى وقت أطول لاستيعاب فقد كبير أو تغير مفاجئ أمر طبيعي. ولكن إذا مضت أشهر مع استمرار الانسداد اليومي أو الأرق الحاد أو القلق المعطل، فإن اللجوء إلى دعم نفسي متخصص يوفر أدوات عملية آمنة تساعد على إعادة التموضع والتعافي دون خجل.',
        bodyEn:
          'Needing extra time to absorb major loss or sudden upheaval is completely human. If months pass marked by stalled functioning, severe insomnia, or disabling anxiety, licensed psychological care provides structured tools restoring steadiness without shame.',
        citationIds: ['REF-I-001', 'REF-P-003'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن التكيف الناضج يعني السكوت الدائم على الأذى أو الظلم.',
      'توقع التأقلم الفوري بعد فقد أو هجرة أو مرض دون إتاحة زمن للحزن والترتيب.',
      'الظن بأن طلب الدعم أثناء الانتقالات الكبرى دليل على ضعف الشخصية.',
    ],
    misconceptionsEn: [
      'Equating healthy adaptation with silently enduring ongoing mistreatment.',
      'Expecting instant adjustment to grief, relocation, or illness without breathing room.',
      'Viewing counseling during big transitions as a sign of fragile character.',
    ],
    faqsAr: [
      { q: 'ما أول خطوة عند الانتقال إلى بيئة عمل أو سكن جديدة مسببة للتوتر؟', a: 'تثبيت عادات صغيرة مألوفة كالنوم والمشي والتواصل مع قريب موثوق، ومنح النفس مهلة أسابيع قبل الحكم النهائي على المكان الجديد.' },
      { q: 'هل يُعد التجنب القصير للراحة خطأً دائمًا؟', a: 'لا؛ الاستراحة المؤقتة لاستعادة الأنفاس صحية، وإنما يضر التجنب المزمن الذي يحول دون مواجهة الواقع وإصلاحه.' },
    ],
    faqsEn: [
      { q: 'What helps first after a stressful move or new job?', a: 'Anchor a few familiar habits—sleep, walks, calls home—and give yourself weeks before rendering final verdicts on unfamiliar ground.' },
      { q: 'Is taking a short break from a stressor always unhealthy?', a: 'No; brief rest to catch breath helps—only chronic avoidance blocking needed steps causes harm.' },
    ],
    refIds: ['REF-I-001', 'REF-P-003', 'REF-T-004', 'REF-P-004', 'REF-E-001'],
  },

  'M05.B01.C01.S01.A04': {
    articleId: 'M05.B01.C01.S01.A04',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يرسم مفهوم المرونة النفسية الحقيقي بوصفه مهارة نامية مدعومة بالعلاقات لا صلابة فردية مستحيلة.',
      importanceEn: 'Frames genuine resilience as a trainable, relationally supported capacity rather than stoic solo toughness.',
      scopeAr: 'تعريف المرونة، التمييز بين المرونة واللامبالاة، الصبر والمثابرة في الإسلام، العوامل الوقائية الأسرية والاجتماعية، وبناء المرونة عمليًا.',
      scopeEn: 'Defining resilience, resilience versus numbness, Islamic patience and meaning, protective relational networks, and practical strengthening habits.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يصحح ثقافة جلد الذات باسم القوة النفسية المطلقة.',
      sizeRationaleEn: 'Major entry correcting toxic individualism disguised as relentless toughness.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'resilience_defined',
        headingAr: 'المرونة النفسية انحناءة تحمي من الكسر وليست قسوة لا تتأثر',
        headingEn: 'Resilience as Flexible Recovery Rather Than Unfeeling Steel',
        epistemicTag: 'I',
        bodyAr:
          'انتشرت في خطاب التنمية الشعبية صورة مشوهة للمرونة النفسية تصورها كصلابة خارقة تجعل صاحبها لا يتعب ولا يبكي ولا يحتاج لأحد وسط الكوارث. غير أن المعنى العلمي الصادق للمرونة أبسط وأرحم بكثير: إنها القدرة على التعافي التدريجي واستعادة التوازن والنمو بعد الشدائد والأزمات، وإن مر الإنسان بلحظات ألم وحزن وضعف طبيعية. وكالشجرة المرنة أمام الرياح القوية، يقيها التكيف والانحناء اللطيف من الانكسار، على حين ينكسر الخشب الصلب الجامد تحت الضغط نفسه. كما أن المرونة ليست صفة يولد بها قلة محظوظة، بل هي منظومة مهارات وشبكات دعم تُبنى عبر الزمن.',
        bodyEn:
          'Pop self-help frequently caricatures resilience as superhuman armor unaffected by grief, exhaustion, or need for help. Accurate science offers a far kinder definition: the capacity to weather serious hardship, lean on support, gradually recover balance, and keep living meaningfully—even while feeling real sorrow and fatigue along the way. Like flexible branches bowing in fierce wind without snapping, adaptive flexibility outlasts rigid stoicism. Crucially, resilience is rarely an innate badge reserved for a lucky few; it grows over time through habits and trustworthy relationships.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
      {
        key: 'sabr_and_meaning',
        headingAr: 'الصبر الجميل والمعنى الروحي في التراث الإسلامي',
        headingEn: 'Beautiful Patience and Spiritual Meaning in Islamic Heritage',
        epistemicTag: 'T',
        bodyAr:
          'يغذي التصور الإسلامي جذور المرونة من خلال معانٍ عميقة كالصبر الجميل الذي لا يلغي الحزن البشري ولكنه يمنع الانهيار واليأس، واليقين بأن اليسر يتبع العسر، وحسن الظن بالله، واللجوء إلى الدعاء والصحبة الصالحة. كما تناول ابن القيم في مدارج السالكين وابن الجوزي في صيد الخاطر كيف يتحول الابتلاء عند الصادقين إلى مدرسة للنضج والرحمة وتصحيح الأولويات، لا مجرد خسارة عبثية. ويحمي هذا الإيمان القلب من شعور العدمية الذي يضاعف وطأة المحن.',
        bodyEn:
          'Islamic heritage nourishes deep resilience through grounded concepts: graceful patience honoring natural sorrow without surrendering to despair, trust that ease accompanies hardship, prayerful steadiness, and righteous companionship. Classical reflections from Ibn al-Qayyim in Madarij al-Salikin and Ibn al-Jawzi in Sayd al-Khatir illustrate how trials can ripen mercy, humility, and clearer priorities rather than empty ruin—shielding hearts from bleak nihilism.',
        citationIds: ['REF-Q-001', 'REF-T-008', 'REF-T-016'],
      },
      {
        key: 'relational_resilience',
        headingAr: 'المرونة علاقة وشبكة حماية لا جهدًا فرديًا معزولًا',
        headingEn: 'Resilience as a Shared Network Rather Than Lone Grit',
        epistemicTag: 'P',
        bodyAr:
          'تثبت عقود من أبحاث علم النفس التربوي والتعلق عند بولبي أن أقوى عامل مشترك يفسر صمود الأطفال والراشدين بعد الأزمات ليس ذكاءً خارقًا ولا عزلة صلبة، بل وجود علاقة إنسانية واحدة على الأقل ثابتة ومحبّة وموثوقة يتكئ عليها المتألم. وتتكامل هذه القاعدة مع مهارات معرفية قابلة للتعلم وصفها بيك وأدبيات الدعم التكاملي مثل واقعية تفسير الأحداث، وحل المشكلات خطوة بخطوة، وطلب المساعدة الطبية والاجتماعية في وقتها دون حرج.',
        bodyEn:
          'Decades of attachment research echoing Bowlby reveal the single strongest predictor of recovery after hardship is rarely lone grit or sheer brilliance—it is having at least one steady, caring, trustworthy human bond. Practical skills highlighted by Beck and integrated mental-health scholarship reinforce that foundation: realistic appraisal, breaking overwhelming problems into doable steps, and seeking skilled care promptly when strain grows heavy.',
        citationIds: ['REF-E-001', 'REF-P-003', 'REF-P-008'],
      },
      {
        key: 'building_resilience_daily',
        headingAr: 'ركائز عملية تعزّز المرونة قبل وقوع الأزمة وأثناءها',
        headingEn: 'Practical Pillars Building Resilience Before and During Storms',
        epistemicTag: 'P',
        bodyAr:
          'تُبنى المرونة في أيام السكينة قبل اشتداد العواصف عبر خطوات يومية متراكمة: حفظ النوم والنشاط الجسدي المعتدل، ورعاية شبكة أصدقاء وأقارب حقيقية لا رقمية سطحية، وتدريب الذهن على التمييز بين ما يقع تحت السيطرة وما يخرج عنها، والمحافظة على معنى واضح للحياة وقيم ثابتة، وتقليص عادة جلد الذات لصالح تصحيح رحيم وواقعي.',
        bodyEn:
          'Resilience accumulates during calmer seasons well before crisis hits: steady sleep and movement, genuine offline friendships, sorting what lies inside personal control from what does not, anchoring life in clear enduring values, and trading harsh self-attack for honest, compassionate correction.',
        citationIds: ['REF-P-006', 'REF-P-003'],
      },
      {
        key: 'limits_of_resilience_talk',
        headingAr: 'الوعي بحدود خطاب المرونة حتى لا يُلام الضحايا',
        headingEn: 'Guarding Against Using Resilience Talk to Blame Victims',
        epistemicTag: 'I',
        bodyAr:
          'من الأمانة الأخلاقية رفض إساءة توظيف كلمة المرونة لإسكات الضحايا أو تبرير بيئات العمل والأسرة الظالمة؛ فالإنسان يحتاج أيضًا إلى عدل وحماية مادية وصحية وخدمات مهنية لا إلى خطاب يلقي كل العبء على قدرته الفردية على التحمل. وعندما تتجاوز الشدة طاقة الفرد ومحيطه تصبح الاستشارة المتخصصة حقًا طبيعيًا وتكملة رحيمة لمعنى المرونة لا نقضًا لها.',
        bodyEn:
          'Ethical honesty refuses weaponizing resilience to silence mistreated people or excuse abusive homes and workplaces; justice, safety, rest, and accessible healthcare remain non-negotiable alongside inner coping. Seeking professional help when pain overwhelms personal strength fulfills resilience rather than contradicting it.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الإنسان المرن لا يبكي ولا يحتاج لمساندة نفسية أو عائلية.',
      'لوم المتأثرين بالصدمات والظروف القاسية بدعوى ضعف مرونتهم الشخصية.',
      'توقع التعافي السريع التلقائي دون وقت كافٍ أو إصلاح للبيئة المحيطة.',
    ],
    misconceptionsEn: [
      'Assuming resilient people never weep, rest, or ask for help.',
      'Blaming survivors of harsh hardship for supposedly lacking grit.',
      'Expecting swift solo recovery while harmful conditions remain unchanged.',
    ],
    faqsAr: [
      { q: 'هل يمكن تنمية المرونة النفسية لدى طفل شديد الحساسية؟', a: 'نعم؛ بالتقبل الدافئ لطبيعته، وتدريبه على خطوات صغيرة لمواجهة التحديات الآمنة، ومنحه أدوات تسمية مشاعره دون إهانة أو مقارنة.' },
      { q: 'هل تتناقض المرونة مع التوقف للراحة أثناء الأزمة؟', a: 'كلا؛ بل التوقف المنظم للراحة هو الذي يسمح باستمرار التحمل ويمنع الانهيار الكامل.' },
    ],
    faqsEn: [
      { q: 'Can a highly sensitive child still grow strong resilience?', a: 'Yes; warm acceptance paired with small achievable challenges and steady emotional coaching builds remarkable durability over time.' },
      { q: 'Does pausing to rest during hardship weaken resilience?', a: 'No; deliberate pacing restores reserves and prevents total depletion.' },
    ],
    refIds: ['REF-I-001', 'REF-P-006', 'REF-Q-001', 'REF-T-008', 'REF-T-016', 'REF-E-001', 'REF-P-003', 'REF-P-008'],
  },

  'M05.B01.C01.S01.A06': {
    articleId: 'M05.B01.C01.S01.A06',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يعرض النموذج التكاملي لعوامل الصحة النفسية فيقطع الطريق على التفسيرات الاختزالية أحادية السبب.',
      importanceEn: 'Maps the biopsychosocial-spiritual determinants of mental health, rejecting single-cause reductionism.',
      scopeAr: 'العوامل الحيوية والعصبية، النفسية والمعرفية، الأسرية والاجتماعية والاقتصادية، الروحية والأخلاقية، وأثر الفهم التكاملي في إنهاء الوصم.',
      scopeEn: 'Biological, psychological, social-economic, and spiritual determinants, dismantling single-cause blame and stigma.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل مرجعي يربط الجينات والبيئة والإيمان والظروف المعيشية بدقة علمية.',
      sizeRationaleEn: 'Reference entry uniting biology, psychology, social context, and meaning without reductionism.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'multifactorial_model',
        headingAr: 'الصحة النفسية ثمرة شبكة عوامل متشابكة لا سبب واحد مختزل',
        headingEn: 'Mental Health as an Interwoven Web Beyond Single Causes',
        epistemicTag: 'I',
        bodyAr:
          'من أكبر أخطاء الفهم الشائع اختزال الصحة أو الاضطراب النفسي في سبب وحيد: ففريق يعزو كل ضيق إلى ضعف الإيمان وحده، وفريق ثانٍ يحصره في الكيمياء الدماغية وحدها دون أي اعتبار للبيئة والعلاقات، وفريق ثالث يلوم الأسرة وحدها على كل أزمة. أما الفهم العلمي الموسوعي المنضبط فيعتمد نموذجًا تكامليًا يوضح أن العافية النفسية تتشكل من تفاعل مستمر بين العوامل الحيوية والوراثية، والخبرات النفسية المبكرة وأنماط التفكير، والروابط الأسرية والظروف الاقتصادية والمجتمعية، والإطار القيمي والروحي للإنسان.',
        bodyEn:
          'Popular debates routinely flatten mental health into one slogan: blaming weak faith alone, reducing suffering purely to brain chemistry detached from life context, or faulting families exclusively. Rigorous scholarship instead relies on a holistic framework showing wellbeing and distress arise from continuous interplay across biology and genetics, developmental learning and thought habits, family ties and economic conditions, and spiritual meaning.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
      {
        key: 'holistic_islamic_view',
        headingAr: 'التكامل بين الروح والعقل والبدن والبيئة في التراث الإسلامي',
        headingEn: 'Wholeness of Body, Mind, and Spirit in Islamic Guidance',
        epistemicTag: 'T',
        bodyAr:
          'يُعالج الإسلام الإنسان بوصفه وحدة متكاملة تجمع بين البدن والعقل والنفس والروح، ويأمر برعاية كل بُعد بحقه دون إهمال. ففي السنة النبوية إقرار بالأمراض العضوية والنفسية ودعوة صريحة إلى التداوي وعدم تعارض السعي الطبي مع التوكل والإيمان، إلى جانب الاعتناء بالسكينة والذكر والعدل المعيشي وصلة الرحم. ويحفظ هذا التوازن الفرد من الوصم الظالم الذي يحوّل الابتلاء الصحي إلى تهمة أخلاقية.',
        bodyEn:
          'Islamic ethics honors the human being as an integrated unity of body, mind, soul, and spirit—calling for stewardship of every layer. Prophetic tradition explicitly affirms seeking medical treatment alongside prayer and trust in God, framing illness with compassion rather than moral accusation while valuing mercy, community, and fair livelihood.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-P-008'],
      },
      {
        key: 'biological_psychological_layers',
        headingAr: 'الأبعاد الحيوية والوراثية والمعرفية والنمو المبكر',
        headingEn: 'Biological, Genetic, and Developmental Influences',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد المرجعيات الطبية العالمية مثل الدليل التشخيصي والتصنيف الدولي، وأبحاث علم الأعصاب والوراثة السلوكية لدى توركهايمر، أن الاستعداد الوراثي والنواقل العصبية والصحة الهرمونية والغدية والنوم المزمن والالتهابات الجسدية تسهم جميعًا في القابلية للتوتر أو الاضطراب، دون أن تصنع قدرًا حتميًا معزولًا عن البيئة. كما تتداخل معها خبرات الطفولة والأمان العاطفي وأنماط تفسير الضغوط.',
        bodyEn:
          'Global references including DSM-5-TR and ICD-11 alongside neuroscience and Turkheimer synthesis of behavior genetics confirm that inherited vulnerability, neurobiology, endocrine health, chronic sleep loss, and physical illness contribute materially to mental-health risk—never operating as isolated fatalism apart from life experience, early security, and learned cognitive habits.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-091'],
      },
      {
        key: 'social_determinants',
        headingAr: 'المحددات الاجتماعية والاقتصادية وأثر العدل والأمان',
        headingEn: 'Social, Economic, and Cultural Determinants of Wellbeing',
        epistemicTag: 'P',
        bodyAr:
          'تثبت الأدبيات الوبائية والنفسية أن البطالة الممتدة، والفقر المرهق، والعنف الأسري أو المجتمعي، والتهجير والحروب، والتمييز، والعزلة الاجتماعية، والضغط الرقمي المستمر، ترفع جميعًا معدلات القلق والاكتئاب بدرجة ملموسة. ومن ثم فإن تعزيز الصحة النفسية ليس مهمة العيادة وحدها، بل يشمل أيضًا سياسات العمل العادلة، وحماية الأسر، والتعليم الرحيم، وتوفير الرعاية الأولية الميسرة.',
        bodyEn:
          'Public-health evidence demonstrates that sustained unemployment, poverty, violence, displacement, discrimination, loneliness, and relentless digital strain substantially elevate population rates of anxiety and depression. Protecting mental health therefore extends well beyond clinics into fair work, child safeguarding, compassionate schooling, and accessible community care.',
        citationIds: ['REF-P-006', 'REF-P-009', 'REF-P-095'],
      },
      {
        key: 'practical_implications',
        headingAr: 'كيف يوجّه الفهم التكاملي خطة العناية والوقاية الشخصية؟',
        headingEn: 'How Holistic Insight Guides Balanced Personal Care',
        epistemicTag: 'I',
        bodyAr:
          'حين يدرك الفرد تعدد العوامل فإنه يفحص احتياجاته بإنصاف وهدوء: يراجع طبيبه لاستبعاد نقص الفيتامينات أو الغدة أو اضطراب النوم، ويحسّن تواصله وحدوده في العمل والأسرة، ويزرع عادات الإيمان والامتنان والصحبة الطيبة، ويلجأ إلى العلاج النفسي أو الدوائي المرخص حين يلزم. وبذلك يحمي نفسه من الحيرة والوصم ويستثمر في أسباب العافية كاملة.',
        bodyEn:
          'Seeing multiple interacting layers helps people care for themselves calmly: consulting doctors to rule out thyroid, nutrient, or sleep issues; refining boundaries and support at work and home; cultivating gratitude, faith, and friendship; and welcoming licensed therapy or medical care whenever warranted.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الاضطراب النفسي ناتج عن سبب روحي واحد فقط أو عن ضعف الإيمان.',
      'حصر تفسير الصحة النفسية في كيمياء الدماغ مع تجاهل الفقر والعنف والوحدة.',
      'الظن بأن الاستعداد الوراثي يعني حتمية الإصابة دون أي دور للوقاية والبيئة.',
    ],
    misconceptionsEn: [
      'Reducing mental illness solely to spiritual failure or weak faith.',
      'Focusing exclusively on brain chemistry while ignoring poverty, trauma, and isolation.',
      'Treating inherited vulnerability as guaranteed destiny untouched by prevention.',
    ],
    faqsAr: [
      { q: 'هل يعني الفهم الطبي للاكتئاب والقلق إلغاء دور الإيمان والأسرة؟', a: 'كلا؛ بل يكمل كل بعد الآخر: الدواء أو العلاج النفسي يعالج المسارات السريرية، والإيمان والأسرة يمدان القلب بالمعنى والاحتواء والاستقرار.' },
      { q: 'ما أيسر خطوة عملية لفحص المحددات الجسدية عند تعب المزاج؟', a: 'إجراء فحص طبي أساسي يشمل الغدة الدرقية والحديد وفيتامين دال والنوم قبل استنتاج أن الضيق نفسي بحت.' },
    ],
    faqsEn: [
      { q: 'Does medical understanding erase the value of faith and family?', a: 'No; clinical care, spiritual grounding, and warm family support complement one another powerfully.' },
      { q: 'What simple physical check helps alongside mood care?', a: 'A routine medical screen covering thyroid function, iron, vitamin D, and sleep quality often uncovers treatable contributors.' },
    ],
    refIds: ['REF-I-001', 'REF-P-002', 'REF-Q-001', 'REF-S-001', 'REF-P-008', 'REF-P-001', 'REF-P-005', 'REF-P-091', 'REF-P-006', 'REF-P-009', 'REF-P-095'],
  },

  'M05.B01.C01.S01.A07': {
    articleId: 'M05.B01.C01.S01.A07',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يزيل حاجز التردد والوصم ويقدم علامات عملية واضحة لمعرفة متى يُطلب الدعم المهني أو الطارئ.',
      importanceEn: 'Lowers stigma and provides crisp indicators showing when professional or emergency help is warranted.',
      scopeAr: 'المؤشرات المستمرة في الوظيفة والمزاج والنوم، شرعية التداوي في الإسلام، معايير الخطر العاجل، والتمييز بين التخصصات المرخصة وغير المؤهلين.',
      scopeEn: 'Persistent functional, mood, and sleep cues, Islamic encouragement of medical care, urgent crisis thresholds, and choosing qualified professionals.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل وقائي عالي الأثر يحمي الأرواح ويختصر سنوات من المعاناة الصامتة.',
      sizeRationaleEn: 'High-impact preventive entry shortening silent suffering and guiding safe timely care.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'why_early_help_matters',
        headingAr: 'طلب المساعدة المتخصصة وعي ومسؤولية لا علامة عجز',
        headingEn: 'Seeking Professional Help as Wisdom Rather Than Weakness',
        epistemicTag: 'I',
        bodyAr:
          'يتأخر كثير من الناس سنوات طويلة قبل استشارة طبيب أو أخصائي نفسي، منتظرين أن يتفاقم الضيق إلى انهيار كامل أو عجز عن العمل والعلاقات، بسبب الخجل من نظرات المجتمع أو الأمل بأن يزول الألم وحده مع الوقت. غير أن القاعدة الصحية الراسخة في الطب النفسي تشبه الطب الباطني تمامًا: التدخل المبكر أيسر وأسرع أثرًا وأقل كلفة بكثير من الانتظار حتى تتعقد الأعراض وتؤثر في الأسرة والمهنة والجسد. ولا يعني اللجوء إلى مختص أن الإنسان ضعيف أو قليل الإيمان، بل يعكس أمانته تجاه نفسه ومن يعولهم.',
        bodyEn:
          'Many people wait years before consulting a physician or licensed mental-health specialist—hoping distress fades on its own or fearing gossip—until strain escalates into collapse at work or home. Yet mental healthcare mirrors physical medicine closely: early evaluation is gentler, faster, and far less costly than letting symptoms harden. Reaching out signals honest stewardship toward oneself and loved ones, never weakness or failed faith.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
      {
        key: 'seeking_treatment_islam',
        headingAr: 'التداوي والأخذ بالأسباب وإزالة وصمة العيادة في الهداية النبوية',
        headingEn: 'Encouragement to Seek Healing in Prophetic Tradition',
        epistemicTag: 'T',
        bodyAr:
          'أرشد النبي صلى الله عليه وسلم أمته صراحةً إلى التداوي ومراجعة أهل الخبرة والاختصاص؛ ففي الحديث الصحيح تداووا عباد الله فإن الله لم يضع داءً إلا وضع له دواءً. ولا تعارض أبدًا بين التداوي الطبي والنفسي وبين الدعاء والقرآن والرقية الشرعية المنضبطة الخالية من الشعوذة والاستغلال، وإنما الخطأ الفادح هو الاستغناء غير المسؤول عن العلاج المرخص في الحالات السريرية التي تحتاج تقييمًا طبيًا ونفسيًا دقيقًا.',
        bodyEn:
          'Prophetic guidance plainly encourages seeking qualified care: God placed remedies alongside ailments, inviting believers to pursue lawful healing responsibly. Faith, prayer, and sound spiritual comfort walk in full harmony with evidence-based medical and psychological treatment—whereas rejecting licensed clinical help or falling for exploitative unlicensed claims endangers vulnerable sufferers.',
        citationIds: ['REF-S-001', 'REF-P-008'],
      },
      {
        key: 'practical_indicators',
        headingAr: 'أبرز المؤشرات التي تدعو إلى حجز تقييم مهني',
        headingEn: 'Key Indicators Warranting a Professional Evaluation',
        epistemicTag: 'P',
        bodyAr:
          'تشير المرجعيات العالمية إلى معيار عملي واضح يُلخص في الاستمرار والشدة وتعطل الوظيفة اليومية. وتستدعي المؤشرات التالية استشارة طبيب أو مختص نفسي مرخص: حزن عميق أو فقدان شغف أو فراغ مستمر يتجاوز أسبوعين، أو قلق وهلع ومخاوف متلاحقة تمنع الراحة أو الخروج، أو اضطراب شديد في النوم أو الشهية دون سبب عضوي مفسَّر، أو وساوس وأفعال قهرية تستنزف ساعات اليوم، أو صعوبة ظاهرة في التركيز أو أداء العمل والدراسة، أو نوبات غضب وعزلة شديدة تؤذي العلاقات، أو الاعتماد المتزايد على المواد أو السلوكيات القهرية لتخدير الألم.',
        bodyEn:
          'Global guides emphasize three practical signals: persistence, intensity, and impaired daily life. Professional evaluation is advisable whenever someone notices lingering low mood or numbness beyond two weeks, recurrent panic or anxiety narrowing daily freedom, major unexplained shifts in sleep or appetite, time-consuming intrusive obsessions or compulsions, marked drops in work or school functioning, sharp isolation or volatility straining bonds, or growing reliance on substances or addictive escapes to numb pain.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'emergency_red_flags',
        headingAr: 'علامات الخطر العاجل التي تتطلب تدخلًا فوريًا',
        headingEn: 'Urgent Warning Signs Requiring Immediate Support',
        epistemicTag: 'P',
        bodyAr:
          'تتجاوز بعض الحالات انتظار موعد اعتيادي، وتتطلب مساعدة طارئة فورية: وجود أفكار صريحة أو خطة لإيذاء النفس أو إنهاء الحياة، أو محاولة إيذاء الآخرين، أو فقدان حاد للصلة بالواقع كالهلوسة أو الضلالات المقلقة المصحوبة بالخطر، أو هياج شديد مفاجئ، أو انسداد كامل عن الأكل والشرب والنوم، أو أعراض جسدية حادة كألم صدر مفاجئ يحتاج تقييمًا طبيًا عاجلًا. وفي هذه الظروف يُنصح بالتوجه فورًا لأقرب قسم طوارئ أو الاتصال بخطوط الأزمات والدعم النفسي المحلية، وعدم ترك المصاب وحده في خطر. وتذكّر أن هذا المدخل توعوي فقط ولا يُغني عن التقييم الطبي الفوري.',
        bodyEn:
          'Certain red flags cannot wait for a routine appointment and demand immediate care: explicit thoughts or plans of self-harm or suicide, imminent risk of harming others, sudden severe disconnection from reality such as alarming hallucinations or delusions, severe agitation, inability to eat, drink, or sleep for days, or acute physical symptoms such as sudden chest pain needing urgent medical triage. In any immediate danger, go to the nearest emergency department or call local official crisis lines without leaving the person unsafe and alone. Educational guidance never substitutes for emergency clinical care.',
        citationIds: ['REF-E-002', 'REF-P-002'],
      },
      {
        key: 'choosing_qualified_care',
        headingAr: 'التمييز بين التخصصات المرخصة والحذر من غير المؤهلين',
        headingEn: 'Choosing Licensed Specialists Over Unqualified Claims',
        epistemicTag: 'I',
        bodyAr:
          'تتوزع الرعاية المهنية الآمنة على أدوار متكاملة: طبيب الأسرة لاستبعاد الأسباب العضوية والتوجيه الأولي، والطبيب النفسي المرخص للتشخيص الطبي ووصف أو متابعة الأدوية عند الحاجة، والأخصائي النفسي الإكلينيكي لتقديم العلاج النفسي المبني على الدليل كالعلاج المعرفي السلوكي وغيره. ومن المهم التحقق من الترخيص المهني والالتزام بالسرية وأخلاقيات المهنة، والحذر من المدّعين غير المرخصين أو من يَعِدون بعلاج سحري سريع في جلسة واحدة أو ينصحون بإيقاف الدواء دون إشراف الطبيب.',
        bodyEn:
          'Safe care draws on clear licensed roles: family physicians ruling out physical causes, psychiatrists providing medical assessment and medication oversight when indicated, and clinical psychologists delivering evidence-based psychotherapy. Verify professional licensing and confidentiality standards, staying wary of unlicensed voices promising instant miracle cures or urging people to stop prescribed medicine without medical supervision.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن زيارة الطبيب أو الأخصائي النفسي تعني الجنون أو الفقد الكامل للأهلية.',
      'الاعتقاد بأن الدواء النفسي يُسبب الإدمان دائمًا أو يغيّر شخصية الإنسان إلى الأبد.',
      'الاعتماد على الدورات غير المرخصة أو التوقف المفاجئ عن الدواء دون مراجعة الطبيب.',
    ],
    misconceptionsEn: [
      'Assuming seeing a psychiatrist or therapist means total loss of sanity.',
      'Believing prescribed psychiatric medications always cause addiction or erase personality.',
      'Relying on unlicensed advice or stopping prescribed treatment abruptly without medical oversight.',
    ],
    faqsAr: [
      { q: 'ماذا أفعل إذا كنت مترددًا بين طبيب نفسي وأخصائي نفسي؟', a: 'البدء بأي منهما مرخصًا أو بطبيب الأسرة خطوة ممتازة؛ إذ يقوم المختص بالتقييم الأولي وتوجيهك إلى التكامل المناسب لحالتك.' },
      { q: 'كيف أشجع قريبًا يرفض طلب المساعدة رغم شدة معاناته؟', a: 'بالاستماع الدافئ الخالي من الجدال والإلزام، وتأكيد احترامه ومودته، وعرض مرافقته في الزيارة الأولى، مع التدخل العاجل فور وجود خطر على السلامة.' },
    ],
    faqsEn: [
      { q: 'Should I book with a psychologist, psychiatrist, or family doctor first?', a: 'Any licensed starting point works well; initial evaluation helps coordinate the right combination of medical and therapeutic support.' },
      { q: 'How can I gently encourage a reluctant loved one to seek care?', a: 'Listen warmly without lecturing, preserve dignity, offer to accompany them to a first appointment, and escalate immediately if safety risk appears.' },
    ],
    refIds: ['REF-I-001', 'REF-P-002', 'REF-S-001', 'REF-P-008', 'REF-P-001', 'REF-E-002'],
  },
};
