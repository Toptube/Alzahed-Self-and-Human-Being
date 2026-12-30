import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M06.B04 (Part B: A05–A08)
 * Psychiatry, Medication & Follow-Up, Referral Standards, Limits of Non-Specialist Help.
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

export const REAUTHORED_V41_M06_B04_B: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M06.B04.C01.S01.A05': {
    articleId: 'M06.B04.C01.S01.A05',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يصحح الوصمة والخوف الشعبي المحيطين بالطب النفسي ويبيّن دوره الطبي التشخيصي والدوائي المكمّل للعلاج النفسي.',
      importanceEn: 'Dispels stigma surrounding psychiatry and clarifies its diagnostic and medical role alongside psychotherapy.',
      scopeAr: 'مهام الطبيب النفسي، الفحوص العضوية، الفرق عن المعالج النفسي، الأمان الدوائي، ومتى يكون التوجه للطبيب واجبًا.',
      scopeEn: 'Scope of psychiatric physicians, medical rule-outs, differences from non-physician therapists, and urgent care thresholds.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل طبي توعوي حساس لحماية المرضى من تأخير التشخيص الصحيح.',
      sizeRationaleEn: 'Sensitive medical literacy subtopic guiding timely specialist assessment.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'role_of_psychiatry',
        headingAr: 'الطب النفسي فرع طبي متخصص يجمع بين علوم الدماغ والإنسان',
        headingEn: 'Psychiatry as a Medical Specialty Serving Mind and Body Together',
        epistemicTag: 'P',
        bodyAr:
          'الطب النفسي تخصص طبي كامل يدرسه الأطباء بعد نيل درجة الطب العام والتدريب السريري المتخصص في تشخيص وعلاج الاضطرابات النفسية والعصبية والسلوكية. ويتميز الطبيب النفسي بقدرته على قراءة التفاعل الدقيق بين الصحة الجسدية والوظائف الدماغية والحالة النفسية والظروف الاجتماعية، مما يتيح له استبعاد الأمراض العضوية المقلِّدة ووصف الأدوية عند الحاجة وإدارة الحالات الحادة أو المعقدة.\n\nولا تعني زيارة الطبيب النفسي وصمة أو جنونًا ولا إلغاءً لإرادة الإنسان، بل تمثل ممارسة طبية راشدة تحمي الدماغ والصحة كما يحمي طبيب القلب أو الأعصاب بقية أعضاء الجسد.',
        bodyEn:
          'Psychiatry is a full medical specialty completed by physicians after general medical school and structured residency training in diagnosing and treating mental, emotional, and neurobehavioral disorders. Psychiatrists bring unique capacity to weigh interplay across bodily health, brain chemistry, lived stress, and social context—ruling out medical mimics, prescribing safely when warranted, and managing acute or complex illness.\n\nSeeing a psychiatrist carries no shame and cancels out no personal agency; it applies the same sober healthcare standard one uses for cardiology or neurology.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'medical_ruleouts_and_assessment',
        headingAr: 'أهمية التقييم الشامل والفحوص المخبرية لاستبعاد الأسباب العضوية',
        headingEn: 'Comprehensive Assessment and Ruling Out Organic Mimics',
        epistemicTag: 'P',
        bodyAr:
          'يبدأ التقييم النفسي الرصين باستماع متأنٍ لتاريخ الأعراض وشدتها وتأثيرها اليومي، والتاريخ الطبي والدوائي والأسري، وظروف النوم والتغذية والضغوط الحياتية. وكثيرًا ما يطلب الطبيب فحوصًا مخبرية بسيطة لاستبعاد أسباب جسدية تتنكر في صورة اكتئاب أو قلق أو إرهاق مزمن، مثل قصور أو فرط نشاط الغدة الدرقية، أو فقر الدم، أو نقص بعض الفيتامينات الأساسية، أو اضطرابات النوم والتنفس الليلي، أو آثار أدوية أخرى.\n\nوتبرز هذه الخطوة مدى خطورة القفز السريع إلى تفسيرات غير طبية أو وصفات عشوائية قد تخفي مرضًا عضويًا سهل العلاج.',
        bodyEn:
          'Thorough psychiatric evaluation opens with unhurried history-taking covering symptom onset, severity, daily impact, medical and medication history, family patterns, sleep, nutrition, and recent stressors. Physicians routinely order targeted lab work to rule out physical conditions masquerading as depression, anxiety, or exhaustion—including thyroid imbalance, anemia, nutritional deficiencies, sleep apnea, or side effects from other prescriptions.\n\nThat careful grounding exposes the real hazard of bypassing clinical evaluation for unverified labels that mask easily treatable bodily illness.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'psychiatrist_vs_psychologist',
        headingAr: 'الفرق العملي بين الطبيب النفسي والاختصاصي النفسي المعالج',
        headingEn: 'Practical Distinction Between Psychiatrists and Psychologists',
        epistemicTag: 'I',
        bodyAr:
          'يخلط كثير من المراجعين بين الدورين رغم بساطة الفرق: فالطبيب النفسي طبيب مجاز بوصف الأدوية وطلب الفحوص الطبية والتعامل مع الطوارئ السريرية المعقدة، بينما الاختصاصي النفسي المعالج متخصص في التقييم النفسي وبناء جلسات العلاج الكلامي والسلوكي المنظمة دون وصف أدوية.\n\nوفي كثير من الحالات المتوسطة والشديدة يتكامل الاثنان معًا ضمن خطة واحدة متوازنة: يخفف التدخل الطبي وطأة الأعراض البيولوجية المنهكة، بينما يبني العلاج النفسي مهارات التفكير والتنظيم والتكيف طويل الأمد.',
        bodyEn:
          'Patients often blur two complementary roles: psychiatrists hold medical degrees enabling diagnostic labs, medication prescribing, and acute psychiatric management, while clinical psychologists and licensed therapists specialize in psychological assessment and structured talk or behavioral therapies without prescribing drugs.\n\nIn moderate or severe disorders, both frequently collaborate within one coherent plan—medical care steadying heavy biological symptoms while therapy strengthens enduring insight, regulation, and resilience.',
        citationIds: ['REF-E-003', 'REF-P-001'],
      },
      {
        key: 'classical_and_ethical_harmony',
        headingAr: 'انسجام الطب النفسي مع التراث الطبي الإسلامي والأمانة الأخلاقية',
        headingEn: 'Harmony with Classical Islamic Medicine and Moral Care',
        epistemicTag: 'T',
        bodyAr:
          'احتضنت الحضارة الإسلامية مبكرًا رعاية المصابين بالأمراض النفسية والعقلية داخل البيمارستانات بأقسام منظمة تضمن التغذية والراحة والمراقبة الطبية والمعاملة الإنسانية الكريمة، وقدّم أبو زيد البلخي وغيره تصورًا سابقًا لعصره يربط سلامة الأبدان بسلامة الأنفس. وتواصل الأخلاقيات المهنية المعاصرة المبدأ نفسه عبر التزام السرية والموافقة المستنيرة وعدم القسر إلا في أضيق حالات حماية الحياة.\n\nوهكذا لا يمثل الطب النفسي جسمًا غريبًا عن القيم الإسلامية، بل استمرارًا لمسيرة العلم والرحمة وحفظ العقل والنفس.',
        bodyEn:
          'Early Islamic civilization famously cared for mental and neurological illness inside structured hospitals emphasizing nourishment, rest, medical observation, and dignified humane conduct—echoing Abu Zayd al-Balkhi’s recognition of interconnected body and soul. Contemporary psychiatric ethics carry forward that lineage through confidentiality, informed consent, and strict limits against coercion except in imminent life-saving emergencies.\n\nFar from contradicting Islamic heritage, trustworthy psychiatry continues a deep tradition of healing knowledge and compassionate protection of life and mind.',
        citationIds: ['REF-T-002', 'REF-E-003'],
      },
      {
        key: 'clearing_common_myths',
        headingAr: 'تفنيد أبرز الأوهام التي تمنع المريض من مراجعة الطبيب',
        headingEn: 'Addressing Common Myths That Delay Psychiatric Care',
        epistemicTag: 'I',
        bodyAr:
          'يتردد كثيرون في زيارة العيادة النفسية بسبب مخاوف غير دقيقة، مثل الاعتقاد بأن كل مراجعة تنتهي تلقائيًا بدواء ثقيل مدى الحياة، أو أن الدواء يمحو شخصية الإنسان وإرادته، أو أن الملف الطبي يغلق أبواب العمل والدراسة للأبد. والحقيقة العلمية أن الطبيب المنضبط لا يصف الدواء إلا عند حاجة سريرية واضحة وللمدة المناسبة وبأقل جرعة فعّالة، وكثير من المراجعين يُحالون أصلًا إلى العلاج النفسي وحده أو تعديل نمط الحياة.\n\nوتحفظ أنظمة الخصوصية الطبية سرية التشخيص والمعلومات عن جهات العمل والآخرين إلا وفق استثناءات قانونية ضيقة للغاية.',
        bodyEn:
          'Misconceptions keep countless people suffering needlessly—fearing every visit guarantees lifelong heavy drugs, that treatment erases authentic personality, or that seeking help automatically ruins future careers. In reality, conscientious psychiatrists prescribe solely when clearly indicated, at the lowest effective dose for an appropriate timeframe, and often recommend psychotherapy or lifestyle stabilization alone.\n\nStrict medical privacy laws likewise shield records and diagnoses from employers and relatives outside very narrow safety mandates.',
        citationIds: ['REF-E-003', 'REF-P-002'],
      },
      {
        key: 'when_psychiatry_is_essential',
        headingAr: 'المؤشرات التي تجعل مراجعة الطبيب النفسي أولوية عاجلة',
        headingEn: 'Clear Indicators Calling for Prompt Psychiatric Evaluation',
        epistemicTag: 'P',
        bodyAr:
          'تتأكد أولوية مراجعة الطبيب النفسي فورًا عند ظهور أفكار أو خطط لإيذاء النفس أو الآخرين، أو اضطراب حاد في إدراك الواقع كالهلوسات أو الضلالات، أو تقلبات مزاجية حادة بين هوس مفرط واكتئاب عميق، أو أرق كامل متواصل لعدة أيام، أو توقف عن الأكل والرعاية الذاتية الأساسية، أو أعراض شديدة لم تستجب للإرشاد الأولي أو العلاج النفسي وحده. والمبادرة في هذه اللحظات تنقذ الأرواح وتختصر شهورًا وسنوات من المعاناة.',
        bodyEn:
          'Prompt psychiatric consultation becomes urgent whenever thoughts or plans of harming oneself or others appear, reality testing fractures through hallucinations or delusions, extreme swings surge between mania and crushing depression, severe sleeplessness runs unchecked, basic self-care collapses, or disabling symptoms resist initial counseling or therapy. Acting swiftly safeguards life and spares months or years of avoidable decline.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-E-003', 'REF-T-002'],
  },

  'M06.B04.C01.S01.A06': {
    articleId: 'M06.B04.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسي ثقافة الأمان الدوائي والمتابعة الطبية المنضبطة ويحذر بحسم من إيقاف الدواء أو تعديله ذاتيًا.',
      importanceEn: 'Promotes safe medication literacy and follow-up while warning decisively against abrupt self-discontinuation.',
      scopeAr: 'طبيعة الأدوية النفسية، زمن بدء الأثر، إدارة الآثار الجانبية، خطر التوقف المفاجئ، والمسؤولية المشتركة مع الطبيب.',
      scopeEn: 'How psychiatric medications work, onset timelines, side-effect transparency, discontinuation safety, and collaborative review.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل دوائي عالي الحساسية لحماية المرضى من المخاطر المتكررة.',
      sizeRationaleEn: 'High-sensitivity safety subtopic preventing dangerous medication errors.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'medication_safety_overview',
        headingAr: 'الدواء النفسي أداة طبية علاجية تخضع للعلم والمراقبة الدقيقة',
        headingEn: 'Psychiatric Medication as Regulated Care Rather Than a Shortcut',
        epistemicTag: 'P',
        bodyAr:
          'تهدف الأدوية النفسية الموصوفة طبيًا إلى إعادة التوازن النسبي للأنظمة العصبية المرتبطة بالمزاج والقلق والنوم والإدراك حين تبلغ الأعراض شدة تعيق الحياة اليومية أو تعطل الاستفادة من العلاج الكلامي. ولا تصنع هذه الأدوية سعادة مصطنعة، كما لا تمنع الإنسان من الشعور الطبيعي بالحزن أو الفرح عند الأحداث الحقيقية، بل تخفف الثقل المرضي الخانق ليعود المريض قادرًا على التفكير بوضوح وممارسة حياته.\n\nوتؤكد موسوعة الزاهد بوضوح صارم أن هذا المدخل توعوي عام لا يُعد أبدًا وصفة طبية ولا يغني عن التقييم المباشر لطبيب مرخّص.',
        bodyEn:
          'Prescribed psychiatric medications support steadier functioning across brain systems linked to mood, anxiety, sleep, and perception when symptoms grow severe enough to disrupt ordinary life or block progress in therapy. They do not manufacture artificial bliss or erase normal grief and joy; they quiet oppressive symptom weight enough for clear thought and daily living to return.\n\nZahed emphasizes clearly that this entry offers general health literacy only—never individualized prescribing advice or a substitute for a licensed physician.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'onset_timelines_and_patience',
        headingAr: 'توقع التدرج الزمني: لماذا لا يظهر الأثر الكامل خلال أيام قليلة',
        headingEn: 'Realistic Timelines: Why Full Benefit Takes Steady Weeks',
        epistemicTag: 'P',
        bodyAr:
          'يُحبط بعض المرضى حين تمر الأيام الأولى دون تحسن كامل فيسارعون إلى إيقاف الدواء مبكرًا. غير أن معظم الأدوية المستخدمة في علاج الاكتئاب والقلق والوسواس القهري تحتاج عادةً من أسبوعين إلى ستة أسابيع حتى يستقر أثرها العلاجي الملحوظ، في حين قد تظهر بعض الآثار الجانبية الخفيفة كالغثيان أو الصداع العابر أو تغير النوم في الأسبوع الأول ثم تخف تدريجيًا.\n\nويُتيح فهم هذا الجدول الزمني المسبق للمريض والأسرة الالتزام الواعي بالمتابعة الأولى ومناقشة الطبيب بدل الاستعجال في إصدار حكم غير دقيق.',
        bodyEn:
          'Patients often lose heart and quit early when the first week brings no dramatic lift. Yet most medications for depression, anxiety, and obsessive-compulsive disorder typically require two to six steady weeks before clear therapeutic benefits build, whereas mild transient adjustments such as nausea, headache, or sleep shifts may appear early before easing.\n\nKnowing that pacing ahead of time helps patients and families stick calmly with follow-up checks instead of abandoning effective care prematurely.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'dangers_of_abrupt_stopping',
        headingAr: 'تحذير طبي صارم: مخاطر التوقف المفاجئ أو تغيير الجرعة دون استشارة',
        headingEn: 'Critical Warning: Risks of Abruptly Stopping or Altering Doses',
        epistemicTag: 'P',
        bodyAr:
          'يمثّل إيقاف الدواء النفسي فجأة — بدافع التحسن المؤقت أو ضغط الأقارب أو سماع نصيحة غير طبية — أحد أكثر أسباب الانتكاسات وأعراض الانسحاب المزعجة شيوعًا. فقد يسبب الانقطاع المفاجئ دوارًا حادًا أو صداعًا أو اضطرابًا شديدًا في النوم والقلق أو عودة الأعراض المرضية بصورة أشد مما كانت عليه.\n\nولذلك لا يُخفَّض أي دواء ولا يُوقف ولا يُبدّل إلا عبر خطة تدرج بطيئة ومراقبة مباشرة يضعها الطبيب المعالج بالتوافق مع المريض متى استقر التحسن لمدة كافية.',
        bodyEn:
          'Abruptly stopping psychiatric medication—after feeling briefly better, yielding to skeptical relatives, or following unlicensed advice—stands among the commonest triggers for distressing withdrawal symptoms and sharp relapse. Sudden halts can provoke dizziness, flu-like malaise, vivid sleep disruption, heightened anxiety, or aggressive return of underlying illness.\n\nAny reduction, switch, or completion belongs solely inside a gradual, physician-guided taper scheduled once recovery has held steadily.',
        citationIds: ['REF-E-003', 'REF-P-001'],
      },
      {
        key: 'addiction_myth_clarification',
        headingAr: 'التمييز العلمي بين الأدوية المهدئة المقيدة وبين غير المسببة للإدمان',
        headingEn: 'Distinguishing Non-Addictive Treatments from Controlled Sedatives',
        epistemicTag: 'I',
        bodyAr:
          'ينتشر خوف مبالغ فيه يجمع كل الأدوية النفسية في خانة المخدرات أو الإدمان. والحقيقة الطبية أن الغالبية العظمى من أدوية الاكتئاب والقلق المزمن ومثبتات المزاج لا تسبب تعودًا إدمانيًا ولا اشتياقًا قهريًا؛ وإنما تتطلب فقط تدرجًا في الإيقاف لإعطاء الدماغ وقتًا للتأقلم الهادئ. أما فئة محددة من المهدئات السريعة فتخضع لوصفات مقيدة ومدد قصيرة وإشراف صارم لمنع التحمل والاعتماد.\n\nومن حق المريض دائمًا أن يسأل طبيبه بوضوح عن فئة الدواء الموصوف وآلية عمله ومدة خطته المتوقعة.',
        bodyEn:
          'Widespread myth lumps every psychiatric prescription together as addictive. In fact, most antidepressants, long-term anxiety medications, and mood stabilizers produce no compulsive craving or addiction; they simply require gentle tapering so neural systems readapt comfortably. By contrast, specific fast-acting sedatives carry real dependence potential and therefore remain tightly regulated for brief, closely supervised use.\n\nPatients always hold the right to ask which category a medication belongs to, why it was selected, and how long review is anticipated.',
        citationIds: ['REF-E-003', 'REF-I-001'],
      },
      {
        key: 'side_effects_and_interactions',
        headingAr: 'الشفافية تجاه الآثار الجانبية والتداخل مع الأدوية الأخرى والحمل',
        headingEn: 'Open Dialogue on Side Effects, Interactions, and Life Stages',
        epistemicTag: 'P',
        bodyAr:
          'لا يوجد دواء فعال يخلو نظريًا من احتمالات آثار جانبية، ولهذا تُبنى المتابعة الناجحة على الصراحة الكاملة حول أي تغيرات في الوزن أو النوم أو الطاقة أو الشهية أو الأداء اليومي أو الرغبة الجنسية دون خجل أو إخفاء، حتى يوازن الطبيب الجرعة أو يختار بديلًا أنسب.\n\nكما يتحتم إبلاغ الطبيب عن جميع الأدوية الأخرى والأعشاب والمكملات الغذائية التي يتناولها المريض وعن أي خطط للحمل أو الرضاعة لتفادي التداخلات غير المرغوبة وحماية السلامة.',
        bodyEn:
          'No effective medicine carries zero theoretical side effects. Successful follow-up depends on candid reporting of any shifts in sleep, weight, appetite, energy, concentration, or sexual functioning—free of embarrassment—so physicians can tune dosing or choose a gentler alternative.\n\nPatients should equally disclose all other prescriptions, herbal supplements, and any pregnancy or breastfeeding plans to prevent unintended interactions and safeguard health.',
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'ethical_shared_decision',
        headingAr: 'الشراكة المستنيرة واحترام كرامة المريض في كل قرار دوائي',
        headingEn: 'Informed Partnership and Respecting Patient Choice',
        epistemicTag: 'I',
        bodyAr:
          'تؤكد الأخلاقيات المهنية والطبية أن المريض شريك أصيل في قراره الدوائي لا متلقٍ سلبي. ومن تمام الأمانة أن يغادر العيادة وهو يفهم اسم الدواء، وهدفه، ومواعيد تناوله، وما يفعله إذا نسي جرعة، وموعد المراجعة القادمة، ومن يتصل به عند ظهور عرض مقلق مفاجئ. وبجمع الدقة العلمية والاحترام الإنساني والمساندة الأسرية تتحقق أعلى درجات الأمان والشفاء.',
        bodyEn:
          'Sound ethics treat the patient as an active partner rather than a passive recipient. Every visit should end with clear understanding of the medicine’s name, purpose, timing, missed-dose guidance, next check-in date, and who to contact for urgent unexpected effects. Blending medical rigor, respectful consent, and calm family backing yields the safest, steadiest path forward.',
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-E-003', 'REF-I-001', 'REF-T-009'],
  },

  'M06.B04.C01.S01.A07': {
    articleId: 'M06.B04.C01.S01.A07',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يضع معايير مهنية وأخلاقية واضحة لمتى وكيف تتم الإحالة الكريمة إلى الطبيب أو المعالج المختص.',
      importanceEn: 'Establishes clear ethical and practical standards for timely, dignified referral to specialists.',
      scopeAr: 'مؤشرات التصعيد، آداب عرض الإحالة دون وصمة، التحقق من موافقة المراجع، وضمان استمرار الدعم دون تخلي.',
      scopeEn: 'Escalation markers, stigma-free framing, consent-based handoffs, and preventing feelings of abandonment.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تشغيلي محوري لحماية المستفيدين داخل شبكة الرعاية.',
      sizeRationaleEn: 'Operational safety subtopic ensuring smooth, compassionate referrals.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'referral_as_integrity',
        headingAr: 'الإحالة في وقتها دليل أمانة علمية وقوة أخلاقية لا علامة فشل',
        headingEn: 'Timely Referral as Ethical Strength Rather Than Failure',
        epistemicTag: 'I',
        bodyAr:
          'يتصور بعض المربين أو المرشدين خطأً أن إحالة المستفيد إلى طبيب نفسي أو اختصاصي علاجي أكثر تخصصًا تُنقص من مكانتهم أو تكشف ضعف خبرتهم. والحقيقة المهنية والأخلاقية معاكسة تمامًا: إن إدراك حدود الاختصاص والمبادرة إلى ربط المريض بمن يملك الأدوات الأنسب لعلاجه يمثل ذروة الصدق والأمانة وحفظ النفس.\n\nوفي المقابل يشكّل التمسك بحالة تتجاوز قدرات المساعد خطرًا مباشرًا على حياة المراجع واستقراره ومستقبله.',
        bodyEn:
          'Some mentors or counselors mistakenly fear that referring someone onward to a psychiatrist or specialized therapist signals personal inadequacy. Professional ethics hold the exact opposite: recognizing the edge of one’s competence and connecting a person promptly with the right level of care stands as the highest mark of integrity and stewardship.\n\nClinging to complex distress beyond one’s training places a vulnerable person’s health, safety, and future directly at risk.',
        citationIds: ['REF-I-001', 'REF-E-003'],
      },
      {
        key: 'clear_escalation_triggers',
        headingAr: 'أبرز المؤشرات السريرية والاجتماعية التي تستوجب الإحالة',
        headingEn: 'Core Indicators Calling for Escalation and Referral',
        epistemicTag: 'P',
        bodyAr:
          'تتعدد العلامات التي تُوجب الانتقال إلى مستوى رعاية أعلى دون تأجيل، وفي مقدمتها: أي إشارة لتفكير أو تخطيط لإيذاء النفس أو الآخرين، أو تدهور مفاجئ في الإدراك والاتصال بالواقع كالهلوسات والضلالات، أو أعراض اكتئاب وقلق ووسواس وهلع ممتدة تُعطل الدراسة أو العمل أو النوم والغذاء، أو آثار صدمة شديدة وإدمان نشط، أو الاشتباه في عنف منزلي وإساءة لأطفال ومسنين، أو عدم تحسن ملموس بعد فترة معقولة من الإرشاد الأولي.',
        bodyEn:
          'Key triggers requiring prompt upward referral include any hint of suicidal or violent risk, abrupt loss of reality contact through hallucinations or delusions, severe depressive, anxious, obsessive, or panic symptoms disabling daily functioning, unresolved trauma or active substance dependence, suspected domestic abuse or child mistreatment, and persistent lack of improvement after a reasonable stretch of supportive counseling.',
        citationIds: ['REF-P-021', 'REF-P-008'],
      },
      {
        key: 'dignified_framing_without_stigma',
        headingAr: 'آداب التمهيد للإحالة بلغة رحيمة ترفع الوصمة والخوف',
        headingEn: 'Framing Referrals Warmly Without Fear or Stigma',
        epistemicTag: 'I',
        bodyAr:
          'تتوقف استجابة المراجع للإحالة كثيرًا على الطريقة التي تُطرح بها الفكرة؛ فالنبرة الجافة التي تشعر الشخص بأنه ميؤوس منه أو مطرود تدفعه إلى الإنكار والاختفاء. أما الصياغة الرحيمة الصادقة فتؤكد للمستفيد أن معاناته مهمة وتستحق أفضل عناية ممكنة، وأن المختص الجديد يملك أدوات أعمق لتخفيف هذا العبء، مع شرح ما سيحدث في الزيارة الأولى وإزالة الأوهام الشائعة.\n\nويسهم هذا التمهيد الهادئ في تحويل خطوة التوجه للمختص من لحظة ذعر إلى بادرة أمل حقيقية.',
        bodyEn:
          'How a referral is introduced strongly shapes whether someone follows through. Abrupt wording that feels dismissive or hopeless pushes people into hiding. Warm, transparent framing stresses that their well-being matters enough to deserve specialized tools, demystifies what early appointments look like, and reassures them that seeking stronger care reflects wisdom rather than weakness.\n\nGentle framing transforms an intimidating leap into a grounded step toward genuine relief.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
      {
        key: 'consent_and_privacy_in_handoff',
        headingAr: 'السرية والموافقة المستنيرة عند التنسيق بين مقدمي الرعاية',
        headingEn: 'Confidentiality and Consent During Professional Handoffs',
        epistemicTag: 'P',
        bodyAr:
          'تحكم قواعد الخصوصية الصارمة كل عملية إحالة؛ إذ لا يحق للمرشد أو المعالج تمرير ملفات أو ملاحظات مفصلة أو الاتصال بطبيب أو بأسرة المستفيد إلا بموافقة خطية أو صريحة واضحة من الشخص نفسه متى كان مكتمل الأهلية، وتُقتصر المعلومات المتبادلة على الحد الأدنى الضروري لدعم الرعاية فقط.\n\nولا تُستثنى من ذلك إلا حالات الخطر الجسيم الوشيك على الحياة وفق ما تقتضيه القوانين المهنية والأخلاقية لحفظ الأرواح.',
        bodyEn:
          'Strict privacy rules govern every handoff: detailed notes or summaries should never pass to another clinician or family member without clear, informed permission from a decision-capable client, and shared information stays trimmed to what genuinely aids care.\n\nOnly imminent, severe threats to human life justify narrow legal exceptions designed to preserve safety.',
        citationIds: ['REF-P-008', 'REF-E-003'],
      },
      {
        key: 'warm_handoff_no_abandonment',
        headingAr: 'ضمان الإحالة الدافئة وعدم ترك المريض يشعر بالتخلي',
        headingEn: 'Warm Handoffs That Prevent Feelings of Abandonment',
        epistemicTag: 'P',
        bodyAr:
          'تُثبت الخبرات الميدانية أن إعطاء اسم طبيب عشوائي وإغلاق الباب غالبًا ما يفشل في إيصال المريض المنهك إلى الرعاية الفعلية. وتنجح «الإحالة الدافئة» حين يُقدَّم للمستفيد خياران أو ثلاثة موثوقون ومناسبون لموقعه وقدرته المالية، مع متابعة خفيفة للاطمئنان أنه تمكن من حجز موعده الأول والشعور بالقبول، مع بقاء الدور الروحي أو الأسري المساند متاحًا في حدوده الصادقة إن رغب في ذلك.',
        bodyEn:
          'Field experience shows that handing a stressed person a raw phone number and closing the door rarely ensures successful care. Warm handoffs offer two or three vetted, accessible options matching real budget and location, check in kindly afterward to confirm arrival, and reassure the person that appropriate family or supportive ties remain steady rather than abruptly vanished.',
        citationIds: ['REF-P-021', 'REF-E-003'],
      },
      {
        key: 'emergency_crisis_pathway',
        headingAr: 'مسار الطوارئ العاجلة حين يتعذر انتظار الموعد المعتاد',
        headingEn: 'Emergency Pathways When Routine Appointments Cannot Wait',
        epistemicTag: 'I',
        bodyAr:
          'عندما تتسارع الأزمة إلى خطر مباشر على الحياة أو سلامة الأسرة — كما في التهديد الفعلي بالانتحار أو الهياج الذهاني الحاد أو الأعراض الانسحابية الخطرة أو العنف المنزلي الداهم — لا يجوز انتظار موعد عيادة بعد أسابيع. بل يتجه المسار فورًا إلى أقسام الطوارئ الطبية أو خطوط المساندة العاجلة الرسمية مع إبقاء الشخص في بيئة آمنة وتحت رفقة هادئة حتى تتولى الفرق المتخصصة حمايته.',
        bodyEn:
          'When crisis escalates into immediate danger—active suicidal intent, severe psychotic agitation, dangerous withdrawal, or imminent domestic violence—waiting weeks for an outpatient slot is unsafe. Immediate transfer toward hospital emergency care or official crisis services, accompanied calmly in a secure setting, protects life until specialized teams step in.',
        citationIds: ['REF-E-003', 'REF-I-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-E-003', 'REF-P-021', 'REF-P-008'],
  },

  'M06.B04.C01.S01.A08': {
    articleId: 'M06.B04.C01.S01.A08',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم السقف الأخلاقي والقانوني والشرعي الصارم لعمل المتطوعين والوعاظ والمعلمين والمرشدين غير السريريين.',
      importanceEn: 'Draws strict ethical, legal, and moral limits around what non-specialists may and may not do in mental health crises.',
      scopeAr: 'مخاطر التجربة والاجتهاد الشخصي، المحظورات القاطعة، ما يملكه غير المختص من نفع آمن، وحماية المجتمع من المنتحلين.',
      scopeEn: 'Hazards of unlicensed intervention, strict prohibitions, safe supportive roles, and shielding vulnerable readers.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل وقائي عالي الحساسية يُختم به المجلد السادس بضبط كامل للأدوار.',
      sizeRationaleEn: 'High-sensitivity closing charter protecting boundaries across Volume VI.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'good_intentions_not_enough',
        headingAr: 'حسن النية والشهرة والخبرة الشخصية لا تصنع مؤهلًا سريريًا',
        headingEn: 'Good Intentions, Popularity, and Personal Story Never Replace Licensure',
        epistemicTag: 'I',
        bodyAr:
          'يتكاثر في الفضاء العام والمنصات الرقمية أفراد يبادرون إلى تقديم تشخيصات نفسية ونصائح مصيرية للناس اعتمادًا على تجربة شخصية سابقة، أو قراءات متفرقة، أو حضور ديني واجتماعي واسع. ومع تقدير روح المبادرة ومساعدة الناس، فإن النوايا الطيبة وحدها لا تحمي مريضًا هشًا من نصيحة خاطئة قد تفاقم صدمته أو تعطل علاجه أو تدفعه إلى قرارات مدمرة.\n\nفكما لا يجوز لمحب للخير أن يجري عملية جراحية لإنقاذ جاره دون دراسة وترخيص، كذلك تُصان الصحة النفسية بحدود واضحة تحترم الاختصاص والعلم.',
        bodyEn:
          'Public spaces and social feeds abound with earnest voices diagnosing trauma or prescribing life-altering mental health steps based solely on personal recovery stories, scattered reading, or religious charisma. Compassionate intent deserves respect, yet goodwill alone never shields a vulnerable person from advice that can re-traumatize, delay diagnosis, or trigger devastating decisions.\n\nJust as kind bystanders never perform surgery without medical training and licensure, protecting mental health requires clear competence boundaries.',
        citationIds: ['REF-I-001', 'REF-P-006'],
      },
      {
        key: 'sharia_and_legal_accountability',
        headingAr: 'المساءلة الأخلاقية والتراثية لانتحال التطبيب والتدخل بغير علم',
        headingEn: 'Moral Accountability for Unqualified Practice in Classical Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يقرر الفقه الإسلامي وأدب الطب التراثي مبدأً صريحًا يقضي بمساءلة من يتطبب دون علم وخبرة معتبرة عمّا ينشأ عن فعله من ضرر، انطلاقًا من القواعد الكلية في رفع الضرر وحفظ النفس والعقل والمال. فمخالفة حدود الكفاءة لا تُعد خطأً تنظيميًا بسيطًا، بل تعديًا أخلاقيًا خطيرًا على حقوق الضعفاء الذين يأتون بحثًا عن العون والطمأنينة فيوضعون في يد غير أمينة أو غير مؤهلة.',
        bodyEn:
          'Classical Islamic jurisprudence and medical ethics explicitly held unqualified healers accountable for harm resulting from acting beyond genuine training—grounded in core mandates to prevent injury and protect life, intellect, and property. Overstepping competence is never a trivial paperwork slip; it breaches moral trust owed to vulnerable people seeking safety and relief.',
        citationIds: ['REF-T-007', 'REF-T-009'],
      },
      {
        key: 'absolute_prohibitions',
        headingAr: 'المحظورات القاطعة أمام غير المختص السريري',
        headingEn: 'Strict Red Lines Non-Specialists Must Never Cross',
        epistemicTag: 'P',
        bodyAr:
          'تشمل الأفعال المحظورة تمامًا على المعلم والواعظ والصديق والمدرب العام وصاحب الرقية: إطلاق تشخيصات نفسية أو عصبية أو غيبية نهائية، أو الطلب من المريض إيقاف دواء موصوف أو تعديل جرعته، أو قيادة جلسات تفريغ عميقة للصدمات والانتهاكات، أو التدخل العلاجي في حالات الإدمان والذهان وميول الانتحار، أو فرض قرارات الطلاق والقطيعة الأسرية بصيغة أمر إلزامي، أو تقاضي مقابل مالي لعلاج اضطرابات خارج نطاق الترخيص.',
        bodyEn:
          'Absolute boundaries bar teachers, clergy, friends, life coaches, and informal helpers from issuing psychiatric, neurological, or occult diagnoses; advising changes to prescribed drugs; leading deep trauma-reprocessing exercises; managing active psychosis, severe addiction, or suicidal crises alone; issuing binding commands to divorce or cut off family; or charging fees to treat disorders outside licensed scope.',
        citationIds: ['REF-E-003', 'REF-P-006'],
      },
      {
        key: 'valuable_safe_roles',
        headingAr: 'المساحات النبيلة والآمنة التي يبرع فيها غير المختص',
        headingEn: 'Meaningful, Safe Roles Non-Specialists Fulfill Well',
        epistemicTag: 'I',
        bodyAr:
          'لا يعني ضبط الحدود تهميش دور الأسرة والمعلمين والعلماء والمجتمع، بل تمكينهم من أداء أدوارهم الحقيقية بأمان وكفاءة عالية: كالاستماع الدافئ الخالي من التشهير والسخرية، وتخفيف الوصمة بكلمات محترمة، والمساعدة العملية في مهام الحياة اليومية، والتثقيف الموثوق الذي يشجع على مراجعة المختصين، والدعم الروحي الرحيم غير القسري، وبناء جسر الإحالة الدافئة إلى المراكز المرخصة عند الحاجة.\n\nهذه الأدوار الإنسانية العميقة تصون كرامة المتألم وتفتح أمامه باب العلاج بدل أن تزاحمه أو تغلقه.',
        bodyEn:
          'Clear boundaries empower—rather than sideline—families, educators, religious guides, and neighbors to contribute vital safe help: warm non-judgmental listening, reducing stigma through respectful speech, tangible everyday assistance, pointing to trustworthy information, offering gentle unpressured spiritual comfort, and encouraging warm referral toward licensed care.\n\nSuch grounded human solidarity opens the door to real healing instead of crowding it out.',
        citationIds: ['REF-I-001', 'REF-E-003'],
      },
      {
        key: 'protecting_vulnerable_public',
        headingAr: 'كيف يحمي القارئ نفسه وأسرته من الحسابات والممارسات المضللة',
        headingEn: 'How Readers Shield Themselves from Misleading Self-Help',
        epistemicTag: 'P',
        bodyAr:
          'يدعم الوعي النقدي المستفيد عند تصفح النصائح المتداولة رقميًا عبر طرح ثلاثة أسئلة بسيطة: هل يملك المتحدث ترخيصًا مهنيًا قابلًا للتحقق في هذا التخصص الدقيق؟ هل يعرض حدود معرفته ويشير إلى المختصين أم يعد بحلول سحرية ومطلقة؟ وهل يحترم كرامتي واستقلالي أم يعتمد على التخويف والعجلة لبيع دورات أو جلسات؟ فكلما غابت الشفافية والترخيص زادت الحكمة في التراجع والبحث عن مرجع معتمد.',
        bodyEn:
          'Critical literacy protects readers navigating noisy online advice through three plain questions: Does this speaker hold verifiable credentials for this specific domain? Do they name limits honestly and respect clinicians rather than promising sweeping instant cures? Do they honor my dignity and pacing or lean on fear and urgency to sell programs? Whenever transparency and licensure vanish, stepping back preserves both safety and resources.',
        citationIds: ['REF-P-006', 'REF-E-003'],
      },
      {
        key: 'closing_compass_volume_six',
        headingAr: 'تواضع الدور بوصفه خلاصة أخلاقيات الرعاية في الموسوعة',
        headingEn: 'Humility of Role as the Closing Ethos of Volume VI',
        epistemicTag: 'I',
        bodyAr:
          'ينتهي المجلد السادس بهذه القاعدة الذهبية الجامعة: إن أعظم خدمة نقدمها لمن يتألم هي أن نعرف بدقة ما نملكه من عون رحيم فنمنحه بسخاء وصدق، وأن نعرف بالوضوح ذاته أين ينتهي دورنا فنفسح المجال فورًا للعلم الطبي والعلاج المتخصص. وبذلك تظل الكرامة الإنسانية والأمانة الشرعية والسلامة السريرية متعانقة في صف واحد.',
        bodyEn:
          'Volume VI concludes with one unifying principle: the finest care anyone can offer a hurting person is giving freely of the safe kindness genuinely within their reach—while recognizing with equal clarity where their lane ends and immediately making room for skilled medicine and therapy. In that humility, human dignity, moral fidelity, and clinical safety stand firmly united.',
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-006', 'REF-T-007', 'REF-T-009', 'REF-E-003'],
  },
};
