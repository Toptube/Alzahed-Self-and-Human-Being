import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M08.B01 (Part A: A01–A05)
 * Social Relations & Civic Ethics — Getting to Know Others, Friendship, Companionship, Neighborliness, Kinship Ties.
 */

const PHASE41_DATE = '2026-12-29';
const NOTE_AR =
  'أُعيد تأليف هذا المدخل ضمن الدفعة الثانية د من المرحلة الحادية والأربعين وفق معيار الجودة الموسوعي المرن المعتمد في الإصدار التاسع والثلاثين، مع ربط فلسفة الزهد وأخلاق الفرسان والرحمة بالسلوك العملي دون وعظ جاف أو تكرار.';
const NOTE_EN =
  'Re-authored in Phase 41 Batch 2D (v41.0.0) under the flexible encyclopedic quality standard established in v39.0.0, tying disciplined restraint (zuhd), chivalrous ethics, and mercy directly to practical social conduct without preachiness.';
const REV_AR =
  'اجتاز الفحص الآلي للمرحلة الحادية والأربعين؛ لم تبدأ المراجعة البشرية الشرعية أو النفسية أو الاجتماعية المتخصصة بعد.';
const REV_EN =
  'Passed automated Phase 41 quality verification; human Sharia, psychological, and social specialist reviews have not started yet.';

const LANG_META = {
  ar: { status: 'original_reference' as const, humanReviewed: false },
  en: { status: 'independent_authored' as const, humanReviewed: false, sourceAnchorLang: 'ar' as const },
};

export const REAUTHORED_V41_M08_B01_A: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M08.B01.C01.S01.A01': {
    articleId: 'M08.B01.C01.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسي أدب التعارف الإنساني القائم على الفضول الكريم ونبذ الأحكام المسبقة وصيانة كرامة الآخر.',
      importanceEn: 'Grounds human acquaintance in dignified curiosity, reducing prejudice, and practical openness beyond stereotypes.',
      scopeAr: 'التعارف القرآني، نظرية التواصل بين الجماعات لبيتيغرو وتروب، التواضع والإنصات، والحدود الواعية.',
      scopeEn: 'Quranic mutual knowing, Pettigrew & Tropp intergroup contact meta-analysis, humility, and healthy boundaries.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تأسيسي لكتاب العلاقات الاجتماعية في المجلد الثامن.',
      sizeRationaleEn: 'Opening civic-relations subtopic for Volume VIII.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'acquaintance_over_suspicion',
        headingAr: 'التعارف جسر إنساني يحول الغرابة إلى فهم واحترام',
        headingEn: 'Acquaintance as a Bridge Turning Strangeness Into Respect',
        epistemicTag: 'Q',
        bodyAr:
          'يتخذ القرآن الكريم من التنوع البشري في الشعوب والقبائل والثقافات منطلقًا لدعوة بالغة الرقي هي «التعارف» لا التنافر أو التعالي. فالإنسان حين ينغلق في دائرته الضيقة ويعتمد على الإشاعات والانطباعات البعيدة ينمو في قلبه الخوف من المختلف، أما حين يبادر إلى اللقاء الكريم والسؤال المهذب يكتشف سريعًا المشتركات الإنسانية العميقة التي توحد القلوب رغم تباين العادات والأساليب.\n\nويرتبط هذا المعنى في روح الزهد بالتحرر من الكبر وتضخم الأنا، إذ لا يتعالى الزاهد الصادق بأصله أو مظهره على خلق الله بل يلقاهم ببشاشة وتواضع وإنصاف.',
        bodyEn:
          'The Quran turns human variety across nations, tongues, and cultures directly toward one luminous calling: mutual knowing rather than tribal fear or superiority. Remaining trapped inside echo chambers feeds suspicion of anyone unfamiliar; stepping forward with calm courtesy reveals shared humanity beneath surface differences.\n\nRooted in authentic restraint (zuhd), dignified openness strips away ego and status-posting—meeting every stranger with unpretentious grace.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'intergroup_contact_evidence',
        headingAr: 'الدليل التلوي لبيتيغرو وتروب حول أثر التواصل المباشر في خفض التحيز',
        headingEn: 'Meta-Analytic Evidence from Pettigrew and Tropp on Reducing Bias',
        epistemicTag: 'P',
        bodyAr:
          'أثبتت المراجعة التلوية الضخمة لتوماس بيتيغرو وليندا تروب — التي حللت مئات الدراسات عبر ثقافات متعددة — أن التواصل المباشر والمستمر بين أفراد ينتمون إلى مجموعات مختلفة يخفض بدرجة واضحة ومستمرة من الأحكام المسبقة والتحيز والريبة، خصوصًا حين يقوم اللقاء على التكافؤ والاحترام والأهداف المشتركة والتعاون العملي. كما توضح الأبحاث أن أثر التواصل الإيجابي يمتد عبر تعاطف أوسع يلين النظرة نحو المختلف عمومًا.',
        bodyEn:
          'Thomas Pettigrew and Linda Tropp’s landmark meta-analysis across hundreds of studies demonstrates that steady face-to-face contact across distinct groups reliably lowers prejudice and suspicion—strongest where equality, respect, and shared practical goals anchor the meeting. Positive familiarity broadens empathy well beyond a single acquaintance.',
        citationIds: ['REF-P-045'],
      },
      {
        key: 'heritage_manners_of_meeting',
        headingAr: 'أدب المبادرة والفطنة في التراث الاجتماعي والأخلاقي',
        headingEn: 'Gracious First Meetings and Discernment in Classical Ethics',
        epistemicTag: 'T',
        bodyAr:
          'تؤكد كتب الأدب الأخلاقي أهمية طلاقة الوجه، وإفشاء التحية، والإنصات أكثر من التباهي بالنفس عند اللقاءات الأولى، واختبار معادن الناس بالمعاملة الواقعية لا بالأحكام السريعة أو المظاهر البراقة. وتجمع أخلاق الفروسية الراقية بين الترحيب الواسع بالجميع وبين التدرج المتعقّل في كشف الأسرار الخاصة ومنح الثقة العميقة.',
        bodyEn:
          'Classical social ethics commend warm greetings, calm posture, and listening over self-display during first encounters, reserving deep trust for real conduct witnessed over time. Noble chivalry welcomes everyone generously while exercising composed discretion around private vulnerabilities.',
        citationIds: ['REF-T-014', 'REF-I-001'],
      },
      {
        key: 'listening_beyond_first_impressions',
        headingAr: 'التمهل قبل إطلاق الأحكام وتجنب فخ القوالب الجاهزة',
        headingEn: 'Pausing Quick Labels and Letting People Introduce Themselves',
        epistemicTag: 'I',
        bodyAr:
          'يتعجل الذهن كثيرًا إلى تصنيف الغريب في ثوانٍ اعتمادًا على لهجته أو مهنته أو لباسه أو عمره. ويقترح التعارف الناضج استبدال هذه الاختصارات المتسرعة بأسئلة خفيفة لطيفة لا تتعدى على الخصوصية، تعطي الشخص فرصة لتقديم نفسه كما هو لا كما تتخيله قوالب الشائعات.',
        bodyEn:
          'Rapid mental shortcuts sort strangers in seconds by accent, job, dress, or background. Mature acquaintance pauses those reflexes and offers light, respectful curiosity so living persons can reveal themselves honestly.',
        citationIds: ['REF-I-001', 'REF-P-045'],
      },
      {
        key: 'healthy_privacy_in_acquaintance',
        headingAr: 'التوازن بين اللطف الاجتماعي وصيانة الحدود الشخصية',
        headingEn: 'Warmth Paired with Wise Privacy Early On',
        epistemicTag: 'I',
        bodyAr:
          'لا يتطلب حسن التعارف إفشاء تفاصيل حياتك الأسرية أو أمورك المالية لشخص التقيت به للتو، ولا يبرر توجيه أسئلة متطفلة حول الزواج أو الدخل أو المرض. فالبشاشة المحترمة التي تحفظ خصوصية الجميع تصون الأمان الاجتماعي وتجعل التعارف مريحًا وغير مرهق.',
        bodyEn:
          'Being welcoming never calls for dumping private family history on a brand-new acquaintance or probing into income, marriage plans, or health. Courteous boundaries keep early connection light, safe, and easy.',
        citationIds: ['REF-I-001', 'REF-T-014'],
      },
      {
        key: 'digital_vs_real_acquaintance',
        headingAr: 'التعارف الواقعي والرقمي: الفطنة والتحقق في الفضاء المفتوح',
        headingEn: 'Navigating Online Introductions with Realism and Safety',
        epistemicTag: 'I',
        bodyAr:
          'أضافت المنصات الرقمية سبلًا واسعة للتعارف المهني والثقافي، لكنها تقتضي حذرًا إضافيًا لحماية الخصوصية والتحقق من الهوية والمصداقية قبل الثقة المالية أو اللقاء الفردي. ويظل اللقاء الواقعي التدريجي في بيئات عامة وآمنة هو الاختبار الأصدق للأخلاق والاتساق.',
        bodyEn:
          'Online spaces widen cultural and professional introductions yet demand calm verification before trusting financial requests or private meetups. Gradual familiarity in safe public settings remains the clearest gauge of character.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'everyday_fruit_of_openness',
        headingAr: 'ثمار التعارف الكريم في توسيع السكينة وتقليل الوحشة المجتمعية',
        headingEn: 'How Everyday Openness Softens Loneliness Across Communities',
        epistemicTag: 'I',
        bodyAr:
          'تحية دافئة للجار الجديد، أو حديث قصير محترم مع زميل عمل، أو ابتسامة طيبة في الحي والمواصلات، تكسر جدران الغربة الصامتة وتبني نسيجًا اجتماعيًا رحيمًا يشعر فيه الإنسان بالأمان والانتماء وسط مجتمعه.',
        bodyEn:
          'Small courtesies—welcoming a newcomer, speaking kindly with colleagues, greeting neighbors calmly—quietly dissolve isolation and weave humane belonging across everyday civic life.',
        citationIds: ['REF-P-045', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-I-001', 'REF-P-045', 'REF-T-014'],
  },

  'M08.B01.C01.S01.A02': {
    articleId: 'M08.B01.C01.S01.A02',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسي الصداقة الصادقة كرافد صحي وأخلاقي عميق يرتبط بروح الوفاء والإنصاف دون مصالح عابرة أو تعلق مرضي.',
      importanceEn: 'Grounds loyal friendship as a measurable health pillar anchored in honesty, chivalry, and mutual fairness.',
      scopeAr: 'مراجعة هولت-لونستاد التلوية، أدب ابن مسكويه وابن حزم، السنة النبوية في الصديق، والحدود الواضحة.',
      scopeEn: 'Holt-Lunstad meta-analysis, Ibn Miskawayh and Ibn Hazm ethics, Prophetic loyalty, and healthy boundaries.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل اجتماعي وأخلاقي مركزي في كتاب العلاقات الاجتماعية.',
      sizeRationaleEn: 'Core social-relations subtopic in Volume VIII.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'friendship_health_and_soul',
        headingAr: 'الصداقة الحقيقية ضرورة صحية وإنسانية لا مجرد تسلية عابرة',
        headingEn: 'True Friendship as a Core Pillar of Health and Human Depth',
        epistemicTag: 'P',
        bodyAr:
          'تُثبت المراجعة التلوية الشهيرة لجوليان هولت-لونستاد وتيموثي سميث وبرادلي لايتون أن قوة الروابط الاجتماعية الدافئة ترتبط بانخفاض ملموس في مخاطر الوفاة المبكرة وتحسن واضح في الصحة النفسية والبدنية يفوق أثر عوامل صحية مادية كثيرة. فالصداقة الصادقة التي يجد فيها الإنسان من يستمع إليه بإنصاف ويشاركه الفرح ويقف إلى جواره في الشدّة تحمي القلب والعقل من وطأة العزلة والاستنزاف.\n\nولا تتطلب هذه القيمة حشدًا كبيرًا من المعارف، بل بضعة أصدقاء أوفياء يصدق معهم الودّ وتطمئن معهم النفس.',
        bodyEn:
          'Julianne Holt-Lunstad, Timothy Smith, and Bradley Layton’s landmark meta-analysis shows that robust, warm social ties predict markedly lower mortality risk and stronger physical and mental health—comparable in scale to major lifestyle determinants. Trusted friends soften hardship, share ordinary joy, and protect heart and mind from chronic isolation.\n\nDepth reliably beats crowd size: a handful of steady, honest friends outweighs dozens of shallow contacts.',
        citationIds: ['REF-P-046'],
      },
      {
        key: 'classical_ethics_of_friendship',
        headingAr: 'موازين الصداقة النبيلة عند ابن مسكويه وابن حزم الأندلسي',
        headingEn: 'Enduring Friendship Ethics in Ibn Miskawayh and Ibn Hazm',
        epistemicTag: 'T',
        bodyAr:
          'حلّل ابن مسكويه في تهذيب الأخلاق أصناف الصداقة فميّز بين صداقة المنفعة السريعة التي تنقضي عند انتهاء المصلحة، وبين صداقة الفضيلة التي تعين الإنسان على الخير والاتزان وتصمد عند تقلب الأيام. وأضاف ابن حزم في الأخلاق والسير وصايا عملية دقيقة لحفظ المودة: صدق النصح في السر، وترك المراء العقيم في المجالس، وحفظ غيبة الصديق، والإنصاف عند الخلاف، والتماس العذر قبل سوء الظن.',
        bodyEn:
          'Ibn Miskawayh distinguished fleeting alliances of convenience from friendships rooted in shared virtue that endure shifting fortunes. Ibn Hazm added razor-sharp daily care: offering candid counsel privately, skipping petty point-scoring, guarding a friend’s reputation in their absence, and giving generous benefit of the doubt.',
        citationIds: ['REF-T-003', 'REF-T-004'],
      },
      {
        key: 'prophetic_loyalty_and_sincerity',
        headingAr: 'الوفاء الصادق وحب الخير للغير في السنة النبوية الصحيحة',
        headingEn: 'Loyalty, Goodwill, and Honesty in Authentic Sunnah',
        epistemicTag: 'S',
        bodyAr:
          'تُرسّخ السنة النبوية الصحيحة أخلاق الفروسية في الصداقة عبر حفظ الوفاء بعد الفراق أو الرحيل، ونصرة الصديق بالحق لا بالباطل، ومحبة الخير له دون حسد أو شماتة، والتصريح بالمودة الطيبة. فالنصيحة الحقيقية تمنع الصديق من الوقوع في الظلم أو إيذاء نفسه برفق وشجاعة، ولا تجامله مجاملةً باردة تخدعه وتضره.',
        bodyEn:
          'Authentic Sunnah grounds noble friendship in enduring loyalty, honest goodwill free of envy, and chivalrous courage standing beside truth rather than cheering a friend’s mistakes. Genuine affection speaks gently when someone drifts toward harm rather than flattering them downward.',
        citationIds: ['REF-S-001'],
      },
      {
        key: 'zuhd_in_friendship_expectations',
        headingAr: 'التحرر من التعلق المفرط وأخلاق الفرسان في التعامل مع عثرات الأصدقاء',
        headingEn: 'Measured Expectations and Grace Toward Friends’ Human Limits',
        epistemicTag: 'I',
        bodyAr:
          'يعكس الزهد في العلاقات الاجتماعية نضجًا هادئًا يحرر الصداقة من التملك والغيرة المرهقة؛ فلا يطالب الصديق صديقه بالتفرغ المطلق له ولا يحاسبه على كل تأخير عابر في الرد، بل يعامله بكرم وسعة صدر ويفرح بنجاحه دون مقارنة أو استعلاء.',
        bodyEn:
          'Healthy detachment (zuhd) shields friendship from possessiveness or scorekeeping—rejoicing in a friend’s success without envy, granting relaxed space around busy seasons, and meeting modest slips with steady grace.',
        citationIds: ['REF-I-001', 'REF-T-004'],
      },
      {
        key: 'maintaining_friendship_over_years',
        headingAr: 'صيانة الصداقة وسط انشغال العمل والأسرة وتغيّر المدن',
        headingEn: 'Keeping Warmth Alive Across Busy Careers and Distance',
        epistemicTag: 'I',
        bodyAr:
          'تذبل كثير من الصداقات الطيبة لا بسبب خصومة، بل بسبب الإهمال المتراكم وافتراض أن الصداقة ستبقى وحدها إلى الأبد. وتكفي لمسات بسيطة صادقة — رسالة اطمئنان بلا طلب مصلحة، ومكالمة دافئة كل عدة أسابيع، وتذكر المناسبات المهمة والمرض — لإبقاء الرابطة حيّة متجددة عبر العقود.',
        bodyEn:
          'Good friendships fade far more often from silent drift than dramatic conflict. Simple unselfish touches—checking in without needing a favor, occasional warm calls, showing up during illness or milestones—carry real closeness across decades.',
        citationIds: ['REF-P-046', 'REF-I-001'],
      },
      {
        key: 'healthy_boundaries_and_exit',
        headingAr: 'الوعي بالفرق بين الصداقة الوفية وبين العلاقة الاستغلالية',
        headingEn: 'Recognizing One-Sided Extraction and Setting Fair Limits',
        epistemicTag: 'I',
        bodyAr:
          'حين تنحصر العلاقة في طلب المنافع المالية أو العاطفية مع غياب كامل عند الشدة، أو تتكرر فيها السخرية وإفشاء الأسرار والضغط على القيم الأخلاقية، تقتضي كرامة الإنسان تعديل المسافة بهدوء وحكمة دون ضجيج أو تشهير.',
        bodyEn:
          'When a tie feeds strictly on favors while disappearing in hardship, mocks your dignity, or leaks confidences, stepping back quietly preserves self-respect without petty drama.',
        citationIds: ['REF-T-003', 'REF-I-001'],
      },
      {
        key: 'friendship_civic_blessing',
        headingAr: 'كيف تبني الصداقة الصالحة مجتمعًا أكثر تماسكًا ورحمة',
        headingEn: 'How Honest Friendships Anchor Healthier Communities',
        epistemicTag: 'I',
        bodyAr:
          'يمتد أثر الصداقة النقية خارج شخصين اثنين لتصنع دوائر تعاون وثقة تعين على العمل الخيري، وتخفف قسوة الغربة الحضرية، وتقدّم للأبناء قدوة حية في الوفاء والإنصاف والخلق الرفيع.',
        bodyEn:
          'Trustworthy friendships ripple outward into civic goodwill—softening urban loneliness, energizing shared service, and showing younger generations what steady loyalty looks like in action.',
        citationIds: ['REF-P-046', 'REF-S-001'],
      },
    ],
    refIds: ['REF-P-046', 'REF-T-003', 'REF-T-004', 'REF-S-001', 'REF-I-001'],
  },

  'M08.B01.C01.S01.A03': {
    articleId: 'M08.B01.C01.S01.A03',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح أثر الصحبة والبيئة الاجتماعية اليومية في تشكيل العادات والهمة والقيم العملية.',
      importanceEn: 'Shows how everyday companionship shapes daily habits, ambition, and lived moral steadiness.',
      scopeAr: 'التمييز عن الصداقة العميقة، أبحاث الانتماء والصحة، الهدي النبوي والتراث الأخلاقي، واختيار البيئات النافعة.',
      scopeEn: 'Companionship versus close friendship, belonging and health evidence, Prophetic analogy, and constructive circles.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل اجتماعي وأخلاقي يكمّل مفهوم الصداقة بتركيز على البيئة اليومية.',
      sizeRationaleEn: 'Complementary subtopic emphasizing everyday social environments.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'companionship_vs_friendship',
        headingAr: 'الفرق الدقيق بين الصحبة اليومية وبين الصداقة العميقة',
        headingEn: 'Companionship as Shared Environment Distinct from Intimate Friendship',
        epistemicTag: 'I',
        bodyAr:
          'لا يقضي الإنسان يومه كله مع أصدقائه المقربين فحسب، بل تحيط به دوائر واسعة من «الصحبة» في العمل والدراسة والنادي والمسجد والحي والسفر والمجتمعات الرقمية. ورغم أن العلاقة هنا قد لا تبلغ عمق الأسرار الشخصية، فإن أثرها التراكمي في لغة الفرد وعاداته ومستوى جديته وتفاؤله أو تذمره يظل هائلًا.\n\nفالمجالس المتكررة تصوغ بالتدريج ما نراه مألوفًا وطبيعيًا وما نستغربه أو نرفضه.',
        bodyEn:
          'Most waking hours unfold not just beside closest confidants, but inside broader circles of companionship—classrooms, offices, teams, neighborhoods, prayer spaces, and online forums. Even without deep personal secrets, repeated company quietly tunes our vocabulary, posture toward effort, optimism, cynicism, and everyday standards.\n\nRegular circles slowly normalize what feels ordinary and what feels out of bounds.',
        citationIds: ['REF-I-001', 'REF-P-017'],
      },
      {
        key: 'prophetic_environmental_wisdom',
        headingAr: 'أثر العدوى الأخلاقية والسلوكية في السنة النبوية الصحيحة',
        headingEn: 'Environmental Influence in Authentic Prophetic Guidance',
        epistemicTag: 'S',
        bodyAr:
          'صوّرت السنة النبوية الصحيحة أثر البيئة اليومية بمثل عملي ملموس يشبه الجليس الصالح بحامل المسك والجليس السيئ بنافخ الكير؛ فالإنسان يتأثر بطيب المجلس أو دخانه حتى لو لم يشترِ شيئًا أو يجادل أحدًا. ولا يهدف هذا المثل إلى احتقار الناس أو إغلاق الباب في وجوههم، بل إلى إيقاظ وعي المرء بأن يختار برفق الأماكن التي تغذي همته وصدقه ويحفظ قلبه من الانزلاق البطيء.',
        bodyEn:
          'Authentic Sunnah captures everyday influence vividly through the perfume bearer and bellows blower: we absorb either fragrance or soot simply by lingering nearby. That metaphor never calls for arrogance toward people; it simply wakes us up to choose spaces nourishing integrity, mercy, and purpose.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'belonging_and_health_research',
        headingAr: 'أدلة الانتماء الاجتماعي والصحة النفسية في المراجعات المحكمة',
        headingEn: 'Empirical Evidence Linking Belonging and Social Health',
        epistemicTag: 'P',
        bodyAr:
          'تلتقي مراجعة روي باومايستر ومارك ليري حول الحاجة إلى الانتماء مع نتائج هولت-لونستاد حول العلاقات والصحة على تأكيد أن الاندماج المستمر في جماعات إيجابية ذات معنى يقلل القلق والوحدة ويدعم الصحة الجسدية وطول العمر. وفي المقابل ترفع البيئات الاجتماعية السامة المشبعة بالسخرية والتنمر والمقارنة الدائمة من مستوى التوتر وتضعف الانضباط الشخصي.',
        bodyEn:
          'Baumeister and Leary’s need-to-belong synthesis joins Holt-Lunstad’s mortality findings confirming that positive, purposeful belonging substantially protects mental steadiness and physical health, whereas hostile circles soaked in ridicule and gossip heighten stress and undermine self-command.',
        citationIds: ['REF-P-065', 'REF-P-046'],
      },
      {
        key: 'classical_choice_of_company',
        headingAr: 'معايير الصحبة النافعة في التراث التربوي عند ابن مسكويه',
        headingEn: 'Qualities of Elevating Companionship in Classical Ethics',
        epistemicTag: 'T',
        bodyAr:
          'يركز التراث الأخلاقي عند ابن مسكويه وغيره على ثلاث صفات عملية في الصحبة التي ترفع صاحبها: الصدق الذي لا يشجع الكسل أو الباطل، والجدية الهادئة التي تحترم الوقت والإنجاز، ورحمة القلب التي تحول دون الغيبة والشماتة. وحين تجد مجلسًا يجتمع على نفع وتواضع ومزاح كريم، تكون قد فزت بحاضنة نمو لا تُقدّر بثمن.',
        bodyEn:
          'Classical thinkers like Ibn Miskawayh highlight three practical hallmarks of worthy company: truthfulness refusing flattery, quiet respect for time and growth, and generous mercy free of backbiting or gloating.',
        citationIds: ['REF-T-003', 'REF-P-017'],
      },
      {
        key: 'zuhd_and_social_independence',
        headingAr: 'الزهد في المظاهر والتحرر من مجاراة المجالس الفارغة',
        headingEn: 'Restraint from Shallow Display and Status-Seeking Crowds',
        epistemicTag: 'I',
        bodyAr:
          'تُجسّد روح الزهد في الصحبة قدرة الإنسان على ترك مجالس التباهي المادي والغيبة المستمرة والجدل العقيم بأدب ودون استعلاء، وتوجيه وقته نحو رفقة بسيطة صادقة لا تحتاج لأقنعة الثراء أو المظهر كي يشعر المرء فيها بقيمته الإنسانية.',
        bodyEn:
          'Practicing zuhd in companionship frees people from performative crowds built around showing off, gossip, or status anxiety—preferring unpretentious spaces where worth rests on character rather than image.',
        citationIds: ['REF-I-001', 'REF-T-003'],
      },
      {
        key: 'being_good_companion_yourself',
        headingAr: 'كيف تكون أنت نفسك جليس خير وراحة للآخرين',
        headingEn: 'Becoming a Steadying, Gracious Companion for Others',
        epistemicTag: 'I',
        bodyAr:
          'بدل الاكتفاء بالبحث السلبي عن الصحبة المثالية، تبدأ أخلاق الفرسان بسؤال الذات: هل يغادر الناس مجلسي وهم أكثر هدوءًا وأملًا واحترامًا لأنفسهم أم أكثر توترًا واستنزافًا؟ فإدخال اللطف والصدق ورفض نقل الشائعات يرفع قيمة كل بيئة تحضر فيها.',
        bodyEn:
          'Chivalrous character flips the search inward: do people leave my company lighter, calmer, and more respected—or tense and drained? Bringing kindness, honesty, and clean speech elevates every room you enter.',
        citationIds: ['REF-S-002', 'REF-I-001'],
      },
      {
        key: 'curating_digital_companionship',
        headingAr: 'ترتيب الصحبة الرقمية بوعي يحمي القلب والتركيز',
        headingEn: 'Curating Digital Circles That Nourish Rather Than Drain',
        epistemicTag: 'P',
        bodyAr:
          'أصبحت الحسابات والمجتمعات التي نتابعها يوميًا جزءًا حقيقيًا من صحبتنا الحديثة. وتطبيق الميزان نفسه في تنقية المحتوى — اختيار من يعلمون نفعًا ويحترمون العقل ومغادرة دوائر الفتنة والإثارة السطحية — يصون الاتزان الذهني ويفتح الوقت للعمل والتواصل الحي.',
        bodyEn:
          'Online voices and channels now operate as everyday companions too. Following thoughtful, honest contributors while muting outrage factories preserves clarity and reclaims attention for living relationships.',
        citationIds: ['REF-P-065', 'REF-I-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-017', 'REF-S-001', 'REF-S-002', 'REF-P-065', 'REF-P-046', 'REF-T-003'],
  },

  'M08.B01.C01.S01.A04': {
    articleId: 'M08.B01.C01.S01.A04',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجسّد حق الجار كقيمة أخلاقية وحضارية عملية تخفف الوحشة وتبني أمان الحي وكرامته.',
      importanceEn: 'Frames neighborliness as living civic mercy reducing urban isolation and strengthening shared safety.',
      scopeAr: 'القرآن والسنة في حق الجار، الصحة والعلاقات الاجتماعية، حفظ الخصوصية وكف الأذى، ومبادرات الأحياء الحديثة.',
      scopeEn: 'Quranic and Prophetic neighbor duties, health links, privacy and non-harm, and practical modern etiquette.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تطبيقي للأخلاق المدنية والحياة المشتركة في المجلد الثامن.',
      sizeRationaleEn: 'Civic-ethics subtopic connecting faith and urban well-being.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'neighborliness_civic_pillar',
        headingAr: 'الجوار خط الدفاع الأول عن الأمان النفسي والتكافل اليومي',
        headingEn: 'Neighborliness as Everyday Anchor of Safety and Belonging',
        epistemicTag: 'Q',
        bodyAr:
          'في العصور الحديثة تتوسع المباني الشاهقة بينما قد يجهل الإنسان اسم من يسكن خلف الجدار الملاصق له لسنوات طويلة، فتتفاقم الوحدة والشعور بالانكشاف عند المرض أو الطوارئ. ويرفع القرآن الكريم والسنة النبوية الصحيحة حق الجار — القريب والبعيد والمسلم وغير المسلم — إلى مقام أخلاقي رفيع يتجلى في كفّ الأذى، وإفشاء السلام، وحفظ الخصوصية، والنجدة الكريمة عند الضيق.',
        bodyEn:
          'Modern apartments pack thousands side by side while households often pass years without knowing the name behind the next wall—deepening loneliness and vulnerability during illness. Both the Quran and authentic Sunnah lift duties to neighbors—close or distant, of every background—into towering everyday ethics: preventing harm, offering kind greeting, honoring privacy, and stepping up during need.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'prophetic_measure_of_faith',
        headingAr: 'ربط الإحسان إلى الجار بصدق الإيمان وأخلاق الفروسية العملية',
        headingEn: 'Tying Non-Harm and Kindness to Neighbors Directly to Faith',
        epistemicTag: 'S',
        bodyAr:
          'ترسخ السنة النبوية الصحيحة معيارًا اجتماعيًا حاسمًا بأن أمان الجار من أذى اللسان واليد والسلوك المزعج شرط في كمال الخلق والإيمان، وبأن الإحسان العملي يتحقق في أبسط الصور: خفض الصوت ليلًا، واحترام مواقف السيارات والمداخل، ومشاركة الطعام البسيط، وتفقد كبار السن والمرضى بأدب.',
        bodyEn:
          'Authentic Prophetic guidance ties safety from a neighbor’s tongue and actions directly to authentic integrity. Practical chivalry shows up inside modest details: lowering late-night noise, keeping stairways clear, sharing simple food, and checking politely on older or unwell residents.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'social_health_in_neighborhoods',
        headingAr: 'الأثر الصحي للروابط المحلية الداعمة في بحوث هولت-لونستاد',
        headingEn: 'Health Value of Supportive Ties in Holt-Lunstad’s Findings',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أدلة هولت-لونستاد وزملائها أن الاندماج الاجتماعي المحترم — ومن أوجهه القريبة الثقة في المحيط السكني والحي — يحمي الصحة النفسية والجسدية ويخفف وطأة الوحدة ولا سيما لدى كبار السن والأسر الصغيرة البعيدة عن أهلها. فالإحساس بأن هناك من يعرفك ويهتم عند الحاجة يخفض القلق المزمن ويرفع جودة الحياة اليومية.',
        bodyEn:
          'Holt-Lunstad’s meta-analytic findings affirm that trustworthy everyday social ties—including reliable neighborhood networks—meaningfully protect health and cushion loneliness, especially for elders and young families living far from kin.',
        citationIds: ['REF-P-046'],
      },
      {
        key: 'preventing_harm_and_noise',
        headingAr: 'أدب كفّ الأذى وحماية راحة الجيران وخصوصيتهم',
        headingEn: 'Restraint from Noise, Intrusion, and Everyday Friction',
        epistemicTag: 'T',
        bodyAr:
          'تنص المقاصد الأخلاقية والفقهية على أن حرية الإنسان داخل مسكنه تتوقف حيث يبدأ أذى الجار؛ فلا يسوغ الضجيج المستمر في ساعات الراحة، ولا رمي المخلفات، ولا التلصص على خصوصيات النوافذ والشرفات، ولا التضييق المتعمد في المداخل المشتركة. فالزهد في التعدي والانتصار للنفس يثمر هدوءًا جماعيًا ينعم به الجميع.',
        bodyEn:
          'Ethical stewardship draws personal freedom neatly where a neighbor’s rest begins—respecting quiet hours, shared hallways, clean entryways, and strict visual and personal privacy free of prying eyes.',
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
      {
        key: 'warmth_without_intrusion',
        headingAr: 'الموازنة الذكية بين اللطف الجواري وبين عدم التطفل',
        headingEn: 'Kind Presence Balanced with Respectful Distance',
        epistemicTag: 'I',
        bodyAr:
          'يخشى بعض الناس التواصل مع الجيران خوفًا من الفضول الزائد وتكرار الزيارات الثقيلة. والحل الراقي هو الجمع بين البشاشة الصادقة والاستعداد للمساعدة عند الحاجة وبين حفظ الحدود الهادئة والاستئذان قبل الزيارة واحترام حق كل أسرة في وقتها الخاص.',
        bodyEn:
          'Many keep distance fearing nosy visits. Graceful neighborliness pairs cheerful greetings and readiness during emergencies with unhurried respect for privacy and scheduling before knocking.',
        citationIds: ['REF-I-001', 'REF-P-046'],
      },
      {
        key: 'resolving_neighbor_disputes',
        headingAr: 'حل خلافات الجوار بالحلم والعدل قبل تفاقمها',
        headingEn: 'Handling Shared-Building Friction Calmly and Fairly',
        epistemicTag: 'I',
        bodyAr:
          'تحدث في المساكن المشتركة احتكاكات طبيعية حول الصوت أو المياه أو المواقف أو لعب الأطفال. ويعالجها العاقل برسالة مهذبة أو طرق هادئ للباب بلطف ودون تهديد أو استعراض، أو الاستعانة بإدارة الحي والقواعد النظامية بإنصاف إذا استعصى الحل الودي.',
        bodyEn:
          'Shared walls inevitably invite minor clashes over noise, parking, or leaks. Addressing issues early with courteous notes or calm conversation—turning to building rules neutrally only if needed—keeps everyday peace intact.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'neighborliness_across_diversity',
        headingAr: 'الجوار الكريم نموذج عملي للرحمة تجاه كل إنسان بغير تمييز',
        headingEn: 'Inclusive Mercy Extending Across Every Background',
        epistemicTag: 'Q',
        bodyAr:
          'يتجلى جمال الأخلاق الإسلامية والمدنية بأوضح صورة حين تشمل الابتسامة والمعروف والأمان كل جارٍ بصرف النظر عن لغته أو دينه أو بلده. فالإنسان الكريم يعكس قيمته من خلال سلوكه الثابت الذي يحبب الخير للناس جميعًا.',
        bodyEn:
          'Civic decency shines clearest when goodwill, safety, and simple kindness greet every neighbor regardless of language, faith, or origin—turning shared streets into trustworthy communities.',
        citationIds: ['REF-Q-001', 'REF-S-002'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-046', 'REF-T-009', 'REF-I-001'],
  },

  'M08.B01.C01.S01.A05': {
    articleId: 'M08.B01.C01.S01.A05',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسخ صلة الرحم كوفاء رحيم يحفظ النسيج العائلي ويمد الأنسان بالسند دون إكراه أو تبرير للإيذاء.',
      importanceEn: 'Grounds kinship loyalty (silat al-rahim) as sustaining mercy and connection—never license for abuse or manipulation.',
      scopeAr: 'القرآن والسنة الصحيحة، أثر الشبكات الأسرية على الصحة، تدرج الصلة، والتوفيق بين الوفاء وحفظ الأمان.',
      scopeEn: 'Scriptural framing, health findings on kinship ties, graduated contact, and protecting safety against chronic harm.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية والأهمية للتوازن بين صلة الرحم والحدود الصحية.',
      sizeRationaleEn: 'Sensitive subtopic uniting kinship fidelity with protective boundaries.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'kinship_as_living_anchor',
        headingAr: 'صلة الرحم جذور وفاء ورحمة تتجاوز المناسبات الرسمية',
        headingEn: 'Kinship Ties as Living Loyalty Beyond Holiday Appearances',
        epistemicTag: 'Q',
        bodyAr:
          'تمنح صلة الرحم الإنسان إحساسًا عميقًا بالانتماء والتاريخ والسند الممتد خارج دائرة أسرته الصغيرة. ويدعو القرآن الكريم والسنة النبوية الصحيحة إلى صون الأرحام بالإحسان والكلمة الطيبة والسؤال عند الشدة والمشاركة في الأفراح والأتراح، وتُبرز السنة خصوصًا أن «الواصل» الحقيقي ليس من يردّ الزيارة بمثلها فقط، بل من يحفظ الصلة بكرم وأخلاق فرسان حتى مع من قصر أو انشغل.\n\nغير أن هذا المعنى الراقي لا يُوظَّف أبدًا لإكراه المظلوم على الصمت أمام الأذى أو الاستغلال.',
        bodyEn:
          'Kinship ties anchor people inside a living history extending past the immediate household. Both Quran and authentic Sunnah lift caring for relatives—visits, kind inquiry, steady help during hardship—into high moral trust, noting that truest fidelity goes out generously even when busy kin forget to call first.\n\nYet honorable loyalty never twists into forcing vulnerable relatives to absorb ongoing mistreatment.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'health_power_of_family_ties',
        headingAr: 'الدعم العائلي والصحة الجسدية والنفسية في المراجعات المحكمة',
        headingEn: 'Health Benefits of Supportive Kinship Networks',
        epistemicTag: 'P',
        bodyAr:
          'تبرهن مراجعة هولت-لونستاد وزملائها أن الانتماء إلى شبكات قرابة واجتماع مستقرة وداعمة يرتبط بانخفاض التوتر المزمن وتحسن التعافي الصحي وتقليل الشعور بالعزلة في الكبر وعند الأزمات. فالقريب المأمون الذي يطمئن عليك في مرضك أو يعينك في رعاية صغارك يخفف ثقل الحياة بصورة لا تعوّض.',
        bodyEn:
          'Holt-Lunstad’s meta-analytic research shows steady supportive kinship and community ties predict lower chronic isolation, smoother crisis recovery, and healthier aging across decades.',
        citationIds: ['REF-P-046'],
      },
      {
        key: 'zuhd_in_petty_family_grudges',
        headingAr: 'روح الزهد في التجاوز عن الهفوات الصغيرة وحفظ الود',
        headingEn: 'Letting Go of Petty Grudges Through Humble Restraint',
        epistemicTag: 'I',
        bodyAr:
          'تنشأ كثير من القطيعات العائلية الطويلة من أسباب تافهة ضخمها الكبرياء: عتب على دعوة لم تصل، أو تأخر في التهنئة، أو كلمة عفوية فُسّرت بسوء ظن. وهنا تظهر ثمرة الزهد العملي في الترفع عن الانتصار للنفس والتخلي عن حفظ الدفاتر القديمة، مما يطفئ التوتر ويبقي قلوب العائلة رحبة ومتصلة.',
        bodyEn:
          'Long family estrangements painfully often spring from tiny sparks inflated by pride—a missed invitation, delayed greeting, or clumsy remark. Quiet restraint (zuhd) steps past scorekeeping and releases trivial slights before they harden into walls.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'graduated_forms_of_connection',
        headingAr: 'مرونة صور الصلة بما يلائم العصر والمسافة والطاقة',
        headingEn: 'Flexible Everyday Forms of Keeping Kin Connected',
        epistemicTag: 'I',
        bodyAr:
          'لا تنحصر صلة الرحم في زيارات طويلة مرهقة كل أسبوع؛ بل تتنوع بحسب السفر والعمل والصحة لتشمل رسالة صوتية دافئة، واتصالًا هاتفيًا قصيرًا، ومساعدة مالية كريمة للمتعفف من الأقارب، وحضورًا عند المرض والفقد والمناسبات الكبرى. فالقليل الدائم الصادق أوقع في القلوب من القطيعة أو المجاملات المتكلفة.',
        bodyEn:
          'Loyalty adapts warmly across busy cities and health limits: brief voice notes, honest phone calls, discreet financial help for struggling kin, and showing up during sickness or grief. Modest steady warmth outperforms strained performance.',
        citationIds: ['REF-I-001', 'REF-S-001'],
      },
      {
        key: 'protecting_boundaries_against_harm',
        headingAr: 'التوازن بين الصلة وبين حماية النفس والأسرة من الأذى المزمن',
        headingEn: 'Balancing Kinship Respect with Safe Boundaries Against Abuse',
        epistemicTag: 'T',
        bodyAr:
          'تفرّق المقاصد الأخلاقية بوضوح بين تقصير بسيط يُغتفَر بالود وبين أذى متكرر جسيم كالتحرش أو التشهير أو السرقة أو التحريض على هدم بيت الزوجية أو إيذاء الأطفال. ففي حالات الخطر لا تُلزم الصلةُ بالاختلاط المؤذي أو تعريض الأبناء للإساءة؛ بل يُصان الأمان وتُضبط المسافة مع بقاء الإنصاف العام وكفّ الشر ومنع الانتقام.',
        bodyEn:
          'Ethical wisdom cleanly separates ordinary slights worth forgiving from serious recurring harm—abuse, defamation, financial predation, or endangering children. In unsafe contexts, maintaining firm protective distance while avoiding vengeful malice honors both safety and fairness.',
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
      {
        key: 'transparency_and_fairness_in_kin',
        headingAr: 'منع أسباب القطيعة الكبرى: العدل في الأموال والمواريث والوساطة',
        headingEn: 'Preventing Deep Rifts Through Financial Transparency and Fairness',
        epistemicTag: 'T',
        bodyAr:
          'أخطر ما يهدم صلة الأرحام هو التلاعب بالحقوق المالية والديون غير الموثقة والمواريث أو التدخل المنحاز في خصومات الأقارب. والشفافية المبكرة والتوثيق الأمين والتعامل بالعدل الصارم تحفظ الأرحام من أطول وأقسى الجراح.',
        bodyEn:
          'Undocumented debts, skewed inheritances, and partisan gossip tear kinship apart far faster than busy calendars. Early transparency, written clarity, and fair conduct keep family roots clean.',
        citationIds: ['REF-T-009', 'REF-Q-001'],
      },
      {
        key: 'teaching_children_kinship_warmth',
        headingAr: 'غرس مودة الأرحام في نفوس الأبناء بالقدوة اللطيفة',
        headingEn: 'Passing Kinship Warmth to Children Through Living Example',
        epistemicTag: 'I',
        bodyAr:
          'حين يرى الأطفال والديهم يسألون عن الأعمام والأخوال والأجداد بلطف دون غيبة أو مرارة، يحملون في قلوبهم دفئًا اجتماعيًا نادرًا يجعلهم أبعد عن الوحشة وأكثر قدرة على بناء مجتمع متراحم.',
        bodyEn:
          'Children who watch parents honor aunts, uncles, and elders warmly—free of gossip or resentment—inherit grounded belonging that shields them throughout life.',
        citationIds: ['REF-P-046', 'REF-S-001'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-P-046', 'REF-I-001', 'REF-T-009'],
  },
};
