import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 19 — Volume V, Book 2 (M05.B02): اضطرابات القلق والمزاج
 * (Anxiety & Mood Disorders) — Single Book Only
 *
 * All 8 immutable topics from the live M05 structure:
 *   Chapter 1 (C01.S01 — اضطرابات القلق والمزاج):
 *     - M05.B02.C01.S01.A01 — القلق العام (Generalized Anxiety) [Encyclopedic Research]
 *     - M05.B02.C01.S01.A02 — نوبات الهلع (Panic Attacks) [Analytical Study]
 *     - M05.B02.C01.S01.A03 — الرهاب (Phobias) [Analytical Study]
 *     - M05.B02.C01.S01.A04 — الاكتئاب (Depression) [Encyclopedic Research]
 *     - M05.B02.C01.S01.A05 — اضطرابات المزاج (Mood Disorders) [Analytical Study]
 *     - M05.B02.C01.S01.A06 — الاضطراب ثنائي القطب (Bipolar Disorder) [Encyclopedic Research]
 *     - M05.B02.C01.S01.A07 — الحزن والفقد والحدود الفاصلة بينه وبين الاضطراب (Grief vs. Clinical Disorder) [Encyclopedic Research]
 *   Chapter 2 (C02.S01 — الأعراض والتأثيرات ودعم الأسرة في القلق والاكتئاب):
 *     - M05.B02.C02.S01.A01 — احتياجات المصاب بالاكتئاب والقلق ودور الأسرة الداعم (Needs of Patients & Family Support in Anxiety & Depression) [Encyclopedic Research]
 *
 * Clinical, ethical & editorial standards enforced across every entry:
 *   - Uses approved bulletsAr / bulletsEn field names.
 *   - Zero stigma; anxiety/mood conditions are never moral defects, weak faith, jinn/envy/magic diagnoses, or willpower failures.
 *   - Distinguishes natural human feelings from clinical syndromes/disorders and professional diagnosis.
 *   - Zero medication dosages, zero advice to start/stop/adjust medication, zero unproven remedies presented as proven cures.
 *   - Clarifies roles of psychiatrist, clinical psychologist, and licensed therapist; psychoeducation vs. evaluation vs. therapy vs. medical care.
 *   - Zero fabricated prevalence rates, statistics, studies, verses, hadith numbers, or print pages.
 *   - Crisis & self-harm safe messaging aligned with WHO/IASP 2023 (REF-E-002): zero methods, urgent local emergency escalation.
 *   - Pure Arabic prose (Arabic-Indic numerals only, zero Latin tokens, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic leaks).
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M05_B02: Record<string, FullArticleContent> = {
  'M05.B02.C01.S01.A01': {
    articleId: 'M05.B02.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-030', 'WRK-007'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة عشرة (بحث موسوعي): يشرح القلق العام عبر التمييز بين القلق التكيفي اليومي والاضطراب المزمن المعيق، مع إيضاح الفرق بين الخوف والقلق والهلع والتوتر، وتداخل الأعراض الجسدية مع الحالات الطبية الأخرى، وحدود التثقيف مقابل التقييم المهني.',
    editorialNoteEn:
      'Phase 19 authoring (encyclopedic research): explains generalized anxiety by distinguishing adaptive everyday worry from persistent impairing anxiety, differentiating fear, worry, panic, and stress, noting overlapping physical medical causes, and keeping psychoeducation distinct from clinical diagnosis.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychological, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة لضبط الفروق بين القلق العام واضطرابات الغدة الدرقية والقلب والضغوط المزمنة',
      'مراجعة شرعية بشرية مستقلة لبيان أثر التوكل والسكينة كموارد مساندة دون تحويل القلق إلى تهمة إيمانية',
      'مطابقة طبعات وصفحات المراجع المصنفة قيد التحقق الجزئي (البلخي وآرون بيك)',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review verifying differentials between generalized anxiety, thyroid/cardiac conditions, and chronic stress',
      'Independent human scriptural review confirming trust and serenity as supportive resources rather than tests of faith',
      'Manual print-edition and page check for partially verified references (al-Balkhi and Aaron Beck)',
    ],
    sections: [
      {
        key: 'natural_worry_vs_gad',
        headingAr: 'القلق الطبيعي والقلق العام المزمن: أين يفترقان؟',
        headingEn: 'Everyday Worry Versus Persistent Generalized Anxiety',
        epistemicTag: 'P',
        bodyAr:
          'القلق في أصله آلية إنذار طبيعية تحمي الإنسان؛ فحين يستعد المرء لاختبار مهم أو يتحمّل مسؤولية مالية أو يطمئن على صحة قريب، يدفعه قدر معتدل من القلق إلى التخطيط والحذر واتخاذ الأسباب. غير أن القلق ينتقل إلى نطاق الاضطراب عندما يصبح مفرطًا ومستمرًا ويصعب التحكم فيه حتى في غياب خطر فوري أو عند تضخم المخاطر اليومية الصغيرة على نحو لا يتناسب مع حجمها الفعلي.\n\nويمثل التفريق بين المصطلحات المتجاورة خطوة أساسية للفهم الدقيق قبل القفز إلى أي تسمية:',
        bodyEn:
          'In its healthy form, anxiety is a protective alert system. Ahead of an important exam, a financial responsibility, or a loved one’s medical visit, a measured degree of worry sharpens attention and prompts preparation. It shifts toward clinical concern when worry becomes excessive, persistent, difficult to control, and out of proportion to immediate threats.\n\nUntangling neighboring everyday terms helps prevent hasty self-labeling:',
        bulletsAr: [
          'الخوف: استجابة مباشرة لتهديد حقيقي أو مُدرَك في اللحظة الراهنة، تدفع الإنسان نحو الحماية أو الابتعاد.',
          'القلق: توقّع متوتر لتهديد مستقبلي محتمل، قد يكون مفيدًا إذا دفع إلى استعداد عملي ومتزن.',
          'التوتر والضغوط: استجابة الجسد والنفس لأعباء واقعية متراكمة في العمل أو البيت أو الدراسة، وغالبًا ما تخفّ عندما يزول العبء أو تتوافر المساندة.',
          'الهلع: موجة مفاجئة وحادة من الذعر الشديد وأعراض جسدية متسارعة تبلغ ذروتها خلال دقائق.',
          'اضطراب القلق العام: نمط مزمن ومستمر من القلق والترقّب المرهق حول شؤون متعددة، يترافق مع أعراض جسدية ومعرفية ويؤثر بوضوح في جودة الحياة والوظائف اليومية؛ ويقتضي تشخيصه تقييمًا مهنيًا متكاملًا يراعي المدة والشدة والسياق.',
        ],
        bulletsEn: [
          'Fear: an immediate response to a real or perceived threat in the present moment, priming protective action.',
          'Worry and anxiety: tense anticipation of potential future threats; helpful when it leads to proportionate planning.',
          'Stress and strain: the mind-body load caused by real work, financial, academic, or family demands, often easing once demands subside or support arrives.',
          'Panic: a sudden, intense surge of terror accompanied by rapid bodily symptoms peaking within minutes.',
          'Generalized anxiety disorder: a persistent, hard-to-control pattern of excessive worry across multiple life domains with accompanying bodily and cognitive symptoms that meaningfully disrupt daily functioning; formal diagnosis requires comprehensive professional assessment considering duration, severity, and context.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'daily_impact_and_medical_overlap',
        headingAr: 'آثار القلق في الحياة اليومية وتداخل أعراضه مع الحالات الجسدية',
        headingEn: 'Daily Impact and Overlap with Physical Medical Conditions',
        epistemicTag: 'P',
        bodyAr:
          'لا يظل القلق العام حبيس الأفكار، بل يمتد أثره إلى النوم فيجعل الدخول في النوم متعثرًا أو متقطعًا، وإلى التركيز فيشتّت الانتباه وينهك الذاكرة العاملة، وإلى الجسد عبر شد العضلات والصداع والإرهاق واضطراب المعدة أو خفقان القلب. وقد تتآكل معه العلاقات حين يتكرر طلب الطمأنينة أو ينسحب الشخص من اللقاءات والمهام خوفًا من وقوع الأسوأ.\n\nوتؤكد الممارسة الطبية قاعدة حاسمة: لا يجوز افتراض أن كل عرض جسدي سببه القلق؛ فأعراض مثل تسارع ضربات القلب، وضيق النفس، والتعرق، والإجهاد المزمن، والدوخة قد ترتبط بحالات طبية عضوية أو اضطرابات في الغدة الدرقية أو فقر الدم أو تأثيرات أدوية أو منبّهات مثل الكافيين. لذا فإن الفحص الطبي الأولي خطوة حكيمة لا ترفًا قبل حصر الأعراض في التفسير النفسي.',
        bodyEn:
          'Generalized anxiety rarely stays confined to thought. It erodes sleep onset and depth, fragments attention and working memory, and registers physically through muscle tension, headaches, fatigue, stomach discomfort, or palpitations. Relationships and work may feel strained when reassurance-seeking repeats or tasks are postponed out of dread.\n\nOne clinical rule is non-negotiable: never assume every physical symptom is caused by anxiety. Palpitations, shortness of breath, sweating, persistent fatigue, or dizziness can stem from thyroid conditions, anemia, cardiac or respiratory issues, medication side effects, or heavy caffeine use. A medical evaluation is therefore a wise early step before attributing bodily signs solely to psychological worry.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005'],
      },
      {
        key: 'causes_care_and_recovery',
        headingAr: 'تعدد العوامل ومسارات الرعاية والتعافي المتدرج',
        headingEn: 'Multiple Factors, Care Pathways, and Realistic Recovery',
        epistemicTag: 'P',
        bodyAr:
          'لا يُختزل القلق العام في سبب واحد، بل تشير الأدلة العلمية إلى تفاعل عوامل متعددة تختلف أوزانها من إنسان لآخر: استعدادات بيولوجية ومزاجية، وخبرات حياتية ضاغطة أو غير متوقعة، وأنماط تفكير تعتاد تهويل الاحتمالات أو عدم تحمّل الغموض، إلى جانب بيئة معيشية واقتصادية تفتقر للأمان والاستقرار. ومن الجور اختصار هذه الشبكة المعقدة في اتهام الشخص بـ«ضعف الإرادة» أو «قلة الشجاعة».\n\nأما من حيث الرعاية، فينبغي التمييز بين التثقيف النفسي والتقييم والتشخيص والعلاج. وتوضح الأبحاث السريرية أن العلاج النفسي القائم على الدليل — مثل العلاج المعرفي السلوكي — يساعد كثيرين على ملاحظة أنماط التوقّع الكارثي والتدرب على تحمّل عدم اليقين وتنظيم النوم والعادات اليومية. وفي بعض الحالات المتوسطة أو الشديدة قد يناقش الطبيب النفسي خيارات دوائية مناسبة كجزء من خطة علاجية يقررها المختص وحده. ولا تُقدّم هذه الموسوعة جرعات أو وصفات، ولا تُنصح بتناول دواء أو إيقافه دون استشارة الطبيب المعالج. كما أن وتيرة التحسّن تختلف من شخص لآخر، فلا يصح تقديم وعود زمنية مضمونة أو زعم وجود علاج واحد يناسب الجميع.',
        bodyEn:
          'Generalized anxiety cannot be reduced to a single cause. Scientific evidence points to interacting biological and temperamental vulnerabilities, stressful or unpredictable life experiences, cognitive habits that magnify threat or struggle with uncertainty, and social or economic environments marked by instability. Reducing this network to "weak willpower" or "lack of courage" is both inaccurate and unfair.\n\nCare requires clear boundaries between psychoeducation, evaluation, diagnosis, and treatment. Evidence-based psychotherapy—such as cognitive behavioral therapy—helps many people notice catastrophic forecasting, build tolerance for uncertainty, and steady sleep and daily routines. In moderate or severe presentations, a psychiatrist may discuss medication options as part of an individualized medical plan. This encyclopedia offers no dosages or prescriptions and never advises starting, stopping, or altering medication without a clinician. Because recovery unfolds differently for every person, no uniform timeline or guaranteed single cure applies to all.',
        bulletsAr: [
          'مثال توضيحي عام: موظف يرى كل رسالة عمل غير مقروءة علامة وشيكة على فصله، فيفقد نومه ساعات متواصلة، رغم أن مراجعات أدائه السابقة جيدة؛ الفهم المتدرج هنا يبدأ بالتحقق من الوقائع ومناقشة القلق مع مختص عند استمراره، دون إدانة ذاتية.',
          'أدوار المختصين: الطبيب النفسي طبيب مختص بالتشخيص وتقييم الأسباب الطبية ووصف الأدوية ومتابعتها عند الحاجة؛ والأخصائي النفسي السريري مختص بالتقييم النفسي والعلاج بالكلام؛ والمعالج النفسي المؤهل يعمل ضمن نطاق ترخيصه المهني.',
          'الموارد الروحية المساندة: قد يجد المؤمن في الدعاء والذكر والتوكل المتزن سكينةً داعمة تخفّف وطأة الانتظار والغموض، غير أنها لا تلغي الفحص الطبي ولا العلاج النفسي ولا تُحوِّل القلق إلى تهمة إيمانية.',
        ],
        bulletsEn: [
          'Illustrative example: an employee treats every unread work message as an imminent dismissal notice and loses sleep for nights despite positive reviews; constructive steps begin with checking actual facts and consulting a professional if worry persists—without self-condemnation.',
          'Clinician roles: a psychiatrist is a medical physician qualified to evaluate physical overlap, diagnose, and prescribe or monitor medication; a clinical psychologist provides psychological assessment and talk therapy; a licensed therapist works within their regulated scope of practice.',
          'Supportive spiritual resources: for believers who wish to draw on them, prayer, remembrance, and balanced trust can provide comforting steadiness amidst uncertainty—without replacing medical evaluation or turning anxiety into an indictment of faith.',
        ],
        citationIds: ['REF-P-003', 'REF-P-004', 'REF-P-008', 'REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'limits_and_pillars',
        headingAr: 'حدود المعرفة العلمية والركائز الأخلاقية في قراءة القلق',
        headingEn: 'Scientific Limits and Ethical Pillars in Understanding Anxiety',
        epistemicTag: 'I',
        bodyAr:
          'لا تزال علوم النفس والأعصاب تبحث في التفاعلات الدقيقة بين الوراثة والبيئة ونشاط دوائر التهديد في الدماغ، ولا تستطيع قائمة أعراض منفردة أو استبيان إلكتروني التنبؤ بدقة بحالة إنسان بعينه أو تحديد علاجه الأنسب. كما عُرف في التراث الإسلامي تمييز مبكر عند أبي زيد البلخي في «مصالح الأبدان والأنفس» بين عوارض النفس كالفزع والهم وبين علل البدن مع الدعوة إلى العناية والرفق؛ غير أن قراءتنا المعاصرة تحفظ الفصل المنهجي فلا تخلط بين تصنيفه التاريخي وبين التشخيصات الطبية الحديثة.\n\nوتتجلى الركائز الأخلاقية الثلاث لموسوعة الزاهد هنا بوضوح عملي: فالزهد يحرر الإنسان من استعباد الخوف من الغد أو نظرة المجتمع حتى يطلب العون بكرامة؛ والفروسية شجاعة في الاعتراف بالمعاناة والصدق مع المختص ورفض استغلال المتألمين بعلاجات مزعومة؛ والرحمة إصغاءٌ لا يحاكم القَلِقَ على أرقه وتوتره، ولا يطالبه بأن «ينسى الأمر وينتهي» بجملة عابرة.',
        bodyEn:
          'Psychological and neuroscientific research continues to study how genetics, lived environment, and brain threat-circuits interact; neither a symptom checklist nor an online quiz can accurately diagnose a specific person or select their best care plan. In Islamic heritage, Abu Zayd al-Balkhi offered early recognition in Masalih al-Abdan wa al-Anfus that distress such as dread and preoccupation deserves thoughtful care alongside bodily health—yet disciplined reading avoids equating his historical categories word-for-word with modern diagnostic manuals.\n\nZahed’s three ethical pillars operate quietly rather than as slogans: zuhd frees a person from being ruled by dread of tomorrow or social shame so they can seek help with dignity; chivalry calls for courage to acknowledge strain honestly and refuse predatory "quick cures"; and mercy listens without lecturing an anxious person to simply "stop worrying."',
        citationIds: ['REF-T-002', 'REF-P-009', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«القلق العام دليل على ضعف الإيمان أو قلة التوكل»: خطأ علمي وشرعي وأخلاقي؛ القلق اضطراب نفسي متعدد العوامل قد يصيب الإنسان المتديّن وغير المتديّن، والإيمان مورد مساند لا شهادة حصانة طبية.',
      '«الشخص المصاب بالقلق العام ضعيف الإرادة أو يفتقر إلى الشجاعة»: غير صحيح؛ كثير من المصابين يؤدون واجباتهم بجهد مضاعف رغم الاستنزاف الداخلي المستمر.',
      '«إذا ظهرت أعراض القلق الجسدية فلا حاجة للطبيب الباطني أو الفحص الطبي»: خطأ خطير؛ أعراض مثل الخفقان والدوخة والإجهاد تتطلب استبعاد الأسباب العضوية والدوائية أولًا.',
      '«يمكن تشخيص القلق العام من اختبار قصير على الإنترنت»: غير صحيح؛ التشخيص المهني يعتمد على مقابلة سريرية متكاملة والسياق والمدة والشدة والأثر الوظيفي.',
    ],
    misconceptionsEn: [
      '"Generalized anxiety proves weak faith or poor trust in God": scientifically, religiously, and ethically false; anxiety is a multifactorial condition affecting devout and non-devout people alike.',
      '"People with generalized anxiety lack willpower or courage": inaccurate; many carry demanding daily responsibilities despite exhausting internal strain.',
      '"Physical symptoms during anxiety never need medical checkups": unsafe; palpitations, dizziness, and fatigue require ruling out organic and medication-related causes first.',
      '"A quick online quiz can diagnose generalized anxiety": false; diagnosis demands a comprehensive clinical interview examining context, duration, severity, and functioning.',
    ],
    faqsAr: [
      {
        q: 'هل يعني التفكير المستمر في مشكلة واقعية أنني مصاب باضطراب القلق العام؟',
        a: 'لا بالضرورة. الانشغال بظرف صعب واقعي — كمرض قريب أو أزمة عمل — استجابة طبيعية للضغط. يُناقَش احتمال وجود اضطراب قلق عام حين يصبح القلق مفرطًا ومستمرًا وصعب الضبط ويمتد عبر موضوعات متعددة مع تعطل ملحوظ في الحياة اليومية، وعندها وحده يقيّم المختص الحالة.',
      },
      {
        q: 'متى يُستحسن طلب تقييم متخصص للقلق؟',
        a: 'عندما يستمر القلق والتوتر أغلب الأيام ويتعب النوم أو التركيز أو العمل أو العلاقات، أو يصبح التجنّب حاضرًا بقوة، أو تتداخل الأعراض مع القدرة على أداء المهام المعتادة؛ والبداية الحكيمة هي استشارة طبيب الرعاية الأولية أو مختص صحة نفسية مؤهل.',
      },
      {
        q: 'هل يحتاج كل مصاب بالقلق العام إلى دواء؟',
        a: 'لا. تتدرج الخيارات العلاجية بحسب شدة الحالة وتاريخها وتفضيل المريض ورأي المختص؛ فقد تكفي تدخلات العلاج النفسي وتعديلات الروتين في حالات كثيرة، وقد يرى الطبيب النفسي أن الدواء مفيد في حالات أخرى، ويظل القرار فرديًا ومهنيًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Does constantly thinking about a real-life problem mean I have generalized anxiety disorder?',
        a: 'Not necessarily. Being preoccupied with a concrete crisis—such as a relative’s illness or job instability—is a normal stress response. Clinical generalized anxiety is evaluated when worry becomes excessive, persistent, hard to control across multiple areas, and functionally impairing.',
      },
      {
        q: 'When is it wise to seek a professional evaluation for anxiety?',
        a: 'When worry lingers most days, undermines sleep, focus, work, or relationships, triggers widening avoidance, or feels unmanageable. A primary-care physician or qualified mental health clinician is an appropriate starting point.',
      },
      {
        q: 'Does everyone with generalized anxiety require medication?',
        a: 'No. Care plans vary by severity, history, preferences, and clinical judgment. Many benefit from structured psychotherapy and routine adjustments alone, while others benefit from medication discussed with a psychiatrist; there is no one-size-fits-all mandate.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-P-005', 'REF-P-008', 'REF-P-009', 'REF-T-002', 'REF-Q-001', 'REF-S-001', 'REF-I-001'],
  },

  'M05.B02.C01.S01.A02': {
    articleId: 'M05.B02.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-030', 'WRK-007'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة عشرة (دراسة تحليلية): يوضح طبيعة نوبات الهلع الجسدية الحادة، ويفرق بينها وبين القلق المتواصل والخوف الطبيعي، ويؤكد ضرورة الفحص الطبي لاستبعاد الحالات القلبية أو التنفسية الطارئة قبل الجزم بالسبب النفسي.',
    editorialNoteEn:
      'Phase 19 authoring (analytical study): explains acute physical presentation of panic attacks, distinguishes panic from ongoing worry and ordinary fear, and emphasizes ruling out urgent cardiac or respiratory medical causes before attributing episodes solely to anxiety.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية الطارئة والنفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human emergency-medical, psychological, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية طارئة ونفسية بشرية مستقلة لقواعد استبعاد الأسباب العضوية الحادة عند ظهور أعراض شبيهة بالهلع لأول مرة',
      'مطابقة طبعات وصفحات المراجع المصنفة قيد التحقق الجزئي (البلخي وآرون بيك)',
    ],
    openVerificationItemsEn: [
      'Independent human emergency-medicine and psychiatric review verifying medical rule-out guidance for first-time panic-like symptoms',
      'Manual print-edition and page check for partially verified references (al-Balkhi and Aaron Beck)',
    ],
    sections: [
      {
        key: 'anatomy_of_panic_attack',
        headingAr: 'ما نوبة الهلع؟ وكيف تختلف عن الخوف والتوتر والقلق العام؟',
        headingEn: 'What Is a Panic Attack and How Does It Differ from Fear or Worry?',
        epistemicTag: 'P',
        bodyAr:
          'نوبة الهلع اندفاع مفاجئ وشديد من الذعر أو الانزعاج الحاد يبلغ ذروته خلال دقائق معدودة، وترافقه غالبًا أعراض جسدية قوية مثل تسارع ضربات القلب، والتعرق، والارتجاف، والشعور بضيق النفس أو الاختناق، وألم أو ضغط في الصدر، أو دوخة وشعور بأن المرء سيفقد السيطرة أو يتعرض لخطر وشيك. وقد تقع النوبة إثر مثير واضح أو تباغت الشخص فجأة في موقف هادئ تمامًا.\n\nويميز المختصون بين وجود «نوبة هلع» منفردة وبين «اضطراب الهلع»؛ فحدوث نوبة واحدة في لحظة إجهاد قصوى لا يُعدّ تلقائيًا اضطرابًا مزمنًا، وإنما يُقيَّم الاضطراب عندما تتكرر النوبات غير المتوقعة ويليها قلق دائم من عودتها أو تغيرات واسعة في السلوك لتجنب الأماكن المرتبطة بها.',
        bodyEn:
          'A panic attack is a sudden, intense surge of terror or severe discomfort that peaks within minutes, commonly featuring powerful physical symptoms: racing heart, sweating, trembling, shortness of breath or a choking sensation, chest tightness, dizziness, or a vivid fear of losing control or facing imminent danger. Attacks can follow an identifiable trigger or arrive unexpectedly during calm moments.\n\nClinicians also distinguish an isolated panic attack from panic disorder. A single episode under intense strain does not automatically establish a chronic disorder; panic disorder is assessed when unexpected attacks recur alongside persistent fear of future episodes or significant behavioral avoidance.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'medical_rule_out_and_grounding',
        headingAr: 'الفحص الطبي أولًا ثم مهارات التهدئة المبدئية الآمنة',
        headingEn: 'Medical Rule-Out First, Then Safe Initial Grounding',
        epistemicTag: 'P',
        bodyAr:
          'نظرًا لتشابه أعراض نوبة الهلع الشديد مع حالات طبية عاجلة — كالأزمات القلبية أو نوبات الربو أو اضطرابات نبض القلب أو انخفاض السكر — فإن ظهور ألم صدري شديد أو ضيق نفس حاد أو إغماء لأول مرة أو بأسلوب مختلف عن المعتاد يستوجب التوجه فورًا إلى التقييم الطبي العاجل أو خدمات الطوارئ المحلية. ولا يليق أبدًا أن يحكم شخص على نفسه أو على قريبه بأنها «مجرد أعصاب» دون فحص.\n\nأما بعد أن يثبت الفحص الطبي سلامة الأعضاء ويشرح المختص للمصاب طبيعة النوبة، فإن بعض خطوات التهدئة المبدئية تساعد على عبور الموجة دون تفاقم الذعر:',
        bodyEn:
          'Because acute panic closely mirrors medical emergencies—such as cardiac events, asthma exacerbations, arrhythmias, or low blood sugar—first-time or unusually severe chest pain, breathing distress, or fainting warrants urgent medical evaluation or local emergency services. Dismissing acute bodily signs as "just nerves" without assessment is unsafe.\n\nOnce a medical checkup has ruled out acute physical illness and a clinician has explained the pattern, gentle grounding measures can help ride out the surge without fueling further alarm:',
        bulletsAr: [
          'إبطاء إيقاع التنفس بلطف دون شدّ أو حبس قسري للنفس، مع الجلوس في وضع مستقر وآمن.',
          'تثبيت الانتباه على الحواس المحيطة ببطء: ملاحظة ملمس المقعد أو الأرض تحت القدمين وتسمية تفاصيل مألوفة في المكان.',
          'التذكير الهادئ بأن الموجة الجسدية — على قسوتها — مؤقتة وتنحسر تدريجيًا، وأن مقاومة الخوف بقتال داخلي عنيف قد تطيل الإحساس به.',
          'الاستعانة بشخص موثوق بهدوء إن كان حاضرًا، وملاحظة ما إن كانت منبّهات مثل الكافيين أو السهر أو النيكوتين تزيد القابلية للاستثارة.',
        ],
        bulletsEn: [
          'Slowing breathing gently without forcing or aggressively holding the breath, while sitting in a safe, supported position.',
          'Anchoring attention softly in the present surroundings: noticing the firmness of the floor or chair and naming familiar details in the room.',
          'Quietly reminding oneself that although the surge feels intense, it is temporary and gradually subsides, whereas fighting the sensation frantically can prolong alarm.',
          'Accepting calm company from a trusted person if available, and later reviewing with a clinician whether heavy caffeine, sleep deprivation, or stimulants heighten vulnerability.',
        ],
        citationIds: ['REF-P-001', 'REF-P-004', 'REF-P-005'],
      },
      {
        key: 'care_dignity_and_limits',
        headingAr: 'العلاج التخصصي، ورفض اللوم، وموقف التراث المنضبط',
        headingEn: 'Specialist Care, Rejecting Blame, and Measured Heritage Insight',
        epistemicTag: 'I',
        bodyAr:
          'تستجيب نوبات الهلع واضطراب الهلع في كثير من الحالات لبرامج علاج نفسي منظّمة يساعد فيها المختص المصاب على فهم تفسير الدماغ المبالَغ فيه للأحاسيس الجسدية الطبيعية وكسر حلقة «الخوف من الخوف»، كما قد يناقش الطبيب النفسي خيارات دوائية عند الحاجة وفق خطة فردية. وقد لاحظ أبو زيد البلخي في «مصالح الأبدان والأنفس» أثر الفزع المفاجئ على الجسم والنفس ودعا إلى معالجة التفكير المولّد للهول بالتهدئة والاستعداد المتزن، غير أن التدبير السريري اليوم يعتمد على التشخيص الطبي الحديث.\n\nوتحمي الرحمة والفروسية المصاب بنوبات الهلع من وصم قاسٍ يتهمه بـ«الدلع» أو «قلة الثبات»، لأن الرعب الجسدي الذي يختبره حقيقيٌ ومُرهِق؛ ولا تعالج السخرية ولا الإحراج نوبةً فسيولوجية، بل تعمّق التجنب والعزلة.',
        bodyEn:
          'Panic disorder often responds well to structured psychotherapy that helps a person re-examine catastrophic interpretations of ordinary bodily sensations and unwind the cycle of "fear of fear." When clinically indicated, a psychiatrist may also discuss medication options within an individualized plan. Historically, Abu Zayd al-Balkhi observed the sudden bodily impact of intense fright in Masalih al-Abdan wa al-Anfus and recommended calm cognitive preparation, though modern care rests on contemporary medical evaluation.\n\nMercy and chivalry protect people facing panic from cruel accusations of "dramatizing" or "being fragile." The bodily terror felt during a panic surge is real and exhausting; mockery deepens avoidance and isolation rather than offering relief.',
        citationIds: ['REF-T-002', 'REF-P-003', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«من يمر بنوبة هلع يتظاهر لجذب الانتباه»: خطأ مؤذٍ؛ الأعراض الجسدية حادة وغير إرادية ولا يختارها المصاب.',
      '«ألم الصدر مع التوتر النفسي لا يستحق أبدًا زيارة الطبيب»: خطأ غير آمن؛ الأعراض الجديدة أو الشديدة تحتاج دائمًا إلى تقييم طبي لاستبعاد الطوارئ العضوية.',
      '«تجنّب كل مكان حدثت فيه النوبة هو الحل الأمثل»: على المدى البعيد يرسخ التجنّب حلقة الهلع ويضيّق حياة الإنسان؛ والأفضل معالجته بإشراف متخصص.',
    ],
    misconceptionsEn: [
      '"Someone having a panic attack is faking for attention": harmful and false; the bodily surge is involuntary and genuinely distressing.',
      '"Chest pain in an anxious person never needs medical review": unsafe; first-time or unusually severe symptoms always require ruling out medical emergencies.',
      '"Avoiding every place where an attack occurred solves the problem": over time, broad avoidance locks the panic cycle in place and shrinks daily life.',
    ],
    faqsAr: [
      {
        q: 'كيف أميّز بين نوبة الهلع ومشكلة قلبية عاجلة أثناء حدوثها؟',
        a: 'لا يمكن الجزم بذلك عبر مقال أو شعور شخصي؛ لذلك إذا كانت الأعراض جديدة، أو شديدة جدًا، أو ترافقها علامات مثل ألم صدري ضاغط أو إغماء أو ضيق نفس متفاقم، فالقرار الآمن هو التوجه فورًا للرعاية الطبية العاجلة.',
      },
      {
        q: 'هل تكرار التفكير في إمكانية عودة النوبة يزيدها؟',
        a: 'غالبًا نعم؛ المراقبة المفرطة لدقات القلب أو التنفس قد ترفع الاستثارة وتُدخل الشخص في حلقة خوف من النوبة القادمة، ويساعد العلاج النفسي المختص على تفكيك هذه الحلقة بتدرّج وأمان.',
      },
    ],
    faqsEn: [
      {
        q: 'How can I tell a panic attack apart from an urgent cardiac issue in the moment?',
        a: 'An article or personal guess cannot safely separate them. If symptoms are first-time, unusually severe, or involve pressing chest pain, fainting, or worsening breathlessness, seeking urgent medical assessment is the safe step.',
      },
      {
        q: 'Can worrying constantly about the next attack make attacks more likely?',
        a: 'Often yes. Hyper-monitoring heartbeats or breathing can elevate arousal and reinforce the fear-of-fear loop; structured psychotherapy helps unwind that cycle gradually and safely.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-P-005', 'REF-T-002', 'REF-I-001'],
  },

  'M05.B02.C01.S01.A03': {
    articleId: 'M05.B02.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-030', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة عشرة (دراسة تحليلية): يوضح طبيعة الرهاب النوعي والاجتماعي وميكانيكية التجنّب التي تغذيه، ويفصل بين الحذر الطبيعي والرهاب السريري، ويشرح مبادئ المعالجة العلمية المتدرجة دون فرض تعرّض عشوائي مؤذٍ.',
    editorialNoteEn:
      'Phase 19 authoring (analytical study): examines specific and social phobias, the avoidance cycle that sustains them, boundaries between prudent caution and clinical phobia, and principles of gradual evidence-based care without advocating reckless self-exposure.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والسريرية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychological, clinical, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وسريرية بشرية مستقلة حول ضوابط التعرّض المتدرج الآمن وتجنّب التمارين العشوائية غير المشرفة',
      'مطابقة طبعات وصفحات مرجع آرون بيك المصنف قيد التحقق الجزئي',
    ],
    openVerificationItemsEn: [
      'Independent human clinical psychology review checking safe gradual-exposure principles and warnings against unsupervised flooding',
      'Manual print-edition and page check for partially verified Aaron Beck reference',
    ],
    sections: [
      {
        key: 'fear_vs_phobia_and_avoidance',
        headingAr: 'من الخوف الطبيعي إلى الرهاب: كيف تُحكم حلقة التجنّب قبضتها؟',
        headingEn: 'From Normal Fear to Phobia: How the Avoidance Cycle Locks In',
        epistemicTag: 'P',
        bodyAr:
          'الخوف الحذر من الأماكن المرتفعة المكشوفة أو الحيوانات الخطرة أو الحرص عند التحدث أمام جمهور كبير جزء من الفطرة البشرية التي تحفظ السلامة. أما الرهاب فهو خوف شديد ومستمر ومتكرر من شيء محدد أو موقف معين — كالمصاعد أو الإبر الطبية أو قيادة السيارة أو التجمعات الاجتماعية — يفوق الخطر الموضوعي الفعلي بدرجة واضحة، ويؤدي إلى تجنّب مضطرد أو تحمّل مصحوب بضيق بالغ يعيق الدراسة أو العمل أو العلاج الطبي أو العلاقات.\n\nوتكمن المفارقة النفسية للرهاب في «آلية التجنّب»: فعندما يهرب الإنسان من الموقف المثير للخوف يشعر براحة فورية قصيرة المدى؛ لكن هذه الراحة تُعلّم الجهاز العصبي رسالة خاطئة مفادها أن الموقف كان بالفعل مميتًا أو مستحيل الاحتمال، فيشتد الخوف في المرة التالية وتتسع دائرة الممنوعات.',
        bodyEn:
          'Cautious fear around unprotected heights, dangerous animals, or speaking before a large audience is an ordinary protective instinct. A phobia, by contrast, involves intense, persistent, recurring fear of a specific object or situation—such as elevators, medical needles, driving, or social gatherings—that markedly outweighs objective danger and drives avoidance or severe distress interfering with work, learning, healthcare, or relationships.\n\nThe core paradox of phobia lies in avoidance: escaping the feared situation brings immediate short-term relief, yet that relief quietly teaches the nervous system that the situation truly was unmanageable, strengthening fear and widening avoidance over time.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004'],
      },
      {
        key: 'gradual_evidence_based_care',
        headingAr: 'مبادئ المعالجة العلمية المتدرجة لا الإرغام القاسي',
        headingEn: 'Gradual Evidence-Based Care Rather Than Forceful Flooding',
        epistemicTag: 'P',
        bodyAr:
          'من أكثر الأخطاء الشائعة في البيوت أن يدفع الأقارب الشخص المصاب بالرهاب فجأة إلى قلب الموقف الذي يرهبه بدعوى «كسر الخوف». غير أن هذا الإكراه العشوائي قد يضاعف الذعر ويفقد المصاب ثقته في من حوله، ويزيد الرهاب رسوخًا.\n\nوتعتمد المناهج النفسية المسندة بالدليل على خطوات هادئة ومتدرجة يقودها مختص وبموافقة المصاب نفسه:',
        bodyEn:
          'A frequent mistake within families is forcing someone with a phobia straight into the feared situation to "break the fear." Unplanned coercion often intensifies terror, erodes trust, and entrenches the phobia deeper.\n\nEvidence-based psychological care favors calm, collaborative, graduated steps guided by a qualified clinician:',
        bulletsAr: [
          'التقييم الدقيق للسياق: التفريق بين الرهاب البسيط وبين آثار صدمة سابقة أو حالة قلق أخرى تتطلب معالجة مختلفة.',
          'التعرّض المتدرج الآمن: بناء سُلَّم لطيف من الخطوات الصغيرة يبدأ بأخفها وأقلها إثارة، ولا ينتقل إلى الخطوة التالية إلا بعد أن يعتاد الإنسان الحالية ويهدأ جسده.',
          'العمل المعرفي: مراجعة التوقعات المبالَغ فيها حول الكارثة المتوقعة وتعديل السلوكيات الوقائية الخفية التي تحافظ على الخوف.',
          'الرعاية الطبية عند الحاجة: في بعض الحالات المصحوبة بضيق شديد قد يناقش الطبيب النفسي دعمًا دوائيًا مؤقتًا أو خطة متكاملة يقررها وحده، دون الترويج لعلاج سريع يلائم الجميع.',
        ],
        bulletsEn: [
          'Accurate contextual assessment: distinguishing a straightforward phobia from prior trauma or overlapping anxiety conditions requiring different care.',
          'Gradual, consensual exposure: constructing a gentle ladder of small steps starting with the least distressing scenario and advancing only as arousal settles.',
          'Cognitive updating: gently examining exaggerated predictions of disaster and easing subtle safety behaviors that keep alarm alive.',
          'Medical support when appropriate: in markedly impairing cases, a psychiatrist may discuss individualized medical options as part of a broader plan—never as a universal shortcut.',
        ],
        citationIds: ['REF-P-001', 'REF-P-003', 'REF-P-006'],
      },
      {
        key: 'dignity_and_patience',
        headingAr: 'احترام حدود المصاب ورفض الاستهزاء بمخاوفه',
        headingEn: 'Respecting Boundaries and Ending Mockery of Fear',
        epistemicTag: 'I',
        bodyAr:
          'اللافت أن كثيرًا من المصابين بالرهاب يدركون تمامًا بعقولهم أن خوفهم مبالَغ فيه، ومع ذلك لا يستطيعون إطفاءه بمجرد قرار لحظي؛ ومن هنا تبدو السخرية منهم أو وصفهم بالجبن قسوةً مزدوجة. وفي مواقف عملية بسيطة — كشخص يؤجل علاج أسنانه سنوات بسبب رهاب الإبر — تصبح المعالجة المتدرجة عملًا يحفظ الصحة والكرامة معًا.\n\nفالفروسية الحقيقية تظهر في مساندة المصاب ليخطو خطوته الأولى بأمان، لا في إخجاله من خوفه؛ والرحمة تُبقي الوتيرة في حدود طاقته حتى تتسع حياته بالتدريج.',
        bodyEn:
          'Strikingly, many people living with a phobia recognize rationally that their fear is disproportionate yet cannot switch it off by sheer willpower. Mocking them or calling them cowardly adds needless shame to genuine distress. In everyday situations—such as delaying essential dental or medical care out of needle phobia—gradual, respectful support protects both health and dignity.\n\nTrue chivalry helps a person take a manageable first step safely rather than humiliating them for being afraid, while mercy honors a steady pace as their world opens back up.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الرهاب جبنٌ أو ضعف في الشخصية»: غير صحيح؛ الرهاب استجابة خوف شرطية وعصبية مبالَغ فيها يمكن أن تصيب أشخاصًا أقوياء وشجعانًا في مجالات أخرى كثيرة.',
      '«المواجهة المفاجئة والقسرية هي أسرع طريق للشفاء»: خطأ؛ الإكراه العشوائي قد يؤدي إلى انتكاسة أشد، بينما التدرج الآمن مع مختص هو الأساس العلمي.',
    ],
    misconceptionsEn: [
      '"Phobias are cowardice or weak character": false; they are conditioned, amplified threat responses occurring in people who are brave and capable across many other domains.',
      '"Forcing sudden exposure is the fastest cure": misguided; unguided coercion risks worsening distress, whereas gradual, consensual care with a clinician is the established standard.',
    ],
    faqsAr: [
      {
        q: 'هل يجب علاج كل رهاب حتى لو لم يؤثر في الحياة اليومية؟',
        a: 'الأولوية للتدخل تتناسب مع حجم الأثر؛ فإذا كان الرهاب يمنع السفر الضروري أو العلاج الطبي أو العمل أو الدراسة أو العلاقات، فإن علاجه المتخصص يصبح ذا قيمة واضحة ومباشرة.',
      },
      {
        q: 'ما الفرق بين الخجل العادي والرهاب الاجتماعي؟',
        a: 'الخجل طبعٌ هادئ أو تحفظ مؤقت لا يمنع الإنسان غالبًا من ممارسة حياته، أما القلق أو الرهاب الاجتماعي السريري فينطوي على خوف شديد ومستمر من الحكم أو الإحراج يدفع إلى تجنّب مضنٍ يعطل المسارات الدراسية أو المهنية أو الاجتماعية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does every phobia require formal treatment if it barely affects daily life?',
        a: 'Priority generally tracks impact. When a phobia blocks necessary healthcare, work, education, travel, or relationships, structured specialist care offers clear, practical value.',
      },
      {
        q: 'What separates everyday shyness from social phobia?',
        a: 'Shyness is a mild temperament or passing reserve that rarely blocks daily life, whereas clinical social anxiety involves intense, persistent fear of scrutiny or humiliation driving costly avoidance across study, work, or relationships.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-P-006', 'REF-I-001'],
  },

  'M05.B02.C01.S01.A04': {
    articleId: 'M05.B02.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-041', 'WRK-030', 'WRK-007', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة عشرة (بحث موسوعي): يعرض الاكتئاب بوصفه مرضًا نفسيًا قابلًا للفهم والعلاج لا عيبًا إيمانيًا أو كسلًا، مع فصل الحزن الطبيعي عن الاضطراب الاكتئابي، وضبط أدوار المختصين، وإدراج رسائل الأمان الصارمة للوقاية من الانتحار وإيذاء النفس وفق مرجعية منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار.',
    editorialNoteEn:
      'Phase 19 authoring (encyclopedic research): presents depression as a real, treatable clinical condition rather than laziness or weak faith, distinguishes ordinary sadness from depressive illness, clarifies clinician roles, and includes WHO/IASP 2023 safe messaging for suicide and self-harm risk.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والطارئة والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychiatric, emergency, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وسريرية بشرية مستقلة لمؤشرات التقييم التفريقي والاضطرابات الجسدية والدوائية المشابهة للاكتئاب',
      'مراجعة طبية طارئة بشرية مستقلة لصياغات الرسائل الآمنة الخاصة بالأفكار الانتحارية وإيذاء النفس',
      'مراجعة شرعية بشرية مستقلة للفصل الواضح بين الابتلاء والعبادة وبين الرعاية الطبية والنفسية',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review of differential diagnosis and medical/medication mimics of depression',
      'Independent human emergency-care review of safe messaging around suicidal ideation and self-harm',
      'Independent human scriptural review confirming clear boundaries between spiritual trial/worship and clinical care',
    ],
    sections: [
      {
        key: 'sadness_vs_depression',
        headingAr: 'الحزن الطبيعي ليس اكتئابًا: كيف نميّز بينهما دون تهوين أو تهويل؟',
        headingEn: 'Normal Sadness Is Not Depression: Distinguishing Without Minimizing or Alarming',
        epistemicTag: 'P',
        bodyAr:
          'الحزن شعور إنساني كريم يرافق الخسارات والانكسارات والتعب، وهو يأتي في موجات ويستجيب غالبًا للوقت والمواساة والاحتواء. أما الاضطراب الاكتئابي — الذي يعالجه الطب النفسي كحالة صحية حقيقية قابلة للعلاج — فليس مجرد «يوم سيئ» أو «ضعف همة»؛ إذ يتجلى في نمط مستمر ومعمَّق من انخفاض المزاج أو فقدان الاهتمام والمتعة بالأشياء المعتادة، وتصحبه في العادة تغيرات واضحة في النوم والطاقة والشهية والتركيز والنظرة إلى الذات أو المستقبل، مع تأثير ملموس في العمل والدراسة والعلاقات والعناية اليومية بالنفس.\n\nولا يكفي وجود عَرَض واحد أو حزن عابر يومين لإصدار تشخيص؛ بل يعتمد التقييم المهني على الصورة المتكاملة ومدة الأعراض وشدتها وأثرها الوظيفي، مع استبعاد الحالات الجسدية أو الدوائية التي قد تشبه الاكتئاب، مثل قصور الغدة الدرقية أو فقر الدم أو نقص بعض الفيتامينات أو آثار أدوية محددة.',
        bodyEn:
          'Sadness is a dignified human response to loss, disappointment, and fatigue; it typically arrives in waves and softens with time and warm support. Clinical depressive disorder—recognized as a genuine, treatable medical condition—is far more than a "bad day" or "laziness." It involves a persistent, pervasive lowering of mood or loss of interest and pleasure alongside notable shifts in sleep, energy, appetite, concentration, and outlook on self or future, impairing daily work, study, relationships, or self-care.\n\nA single symptom or a passing couple of downcast days never justifies a diagnosis. Professional assessment weighs the full pattern, duration, severity, and functional impact while ruling out medical or medication mimics such as hypothyroidism, anemia, nutritional deficiencies, or side effects of specific drugs.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-006'],
      },
      {
        key: 'treatment_recovery_and_roles',
        headingAr: 'خيارات الرعاية وحدود التثقيف النفسي ومسارات التعافي',
        headingEn: 'Care Options, Boundaries of Psychoeducation, and Diverse Recovery Paths',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد الأدلة العلمية أن الاكتئاب ليس حكمًا أبديًا ولا طريقًا مسدودًا، لكنه لا يُعالَج أيضًا بالشعارات الجاهزة أو مطالبة المصاب بأن «يرفّه عن نفسه فقط». وتختلف الخطط العلاجية باختلاف شدة الحالة وتاريخها الصحي وما يفضله المريض بالتشاور مع مختصه:',
        bodyEn:
          'Clinical evidence makes clear that depression is neither a permanent sentence nor a personal failure—yet neither is it resolved by telling someone to "cheer up." Care plans vary by severity, health history, and shared decisions between patient and clinician:',
        bulletsAr: [
          'العلاج النفسي القائم على الدليل: مثل العلاج المعرفي السلوكي أو أطر علاجية منظمة أخرى يساعد فيها الأخصائي النفسي السريري أو المعالج المؤهل المريض على استعادة النشاط التدريجي ومراجعة الأفكار القاسية وبناء مهارات المواجهة.',
          'التقييم الطبي والعلاج الدوائي: في الحالات المتوسطة أو الشديدة أو المتكررة قد يوصي الطبيب النفسي بخيارات دوائية مناسبة كجزء من خطة متابَعَة طبيًا. لا تذكر هذه الموسوعة أسماء جرعات أو جداول فردية، ولا تنصح أبدًا ببدء دواء أو إيقافه أو تعديل جرعته دون مراجعة الطبيب المعالج.',
          'الاستبعاد التام للوصفات المزعومة: لا تُقدَّم الخلطات الشعبية أو الوعود التجارية أو المكملات غير الموثقة بوصفها بديلًا مثبتًا عن الرعاية الطبية.',
          'اختلاف وتيرة التعافي: يتحسّن بعض الأشخاص خلال فترة أقصر بينما يحتاج آخرون إلى متابعة أطول وتعديل في الخطة؛ التعافي مسارٌ واقعي ومتدرج لا وعدٌ بنتيجة واحدة أو جدول زمني مضمون للجميع.',
        ],
        bulletsEn: [
          'Evidence-based psychotherapy: structured approaches such as cognitive behavioral therapy, delivered by a clinical psychologist or licensed therapist, help rebuild manageable routines, question harsh self-judgment, and strengthen coping.',
          'Medical evaluation and medication: for moderate, severe, or recurrent depression, a psychiatrist may discuss medication options as part of supervised care. This encyclopedia never gives dosages or schedules and never advises starting, stopping, or adjusting medication without the prescribing physician.',
          'No unproven substitutes: folk recipes, commercial promises, or unverified supplements are never presented as proven replacements for medical care.',
          'Individualized recovery: some people recover relatively steadily while others need longer follow-up and plan adjustments; recovery is a realistic, diverse journey rather than a guaranteed uniform timetable.',
        ],
        citationIds: ['REF-P-001', 'REF-P-003', 'REF-P-008'],
      },
      {
        key: 'crisis_and_self_harm_safety',
        headingAr: 'التعامل الرحيم والآمن مع الأفكار الانتحارية ومخاطر إيذاء النفس',
        headingEn: 'Compassionate, Safe Response to Suicidal Thoughts and Self-Harm Risk',
        epistemicTag: 'E',
        bodyAr:
          'قد تظهر لدى بعض المصابين بالاكتئاب الشديد أو في لحظات اليأس القاسي أفكارٌ تتعلق بانعدام الرغبة في الحياة أو إيذاء النفس. وهذه الأفكار علامةٌ طبية وإنسانية بالغة الجدية تستدعي احتواءً رحيمًا واستجابةً مهنية عاجلة؛ ولا تمثّل أبدًا جرمًا أخلاقيًا يُلام عليه المريض ولا دليلًا على انعدام دينه، بل كثيرًا ما ترتبط بثقل الألم النفسي وانحسار القدرة على رؤية المخارج مؤقتًا.\n\nتلتزم هذه الموسوعة بضوابط الرسائل الآمنة الصادرة عن منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار: فلا تعرض أي طرق أو وسائل أو تفاصيل تنفيذية، ولا تستخدم لغة مثيرة أو لوّامة. فإذا كنتَ تمر الآن — أو يمرّ شخصٌ تعرفه — بأفكار لإيذاء النفس أو بخطر وشيك، فيرجى عدم البقاء وحيدًا، والتواصل فورًا مع خدمات الطوارئ المحلية أو التوجه إلى أقرب مستشفى أو قسم طوارئ طبية، مع الاستعانة بشخص موثوق يستطيع البقاء بجانبك وتقديم المساندة. قراءة هذا المقال أو أي محتوى معرفي أو محادثة عامة لا يُغني أبدًا عن التدخل الطبي العاجل.',
        bodyEn:
          'During severe depression or overwhelming despair, some people experience thoughts of not wanting to live or of self-harm. Such thoughts are serious medical and human warning signs calling for compassionate care and timely professional response—never a moral indictment of the person or proof that they lack faith, as intense pain temporarily narrows the capacity to see alternatives.\n\nFollowing safe-messaging standards from the World Health Organization and the International Association for Suicide Prevention, this encyclopedia never describes methods, means, or execution details, and avoids sensational or blaming language. If you or someone close to you is experiencing thoughts of self-harm or facing immediate danger, do not remain alone: contact local emergency services or go to the nearest emergency medical facility right away, and bring a trusted person alongside for support. Reading this encyclopedia or engaging in informal conversation can never replace urgent professional care.',
        citationIds: ['REF-E-002', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'faith_dignity_and_heritage',
        headingAr: 'الاكتئاب والإيمان: تفكيك الوصم وحفظ الكرامة الإنسانية',
        headingEn: 'Depression and Faith: Dismantling Stigma and Preserving Dignity',
        epistemicTag: 'I',
        bodyAr:
          'من أثقل ما يفاقم معاناة المصاب بالاكتئاب في مجتمعاتنا أن يُواجَه بعبارات من قبيل «صلِّ أكثر وسيزول كل شيء» أو «ربما هذا حسد أو سحر»، مما يضيف شعورًا مدمّرًا بالذنب والعجز فوق ألم المرض ذاته. والمنهج الشرعي والعلمي المنضبط يفصل بين الأمرين بوضوح: فالمرض النفسي ليس دليلًا على ضعف الإيمان ولا على نقص العبادة، ولا يُشخَّص تلقائيًا بالحسد أو السحر أو المس، كما لا تُقدَّم الرقية أو العبادات بديلًا عن العلاج الطبي والنفسي المرخص.\n\nوفي المقابل، تظل العبادات والدعاء والصحبة الرحيمة والمعنى الروحي موارد دعم اختيارية نافعة لمن يرغب فيها بعد احترام حاجته الطبية، دون فرض تفسير ديني قسري على تجربته. وتجتمع هنا الركائز الثلاث: فالزهد يحرر المريض من سجن الوصمة ومن تعليق قيمته على رأي اللائمين، والفروسية تحمي الضعفاء من الاستغلال باسم العلاج الموهوم، والرحمة تعامل المتألم باعتباره إنسانًا كريمًا يستحق الإصغاء والرعاية لا المحاكمة. وقد أشار أبو زيد البلخي قديمًا إلى ضرورة العناية بالحزن العميق وتفكيك أسبابه برفق وتفهم لا بإسكات المتألم.',
        bodyEn:
          'One of the heaviest burdens placed on depressed people in our communities comes from remarks such as "pray harder and it will vanish" or "this must be envy or magic." Such words stack crushing guilt on top of clinical pain. Disciplined ethical and scientific judgment separates the domains cleanly: depression does not prove weak faith or deficient worship, is never automatically attributed to envy, sorcery, or possession, and neither ritual recitation nor worship substitutes for licensed medical and psychological care.\n\nAt the same time, prayer, worship, compassionate companionship, and spiritual meaning remain gentle optional resources for those who find comfort in them—never forced interpretations of illness. Zahed’s three pillars converge here: zuhd releases the patient from social shame; chivalry stands against exploitation by unverified healers; and mercy honors every struggling person as a dignified human being deserving care rather than trial. Centuries ago, Abu Zayd al-Balkhi likewise urged thoughtful, gentle attention to deep sadness rather than silencing the sufferer.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-002', 'REF-P-008', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الاكتئاب كسلٌ أو قلة شكر أو ضعف إيمان»: خطأ علمي وشرعي وأخلاقي؛ الاكتئاب حالة صحية تؤثر في الطاقة والمزاج والتركيز والنوم، ولا يُفترض أن التدين يمنع المرض أو يمنع ظهور أفكار إيذاء النفس.',
      '«التداوي بأدوية الاكتئاب دليل على فقدان الإيمان أو الإدمان الحتمي»: غير صحيح؛ قرار العلاج الطبي يتخذه الطبيب المختص وفق حالة المريض، كما أن التوقف المفاجئ عن الدواء دون إشراف طبي غير آمن.',
      '«مجرد الحزن العابر بعد خبر سيئ يعني الاكتئاب السريري»: خطأ؛ الحزن الطبيعي يتسم بالتأرجح والاستجابة للمساندة، أما الاكتئاب السريري فيقيّمه المختص بناءً على مجموعة أعراض ومدة وشدة وتأثير وظيفي.',
      '«الرقية أو الخروج في نزهة يغني عن الطبيب النفسي»: لا يصح تقديم الدعم الروحي أو الترفيه بديلًا عن التقييم والعلاج الطبي عند الحاجة.',
    ],
    misconceptionsEn: [
      '"Depression is laziness, ingratitude, or weak faith": scientifically, religiously, and ethically false; religiosity neither grants immunity from illness nor prevents distressing thoughts of self-harm.',
      '"Taking prescribed antidepressants reflects weak faith or inevitable addiction": untrue; medical care decisions rest with a qualified clinician, and stopping medication abruptly without supervision is unsafe.',
      '"Brief sadness after bad news equals clinical depression": incorrect; ordinary grief responds differently over time, whereas clinical depression requires professional assessment of symptom cluster, duration, severity, and impairment.',
      '"Spiritual recitation or taking a vacation replaces psychiatric care": supportive practices can complement care when desired, never replace needed clinical assessment and treatment.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن للمصاب بالاكتئاب أن يبدو مبتسمًا أو منتجًا أمام الناس؟',
        a: 'نعم، يخفي بعض المصابين معاناتهم خلف مظهر هادئ أو أداء عملي مرتفع خوفًا من الوصم أو الإحراج، غير أن هذا لا يقلل من جدية ما يمرون به داخليًا ولا يغنيهم عن التقييم والمساندة.',
      },
      {
        q: 'ماذا أفعل إذا راودتني أفكار متكررة بإيذاء النفس؟',
        a: 'تعامل معها بجدية ولطف دون لوم لنفسك: لا تبقَ وحيدًا، أخبر شخصًا موثوقًا فورًا، وتواصل مع خدمات الطوارئ المحلية أو أقرب جهة طبية عاجلة لتلقي الرعاية الآمنة. لا تعتمد على القراءة وحدها.',
      },
      {
        q: 'هل يتشابه قصور الغدة الدرقية أو نقص الحديد مع الاكتئاب؟',
        a: 'نعم، قد تسبّب بعض الحالات الجسدية أو الدوائية خمولًا وانخفاضًا في المزاج وتشويشًا في التركيز يشبه الاكتئاب؛ ولهذا يُعد الفحص الطبي جزءًا أصيلًا من التقييم السليم.',
      },
    ],
    faqsEn: [
      {
        q: 'Can someone experiencing depression appear smiling or productive in public?',
        a: 'Yes. Some individuals mask deep inner distress behind composure or high output out of fear of stigma or embarrassment. That external mask does not diminish the reality of their suffering or their need for care.',
      },
      {
        q: 'What should I do if I have recurring thoughts of self-harm?',
        a: 'Take them seriously without blaming yourself: do not stay alone, alert a trusted person immediately, and contact local emergency services or go to the nearest urgent medical facility. Never rely on reading alone.',
      },
      {
        q: 'Can thyroid conditions or anemia mimic depression?',
        a: 'Yes. Several physical conditions and medications cause fatigue, low mood, and poor focus resembling depression, making medical screening a vital part of proper assessment.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-006', 'REF-P-008', 'REF-E-002', 'REF-T-002', 'REF-Q-001', 'REF-S-001', 'REF-I-001'],
  },

  'M05.B02.C01.S01.A05': {
    articleId: 'M05.B02.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-036', 'WRK-030'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة عشرة (دراسة تحليلية): يقدم نظرة طبية عامة ومبسطة لمفهوم «اضطرابات المزاج» كفئة جامعة دون خلط أنماطها المختلفة تحت وصف واحد، مع بيان أهمية التقييم المهني والتفريق عن الحالات الطبية والدوائية والمتابعة الدورية.',
    editorialNoteEn:
      'Phase 19 authoring (analytical study): provides a clear clinical overview of mood disorders as a broad category without collapsing distinct conditions into one label, emphasizing differential medical/medication evaluation and ongoing specialist follow-up.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية النفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة للحدود التصنيفية بين الاضطرابات الاكتئابية واضطرابات ثنائي القطب في الدليلين التشخيصيين',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review of classification boundaries between depressive and bipolar disorders across current manuals',
    ],
    sections: [
      {
        key: 'mood_fluctuations_vs_disorders',
        headingAr: 'تقلّب المزاج الطبيعي مقابل اضطرابات المزاج: ليس كل تغير مرضًا',
        headingEn: 'Everyday Mood Shifts Versus Mood Disorders',
        epistemicTag: 'P',
        bodyAr:
          'يتغيّر مزاج الإنسان الطبيعي من صباح إلى مساء تبعًا للنوم والطعام والمواقف والعلاقات والأخبار اليومية؛ فقد يشعر المرء بحماس عابر صباحًا ثم بفتورٍ أو ضيقٍ مساءً بعد يوم عملٍ شاق. هذا التبدّل المرن جزء طبيعي من الصحة النفسية.\n\nأما «اضطرابات المزاج» في التصنيف الطبي الحديث فمظلة عامة تضم حالات متمايزة — أبرزها الاضطرابات الاكتئابية واضطرابات ثنائي القطب — تشترك في حدوث تغيّر جوهري ومستمر أو متكرر في المزاج والطاقة والنشاط يتجاوز المدى اليومي المعتاد ويعوق الحياة العملية أو الاجتماعية أو الأسرية. ومن الأخطاء الشائعة دمج هذه الحالات كلها تحت وصف واحد مثل «شخص مزاجي» أو «يعاني من تقلبات»، لأن طبيعة كل اضطراب ومسار علاجه تختلف اختلافًا مهمًا.',
        bodyEn:
          'Ordinary mood naturally moves from morning to evening with sleep, meals, stress, news, and relationships. Feeling buoyant at dawn and deflated after a grueling afternoon reflects normal human responsiveness.\n\nIn clinical classification, "mood disorders" form a broad umbrella encompassing distinct groups—chiefly depressive disorders and bipolar disorders—marked by sustained or cyclical disturbances in mood, energy, and activity beyond normal swings that disrupt daily life. Lumping them together as "being moody" is both inaccurate and clinically misleading, because their underlying patterns and care plans differ substantially.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'differential_and_medical_factors',
        headingAr: 'لماذا يلزم التقييم المهني لاستبعاد التشابهات الطبية والدوائية؟',
        headingEn: 'Why Professional Assessment Matters to Rule Out Medical and Medication Mimics',
        epistemicTag: 'P',
        bodyAr:
          'لا يصدر الطبيب المختص تشخيص اضطراب مزاجي بمجرد قراءة قائمة أعراض، لأن العديد من الحالات العضوية أو الهرمونية أو العصبية، إضافةً إلى بعض الأدوية أو المواد المخدّرة أو اضطرابات النوم المزمنة، قد تُحدث تغيرات حادة في المزاج والطاقة تحاكي الاضطرابات النفسية الأولية. ولذلك يفحص التقييم المتكامل التاريخ الطبي الكامل، وتوقيت بدء الأعراض، والأدوية الحالية، وتاريخ الأسرة، ومدى الأثر الوظيفي في العمل والبيت، ثم يميّز بين الاضطراب الاكتئابي وبين النوبات الدورية ذات القطب المرتفع لأن لكل مسار اعتبارات علاجية دقيقة.',
        bodyEn:
          'Clinicians do not assign a mood disorder diagnosis from a standalone checklist. Hormonal, neurological, and systemic medical illnesses—along with certain medications, substances, or chronic sleep disruption—can trigger sharp mood and energy shifts that mimic primary psychiatric disorders. Comprehensive evaluation therefore reviews medical history, symptom timing, current medications, family patterns, and functional impact, carefully distinguishing unipolar depressive conditions from cyclical bipolar presentations because treatment considerations differ sharply.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-006'],
      },
      {
        key: 'followup_and_compassion',
        headingAr: 'قيمة المتابعة المستمرة واحترام اختلاف الناس',
        headingEn: 'Ongoing Follow-Up and Respecting Individual Differences',
        epistemicTag: 'I',
        bodyAr:
          'تتسم اضطرابات المزاج في كثير من الأحيان بطبيعة متغيرة عبر الزمن؛ فقد تخفّ الأعراض فترةً ثم تعود عند انقطاع المتابعة أو تراكم الضغوط أو الحرمان من النوم. لذا تمثّل المتابعة الهادئة مع الطبيب النفسي أو المعالج المؤهل — دون استعجال إنهاء الخطة عند أول تحسّن أو تعديلها ذاتيًا — حجر أساس في الاستقرار النسبي.\n\nولا يختزل الفهم الإنساني المريض في اضطرابه، ولا يبرر نعته بصفات أخلاقية كالتقلّب أو القسوة أو ضعف الالتزام، بل يراعي اختلاف ظروف الناس وشدة أعراضهم ويحترم حقهم في الخصوصية والعلاج الكريم.',
        bodyEn:
          'Many mood conditions fluctuate over time; symptoms may ease and later resurface when follow-up stops prematurely, sleep erodes, or stressors mount. Steady, collaborative care with a psychiatrist or licensed clinician—rather than halting care abruptly at the first sign of relief or adjusting plans independently—anchors long-term stability.\n\nHumane understanding never reduces a person to a label or translates clinical shifts into moral criticism such as fickleness or weak character. Respecting privacy, varied severity, and dignity remains essential throughout care.',
        citationIds: ['REF-P-003', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«وصف (مزاجي) يختصر كل اضطرابات المزاج»: غير صحيح؛ هذا الوصف اليومي يسطّح حالات سريرية متباينة قد تحتاج إلى خطط رعاية مختلفة كليًا.',
      '«بمجرد أن يتحسن المزاج أسبوعًا يمكن إيقاف المتابعة والعلاج فورًا»: قرار غير آمن؛ تعديل الخطة العلاجية أو إنهاؤها يتم فقط بالتشاور مع الطبيب المعالج.',
    ],
    misconceptionsEn: [
      '"Calling someone moody covers all mood disorders": false; everyday shorthand flattens distinct clinical conditions that call for very different care approaches.',
      '"Feeling better for a week means you can stop follow-up and treatment immediately": unsafe; stopping or modifying treatment should only occur in partnership with the treating clinician.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي ملاحظة تغيّر مزاج قريب أو شخصية عامة للجزم بإصابته باضطراب مزاجي؟',
        a: 'لا أبدًا. الحكم على الشخصيات العامة أو الأقارب من ملاحظات خارجية غير دقيق وغير أخلاقي؛ التشخيص لا يصدر إلا عبر تقييم سريري مباشر من مختص مؤهل.',
      },
      {
        q: 'ما الفائدة العملية من التفريق بين الاكتئاب واضطرابات ثنائي القطب؟',
        a: 'يؤثر هذا التفريق مباشرةً في اختيار الخطة العلاجية الآمنة والفعّالة؛ ولذلك يحرص المختصون على جمع تاريخ دقيق لكل فترات المزاج والطاقة والنوم قبل الاستقرار على تشخيص.',
      },
    ],
    faqsEn: [
      {
        q: 'Is observing mood shifts in a relative or public figure enough to identify a mood disorder?',
        a: 'Never. Diagnosing relatives or public figures from the outside is both unreliable and unethical; diagnosis requires direct clinical evaluation by a qualified professional.',
      },
      {
        q: 'Why does separating depressive disorders from bipolar disorders matter practically?',
        a: 'That distinction directly shapes safe, appropriate clinical planning, which is why clinicians carefully gather a longitudinal history of mood, energy, and sleep before finalizing a diagnosis.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-006', 'REF-I-001'],
  },

  'M05.B02.C01.S01.A06': {
    articleId: 'M05.B02.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-041', 'WRK-033', 'WRK-035'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة عشرة (بحث موسوعي): يشرح الاضطراب ثنائي القطب بدقة طبية تحمي القارئ من الخلط بين الحماس الطبيعي ونوبات الهوس أو الهوس الخفيف، مع تأكيد دور الطبيب النفسي وخطورة إيقاف العلاج ذاتيًا، وإدراج ضوابط الأمان للأزمات وإيذاء النفس وفق منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار.',
    editorialNoteEn:
      'Phase 19 authoring (encyclopedic research): explains bipolar disorder accurately while separating everyday enthusiasm from manic or hypomanic episodes, emphasizing specialist psychiatric care, warning against stopping medication unilaterally, and including WHO/IASP 2023 crisis safe messaging.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية النفسية والطارئة والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, emergency, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة لضبط وصف نوبات الهوس والهوس الخفيف والنوبات الاكتئابية دون مبالغة أو تبسيط',
      'مراجعة طبية طارئة بشرية مستقلة لرسائل السلامة في حالات الهوس الشديد أو خطر إيذاء النفس',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review verifying balanced descriptions of mania, hypomania, and depressive episodes',
      'Independent human emergency-care review of safety messaging during severe mania or self-harm risk',
    ],
    sections: [
      {
        key: 'beyond_mood_swings',
        headingAr: 'ما الاضطراب ثنائي القطب؟ وفصلُه عن الحماس العادي وتقلب المزاج',
        headingEn: 'Understanding Bipolar Disorder: Separating Cycles from Normal Enthusiasm',
        epistemicTag: 'P',
        bodyAr:
          'الاضطراب ثنائي القطب حالة طبية نفسية تتميّز بحدوث نوبات متناوبة أو متباعدة من تغيّر حاد في المزاج والطاقة والنشاط والنوم؛ تشمل نوبات اكتئابية (انخفاض عميق في المزاج والطاقة والأمل) ونوبات ارتفاع غير معتاد في المزاج والطاقة والنشاط تُعرَف بنوبات الهوس أو الهوس الخفيف. ولا يعني هذا الاضطراب أن الإنسان «يتغير رأيه كل ساعة»، بل إن النوبات تستمر أيامًا أو أسابيع متصلة وتختلف بوضوح عن طبيعته المعتادة.\n\nويجب الحذر التام من الخلط بين النشاط الطبيعي والحماس عند تحقيق إنجاز أو بدء مشروع جديد وبين نوبات الهوس أو الهوس الخفيف:',
        bodyEn:
          'Bipolar disorder is a medical psychiatric condition characterized by cyclical shifts in mood, energy, activity, and sleep—spanning depressive episodes (marked drops in mood, drive, and hope) and episodes of unusually elevated or irritable mood and surging energy known as mania or hypomania. Rather than fleeting hourly whimsy, these episodes persist for days or weeks and stand out sharply from the person’s usual baseline.\n\nCareful separation prevents mistaking ordinary enthusiasm for a clinical episode:',
        bulletsAr: [
          'الحماس والنشاط الطبيعي: ينسجم مع السياق والواقع، ويحافظ على تقدير معقول للعواقب، ولا يعطّل الحاجة إلى النوم على نحو متواصل أو يدمّر العمل والعلاقات.',
          'الهوس الخفيف: ارتفاع ملحوظ ومستمر في الطاقة والنشاط وسرعة الكلام وتراجع الحاجة إلى النوم يغيّر الأداء المعتاد؛ وقد يبدو في بدايته «إنتاجية فائقة» غير أنه قد يرتبط بقرارات متسرعة أو يعقبه انهيار اكتئابي.',
          'الهوس: ارتفاع أو استثارة أشدّ وأوضح تعطل الأداء اليومي بصورة كبيرة، وقد تترافق مع تسارع شديد في الأفكار، وإنفاق أو قرارات محفوفة بمخاطر جسيمة، أو أعراض ذهانية في بعض الحالات تستوجب تقييمًا ورعاية طبية عاجلة.',
          'النوبات الاكتئابية: تشمل هبوطًا عميقًا في الطاقة والتركيز والنوم والشهية والقدرة على أداء المهام الأساسية، وقد تتخللها أفكار يأس أو إيذاء نفس.',
        ],
        bulletsEn: [
          'Normal enthusiasm and drive: proportional to context and reality, mindful of consequences, and not erasing sleep need or wrecking relationships.',
          'Hypomania: a distinct, sustained lift in energy, speech, and decreased need for sleep representing a clear shift from baseline; initially it can resemble high productivity yet may fuel impulsive decisions or precede depressive crashes.',
          'Mania: a markedly more severe state causing substantial functional impairment, often involving racing thoughts, high-risk spending or decisions, or—in some instances—psychotic features requiring urgent medical care.',
          'Depressive episodes: deep drops in energy, focus, sleep, appetite, and daily capacity, sometimes carrying intense despair or thoughts of self-harm.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'specialist_care_and_medication_safety',
        headingAr: 'أهمية الخطة الطبية التخصصية والالتزام بالمتابعة',
        headingEn: 'The Central Role of Specialist Medical Care and Safe Follow-Up',
        epistemicTag: 'P',
        bodyAr:
          'يُعدّ التقييم المتخصص لدى طبيب نفسي ركيزة أساسية في التعامل مع الاضطراب ثنائي القطب؛ سواء للتمييز بين أنواعه المختلفة، أو لاستبعاد الأسباب الطبية والدوائية والمواد المؤثرة في المزاج، أو لوضع خطة علاجية متكاملة تجمع عادةً بين المتابعة الطبية الدوائية المناسبة للحالة وبين العلاج النفسي الداعم وتنظيم إيقاع النوم والروتين اليومي.\n\nوتحذر الممارسة الطبية بشدة من التوقف المفاجئ عن الأدوية الموصوفة أو تغييرها من تلقاء النفس — حتى عندما يشعر الشخص بتحسن كبير أو بحماس مفرط في نوبة مرتفعة — لأن ذلك قد يؤدي إلى انتكاسة حادة. ولا تقدم هذه الموسوعة أي جرعات أو أسماء خطط علاجية فردية، ولا توصي أبدًا ببدء دواء أو إيقافه خارج إشراف الطبيب المعالج.',
        bodyEn:
          'Evaluation by a psychiatrist is central to bipolar care—both to clarify the presentation and rule out medical, medication, or substance-related causes, and to coordinate an individualized plan typically combining medically supervised treatment with supportive psychotherapy and steady sleep-routine management.\n\nClinicians strongly caution against stopping or altering prescribed medication on one’s own—even during stretches of feeling completely well or surging energy—as abrupt discontinuation can trigger severe relapse. This encyclopedia offers no dosages or personal regimens and never recommends starting or stopping medication without the treating physician.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005'],
      },
      {
        key: 'crisis_and_safety_boundaries',
        headingAr: 'أمان الأزمات: الهوس الحاد ومخاطر إيذاء النفس',
        headingEn: 'Crisis Safety: Severe Mania and Self-Harm Risk',
        epistemicTag: 'E',
        bodyAr:
          'خلال النوبات الاكتئابية الشديدة أو حالات الهوس الحاد المصحوب بسلوكيات تهدّد السلامة الجسدية أو بانفصال عن الواقع، قد تبرز مخاطر إيذاء النفس أو الأفكار الانتحارية أو الأذى غير المقصود. وهذه المواقف تستوجب استجابةً طبية عاجلةً تحفظ حياة الإنسان وكرامته، بعيدًا عن اللوم أو الخوف من كلام الناس.\n\nووفق معايير الرسائل الآمنة الصادرة عن منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار: لا تتضمن هذه المادة أي تفاصيل أو وسائل تنفيذية، وتوجّه القارئ بوضوح إلى عدم البقاء وحيدًا عند الخطر الوشيك، والتواصل فورًا مع خدمات الطوارئ المحلية أو أقرب قسم طوارئ طبي بمرافقة شخص موثوق. لا تُغني القراءة أو النصائح الأسرية عن التدخل الطبي العاجل.',
        bodyEn:
          'During severe depressive crashes or acute manic episodes involving unsafe behavior or loss of contact with reality, risks of self-harm, suicidal thoughts, or unintentional harm can emerge. Such moments call for urgent, dignified medical response—never blame or fear of gossip.\n\nAligned with World Health Organization and International Association for Suicide Prevention safe-messaging standards, this entry omits all methods and details and clearly advises that anyone facing imminent danger should not remain alone, should contact local emergency services or go to the nearest urgent medical facility, and should enlist a trusted person alongside. Reading or informal family advice cannot substitute for emergency care.',
        citationIds: ['REF-E-002', 'REF-P-001'],
      },
      {
        key: 'ethics_and_destigmatization',
        headingAr: 'كرامة المصاب وحمايته من الأحكام الأخلاقية والوصم',
        headingEn: 'Protecting Dignity Against Moralizing Labels and Stigma',
        epistemicTag: 'I',
        bodyAr:
          'قد يُخطئ المحيطون حين يحوّلون أعراض نوبة مرتفعة أو اكتئابية إلى حكم أخلاقي دائم على الإنسان، فينعتونه بالجنون أو التهور أو التمثيل أو سوء التربية أو البعد عن الله. والإنصاف الطبي والإنساني يميّز بين «الإنسان» وقيمته وكرامته وبين «أعراض حالة مرضية» تحتاج إلى فهم ورعاية ومتابعة.\n\nإن الفروسية الحقيقية تظهر في حفظ خصوصية المريض وسمعته ومساعدته على الالتزام بخطته الطبية دون إذلال؛ والزهد يحرّر الأسرة من الخوف المبالَغ فيه من نظرة المجتمع حين تتأخر في طلب العلاج بسبب العار الاجتماعي؛ والرحمة تُبقي باب الدعم والتواصل مفتوحًا بعد هدوء النوبة ليساهم الشخص في حياته وفق قدراته واستقراره.',
        bodyEn:
          'Bystanders often turn acute mood episodes into permanent moral verdicts—labeling a person "crazy," "reckless," "faking," or "distant from God." Both medicine and humane ethics separate the person’s enduring worth and dignity from symptoms requiring structured care and steady follow-up.\n\nChivalry protects privacy and helps the individual stay connected with clinical care without humiliation; zuhd frees families from letting social shame delay treatment; and mercy keeps communication and opportunity open as stability returns.',
        citationIds: ['REF-P-008', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«ثنائي القطب يعني ببساطة شخصًا يتقلب مزاجه بين لحظة وأخرى»: غير صحيح؛ النوبات السريرية تستمر أيامًا أو أسابيع وتمثّل تغيرًا كبيرًا في النوم والطاقة والوظائف، لا تبدلًا عابرًا خلال ساعة.',
      '«وجود طاقة عالية وإنجاز كبير ليومين يثبت نوبة هوس»: خطأ؛ الحماس الطبيعي والإنتاجية المرتبطة بهدف واقعي لا تُعد تشخيصًا.',
      '«يمكن للمصاب بالاضطراب ثنائي القطب الاستغناء عن الدواء بالاكتفاء بالإرادة القوية أو الرقية»: غير آمن طبيًا؛ الخطة العلاجية يقررها الطبيب النفسي وحده، والموارد الروحية دعمٌ اختياري لا بديل.',
    ],
    misconceptionsEn: [
      '"Bipolar disorder just means shifting moods minute by minute": false; clinical episodes persist for days or weeks and markedly alter sleep, energy, and functioning.',
      '"Two energized, productive days prove mania": inaccurate; normal enthusiasm tied to realistic goals is not a clinical diagnosis.',
      '"Willpower or spiritual practice alone safely replaces prescribed bipolar treatment": medically unsafe; care plans belong to a psychiatrist, while spiritual practices offer optional support.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن للمصاب بالاضطراب ثنائي القطب أن يعيش حياة مستقرة ومنتجة؟',
        a: 'مع التقييم الدقيق والالتزام بالمتابعة الطبية والنفسية وتنظيم النوم والدعم الأسري، يستطيع كثير من المصابين تحقيق استقرار ملموس وممارسة أدوارهم الدراسية والمهنية والأسرية بفعالية، مع تفاوت المسارات من شخص لآخر.',
      },
      {
        q: 'ماذا لو شعر المصاب أثناء نوبة مرتفعة بأنه «بخير تمامًا» ولا يحتاج إلى طبيب؟',
        a: 'قلة البصيرة بأعراض النوبة أمرٌ قد يحدث بالفعل خلال الهوس أو الهوس الخفيف؛ وهنا يصبح دور الأسرة الداعمة والاتفاق المسبق الهادئ على خطة تواصل مع الطبيب المعالج عند العلامات المبكرة ذا أهمية بالغة.',
      },
    ],
    faqsEn: [
      {
        q: 'Can someone living with bipolar disorder lead a stable, fulfilling life?',
        a: 'With accurate diagnosis, steady medical and psychological follow-up, protected sleep routines, and compassionate family support, many people achieve meaningful stability across study, work, and family life—though paths vary individually.',
      },
      {
        q: 'What if someone during a high episode feels completely fine and refuses evaluation?',
        a: 'Reduced insight can occur during mania or hypomania. Calm family support and an advance agreement made during stable periods—listing early signs and steps for contacting the treating clinician—can be deeply protective.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-008', 'REF-E-002', 'REF-I-001'],
  },

  'M05.B02.C01.S01.A07': {
    articleId: 'M05.B02.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-032', 'WRK-001', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة عشرة (بحث موسوعي): يميّز بدقة علمية وإنسانية بين الحداد والحزن الطبيعي عند الفقد وبين الاضطراب الاكتئابي أو اضطراب الحزن المعقّد، دون تسريع في مرضَنة الحزن البشري ودون تأخير العون الطبي عند الحاجة، مع ضوابط السلامة في حالات اليأس الشديد.',
    editorialNoteEn:
      'Phase 19 authoring (encyclopedic research): draws careful scientific and humane boundaries between natural mourning after loss and depressive or prolonged grief disorders, avoiding premature pathologizing while clarifying warning signs warranting specialist care and crisis safety.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والسريرية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة للتمييز السريري بين الحداد الطبيعي واضطراب الحزن المطوّل والاضطراب الاكتئابي',
      'مراجعة شرعية بشرية مستقلة لصياغة هدي النبي صلى الله عليه وسلم في البكاء الرحيم عند الفقد دون رقم حديث غير محقق بين الطبعات',
      'مطابقة طبعات وصفحات مرجعي بولبي وصحيح البخاري المصنفين قيد التحقق الجزئي',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review of distinctions between natural mourning, prolonged grief, and depressive disorder',
      'Independent human scriptural review of Prophetic mourning guidance avoiding uncertain cross-edition numbering',
      'Manual print-edition and page check for partially verified Bowlby and Sahih al-Bukhari references',
    ],
    sections: [
      {
        key: 'natural_grief_dignity',
        headingAr: 'الحزن عند الفقد استجابة إنسانية طبيعية لا مرضًا',
        headingEn: 'Grief After Loss Is a Natural Human Response, Not a Disease',
        epistemicTag: 'E',
        bodyAr:
          'الفقد من أعمق التجارب البشرية إيلامًا؛ سواء كان وفاة عزيز، أو فقدان صحة، أو انقطاع علاقة، أو خسارة بيت أو عمل أو وطن. والحزن والبكاء والشوق والانقباض عند الفقد ليست خللًا نفسيًا يجب إسكاته سريعًا، بل تعبير طبيعي عن صدق المحبة والتعلق، كما أوضحت دراسات التعلق والفقد لدى جون بولبي التي بيّنت أن انكسار الرابط العاطفي يطلق عملية تكيف نفسية متدرجة تختلف في شكلها وإيقاعها من شخص لآخر ومن ثقافة لأخرى.\n\nوفي الهدي النبوي الثابت في صحيح البخاري (كتاب الجنائز — مع مراعاة اختلاف أرقام الأحاديث بين الطبعات) أن النبي صلى الله عليه وسلم دمعت عيناه عند وفاة ابنه إبراهيم وبيّن أن العين تدمع والقلب يحزن، دون إدانة للمشاعر الإنسانية الصادقة؛ فالكرامة البشرية تتسع للدمعة والحنين والرحمة بالمفجوع.',
        bodyEn:
          'Loss ranks among humanity’s deepest pains—whether the death of a loved one, failing health, the end of a bond, or losing home, livelihood, or homeland. Sorrow, tears, longing, and heaviness after loss are not defects to silence quickly; they express genuine love and attachment. John Bowlby’s work on attachment and loss illuminated how severing an important bond sets in motion a gradual, deeply individual process shaped by personality, history, and culture.\n\nAuthentic Prophetic tradition in Sahih al-Bukhari (Book of Funerals, acknowledging minor edition-level numbering differences) preserves this same humane realism: the Prophet’s eyes filled with tears at the passing of his son Ibrahim as he affirmed that the eye sheds tears and the heart grieves. Dignity makes honest room for weeping, memory, and tender accompaniment.',
        citationIds: ['REF-E-001', 'REF-S-001'],
      },
      {
        key: 'boundaries_grief_vs_disorder',
        headingAr: 'أين تقف الحدود الفاصلة بين الحداد الطبيعي والاضطراب السريري؟',
        headingEn: 'Where Natural Mourning Meets Clinical Disorder',
        epistemicTag: 'P',
        bodyAr:
          'لا يوجد جدول زمني موحد يلزم كل مفجوع بأن «يُنهي حزنه» في أسابيع محددة؛ غير أن الأطر التشخيصية الحديثة تضع فروقًا إرشادية دقيقة تساعد المختص على معرفة متى يتداخل الحزن مع اضطراب نفسي يحتاج إلى رعاية إضافية، دون مرضَنة الحزن الطبيعي:',
        bodyEn:
          'No single deadline compels every bereaved person to "finish grieving" in a set number of weeks. Modern diagnostic frameworks offer careful guiding distinctions that help clinicians notice when mourning overlaps with a condition warranting added care—without pathologizing healthy grief:',
        bulletsAr: [
          'في الحداد الطبيعي: يأتي الألم غالبًا على شكل موجات تشتد مع الذكريات وتخفّ حينًا آخر، وتظل القدرة على استحضار ذكريات طيبة أو لحظات دفء ممكنة؛ أما تقدير الذات وكرامتها فلا ينهاران عادةً إلى كراهية شديدة للنفس.',
          'في الاضطراب الاكتئابي المصاحب للفقد: يصبح المزاج المنخفض أو فقدان المتعة شاملاً ومستمرًا ولا يكاد يهدأ، وقد يطغى جلد الذات القاسي والشعور المزمن بانعدام القيمة أو انعدام الأمل، أو ينقطع النوم والطعام والعناية الأساسية بالنفس.',
          'في الحزن المطوّل أو المعقّد: قد يظلّ بعض الأشخاص بعد مرور مدة طويلة عالقين في ألم حاد جامد يمنعهم تقريبًا من معاودة أي ارتباط بالحياة أو العمل أو العلاقات على نحو يعوقهم بشدة؛ ويحتاج تحديد ذلك إلى تقييم مختص يراعي العرف الثقافي والديني وطبيعة الفقد.',
          'في مؤشرات الخطر الفوري: أي أفكار مستمرة بالرغبة في الموت للالتحاق بالمفقود أو لإيذاء النفس أو انقطاع حاد عن الواقع لا تُعامَل باعتبارها «مجرد حزن طبيعي»، بل تستلزم تقييمًا مهنيًا عاجلًا.',
        ],
        bulletsEn: [
          'In natural mourning: pain typically arrives in waves triggered by reminders and eased by moments of reprieve; warm memories and comfort remain accessible, and basic self-worth usually stays intact.',
          'In depression accompanying or triggered by loss: low mood or inability to feel any pleasure becomes pervasive and unyielding, often bringing relentless self-hatred, hopelessness, or severe disruption in sleep, eating, and self-care.',
          'In prolonged or complicated grief: after an extended period, a minority remain locked in intense, unremitting yearning and pain that severely blocks re-engaging with life, work, or relationships; assessing this requires a clinician attentive to cultural and religious norms.',
          'Immediate warning signs: persistent wishes to die to rejoin the deceased, thoughts of self-harm, or severe detachment from reality must never be brushed aside as "just grief"—they call for prompt professional evaluation.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-001'],
      },
      {
        key: 'crisis_safe_note',
        headingAr: 'متى يُطلب الدعم التخصصي وكيف نراعي السلامة في الفقد القاسي؟',
        headingEn: 'When to Seek Support and Keep Bereaved People Safe',
        epistemicTag: 'E',
        bodyAr:
          'من الحكمة مراجعة طبيب أو مختص صحة نفسية عندما تتفاقم العزلة، أو تتعثر القدرة على العناية اليومية أو رعاية الأبناء أو العمل فترةً ممتدة، أو يشعر المفجوع بأنه لا يستطيع تحمّل ثقل اليوم بمفرده. ولا يُغني الحزن المبرّر عن استشارة المختص إذا ظهرت أعراض جسدية أو نفسية مُنهكة.\n\nوفي حال ظهور أي أفكار لإيذاء النفس أو خطر وشيك — عملًا بمعايير الرسائل الآمنة الصادرة عن منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار — يجب عدم ترك الشخص وحيدًا، والتواصل فورًا مع خدمات الطوارئ المحلية أو أقرب قسم طوارئ طبي مع مرافقة شخص موثوق، دون الاكتفاء بقراءة المقالات أو المواساة العامة.',
        bodyEn:
          'Consulting a physician or mental health clinician is wise when isolation deepens, daily self-care, parenting, or work remain severely stalled, or the burden feels impossible to carry alone. Understandable sorrow never bars someone from deserving skilled support.\n\nIf thoughts of self-harm or imminent danger appear—following World Health Organization and International Association for Suicide Prevention safe-messaging guidance—do not leave the person alone; contact local emergency services or go to the nearest urgent medical facility right away with a trusted companion, rather than relying solely on reading or informal reassurance.',
        citationIds: ['REF-E-002', 'REF-P-001'],
      },
      {
        key: 'accompaniment_and_mercy',
        headingAr: 'أدب المواساة الصادقة بدل الشعارات المستعجِلة',
        headingEn: 'Gentle Accompaniment Over Hurried Platitudes',
        epistemicTag: 'I',
        bodyAr:
          'يُكثر الناس من عبارات التصبير السريع التي تبدو طيبة النية لكنها قد تجرح المفجوع حين تُقال في لحظة غير مناسبة مثل «تجاوز الأمر، الحياة تستمر» أو «عليك أن تكون قويًا من أجل غيرك». أما الرحمة فتتجلى في الحضور الهادئ، والمساعدة العملية الملموسة في أعباء الأيام الأولى، والسماح للمكلوم بأن يحكي عن فقيده أو يصمت كما يشاء، مع احترام أن الإيمان والرجاء والصبر موارد سكينة يقتبس منها الإنسان بوتيرته لا تحت الضغط أو الاتهام.\n\nوالفروسية تحمي المفجوع من ابتزاز المشاعر أو استغلال لحظة الضعف، والزهد يحرّر المجتمع من تحويل الحزن أو طلب الدعم النفسي بعد الفقد إلى أمر يُخجَل منه.',
        bodyEn:
          'Well-meaning remarks such as "move on, life goes on" or "stay strong for everyone else" often wound a grieving person when spoken prematurely. Mercy shows up instead through quiet presence, practical help with daily errands, and room to speak of the loved one or stay silent—letting faith, patience, and hope serve as gentle anchors on the person’s own timetable rather than forced demands.\n\nChivalry shields bereaved families from exploitation during vulnerable days, while zuhd releases communities from treating grief—or asking for professional help after loss—as a mark of shame.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«البكاء على الميت أو الحزن الطويل دليل ضعف إيمان»: غير صحيح؛ البكاء والأسى استجابة فطرية مشروعة لا تنافي الإيمان ولا الرضا.',
      '«الحزن لا يتحول أبدًا إلى حالة تحتاج طبيبًا»: خطأ؛ رغم أن الحداد نفسه ليس مرضًا، قد يتزامن الفقد أحيانًا مع اكتئاب سريري أو حزن مطوّل يعوق الحياة ويستفيد كثيرًا من الدعم المتخصص.',
      '«تذكّر الفقيد باستمرار يعني عدم الرضا»: بل تختلف أشكال الاستذكار الصحي؛ والرحمة تجعل القلوب تتسع للذاكرة والعيش معًا.',
    ],
    misconceptionsEn: [
      '"Weeping or grieving deeply signals weak faith": false; tears and sorrow are natural, honorable responses fully compatible with faith and acceptance.',
      '"Grief never overlaps with a condition needing clinical help": inaccurate; while mourning itself is healthy, loss can coexist with clinical depression or prolonged grief that benefits greatly from specialist care.',
      '"Remembering the deceased regularly shows unhealthy denial": false; healthy remembrance takes many forms, and compassion allows memory and living to sit side by side.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الحزن المستمر لعدة أشهر اضطرابًا تلقائيًا؟',
        a: 'لا بالضرورة. تتفاوت مسارات الفقد تبعًا لطبيعة الخسارة وعلاقتها بالمفجوع وحجم المساندة حوله. إنما يُرجَع إلى المختص لتقييم احتمال الحاجة لدعم إضافي عندما يشتد التعطّل الوظيفي أو اليأس الشديد أو العزلة المطبِقة.',
      },
      {
        q: 'كيف أواسي شخصًا فقد عزيزًا دون إيلامه؟',
        a: 'ابدأ بحضور صادق وقليل الكلام مثل «أنا هنا معك وأشاركك ألمك»، وتجنّب المقارنات أو المواعظ المستعجلة، وقدّم مساعدة عملية محددة (كإعداد وجبة أو إنجاز مشوار)، واستمر في السؤال بعد انقضاء الأيام الأولى.',
      },
    ],
    faqsEn: [
      {
        q: 'Does grieving for several months automatically mean a disorder?',
        a: 'Not necessarily. Bereavement trajectories differ widely with the nature of the loss, closeness of the bond, and available support. Professional input becomes helpful when severe impairment, unyielding despair, or stark isolation persists.',
      },
      {
        q: 'How can I comfort someone in mourning without unintentionally hurting them?',
        a: 'Lead with quiet, sincere presence ("I am here with you"), skip comparisons or hurried lectures, offer specific practical help such as a meal or an errand, and keep checking in well after the initial week.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-E-001', 'REF-E-002', 'REF-Q-001', 'REF-S-001', 'REF-I-001'],
  },

  'M05.B02.C02.S01.A01': {
    articleId: 'M05.B02.C02.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-041', 'WRK-032', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة عشرة (بحث موسوعي — الفصل الثاني من الكتاب الثاني): دليل عملي رحيم لاحتياجات المصاب بالاكتئاب والقلق ولدور الأسرة الداعم دون لوم أو تبسيط سطحي أو تحوّل الأسرة إلى معالج بديل، مع حفظ حدود مقدم الرعاية وأمان الأزمات وفق منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار.',
    editorialNoteEn:
      'Phase 19 authoring (encyclopedic research — Chapter 2, Book 2): practical, compassionate guide to patient needs and supportive family involvement in anxiety and depression—avoiding blame, platitudes, or turning relatives into substitute therapists, while safeguarding caregiver limits and WHO/IASP 2023 crisis steps.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والأسرية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, family-care, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة أسرية ونفسية وسريرية بشرية مستقلة لقواعد دعم الالتزام العلاجي دون إكراه أو انتهاك لاستقلالية المريض البالغ',
      'مراجعة طبية طارئة بشرية مستقلة لإرشادات الأسرة في حالات الخطر الوشيك وإيذاء النفس',
    ],
    openVerificationItemsEn: [
      'Independent human family-therapy and psychiatric review on supporting adherence without coercion or violating adult autonomy',
      'Independent human emergency-care review of family safety steps during imminent self-harm risk',
    ],
    sections: [
      {
        key: 'what_patients_need_most',
        headingAr: 'ماذا يحتاج المصاب بالقلق أو الاكتئاب حقًا من أسرته؟',
        headingEn: 'What People Living with Anxiety or Depression Truly Need from Family',
        epistemicTag: 'E',
        bodyAr:
          'لا ينتظر المصاب بالقلق أو الاكتئاب من أهله أن يصبحوا أطباء نفسيين أو أن يحملوا عصا سحرية تنهي ألمه؛ بل يحتاج في المقام الأول إلى بيئة آمنة لا تُحاكمه، وإلى من يصغي له بصدق دون مقاطعة أو مقارنة بـ«من هم أسوأ حالًا». فالإصغاء الرحيم يزيل عن كاهل المريض عبئًا مزدوجًا: عبء المرض، وعبء التمثيل أمام المقربين لإثبات أنه «بخير».\n\nكما تساعد العبارات العملية البسيطة أكثر بكثير من الشعارات الواسعة؛ مثل: «أرى أن الأمر متعب فعلًا، وأنا معك»، أو «هل يناسبك أن أجلس معك بهدوء أو أساعدك في حجز الموعد؟»، بدلًا من «لا تبالغ» أو «ابتسم قليلًا» أو «أين إيمانك؟».',
        bodyEn:
          'People navigating anxiety or depression do not expect relatives to act as clinicians or conjure instant cures. Above all, they need a nonjudgmental environment where they can be heard honestly without interruptions or comparisons to "people who have it worse." Compassionate listening lifts a double burden: living with symptoms, and performing wellness to avoid disappointing loved ones.\n\nSimple, grounded phrases reach far deeper than broad slogans: "I can see how exhausting this feels, and I am here with you," or "Would it help if I sat quietly with you or helped book an appointment?"—instead of "stop exaggerating," "smile more," or "where is your faith?"',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-001'],
      },
      {
        key: 'supporting_care_without_controlling',
        headingAr: 'دعم الالتزام بالعلاج مع احترام استقلالية المريض وحدود الأسرة',
        headingEn: 'Supporting Treatment Adherence While Respecting Autonomy and Boundaries',
        epistemicTag: 'P',
        bodyAr:
          'للأسرة أثرٌ ملموس في تسهيل الوصول إلى الرعاية المهنية وتخفيف العوائق اليومية، غير أن هذا الدور ينجح حين يظل داعمًا لا متسلطًا، ومتعاونًا لا مراقبًا مزعجًا:',
        bodyEn:
          'Families can meaningfully lower barriers to care and ease daily friction—provided their role stays supportive rather than controlling, and collaborative rather than intrusive:',
        bulletsAr: [
          'تيسير الخطوة الأولى: المساعدة في البحث عن طبيب أو مختص مؤهل، أو مرافقة المريض إلى الموعد إذا رغب في ذلك، مع حفظ حقه الكامل في الخصوصية.',
          'دعم الالتزام الطبي باحترام: التذكير الهادئ بالمواعيد أو المساندة في تنظيم الروتين اليومي والنوم والوجبات، دون التدخل في تغيير أي دواء أو تشجيع المريض على إيقافه بحجة «أنه أصبح أفضل».',
          'التقليل من التوتر العائلي غير الضروري: تخفيض سقف المطالب اليومية مؤقتًا خلال النوبات الشديدة، مع تشجيع خطوات صغيرة واقعية تحفظ الإحساس بالقدرة والانتماء.',
          'حماية خصوصية المريض: عدم إفشاء تفاصيل حالته أو علاجه للأقارب أو الجيران أو عبر مجموعات التواصل دون موافقته الصريحة.',
        ],
        bulletsEn: [
          'Easing the first step: helping locate a qualified physician or clinician, or offering to attend an appointment if welcomed, while preserving full privacy.',
          'Respectful adherence support: gentle reminders about appointments and practical help with sleep or meals, never pressuring the patient to stop or alter prescribed medication because they "look better."',
          'Reducing avoidable household pressure: temporarily adjusting nonessential demands during severe flares while encouraging small, achievable steps that protect dignity and belonging.',
          'Guarding confidentiality: never sharing details of someone’s condition or care with extended relatives, neighbors, or group chats without explicit consent.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'caregiver_wellbeing_and_crisis_plan',
        headingAr: 'رعاية مقدّم الرعاية نفسه والتصرف الآمن وقت الأزمات',
        headingEn: 'Protecting Caregivers and Acting Safely in Crisis Moments',
        epistemicTag: 'E',
        bodyAr:
          'إن دعم إنسان يعاني من قلق مزمن أو اكتئاب شديد مسؤولية تستنزف الطاقة أحيانًا، ولا يُطلب من الأسرة أن تحترق بصمت؛ بل من حق الزوج أو الوالد أو الأخ أن يضع حدودًا صحية، ويحافظ على نومه وصحته، ويستريح عبر توزيع الأدوار داخل العائلة أو الاستعانة بإرشاد أسري متخصص.\n\nوإذا بدرت في أي وقت علامات خطر وشيك أو حديث عن إيذاء النفس أو الانتحار — عملًا بإرشادات الرسائل الآمنة الصادرة عن منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار — فلا يُكتم الأمر بدافع الخجل أو الخوف من الفضيحة، ولا يُترك الشخص وحيدًا؛ بل يُؤخذ بجدية ورحمة مع التواصل الفوري مع خدمات الطوارئ المحلية أو التوجه إلى أقرب مستشفى أو جهة طبية عاجلة بمرافقة شخص موثوق. ولا تملك القراءة ولا النصيحة المنزلية أن تحلّ محل التدخل الطبي العاجل.',
        bodyEn:
          'Walking beside a loved one through persistent anxiety or severe depression can be draining. Families are not expected to burn out silently: spouses, parents, and siblings deserve sustainable boundaries, rest, shared caregiving roles, and—when helpful—their own supportive counseling.\n\nIf imminent danger or talk of self-harm or suicide ever arises—guided by World Health Organization and International Association for Suicide Prevention safe-messaging standards—silence born of embarrassment is dangerous. Do not leave the person alone; respond calmly and compassionately by contacting local emergency services or bringing them to the nearest urgent medical facility with a trusted companion. Reading or home advice can never replace emergency care.',
        citationIds: ['REF-E-002', 'REF-P-001'],
      },
      {
        key: 'family_ethics_zahed_pillars',
        headingAr: 'الزهد والفروسية والرحمة داخل البيت الواحد',
        headingEn: 'Zuhd, Chivalry, and Mercy Inside the Home',
        epistemicTag: 'I',
        bodyAr:
          'تتخذ القيم الثلاث هنا وجهًا أسريًا دافئًا وملموسًا: فالزهد يحرّر الأسرة من هاجس «ماذا سيقول الناس؟» الذي يؤخّر العلاج سنوات ويغلق البيوت على المعاناة الصامتة؛ والفروسية شجاعة في حماية المريض من التطفّل والاستغلال أو الضغط لترك علاجه أو الاستعاضة عنه بدعوات غير موثقة؛ والرحمة هي البقاء الصبور حين تبطئ الخطوات، واحترام حدود طاقة المريض وأهله معًا، وتقديم المساندة بلا منّة ولا شفقة مهينة.',
        bodyEn:
          'Here Zahed’s three pillars take a warm, practical domestic form: zuhd frees families from letting "what will people say?" delay care for years behind closed doors; chivalry stands firmly against gossip, exploitation, or pressure to abandon legitimate treatment for unverified claims; and mercy stays patient when progress moves slowly, honoring both the patient’s limits and the family’s capacity without humiliating pity.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الحزم القاسي ومطالبة المريض بالتصرف الطبيعي سيشجّعانه على التعافي»: خطأ؛ الضغط المفرط يفاقم القلق واليأس ويحاصر المريض بالشعور بالعجز والفشل.',
      '«الأسرة تستطيع أن تحلّ محل الطبيب أو المعالج النفسي بالحب وحده»: الحب والمودة دعامة ثمينة جدًا، لكنهما لا يغنيان عن التقييم المهني والعلاج المتخصص عند الحاجة.',
      '«طلب المريض المساعدة الطبية يعيب سمعة العائلة»: غير صحيح؛ العناية بصحة الأسرة شجاعة ومسؤولية وسترٌ كريم لا عار فيه.',
    ],
    misconceptionsEn: [
      '"Tough love and demanding normal output will snap them out of it": misguided; heavy pressure amplifies anxiety, despair, and feelings of failure.',
      '"Family love alone can replace clinical care": warmth and loyalty are deeply protective, yet they cannot substitute for qualified evaluation and treatment when needed.',
      '"Seeking psychiatric help harms the family’s reputation": false; caring for a loved one’s health is responsible, dignified stewardship—never a source of shame.',
    ],
    faqsAr: [
      {
        q: 'كيف أتصرف إذا رفض قريبي البالغ فكرة زيارة المختص رغم معاناته؟',
        a: 'حافظ على التواصل الهادئ دون جدال أو إهانة، واستمع لمخاوفه من الوصم أو الدواء، واقترح خطوة أولى خفيفة مثل استشارة طبيب الرعاية الأولية أو جلسة استطلاعية غير ملزمة. أما عند وجود خطر وشيك على السلامة أو إيذاء النفس، فيجب إعطاء الأولوية للتدخل الطبي الطارئ.',
      },
      {
        q: 'ماذا أقول حين يكرر القَلِق سؤالًا طلبًا للطمأنينة عشرات المرات؟',
        a: 'بدلًا من الغضب أو الانخراط المنهك في جدل متكرر لا ينتهي، يوصي المختصون غالبًا بالجمع بين اللطف والوضوح الهادئ، ومناقشة أسلوب التعامل الأنسب مع المعالج النفسي ضمن خطة واحدة متفق عليها بين الطرفين.',
      },
    ],
    faqsEn: [
      {
        q: 'What if an adult relative refuses specialist care despite visible distress?',
        a: 'Keep communication calm without arguing or shaming. Listen to specific fears about stigma or medication and suggest a gentle first step—such as a primary-care checkup or an exploratory consultation. Whenever imminent safety or self-harm risk exists, urgent medical intervention takes priority.',
      },
      {
        q: 'How can I respond kindly when an anxious loved one asks for reassurance repeatedly?',
        a: 'Rather than snapping or getting pulled into exhausting endless loops, clinicians often recommend warm, steady clarity and coordinating a shared response plan with the person’s therapist.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-008', 'REF-E-001', 'REF-E-002', 'REF-Q-001', 'REF-S-001', 'REF-I-001'],
  },
};
