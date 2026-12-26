import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 27 — Volume VI, Book 2 (M06.B02): المدارس العلاجية
 * (Therapeutic Schools) — 7/7 internally published
 *
 * All 7 immutable topics discovered from the live M06 structure:
 *   Chapter 1 (M06.B02.C01.S01 — مباحث المدارس العلاجية — 7 applied entries):
 *     - M06.B02.C01.S01.A01 — العلاج المعرفي السلوكي (Cognitive Behavioral Therapy (CBT))
 *     - M06.B02.C01.S01.A02 — العلاج السلوكي (Behavioral Therapy) [ELEVATED]
 *     - M06.B02.C01.S01.A03 — العلاج الداعم (Supportive Psychotherapy)
 *     - M06.B02.C01.S01.A04 — العلاج الأسري (Family Therapy) [ELEVATED]
 *     - M06.B02.C01.S01.A05 — العلاج بالقبول والالتزام (Acceptance & Commitment Therapy (ACT))
 *     - M06.B02.C01.S01.A06 — العلاج المتمركز حول الشخص (Person-Centered Therapy)
 *     - M06.B02.C01.S01.A07 — العلاج النفسي الحديث ومراجعة أدلته (Evidence Review of Modern Therapies) [ELEVATED]
 *
 * Editorial, epistemic & safety invariants:
 *   - Uses approved bulletsAr / bulletsEn field names only.
 *   - Pure Arabic prose (Arabic-Indic numerals, zero Latin letters/acronyms, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic characters, zero raw IDs/epistemic tags).
 *   - Strict citationIds ⊆ refIds ⊆ REFERENCES_DB; zero REF-T-006; zero uncited extra refs.
 *   - Zero fabricated pages, edition years, URLs, studies, dosages, or clinical cure promises.
 *   - Differentiates psychotherapy, medication, counseling, social/family support, spiritual practices,
 *     and integrative care without declaring any single school universally best.
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M06_B02: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 1. M06.B02.C01.S01.A01 — العلاج المعرفي السلوكي
  // ---------------------------------------------------------------------------
  'M06.B02.C01.S01.A01': {
    articleId: 'M06.B02.C01.S01.A01',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-030', 'WRK-037', 'WRK-033', 'WRK-005', 'WRK-007'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة والعشرين (مدخل تطبيقي): يعرض العلاج المعرفي السلوكي عرضًا موضوعيًا يشمل نشأته ومفاهيمه وأدلة فاعليته وحدوده العلمية، ويميّزه بوضوح عن محاسبة النفس التراثية وعن العلاج الدوائي وعن الإرشاد العام.',
    editorialNoteEn:
      'Phase 27 authoring (applied entry): provides an objective review of Cognitive Behavioral Therapy (CBT)—covering its history, core concepts, meta-analytic efficacy, critiques, and limits—while separating it clearly from classical muhasabah, medication, and general counseling.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical psychology, Sharia, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية سريرية بشرية مستقلة لتحديث نطاق التوصيات السريرية ومقارنة الموجات الحديثة للعلاج المعرفي السلوكي',
      'مطابقة أرقام الصفحات الورقية للمراجع المصنَّفة قيد التحقق الجزئي (آرون بيك، الرعاية للمحاسبي، مصالح الأبدان والأنفس للبلخي)',
    ],
    openVerificationItemsEn: [
      'Independent human clinical review of current clinical guideline nuances and contemporary CBT adaptations',
      'Manual print-page verification for partially verified references (Aaron T. Beck, al-Muhasibi, and al-Balkhi)',
    ],
    sections: [
      {
        key: 'cbt_origins_and_core_model',
        headingAr: 'النشأة التاريخية والنموذج المعرفي للمعاناة الإنسانية',
        headingEn: 'Historical Origins and the Cognitive Model of Distress',
        epistemicTag: 'P',
        bodyAr:
          'نشأ العلاج المعرفي السلوكي في النصف الثاني من القرن العشرين بوصفه التقاءً بين تيارَي العلاج المعرفي الذي بلوره آرون بيك وألبرت إليس وتقاليد العلاج السلوكي التجريبية. وقد وثّق مؤرخو علم النفس الحديث أن هذا التحوّل جاء استجابةً للحاجة إلى نماذج علاجية منظَّمة وقابلة للاختبار التجريبي، بدل الاكتفاء بتأويلات باطنية يصعب التحقق من نتائجها السريرية.\n\nيقوم النموذج في جوهره على افتراض أن المشاعر والسلوكيات لا تنبع مباشرةً من الحدث وحده، بل تتوسطها طريقة تفسير الإنسان لذلك الحدث من خلال أفكار تلقائية ومعتقدات وسيطة وافتراضات عميقة عن الذات والعالم والمستقبل. وحين تتصلب هذه التفسيرات في أنماط مشوَّهة مثل التعميم المفرط أو التهويل أو التفسير السلبي الثابت، تتغذى حلقة متبادلة بين الفكرة والانفعال والسلوك التجنّبي تبقي المعاناة قائمة.',
        bodyEn:
          'Cognitive Behavioral Therapy (CBT) emerged during the second half of the twentieth century from the convergence of experimental behavioral methods and the cognitive frameworks developed by pioneers such as Aaron T. Beck and Albert Ellis. Histories of modern psychology situate this shift in the clinical demand for structured, testable interventions rather than interpretations that resisted empirical scrutiny.\n\nAt its core, the cognitive model holds that emotional distress and maladaptive habits are shaped not only by external events themselves, but by how a person appraises those events through automatic thoughts, intermediate rules, and deeper beliefs about the self, the world, and the future. When those appraisals harden into rigid distortions—such as catastrophizing, overgeneralization, or sweeping self-condemnation—a self-reinforcing loop emerges linking cognition, affect, and avoidance.',
        citationIds: ['REF-P-003', 'REF-P-007'],
      },
      {
        key: 'cbt_methods_and_evidence',
        headingAr: 'المبادئ العملية ومستوى الأدلة العلمية والانتقادات',
        headingEn: 'General Principles, Evidence Strength, and Scientific Critiques',
        epistemicTag: 'P',
        bodyAr:
          'يعتمد المعالج المعرفي السلوكي في الجلسات المنظَّمة على خطوات تعاونية ومحدَّدة زمنيًا، لا على تلقين شعارات تفاؤلية جاهزة. ويكشف فحص مراجعة واسعة للتحليلات التلوية أن هذا النهج يتمتع بأقوى وأغزر قاعدة أدلة تجريبية بين المدارس النفسية في طيف واسع من الاضطرابات، مثل اضطرابات القلق والهلع والوسواس القهري والاكتئاب الخفيف إلى المتوسط وبعض مشكلات النوم وضغوط ما بعد الصدمة، مع ملاحظة أن قوة الدليل تتفاوت بحسب نوع الاضطراب وشدته ولا تعني ضمان الشفاء للجميع.\n\nومع هذه المكانة البحثية البارزة، يوجِّه الباحثون انتقادات علمية جادة تستدعي التوازن: فقد تركّز بعض البروتوكولات بإفراط على تعديل الأفكار الواعية وتقلّل من شأن الصدمات المبكرة أو السياقات الاجتماعية والاقتصادية القاسية، كما قد يعاني بعض المراجعين من شعور بأن النموذج عقلاني أو ميكانيكي أكثر من اللازم ما لم يقترن بتحالف علاجي دافئ. وقد دفعت هذه المراجعة النقدية إلى تطورات معاصرة تراعي التنظيم الانفعالي والقبول والقيم والخصوصية الثقافية والدينية، مع التأكيد على أن هذا العلاج لا يُغني عن التقييم الطبي الدوائي في الحالات الشديدة أو الذهانية أو ثنائية القطب.',
        bodyEn:
          'In structured clinical practice, CBT operates through collaborative, time-framed inquiry rather than forced optimism or simplistic slogans. A landmark review of meta-analyses documents one of the broadest empirical evidence bases in psychotherapy—particularly for anxiety disorders, depression, obsessive-compulsive presentations, insomnia, and several trauma- or stress-related conditions—while acknowledging that effect sizes vary substantially across disorders, control conditions, and severity levels. Strong evidence never translates into guaranteed cure for every individual.\n\nBalanced scholarship also notes major critiques. Standard protocols can overemphasize conscious verbal restructuring while under-addressing poverty, chronic injustice, relational trauma, or somatic needs; some patients experience worksheet-driven sessions as overly mechanical when the therapeutic alliance is thin. These critiques spurred modern adaptations incorporating emotion regulation, contextual acceptance, and cultural-spiritual responsiveness. Crucially, CBT as talk therapy remains distinct from pharmacotherapy and often requires medical coordination in severe depression, bipolar disorder, or psychosis.',
        bulletsAr: [
          'رصد العلاقة بين الموقف والفكرة التلقائية والشعور والسلوك دون إصدار حكم أخلاقي على المريض.',
          'اختبار القناعات المتصلِّبة بالأدلة الواقعية وتجارب سلوكية متدرجة يشرف عليها مختص مؤهَّل.',
          'بناء مهارات وقائية لتقليل الانتكاسة بعد تحسّن الأعراض، لا الاكتفاء بتهدئة اللحظة الراهنة.',
          'التمييز الصريح بين القلق الواقعي إزاء ظلم أو خطر حقيقي وبين التشويه الإدراكي غير المسنود بدليل.',
        ],
        bulletsEn: [
          'Mapping links between triggers, automatic thoughts, emotions, and behaviors without moral shaming.',
          'Examining rigid assumptions against observable evidence and structured, clinician-guided behavioral experiments.',
          'Building relapse-prevention skills once acute symptoms ease rather than offering only temporary reassurance.',
          'Distinguishing realistic distress over genuine injustice or danger from distorted appraisals lacking evidence.',
        ],
        citationIds: ['REF-P-003', 'REF-P-024'],
      },
      {
        key: 'cbt_and_classical_muhasabah',
        headingAr: 'التقاطع والافتراق مع محاسبة النفس والطب النفسي الإسلامي المبكِّر',
        headingEn: 'Careful Comparison with Classical Muhasabah and Early Islamic Writing',
        epistemicTag: 'T',
        bodyAr:
          'يتكرر في الكتابات الشعبية المعاصرة ادّعاء أن العلاج المعرفي السلوكي ليس سوى إعادة تسمية لمحاسبة النفس عند الحارث المحاسبي أو لتأملات أبي زيد البلخي في معالجة الخواطر. وتقتضي الأمانة العلمية رفض هذا الإسقاط المتعسّف، مع الاعتراف بالتقاطع الإنساني العام: فقد اعتنى المحاسبي في كتابه «الرعاية لحقوق الله» بمراقبة خطرات النفس وتنقية النية وتأديب الأهواء، كما ربط البلخي في «مصالح الأبدان والأنفس» بين التفكير المتعجِّل والجزع واقترح الاستعانة بالأفكار المهدِّئة والتدريب التدريجي.\n\nغير أن الفارق المنهجي والأهداف والمجال يبقى جليًّا: فالمحاسبة تراث إيماني وتربوي غايته تقوى الله وصلاح القلب والمسؤولية الأخلاقية، ولا تقدّم تجارب عشوائية محكمة أو تشخيصًا سريريًا لاضطرابات المزاج؛ بينما العلاج المعرفي السلوكي منظومة سريرية حديثة محكومة بقياس الأعراض وموافقات مهنية وموانع استخدام طبية. وقد بيّنت الأدبيات الأكاديمية المعاصرة في العلاج النفسي التكاملي الإسلامي أن الاستفادة الناضجة تقوم على الحوار المنضبط بين المجالين، بحيث يحفظ المعالج للمريض قيمه الإيمانية دون خلط الإرشاد الديني بالبروتوكول الطبي أو وصم المرضى بأن ألمهم دليل نقص في المحاسبة.',
        bodyEn:
          'Popular essays sometimes claim that CBT is merely modern packaging for classical Islamic self-examination (*muhasabah*) in al-Harith al-Muhasibi or the cognitive observations of Abu Zayd al-Balkhi. Intellectual honesty rejects forced one-to-one equivalence while appreciating genuine historical resonances: al-Muhasibi carefully examined inner thoughts, motives, and self-deception in *al-Riaya*, and al-Balkhi linked anxious rumination to distressing physical and mental states, noting the value of realistic counter-thoughts and gradual training.\n\nYet their aims, epistemologies, and authorities remain fundamentally distinct. Classical *muhasabah* is a moral-spiritual discipline oriented toward accountability before God and rectification of the heart, not a randomized clinical trial protocol or diagnostic system. Modern CBT is a regulated, empirically tested healthcare intervention bounded by symptom measurement, training standards, and clinical referral duties. Contemporary scholarship on Islamically integrated psychotherapy models respectful dialogue across these domains—honoring a patient’s faith values without collapsing worship into therapy or implying that clinical illness reflects failed *muhasabah*.',
        citationIds: ['REF-T-001', 'REF-T-002', 'REF-P-008'],
      },
      {
        key: 'cbt_indications_and_limits',
        headingAr: 'الفئات المناسبة والحدود السريرية وضابط عدم التفوّق المطلق',
        headingEn: 'Suitable Contexts, Contraindications, and Why No School Is Universally Best',
        epistemicTag: 'I',
        bodyAr:
          'يناسب العلاج المعرفي السلوكي عادةً الأفراد القادرين والراغبين في العمل المنظَّم ومتابعة المهام اليومية بين الجلسات، ممن يبحثون عن أدوات ملموسة للتعامل مع القلق أو الاكتئاب أو الوسواس أو العادات غير النافعة. لكنه قد يكون غير كافٍ وحده في الأزمات الوجودية العميقة أو الفقد الحاد الذي يحتاج أولًا إلى احتواء داعم، أو في حالات الأذى الأسري النشط التي تتطلب حماية قانونية واجتماعية، أو عندما يتعذّر التركيز الذهني بسبب إرهاق جسدي شديد أو اضطراب دماغي غير معالَج.\n\nلذلك لا يجوز تقديم العلاج المعرفي السلوكي بوصفه «الأفضل مطلقًا» لجميع البشر في كل ظرف؛ فقوة الأدلة البحثية تعكس وفرة الدراسات عليه ووضوح بنيته القابلة للقياس، لكنها لا تلغي الحاجة إلى مدارس أخرى أو إلى الدواء أو إلى المساندة الأسرية أو إلى المعنى الإيماني حين يكون ذلك أنفع وأرحم لصاحب المعاناة.',
        bodyEn:
          'CBT generally suits individuals who want structured, skill-oriented sessions and feel able to reflect between appointments on patterns of thought and habit. It may be insufficient—or poorly timed—as a standalone approach during acute bereavement that calls first for supportive holding, in active domestic danger requiring immediate legal and social protection, or when severe sleep deprivation, mania, psychosis, or unmanaged medical illness impairs reflective capacity.\n\nConsequently, CBT must never be declared the single absolute best therapy for every human being. Its prominence reflects strong research volume and testable structure, yet wise clinical care recognizes when another school, pharmacotherapy, practical social relief, family intervention, or spiritual companionship serves the patient more faithfully and mercifully.',
        citationIds: ['REF-P-024', 'REF-P-008'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يعني العلاج المعرفي السلوكي إجبار المريض على التفكير الإيجابي وتجاهل الألم الواقعي؟',
        a: 'لا. يهدف هذا النهج إلى التفكير الواقعي المتوازن المبني على الأدلة، ويعترف بالألم المشروع والمشكلات الحقيقية التي تتطلب حلًا عمليًا أو حماية أو دعمًا اجتماعيًا بدل إنكارها.',
      },
      {
        q: 'هل تُعد محاسبة النفس عند العلماء المسلمين نسخة سابقة من العلاج المعرفي السلوكي؟',
        a: 'بينهما تقاطع إنساني في مراقبة الخواطر وأثرها في السلوك، لكن لكل منهما مرجعيته وأدواته وهدفه؛ فلا تُختزل التزكية الدينية في تقنية سريرية، ولا يُغني الوعظ عن التقييم العلاجي المختص.',
      },
    ],
    faqsEn: [
      {
        q: 'Does CBT force patients into positive thinking while ignoring real hardship?',
        a: 'No. Sound CBT pursues accurate, evidence-based appraisal rather than forced cheerfulness, acknowledging real injustice, grief, and practical hardships that call for action, safety, or social support.',
      },
      {
        q: 'Is classical Islamic muhasabah simply an early form of CBT?',
        a: 'They share an observation that examining inner thoughts shapes conduct, yet they operate with different epistemologies, aims, and clinical boundaries. Reducing spiritual purification to a therapy technique—or replacing clinical care with exhortation—distorts both.',
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن العلاج المعرفي السلوكي ينجح مع كل إنسان بالطريقة نفسها ويُغني تمامًا عن الأدوية أو الدعم الاجتماعي.',
      'توظيف التمارين المعرفية الذاتية من الإنترنت بديلًا عن التقييم السريري في حالات الوسواس الشديد أو الأفكار الانتحارية أو الصدمة المعقَّدة.',
    ],
    misconceptionsEn: [
      'Assuming CBT works identically for everyone and replaces psychiatric medication or social support.',
      'Using generic online CBT worksheets instead of licensed clinical assessment in severe OCD, complex trauma, or suicidal risk.',
    ],
    refIds: ['REF-P-003', 'REF-P-024', 'REF-P-007', 'REF-P-008', 'REF-T-001', 'REF-T-002'],
  },

  // ---------------------------------------------------------------------------
  // 2. M06.B02.C01.S01.A02 — العلاج السلوكي
  // ---------------------------------------------------------------------------
  'M06.B02.C01.S01.A02': {
    articleId: 'M06.B02.C01.S01.A02',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-031', 'WRK-037', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة والعشرين (مدخل تطبيقي — حساسية مرتفعة): يشرح أسس العلاج السلوكي والتعريض والتعلّم الكابح وتعديل العادات، ويؤكد ضابط السلامة الصارم ضد تطبيق التعريض القاسي ذاتيًا دون إشراف سريري في حالات الصدمة أو الهلع الشديد.',
    editorialNoteEn:
      'Phase 27 authoring (applied entry — elevated sensitivity): explains behavioral therapy, exposure, inhibitory learning, and habit change, with an explicit safety guardrail against unguided DIY exposure in severe trauma, panic, or distress.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية والطبية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical psychology, medical, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية بشرية متخصصة لضبط حدود التعريض ومنع الاستجابة والتنبيهات الخاصة بحالات الصدمة وإيذاء النفس',
      'مطابقة أرقام الصفحات الورقية لمرجع ألبرت باندورا (مصنَّف قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Independent human clinical review of exposure/response-prevention safety boundaries for trauma and self-harm risk',
      'Manual print-page verification for Albert Bandura (partially verified reference)',
    ],
    sections: [
      {
        key: 'behavioral_roots_and_learning',
        headingAr: 'الجذور التجريبية وقوانين التعلّم السلوكي',
        headingEn: 'Experimental Roots and Principles of Behavioral Learning',
        epistemicTag: 'P',
        bodyAr:
          'انبثق العلاج السلوكي من أبحاث علم النفس التجريبي في القرن العشرين حول كيفية اكتساب السلوكيات واستمرارها وانطفائها عبر الاقتران الشرطي وتعاقب النتائج والملاحظة الاجتماعية. وقد أرست تاريخيًا دراسات التعلّم بالملاحظة والكفاءة الذاتية التي طوّرها ألبرت باندورا جسرًا مهمًا نقل السلوكية من التركيز الحصري على المنبّه والاستجابة إلى فهم دور البيئة والقدوة والتوقعات المكتسبة في ترسيخ العادات.\n\nينظر هذا المنهج إلى كثير من الأعراض المعيقة لا بوصفها عيبًا غامضًا في جوهر الشخصية، بل بوصفها أنماط تعلّم تكيفية سابقًا أو متعلَّمة بالتكرار صارت تضرّ بصاحبها اليوم؛ فالتجنّب مثلًا يمنح راحة فورية عابرة من الخوف، لكنه يعزّز على المدى البعيد قناعة العقل بأن الموقف خطير حقًا ويوسّع دائرة الضيق والحرمان.',
        bodyEn:
          'Behavioral therapy grew out of twentieth-century experimental research examining how habits are acquired, maintained, and modified through classical conditioning, operant consequences, and observational learning. Albert Bandura’s work on social learning and self-efficacy broadened early behaviorism beyond narrow stimulus-response accounts, clarifying how modeling, environment, and perceived capability reinforce or alter human behavior.\n\nRather than labeling distressing habits as hidden flaws in moral character, the behavioral perspective asks what maintains a pattern right now. Avoidance, for instance, brings brief relief from anxiety in the short term, yet teaches the nervous system that the feared situation is genuinely catastrophic—gradually shrinking a person’s freedom and daily functioning.',
        citationIds: ['REF-P-007', 'REF-P-017'],
      },
      {
        key: 'exposure_and_inhibitory_learning',
        headingAr: 'التعريض المتدرّج والتعلّم الكابح وتعديل العادات',
        headingEn: 'Gradual Exposure, Inhibitory Learning, and Behavior Change',
        epistemicTag: 'P',
        bodyAr:
          'من أبرز أدوات العلاج السلوكي التعريض المنظَّم والمتدرّج للمثيرات المخيفة غير الخطرة، مع الامتناع التدريجي عن سلوكيات الطمأنة أو الهروب القهري، إضافةً إلى التنشيط السلوكي لاستعادة الأنشطة ذات المعنى في حالات الانسحاب والخمول الاكتئابي. وقد طوّرت الأبحاث المعاصرة نظرية التعلّم الكابح لتوضيح أن التعريض الفاعل لا يعتمد فقط على اختفاء الخوف فورًا أثناء الجلسة، بل على بناء ارتباطات أمان جديدة تنافس التوقّعات الكارثية القديمة عبر سياقات متعددة وبمشاركة واعية من المريض.\n\nولذلك تُدرَج هذه الأساليب ضمن إطار معرفي وتقييمي موثَّق ومسترشد بالأدلة التصنيفية الحديثة لتحديد طبيعة الاضطراب بدقة؛ فلا يُعامَل الخوف من خطر حقيقي معاملة الرهاب المرضي، ولا يُدفع المريض إلى مواقف غير آمنة بدعوى العلاج. ويمثّل هذا العرض توضيحًا تعليميًا عامًا للمفهوم العلمي، وليس برنامج تعريض ذاتي يمكن تطبيقه دون تقييم متخصص.',
        bodyEn:
          'Key behavioral principles include clinician-guided exposure to safe yet feared cues alongside gradual reduction of compulsive rituals or avoidance, as well as behavioral activation to rebuild meaningful routines amid depressive withdrawal. Contemporary research on inhibitory learning—notably synthesized by Michelle Craske and colleagues—clarifies that durable improvement does not depend solely on fear vanishing mid-session; rather, exposure builds new safety associations that compete with old catastrophic expectations across varied contexts.\n\nWithin modern diagnostic frameworks, clinicians first determine whether a fear reflects an actual safety hazard or a maintained clinical disorder before designing any behavioral plan. This overview explains how behavioral therapies operate scientifically; it is educational information, never a do-it-yourself exposure manual.',
        citationIds: ['REF-P-023', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'evidence_critiques_and_safety',
        headingAr: 'قوة الدليل والانتقادات العلمية وضوابط السلامة العاجلة',
        headingEn: 'Evidence Base, Critiques, and Essential Safety Guardrails',
        epistemicTag: 'P',
        bodyAr:
          'يحظى العلاج السلوكي وتقنيات التعريض ومنع الاستجابة بدعم تجريبي قوي في معالجة الرهاب المحدّد واضطرابات القلق والوسواس القهري، كما يثبت التنشيط السلوكي فاعليته بوصفه تدخلًا مباشرًا وميسور التطبيق لكثير من حالات الاكتئاب. غير أن الانتقادات العلمية تشير إلى احتمال الانزلاق إلى نظرة اختزالية تتجاهل المعنى الشخصي والصراعات العلائقية والقيم الأخلاقية والظروف البنيوية عندما يُطبَّق الأسلوب بصورة آلية.\n\nويتطلّب هذا المنهج حذرًا مهنيًا خاصًا: فالتعريض العنيف أو المفاجئ أو المُنفَّذ ذاتيًا عبر مقاطع مصوّرة من الإنترنت قد يفاقم الهلع أو يستدعي استجابات صدمية شديدة لدى المصابين بصدمات معقَّدة أو ذهان غير مستقر أو أفكار إيذاء النفس. كما قد يحتاج بعض المرضى إلى دعم دوائي يهيّئ للاستفادة من التدريب السلوكي، مع ضرورة التمييز التام بين تدريب العادة بإرادة حرة وبين الإكراه أو اللوم القاسي.',
        bodyEn:
          'Behavioral interventions—especially exposure with response prevention for OCD and specific phobias, and behavioral activation for depression—carry strong empirical support across controlled clinical studies. Critics rightly caution, however, that narrow behaviorism can neglect personal meaning, relational history, moral agency, and social deprivation if applied mechanically without human warmth or broader formulation.\n\nSafety boundaries are indispensable: forceful flooding or unguided self-exposure copied from social media can worsen panic, destabilize complex trauma, or heighten distress in acute psychosis or suicidal risk. Qualified practitioners pace behavioral steps collaboratively, assess medical comorbidities, and recognize when psychiatric medication, supportive stabilization, or protective social intervention must precede or accompany behavioral work.',
        bulletsAr: [
          'لا يُعدّ التعريض العلاجي اختبارًا للشجاعة ولا إرغامًا على الخطر الحقيقي، بل تعلّمًا تدريجيًا آمنًا بإشراف مختص.',
          'تختلف العادة القهرية السريرية عن مجرد الكسل أو ضعف الإرادة، وقد تتطلب خطة علاجية متدرجة.',
          'إبقاء التدريب السلوكي منفصلًا عن العلاج الدوائي الذي يختص بوصفه وتعديله الطبيب وحده.',
        ],
        bulletsEn: [
          'Clinical exposure is neither a test of bravery nor exposure to real danger; it is paced, collaborative learning.',
          'Compulsive avoidance differs from laziness or weak willpower and often requires structured professional support.',
          'Behavioral care remains distinct from pharmacotherapy, which is prescribed and adjusted solely by physicians.',
        ],
        citationIds: ['REF-P-023', 'REF-P-017'],
      },
      {
        key: 'behavioral_value_alignment',
        headingAr: 'حدود المنهج في السياق الإنساني والإيماني',
        headingEn: 'Human Scope and Boundary with Spiritual Discipline',
        epistemicTag: 'I',
        bodyAr:
          'يتقاطع الاهتمام السلوكي بالتدرّج وبناء البيئة المعينة على الخير مع حكمة تربوية وإنسانية واسعة تُقدّر استدامة الخطوات الصغيرة أكثر من الحماس المندفع العابر. ومع ذلك، يلتزم هذا التصنيف بمنع تحويل العبادات إلى مجرد «تمارين تعديل سلوك»، كما يرفض مطالبة المصاب بالوسواس أو الرهاب بأن يثبت إيمانه عبر اقتحام مخاوفه بلا تخطيط أو دعم علاجي.',
        bodyEn:
          'Behavioral therapy’s respect for small, repeatable steps and supportive environments resonates broadly with timeless wisdom on sustainable habit formation. Still, disciplined boundaries apply: worship must never be reduced to mere conditioning exercises, nor should a person with OCD or panic be told to prove spiritual strength by forcing themselves into unguided distress.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يمكن تطبيق التعريض لعلاج الرهاب أو الوسواس الشديد دون مختص؟',
        a: 'لا يُنصح بذلك في الحالات المتوسطة أو الشديدة أو المرتبطة بصدمة أو هلع حاد؛ لأن التطبيق غير المنظَّم قد يعمّق التجنّب أو يفجّر نوبات ضيق شديد. يُعد التقييم السريري المسبق شرطًا للسلامة.',
      },
      {
        q: 'هل يقتصر العلاج السلوكي على الأطفال أو اضطرابات النمو فقط؟',
        a: 'لا. يغطي العلاج السلوكي طيفًا واسعًا من الأعمار والمشكلات، بدءًا من الرهاب والوسواس والاكتئاب مرورًا باضطرابات النوم وتغيير العادات الصحية، مع تكييف الأساليب بحسب كل حالة.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it safe to attempt intense self-guided exposure for severe phobia or OCD?',
        a: 'Self-directed exposure is not recommended for moderate-to-severe OCD, panic, or trauma histories because poorly paced confrontation can intensify avoidance or trigger acute distress. Professional assessment supports safety.',
      },
      {
        q: 'Is behavioral therapy used only with children or developmental conditions?',
        a: 'No. Across the lifespan, behavioral methods address phobias, OCD, depression, insomnia, and health-habit change, adapted carefully to each person’s capacity and context.',
      },
    ],
    misconceptionsAr: [
      'اعتبار العلاج السلوكي أسلوبًا قاسيًا يجبر الناس على مواجهة أشد مخاوفهم دفعة واحدة.',
      'الخلط بين الإشراط السلوكي وبين إلغاء حرية الإرادة والمسؤولية الأخلاقية لدى الإنسان.',
    ],
    misconceptionsEn: [
      'Equating behavioral therapy with harsh flooding that forces people into their worst fears overnight.',
      'Assuming behavioral learning principles erase human moral agency or free choice.',
    ],
    refIds: ['REF-P-023', 'REF-P-017', 'REF-P-007', 'REF-P-001', 'REF-P-002'],
  },

  // ---------------------------------------------------------------------------
  // 3. M06.B02.C01.S01.A03 — العلاج الداعم
  // ---------------------------------------------------------------------------
  'M06.B02.C01.S01.A03': {
    articleId: 'M06.B02.C01.S01.A03',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-028', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة والعشرين (مدخل تطبيقي): يعرض العلاج النفسي الداعم بوصفه منهجًا مهنيًا أصيلًا في التثبيت والأزمات والحالات المزمنة، ويميّزه بوضوح عن الدردشة العابرة أو الفضفضة مع الأصدقاء أو الوعظ الإيماني.',
    editorialNoteEn:
      'Phase 27 authoring (applied entry): defines supportive psychotherapy as a legitimate, disciplined clinical modality for stabilization, acute crises, and chronic illness—distinct from casual venting, friendship, or religious exhortation.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical psychology and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية بشرية مستقلة لتدقيق الفروق بين العلاج الداعم والعلاج الاستبصاري والمقابلات الإرشادية القصيرة',
      'مطابقة أرقام الصفحات الورقية لكتاب كارل روجرز (مصنَّف قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Independent human clinical review differentiating supportive psychotherapy from exploratory models and brief counseling',
      'Manual print-page verification for Carl Rogers (partially verified reference)',
    ],
    sections: [
      {
        key: 'supportive_nature_and_history',
        headingAr: 'ماهية العلاج النفسي الداعم ومكانته التاريخية',
        headingEn: 'Definition and Historical Place of Supportive Psychotherapy',
        epistemicTag: 'P',
        bodyAr:
          'يُعَدّ العلاج النفسي الداعم واحدًا من أكثر المناهج حضورًا في العيادات النفسية والمستشفيات عبر العالم، وإن كان أقل ضجيجًا إعلاميًا من بعض المدارس ذات المسميات الحديثة. وقد تطوّر تدريجيًا ليقابل احتياجات المرضى في لحظات الأزمة الحادة أو المرض الجسدي المزمن أو الاضطرابات التي تضعف فيها قدرة الشخص مؤقتًا على تحمل التفسير العميق أو المواجهة الاستبصارية المكثفة.\n\nويركّز هذا النهج—كما يوثّق الدليل السريري لوينستون وروزنثال وروبرتس—على بناء تحالف علاجي مستقر وآمن، وتقوية الموارد التكيفية القائمة، وتثبيت احترام الذات، وتحسين اختبار الواقع وحل المشكلات اليومية الملحّة، بدل نبش الصراعات اللاواعية في توقيت قد يزيد الهشاشة النفسية.',
        bodyEn:
          'Supportive psychotherapy is among the most widely practiced modalities in psychiatric clinics and hospitals, even though it attracts less popular buzz than newer branded approaches. It evolved to serve patients navigating acute crises, chronic medical or psychiatric illness, or periods of vulnerability in which intensive exploratory probing could temporarily overwhelm coping capacity.\n\nAs documented in the clinical teaching guide by Winston, Rosenthal, and Roberts, supportive therapy prioritizes a stable, trustworthy therapeutic alliance, reinforcement of adaptive defenses, steadier self-esteem, reality testing, and practical problem-solving—strengthening existing resources rather than destabilizing a patient by excavating deep conflicts at the wrong time.',
        citationIds: ['REF-P-019'],
      },
      {
        key: 'supportive_techniques_and_alliance',
        headingAr: 'الركائز الفنية وتقاطعه مع الإصغاء الإنساني الكريم',
        headingEn: 'Core Techniques and Relation to Human Empathy',
        epistemicTag: 'P',
        bodyAr:
          'يتجلّى العمل الداعم في مهارات مهنية محدّدة وليست عفوية عابرة: منها الإصغاء المتعاطف المنضبط، وتسمية المشاعر وتوضيحها دون تهوين، وتعزيز الاستراتيجيات الناجحة التي استخدمها المريض في تجاوز محن سابقة، وتقديم تثقيف نفسي مبسّط يبدّد الخوف والوصمة، وترشيد خطوات يومية واقعية تساعده على استعادة الإحساس بالتماسك. ويلتقي هذا البُعد إنسانيًا مع قيمة المناخ العلاجي الدافئ التي أبرزها كارل روجرز في الإصغاء والاحترام غير المشروط.\n\nغير أن الفارق واضح بين العلاج الداعم وبين الدعم الاجتماعي الأسري أو الصداقة الطيبة؛ فالمعالج الداعم يلتزم بسقف السرية المهنية والموافقة المستنيرة وحدود الدور العلاجي وتقييم مؤشرات الخطر، ويكبح رغبته الشخصية في التسرّع بإعطاء النصائح أو إصدار الأحكام القيمية، كما يُبقي باب التنسيق الطبي مفتوحًا إذا ظهرت حاجة إلى تقييم دوائي أو إحالة متخصصة.',
        bodyEn:
          'Supportive therapy relies on deliberate clinical craft rather than improvised sympathy: attentive, non-judgmental listening; clarifying and naming overwhelming feelings; reinforcing coping strategies that helped previously; straightforward psychoeducation that reduces fear and stigma; and collaborative structuring of immediate daily routines. In valuing emotional safety and warmth, it resonates with the relational climate highlighted by Carl Rogers.\n\nYet it remains unmistakably distinct from informal venting with friends or family encouragement. A supportive clinician maintains confidentiality, informed consent, clear role boundaries, and ongoing risk assessment—restraining the impulse to lecture or offer premature advice, and coordinating medical evaluation whenever symptoms indicate pharmacotherapy or specialized protocols.',
        citationIds: ['REF-P-019', 'REF-P-016'],
      },
      {
        key: 'supportive_evidence_and_limits',
        headingAr: 'الأدلة البحثية والانتقادات ومتى لا يكفي وحده',
        headingEn: 'Evidence, Critiques, and Clinical Limits',
        epistemicTag: 'P',
        bodyAr:
          'تؤكّد أطر الممارسة القائمة على الدليل أن التحالف العلاجي وجودة العلاقة المهنية عاملان محوريان في نجاح مختلف أشكال العلاج النفسي. وتبيّن المراجعات السريرية أن العلاج الداعم قد يحقّق استقرارًا واضحًا لدى المصابين بأزمات ظرفية حادة أو أمراض مزمنة أو اكتئاب خفيف أو مصاحب لمرض جسدي، بل قد يشكّل قاعدة ضرورية تتيح لاحقًا الانتقال إلى تدخلات أعقد حين تتعافى الطاقة النفسية.\n\nوفي المقابل، تشير الانتقادات العلمية إلى أن الاكتفاء بالدعم العام قد يطيل بقاء بعض الاضطرابات التي تحتاج بروتوكولات محدّدة ذات دليل أقوى، مثل الوسواس القهري المتوسّط أو الشديد أو الرهاب المحدّد أو اضطرابات المزاج الحادة، كما يحذّر الباحثون من خطر نشوء اعتمادية غير صحية على الجلسات إن لم تُصمَّم أهداف المراجعة والاستقلال بوضوح منذ البداية.',
        bodyEn:
          'Evidence-based practice frameworks affirm that the quality of the therapeutic alliance contributes substantially to outcomes across treatment modalities. Clinical experience and research indicate supportive therapy helps stabilize acute life crises, bereavement strain, adjustment challenges, chronic medical or psychiatric conditions, and fragile periods where a patient needs anchoring before deeper work becomes feasible.\n\nCritics caution that relying solely on general support can under-treat disorders with stronger evidence for targeted protocols—such as moderate-to-severe OCD, specific phobias, or acute bipolar episodes—and risk passive dependency if goals toward regained autonomy are left vague.',
        bulletsAr: [
          'تمييز الدعم المهني السريري عن الوعظ الديني وعن فضفضة المجالس غير المضمونة السرية.',
          'تحديد أهداف واقعية للحفاظ على الأمل والكرامة والقدرة على أداء المهام اليومية دون وعود سريعة بالشفاء.',
          'الاستعداد للتحويل أو الدمج مع علاج معرفي أو سلوكي أو دوائي متى أظهر التقييم ضرورة ذلك.',
        ],
        bulletsEn: [
          'Distinguishing professional supportive care from religious exhortation or informal conversations lacking confidentiality.',
          'Setting practical goals for stability, dignity, and daily functioning without promising rapid cures.',
          'Integrating or referring to targeted therapy or medical care whenever clinical assessment warrants it.',
        ],
        citationIds: ['REF-P-021', 'REF-P-019'],
      },
      {
        key: 'supportive_islamic_boundary',
        headingAr: 'تكامل الرحمة الإنسانية دون خلط الأدوار',
        headingEn: 'Compassion Without Blurring Professional and Spiritual Roles',
        epistemicTag: 'I',
        bodyAr:
          'تنسجم روح الاحتواء الرحيم وحفظ كرامة المكسور مع القيم الأخلاقية الإسلامية في جبر الخواطر والرفق بالضعيف، غير أن المنهجية المؤسسية لهذه الموسوعة تفصل بدقة بين وظيفة الإرشاد الإيماني والرفقة الصالحة وبين وظيفة المعالج النفسي المرخَّص؛ فالمعالج يحترم معتقدات المريض ويدعمه للاستفادة من موارده الروحية الصحية دون أن يتقمّص دور المفتي أو يعد بعلاج الطبيب.',
        bodyEn:
          'Compassionate containment and respect for a vulnerable person resonate deeply with Islamic ethics of consolation and mercy. Still, clear institutional boundaries govern this encyclopedia: spiritual companionship and faith guidance remain vital moral resources, while licensed supportive psychotherapy carries distinct training, confidentiality, and risk-management duties.',
        citationIds: ['REF-P-008', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'ألا يُشبه العلاج الداعم مجرد الحديث مع صديق موثوق؟',
        a: 'الصديق الموثوق نعمة اجتماعية كبرى، لكنه ليس بديلًا عن المعالج الداعم الذي يتبع منهجًا سريريًا محددًا، ويلتزم بسرية مهنية ملزمة، ويوازن بين التعاطف والتقييم الموضوعي ومؤشرات الخطر دون تحيّز شخصي.',
      },
      {
        q: 'هل يُعد العلاج الداعم «درجة أدنى» من المدارس الأخرى؟',
        a: 'لا. لكل مدرسة موضعها الأنسب؛ ففي حالات الأزمات الحادة والهشاشة العالية والأمراض المزمنة قد يكون التثبيت الداعم هو الخيار الأكثر علمية وأمانًا ورحمة.',
      },
    ],
    faqsEn: [
      {
        q: 'Isn’t supportive psychotherapy just like talking to a trusted friend?',
        a: 'Trusted friendship is a precious protective resource, yet it differs from clinical supportive therapy, which operates under trained formulation, binding confidentiality, objective boundaries, and risk monitoring.',
      },
      {
        q: 'Is supportive therapy considered an inferior form of psychotherapy?',
        a: 'No. In acute crisis, overwhelming grief, or chronic psychiatric/medical illness, stabilizing supportive care can be the safest, most evidence-aligned, and most compassionate first step.',
      },
    ],
    misconceptionsAr: [
      'الظن بأن العلاج الداعم يعني المجاملة الدائمة وتبرير القرارات المؤذية للمريض أو للآخرين.',
      'الاعتقاد بأن جلسات الدعم النفسي تُلغي الحاجة إلى التقييم الطبي الدوائي أو الحماية القانونية في حالات الخطر.',
    ],
    misconceptionsEn: [
      'Believing supportive therapy means flattering every impulse or excusing harmful decisions.',
      'Thinking supportive sessions remove the need for medical assessment or legal protection in unsafe situations.',
    ],
    refIds: ['REF-P-019', 'REF-P-016', 'REF-P-008', 'REF-P-021', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 4. M06.B02.C01.S01.A04 — العلاج الأسري
  // ---------------------------------------------------------------------------
  'M06.B02.C01.S01.A04': {
    articleId: 'M06.B02.C01.S01.A04',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-032'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة والعشرين (مدخل تطبيقي — حساسية مرتفعة): يوضح المنظور النسقي للعلاج الأسري ويميزه عن الإصلاح الأسري العرفي، مع إدراج حاجز أمان حاسم يمنع الجلسات المشتركة في حالات العنف أو التهديد أو الإكراه النشط.',
    editorialNoteEn:
      'Phase 27 authoring (applied entry — elevated sensitivity): explains systemic family therapy and distinguishes it from informal reconciliation, including a strict safety exclusion against conjoint sessions in active abuse, threat, or coercion.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والأسرية والشرعية والحقوقية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human family therapy, psychology, Sharia, and safeguarding reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية وحقوقية بشرية لضبط موانع الجلسات المشتركة في حالات العنف الأسري وحماية الأطفال والنساء',
      'مطابقة أرقام الصفحات الورقية لثلاثية جون بولبي (مصنَّفة قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Independent human clinical and safeguarding review of conjoint-session exclusions in domestic abuse and child protection',
      'Manual print-page verification for John Bowlby’s trilogy (partially verified reference)',
    ],
    sections: [
      {
        key: 'family_systems_perspective',
        headingAr: 'المنظور النسقي: قراءة الفرد داخل شبكة العلاقات',
        headingEn: 'The Systemic Lens: Understanding Distress Within Relationships',
        epistemicTag: 'P',
        bodyAr:
          'يتحوّل العلاج الأسري من السؤال الفردي الضيّق عن «ما خطب هذا الشخص؟» إلى السؤال النسقي الأوسع عن «كيف تتفاعل أدوار الأسرة وحدودها وأنماط تواصلها فتخفّف المعاناة أو تزيدها؟». وقد أسهم سلفادور مينوتشين في صياغة العلاج الأسري البنيوي في القرن العشرين، مبرزًا أهمية الأنظمة الفرعية داخل البيت مثل العلاقة الزوجية والوالدية والأخوية، وحدود القرب والخصوصية التي تحفظ التوازن دون ذوبان خانق أو قطيعة باردة.\n\nوتتكامل هذه الرؤية مع أبحاث جون بولبي في التعلق البشري التي أوضحت أن شعور الأمان العاطفي والاستجابة المتّزنة داخل الأسرة يشكّلان قاعدة استقرار للنمو والمرونة، بينما تغذّي دورات اللوم المتبادل أو التحالفات غير العادلة الضيق النفسي عند الكبار والصغار معًا.',
        bodyEn:
          'Family therapy shifts the lens from an isolated question—“What is wrong with this individual?”—to a systemic inquiry: “How do family roles, boundaries, and communication loops either cushion or intensify distress?” In the twentieth century, Salvador Minuchin pioneered Structural Family Therapy, highlighting subsystems (spousal, parental, sibling) and the health of boundaries—neither rigidly disengaged nor painfully enmeshed.\n\nThis relational frame intersects with John Bowlby’s attachment research, which demonstrated how emotional security and responsive caregiving nurture resilience across life, while chronic blaming cycles, role reversal, or covert alliances strain both children and adults.',
        citationIds: ['REF-P-020', 'REF-E-001'],
      },
      {
        key: 'family_methods_and_evidence',
        headingAr: 'المبادئ العملية والأدلة العلمية والانتقادات الثقافية',
        headingEn: 'General Principles, Evidence Limits, and Cultural Critiques',
        epistemicTag: 'P',
        bodyAr:
          'تشمل المبادئ العامة للعلاج الأسري رسم خريطة لأنماط التواصل الدائرية، ومساعدة الأعضاء على التعبير عن احتياجاتهم بلغة واضحة بدل الاتهامات المتكررة، وإعادة توزيع الحدود والمسؤوليات بما يناسب العمر والقدرة، وتدريب الوالدين على الاستجابة المتّسقة الداعمة. وتشير الممارسات القائمة على الدليل إلى فاعلية ملموسة للعلاج الأسري في عدد من مشكلات سلوك الأطفال والمراهقين، واضطرابات الأكل في الصغر، وتنظيم التعايش الأسري مع الأمراض النفسية أو الجسدية المزمنة، وفي بعض النزاعات الزوجية غير العنيفة.\n\nومع ذلك يواجه هذا المجال انتقادات منهجية مهمة: إذ تختلف نماذج القرب الأسري وحدود السلطة الأسرية اختلافًا معتبرًا بين الثقافات والمجتمعات، وقد يؤدي استيراد تعريفات غربية حرفية لـ«الاستقلال الفردي» إلى إساءة قراءة البرّ والتكافل الأسري الصحي. كما أن بعض المشكلات الفردية مثل الاكتئاب البيولوجي الحاد أو الفصام أو الإدمان المتقدّم لا تُفسَّر أبدًا بـ«خطأ الأسرة»، وتحميل الوالدين ذنبًا شاملًا ظلم علمي وأخلاقي يتعارض مع الإنصاف والرحمة.',
        bodyEn:
          'Core practices include mapping circular interaction patterns, replacing blame with clear requests, clarifying age-appropriate roles and boundaries, and strengthening consistent caregiving responses. Evidence-based reviews support family interventions for several adolescent behavioral difficulties, youth eating disorders, family coping around chronic psychiatric or medical illness, and non-violent relational distress.\n\nImportant critiques temper overclaiming. Concepts of closeness, deference, and autonomy vary across cultures; uncritically importing narrow Western norms can mislabel healthy filial duty or extended-family solidarity as “enmeshment.” Equally vital, severe depression, schizophrenia, or neurodevelopmental conditions are never simply “caused by the family.” Blaming parents globally for a relative’s illness is neither scientifically accurate nor morally fair.',
        citationIds: ['REF-P-020', 'REF-P-021'],
      },
      {
        key: 'family_safety_and_islah',
        headingAr: 'مانع الأمان الحاسم والتمييز عن الإصلاح العرفي',
        headingEn: 'Critical Safety Exclusion and Distinction from Informal Reconciliation',
        epistemicTag: 'Q',
        bodyAr:
          'يدعو القرآن الكريم إلى الإصلاح العادل بالمعروف والرحمة، كما يقرّر قاعدة ردّ المظالم وحماية الضعيف؛ فليس الإصلاح الأسري يعني الصمت عن الأذى أو الضغط على المظلوم للتنازل تحت شعار الحفاظ على صورة البيت. ومن أخطر الأخطاء السريرية والاجتماعية إقحام الضحية والمعتدي في جلسة أسرية أو زوجية مشتركة حين يوجد عنف جسدي نشط أو تهديد أو إكراه مالي أو تحكّم قسري، لأن الجلسة المشتركة قد تكشف مواطن ضعف الضحية وتضاعف خطر الانتقام.\n\nفي هذه الحالات يجب التوقف فورًا عن العلاج الأسري المشترك وتقديم مسار السلامة الفردي والحماية القانونية والاجتماعية والطبية أولًا. كما ينبغي التمييز بوضوح بين العلاج الأسري السريري الذي يجريه مختص مؤهَّل ضمن قواعد السرية والمساءلة، وبين الوساطة الاجتماعية أو التحكيم الشرعي اللذين يؤديان دورًا قيّمًا مختلفًا في سياقهما الصحيح.',
        bodyEn:
          'The Quran commends fair reconciliation, mercy, and the protection of rights—never silencing victims or pressuring the harmed party into surrender to preserve outward appearances. One of the gravest clinical and social errors is convening conjoint family or couples sessions when active physical violence, credible threat, coercion, or child abuse is present; joint sessions can expose disclosures and elevate retaliation risk.\n\nWhenever abuse or coercive control exists, conjoint therapy is contraindicated: individual safety planning, medical care, and legal or safeguarding channels must come first. Equally, clinical family therapy delivered by a licensed practitioner differs fundamentally from family mediation, elder arbitration, or religious counseling—each valuable only within its proper authority and competence.',
        bulletsAr: [
          'إجراء فحص مستقل وآمن للسلامة قبل أي جلسة مشتركة بين الزوجين أو أفراد الأسرة.',
          'حظر استخدام الجلسات الأسرية لتوزيع اللوم بالتساوي بين معتدٍ ومعتدى عليه.',
          'تكامل دعم الأسرة المريض مع الرعاية الطبية الفردية لا إحلاله محلها.',
        ],
        bulletsEn: [
          'Screening individually and privately for safety and coercion before convening joint sessions.',
          'Never treating an abuser and a victim as symmetrically responsible parties.',
          'Pairing family psychoeducation with—never substituting for—individual clinical or medical treatment.',
        ],
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'family_when_helpful',
        headingAr: 'متى يكون العلاج الأسري خيارًا ملائمًا ومتى يُؤجَّل؟',
        headingEn: 'When Family Therapy Fits and When Alternatives Come First',
        epistemicTag: 'P',
        bodyAr:
          'يغدو العلاج الأسري خيارًا مثمرًا عندما تتوافر درجة مقبولة من الأمان والاحترام المتبادل، وحين يدرك الأطراف أن المشكلة تتأثر بطريقة تواصلهم ويرغبون في التعاون. أما في حالات الخطر الفوري أو تعاطي المواد غير المعالَج أو الرفض التام لأي مشاركة من أحد الأطراف، فتُقدَّم أولًا التدخلات الفردية أو الطبية أو القانونية الحامية حتى تتوفر شروط عمل أسري آمن ومسؤول.',
        bodyEn:
          'Family therapy works best when baseline safety and mutual willingness to collaborate exist, enabling members to notice and shift unhelpful patterns together. In acute danger, active severe substance crisis, or outright refusal by key members, individual stabilization, medical care, or legal protection appropriately comes first.',
        citationIds: ['REF-P-020', 'REF-P-021'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يُعد العلاج الأسري مناسبًا عند وجود عنف منزلي أو تهديد؟',
        a: 'لا. الجلسات المشتركة ممنوعة مهنيًا أثناء العنف أو التهديد أو السيطرة القسرية لأنها قد تعرض الضحية لمزيد من الخطر. الأولوية المطلقة للحماية الفردية والتدخل الطبي والقانوني المختص.',
      },
      {
        q: 'هل يعني العلاج الأسري إلقاء اللوم على الوالدين في مرض الابن النفسي؟',
        a: 'لا. الاضطرابات النفسية تنشأ غالبًا من تفاعل عوامل حيوية ونفسية وبيئية معقدة؛ ويهدف العلاج الأسري إلى إشراك الأسرة كقوة داعمة ورحيمة لا كمتهم.',
      },
    ],
    faqsEn: [
      {
        q: 'Is conjoint family therapy appropriate during active domestic violence?',
        a: 'No. Joint sessions are clinically contraindicated during active abuse, threat, or coercive control because they can heighten risk to the vulnerable party. Individual safety and legal/medical protection come first.',
      },
      {
        q: 'Does family therapy blame parents for a child’s mental illness?',
        a: 'No. Mental health conditions arise from complex biological, psychological, and environmental factors; ethical family therapy engages relatives as caring allies rather than scapegoats.',
      },
    ],
    misconceptionsAr: [
      'الظن بأن حفظ تماسك الأسرة يبرر الصمت عن الإيذاء أو إجبار المظلوم على جلسات مصالحة غير آمنة.',
      'الخلط بين العلاج الأسري السريري وبين مجالس النصح العائلية أو التحكيم الشرعي المختص بالعقود والحقوق.',
    ],
    misconceptionsEn: [
      'Thinking family unity justifies concealing abuse or forcing victims into unsafe reconciliation meetings.',
      'Equating clinical family therapy with informal advice gatherings or formal religious-legal arbitration.',
    ],
    refIds: ['REF-P-020', 'REF-E-001', 'REF-P-021', 'REF-Q-001', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 5. M06.B02.C01.S01.A05 — العلاج بالقبول والالتزام
  // ---------------------------------------------------------------------------
  'M06.B02.C01.S01.A05': {
    articleId: 'M06.B02.C01.S01.A05',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-033', 'WRK-038', 'WRK-016'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة والعشرين (مدخل تطبيقي): يستعرض العلاج بالقبول والالتزام وأدلة فاعليته والجدل المنهجي حول تميّزه عن العلاج المعرفي السلوكي الكلاسيكي، ويضع فاصلًا واضحًا بين التقبل النفسي العلاجي وبين الرضا والصبر في المفهوم الإسلامي دون إسقاط قسري.',
    editorialNoteEn:
      'Phase 27 authoring (applied entry): reviews Acceptance and Commitment Therapy (ACT), its empirical status and methodological debates relative to traditional CBT, and draws clear boundaries between clinical acceptance and Islamic rida/patience without conflation.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical psychology, Sharia, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية بشرية لتدقيق أحدث المراجعات التلوية للمقارنة بين العلاج بالقبول والالتزام والعلاج المعرفي السلوكي',
      'مطابقة أرقام الصفحات الورقية لكتاب الموافقات للشاطبي (مصنَّف قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Independent human clinical review of recent meta-analytic comparisons between ACT and traditional CBT',
      'Manual print-page verification for al-Shatibi’s al-Muwafaqat (partially verified reference)',
    ],
    sections: [
      {
        key: 'act_origins_and_flexibility',
        headingAr: 'السياق التاريخي والمرونة النفسية ومحاور النموذج الستة',
        headingEn: 'Contextual Origins and the Six Processes of Psychological Flexibility',
        epistemicTag: 'P',
        bodyAr:
          'تطوّر العلاج بالقبول والالتزام في أواخر القرن العشرين وبدايات القرن الحادي والعشرين ضمن ما يُعرَف بعلم السلوك السياقي أو الموجة الثالثة من العلاجات السلوكية المعرفية، على يد ستيفن هايز وكيرك ستروزال وكيلي ويلسون. وبدل أن يضع إزالة كل شعور مؤلم أو فكرة مزعجة شرطًا مسبقًا لبدء الحياة الكريمة، يركّز النموذج على بناء «المرونة النفسية»، أي قدرة الإنسان على التواجد الواعي مع ما يختبره من ألم لا يملك تغييره لحظيًا، والتحرّك في الوقت ذاته نحو سلوكيات منسجمة مع قيمه المختارة.\n\nيُقدَّم هذا الإطار عادةً عبر ست عمليات متداخلة: التقبل الواعي للخبرة الداخلية المؤلمة بدل الصراع المرهق معها، وفصل الذات عن حرفية الأفكار المزعجة حتى لا تبدو كل فكرة أمرًا واجب التنفيذ، والحضور في اللحظة الراهنة، وملاحظة الذات كسياق يتسع للخبرات المتغيّرة، واستجلاء القيم الجوهرية، والالتزام بالفعل العملي المتدرج نحوها.',
        bodyEn:
          'Acceptance and Commitment Therapy (ACT) developed within contextual behavioral science—often grouped among third-wave cognitive-behavioral therapies—through the work of Steven C. Hayes, Kirk D. Strosahl, and Kelly G. Wilson. Rather than making the elimination of every painful thought or emotion a precondition for meaningful living, ACT cultivates psychological flexibility: the capacity to remain open to unavoidable inner discomfort while choosing actions guided by deeply held values.\n\nIts clinical model organizes six interrelated processes: acceptance of painful inner experiences rather than chronic experiential avoidance, cognitive defusion (seeing thoughts as mental events rather than absolute commands), contact with the present moment, self-as-context, values clarification, and committed action toward those values.',
        citationIds: ['REF-P-018'],
      },
      {
        key: 'act_evidence_and_debates',
        headingAr: 'قوة الدليل والانتقادات المنهجية وحدود التطبيق',
        headingEn: 'Evidence Base, Methodological Debates, and Limitations',
        epistemicTag: 'P',
        bodyAr:
          'تشير الدراسات المحكمة إلى نتائج مشجعة للعلاج بالقبول والالتزام في التعامل مع الألم المزمن، وبعض حالات القلق والاكتئاب، وضغوط التكيّف مع الأمراض الجسدية المستمرّة، وتحسين نوعية الحياة حتى حين لا تزول الأعراض بالكامل. كما يُقارَن بانتظام مع العلاج المعرفي السلوكي الكلاسيكي الذي توثق مراجعاته التلوية قاعدة أدلة تاريخية أوسع في كثير من الاضطرابات.\n\nوتحافظ فلسفة العلم المنهجية على قراءة نقدية متأنّية لادعاءات الحداثة في هذا المنهج: فقد نبّه عدد من الباحثين إلى أن كثيرًا من آلياته تتقاطع بالفعل مع التعريض والتفعيل السلوكي الكلاسيكي، وأن بعض مصطلحاته المجردة أو استعاراته قد تبدو غامضة لبعض المراجعين إذا لم يُبسَّط عرضها أو لم يُراعَ مستواهم الثقافي. كما لا يعني «تقبل الألم الداخلي» بأي حال قبول الظلم أو إهمال العلاج الطبي للألم الجسدي القابل للمعالجة أو الأعراض الذهانية والحادة.',
        bodyEn:
          'Controlled research shows encouraging outcomes for ACT across chronic pain, stress adjustment, several anxiety and depressive presentations, and living meaningfully alongside persistent illness—especially where full symptom eradication is unrealistic. At the same time, meta-analytic reviews still record a broader historical trial base for traditional CBT across many specific diagnoses.\n\nSound philosophy of science keeps claims proportionate. Researchers continue debating how sharply ACT’s active ingredients differ from classical exposure, behavioral activation, and alliance factors; clinicians also note that abstract metaphors can feel confusing without clear cultural adaptation. Crucially, psychological acceptance of inner discomfort never means tolerating abuse, skipping medical investigation for treatable pain, or withholding psychiatric care in acute illness.',
        citationIds: ['REF-P-018', 'REF-P-024', 'REF-P-009'],
      },
      {
        key: 'act_vs_islamic_rida',
        headingAr: 'الفصل الدقيق بين التقبل العلاجي وبين الرضا والصبر والمقاصد الشرعية',
        headingEn: 'Distinguishing Clinical Acceptance from Islamic Rida and Patience',
        epistemicTag: 'T',
        bodyAr:
          'يتشابه لفظ «القبول» و«القيم» في الظاهر مع مفاهيم الرضا والصبر والنية الصالحة في التراث الإسلامي، لكن الأمانة المنهجية تمنع المساواة الحرفية بينهما. فالتقبل في هذا العلاج مهارة نفسية سريرية لتقليل المقاومة غير المجدية مع المشاعر والخواطر المزعجة حتى لا تستهلك طاقة الإنسان؛ بينما الرضا في التصور الإسلامي مقام قلبي تعبدي متصل بالله وحكمته وقدره، وتخضع القيم فيه لمرجعية شرعية وأخلاقية ثابتة، لا لمجرد التفضيل الشخصي المطلق.\n\nكما يتقاطع اختيار الفعل المنسجم مع المقاصد الكبرى—كما بحثها الشاطبي في حفظ الضرورات والمآلات—مع فكرة السلوك المرتبط بالقيمة، لكن دون أن يُحوِّل الدين إلى أداة نفسية أو أن يفرض على المريض غير المتدين لغة وعظية. وقد بيّنت أبحاث العلاج النفسي التكاملي الإسلامي أن الحوار الأمين بين المدرستين يفيد المريض المسلم حين يُوضِّح نقاط التلاقي ونقاط الاختلاف بصفاء، ويعينه على الأخذ بالأسباب الطبية والنفسية والروحية كلٍّ في موضعه.',
        bodyEn:
          'Surface terminology like “acceptance” and “values” can tempt hasty equation with Islamic *rida* (contentment), *sabr* (patience), and righteous intention. Intellectual rigor preserves clear boundaries: clinical acceptance in ACT is a psychological skill reducing futile struggle against internal sensations and thoughts so action stays possible, whereas Islamic *rida* is a devotional posture of the heart rooted in trust in God and His wisdom. Likewise, in Islamic ethics, ultimate values are anchored in revelation and higher moral objectives (*maqasid*)—as analyzed by al-Shatibi in weighing ends and consequences—not solely in subjective personal preference.\n\nContemporary Islamically integrated psychotherapy models transparent dialogue rather than conflation: acknowledging where skills resonate while honoring distinct foundations, so faith is never flattened into a wellness tool and clinical treatment is never replaced by moralizing.',
        bulletsAr: [
          'التقبل العلاجي يُوجَّه نحو الخبرة الداخلية غير المتحكَّم فيها لحظيًا، لا نحو الاستسلام للظلم أو ترك التداوي.',
          'تحديد القيم الشخصية في الجلسة العلاجية يحتاج اتساقًا مع العدل وحقوق الآخرين ولا يبرّر الأذى.',
          'تُحفَظ الخصوصية الإيمانية للرضا والصبر بوصفهما مقامين عباديين مستقلين عن البروتوكول النفسي.',
        ],
        bulletsEn: [
          'Clinical acceptance targets uncontrollable inner experiences, never resignation to injustice or untreated illness.',
          'Personal values in therapy must respect justice and others’ rights rather than excusing harm.',
          'Islamic rida and patience retain their distinct spiritual dignity rather than being merged into a clinical brand.',
        ],
        citationIds: ['REF-P-018', 'REF-P-008', 'REF-T-009'],
      },
      {
        key: 'act_suitable_populations',
        headingAr: 'متى يُفيد ومتى يلزم دعم إضافي؟',
        headingEn: 'When ACT Helps and When Additional Care Is Needed',
        epistemicTag: 'P',
        bodyAr:
          'يكون العلاج بالقبول والالتزام ملائمًا خصوصًا للأشخاص الذين يعانون صراعًا مستنزفًا مع الأفكار المزعجة أو الخسارة أو المرض الجسدي المزمن ويبحثون عن استعادة الفعل الهادف مع وجود الألم. أما عند وجود أزمة أمان حادة أو تدهور ذهاني أو احتياج إلى ضبط دوائي أو حماية اجتماعية، فتُقدَّم الرعاية الطبية والوقائية العاجلة بوصفها أولوية لا بديل عنها.',
        bodyEn:
          'ACT can be especially fitting for people exhausted by struggling against persistent thoughts, grief, or chronic physical conditions who want to resume purposeful living alongside discomfort. During acute safety crises, psychosis, severe mania, or urgent medical need, immediate clinical, pharmacologic, or protective intervention remains non-negotiable.',
        citationIds: ['REF-P-018', 'REF-P-009'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يعني التقبّل في هذا العلاج الاستسلام للمرض أو التنازل عن العلاج الطبي؟',
        a: 'لا على الإطلاق. التقبل يخصّ المشاعر والخواطر المزعجة التي لا يختفي أثرها بالإنكار الفوري، أما المرض القابل للتداوي أو الظلم الواقعي فيتطلبان أخذًا جادًا بالأسباب الطبية والعملية.',
      },
      {
        q: 'هل يُغني العلاج بالقبول والالتزام عن العلاج المعرفي السلوكي الكلاسيكي؟',
        a: 'لا. يرى كثير من الباحثين أنهما مقاربتان متكاملتان ضمن الأسرة السلوكية المعرفية، ويُختار الأنسب بحسب طبيعة المشكلة وتفضيل المريض وتوفّر المختص المؤهَّل.',
      },
    ],
    faqsEn: [
      {
        q: 'Does acceptance in ACT mean giving up on medical treatment or accepting injustice?',
        a: 'Not at all. Acceptance addresses futile fighting against immediate internal sensations and thoughts; treatable illness and real-world harm call for active medical, practical, and protective steps.',
      },
      {
        q: 'Does ACT replace traditional CBT?',
        a: 'No. Clinicians generally view them as related approaches within the broader cognitive-behavioral family, choosing whichever best fits the clinical presentation, evidence base, and patient preference.',
      },
    ],
    misconceptionsAr: [
      'مساواة التقبل النفسي العلاجي بالرضا التعبدي في الإسلام مساواة حرفية تلغي الفارق المعرفي بين المجالين.',
      'توظيف فكرة القيم لتبرير قرارات أنانية أو التخلّي عن الالتزامات العادلة نحو الأسرة والمجتمع.',
    ],
    misconceptionsEn: [
      'Treating psychological acceptance as identical to devotional Islamic rida, erasing key epistemic differences.',
      'Using “personal values” rhetoric to excuse harmful selfishness or neglect of fair duties toward others.',
    ],
    refIds: ['REF-P-018', 'REF-P-024', 'REF-P-008', 'REF-P-009', 'REF-T-009'],
  },

  // ---------------------------------------------------------------------------
  // 6. M06.B02.C01.S01.A06 — العلاج المتمركز حول الشخص
  // ---------------------------------------------------------------------------
  'M06.B02.C01.S01.A06': {
    articleId: 'M06.B02.C01.S01.A06',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-028', 'WRK-037', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة والعشرين (مدخل تطبيقي): يعرض العلاج المتمركز حول الشخص وقيمه الإنسانية في التعاطف والأصالة والقبول غير المشروط، ويوازن بين أثره الإيجابي في العلاقة العلاجية وبين حدوده العلمية ونقده الفلسفي للفردانية المطلقة.',
    editorialNoteEn:
      'Phase 27 authoring (applied entry): reviews Person-Centered Therapy—its humanistic value in empathy, congruence, and unconditional positive regard—balanced with its empirical limits and a careful critique of unchecked individualism.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية السريرية والفلسفية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical psychology, philosophical, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة سريرية وفلسفية بشرية لتدقيق نطاق فاعلية العلاج المتمركز حول الشخص مقابل الاضطرابات الحادة',
      'مطابقة أرقام الصفحات الورقية لكتاب كارل روجرز (مصنَّف قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Independent human clinical and philosophical review of person-centered efficacy boundaries',
      'Manual print-page verification for Carl Rogers (partially verified reference)',
    ],
    sections: [
      {
        key: 'person_centered_origins',
        headingAr: 'النشأة الإنسانية والظروف الثلاثة للنمو النفسي',
        headingEn: 'Humanistic Origins and the Three Core Conditions',
        epistemicTag: 'P',
        bodyAr:
          'تبلور العلاج المتمركز حول الشخص في منتصف القرن العشرين على يد عالم النفس الأمريكي كارل روجرز بوصفه استجابةً إنسانيةً للمدارس التي رأى أنها إما تختزل الإنسان في دوافع صراعية قاتمة أو تحوّله إلى مجرد استجابات آلية. وقد سجّل مؤرخو علم النفس الحديث الأثر البالغ الذي تركته هذه المدرسة في أخلاقيات الإرشاد والطب النفسي؛ إذ نقلت المريض من خانة «الحالة الصامتة» التي تتلقّى التفسير من فوق، إلى خانة الإنسان ذي الكرامة القادر على الفهم والنمو في مناخ آمن.\n\nوتقوم ركائزها الثلاثة على الأصالة والصدق الإنساني لدى المعالج بدل التظاهر البارد، والفهم التعاطفي العميق لعالم المراجع كما يراه هو، والاعتبار الإيجابي غير المشروط الذي يحفظ كرامة الإنسان وقيمته بوصفه إنسانًا رغم أخطائه وصعوباته.',
        bodyEn:
          'Person-Centered Therapy emerged in the mid-twentieth century through Carl Rogers as a humanistic alternative to traditions he viewed as overly deterministic—whether reducing people to unconscious conflicts or mechanical conditioning. Histories of modern psychology note its lasting impact on counseling ethics: shifting the person from a passive “case” receiving authoritative interpretations to a dignified subject capable of insight within a safe relational climate.\n\nIts model centers on three therapist attitudes: congruence (authentic, non-defensive presence), accurate empathic understanding of the client’s lived world, and unconditional positive regard—honoring the client’s inherent human worth without making dignity conditional on flawless performance.',
        citationIds: ['REF-P-016', 'REF-P-007'],
      },
      {
        key: 'person_centered_evidence_and_critique',
        headingAr: 'الأثر العلاجي والأدلة البحثية والانتقادات العلمية والفلسفية',
        headingEn: 'Therapeutic Value, Evidence Boundaries, and Philosophical Critiques',
        epistemicTag: 'P',
        bodyAr:
          'تُبرهن المراجعات القائمة على الدليل على أن الدفء الإنساني والإصغاء الصادق وبناء الثقة عناصر أساسية ترفع جودة الاستمرار في العلاج وتُفيد بصورة خاصة في الإرشاد العام وضغوط الحياة ومشكلات تقدير الذات والفقد والعلاقات. بل إن كثيرًا من المدارس المعرفية والسلوكية والنسقية المعاصرة تبنّت هذه المناخات التواصلية كأرضية لا غنى عنها لنجاح أي خطة تقنية.\n\nغير أن الانتقادات السريرية تؤكّد أن هذه الظروف الثلاثة، رغم ضرورتها، ليست كافية وحدها لمعالجة كل اضطراب: فحالات الوسواس القهري المتوسّط أو الشديد أو الرهاب الحاد أو ثنائي القطب أو الذهان أو الأزمات الانتحارية تحتاج غالبًا إلى تدخلات موجَّهة أو دوائية أو وقائية صريحة لا يقدّمها الإصغاء غير الموجَّه وحده. كما يطرح التقييم الفلسفي والإسلامي نقدًا رصينًا للنزعة الفردانية المطلقة التي قد تلمح أحيانًا إلى أن «الخير المطلق» يُستنبط من الشعور الذاتي وحده دون ضابط أخلاقي أو مسؤولية تجاه الحق والعدل وحقوق الآخرين.',
        bodyEn:
          'Evidence-based practice research confirms that warmth, empathic listening, and respectful alliance foster engagement and benefit counseling contexts involving grief, adjustment, self-worth struggles, and relational distress. Many CBT, behavioral, and systemic clinicians now integrate these relational foundations as indispensable conditions for technical interventions to work.\n\nYet clinical evidence also sets honest boundaries: relational warmth alone rarely resolves moderate-to-severe OCD, specific phobias, bipolar mania, psychosis, or acute suicidal risk, where targeted protocols, medical care, or safety planning are essential. Philosophically, both secular and Islamic critiques question unchecked individualism—warning against assuming that subjective feeling alone defines moral truth apart from justice, accountability, and duties toward others.',
        bulletsAr: [
          'الفصل الواضح بين قبول الإنسان واحترام كرامته وبين الموافقة الأخلاقية على سلوكه المؤذي.',
          'الإفادة من مهارات الإصغاء غير المشروط كبوابة ثقة داخل العيادة والبيت، دون إلغاء النصح الصادق عند الحاجة.',
          'إضافة مسار تدخّل منظَّم أو تقييم طبي كلما لم يكفِ الاستكشاف الحر لتحقيق التحسّن والأمان.',
        ],
        bulletsEn: [
          'Separating unconditional respect for human dignity from moral endorsement of harmful behavior.',
          'Applying empathic listening as a foundation of trust without abandoning honest guidance when warranted.',
          'Adding structured protocols or medical evaluation whenever open exploration alone does not yield safety or improvement.',
        ],
        citationIds: ['REF-P-016', 'REF-P-021', 'REF-P-008'],
      },
      {
        key: 'person_centered_dignity_frame',
        headingAr: 'احترام الكرامة في التصور الإنساني دون ذوبان القيم',
        headingEn: 'Dignity Without Moral Relativism',
        epistemicTag: 'I',
        bodyAr:
          'تتلاقى القيمة الإنسانية للرفق والستر وإعطاء المريض مساحة آمنة للكلام مع أصول الكرامة الإنسانية والرحمة، لكنها لا تستلزم تبنّي نسبية أخلاقية تساوي بين الأذى والإحسان. ففي الإطار التحريري السليم، يظل المعالج أمينًا لا يفرض وصاية على ضمير المريض ولا يحتقره، وفي الوقت نفسه لا يجمّل سلوكًا يلحق الضرر بنفسه أو بمن حوله.',
        bodyEn:
          'Offering a patient a gentle, dignified, confidential space to speak aligns naturally with universal human dignity and mercy—without requiring moral relativism. Ethical care rejects both authoritarian contempt and uncritical affirmation of conduct that harms the client or others.',
        citationIds: ['REF-P-008', 'REF-I-001'],
      },
      {
        key: 'person_centered_who_fits',
        headingAr: 'الفئات الأنسب والحدود الواجب احترامها',
        headingEn: 'Who Benefits Most and When More Structured Care Applies',
        epistemicTag: 'P',
        bodyAr:
          'يناسب هذا المنهج خصوصًا الأفراد القادرين على التأمل الذاتي ممن يمرون بمرحلة حيرة أو انتقال حياتي أو شعور بالعزلة والانفصال عن مشاعرهم، ويبحثون عن علاقة إرشادية آمنة تعينهم على ترتيب أولوياتهم. أما من يعانون أعراضًا جسدية أو سريرية شديدة تعوق الأداء اليومي، فيحتاجون إلى دمج صريح مع التقييم الطبي أو العلاجات الموجَّهة المدعومة بأدلة أقوى لتلك الحالة.',
        bodyEn:
          'Person-centered counseling suits reflective individuals facing life transitions, loneliness, emotional disconnection, or mild adjustment strain who benefit from a trustworthy relational space. When severe clinical or physical symptoms impair daily functioning, combining care with medical assessment or more targeted evidence-supported modalities becomes necessary.',
        citationIds: ['REF-P-016', 'REF-P-021'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يعني الاحترام غير المشروط قبول الأخطاء والمظالم دون إنكار؟',
        a: 'لا. يعني صيانة كرامة الشخص وحقه في الإصغاء الآمن، مع التمييز الصريح بين قيمة الإنسان وبين خطأ الفعل أو ضرر السلوك.',
      },
      {
        q: 'هل يصلح العلاج المتمركز حول الشخص وحده لكل اضطراب نفسي؟',
        a: 'لا. رغم قيمته الكبيرة في بناء الثقة والإرشاد، تتطلب الاضطرابات الشديدة أو ذات البروتوكولات المحدَّدة مثل الوسواس الشديد أو الذهان أو ثنائي القطب تدخلًا موجَّهًا أو دوائيًا أو حمائيًا مناسبًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Does unconditional positive regard mean approving of harmful actions?',
        a: 'No. It means honoring the person’s basic human dignity and right to safe listening while keeping clear distinction between the worth of the person and the harm of a behavior.',
      },
      {
        q: 'Is person-centered therapy sufficient on its own for every disorder?',
        a: 'No. Although foundational for trust and counseling, severe disorders or conditions with targeted protocols—such as severe OCD, psychosis, or bipolar disorder—typically require structured therapy, medication, or crisis care.',
      },
    ],
    misconceptionsAr: [
      'الظن بأن المعالج المتمركز حول الشخص لا يفعل شيئًا سوى هزّ الرأس وترديد كلمات المريض.',
      'تبنّي فكرة أن «الشعور الداخلي» هو الحكم المطلق في الصواب والخطأ الأخلاقي بمعزل عن الحق والعدل.',
    ],
    misconceptionsEn: [
      'Thinking person-centered therapy consists merely of nodding passively and parroting sentences.',
      'Assuming subjective inner feeling alone determines moral right and wrong apart from justice and truth.',
    ],
    refIds: ['REF-P-016', 'REF-P-007', 'REF-P-021', 'REF-P-008', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 7. M06.B02.C01.S01.A07 — العلاج النفسي الحديث ومراجعة أدلته
  // ---------------------------------------------------------------------------
  'M06.B02.C01.S01.A07': {
    articleId: 'M06.B02.C01.S01.A07',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-036', 'WRK-038'],
    editorialNoteAr:
      'تأليف ضمن المرحلة السابعة والعشرين (مدخل مرجعي/تطبيقي — حساسية مرتفعة): يقدّم القواعد المنهجية لتقييم المدارس والتقنيات العلاجية الحديثة، والتمييز بين الممارسة القائمة على الدليل وبين التسويق والتجارب الفردية غير المثبتة.',
    editorialNoteEn:
      'Phase 27 authoring (applied/reference synthesis — elevated sensitivity): sets out rigorous methodological rules for evaluating modern psychotherapy claims and separating evidence-based practice from commercial fads or anecdotal promises.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة المنهجية والنفسية السريرية والطبية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human methodological, clinical psychology, medical, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة أكاديمية وسريرية بشرية مستقلة لتحديث أطر تقييم الأدلة ومقارنتها بمعايير الهيئات الصحية الدولية عند الإصدارات اللاحقة',
      'التأكد من خلو العرض العام من أي إيحاء بمساواة قوة الدليل بين جميع المدارس العلاجية',
    ],
    openVerificationItemsEn: [
      'Independent human academic and clinical review aligning evidence-grading notes with updated international guidelines',
      'Ongoing editorial check ensuring therapy modalities are never presented as equal in empirical strength',
    ],
    sections: [
      {
        key: 'evidence_based_practice_triad',
        headingAr: 'معنى الممارسة القائمة على الدليل وهَرَم البراهين العلمية',
        headingEn: 'What Evidence-Based Practice Means and the Hierarchy of Evidence',
        epistemicTag: 'P',
        bodyAr:
          'لا يعني وصف علاج نفسي بأنه «قائم على الدليل» أن كل مريض سيتعافى به حتمًا، ولا أنه يخلو من النقاش العلمي. وقد حدّد فريق العمل الرئاسي لجمعية علم النفس الأمريكية ثلاثة أركان متكاملة للممارسة المهنية الرشيدة: أفضل الأدلة البحثية المتاحة، والخبرة السريرية المتخصِّصة في التشخيص وتنفيذ التدخل، وخصائص المريض وقيمه الثقافية والدينية وسياقه وتفضيلاته المشروعة.\n\nوفي سلم مناهج البحث في العلوم السلوكية، لا تتساوى الشهادة الفردية المنقولة على منصات التواصل مع التجارب العشوائية المحكمة أو المراجعات المنهجية والتحليلات التلوية التي تفحص مجموع الدراسات ومواطن التحيز وتضارب المصالح. وقد أرست المعايير التي اقترحها تشامبليس وهولون أسسًا واضحة للتفريق بين علاجات مدعومة جيدًا عبر فرق بحث مستقلة، وتدخلات واعدة قيد الدراسة، وممارسات لم تثبت فاعليتها أو ظهر ضررها.',
        bodyEn:
          'Calling a psychotherapy “evidence-based” never means guaranteed recovery for every patient or freedom from scientific debate. The APA Presidential Task Force on Evidence-Based Practice defines sound care as the integration of three pillars: the best available research evidence, clinical expertise in formulation and delivery, and the patient’s characteristics, cultural and faith values, context, and preferences.\n\nWithin behavioral research methodology, an enthusiastic anecdote or influencer testimonial carries far less epistemic weight than randomized controlled trials, systematic reviews, and meta-analyses scrutinized for bias, sample limits, and replication. Landmark criteria articulated by Chambless and Hollon helped distinguish well-established therapies supported across independent teams from promising approaches under study and unproven or harmful techniques.',
        citationIds: ['REF-P-021', 'REF-P-022', 'REF-P-006'],
      },
      {
        key: 'common_factors_and_limits',
        headingAr: 'العوامل المشتركة مقابل التقنيات الخاصة وحدود القابلية للقياس',
        headingEn: 'Common Factors vs. Specific Protocols and Limits of Measurement',
        epistemicTag: 'P',
        bodyAr:
          'من أدق المسائل العلمية التي تكشف تواضع الباحثين أمام تعقيد الإنسان التمييز بين «التقنية الخاصة» لكل مدرسة وبين «العوامل العلاجية المشتركة» مثل التحالف الدافئ والشعور بالأمل والانتظام في الجلسات ووجود هدف مفهوم. وتبيّن المراجعات التلوية الواسعة—بما فيها مراجعة هوفمان وزملائه للعلاج المعرفي السلوكي—أن الأدلة قد تكون قوية جدًا لحالات محدَّدة وأقل حسمًا في أخرى، وأن انحياز النشر للنتائج الإيجابية وصغر بعض العينات يوجبان قراءة الأرقام بعين فاحصة.\n\nوتذكّرنا فلسفة العلم بأن قابلية التكرار والتصحيح الذاتي هما معيار المصداقية الحقيقي؛ فالعلم الرصين لا يدّعي امتلاك الحقيقة النهائية المغلقة، بل يعدّل فرضياته عند ظهور بيانات أقوى، ويعترف بالفرق بين العلاج النفسي والعلاج الدوائي والإرشاد العام والدعم الأسري والممارسة الروحية بدل دمج الجميع في شعار واحد مبهم.',
        bodyEn:
          'One of the most honest debates in psychotherapy research distinguishes specific school techniques from “common factors” shared across good care—empathic alliance, credible rationale, realistic hope, and consistent attendance. Broad meta-analytic reviews, including Hofmann and colleagues’ survey of CBT meta-analyses, show robust support for several conditions alongside smaller or more uncertain findings for others, reminding readers to watch for publication bias, small samples, and researcher allegiance.\n\nPhilosophy of science reinforces that credibility lies in testability, replication, and willingness to revise claims when stronger data appear. Mature scholarship refuses to treat all schools as equally proven—or to blur talk therapy, psychiatric medication, life counseling, family support, and spiritual practice into one vague label.',
        citationIds: ['REF-P-024', 'REF-P-009', 'REF-P-006'],
      },
      {
        key: 'spotting_unproven_techniques',
        headingAr: 'قواعد التمييز بين التدخل المحكم والتقنيات التجارية غير المثبتة',
        headingEn: 'Distinguishing Rigorous Care from Unproven Commercial Techniques',
        epistemicTag: 'I',
        bodyAr:
          'تتكاثر في الفضاء الرقمي مسمّيات لامعة لدورات وتقنيات تدّعي «مسح الصدمة في جلسة واحدة» أو «إعادة برمجة العقل الباطن نهائيًا» أو «الشفاء من الاكتئاب بلا طبيب ولا دواء». ويمكّن الوعي المنهجي القارئ من اكتشاف المؤشرات التحذيرية مبكرًا وحماية ماله وصحته وكرامته من الاستغلال: فالعلاج المهني المحكم يقدّم توصيفًا صريحًا للتخصص والترخيص، ويفصح عن حدود الفاعلية والبدائل والمخاطر، ولا يرهن شفاء المريض بالكتمان أو بالتعلّق الشخصي بالمعالج أو بعزل المريض عن أسرته وطبيبه.',
        bodyEn:
          'Digital marketplaces routinely promote flashy techniques claiming to “erase trauma in one session,” “permanently reprogram the subconscious,” or “cure depression without doctors or medication.” Clear methodological literacy protects patients’ health, finances, and dignity. Legitimate practitioners disclose qualifications and licensing, explain expected benefits alongside limits and alternatives, welcome questions, and never bind healing to secrecy, personal dependency, or isolation from family and physicians.',
        bulletsAr: [
          'السؤال عن الدليل البحثي المحدَّد للحالة نفسها لا الاكتفاء بشهادات تسويقية فردية.',
          'التحذير الفوري من أي مدّعٍ يعد بشفاء مضمون أو يأمر بإيقاف الدواء الطبي الموصوف دون طبيب.',
          'التثبّت من الترخيص المهني ومبادئ السرية والموافقة المستنيرة وخطة المراجعة الزمنية.',
          'احترام الممارسات الإيمانية والدعم الاجتماعي بوصفهما معينين أصيلين لا بديلين عن التقييم السريري عند الحاجة.',
        ],
        bulletsEn: [
          'Asking what specific evidence supports a method for the exact concern, rather than relying on testimonials.',
          'Treating guaranteed-cure slogans or orders to stop prescribed medication without a physician as urgent red flags.',
          'Verifying licensing, confidentiality, informed consent, and transparent review timelines.',
          'Honoring faith practices and social support as vital resources without misusing them to replace clinical care.',
        ],
        citationIds: ['REF-P-021', 'REF-P-022', 'REF-I-001'],
      },
      {
        key: 'patient_questions_checklist',
        headingAr: 'أسئلة حقّ المريض قبل بدء أي مسار علاجي',
        headingEn: 'Practical Questions Every Patient Has a Right to Ask',
        epistemicTag: 'I',
        bodyAr:
          'من صميم كرامة الإنسان أن يملك وعيًا واضحًا قبل التزامه بجلسات علاجية أو مالية. يحق لكل مراجع أن يسأل المختص بهدوء: ما طبيعة مؤهلاتك وترخيصك؟ وما التفسير الأرجح لحالتي وهل تحتاج أولًا إلى فحص طبي أو دوائي؟ ما الدليل العلمي على الأسلوب المقترح وما بدائله؟ وكيف نقيس التحسّن أو نعدّل الخطة إن لم يظهر تقدّم بعد مدة معقولة؟ فالإجابة الواضحة المتواضعة علامة مهنية مطمئنة، بينما يثير التهرّب أو الوعود المطلقة القلق المشروع.',
        bodyEn:
          'Patient dignity includes informed participation before committing time, trust, or money. Every client has the right to ask calmly: What are your credentials and license? Could a medical condition explain these symptoms or require physician input? What evidence supports the proposed approach and what alternatives exist? How will we evaluate progress or adjust course if improvement stalls? Honest, humble answers signal ethical competence; evasion or grandiose guarantees justify seeking a second opinion.',
        citationIds: ['REF-P-021', 'REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل جميع المدارس العلاجية متساوية في قوة الدليل العلمي؟',
        a: 'لا. تتفاوت المدارس تفاوتًا واضحًا بحسب نوع الاضطراب وحجم الدراسات المستقلة وجودة التصميم البحثي. كما أن وجود دليل قوي لمدرسة ما لا يعني تفوقها المطلق في كل حالة إنسانية.',
      },
      {
        q: 'هل تعني قلّة الأبحاث حول تقنية جديدة أنها ضارّة بالضرورة؟',
        a: 'ليس بالضرورة؛ فقد تكون واعدة وتحتاج مزيدًا من الاختبار المستقل. غير أن الأمانة المهنية تمنع تقديمها كبديل مضمون عن العلاجات التي ثبتت فاعليتها وسلامتها.',
      },
    ],
    faqsEn: [
      {
        q: 'Are all psychotherapy schools equal in scientific evidence strength?',
        a: 'No. Evidence varies considerably by condition, research volume, study quality, and independent replication—and even strong evidence for one modality does not make it universally best for every person.',
      },
      {
        q: 'Does limited research on a new method automatically prove it is harmful?',
        a: 'Not necessarily; some approaches are simply early in testing. Honesty requires labeling them preliminary rather than promoting them ahead of better-supported, safety-checked options.',
      },
    ],
    misconceptionsAr: [
      'الاعتماد على كثرة المتابعين أو القصص المؤثرة في منصات التواصل بوصفها دليلًا علميًا على فاعلية تقنية علاجية.',
      'الخلط بين النقد العلمي المنهجي للعلاجات غير المثبتة وبين رفض العلاج النفسي أو الطبي عمومًا.',
    ],
    misconceptionsEn: [
      'Treating social-media follower counts or emotional testimonials as scientific proof of clinical efficacy.',
      'Confusing rigorous critique of unproven fads with rejecting legitimate psychotherapy or medicine.',
    ],
    refIds: ['REF-P-021', 'REF-P-022', 'REF-P-024', 'REF-P-006', 'REF-P-009', 'REF-I-001'],
  },
};
