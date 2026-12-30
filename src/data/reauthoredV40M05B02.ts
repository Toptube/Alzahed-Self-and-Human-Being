import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 40 (v40.0.0) — Batch 2C: M05.B02 (A02, A03, A05, C02.S01.A01)
 * Anxiety & Mood — Panic Attacks (HIGH SENS), Phobias (HIGH SENS), Mood Disorders (ELEVATED),
 * Needs & Family Support in Anxiety & Depression (HIGH SENS).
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

export const REAUTHORED_V40_M05_B02: Record<string, FullArticleContent> = {
  'M05.B02.C01.S01.A02': {
    articleId: 'M05.B02.C01.S01.A02',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'مدخل عالي الحساسية يشرح نوبات الهلع وآلياتها الجسدية والنفسية ويميزها عن الطوارئ القلبية دون تشخيص ذاتي.',
      importanceEn: 'High-sensitivity entry explaining panic attacks, body-mind feedback loops, and medical triage without self-diagnosis.',
      scopeAr: 'تعريف نوبة الهلع، النموذج المعرفي لكلارك، الفحص الطبي لاستبعاد الطوارئ، سبل التهدئة والتعافي، والرؤية الرحيمة غير الوصمية عند البلخي.',
      scopeEn: 'Defining panic attacks, Clark cognitive loop, ruling out cardiac emergencies, evidence-based care, and compassionate framing echoing Al-Balkhi.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'موضوع شديد الحساسية يكثر فيه الخلط بين الهلع والطوارئ العضوية أو الوصم الروحي.',
      sizeRationaleEn: 'High-sensitivity topic demanding calm medical triage guidance, zero stigma, and no prescribing.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'panic_definition',
        headingAr: 'ما هي نوبة الهلع؟ استجابة إنذار حادة لا ضعفًا ولا تمثيلًا',
        headingEn: 'What Is a Panic Attack? A Fierce False Alarm, Never Weakness',
        epistemicTag: 'I',
        bodyAr:
          'نوبة الهلع موجة مفاجئة شديدة من الخوف أو الضيق الحاد تبلغ ذروتها غالبًا خلال دقائق معدودة، وتصاحبها أعراض جسدية مرعبة مثل تسارع نبض القلب، وضيق التنفس، والدوخة، والتعرق، والرجفة، والغثيان، أو الشعور بالاختناق والانفصال المؤقت عن الواقع، مع فكرة طاغية بأن الإنسان على وشك الموت أو الإغماء أو فقدان السيطرة. ورغم أن النوبة مخيفة للغاية في لحظتها، فإنها في جوهرها تفعيل مفاجئ لنظام الإنذار الفطري في الجسم (الكر والفر) في غياب خطر خارجي حقيقي. ولا تمثل أبدًا دلالة على جبن الشخص أو تمثيله أو ضعف إيمانه.',
        bodyEn:
          'A panic attack is a sudden surge of intense fear or discomfort typically peaking within minutes, accompanied by vivid bodily alarms such as racing heartbeat, shortness of breath, dizziness, trembling, sweating, nausea, or temporary unreality, alongside terrifying thoughts of dying, fainting, or losing control. Though deeply frightening while unfolding, it reflects a sudden misfire of the body built-in threat alarm in the absence of real immediate danger—never cowardice, drama, or weak faith.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'compassion_heritage_balkhi',
        headingAr: 'الوعي المبكر بالفزع والاضطراب الوجداني في التراث الإسلامي',
        headingEn: 'Early Recognition of Sudden Fear in Abu Zayd al-Balkhi',
        epistemicTag: 'T',
        bodyAr:
          'يعود التمييز الرحيم بين الأعراض النفسية الطارئة وبين التقصير الأخلاقي إلى قرون مضت في التراث العلمي الإسلامي؛ إذ أدرج أبو زيد البلخي الفزع والجزع ضمن الأعراض النفسية الشائعة التي تُصيب الفضلاء والأقوياء وتقبل التوجيه والعناية والوقاية كما تُعالج أمراض الجسد. ويمثل استحضار هذا الوعي حماية بالغة ضد الاتهامات الظالمة التي تحوّل معاناة المصاب بنوبات الهلع إلى حرج أو خجل يمنعه من طلب الرعاية الطبية الصحيحة.',
        bodyEn:
          'Compassionate differentiation between acute fear episodes and moral failure dates back centuries in Islamic medical heritage: Abu Zayd al-Balkhi counted intense fright and distress among recognized conditions afflicting honorable people and deserving calm prevention and care just like bodily ailments. Remembering that stance shields sufferers from unjust shame that blocks proper medical evaluation.',
        citationIds: ['REF-T-002', 'REF-I-001'],
      },
      {
        key: 'cognitive_loop_clark',
        headingAr: 'الحلقة المفرغة للتفسير الكارثي في ضوء البحث العلمي',
        headingEn: 'Clark Cognitive Model of Panic Loops',
        epistemicTag: 'P',
        bodyAr:
          'فسّر ديفيد كلارك في نموذجه المعرفي الكلاسيكي كيف تتحول إشارة جسدية بريئة—كتسارع نبض بعد صعود درج أو قلة نوم أو فنجان قهوة إضافي—إلى نوبة هلع مكتملة. فعندما يفسر العقل هذه الإشارة فورًا بصورة كارثية مثل قلبي يتوقف الآن، يطلق الدماغ موجة أدرينالين جديدة تزيد سرعة القلب وضيق النفس، مما يبدو للمصاب وكأنه يؤكد توقعه المخيف فتكتمل الحلقة. وبفهم هذه الآلية العلمية يتلاشى جزء كبير من الرعب الغامض، كما يوضح النموذج لماذا يرسّخ التجنب الكامل للأماكن الخوفَ ويقوي اضطراب الهلع بمرور الوقت.',
        bodyEn:
          'David Clark landmark cognitive model explains how benign bodily sensations—a faster pulse from stairs, short sleep, or extra caffeine—can escalate into full panic. Interpreting that sensation catastrophically (my heart is stopping) triggers a fresh surge of adrenaline sharpening heartbeat and breathlessness, seemingly confirming the dread and locking the loop. Grasping that cycle demystifies terror and clarifies why avoiding feared places unintentionally entrenches panic disorder over time.',
        citationIds: ['REF-P-100', 'REF-P-003', 'REF-P-005'],
      },
      {
        key: 'medical_triage_first',
        headingAr: 'أولوية التقييم الطبي لاستبعاد الطوارئ القلبية والعضوية',
        headingEn: 'Medical Evaluation First to Rule Out Cardiac or Physical Causes',
        epistemicTag: 'P',
        bodyAr:
          'لأن أعراض نوبة الهلع قد تتشابه ظاهريًا مع حالات طبية عاجلة مثل مشكلات القلب أو الربو أو اضطرابات الغدة الدرقية أو هبوط السكر، لا يجوز أبدًا للمريض أو محيطه افتراض أنها مجرد هلع نفسي دون فحص طبي موثق—خصوصًا في المرة الأولى أو عند وجود عوامل خطر كألم صدر ضاغط ينتقل للذراع أو الفك أو إغماء أو تاريخ قلبي. فالفحص الطبي العاجل أو الطارئ هو الخطوة المسؤولة الأولى، ولا يقدم هذا المدخل أي تشخيص أو وصفة دوائية أو تعديل لجرعة.',
        bodyEn:
          'Because panic symptoms visibly overlap with urgent medical problems—cardiac conditions, asthma flares, thyroid shifts, or blood-sugar drops—neither a patient nor bystander should assume an unfamiliar attack is harmless panic without proper medical screening, especially on first occurrence or with crushing chest pain, radiation to arm or jaw, fainting, or cardiac risk factors. Prompt medical evaluation always comes first; this educational entry never diagnoses conditions or prescribes or adjusts medications.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'grounding_and_recovery',
        headingAr: 'التهدئة الآمنة أثناء النوبة وخطة التعافي المبنية على الدليل',
        headingEn: 'Safe Grounding During an Attack and Evidence-Based Recovery',
        epistemicTag: 'I',
        bodyAr:
          'بعد الاطمئنان الطبي على سلامة القلب والجسد، تساعد خطوات هادئة أثناء النوبة في عبور الذروة بأمان: تذكير النفس بهدوء بأن هذه موجة إنذار مؤقتة ستنحسر خلال دقائق، وإبطاء الزفير بلطف دون كتم النفس، وتثبيت الانتباه على حواس الحاضر كالشعور بقدميك على الأرض وملاحظة أشياء محددة في الغرفة. أما على المدى الطويل فيُعد العلاج المعرفي السلوكي مع مختص مرخص—ومعه التقييم الدوائي من طبيب نفسي عند اللزوم—من أنجح المسارات لاستعادة الحرية والطمأنينة الكاملة.',
        bodyEn:
          'Once medical evaluation clears physical danger, gentle steps help ride out an episode safely: calmly reminding yourself this wave is temporary and will crest, slowing the exhale softly without forcing breath-holds, and anchoring attention on present senses such as feet meeting the floor or naming objects around the room. Over the longer term, licensed cognitive-behavioral therapy—paired with psychiatric medical options when appropriate—offers strong, proven relief restoring freedom and confidence.',
        citationIds: ['REF-I-001', 'REF-P-003', 'REF-P-004'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن نوبة الهلع تعني جنونًا وشيكًا أو عطلًا أخلاقيًا أو ضعف إيمان.',
      'افتراض أن كل ألم مفاجئ في الصدر مجرد هلع دون فحص طبي خصوصًا في المرة الأولى.',
      'ترك جميع الأماكن والمواصلات التي حدثت فيها النوبة ظنًا أن ذلك يحمي من تكرارها.',
    ],
    misconceptionsEn: [
      'Assuming panic attacks signal impending madness, moral defect, or weak faith.',
      'Writing off sudden chest pain as panic without medical review, especially the first time.',
      'Avoiding every place tied to a past attack, which quietly reinforces the fear loop.',
    ],
    faqsAr: [
      { q: 'كيف يدعم القريب شخصًا يمر بنوبة هلع في لحظتها؟', a: 'البقاء هادئًا وبصوت مطمئن منخفض، والتنفس ببطء معه دون حشره بأسئلة كثيرة، وعدم السخرية أو التقليل من شعوره، مع التوجه للطوارئ فور وجود علامات خطر طبي غير معتادة.' },
      { q: 'هل تشفى نوبات الهلع نهائيًا أو تستمر مدى الحياة؟', a: 'يتحسن أغلب المصابين تحسنًا كبيرًا للغاية مع العلاج المعرفي السلوكي والرعاية الطبية المنضبطة وتقليل المنبهات وتحسين النوم.' },
    ],
    faqsEn: [
      { q: 'How can a loved one help during an active panic attack?', a: 'Stay calm with a low soothing voice, breathe slowly alongside them without firing rapid questions, avoid dismissing their terror, and seek urgent medical triage if unusual cardiac warning signs appear.' },
      { q: 'Can panic disorder genuinely improve over time?', a: 'Yes; the vast majority improve substantially through licensed cognitive-behavioral care, steady medical guidance where indicated, sleep recovery, and moderated caffeine.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-T-002', 'REF-P-100', 'REF-P-003', 'REF-P-005', 'REF-P-002', 'REF-P-004'],
  },

  'M05.B02.C01.S01.A03': {
    articleId: 'M05.B02.C01.S01.A03',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'مدخل عالي الحساسية يميز بين الخوف الطبيعي والرهاب المحدّد والاجتماعي ويوضح العلاج التدريجي الآمن.',
      importanceEn: 'High-sensitivity entry distinguishing ordinary caution from impairing phobias and detailing safe gradual care.',
      scopeAr: 'تعريف الرهاب وأنواعه، فخ التجنب، العلاج بالتعرض المتدرج تحت إشراف مختص، عدم السخرية أو الإكراه الصادم، وحدود الإرشاد التربوي.',
      scopeEn: 'Defining specific and social phobias, avoidance loops, supervised graded exposure, rejecting forceful flooding or mockery, and educational boundaries.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'موضوع حساس يستلزم تفادي التجارب الصادمة القسرية والتشخيص الذاتي.',
      sizeRationaleEn: 'Sensitive subtopic guarding against abusive forced confrontation and self-diagnosis.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'phobia_definition',
        headingAr: 'الفرق بين الخوف الوقائي الطبيعي وبين الرهاب المعطِّل',
        headingEn: 'Separating Protective Fear From Impairing Phobias',
        epistemicTag: 'I',
        bodyAr:
          'الخوف شعور طبيعي نافع ينبهنا للأخطار الحقيقية كالوقوف على حافة شاهقة أو مواجهة حيوان مفترس. أما الرهاب فهو خوف شديد متكرر لا يتناسب مع حجم الخطر الواقعي لموقف أو شيء محدد—كالمصاعد أو الطيران أو الإبر الطبية أو المرتفعات أو التحدث أمام الناس—ويستمر عادة لعدة أشهر دافعًا صاحبه إلى التجنب المؤلم الذي يضيّق حياته ودراسته وعمله وعلاقاته. ويدرك كثير من المصابين أن خوفهم مبالغ فيه منطقيًا، لكنهم يشعرون بأن أجسادهم لا تستجيب للإقناع العقلي المجرد.',
        bodyEn:
          'Fear protects life when facing genuine threats such as steep ledges or real danger. A phobia, by contrast, involves intense, recurring fear wildly out of proportion to actual risk—around elevators, flights, medical needles, heights, or social scrutiny—persisting for months and driving painful avoidance that shrinks schooling, work, or relationships. Many sufferers recognize intellectually that the threat is minor, yet feel their nervous system refusing calm logic.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'diagnostic_and_cognitive_view',
        headingAr: 'كيف يترسخ الرهاب بدائرة التجنب في الأدلة السريرية؟',
        headingEn: 'How Avoidance Sustains Phobias in Clinical Research',
        epistemicTag: 'P',
        bodyAr:
          'توضح المرجعيات التشخيصية مثل الدليل التشخيصي الخامس والتصنيف الدولي الحادي عشر وأبحاث بيك المعرفية أن الرهاب حالة شائعة قابلة للعلاج بفاعلية عالية، ولا يعكس ضعف عقل أو شخصية. وتكمن الآلية التي تبقي الرهاب حيًا في الراحة الفورية الخادعة التي يشعر بها المصاب عند الهروب أو التجنب: فحين يبتعد عن المصعد ويهدأ نبضه، يتلقى دماغه تأكيدًا زائفًا بأن الهروب هو ما أنقذه، فيكبر الخوف في المرة القادمة بدل أن يضعف.',
        bodyEn:
          'Clinical frameworks including DSM-5-TR, ICD-11, and Beck cognitive research classify phobias among the most common and treatable mental-health conditions—never signs of weak intellect or cowardice. Avoidance powers the loop through short-lived relief: stepping away from an elevator eases pulse fast, tricking the brain into believing escape prevented disaster and keeping fear even louder next time.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-003'],
      },
      {
        key: 'why_forced_flooding_hurts',
        headingAr: 'خطر الإكراه العنيف والسخرية بدعوى كسر الخوف',
        headingEn: 'Why Mockery and Forced Confrontation Worsen Phobias',
        epistemicTag: 'I',
        bodyAr:
          'يلجأ بعض الأهل أو الأقران أحيانًا إلى أساليب مؤذية مثل حبس شخص يخاف الظلام أو إجباره على لمس ما يفزعه فجأة أو السخرية منه أمام الناس بدعوى تعويده. وتشير الأدبيات السريرية بوضوح إلى أن الإرغام الصادم غير المتفق عليه يضاعف الذعر ويهدم الثقة وقد يضيف جرحًا نفسيًا أو صدمة جديدة تعقد العلاج لاحقًا. والمنهج الصائب إنسانيًا وعلميًا هو الرفق والاحترام ومشاركة المصاب في اختيار خطوات متدرجة آمنة.',
        bodyEn:
          'Misguided attempts to force someone past fear—trapping them in dark rooms, thrusting feared objects closer, or mocking them publicly—inflict real harm, deepen panic, and shatter trust while making future recovery harder. Both ethics and clinical science insist on dignity, consent, and gentle pacing.',
        citationIds: ['REF-I-001', 'REF-P-003'],
      },
      {
        key: 'evidence_based_exposure',
        headingAr: 'التعرض التدريجي الموجَّه بوصفه أنجح طريق للتعافي',
        headingEn: 'Supervised Graded Exposure as Proven Recovery Path',
        epistemicTag: 'P',
        bodyAr:
          'تثبت عقود من التجارب المحكّمة أن أنجح علاج للرهاب هو العلاج المعرفي السلوكي بالتعرض المتدرج تحت إشراف مختص مرخص: يرتب المعالج والمصاب سلمًا من المواقف من الأسهل إلى الأصعب، ثم يخطو الشخص خطوة صغيرة آمنة ويمكث فيها حتى يبدأ التوتر بالانخفاض تدريجيًا من تلقاء نفسه، فيتعلم الجهاز العصبي بالأدلة الواقعية أن الموقف محتمل وآمن. ولا يتولى هذا النص وصف خطط دوائية أو بديلة عن التقييم الطبي المهني عند تعقّد الحالة.',
        bodyEn:
          'Decades of controlled trials confirm licensed cognitive-behavioral therapy with graded exposure as the gold-standard pathway: therapist and patient jointly map a ladder from mild to harder cues, taking manageable consensual steps and staying until alarm settles naturally so the brain relearns safety firsthand. Severe or complex cases may also involve physician assessment alongside therapy; this educational guide never prescribes medication or replaces licensed care.',
        citationIds: ['REF-P-004', 'REF-P-006', 'REF-P-001'],
      },
      {
        key: 'when_to_seek_help',
        headingAr: 'مؤشرات طلب الدعم المهني وحفظ الأمان الشخصي',
        headingEn: 'When to Seek Support and Keep Safety First',
        epistemicTag: 'I',
        bodyAr:
          'حين يبدأ الرهاب بتعطيل العلاج الطبي الضروري—كرهاب الإبر أو الأسنان—أو يمنع حضور الدراسة والعمل أو السفر أو التواصل الاجتماعي، أو يرافقه هلع شديد أو حزن ممتد، تكون مراجعة مختص نفسي مرخص قرارًا عمليًا ميسرًا يختصر سنوات من القيود اليومية، ولا يغني المحتوى التوعوي أبدًا عن التشخيص والمتابعة السريرية.',
        bodyEn:
          'Whenever phobia blocks vital healthcare—such as needles or dental visits—restricts work, schooling, travel, or relationships, or accompanies heavy distress or depression, consulting a licensed clinician swiftly reopens daily freedom. Educational reading always supports rather than replaces personal clinical care.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن حبس المصاب فجأة مع مصدر خوفه يشفي الرهاب سريعًا.',
      'السخرية من رهاب الحشرات أو الإبر أو المرتفعات واعتبارها مجرد ترف ودلع.',
      'الاعتقاد بأن الرهاب قدر دائم يستحيل تخفيفه أو التعافي منه.',
    ],
    misconceptionsEn: [
      'Believing sudden forced confrontation quickly cures a phobia.',
      'Mocking phobias of needles, insects, or heights as childish drama.',
      'Assuming severe phobias remain untreatable for life.',
    ],
    faqsAr: [
      { q: 'هل يؤثر رهاب الإبر أو الأطباء على الصحة الجسدية؟', a: 'نعم؛ قد يؤخر فحوصات وعلاجات ضرورية، لذا يفيد إبلاغ الطاقم الطبي بهدوء قبل الموعد والعمل مع مختص نفسي على خطة تعرض متدرجة لطيفة.' },
      { q: 'هل يختلف الرهاب الاجتماعي عن الخجل العادي؟', a: 'نعم؛ الخجل العادي يهدأ بالتآلف التدريجي ولا يعطل الحياة كثيرًا، أما الرهاب الاجتماعي فيسبب ذعرًا شديدًا من الحكم والرفض وتجنبًا مستمرًا للمناسبات والعمل.' },
    ],
    faqsEn: [
      { q: 'Can needle or medical phobias impact physical health?', a: 'Yes; delaying checkups carries real risks, so informing clinics calmly beforehand and seeking brief graded-exposure therapy helps greatly.' },
      { q: 'How does social phobia differ from ordinary shyness?', a: 'Shyness usually eases with warmth and leaves life open; social anxiety disorder brings intense dread of scrutiny driving persistent avoidance.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-P-006'],
  },

  'M05.B02.C01.S01.A05': {
    articleId: 'M05.B02.C01.S01.A05',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'يوضح طيف اضطرابات المزاج بدقة تميز الحزن الطبيعي من الاكتئاب والاضطراب ثنائي القطب دون تشخيص ذاتي.',
      importanceEn: 'Clarifies the mood-disorder spectrum, separating ordinary sorrow from depression and bipolar patterns without self-diagnosis.',
      scopeAr: 'التمييز بين التقلب الطبيعي والاضطراب، النظرة العلمية والتكاملية، الحذر من التشخيص الشعبي، أثر النوم، ومبادئ الرعاية المرخصة والطوارئ.',
      scopeEn: 'Ordinary mood shifts versus clinical disorders, integrated scientific framing, caution against social-media labels, sleep rhythm, and licensed care.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي واسع الأثر يحمي من الخلط والوصم ويوجّه للتشخيص السليم.',
      sizeRationaleEn: 'Major overview curbing mislabeling and guiding safe professional evaluation.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'mood_spectrum',
        headingAr: 'المزاج الطبيعي واضطرابات المزاج: أين يقع الحد الفاصل؟',
        headingEn: 'Everyday Mood Shifts Versus Clinical Mood Disorders',
        epistemicTag: 'I',
        bodyAr:
          'يتقلب مزاج كل إنسان بين النشاط والفرح والفتور والحزن تبعًا للنوم والأخبار والضغوط والفقد. غير أن اضطرابات المزاج تتجاوز هذه التموجات اليومية المفهومة لتشمل تبدلات عميقة وممتدة في الطاقة والنوم والتفكير والشعور بالمتعة تعيق سير الحياة الطبيعية. وتشمل أبرز فئاتها الاضطرابات الاكتئابية التي يغلب عليها ثقل الحزن أو انطفاء الشغف والإرهاق، واضطراب ثنائي القطب الذي تتناوب فيه نوبات اكتئاب مع نوبات هوس أو هوس خفيف تتسم بطاقة مرتفعة غير معتادة وقلة حاجة للنوم وتسارع الأفكار والاندفاع.',
        bodyEn:
          'Every person moves naturally across brighter and heavier moods shaped by sleep, work, news, and loss. Mood disorders cross beyond ordinary waves into deeper, prolonged shifts in energy, sleep, thought, and pleasure that meaningfully impair life. Primary categories include depressive disorders—marked by lingering heaviness, numbness, or exhaustion—and bipolar disorders, cycling between depression and episodes of mania or hypomania featuring unusual bursts of energy, shrunk need for sleep, racing speech, and impulsivity.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'clinical_standards_dsm_icd',
        headingAr: 'معايير التقييم المهني وخطر استعارة الملصقات السريرية عشوائيًا',
        headingEn: 'Clinical Assessment Criteria and Avoiding Casual Labeling',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد المرجعيات العالمية مثل الدليل التشخيصي الخامس والتصنيف الدولي الحادي عشر أن تشخيص أي اضطراب مزاجي يتطلب تاريخًا طبيًا ونفسيًا دقيقًا يستبعد الأسباب الجسدية كاضطرابات الغدة الدرقية أو آثار بعض الأدوية، ويتحقق من مدة الأعراض وشدتها وتكرارها. وقد شاع مؤخرًا على منصات التواصل وصف كل شخص متقلب المزاج أو غاضب بأنه ثنائي القطب، وهو تبسيط ظالم يضر بالطرفين: يوصم السلوك العادي من جهة، ويؤخر فهم المعاناة الحقيقية للمصابين الفعليين من جهة أخرى.',
        bodyEn:
          'International guides including DSM-5-TR and ICD-11 emphasize that diagnosing any mood disorder demands careful clinical history ruling out medical mimics such as thyroid issues or medication effects while assessing duration, pattern, and severity. Online slang routinely calls any moody friend bipolar—harming both ordinary people through lazy labeling and genuine patients through trivialized care.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-006'],
      },
      {
        key: 'biological_cognitive_interaction',
        headingAr: 'تفاعل البيولوجيا وإيقاع النوم مع أنماط التفكير والبيئة',
        headingEn: 'Interplay of Biology, Sleep Rhythm, Thought Habits, and Context',
        epistemicTag: 'P',
        bodyAr:
          'تبرز الأبحاث الحديثة أن اضطرابات المزاج تنشأ من تلاقي استعدادات وراثية وبيولوجية، وحساسية في إيقاعات النوم واليقظة البيولوجية، وخبرات ضاغطة أو فاقدة، وأنماط تفكير سلبية راسخة تناولها بيك في العلاج المعرفي. فاضطراب النوم الشديد ليس مجرد عَرض جانبي بل قد يسبق النوبة ويؤججها في كثير من الحالات، مما يجعل انتظام الروتين اليومي والوقاية من الحرمان الليلي حجر زاوية في الاستقرار.',
        bodyEn:
          'Modern evidence links mood disorders to interacting biological vulnerability, circadian sleep-wake sensitivity, heavy life stress or loss, and entrenched negative thought patterns studied by Beck. Severe sleep disruption acts not only as a symptom but frequently as a trigger fueling mood shifts—making steady sleep and daily rhythm a cornerstone of stabilization.',
        citationIds: ['REF-P-003', 'REF-P-006'],
      },
      {
        key: 'dignity_and_faith_harmony',
        headingAr: 'الرفض القاطع لوصم المصابين بضعف الإيمان أو الإرادة',
        headingEn: 'Rejecting Stigma Equating Mood Illness With Weak Faith',
        epistemicTag: 'I',
        bodyAr:
          'من أخطر العوائق أمام علاج اضطرابات المزاج شيوع أحكام قاسية تحمّل المصاب ذنب مرضه بزعم قلة الصلاة أو ضعف الشخصية، مع أن الأنبياء والصالحين والبشر جميعًا يمرون بمشاعر حزن عميقة وأن المرض الصحي لا يسقط منزلة الإنسان عند الله. بل يجتمع السعي الطبي والنفسي المرخص مع الإيمان والاحتواء الأسري في مسار واحد كريم يصون الحياة والأمل.',
        bodyEn:
          'Few obstacles delay recovery more cruelly than accusing someone with depression or bipolar disorder of weak prayer or frail will. Faith and compassion never oppose healthcare; medical evaluation, therapy, family warmth, and prayer walk together as unified care protecting life and hope.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'safe_treatment_note',
        headingAr: 'مبادئ الرعاية الآمنة وأهمية عدم تعديل العلاج دون الطبيب',
        headingEn: 'Safe Care Principles and Never Altering Medication Alone',
        epistemicTag: 'I',
        bodyAr:
          'يتاح اليوم لعلاج اضطرابات المزاج خيارات فعالة للغاية يقررها الطبيب النفسي والمختص الإكلينيكي بحسب نوع الحالة وشدتها، قد تشمل العلاج النفسي المنظم وتعديل نمط الحياة والأدوية المخصصة بإشراف طبي مستمر. ويُحذر بشدة من إيقاف الأدوية الموصوفة أو تغييرها من تلقاء النفس عند التحسن المؤقت أو بناءً على نصيحة الإنترنت، لما قد يترتب عليه من انتكاس حاد. وعند ظهور أي أفكار لإيذاء النفس أو خطورة عالية يُلجأ فورًا للطوارئ أو خطوط الأزمات الرسمية. ولا يقدم هذا المدخل أي تشخيص أو وصفة دوائية.',
        bodyEn:
          'Effective licensed options exist across mood disorders, combining psychotherapy, daily rhythm support, and physician-supervised medication tailored carefully to each diagnosis. Stopping or changing prescribed medication abruptly upon feeling better—or following online advice—risks severe relapse. Any explicit self-harm risk calls immediately for emergency services or official crisis lines; educational entries never diagnose or prescribe.',
        citationIds: ['REF-I-001', 'REF-P-002'],
      },
    ],
    misconceptionsAr: [
      'إطلاق صفة ثنائي القطب على كل تقلب مزاجي طبيعي أو سرعة انفعال عابرة.',
      'الظن بأن الخروج من الاكتئاب أو الهوس يتحقق فقط بمجرد قرار إرادي أو نزهة قصيرة.',
      'إيقاف الدواء الموصوف فجأة فور تحسن المزاج دون موافقة الطبيب المعالج.',
    ],
    misconceptionsEn: [
      'Calling ordinary mood swings or quick temper bipolar disorder.',
      'Expecting clinical depression or mania to vanish solely through willpower or a quick holiday.',
      'Stopping prescribed mood medication abruptly once symptoms temporarily improve.',
    ],
    faqsAr: [
      { q: 'ما أهم علامة تستدعي التمييز بين الاكتئاب وثنائي القطب؟', a: 'الانتباه لوجود فترات سابقة من النشاط المفرط وقلة الحاجة للنوم وسرعة الكلام والاندفاع غير المعتاد، ويجب إبلاغ الطبيب النفسي بها بدقة لأن الخطة العلاجية تختلف.' },
      { q: 'هل يستطيع المصاب باضطراب مزاجي أن يعيش حياة ناجحة ومستقرة؟', a: 'نعم؛ كثير من المصابين يحققون استقرارًا ممتازًا وعطاءً عائليًا ومهنيًا مثمرًا عند الالتزام بالخطة الطبية والنفسية والروتين المنتظم.' },
    ],
    faqsEn: [
      { q: 'Why does reporting past high-energy periods matter during a depression visit?', a: 'Recognizing prior episodes of unusual energy, reduced sleep need, and impulsivity lets clinicians distinguish bipolar spectrum care from unipolar depression safely.' },
      { q: 'Can people living with mood disorders sustain fulfilling lives?', a: 'Yes; with steady clinical oversight, structured routines, and supportive ties, many build deeply stable families and careers.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-P-002', 'REF-P-006', 'REF-P-003'],
  },

  'M05.B02.C02.S01.A01': {
    articleId: 'M05.B02.C02.S01.A01',
    lastRevisedAt: PHASE40_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'مدخل عالي الحساسية يرشد الأسرة عمليًا كيف تحتضن المصاب بالقلق والاكتئاب دون إيذاء أو استنزاف أو نصائح جارحة.',
      importanceEn: 'High-sensitivity guide helping families support loved ones through anxiety and depression safely without stigma or burnout.',
      scopeAr: 'احتياجات المصاب، الرحمة والاحتواء في الإسلام، العبارات المؤذية مقابل الداعمة، خطوات الأمان عند خطر إيذاء النفس، وحماية الأسرة الداعمة.',
      scopeEn: 'Patient needs, Islamic mercy and presence, hurtful versus helpful language, crisis safety protocols, and preventing caregiver depletion.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل تطبيقي بالغ الحساسية يترجم الوعي السريري إلى رحمة بيتية ملموسة وآمنة.',
      sizeRationaleEn: 'High-sensitivity family entry turning clinical literacy into safe, compassionate home support.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'patient_needs_overview',
        headingAr: 'ماذا يحتاج المصاب بالاكتئاب أو القلق فعلًا من أسرته؟',
        headingEn: 'What Loved Ones With Anxiety or Depression Truly Need',
        epistemicTag: 'I',
        bodyAr:
          'غالبًا ما تتساءل الأسرة بحيرة ومحبة صادقة: ماذا نقول؟ كيف نساعد دون أن نزيد الضغط؟ وتتمثل الاحتياجات الجوهرية للمصاب بالقلق أو الاكتئاب في أمور واضحة وعميقة: أن يُصدَّق ألمه دون استخفاف أو مقارنة بمن هم أسوأ حالًا، وأن يشعر بأنه غير وحيد وغير منبوذ ولا متهم بالتقصير، وأن يُخفف عنه عبء القرارات والمهام الكبيرة مؤقتًا بخطوات صغيرة ميسورة، وأن يلقى مساندة عملية للوصول إلى الرعاية الطبية والنفسية المرخصة ومتابعتها بيسر واحترام للخصوصية.',
        bodyEn:
          'Loving families frequently ask in earnest confusion: What should we say? How do we help without pushing too hard? Core needs stay clear and humane: having pain believed rather than minimized through worse-off comparisons; feeling accompanied rather than judged or shunned; receiving light practical relief on overwhelming tasks broken into tiny steps; and gaining calm help reaching and sticking with licensed medical and psychological care while preserving dignity and privacy.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
      {
        key: 'mercy_presence_islam',
        headingAr: 'جبر الخواطر والرفق وحسن الصحبة في التراث الإسلامي',
        headingEn: 'Tenderness, Consolation, and Faithful Presence in Islamic Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يُعظم الإسلام أجر جبر الخاطر وتفريج الكرب وحسن الجوار العاطفي في البيت، وينهى عن الشماتة والتعيير وإحراج المبتلى بما لا طاقة له به. كما يُلاحظ في سيرة النبي صلى الله عليه وسلم صبره اللطيف على المحزونين وإعطاء الحزن حقه الإنساني دون استعجال قاسٍ أو خطب وعظية ثقيلة تُلقي الذنب على المكلوم. فالكلمة الحانية واللقمة المُعدّة بحب والجلوس الصامت الدافئ كلها وجوه رحمة حقيقية.',
        bodyEn:
          'Islamic ethics honors easing distress, consoling weary hearts, and refusing humiliation or blame toward anyone tested by illness. Prophetic mercy made unhurried space for sorrow without rushing people through grief or dumping heavy guilt upon the hurting. A gentle sentence, a cooked meal, or calm shared silence all express profound mercy.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-P-008'],
      },
      {
        key: 'hurtful_vs_helpful_words',
        headingAr: 'عبارات تزيد الجرح وأخرى تفتح باب الطمأنينة',
        headingEn: 'Phrases That Deepen Pain Versus Words That Bring Relief',
        epistemicTag: 'P',
        bodyAr:
          'قد تنطلق عبارات جارحة من نية طيبة تمامًا لكنها تعزل المصاب وتضاعف خجله، مثل ليس لديك سبب للحزن، أو انظر لمن هم أفقر منك، أو قوة إيمانك تكفي فانهض، أو كلنا نتعب ولم نفعل مثلك. وفي المقابل تفتح عبارات صادقة بسيطة أبواب الثقة والتعافي: أرى أن الأمر ثقيل عليك الآن، لست وحدك وسأكون بجانبك، ما أصغر شيء أستطيع مساعدتك فيه اليوم؟، وهل تفضل أن أذهب معك إلى الطبيب؟. فالإصغاء غير الدفاعي يسبق الحلول السريعة دائمًا.',
        bodyEn:
          'Well-meant slogans often bruise and silence sufferers: you have no reason to be sad, look at people worse off, just pray harder and snap out of it, or everyone gets tired. Grounded, compassionate words open real doors instead: I can see how heavy this feels right now; you are not alone; what one small task can I take off your plate today; would you like me to come with you to an appointment?',
        citationIds: ['REF-P-008', 'REF-E-001'],
      },
      {
        key: 'suicide_safety_protocol',
        headingAr: 'قواعد السلامة العاجلة عند الاشتباه بخطر إيذاء النفس',
        headingEn: 'Immediate Safety Steps When Self-Harm Risk Surfaces',
        epistemicTag: 'P',
        bodyAr:
          'تقتضي أمانة حماية الأرواح الوعي بإرشادات منظمة الصحة العالمية في التعامل مع خطر الانتحار: لا تتجاهل أبدًا أي تلميح باليأس التام أو تمني الموت أو توديع الناس أو كتابة وصية غير معتادة؛ بل اسأل بلطف ووضوح ومباشرة دون لوم أو ذعر إن كان يفكر في إيذاء نفسه، لأن السؤال الرحيم لا يزرع الفكرة كما يُشاع بل يفتح باب النجاة. وإذا وُجد خطر وشيك فلا تترك المصاب وحده، وأبعد الوسائل الخطرة المتاحة بأمان، وتواصل فورًا مع الطوارئ الطبية أو خطوط المساعدة الرسمية المحلية. ولا تغني هذه التوعية عن الرعاية السريرية الطارئة.',
        bodyEn:
          'Saving lives requires adhering to World Health Organization guidance on self-harm risk: never brush off talk of hopelessness, wishing not to wake up, or sudden goodbyes. Ask calmly, warmly, and directly whether they are thinking of hurting themselves—compassionate inquiry does not plant the idea, it opens a lifeline. If imminent danger exists, stay with the person, keep unsafe means out of reach, and contact emergency medical care or official local crisis lines immediately. Educational information never substitutes for emergency clinical intervention.',
        citationIds: ['REF-E-002', 'REF-P-002'],
      },
      {
        key: 'protecting_family_caregivers',
        headingAr: 'حدود الأسرة وحماية مقدمي الرعاية من الاحتراق والذنب',
        headingEn: 'Protecting Family Caregivers From Burnout and Unfair Guilt',
        epistemicTag: 'I',
        bodyAr:
          'دعم مريض القلق أو الاكتئاب مسؤولية رحيمة، لكنه لا يعني أن تتحول الأسرة إلى معالج طبي بديل ولا أن تُهمل صحتها الشخصية تمامًا. يحتاج مقدمو الرعاية إلى تقاسم الجهد بين أفراد البيت، وحفظ وقت للراحة والنوم والصداقات، وتذكر أنهم ليسوا مسؤولين عن شفاء المصاب وحدهم بل عن المرافقة الحكيمة وتيسير الوصول للعلاج المهني، وطلب إرشاد أسري لأنفسهم حين يتجاوز الضغط طاقتهم.',
        bodyEn:
          'Walking beside someone with anxiety or depression never requires turning family members into unlicensed therapists or sacrificing every ounce of health. Sharing care tasks across relatives, guarding sleep and respite, remembering recovery relies on partnership with licensed clinicians rather than family heroism alone, and seeking caregiver support sustain love over the long haul.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن سؤال المحزون بوضوح عن أفكار إيذاء النفس قد يشجعه على الإقدام عليها.',
      'الاعتقاد بأن النصيحة القاسية أو إثارة الشعور بالذنب تدفع المكتئب للنهوض سريعًا.',
      'محاولة إجبار المريض على إخفاء مرضه أو منع الأدوية الموصوفة خشية كلام الناس.',
    ],
    misconceptionsEn: [
      'Fearing that asking calmly about self-harm thoughts plants the idea.',
      'Thinking tough-love guilt snaps someone out of clinical depression.',
      'Pressuring a loved one to hide illness or skip prescribed medicine to avoid gossip.',
    ],
    faqsAr: [
      { q: 'ماذا أفعل إذا لم أجد كلمات مناسبة أمام بكاء قريب مصاب؟', a: 'الجلوس الهادئ بجانبه وقول أنا معك وأسمعك يكفي كثيرًا؛ فالحضور الصادق الرحيم أبلغ من تقديم محاضرات أو حلول متعجلة.' },
      { q: 'هل يُعد إرسال نكت أو فيديوهات مبهجة طوال الوقت علاجًا؟', a: 'قد تخفف أحيانًا بلطف إن رحب بها الشخص، لكنها لا تغني عن الإصغاء الصادق والرعاية المتخصصة وقد تبدو مقلّلة للألم إن فُرضت بإلحاح.' },
    ],
    faqsEn: [
      { q: 'What helps when I have no clever words while a loved one cries?', a: 'Simply sitting steadily beside them and saying I am here with you carries more healing than rushed lectures or quick fixes.' },
      { q: 'Can cheerful clips or jokes substitute for real support?', a: 'Light kindness helps occasionally when welcomed, yet pushing forced cheerfulness can feel dismissive and never replaces attentive presence or licensed care.' },
    ],
    refIds: ['REF-I-001', 'REF-P-001', 'REF-Q-001', 'REF-S-001', 'REF-P-008', 'REF-E-001', 'REF-E-002', 'REF-P-002'],
  },
};
