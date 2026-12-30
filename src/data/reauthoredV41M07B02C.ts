import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B02 (Part C: A09–A11 & C02.A01)
 * Trust & Jealousy, Personal Boundaries, Separation & Recovery, Mercy in Marriage (Capstone).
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

export const REAUTHORED_V41_M07_B02_C: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B02.C01.S01.A09': {
    articleId: 'M07.B02.C01.S01.A09',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يفصل بحزم ورحمة بين الغيرة الفطرية الحامية وبين الشك المرضي والسيطرة القهرية ومحو الخصوصية.',
      importanceEn: 'Separates healthy protective care from coercive jealousy, surveillance, and corrosive suspicion.',
      scopeAr: 'بناء الثقة عبر الاتساق والصدق، النهي عن التجسس والظن السيئ، آثار الخيانة والصدمة، ومتى نطلب الدعم المختص.',
      scopeEn: 'Building trust through consistency, anti-surveillance ethics, betrayal trauma awareness, and referral thresholds.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية لحماية الثقة والكرامة داخل الأسرة.',
      sizeRationaleEn: 'High-sensitivity subtopic protecting trust and freedom from control.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'trust_built_slowly',
        headingAr: 'الثقة الزوجية تُبنى بالصدق المتراكم وتُهدم بخرق واحد مفاجئ',
        headingEn: 'How Trust Grows Slowly Through Consistency and Fractures Swiftly',
        epistemicTag: 'I',
        bodyAr:
          'تمثل الثقة الهواء الذي تتنفسه العلاقة الزوجية دون أن تلتفت إليه في أوقات السلامة، فمتى غابت تحوّل كل تأخير بسيط أو إشعار هاتف إلى مصدر ذعر وتوتر دائم. وتتشكل الثقة الحقيقية من اتفاق القول مع الفعل عبر الزمن: الوفاء بالوعد، والشفافية في الشؤون الجوهرية، وحفظ سر البيت، والالتزام بالحدود الأخلاقية في الغياب كما في الحضور.\n\nولا تعني الثقة السذاجة العمياء أمام دلائل واضحة على الكذب أو الخيانة، كما لا تعني الشك المسبق في كل تصرف عادي حتى يثبت العكس.',
        bodyEn:
          'Trust functions like quiet air keeping marriage breathable; the instant it disappears, an innocent traffic delay or buzzing notification sparks spiraling dread. Durable trust accumulates steadily when words match deeds in private and public alike: honoring promises, keeping transparency on core realities, guarding household secrets, and staying faithful to shared boundaries.\n\nHealthy trust avoids both naive blindness to unmistakable deception and cynical suspicion condemning every ordinary step.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'healthy_vs_destructive_jealousy',
        headingAr: 'الفرق الدقيق بين الغيرة الحامية والغيرة المرضية القاهرة',
        headingEn: 'Healthy Protective Care Versus Coercive, Pathological Jealousy',
        epistemicTag: 'T',
        bodyAr:
          'الغيرة المعتدلة عاطفة إنسانية مفهومة تعبر عن الحرص على صيانة العلاقة وحدودها الأخلاقية وحفظ كرامة البيت. أما الغيرة المرضية أو التسلطية فتنفلت عن أي دليل واقعي لتتحول إلى اتهامات متكررة، ومراقبة خانقة للرسائل والموقع الجغرافي، ومنع الشريك من الدراسة أو العمل أو زيارة والديه، وتفتيش متواصل يخلق مناخًا شبيهًا بالتحقيق الجنائي.\n\nويفصل المنظور الأخلاقي والمقاصدي بوضوح تام بين حفظ الأعراض بالثقة والوقار وبين القهر باسم الغيرة الذي يدمر النفس والعقل والأسرة.',
        bodyEn:
          'Measured protective care reflects ordinary devotion to marital integrity and clear boundaries. Pathological or coercive jealousy breaks free from evidence entirely—spawning groundless accusations, constant device surveillance, tracking movement, forbidding study, work, or visits to parents, and relentless interrogation turning home into a courtroom.\n\nEthical clarity firmly separates dignified mutual loyalty from controlling domination disguised as jealousy.',
        citationIds: ['REF-T-009', 'REF-Q-001'],
      },
      {
        key: 'quranic_ban_on_suspicion',
        headingAr: 'التحذير القرآني الصريح من سوء الظن والتجسس',
        headingEn: 'Clear Quranic Ethics Against Suspicion and Spying',
        epistemicTag: 'Q',
        bodyAr:
          'يؤسس القرآن الكريم سياجًا أخلاقيًا متينًا لصيانة النفوس والبيوت عبر النهي الصريح عن كثير من الظن وعن التجسس وتتبع العورات. فالعقل الذي يتغذى على التفتيش والتخمين ينشغل بصناعة أدلة وهمية تقتل الطمأنينة وتدفع الطرفين إما إلى التوتر والانهيار أو إلى الكتمان الدفاعي. وحين يلتزم الزوجان بحسن الظن العاقل وباحترام الخصوصية تبقى المحبة نقيّة من السموم.',
        bodyEn:
          'The Quran builds an unmistakable ethical wall protecting dignity inside homes by explicitly warning against indulging suspicion and spying. Minds obsessed with hunting hidden clues manufacture endless shadows, driving spouses into panic, bitterness, or fearful secrecy. Grounded goodwill paired with honest respect for privacy keeps closeness clean.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'psychological_roots_and_trauma',
        headingAr: 'الجذور النفسية لانعدام الأمان وأثر الخيانات والصدمات السابقة',
        headingEn: 'Psychological Roots of Insecurity and Betrayal Trauma',
        epistemicTag: 'P',
        bodyAr:
          'قد تنبع شدة الغيرة والريبة أحيانًا من جروح لم تُعالَج بعد، مثل خيانة حقيقية سابقة هزّت الإحساس بالأمان، أو نشأة في بيت مضطرب غاب فيه الوفاء، أو قلق تعلّق عميق يخشى الهجر والفقد في كل لحظة. وتوضح أبحاث الصدمة لجوديث هيرمان أن استعادة الأمان بعد الخيانة أو الأذى العلائقي تتطلب اعترافًا كاملًا بالحقيقة وشفافية مسؤولة ووقفًا قاطعًا للضرر بدل مطالبة المتألم بالنسيان السريع.\n\nولا تسوّغ هذه الجذور السابقة أبدًا ممارسة الرقابة القهرية أو التعدي على حرية الشريك وكرامته، بل تدعو صاحبها إلى العمل العلاجي الصادق.',
        bodyEn:
          'Intense insecurity often traces back to unresolved wounds: genuine prior betrayal shattering trust, growing up amid unstable households, or anxious attachment dreading sudden abandonment. Trauma research summarized by Judith Herman emphasizes that healing after betrayal demands honest truth-telling, full cessation of harm, and steady safety rather than demanding instant forgetting.\n\nPast pain never excuses controlling surveillance or abuse; it points directly toward honest personal healing.',
        citationIds: ['REF-P-026', 'REF-E-001'],
      },
      {
        key: 'rebuilding_after_betrayal',
        headingAr: 'مسار الترميم الصادق عند حدوث خرق حقيقي للثقة',
        headingEn: 'Honest Pathways for Repair After Genuine Breach of Trust',
        epistemicTag: 'I',
        bodyAr:
          'حين يقع خرق موثق للأمانة كالكذب الكبير أو العلاقة الخفية، يبدأ الإصلاح — إن رغب الطرفان بحرية في إعطاء فرصة جديدة — بتحمل المخطئ مسؤولية فعله كاملة دون لوم الضحية أو تبرير الخيانة، وقطع سبب الأذى فورًا، وإتاحة شفافية واقعية مؤقتة ومتفق عليها، ومنح المتضرر وقته الطبيعي للحداد والتعافي. وتساعد الجلسات الزوجية المتخصصة كثيرًا في تنظيم هذا الطريق الشاق بعدل وحذر.',
        bodyEn:
          'When documented betrayal or severe dishonesty occurs, repair—only if both freely choose it—opens with total accountability free of victim-blaming, immediate cutoff of the harmful tie, fair agreed transparency for a season, and patient space for the injured spouse’s grief. Skilled couples therapy helps anchor that demanding path safely.',
        citationIds: ['REF-I-001', 'REF-P-026'],
      },
      {
        key: 'warning_signs_of_control',
        headingAr: 'متى تتحول الغيرة إلى مؤشر خطر على السلامة النفسية والجسدية',
        headingEn: 'When Jealousy Signals Escalating Danger and Abuse',
        epistemicTag: 'P',
        bodyAr:
          'تُعد الغيرة التسلطية الشديدة — المصحوبة بالعزل الاجتماعي ومصادرة الهاتف أو الهوية أو المال، والتهديد بالقتل أو الفضح أو حرمان الأم من أطفالها — من أبرز مؤشرات الخطر في قضايا العنف الأسري. ولا يُنصح الطرف المتضرر في هذه الحالات بتقديم تنازلات إضافية لإرضاء الشك، لأن التنازل يغذي السيطرة ولا يشبعها؛ بل يتقدم التواصل السري مع أسرة داعمة أو جهات حماية ومختصين.',
        bodyEn:
          'Severe possessive jealousy paired with cutting off friends or family, seizing phones or money, monitoring movement, or threats of violence and defamation ranks among the strongest warning markers for escalating domestic harm. Appeasing groundless suspicion rarely satisfies it; quietly engaging trustworthy family or protective specialists safeguards life and dignity.',
        citationIds: ['REF-P-026', 'REF-T-009'],
      },
      {
        key: 'mutual_reassurance_habits',
        headingAr: 'عادات عملية تغذي الاطمئنان اليومي دون إلغاء الخصوصية',
        headingEn: 'Steady Habits That Nurture Trust While Preserving Privacy',
        epistemicTag: 'I',
        bodyAr:
          'ينعم البيت بطمأنينة عميقة حين يجمع الزوجان بين الوضوح التلقائي في تفاصيل الحركة والمواعيد المهمة، وبين احترام المساحة الخاصة المشروعة لكل فرد. فتصحيح الريبة يكون بالحضور الدافئ والصدق البسيط والثبات، لا بمحاولة تقييد الآخر وقطع أجنحته.',
        bodyEn:
          'Homes rest peacefully when ordinary consideration around schedules and major plans pairs naturally with respect for dignified personal space. Real trust thrives through steady candor and warmth—never cages.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-E-001', 'REF-T-009', 'REF-Q-001', 'REF-P-026'],
  },

  'M07.B02.C01.S01.A10': {
    articleId: 'M07.B02.C01.S01.A10',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح معنى الحدود الشخصية الصحية بوصفها حامية للمودة لا جدارًا أنانيًا، وخصوصًا تجاه الأهل والمال والوقت.',
      importanceEn: 'Clarifies healthy personal boundaries as protectors of love rather than selfish walls.',
      scopeAr: 'تعريف الحدود، الفرق عن العناد أو التبعية، حدود العائلة الممتدة والوقت والمال، وآداب التعبير عنها بلطف وثبات.',
      scopeEn: 'Defining boundaries, distinction from selfishness or enmeshment, extended-family balance, and calm communication.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل وقائي وتطبيقي لرفع النضج العلائقي داخل الزواج.',
      sizeRationaleEn: 'Practical boundary subtopic sustaining healthy closeness.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'boundaries_protect_love',
        headingAr: 'الحدود الصحية تحمي المحبة من الاحتراق والاستياء الصامت',
        headingEn: 'Healthy Boundaries Protect Love from Burnout and Resentment',
        epistemicTag: 'I',
        bodyAr:
          'يسيء البعض فهم الحدود الشخصية داخل الزواج فيتصورها جدرانًا باردة أو أنانية تناقض التضحية والمودة. بيد أن الحدود الواضحة في الحقيقة هي السياج الرحيم الذي يوضح أين تنتهي مسؤوليتي وطاقتي وأين تبدأ مسؤولية الآخر وخصوصيته، مما يسمح بالعطاء السخي برضا وطيب نفس دون اختناق أو انفجار متأخر.\n\nفالإنسان الذي يعجز عن قول لا بلطف في التفاصيل المرهقة يضطر غالبًا إلى التراكم حتى يرفض العلاقة كلها أو يصاب باحتراق وجداني عميق.',
        bodyEn:
          'People often confuse personal boundaries inside marriage with cold walls or selfish detachment. In practice, clear boundaries serve as gentle fences showing where one person’s energy and responsibility end and another’s begin—freeing partners to give generously out of goodwill rather than simmering obligation.\n\nWhoever feels forbidden from uttering a calm no during overload eventually carries resentment heavy enough to fracture closeness altogether.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
      {
        key: 'quranic_privacy_and_honor',
        headingAr: 'احترام الخصوصية والاستئذان في القرآن الكريم والمقاصد الأخلاقية',
        headingEn: 'Privacy, Permission, and Dignity in Quranic Guidance',
        epistemicTag: 'Q',
        bodyAr:
          'يرسخ القرآن الكريم مبدأ الاستئذان وحفظ الحرمات الخاصة حتى داخل البيت الواحد بين الوالدين والأبناء، كما يرفع قدر الوسع والطاقة البشرية فلا يكلّف الإنسان بما يسحقه. ويستند هذا الفهم إلى مقصد حفظ الكرامة والعقل والمال، إذ تحفظ الحدود الواضحة حقوق الأفراد من الذوبان غير العادل وتصون البيوت من الفوضى والتعدي.',
        bodyEn:
          'The Quran honors privacy and asking permission even within close households while consistently affirming that duty honors real human capacity. Those principles guard personal dignity, mind, and fairness against intrusive overload.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'extended_family_boundaries',
        headingAr: 'التوازن الحكيم بين برّ العائلات الممتدة وحماية استقلال البيت',
        headingEn: 'Balancing Respect for Extended Family with Household Independence',
        epistemicTag: 'P',
        bodyAr:
          'يمثّل التداخل المفرط مع الأهل من أكثر مصادر التوتر شيوعًا في السنوات الأولى للزواج؛ فتكرار التدخل في القرارات المالية أو السكنية أو تربية الصغار أو نقل الأسرار المنزلية يضعف جبهة الزوجين المشتركة. وتنجح الأسرة الناضجة حين يتفق الشريكان أولًا على قواعد واضحة للزيارات والمشورة والخصوصية، ويتولى كل طرف إيصال هذه الحدود لعائلته بلطف وتقدير دون تحويل الشريك الآخر إلى عدو.',
        bodyEn:
          'Blurred borders with extended relatives spark frequent early strain when finances, parenting, or private disputes pull outside verdicts inward. Steady couples first align quietly between themselves on visits, advice, and privacy—then communicate those limits warmly to their own parents so neither spouse becomes cast as the villain.',
        citationIds: ['REF-P-031', 'REF-P-020'],
      },
      {
        key: 'financial_and_emotional_boundaries',
        headingAr: 'الحدود في المال والوقت والطاقة النفسية والعاطفية',
        headingEn: 'Clear Borders Around Money, Rest, and Emotional Energy',
        epistemicTag: 'I',
        bodyAr:
          'تتنوع الحدود الصحية لتشمل الذمة المالية الشخصية والادخار والإنفاق المشترك بشفافية، والوقت الخاص الذي يحتاجه الإنسان للراحة أو القراءة أو صلة أصدقائه الطيبين، والحدود الوجدانية التي تمنع تحميل الشريك مسؤولية إسعادك الدائم أو تبرير الغضب الصارخ والإهانات. هذه المساحات المتوازنة لا تبعد الزوجين بل تجعلهما يعودان لبعضهما بنشاط وصفاء.',
        bodyEn:
          'Healthy limits encompass transparent agreements on personal and shared finances, modest breathing room for rest or wholesome friendships, and emotional borders refusing unfair blame for another’s unchecked anger or chronic mood. Balanced breathing space draws partners back together refreshed rather than depleted.',
        citationIds: ['REF-I-001', 'REF-P-031'],
      },
      {
        key: 'firm_and_gentle_phrasing',
        headingAr: 'كيف نعبّر عن الحدود بثبات ولطف دون تهديد أو تبرير مفرط',
        headingEn: 'Stating Boundaries Kindly, Clearly, and Without Over-Explaining',
        epistemicTag: 'I',
        bodyAr:
          'ينجح الحد حين يُصاغ بلغة هادئة ومباشرة وقصيرة تصف ما يمكنني فعله وما لا أستطيعه دون خطبة هجومية أو اعتذار مفرط يضعف الموقف: أحب مساعدتك لكنني لن أتمكن من مناقشة هذا الأمر أثناء الصراخ وسنكمله عندما تهدأ الأجواء. والثبات العملي على تنفيذ الحد بهدوء أبلغ أثرًا من تكرار التحذيرات دون فعل.',
        bodyEn:
          'Clear limits sound calm, brief, and steady rather than angry or apologetic: I care about working this through, and I am happy to talk once voices settle. Consistent gentle follow-through teaches others far more reliably than loud warnings.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'boundaries_vs_stonewalling',
        headingAr: 'الفرق بين الحد الصحي وبين القطيعة العقابية أو الإهمال',
        headingEn: 'Separating Protective Limits from Punitive Distance',
        epistemicTag: 'P',
        bodyAr:
          'يهدف الحد الصحيح إلى حفظ الكرامة وإتاحة استمرار العلاقة بطريقة آمنة وعادلة، بينما يستهدف التجميد العقابي إيلام الشريك وإشعاره بالذنب وإجباره على الخضوع. فالمصارحة حول السبب والمدة وإبقاء باب الحوار المحترم مفتوحًا تميّز الحد الناضج عن العناد القاسي.',
        bodyEn:
          'Protective boundaries safeguard dignity so connection can stay fair and viable; punitive stonewalling seeks to corner or hurt a partner into yielding. Transparency and openness to respectful dialogue mark the clear dividing line.',
        citationIds: ['REF-P-020', 'REF-I-001'],
      },
      {
        key: 'when_boundaries_are_ignored',
        headingAr: 'التعامل مع التكرار المستمر لانتهاك الحدود الشخصية',
        headingEn: 'Next Steps When Core Boundaries Are Repeatedly Violated',
        epistemicTag: 'T',
        bodyAr:
          'إذا قوبلت الحدود الأساسية — خصوصًا المتعلقة بالخصوصية والكرامة والأمان — بالاستهزاء أو الكسر المتعمد رغم الوضوح والتكرار، يصبح من الضروري الانتقال من التنبيه اللفظي إلى خطوات حماية عملية أوسع، بما يشمل الإرشاد الأسري أو الوساطة العادلة أو الدعم المختص لضمان عدم تحول العلاقة إلى مصدر أذى مستمر.',
        bodyEn:
          'When vital boundaries guarding privacy, dignity, or safety meet persistent mockery or breach despite calm clarity, stepping up to impartial counseling, trusted mediation, or protective action safeguards well-being before harm deepens.',
        citationIds: ['REF-T-009', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-020', 'REF-Q-001', 'REF-T-009', 'REF-P-031'],
  },

  'M07.B02.C01.S01.A11': {
    articleId: 'M07.B02.C01.S01.A11',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يتناول الانفصال والطلاق والتعافي بعدها برحمة وعدل وواقعية علمية تحمي كرامة الطرفين وسلامة الأطفال.',
      importanceEn: 'Addresses separation and post-divorce recovery with dignity, fairness, and empirical child-protection care.',
      scopeAr: 'التسريح بإحسان، آثار الطلاق على الكبار والصغار، مراحل الحداد والتكيف، وإدارة الأمان عند الخطر.',
      scopeEn: 'Dignified parting, adult and child adjustment research, grief recovery steps, and safety boundaries.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية يجمع العدل الشرعي والدعم النفسي بعد الفراق.',
      sizeRationaleEn: 'High-sensitivity subtopic guiding humane separation and recovery.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'dignified_parting_no_shame',
        headingAr: 'الانفصال قرار إنساني مشروع عند تعذّر الأمان أو المعاشرة بالمعروف',
        headingEn: 'Separation as a Dignified Option When Safety or Peace Fails',
        epistemicTag: 'Q',
        bodyAr:
          'مع حرص القيم الإسلامية والإنسانية على صيانة الأسر وإعطاء الإصلاح العادل فرصته الصادقة، فإنها لا تحكم على الإنسان بالبقاء قسرًا داخل علاقة مستنزفة أو مؤذية تهدم النفس والكرامة. ويقرر القرآن الكريم بوضوح راقٍ خيار التسريح بإحسان عند استحالة استمرار المودة والمعروف، ويوصي بحفظ الحقوق وعدم نسيان الفضل بين الطرفين.\n\nولهذا ترفض الموسوعة وصمة التعيير الاجتماعي التي تلاحق المطلّقة أو المطلّق، مؤكدة أن الفشل في علاقة محددة لا ينقص من القيمة الإنسانية للفرد ولا يغلق باب الحياة الكريمة.',
        bodyEn:
          'While Islamic and humane values deeply prize family stability and sincere repair, they never trap anyone inside chronic harm or broken dignity. The Quran explicitly honors parting with kindness when fair companionship fails—urging justice, generosity, and remembering prior goodwill.\n\nZahed firmly rejects social stigma hanging over divorced women or men: ending one untenable marriage neither shrinks human worth nor closes the horizon of a dignified future.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'empirical_divorce_outcomes',
        headingAr: 'ما تثبته البحوث الطولية لبول أماتو حول التكيف بعد الطلاق',
        headingEn: 'What Paul Amato’s Research Shows About Adjustment After Divorce',
        epistemicTag: 'P',
        bodyAr:
          'توضح المراجعات البحثية الواسعة لبول أماتو أن الطلاق يشكّل ضغطًا انتقاليًا حقيقيًا على الكبار والأطفال بسبب تبدّل المسكن والموارد المالية وشبكة العلاقات اليومية، لكن الغالبية تستعيد استقرارها النفسي تدريجيًا متى توفرت مساندة عملية وعادلة. والأهم علميًا أن استمرار الصراع العدائي العنيف بين الأبوين بعد الانفصال أو استخدام الطفل سلاحًا بينهما أشد ضررًا بكثير على صحة الطفل النفسية من واقعة الانفصال نفسها.\n\nكما يُشير البحث إلى أن مغادرة بيت مليء بالعنف المزمن أو النزاع الحاد قد تحمل في حالات كثيرة تحسنًا ملموسًا في أمان الأطفال وهدوئهم مقارنة ببقاء الجحيم اليومي.',
        bodyEn:
          'Paul Amato’s landmark reviews confirm that divorce generates real transitional stress across housing, finances, and routines, yet most adults and children regain steady adjustment when supported fairly. Crucially, the sharpest predictor of lasting child harm is ongoing hostile conflict or pulling children between warring parents—not separation itself.\n\nIn households marked by chronic violence or severe hostility, calm separation frequently improves children’s emotional safety compared with enduring relentless turmoil.',
        citationIds: ['REF-P-032'],
      },
      {
        key: 'grief_and_rebuilding_identity',
        headingAr: 'التعامل مع مشاعر الفقد والغضب وإعادة بناء الهوية بعد الفراق',
        headingEn: 'Working Through Grief and Rebuilding Identity After Separation',
        epistemicTag: 'P',
        bodyAr:
          'يشبه الانفصال تجربة الفقد الكامل من حيث موجات الحزن والحيرة وتقلب المشاعر بين الارتياح والألم والندم أو الغضب؛ لأن الإنسان لا يودّع شريكًا فحسب بل يودّع أيضًا خططًا ومستقبلًا كان يحلم به. وتساعد أدبيات ووردن للتكيف مع الفقد على قبول هذه الموجات دون استعجال، وإعطاء النفس وقتًا لإعادة تنظيم اليوم والموارد والدعم الاجتماعي.\n\nكما يُنصح بتجنب القفز السريع إلى ارتباط عاطفي جديد هربًا من الألم قبل التداوي وتقييم الدروس بهدوء.',
        bodyEn:
          'Separation mirrors bereavement in waves of grief, relief, anger, and disorientation—mourning not only a person but shared plans and imagined futures. Grief guidance informed by Worden encourages honest processing without harsh deadlines, steadying everyday sleep, finances, and trusted support.\n\nPausing before rushing into rebound commitments gives wounds real time to heal and clarify lessons learned.',
        citationIds: ['REF-P-027', 'REF-P-032'],
      },
      {
        key: 'ethical_coparenting_shield',
        headingAr: 'حماية الأبناء: التعاون المحترم ومنع تشويه صورة الطرف الآخر',
        headingEn: 'Protecting Children: Respectful Co-Parenting Free of Sabotage',
        epistemicTag: 'I',
        bodyAr:
          'حين يجمع الطرفين أبناء، يبقى الحرص على مصلحة الأطفال فوق كل خصومة واجبًا أخلاقيًا وشرعيًا لا يُسقطه الطلاق. ويشمل ذلك عدم تشويه صورة الأب أو الأم أمام الأبناء، وتنظيم مواعيد الرعاية والنفقة بوضوح والتزام، وتفادي تحميل الطفل رسائل العتاب أو الضغط المالي. وكلما شعر الطفل بأن حب والديه له ثابت وآمن عبر البيتين، ازدادت مناعته النفسية وقدرته على التكيف.',
        bodyEn:
          'Whenever children are involved, guarding their peace overrides adult grievances. Respectful co-parenting avoids bad-mouthing the other parent, honors schedules and support obligations faithfully, and never uses children as messengers or emotional shields. Clear reassurance across both homes preserves resilience.',
        citationIds: ['REF-I-001', 'REF-P-032'],
      },
      {
        key: 'safety_after_abusive_marriage',
        headingAr: 'الاحتياطات الخاصة عند الانفصال عن علاقة مؤذية أو عنيفة',
        headingEn: 'Special Safety Considerations Leaving Abusive Relationships',
        epistemicTag: 'P',
        bodyAr:
          'تشير دراسات الصدمة والعنف إلى أن مرحلة الانفصال عن شريك عنيف أو متسلط قد تكون من أكثر المراحل حساسية وخطورة. ولذلك لا يُدار الخروج باندفاع علني غير محمي، بل يتطلب خطة أمان سرية وتنسيقًا مبكرًا مع أسرة داعمة أو مراكز حماية قانونية ومهنية، وحفظ الوثائق المهمة، والاهتمام الخاص بالصحة النفسية والتعافي من آثار الصدمة والضغط الممتد.',
        bodyEn:
          'Trauma research highlights that exiting an abusive or controlling marriage can spike immediate risk. Safe transition relies on discreet planning, trusted family or legal protective services, securing essential documents, and dedicated trauma-informed support afterward.',
        citationIds: ['REF-P-026', 'REF-T-009'],
      },
      {
        key: 'seeking_therapy_and_community',
        headingAr: 'دور الدعم الاجتماعي والعلاج النفسي في استرداد الأمل والاتزان',
        headingEn: 'Role of Community Support and Therapy in Restoring Steadiness',
        epistemicTag: 'P',
        bodyAr:
          'يساعد إحاطة النفس بدائرة أمينة لا تلوم ولا تتشفى، مع مراجعة اختصاصي نفسي عند استمرار الأرق العميق أو الاكتئاب أو آثار الصدمة، على تسريع العبور من ثقل الفراق إلى فصل جديد أكثر وعيًا وسلامًا. وتظل العودة المتدرجة للتعلم والعمل والهوايات النافعة ركيزة عملية لإعادة بناء الثقة بالنفس.',
        bodyEn:
          'Non-judgmental allies paired with licensed therapy whenever insomnia, depression, or trauma lingers ease passage from heavy loss toward renewed steadiness. Gradual re-engagement with work, learning, and restorative interests rebuilds durable confidence.',
        citationIds: ['REF-P-027', 'REF-P-026'],
      },
      {
        key: 'life_after_recovery',
        headingAr: 'أفق البداية الجديدة الواعية دون قسوة على الماضي أو الذات',
        headingEn: 'Opening a Wise Next Chapter Free of Endless Self-Blame',
        epistemicTag: 'I',
        bodyAr:
          'لا تُختصر حياة الإنسان في فصل واحد انتهى مهما كان أثره كبيرًا. فحين يتحرر القلب من المرارة المزمنة وجلد الذات القاسي، يصبح الماضي خبرة معلمة تصوغ وعيًا أعمق بالحدود والاحترام والكرامة وتفتح بابًا كريمًا لعافية جديدة مع الذات والأبناء والمجتمع.',
        bodyEn:
          'No single ended chapter defines a whole human life. Releasing endless bitterness and harsh self-blame turns hard history into clear wisdom around dignity, boundaries, and hope for gentler days ahead.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-P-032', 'REF-P-027', 'REF-P-026', 'REF-I-001'],
  },

  'M07.B02.C02.S01.A01': {
    articleId: 'M07.B02.C02.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'major',
      importanceAr: 'مدخل تكاملي رئيسي يوازن بين منظور الزوج ومنظور الزوجة في تفاصيل الحياة اليومية بعيدًا عن التحيز.',
      importanceEn: 'Major capstone entry balancing both spouses’ lived perspectives across ordinary daily life free of bias.',
      scopeAr: 'العمل غير المرئي، الضغوط المالية والمهنية، الرعاية العاطفية والتربوية، الإنصاف اليومي، ورفض استغلال الدين لظلم أي طرف.',
      scopeEn: 'Invisible domestic labor, financial pressure, caregiving reciprocity, everyday justice, and rejecting biased readings.',
      targetMinWords: 800,
      targetMaxWords: 1200,
      sizeRationaleAr: 'مدخل رئيسي يجمع خلاصة كتاب الحياة الزوجية بموضوعية وتوازن كامل.',
      sizeRationaleEn: 'Major integrative entry closing M07.B02 with balanced dual perspective.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'two_realities_one_home',
        headingAr: 'بيت واحد ومنظوران حقيقيان يستحق كلاهما الإنصات العادل',
        headingEn: 'One Household, Two Honest Realities Deserving Equal Hearing',
        epistemicTag: 'I',
        bodyAr:
          'يتشكل كثير من الاحتقان الزوجي حين يعيش الزوج والزوجة تحت سقف واحد بينما لا يرى كل منهما إلا الجزء الأصعب من حمله الشخصي، ويظن خطأً أن الآخر يعيش في راحة نسبية أو يتعمد التقصير. فيرى الزوج مثلًا ضغوط الكفاح المالي وساعات العمل الطويلة ومخاوف المستقبل الاقتصادي ومسؤولية تأمين الأسرة، بينما ترى الزوجة العبء الذهني والجسدي غير المرئي لإدارة البيت ومتابعة الأبناء وتفاصيل العناية اليومية أو الجمع المرهق بين الوظيفة والمسؤوليات المنزلية.\n\nولا ينجح أي خطاب عادل ينحاز أعمى لطرف واحد وشيطنة الآخر؛ بل تبدأ الرحمة الحقيقية حين يتوقف الطرفان معًا ليريا تعب بعضهما بعين صادقة ومنصفة تقرّ بكامل الصورة لا بنصفها.',
        bodyEn:
          'Deep marital friction quietly builds whenever spouses live beneath one roof yet see mostly the heaviest side of their own load—assuming the other floats through easier hours. One partner carries sharp financial anxiety, relentless workplace demands, and dread of failing to provide; the other carries invisible mental and physical labor keeping the house running, tracking children’s needs, nurturing emotions, or juggling paid work alongside home care.\n\nNo honest counsel succeeds by scapegoating one gender and excusing the other. Real mercy begins the moment both people step back wide enough to honor the whole shared burden truthfully.',
        citationIds: ['REF-I-001', 'REF-P-031'],
      },
      {
        key: 'quran_sunnah_balanced_mercy',
        headingAr: 'العدل والرحمة في القرآن والسنة بوصفهما ميزانًا لا ينحاز بالهوى',
        headingEn: 'Impartial Mercy and Fairness in Quran and Authentic Sunnah',
        epistemicTag: 'S',
        bodyAr:
          'يضع القرآن الكريم والسنة النبوية الصحيحة ميثاقًا متوازنًا لا يجامل زوجًا قاسيًا ولا يسوّغ استخفافًا بجهد زوجة أو زوج. فالنصوص الشرعية تقرر معاشرة المعروف وحفظ الكرامة والمودة والرحمة والمسؤولية المشتركة عن رعاية الأسرة، وتحفظ حق المرأة في التقدير والأمان والمشاركة الرشيدة، كما تحفظ حق الرجل في الاحترام والدعم والسكن الهادئ والإنصاف دون تحميله فوق طاقته أو السخرية من إرهاقه.\n\nولهذا ترفض الموسوعة كل خطاب وعظي منحاز يُستعمل لتأنيب طرف واحد وإعفاء الآخر من أبسط معايير اللطف والعدل والمساءلة.',
        bodyEn:
          'The Quran and authentic Sunnah establish an even-handed covenant that flatters neither a harsh husband nor neglectful conduct from either side. Revealed principles mandate gracious companionship, shared stewardship of household peace, honoring women’s dignity and voice, and honoring men’s fatigue, dignity, and need for steady shelter.\n\nZahed rejects skewed moralizing sermons that scold one spouse mercilessly while excusing the other from basic fairness, kindness, and accountability.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'invisible_load_and_fatigue',
        headingAr: 'فهم العبء الذهني والتنظيمي غير المرئي في تفاصيل اليوم',
        headingEn: 'Seeing the Invisible Mental Load Inside Daily Family Life',
        epistemicTag: 'P',
        bodyAr:
          'لا يقتصر الجهد داخل الأسرة على تنفيذ المهمة المرئية فحسب، بل يشمل «الحمل الذهني» المتواصل لتذكّر المواعيد، ومراقبة نواقص المنزل، ومتابعة الواجبات المدرسية، وتوقع احتياجات الأطفال المرضية والنفسية، وتنظيم العلاقات مع الأقارب. وحين يتراكم هذا الجهد دون اعتراف أو مشاركة فعلية يتسلل الإنهاك المزمن والشعور بالوحدة حتى مع حضور الشريك جسديًا في الغرفة.\n\nوعلى الجانب الآخر قد يُنهَك المعيل أيضًا بعبء ذهني موازٍ يتعلق باستقرار العمل والديون وتأمين العلاج وتعليم الأبناء، ولا يقل استحقاقه للاعتراف والمساندة الوجدانية عن غيره.',
        bodyEn:
          'Household labor stretches far past visible chores into the invisible mental load of tracking appointments, noticing empty cupboards, following homework, anticipating children’s emotions, and smoothing family logistics. When that constant oversight goes unseen and unshared, quiet burnout erodes warmth even when both partners sit in the same room.\n\nParallel mental load weighs heavily on primary earners as well—carrying job insecurity, bills, education costs, and health contingencies—deserving identical visibility, gratitude, and tender support.',
        citationIds: ['REF-P-031', 'REF-P-029'],
      },
      {
        key: 'dual_perspective_gender_evidence',
        headingAr: 'ماذا تكشف بحوث التشابه الجندري وجودة الزواج عن التوازن العادل',
        headingEn: 'What Gender-Similarities and Marital Science Reveal About Equity',
        epistemicTag: 'P',
        bodyAr:
          'تلتقي أبحاث جانيت هايد حول التشابه النفسي بين الجنسين مع دراسات كارني وبرادبوري الطولية على نتيجة عملية واضحة: يرتبط الإحساس المتبادل بالإنصاف والشراكة الفعالة بارتفاع الرضا الزوجي وانخفاض معدلات الاحتراق والاكتئاب لكلا الزوجين. فحين يقتصر الحوار على قوالب جامدة تحصر العواطف بجهة والعقل والقرار بجهة أخرى، يتعطل التعاطف ويتكرر الإحساس بالغربة.\n\nوتفتح القراءة العلمية الباب لترتيبات عملية مرنة تتشكل حول ظروف كل زوجين الحقيقية لا حول توقعات الآخرين.',
        bodyEn:
          'Hyde’s gender-similarities evidence joins Karney and Bradbury’s longitudinal marriage research on one unmistakable insight: perceived fairness and visible partnership lift marital satisfaction and lower burnout for both spouses alike. Trapping couples inside stiff caricatures that sort feeling into one lane and authority into another starves mutual empathy.\n\nEmpirical realism invites flexible, tailored rhythms fitted to each real household rather than neighbors’ opinions.',
        citationIds: ['REF-P-029', 'REF-P-031'],
      },
      {
        key: 'practical_daily_reciprocity',
        headingAr: 'تطبيق الرحمة في المواقف اليومية الصغيرة بين الزوجين',
        headingEn: 'Practicing Balanced Mercy Across Ordinary Everyday Moments',
        epistemicTag: 'I',
        bodyAr:
          'تتبدل أجواء البيت جذريًا حين يبادر كل طرف بخطوة رحيمة ملموسة في قلب التعب اليومي: استقبال الشريك العائد بترحيب يخفف عبء يومه بدل إمطاره بالشكاوى في الدقيقة الأولى، والمبادرة التلقائية إلى حمل بعض المهام دون انتظار أمر متكرر، والاعتراف الصادق بجهد الطرف الآخر أمام الأبناء ليتعلم الصغار قيمة التقدير والعدل، ومنح كل زوج وقت راحة مشروع يعيد فيه شحن طاقته بهدوء.\n\nفهذه المبادرات البسيطة تثبت لكل شريك عمليًا أن تعبه مفهوم ومحترَم.',
        bodyEn:
          'Household atmosphere shifts remarkably when both partners plant small daily mercies: greeting a weary spouse warmly before unloading logistics, stepping in smoothly on shared chores without waiting to be asked twice, praising each other’s labor honestly in front of children, and guarding modest restorative pauses for both adults.\n\nEveryday generosity tells both hearts in plain action that their strain is seen and honored.',
        citationIds: ['REF-I-001', 'REF-S-002'],
      },
      {
        key: 'speaking_fairly_without_victim_olympics',
        headingAr: 'الخروج من منافسة من يتعب أكثر إلى شراكة كيف نخفف معًا',
        headingEn: 'Escaping Who-Works-Harder Contests Toward Shared Relief',
        epistemicTag: 'I',
        bodyAr:
          'يتحوّل كثير من النقاشات الزوجية إلى سباق مرهق يثبت فيه كل طرف أن تعبه أشد وتضحيته أعظم، فتضيع الرحمة وسط استعراض المعاناة. والانتقال الناضج يعترف أولًا بصعوبة كل دور على حدة ثم يطرح سؤالًا بنّاءً: أين يتركز الضغط الأكبر هذا الأسبوع؟ وكيف نعيد توزيع الجهد قليلًا حتى نمر هذه الفترة بسلام معًا؟',
        bodyEn:
          'Too many talks spiral into exhausting contests proving whose day hurt harder or whose sacrifice ranked nobler—crowding out tenderness entirely. Mature partners honor both loads as genuinely demanding, then ask practically where pressure peaks this week and how modest shifting can bring relief for both.',
        citationIds: ['REF-I-001', 'REF-P-031'],
      },
      {
        key: 'protecting_weakness_and_boundaries',
        headingAr: 'حدود الأمان: التوازن بين المنظورين لا يعني المساواة بين المظلوم والمعتدي',
        headingEn: 'Crucial Safeguard: Balanced Perspective Never Equalizes Harm',
        epistemicTag: 'Q',
        bodyAr:
          'تُشدّد هذه الموسوعة على تمييز أخلاقي لا يُقبل الالتباس فيه: إن الإنصاف في سماع منظور الزوج والزوجة يسري على التحديات اليومية والطباع الطبيعية وتوزيع الجهد، أما في وقائع العنف الجسدي أو الابتزاز المالي أو الإذلال المنهجي أو الخيانة، فلا يجوز أبدًا تزييف الحياد بمساواة الجاني بالضحية أو لوم المتضرر. فالحق هنا واضح يناصر الأمان والكرامة ويُخضع الأذى للمساءلة والعلاج والحماية.',
        bodyEn:
          'One firm boundary keeps balance honest: weighing both spouses’ lived views applies to ordinary human strains, pacing, and shared labor—never to cases of physical violence, coercive control, financial deprivation, or systematic humiliation. False neutrality must never flatten perpetrator and victim onto equal footing; justice defends safety and holds harm clearly accountable.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'long_horizon_compass',
        headingAr: 'بوصلة الاستمرار: رحمة متجددة تحفظ البيت لعقود طويلة',
        headingEn: 'A Long-Horizon Compass Sustaining Warmth Across Decades',
        epistemicTag: 'I',
        bodyAr:
          'الزواج الذي يشيخ بسلام وجمال ليس بيتًا خلا من الضغوط أو الفروق، بل بيت حفظ فيه الرجل والمرأة رؤية واسعة تقدر ضعف الإنسان وتفرح بتوفيقه وتراجع التوزيع كلما تغيرت السنون وتجعل الرحمة والعدل لغة يومية ثابتة لا شعارًا في المناسبات فقط.',
        bodyEn:
          'Marriages that age with warmth and steadiness rarely dodge life’s storms; they hold a generous horizon honoring human limits, celebrating quiet loyalty, adjusting roles gracefully as decades pass, and practicing justice and mercy as ordinary daily language.',
        citationIds: ['REF-I-001', 'REF-S-002'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-031', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-029'],
  },
};
