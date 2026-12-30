import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B02 (Part A: A01–A04)
 * Marriage — Emotional Readiness, Choosing a Spouse, Expectations, Affection & Mercy.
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

export const REAUTHORED_V41_M07_B02_A: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B02.C01.S01.A01': {
    articleId: 'M07.B02.C01.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم معايير الاستعداد النفسي والعملي للزواج باعتباره مسؤولية شراكة لا هروبًا من مشكلات سابقة.',
      importanceEn: 'Clarifies emotional and practical readiness for marriage as accountable partnership rather than escape.',
      scopeAr: 'النضج الانفعالي، الاستقلال وتنظيم الخلاف، الأدلة الطولية حول جودة الزواج، وتصحيح دوافع الاستعجال.',
      scopeEn: 'Emotional maturity, independence and conflict poise, longitudinal marriage research, and unwise haste.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تأسيسي لكتاب الحياة الزوجية في المجلد السابع.',
      sizeRationaleEn: 'Opening subtopic anchoring marital foundations in Volume VII.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'readiness_not_perfection',
        headingAr: 'الاستعداد النفسي يعني قابلية الشراكة لا اكتمال الكمال البشري',
        headingEn: 'Readiness Means Capacity for Partnership, Not Perfection',
        epistemicTag: 'I',
        bodyAr:
          'يتعطل قرار الزواج أحيانًا بسبب وهمين متقابلين: استعجال يدفع الشاب أو الفتاة إلى عقد شراكة العمر دون أدنى خبرة في ضبط النفس أو تحمّل المسؤولية بدعوى أن الزواج وحده سيصلح كل شيء، أو تردد خائف يشترط بلوغ كمال مالي ونفسي مستحيل قبل الإقدام. والاستعداد الحقيقي يقف في منطقة واقعية رصينة: أن يملك الإنسان قدرة معقولة على إدارة انفعالاته، ومصارحة شريكه باحتياجاته دون عدوان، والاعتراف بالخطأ، والوفاء بالتزامات الحياة اليومية بمرونة وصدق.\n\nفلا يدخل الزواجَ شخصان كاملان بلا عيوب، بل إنسانان ناضجان يملكان أدوات الإصلاح والتعلّم المشترك.',
        bodyEn:
          'Approaching marriage often stalls between two distortions: rushing ahead unprepared on the myth that wedlock magically repairs unresolved turmoil, or stalling indefinitely while demanding impossible financial or emotional perfection first. Genuine readiness stands squarely on realistic ground—steady enough emotional self-command, ability to name needs honestly without aggression, willingness to admit mistakes, and reliability across everyday responsibilities.\n\nHealthy marriages never begin with two flawless people; they begin with two grounded partners carrying workable tools for mutual repair and growth.',
        citationIds: ['REF-I-001', 'REF-P-031'],
      },
      {
        key: 'longitudinal_stability_evidence',
        headingAr: 'ما تكشفه البحوث الطولية عن مؤثرات جودة الزواج واستقراره',
        headingEn: 'What Longitudinal Research Reveals About Marital Readiness',
        epistemicTag: 'P',
        bodyAr:
          'تلخص المراجعة الطولية البارزة لبنجامين كارني وتوماس برادبوري حول مسار جودة الزواج واستقراره أن المهارات الشخصية والسمات المستقرة التي يدخل بها الشريكان العلاقة — كضبط الغضب والتعاطف والصمود أمام الضغوط — تتفاعل مباشرة مع أحداث الحياة الخارجية ومع أسلوب التعامل مع الخلاف لتشكيل مصير البيت عبر السنوات.\n\nولهذا تمثل تهيئة النفس مسبقًا لتنظيم التوتر وطلب الدعم الاجتماعي ومعالجة الأزمات العاطفية السابقة استثمارًا حقيقيًا يقي الشراكة من التصدع المبكر.',
        bodyEn:
          'Benjamin Karney and Thomas Bradbury’s landmark review of longitudinal marital stability shows that the enduring vulnerabilities and strengths partners bring into marriage—anger regulation, empathy, stress tolerance, and realistic expectations—interact continuously with outside pressures and conflict habits to shape outcomes across decades.\n\nCultivating steadiness, support networks, and healthy recovery from earlier wounds beforehand therefore acts as genuine prevention against early strain.',
        citationIds: ['REF-P-031', 'REF-P-020'],
      },
      {
        key: 'unhealthy_motives_warning',
        headingAr: 'الدوافع الهروبية التي تهدد الشراكة منذ يومها الأول',
        headingEn: 'Escapist Motives That Strain Marriage From Day One',
        epistemicTag: 'I',
        bodyAr:
          'تتضاعف احتمالات الخيبة حين يُتخذ الزواج وسيلة هروب لا اختيارًا واعيًا، مثل الزواج للهرب من قسوة بيت الأهل بأي ثمن، أو لسد شعور عميق بالفراغ والاكتئاب الداخلي، أو استجابة لضغط اجتماعي متعجل يلاحق العمر والنظرات، أو لمحاولة نسيان ارتباط سابق مؤلم. فالمشكلات غير المعالجة نادرًا ما تختفي بالانتقال إلى سكن جديد؛ بل تتسلل سريعًا إلى تفاصيل العلاقة الجديدة وتثقلها بتوقعات ظالمة لا يقدر الشريك على حملها.',
        bodyEn:
          'Disappointment multiplies when marriage serves as an escape hatch—fleeing a harsh parental home at any cost, trying to cure deep loneliness or untreated depression, silencing nosy relatives, or erasing heartbreak from an earlier tie. Unresolved wounds rarely stay outside a new doorway; they step straight into daily marriage, loading unrealistic rescue expectations onto an ordinary human partner.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'quranic_purpose_tranquility',
        headingAr: 'المعنى القرآني للسكن والوفاء بوصفه أفق الاستعداد الأخلاقي',
        headingEn: 'Quranic Horizon of Tranquility and Accountable Covenant',
        epistemicTag: 'Q',
        bodyAr:
          'يصف القرآن الكريم العلاقة الزوجية بأنها «ميثاق غليظ» يقوم على السكن والمودة والرحمة والعدل، مما يرفع الزواج فوق صفقة منفعة عابرة أو تجربة غير مسؤولة. ومن ثم يشمل الاستعداد الروحي والأخلاقي أن يفهم الشاب والفتاة أن شريك الحياة أمانة كريمة وليس ملكية خاصة، وأن حفظ الكرامة والوفاء بالحقوق التزام أخلاقي مستمر يتطلب صبرًا وسعة صدر ونية صادقة لبناء بيت رحيم.',
        bodyEn:
          'The Quran frames marriage as a solemn covenant anchored in tranquility, affection, mercy, and equity—lifting partnership well above casual transaction. Ethical readiness therefore means recognizing a spouse as an honored trust rather than a possession, entering commitment prepared to guard dignity, share load fairly, and build a calm home through patient fidelity.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'healing_before_entering',
        headingAr: 'أهمية معالجة الصدمات أو الاضطرابات غير المستقرة قبل الارتباط',
        headingEn: 'Stabilizing Significant Trauma or Distress Before Commitment',
        epistemicTag: 'P',
        bodyAr:
          'لا يحرم المرض النفسي أو التاريخ الصدمي أحدًا من حقه الكريم في الزواج والسكن، غير أن الحكمة تقتضي الوصول إلى درجة مناسبة من الاستقرار العلاجي والشفافية قبل الإقدام. فحين يعاني الفرد من اكتئاب شديد غير معالج، أو إدمان نشط، أو نوبات غضب وعنف متكرر، أو آثار صدمة تعوق الثقة والأمان، يكون التقييم المتخصص وإرساء خطة علاجية ثابتة أولى وأرحم لنفسه ولشريكه المستقبلي معًا.',
        bodyEn:
          'Mental health history or past trauma never disqualifies anyone from loving partnership; prudence simply favors attaining reasonable stabilization and honesty before taking vows. Active addiction, severe untreated mood illness, recurring rage, or acute unhealed trauma benefit deeply from dedicated clinical care first—protecting both oneself and a future spouse from preventable upheaval.',
        citationIds: ['REF-P-031', 'REF-P-020'],
      },
      {
        key: 'practical_life_skills',
        headingAr: 'الكفاءات العملية والحدود الصحية مع الأسرة الممتدة',
        headingEn: 'Practical Daily Skills and Clear Boundaries with Extended Family',
        epistemicTag: 'I',
        bodyAr:
          'يمتد الاستعداد ليشمل مهارات واقعية ملموسة: مثل إدارة الميزانية الشخصية والادخار، والمشاركة في شؤون البيت اليومية بغير أنانية، وحفظ خصوصية الأسرة الجديدة دون تبعية مشوشة لآراء الأقارب، مع إبقاء البر والتقدير للوالدين مصونين. فحين يجمع الإنسان بين الوفاء لأهله والقدرة المستقلة على بناء بيته الخاص، تستقيم كفتا الولاء والخصوصية.',
        bodyEn:
          'Readiness also encompasses tangible daily competence: basic budgeting and saving, willing upkeep of shared living space, and healthy privacy insulating the new household from intrusive interference while keeping genuine honor toward parents intact. Balancing loyal roots with adult independence steadies marriage right from the start.',
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
      {
        key: 'readiness_self_check',
        headingAr: 'أسئلة مراجعة هادئة قبل خطوة الارتباط',
        headingEn: 'Quiet Reflective Questions Before Taking Vows',
        epistemicTag: 'I',
        bodyAr:
          'يستطيع كل مقبل على الزواج أن يراجع جاهزيته بثلاثة أسئلة صريحة: هل أستطيع أن أعتذر بصدق عندما أخطئ دون مكابرة؟ هل أعرف كيف أختلف مع إنسان دون إهانته أو تهديده؟ وهل أملك استعدادًا واقعيًا لتقاسم المسؤولية في أوقات الضيق كما في أوقات الرخاء؟ فالإجابات الصادقة عن هذه الأسئلة أصدق من أي قائمة مثالية خيالية.',
        bodyEn:
          'Three candid questions illuminate genuine readiness better than idealized checklists: Can I apologize sincerely without wounded pride? Can I disagree firmly without shaming or threatening? Am I truly ready to share weight through lean seasons as gladly as joyful ones? Honest reflection turns preparation into sturdy ground.',
        citationIds: ['REF-I-001', 'REF-P-031'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-031', 'REF-P-020', 'REF-Q-001', 'REF-T-009'],
  },

  'M07.B02.C01.S01.A02': {
    articleId: 'M07.B02.C01.S01.A02',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم معايير موضوعية وإنسانية وشرعية لاختيار شريك الحياة وحق الطرفين في القبول الحر دون إكراه.',
      importanceEn: 'Maps grounded ethical and relational criteria for choosing a spouse alongside uncompromising free consent.',
      scopeAr: 'الخلق والدين العملي، رفض الإكراه، الكفاءة والتوافق القيمي، رصد العلامات التحذيرية، ودور الأهل والاستشارة.',
      scopeEn: 'Character in action, free consent, value compatibility, warning signs of control, and constructive family counsel.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية والأثر في منع الزيجات القائمة على الإكراه أو العمى العاطفي.',
      sizeRationaleEn: 'High-impact subtopic safeguarding dignity and informed choice in marriage.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'free_consent_foundation',
        headingAr: 'حرية الاختيار وكرامة القبول أساس لا يجوز المساس به',
        headingEn: 'Free Consent and Dignity as Non-Negotiable Foundations',
        epistemicTag: 'S',
        bodyAr:
          'تحفظ السنة النبوية الصحيحة حق المرأة والرجل معًا في الموافقة الحرة الواعية على شريك الحياة وتبطل الزواج المبني على الإكراه أو القهر العائلي. فالشراكة التي تبدأ بكسر إرادة إنسان أو إخافته بحجة مصلحة القبيلة أو ستر السمعة أو ضغط الأقارب تحمل في أساسها شرخًا أخلاقيًا ونفسيًا عميقًا يتفجر غالبًا في صورة ألم ممتد أو ظلم مقيم.\n\nوتقوم الأسرة الواعية بدور الناصح الأمين والمستشير الداعم الذي يوسّع رؤية الشاب والفتاة دون مصادرة قرارهما المشروع أو استغلال حيائهما.',
        bodyEn:
          'Authentic Prophetic guidance firmly safeguards the free, informed consent of both bride and groom, rejecting forced marriage driven by family intimidation or social pressure. A union launched by crushing personal agency carries deep moral and emotional fracture from day one, too often unfolding into quiet suffering or lasting injustice.\n\nWise families serve as candid, protective counselors expanding perspective without hijacking an adult’s rightful decision.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-S-005'],
      },
      {
        key: 'character_in_conduct',
        headingAr: 'مقياس الدين والخلق يظهر في السلوك اليومي لا في الشعارات',
        headingEn: 'Measuring Character in Everyday Conduct, Not Surface Slogans',
        epistemicTag: 'S',
        bodyAr:
          'يُختبر التديّن الصادق والخلق المتين في تعامل الإنسان عند الغضب والخلاف وفي الأمانة المالية وفي برّه بأهله ورحمته بالضعفاء واحترامه للمواعيد والوعود. ولذلك ينبّه التوجيه النبوي والتراث الأخلاقي إلى تجاوز الانطباع السطحي والمظهر الاحتفالي نحو سؤال هادئ وعميق عن مسلك الشخص الفعلي مع من هم أضعف منه سلطةً أو أشد قربًا إليه في البيت والعمل.\n\nفهذه المواقف العادية أصدق ألف مرة من المجاملات القصيرة خلال فترة التعارف الأولى.',
        bodyEn:
          'Genuine conscience and character show up far more clearly in how someone manages frustration, honors financial trusts, treats relatives, respects service workers, and keeps quiet promises than in polished slogans or ceremony. Both Prophetic counsel and classical ethics urge looking beyond first impressions toward real track records with close kin and anyone holding less power.\n\nOrdinary behavior tells the truth far louder than brief, rehearsed courtship conversations.',
        citationIds: ['REF-S-001', 'REF-T-009'],
      },
      {
        key: 'value_compatibility_research',
        headingAr: 'أهمية التوافق القيمي وأسلوب الحياة في أبحاث الاستقرار الزوجي',
        headingEn: 'Role of Shared Values and Realistic Compatibility in Research',
        epistemicTag: 'P',
        bodyAr:
          'تكشف الأدبيات الطولية في علم نفس الزواج أن الانجذاب العاطفي وحده لا يكفي لحمل شراكة عمرية ممتدة حين تتصادم القيم الكبرى حول معنى الأسرة، وتربية الأبناء، وإدارة المال، وحدود العلاقة مع الأقارب، وعمل الزوجة أو تطلعات الطرفين العلمية والمهنية. وفي المقابل لا يُشترط التطابق الحرفي في الهوايات أو الطباع؛ بل يكفي اتفاق متين على القواعد الجوهرية واستعداد متبادل للإنصاف والحوار.\n\nوتفتح هذه الرؤية باب التوافق الواقعي الذي يصمد بعد هدوء وهج البدايات.',
        bodyEn:
          'Longitudinal relationship science shows that chemistry alone struggles to carry decades once core frameworks collide over finances, parenting philosophy, extended-family boundaries, career expectations, or moral priorities. Exact clones in hobbies or humor are unnecessary; durable unions rest on solid alignment around core values paired with willingness to negotiate everyday differences fairly.\n\nRealistic compatibility protects partnership long after initial infatuation settles.',
        citationIds: ['REF-P-031', 'REF-P-006'],
      },
      {
        key: 'red_flags_during_courtship',
        headingAr: 'المؤشرات التحذيرية المبكرة التي تستدعي التمهل أو الاعتذار الكريم',
        headingEn: 'Early Warning Signs Calling for Pause or Dignified Exit',
        epistemicTag: 'P',
        bodyAr:
          'من الحكمة الوقائية التوقف الجاد أمام إشارات متكررة تظهر في فترة الخطوبة والتعارف: كالكذب الموثق في الوقائع الأساسية، أو الغضب المنفجر والسخرية اللاذعة عند أبسط اختلاف، أو الغيرة المرضية ومحاولة عزل الشريك عن أهله وصديقاته، أو التهرب من أي شفافية حول العمل والديون، أو فرض شروط قسرية أحادية. ويُخدع كثيرون بأمل غامض بأن الحب بعد الزواج سيبدّل كل هذه الطباع، مع أن الواقع البحثي والعملي يؤكد غالبًا اشتدادها مع الضغوط اليومية.',
        bodyEn:
          'Preventive wisdom pauses whenever unmistakable patterns surface during engagement: documented dishonesty over basics, explosive temper or mocking sarcasm at mild dissent, suffocating jealousy trying to cut ties with family or friends, dodging transparency on work or debt, or imposing unilateral rules. Hoping wedlock alone will erase active red flags rarely succeeds; daily pressures usually magnify what already appeared.',
        citationIds: ['REF-P-006', 'REF-P-031'],
      },
      {
        key: 'healthy_verification_and_counsel',
        headingAr: 'أدب السؤال والتحري العادل والاستشارة دون تجسس أو ظلم',
        headingEn: 'Fair Inquiry and Trusted Counsel Free of Gossip or Slander',
        epistemicTag: 'T',
        bodyAr:
          'يُشرَع للأسرة والشاب والفتاة التحري الهادئ والأمين قبل إتمام الارتباط عبر سؤال أهل الخبرة والثقة ممن عاشروا الشخص في عمله أو جواره أو سفره، مع الحفاظ التام على الأمانة والصدق دون مبالغة أو تشهير. كما يفيد طرح حوارات واضحة ومباشرة في جلسات التعارف المحترمة حول التوقعات والمخاوف والخطط العملية بدل حصر اللقاءات في المجاملات الشكلية.',
        bodyEn:
          'Honest, discreet inquiry before commitment—asking reliable people familiar with a prospect’s daily work or neighborhood conduct—protects both sides while avoiding idle gossip. Structured, respectful conversations during courtship covering real plans, finances, and expectations likewise accomplish far more than polite surface small talk.',
        citationIds: ['REF-T-009', 'REF-T-014'],
      },
      {
        key: 'honesty_about_health_and_obligations',
        headingAr: 'الشفافية الأخلاقية تجاه الأمور الجوهرية والالتزامات القائمة',
        headingEn: 'Ethical Transparency Around Health and Major Obligations',
        epistemicTag: 'I',
        bodyAr:
          'تقضي الأمانة بعدم إخفاء الأمور الجوهرية التي تؤثر مباشرة في قرار الشريك وحياته المشتركة، مثل الأمراض المزمنة المعيقة، أو الديون الكبيرة، أو المسؤوليات العائلية الملزمة، مع حفظ الخصوصية تجاه الأخطاء القديمة التي لا أثر حاليًا لها ولا حق لأحد في التشهير بها. فالثقة التي تُبنى على الصراحة المنضبطة منذ البداية أرسخ بكثير من بيت ينهار عند اكتشاف المفاجآت بعد العقد.',
        bodyEn:
          'Integrity calls for honest disclosure of serious factors materially shaping shared life—major chronic health conditions, substantial debt, or binding family obligations—while preserving privacy around unrelated past missteps. Trust founded on measured honesty endures far better than shock discoveries unraveling trust after vows.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'calm_decision_and_dignified_no',
        headingAr: 'حفظ كرامة الطرفين عند عدم التوافق والاعتذار المبكر',
        headingEn: 'Dignified Respect When Walking Away from a Poor Fit',
        epistemicTag: 'I',
        bodyAr:
          'ليست نهاية فترة تعارف دون نصيب فشلًا أو عارًا، بل نجاح وقائي يحمي إنسانين من شراكة مرهقة غير مناسبة. وتتجلى الأخلاق الرفيعة عند الاعتذار بلطف وستر كامل ودون كشف عيوب أو تجريح، مع التمسك بالأمل الواثق بأن الوضوح المبكر أرحم وأكرم من ندم متأخر يصعب تداركه.',
        bodyEn:
          'Ending courtship cleanly when fit feels wrong is never shameful failure—it is compassionate foresight sparing two people years of avoidable mismatch. Stepping back with gentleness, privacy, and zero disparagement honors everyone and preserves dignity better than delayed regret.',
        citationIds: ['REF-I-001', 'REF-S-005'],
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-S-005', 'REF-T-009', 'REF-P-031', 'REF-P-006', 'REF-T-014', 'REF-I-001'],
  },

  'M07.B02.C01.S01.A03': {
    articleId: 'M07.B02.C01.S01.A03',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يعالج الفجوة المدمّرة بين التوقعات الخيالية والواقع الزوجي الحي ويبني ثقافة المراجعة الهادئة.',
      importanceEn: 'Closes the harmful gap between idealized fantasy and living marriage through candid, revisable expectations.',
      scopeAr: 'مصادر التوقعات غير الواقعية، أثر المنصات الرقمية، الدليل الطولي، ومهارة التصريح والتفاوض المبكر.',
      scopeEn: 'Origins of unrealistic scripts, digital comparisons, empirical marriage curves, and open revision.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل وقائي وتطبيقي لرفع واقعية الوعي الزوجي.',
      sizeRationaleEn: 'Preventive marital subtopic grounding realistic shared expectations.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'hidden_expectations_clash',
        headingAr: 'كيف تصنع التوقعات الصامتة خيبات متكررة في السنوات الأولى',
        headingEn: 'How Unspoken Expectations Breed Early Disillusionment',
        epistemicTag: 'I',
        bodyAr:
          'يتزوج كثير من الناس وفي أذهانهم سيناريو خفي كامل لكيفية سير الحياة المنزلية، وكيف تُقضى العطل، وكيف يعبر الشريك عن حبه، ومتى تُزار العائلة، مستمدًا غالبًا من بيت الطفولة أو الدراما والمنصات الرقمية. وحين يفشل الطرف الآخر في تنفيذ نصّ لم يقرأه أصلًا، يشتعل الغضب والشعور بالغدر رغم غياب سوء النية.\n\nوتنقل الواقعية الرصينة العلاقة من هذا الإحباط الصامت إلى حوار شفاف يكشف ما يتوقعه كل طرف ويختبر إمكانية تحقيقه بإنصاف.',
        bodyEn:
          'Most couples enter marriage carrying invisible scripts detailing how weekends run, how love looks, when relatives visit, and who initiates repair—assembled quietly from childhood homes, fiction, and social media. When a spouse fails to perform an unshared script, anger flares as though trust were betrayed even when malice never existed.\n\nRealistic maturity brings quiet expectations out into daylight where both people can examine and negotiate them fairly.',
        citationIds: ['REF-I-001', 'REF-P-031'],
      },
      {
        key: 'honeymoon_myth_and_reality',
        headingAr: 'الانتقال الطبيعي من حماس البدايات إلى استقرار الشراكة الواقعية',
        headingEn: 'Moving Gracefully from Early Romance to Enduring Partnership',
        epistemicTag: 'P',
        bodyAr:
          'تشير الدراسات الطولية التي راجعها كارني وبرادبوري وغوتمان إلى أن هدوء حدة الحماس العاطفي الفوري خلال السنوات الأولى أمر شائع وطبيعي لا يعني موت الحب أو فشل الزواج. فالرابطة الناضجة تتطور من انبهار مثالي سريع إلى ألفة عميقة وأمان متراكم وصداقة عملية تصمد أمام المرض وضيق الرزق وإرهاق تربية الصغار.\n\nومن يساوي بين الحب وبين الإثارة المتواصلة يظل في قلق دائم ويهدر فرصة الاستمتاع بالسكينة الحقيقية التي تكبر مع الأيام.',
        bodyEn:
          'Longitudinal findings reviewed by Karney, Bradbury, and Gottman note that softening of initial romantic intensity during early years reflects natural transition rather than failing love. Durable bonds mature from dizzy novelty into deep reliability, warm friendship, and shared resilience through illness, tight budgets, and parenting fatigue.\n\nEquating love solely with perpetual fireworks traps couples in needless anxiety while hiding the calmer joy of lasting companionship.',
        citationIds: ['REF-P-031', 'REF-P-030'],
      },
      {
        key: 'social_media_distortions',
        headingAr: 'تأثير الصور المنتقاة في تضخيم المقارنات الظالمة بالآخرين',
        headingEn: 'How Curated Online Highlights Skew Everyday Expectations',
        epistemicTag: 'I',
        bodyAr:
          'تعرض المنصات الرقمية لحظات احتفالية منسّقة وسفريات مثالية وهدايا مصوّرة من حياة الآخرين دون أي إشارة إلى ساعات الإرهاق أو الخلاف أو التخطيط المالي الشاق خلف الكاميرا. ويدفع الانغماس غير الواعي في هذه المشاهد كثيرًا من الأزواج إلى استصغار ما يملكونه من خير وأمان حقيقي، والشعور المستمر بأن حياتهم ناقصة مقارنة بوهم مجمّل.\n\nوتحمي القناعة الواعية البيتَ حين يقارن الزوجان حياتهما بقيمهما وقدراتهما الواقعية لا بعدسات التسويق.',
        bodyEn:
          'Digital feeds spotlight staged celebrations, immaculate rooms, and luxury gifts stripped of behind-the-scenes fatigue, budgeting, and ordinary tension. Unchecked comparison tricks couples into minimizing genuine peace inside their own home while chasing polished illusions engineered for clicks.\n\nGrounded contentment guards partnership by measuring progress against real values and resources rather than marketing lenses.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'quranic_realism_about_trial',
        headingAr: 'واقعية القرآن الكريم تجاه تقلب الحياة واجتماع الود والمشقة',
        headingEn: 'Quranic Realism Regarding Life’s Alternating Ease and Strain',
        epistemicTag: 'Q',
        bodyAr:
          'لا يعد القرآن الكريم المؤمنين بدنيا خالية من التعب والابتلاء، بل يرسخ أن الحياة الإنسانية طبيعةً تتراوح بين اليسر والعسر، وأن السكينة الزوجية مشروع متواصل يُصان بالمودة والرحمة والصبر الجميل والمعاشرة بالمعروف. ويقي هذا التصور الواقعي الزوجين من الذعر عند ظهور أول عثرة اقتصادية أو أسرية، ويعيد تركيزهما على حسن التصرف والتكاتف.',
        bodyEn:
          'The Quran never promises hardship-free bliss on earth; it teaches that human life moves honestly between ease and strain, and marital tranquility grows as an ongoing practice guarded by mercy, kindness, and patient fairness. Grounded realism keeps couples steady during financial or family storms rather than panicking at the first cloud.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'distinguishing_standards_from_wishes',
        headingAr: 'الفصل الواعي بين الحقوق الأساسية وبين الأمنيات القابلة للتكيف',
        headingEn: 'Separating Core Rights from Adaptable Preferences',
        epistemicTag: 'I',
        bodyAr:
          'من أنفع المهارات تصنيف التوقعات إلى ثلاث دوائر واضحة: حقوق وثوابت لا يُتسامح في المساس بها كالأمان الجسدي والنفسي والصدق والعدل؛ وتفضيلات مهمة تُحسم بالحوار والتناوب المرن كأسلوب الادخار والتربية؛ وكماليات وأمنيات جانبية لا يصح أن تهدم استقرار البيت إن تأخرت أو تعذرت. ويخفف هذا الفرز من استنزاف الطاقة في معارك صغيرة على حساب القضايا الكبرى.',
        bodyEn:
          'Sorting expectations into three calm tiers cuts needless friction: non-negotiable rights such as safety, decency, honesty, and equity; important lifestyle preferences settled through flexible compromise; and nice-to-have wishes that should never fracture peace when delayed. Clear prioritization spares emotional energy for what truly holds a home together.',
        citationIds: ['REF-I-001', 'REF-P-030'],
      },
      {
        key: 'revising_expectations_across_stages',
        headingAr: 'ضرورة تحديث التوقعات مع قدوم الأبناء وتبدّل مراحل العمر',
        headingEn: 'Refreshing Expectations Across Parenting and Aging Seasons',
        epistemicTag: 'P',
        bodyAr:
          'ما ينجح في عام الزواج الأول قد لا يلائم عام ولادة الطفل الأول ولا مرحلة المراهقة ولا مرض أحد الوالدين المسنين. وتشير أبحاث التكيف الزوجي إلى أن الأزواج الذين يجلسون بصراحة هادئة لإعادة ضبط التوزيع والوقت مع كل انتقال كبير يتجاوزون الضغوط بسلاسة أعلى بكثير ممن يتمسكون بجدول قديم انتهت صلاحيته.',
        bodyEn:
          'Arrangements built for a newlywed year rarely fit newborn nights, adolescent schedules, or caring for aging parents. Adaptive couples who pause candidly to recalibrate roles and expectations at major life turns weather strain far better than partners clinging stubbornly to outdated routines.',
        citationIds: ['REF-P-031', 'REF-P-030'],
      },
      {
        key: 'gratitude_over_deficit_lens',
        headingAr: 'الانتقال من عدسة النقص الدائم إلى الامتنان الواقعي الفاعل',
        headingEn: 'Shifting from Constant Deficit Hunting to Grounded Gratitude',
        epistemicTag: 'I',
        bodyAr:
          'حين يراقب الطرفان فقط مواضع التقصير، يتضخم الإحساس بالظلم وتفتر الهمة في العطاء. أما التوازن الذي يجمع بين الاعتراف الواضح بما يستحق التطوير وبين التقدير الصادق لما هو جميل وموجود فعلًا، فيخلق دافعية إيجابية تيسر التغيير وتبقي القلب دافئًا.',
        bodyEn:
          'Fixating exclusively on flaws swells resentment and drains generosity on both sides. Pairing honest discussion of genuine adjustments with sincere appreciation for real strengths already present keeps warmth alive and invites willing change.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-031', 'REF-P-030', 'REF-Q-001'],
  },

  'M07.B02.C01.S01.A04': {
    articleId: 'M07.B02.C01.S01.A04',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجسّد المودة والرحمة كركيزتين عمليتين في السلوك اليومي لا شعارًا عاطفيًا مؤقتًا، ويمنع توظيفهما للتستر على الأذى.',
      importanceEn: 'Embodies affection and mercy as lived daily conduct rather than passing sentiment or excuse for harm.',
      scopeAr: 'التأصيل القرآني والنبوي، لغة التقدير والإصغاء، التمييز عن الرومانسية العابرة، ورعاية الزوجين في الشدة.',
      scopeEn: 'Quranic and Prophetic mercy, positive regard in empirical research, endurance during strain, and safe limits.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل وجداني وأخلاقي مركزي في قلب كتاب الزواج.',
      sizeRationaleEn: 'Heart-of-book relational subtopic uniting revelation and evidence.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'affection_and_mercy_distinct',
        headingAr: 'المودة والرحمة: معنيان متكاملان يتخطيان الإعجاب العابر',
        headingEn: 'Affection and Mercy: Two Complementary Pillars Beyond Passing Sparks',
        epistemicTag: 'Q',
        bodyAr:
          'جعل القرآن الكريم غاية الاجتماع الزوجي قائمة على ثلاث كلمات بالغة العمق: السكن والمودة والرحمة. فالمودة تمثل الدفء الفاعل الظاهر في الكلمة اللطيفة واللمسة الحانية والاهتمام اليومي، بينما تتجلى الرحمة على أروع وجهها حين يضعف أحد الطرفين أو يمرض أو يخطئ أو يتقدم به العمر فيجد قلبًا رفيقًا يستره ويسانده ولا يخذله عند أول انكسار.\n\nوبهذا المعنى الواسع تبقى العلاقة محمية حتى في الأوقات التي يهدأ فيها الحماس العاطفي الأول.',
        bodyEn:
          'The Quran anchors marriage in three luminous words: tranquility, affection, and mercy. Affection breathes outward through tender words, warmth, and everyday care; mercy steps forward strongest whenever a partner grows weary, falls ill, stumbles, or ages—offering steadfast shelter rather than withdrawal or harshness.\n\nTogether those pillars hold partnership firmly even when early intensity quiets.',
        citationIds: ['REF-Q-001', 'REF-Q-002'],
      },
      {
        key: 'prophetic_tenderness_at_home',
        headingAr: 'هدي الرحمة اليومية ومشاركة شؤون البيت في السنة النبوية الصحيحة',
        headingEn: 'Everyday Tenderness and Shared Care in Authentic Sunnah',
        epistemicTag: 'S',
        bodyAr:
          'تقدم السنة النبوية الصحيحة صورة عملية حانية للحياة الزوجية تقوم على التواضع والملاطفة والمساعدة في شؤون المنزل وحفظ كرامة الزوجة واستشارتها وتطييب خاطرها وعدم تتبع زلاتها الصغيرة، مع التقرير الصريح بأن خيرية الإنسان تُقاس بحسن تعامله مع أهله. ولا تترك هذه السيرة أي مجال للصورة القاسية التي تربط الرجولة بالعبوس والتجهم والانعزال عن عواطف البيت.',
        bodyEn:
          'Authentic Prophetic guidance depicts home life filled with gentleness, playful warmth, practical help with chores, honest consultation, and refusing to magnify minor slips—explicitly tying true goodness to kindness toward one’s family. That living example leaves zero room for caricatures equating strength with grim silence or emotional distance.',
        citationIds: ['REF-S-002', 'REF-S-005'],
      },
      {
        key: 'positive_regard_science',
        headingAr: 'رصد المودة والتقدير اليومي في أبحاث الاستقرار الزوجي',
        headingEn: 'Daily Warmth and Turning Toward in Empirical Marriage Research',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث غوتمان وليفنسون أن استمرارية الدفء داخل البيت لا تعتمد على رحلات استثنائية مرة في العام، بل على ما يُسمّى «الالتفات الإيجابي» نحو الإشارات الصغيرة اليومية: كرفع النظر عن الهاتف عند حديث الشريك، والسؤال الصادق عن يومه، والاحتفاء بنجاحه الصغير، والتعبير اللفظي عن الامتنان للأشياء الاعتيادية كإعداد الطعام أو تدبير شؤون الأسرة.\n\nهذه الإيداعات الصغيرة المستمرة تصنع رصيد ثقة ومودة يعين الزوجين على امتصاص الأزمات المفاجئة دون انهيار.',
        bodyEn:
          'Gottman and Levenson’s observations demonstrate that lasting warmth rarely depends on grand annual vacations; it thrives on small everyday turns toward one another—setting a phone down when a spouse speaks, asking genuinely about their day, celebrating modest wins, and thanking ordinary labor.\n\nSteady tiny deposits construct an emotional cushion helping couples weather sudden storms intact.',
        citationIds: ['REF-P-030', 'REF-P-008'],
      },
      {
        key: 'mercy_during_stress_and_illness',
        headingAr: 'الرحمة عند المرض والضيق المادي وتقلّب الطاقة البشرية',
        headingEn: 'Mercy Through Illness, Financial Strain, and Shifting Energy',
        epistemicTag: 'I',
        bodyAr:
          'أصدق اختبار للرحمة هو كيف يقف الزوجان معًا عند هبوط الطاقة أو فقدان العمل أو الإصابة بمرض جسدي أو نفسي مزمن. فالرحمة هنا تعني تخفيف اللوم، وعدم تعيير الطرف الآخر بضعفه أو حاجته، والبحث العملي المشترك عن العلاج أو الدعم الاجتماعي والمالي، وحماية أمل الأسرة أمام الأبناء بدل نشر الهلع أو الشماتة.',
        bodyEn:
          'Mercy meets its truest test during depleted energy, job loss, or chronic physical and mental illness. It responds by lowering blame, refusing to weaponize temporary weakness, pursuing clinical or practical help side by side, and steadying children’s peace instead of spreading panic.',
        citationIds: ['REF-I-001', 'REF-P-008'],
      },
      {
        key: 'gentle_correction_and_forgiveness',
        headingAr: 'العفو المتزن عن الهفوات الصغيرة وفصل الخطأ عن الهوية',
        headingEn: 'Graceful Forgiveness for Small Slips Without Keeping Ledgers',
        epistemicTag: 'I',
        bodyAr:
          'يُعكّر تتبع الزلات اليومية وتضخيم الهفوات العفوية صفاء البيت، بينما تحمي الرحمة الألفة عبر التغافل الحكيم عمّا لا يضر، وتقبل الاعتذار الصادق دون إعادة فتح ملفات قديمة في كل نقاش جديد. ويتوازى هذا العفو الرحيم مع الصراحة في الأمور الجوهرية بحيث لا تتراكم الضغائن المكتومة خلف قناع الصبر.',
        bodyEn:
          'Keeping fierce ledgers over minor slips corrodes peace, whereas merciful discretion overlooks harmless friction and accepts genuine apology without dredging up years of closed history. Balanced grace still speaks truthfully about meaningful issues so quiet resentment never festers beneath silence.',
        citationIds: ['REF-I-001', 'REF-S-005'],
      },
      {
        key: 'mercy_never_covers_abuse',
        headingAr: 'تمييز جوهري: الرحمة لا تبرر القبول بالعنف أو الإذلال المستمر',
        headingEn: 'Essential Boundary: Mercy Never Excuses Ongoing Harm or Abuse',
        epistemicTag: 'Q',
        bodyAr:
          'تؤكد موسوعة الزاهد بوضوح حاسم أن الرحمة بين الزوجين لا تُفسَّر أبدًا على أنها التزام المظلوم بمسامحة المعتدي تلقائيًا بينما يستمر الإيذاء الجسدي أو النفسي أو المالي دون توقف أو محاسبة. فالرحمة الحقة تمنع الظلم قبل وقوعه، وتحمي الضعيف وتوقِف المتعدي عند حده بعدل وحزم، وتوجّه عند الخطر إلى طلب الحماية والرعاية المهنية.',
        bodyEn:
          'Zahed affirms unambiguously that marital mercy never obligates a harmed partner to excuse relentless physical, emotional, or financial abuse while mistreatment continues unchecked. Genuine mercy prevents harm, protects the vulnerable, holds wrongdoing accountable, and welcomes protective or clinical intervention whenever danger exists.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'cultivating_daily_warmth',
        headingAr: 'عادات عملية بسيطة تجدد المودة وسط زحام الحياة',
        headingEn: 'Modest Habits That Keep Warmth Alive Inside Busy Weeks',
        epistemicTag: 'I',
        bodyAr:
          'يمكن تجديد روح المودة بخطوات يسيرة لا تتطلب موارد كبيرة: ترحيب دافئ عند اللقاء، ورسالة لطيفة قصيرة وسط ضغط العمل، وموعد أسبوعي ثابت خالٍ من الشاشات والأعباء الإدارية، ومشاركة ذكر ودعاء صادق بالخير والسكينة للبيت. هذه اللمسات المستمرة تحول المودة والرحمة من قيمة نظرية إلى واقع حي يُشعر كل طرف بأنه في مأمن حقيقي.',
        bodyEn:
          'Warmth stays vibrant through modest repeatable habits: gentle greetings upon returning home, an encouraging mid-day note, one screen-free hour weekly beyond logistics, and quiet mutual goodwill. Simple consistency turns affection and mercy from ideals on a page into felt everyday shelter.',
        citationIds: ['REF-P-030', 'REF-S-002'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-Q-002', 'REF-S-002', 'REF-S-005', 'REF-P-030', 'REF-P-008', 'REF-I-001'],
  },
};
