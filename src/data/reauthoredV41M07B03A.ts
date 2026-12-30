import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B03 (Part A: A01–A05)
 * Family & Intergenerational Bonds — Parent-Child Relationship, Birr, Rights of Parents, Father's Role, Mother's Role.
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

export const REAUTHORED_V41_M07_B03_A: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B03.C01.S01.A01': {
    articleId: 'M07.B03.C01.S01.A01',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم طبيعة العلاقة التطورية بين الأبناء والوالدين من الطفولة إلى الرشد على أساس الأمان والكرامة المتبادلة.',
      importanceEn: 'Traces the lifelong parent-child bond from early dependence to adult reciprocity rooted in safety and dignity.',
      scopeAr: 'التحول عبر مراحل العمر، التأصيل القرآني والمقاصدي، التمييز عن التسلط أو التعلق المفرط، وأدب الحوار الممتد.',
      scopeEn: 'Lifespan transitions, scriptural and ethical balance, avoiding enmeshment or authoritarian control, and lasting dialogue.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تأسيسي لكتاب العلاقات الأسرية الممتدة في المجلد السابع.',
      sizeRationaleEn: 'Opening relational subtopic anchoring intergenerational ties in Volume VII.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'lifelong_evolving_bond',
        headingAr: 'علاقة حية تتطور أدوارها مع العمر دون أن تفقد دفء الأصل',
        headingEn: 'A Living Bond That Evolves Across Decades Without Losing Warmth',
        epistemicTag: 'E',
        bodyAr:
          'تمثل العلاقة بين الأبناء والوالدين أطول رابطة إنسانية يختبرها معظم البشر، فهي تبدأ برعاية كاملة وحماية يومية في الطفولة المبكرة، ثم تمر بسنوات التوجيه والحوار في المراهقة، ثم ترتقي في الرشد إلى علاقة احترام متبادل وتبادل للمشورة والمساندة، وتعود في الشيخوخة لتتجدد بالرعاية الرحيمة وحفظ الكرامة. وكثيرًا ما تنشأ الصراعات المؤلمة حين يجمد أحد الطرفين عند مرحلة قديمة ويرفض التكيف مع نمو الابن أو تقدم عمر الوالدين.\n\nوحين يتقبل الطرفان هذا التحول الطبيعي بمرونة ومودة، يتحول الزمن من مصدر فجوة إلى رصيد غني من الثقة والتقدير.',
        bodyEn:
          'The parent-child tie spans longer than almost any other human bond—beginning in total dependence and daily protection during infancy, maturing through dialogue and growing judgment in youth, shifting into respectful adult counsel during midlife, and turning back toward tender caregiving in later years. Deep friction erupts most often when one side freezes at an earlier stage, refusing to adapt as children grow into independent adults or parents grow frail.\n\nWelcoming that natural arc with warmth turns passing years from a gap into enduring trust and loyalty.',
        citationIds: ['REF-E-001', 'REF-P-020'],
      },
      {
        key: 'quranic_reciprocity_compass',
        headingAr: 'المنظور القرآني يوازن بين حق الوالدين وكرامة الأبناء',
        headingEn: 'Quranic Balance Between Parental Honor and Children’s Dignity',
        epistemicTag: 'Q',
        bodyAr:
          'يربط القرآن الكريم الإحسان إلى الوالدين بالتوحيد ويأمر بخفض الجناح ولين القول وطول المصاحبة بالمعروف حتى في لحظات اختلاف الرأي، وفي الوقت نفسه يرسخ مبدأ العدل والرحمة وعدم الإضرار بالأبناء أو تكليفهم ما يفسد دينهم وعقولهم وكرامتهم. وهكذا لا يمنح المنظور الشرعي سلطة مطلقة لإهانة الأبناء أو تدمير مستقبلهم، كما لا يعطي الابن ذريعة للغلظة والقطيعة الجائرة.\n\nوتقود المقاصد الكلية إلى بيت متوازن تُحفظ فيه النفوس والأرحام على أساس الوفاء والإنصاف.',
        bodyEn:
          'The Quran places kindness and gentle speech toward parents right beside devotion to God—calling for gracious companionship even through differing convictions—while simultaneously upholding justice, mercy, and protection of children against harm or coercion into wrongdoing. Revealed ethics grant neither unchecked power to humiliate offspring nor license for adult children to practice cruelty or estrangement.\n\nCore moral principles cultivate households where loyalty and personal dignity reinforce each other steadily.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'secure_attachment_and_support',
        headingAr: 'دور الأمان العاطفي المبكر والدعم الاجتماعي عبر مراحل العمر',
        headingEn: 'Early Security and Social Support Across Adulthood',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أدبيات علم نفس العلاقات والصحة النفسية أن شعور الطفل بأن والديه ملاذ آمن يستمع إليه ولا ينقلب غضبهما إلى نبذ أو تهديد دائم، يؤسس لقابلية أعلى لبناء علاقات صحية وثقة متزنة بالذات والآخرين في شبابه ورشده. وحتى لمن لم ينشأ في بيت مثالي، يثبت الواقع العلاجي والاجتماعي إمكانية إصلاح أنماط التواصل وبناء روابط أكثر أمانًا بالوعي والحدود الهادئة أو بمساعدة مختص.\n\nويظل الدعم العاطفي الموثوق بين الأجيال عاملًا حاسمًا في تخفيف ضغوط العمل والتربية والمرض والشيخوخة.',
        bodyEn:
          'Relationship and health research shows that experiencing caregivers as a reliable shelter—rather than unpredictable sources of threat or withdrawal—builds sturdy foundations for self-trust and healthy adult partnerships. Even when early homes fell short of calm safety, clinical evidence affirms that clearer boundaries, steady support, and honest reflection can substantially repair adult relational patterns.\n\nConsistent emotional backing across generations buffers work stress, parenting fatigue, illness, and aging alike.',
        citationIds: ['REF-P-020', 'REF-E-001'],
      },
      {
        key: 'healthy_distance_not_cutoff',
        headingAr: 'التمييز بين الاستقلال الراشد وبين العقوق والقطيعة',
        headingEn: 'Distinguishing Mature Adult Autonomy from Disrespect or Cutoff',
        epistemicTag: 'I',
        bodyAr:
          'عندما يتزوج الابن أو الابنة أو يستقل بعمله ومسكنه، يصبح بناء حدود لطيفة في الخصوصية المالية والقرارات الزوجية حاجة طبيعية لا خيانة للأسرة الأولى. وفي المقابل قد يقع بعض الوالدين في ألم الفقد عند تغير أدوارهم، فيفسرون هذا الاستقلال الصحيح على أنه برود أو جحود. ويحل الحوار الدافئ المتكرر هذا اللبس حين يجمع الابن بين الوضوح في استقلال بيته وبين الوفاء الثابت بالزيارة والسؤال والتقدير.\n\nفالمسافة المنظمة تحمي المحبة من الاحتكاك المستمر وتبقي القلوب قريبة دون اختناق.',
        bodyEn:
          'When adult children launch careers or build marriages, protecting gentle privacy around household finances and decisions reflects healthy maturity—not betrayal of parents. Aging parents naturally grieve shifting roles at times and may briefly misread healthy autonomy as coldness. Steady visits, warm check-ins, and calm reassurance dissolve that fear while preserving clear adult boundaries.\n\nRespectful space keeps affection fresh rather than tangled in constant friction.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'handling_difficult_histories',
        headingAr: 'معالجة الجراح القديمة بصراحة متزنة وحفظ الأمان عند الأذى',
        headingEn: 'Navigating Unresolved Wounds and Protecting Safety in Severe Harm',
        epistemicTag: 'I',
        bodyAr:
          'ليست كل علاقة أبوية خالية من الذكريات القاسية أو التقصير القديم؛ وقد يشعر بعض الأبناء عند النضج بحزن عميق أو حيرة بين الرغبة في الوفاء وبين الألم من قسوة سابقة أو تفضيل غير عادل. وهنا يساعد الفصل بين الإقرار الصادق بالخطأ وبين الغرق في الانتقام أو القطيعة التامة على إيجاد صيغة عادلة تحفظ كرامة الطرفين. وفي الحالات الشديدة التي يستمر فيها الإيذاء النفسي أو الجسدي أو الاستغلال المالي، تتقدم حماية السلامة النفسية وتنظيم مسافة آمنة دون شعور بالذنب المزيف.',
        bodyEn:
          'Not every upbringing feels smooth; many adults carry real grief over harsh criticism, favoritism, or neglect from earlier years. Mature navigation separates honest naming of what hurt from vengeful bitterness, seeking fair patterns of contact that protect peace. Whenever active abuse, manipulation, or severe intimidation persists, maintaining safe distance and clear limits protects dignity without false guilt.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'shared_rituals_across_generations',
        headingAr: 'صناعة ذكريات ولقاءات دافئة تبقى بعد تغير الظروف',
        headingEn: 'Keeping Warm Intergenerational Rituals Alive',
        epistemicTag: 'I',
        bodyAr:
          'تتجدد الألفة بين الأبناء والوالدين بلفتات بسيطة ثابتة تتجاوز الزيارات السريعة المزدحمة بالشاشات: جلسة شاي هادئة لسماع ذكريات الأهل وقصصهم، ومساعدة عملية غير منتظرة في شؤون المنزل والعلاج، وإشراك الأحفاد في أجواء الوقار والمرح معًا. هذه اللحظات تزرع في نفس الجيل الجديد قيمة الوفاء وتجعل العائلة ملاذًا يمتد عبر العقود.',
        bodyEn:
          'Warmth across generations thrives inside unhurried moments: a quiet cup of tea hearing old family stories, practical help with errands or appointments, and linking grandchildren with grandparents through laughter and respect. Simple continuity passes living loyalty directly down the line.',
        citationIds: ['REF-P-020', 'REF-I-001'],
      },
      {
        key: 'mercy_as_legacy',
        headingAr: 'الرحمة التي يزرعها اليوم هي الإرث الذي يحصده الغد',
        headingEn: 'Mercy Practiced Today Shapes Tomorrow’s Family Legacy',
        epistemicTag: 'Q',
        bodyAr:
          'تتعلم الأجيال كيف تعامل آباءها وأبناءها من المشهد الحي الذي تراه كل يوم أكثر مما تتعلمه من الخطب. وحين يصبح البيت مساحة يُكرم فيها الكبير دون إذلال الصغير، ويُربى فيها الطفل دون قسوة أو قهر، تستمر سلسلة الرحمة والعدل جيلاً بعد جيل وتثمر مجتمعًا أكثر طمأنينة وتماسكًا.',
        bodyEn:
          'Children learn how to honor elders and raise their own households by watching living examples far more than lectures. Homes honoring aging parents without crushing the young—and nurturing children without cruelty—transmit a durable legacy of mercy and peace.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    refIds: ['REF-E-001', 'REF-P-020', 'REF-Q-001', 'REF-T-009', 'REF-I-001'],
  },

  'M07.B03.C01.S01.A02': {
    articleId: 'M07.B03.C01.S01.A02',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يجسّد البر بوصفه إحسانًا عمليًا ورحمة متزنة لا طاعة عمياء في الظلم أو تضحية مدمّرة للذات.',
      importanceEn: 'Frames filial kindness (birr) as compassionate, practical honor—never blind submission to injustice or self-destruction.',
      scopeAr: 'التأصيل القرآني والنبوي للبر، الرعاية اليومية، عبء مقدم الرعاية، التمييز عن الاستغلال العاطفي، والتوفيق بين البر والأسرة.',
      scopeEn: 'Quranic and Prophetic birr, practical caregiving, caregiver burden evidence, boundaries against guilt manipulation, and balance.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل أخلاقي وتطبيقي مركزي لتصحيح فهم البر وحماية مقدمي الرعاية.',
      sizeRationaleEn: 'Key ethical subtopic uniting sincere birr with realistic caregiver care.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'true_meaning_of_birr',
        headingAr: 'معنى البر يتجاوز أداء الواجب الشكلي إلى السخاء بالرحمة والأدب',
        headingEn: 'True Birr Reaches Beyond Checklist Duty Into Warm Mercy',
        epistemicTag: 'Q',
        bodyAr:
          'لا يختزل المفهوم القرآني للبر في تحويل مبالغ مالية باردة أو زيارات خاطفة ثقيلة لإسقاط العتب الاجتماعي، بل يجمع بين حفظ الكرامة، وخفض جناح الذل بالرحمة، وحسن الاستماع، والسعي العملي في إدخال الطمأنينة والسرور إلى قلب الأب والأم، والدعاء الصادق لهما في حياتهما وبعد رحيلهما.\n\nكما يُبيّن الفهم المتزن أن البر خلق اختياري كريم تحركه المحبة والوفاء والمسؤولية، لا أداة قمع تُستعمل لإذلال الأبناء الكبار أو إطفاء إرادتهم الكريمة.',
        bodyEn:
          'Quranic birr never reduces honor to cold transfers or rushed duty visits meant to silence gossip. It unites tender humility, courteous listening, genuine delight in bringing ease to parents’ hearts, faithful care during frailty, and sincere prayer throughout life and beyond.\n\nBalanced understanding keeps birr rooted in loving fidelity rather than twisting a sacred virtue into a whip silencing adult children’s conscience.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'prophetic_priority_of_service',
        headingAr: 'مكانة بر الوالدين وتوقيرهما في السنة النبوية الصحيحة',
        headingEn: 'High Station of Filial Honor in Authentic Prophetic Guidance',
        epistemicTag: 'S',
        bodyAr:
          'تُبرز السنة النبوية الصحيحة منزلة البر الرفيعة ولا سيما حق الأم في حسن الصحبة، وتؤكد أن رعاية الوالدين وملازمتهما عند الضعف من أحب الأعمال وأعظم أبواب الخير والبركة. وتحفظ السيرة كذلك أدب التلطف في المناداة، وعدم التضجر من تكرار الأسئلة عند الكبر، وتقدير تضحياتهما المبكرة بالعرفان لا بالمنّة.\n\nويكشف هذا الهدي عن جمال الوفاء الإنساني الذي يحمي كبار السن من الشعور بالوحدة أو كونهم عبئًا ثقيلًا على أبنائهم.',
        bodyEn:
          'Authentic Sunnah places filial honor—and especially gentle companionship toward one’s mother—among the noblest acts of devotion, uplifting quiet caregiving during old age. Prophetic etiquette encourages tender address, patience when older memory repeats questions, and warm gratitude that spares elders from feeling like inconvenient burdens.\n\nSuch living mercy keeps older parents deeply cherished within family life.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'caregiver_health_evidence',
        headingAr: 'الوعي النفسي بضغوط مقدم الرعاية كما توثقها المراجعات التلوية',
        headingEn: 'Empirical Evidence on Caregiver Strain and Well-Being',
        epistemicTag: 'P',
        bodyAr:
          'توضح المراجعة التلوية البارزة لمارتن بينكوارت وسيلفيا سورنسن حول الفروق بين مقدمي الرعاية وغيرهم أن رعاية الوالدين المرضى أو المصابين بالخرف والإعاقات المزمنة تفرض إجهادًا نفسيًا وجسديًا ملموسًا يرفع احتمالات التوتر والاكتئاب واضطراب النوم إذا تحمّلها فرد واحد منفردًا دون مساندة أو راحة. وتبرز هذه النتيجة العلمية أهمية تقاسم العبء بين الإخوة، وطلب الرعاية الطبية المساعدة، والاعتراف بمشروعية تعب الابن البار.\n\nفإقرار مقدم الرعاية بحاجته إلى النوم والراحة ليس عقوقًا، بل شرط ضروري لاستمرار البر برفق وجودة طويلة الأمد.',
        bodyEn:
          'Martin Pinquart and Silvia Sörensen’s landmark meta-analysis comparing caregivers and non-caregivers documents real physical and psychological strain—elevated stress, disrupted sleep, and depression risk—when one family member shoulders chronic elder care alone without respite. Recognizing that evidence underscores sharing duty fairly across siblings and utilizing home-health or clinical support.\n\nA devoted son or daughter needing rest or help is never failing birr; sustaining personal health preserves gentleness and dignity for parents over the long haul.',
        citationIds: ['REF-P-035'],
      },
      {
        key: 'birr_without_self_destruction',
        headingAr: 'التوفيق العادل بين البر بالوالدين وحقوق الزوجة والأبناء والنفس',
        headingEn: 'Balancing Filial Kindness with Marriage, Children, and Self',
        epistemicTag: 'I',
        bodyAr:
          'كثيرًا ما يقع الإنسان المخلص في تمزق موجع حين تتضارب متطلبات رعاية والديه مع حاجات شريك حياته وأطفاله وعمله. وتقدم الحكمة الأخلاقية ميزانًا عادلًا يعطي كل ذي حق حقه دون أن يسحق بيته الجديد أو يهمل والديه: فالتخطيط المنظم للمواعيد والمال، والشراكة الصادقة مع الإخوة، والتفاهم الصريح مع الزوجة أو الزوج، كلها خطوات تصنع تناغمًا كريمًا وتمنع انفجار الغضب والمرارة.',
        bodyEn:
          'Conscientious adults often feel pulled in painful directions between aging parents, spouse, young children, and livelihood. Wise stewardship balances honest obligations through transparent calendars, shared sibling rotation, and open partnership with one’s spouse—protecting both parents and the new household from quiet burnout.',
        citationIds: ['REF-I-001', 'REF-P-035'],
      },
      {
        key: 'birr_not_obedience_in_wrong',
        headingAr: 'خط فاصل واضح: البر لا يسوّغ طاعة الأهل في ظلم النفس أو الآخرين',
        headingEn: 'Clear Boundary: Birr Never Commands Obeying Harm or Injustice',
        epistemicTag: 'Q',
        bodyAr:
          'يرسم القرآن الكريم قاعدة صريحة تمنع الطاعة العمياء عند الأمر بمعصية أو ظلم، ويبقي واجب المصاحبة بالمعروف قائمًا دون انحناء للباطل. وبالمثل لا يجيز البر لأي والد أن يأمر ابنه بظلم زوجته أو تطليقها بغير حق أو أخذ مالها، كما لا يبيح إكراه الابنة على زواج ترفضه أو التستر على إيذاء الأطفال. وحين يعتذر الابن بأدب وثبات عن تلبية طلب ظالم، فهو يمارس أرفع صور العدل والأدب معًا.',
        bodyEn:
          'The Quran firmly forbids obeying unjust commands while preserving courteous dignity. Filial honor never obligates mistreating a spouse, forcing an unwanted divorce, seizing someone’s income, accepting coerced marriage, or hiding harm to children. Declining an unfair demand politely yet firmly upholds both compassion and justice.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'sharing_load_among_siblings',
        headingAr: 'المشاركة العادلة بين الإخوة ومنع تحميل طرف واحد المسؤولية كلها',
        headingEn: 'Fair Sibling Teamwork Instead of Burdening One Caregiver',
        epistemicTag: 'I',
        bodyAr:
          'تتضرر الأسر كثيرًا حين يُلقى عبء رعاية الوالدين كاملًا على الابنة غير المتزوجة أو الابن الأقرب سكنًا بينما يكتفي الباقون بانتقاد التفاصيل من بعيد. والبر الجماعي العادل يوزع الأدوار وفق القدرة الفعلية: من يتابع الطبيب، ومن يسهم ماليًا، ومن يتولى الزيارات المنتظمة وعطلة نهاية الأسبوع، بحيث تبقى الرحمة موصولة ولا تُظلم نفس واحدة بالاستنزاف.',
        bodyEn:
          'Families unfairly strain relationships when elder care lands entirely on one unmarried daughter or the nearest son while distant siblings critique from the sidelines. Fair teamwork blends real capacities—medical follow-ups, financial sharing, weekend relief—keeping devotion sustainable for everyone.',
        citationIds: ['REF-P-035', 'REF-I-001'],
      },
      {
        key: 'birr_after_loss',
        headingAr: 'استمرار الوفاء بالوالدين بعد رحيلهما بالخير والصدقة وصلة الرحم',
        headingEn: 'Lasting Fidelity After Parents Pass Away',
        epistemicTag: 'S',
        bodyAr:
          'يمدّ الهدي النبوي أفق البر حتى بعد الوفاة من خلال الدعاء الصادق، والوفاء بعهودهما المشروعة، وإكرام أصدقائهما، وصلة الرحم التي كانت متصلة بهما، وتحويل ذكراهما الطيبة إلى عمل نافع يستمر أثره في الدنيا. وهذا المعنى العميق يخفف وجع الفقد ويحول المحبة إلى نور هادئ يتواصل.',
        bodyEn:
          'Prophetic guidance extends loyalty far beyond parting through steady prayer, honoring good promises, welcoming parents’ friends, nurturing kinship ties, and turning memory into ongoing kindness—softening grief with enduring grace.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-S-001', 'REF-S-002', 'REF-P-035', 'REF-I-001'],
  },

  'M07.B03.C01.S01.A03': {
    articleId: 'M07.B03.C01.S01.A03',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسي حقوق الوالدين كاملة في الكرامة والرعاية والمشورة، ويوازنها بوضوح ضد التسلط أو إسقاط حقوق الأبناء.',
      importanceEn: 'Affirms parents’ rightful honor, care, and respect alongside unambiguous limits against domination or coercion.',
      scopeAr: 'الحقوق المادية والمعنوية، القول الكريم وحفظ الوقار، التمييز عن الوصاية القسرية، والاحترام عند اختلاف الرأي.',
      scopeEn: 'Material and emotional duties, courteous tone, distinction from authoritarian control, and calm disagreement.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل توازني لحفظ حقوق الوالدين وكرامة الأبناء الكبار.',
      sizeRationaleEn: 'Balanced ethical subtopic honoring parents with clarity and fairness.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'core_rights_of_parents',
        headingAr: 'أركان حقوق الوالدين المادية والمعنوية في الرعاية والوقار',
        headingEn: 'Core Material and Emotional Rights of Parents',
        epistemicTag: 'Q',
        bodyAr:
          'تتأكد حقوق الوالدين على أبنائهما في أبعاد واضحة ومتكاملة: حق الاحترام ولين الكلام وحفظ الوقار، وحق النفقة والرعاية الصحية والاهتمام عند الحاجة والضعف، وحق التواصل والزيارة الصادقة كي لا يشعرا بالإهمال والنسيان، وحق الدعاء والوفاء لذكراهما.\n\nوتكتسب هذه الحقوق وزنًا أخلاقيًا خاصًا في مراحل الكبر والمرض حين تتراجع القدرة البدنية وتشتد الحاجة إلى وجود أبناء أمناء يردّون بعض ما قُدّم لهم من سهر وعناية.',
        bodyEn:
          'Parents hold enduring rights across tangible and emotional life: gracious speech and visible honor, faithful material and medical care during need or frailty, warm regular presence guarding against loneliness, and sincere prayer and remembrance.\n\nThose duties carry heightened weight in later decades as physical vigor fades and steady, loyal adult children become the quiet anchor of dignity.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'speech_free_of_disdain',
        headingAr: 'حرمة التأفف والإهانة وحفظ مشاعر الكبير عند العجز',
        headingEn: 'Gentle Speech Free of Impatience or Disdain',
        epistemicTag: 'Q',
        bodyAr:
          'يحذر القرآن الكريم من أدنى لفظة تضجر أو احتقار تجاه الوالدين عند تقدمهما في العمر، لأن نبرة النفاد أو التذمر تجرح كرامة من أفنى سنوات عمره في حمل الصغير وتدبيره. وحتى عند وقوع خطأ من الأب أو الأم أو تكرار ملاحظة غير دقيقة، يظل التعبير الهادئ المهذب والابتسامة الصبورة واجبًا أخلاقيًا يرفع مقام الابن ويصون سلام البيت.',
        bodyEn:
          'The Quran explicitly cautions against even a sigh of contempt toward aging parents—knowing impatient tones cut deep into those who spent decades tending fragile childhood. Even when elders make mistakes or repeat complaints, composed courtesy protects honor and calms the entire room.',
        citationIds: ['REF-Q-001', 'REF-S-002'],
      },
      {
        key: 'distinguishing_rights_from_control',
        headingAr: 'الفصل بين حقوق الوالدين المشروعة وبين مصادرة قرار الأبناء الراشدين',
        headingEn: 'Separating Rightful Parental Honor from Coercive Control',
        epistemicTag: 'T',
        bodyAr:
          'يُعاني كثير من الشباب من خلط مربك يجعل كل اعتراض مهذب على خيار دراسي أو وظيفي أو زوجي «عقوقًا»، رغم أن حق الوالدين يقتضي الاستشارة الرفيقة والتوقير لا التملك أو الإكراه. ويوضح الميزان الشرعي والمقاصدي أن الابن الراشد مسؤول أمام الله عن قراراته وبناء بيته وعدله مع زوجته وأطفاله، وأن اختلاف الرأي المشروع مع الوالدين لا يمس البر متى بقي مقترنًا باللطف وحسن الأدب.',
        bodyEn:
          'Adult children often face confusing pressure labeling any polite disagreement over career, spouse, or household plans as betrayal. Rightful honor calls for listening respectfully and valuing parental wisdom—not surrendering adult agency or moral accountability. Sound ethical principles affirm that calm, courteous disagreement leaves filial devotion completely intact.',
        citationIds: ['REF-T-009', 'REF-I-001'],
      },
      {
        key: 'support_during_elder_vulnerability',
        headingAr: 'صيانة كرامة الوالدين المالية والنفسية عند ضعف الذاكرة أو الجسد',
        headingEn: 'Guarding Elders’ Financial and Emotional Dignity During Frailty',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث الدعم الأسري والرعاية الاجتماعية أن كبار السن يحتفظون بحاجة ماسة إلى الإحساس بالاحترام والمشاركة في القرارات التي تخص حياتهم اليومية قدر استطاعتهم. فلا يصح حرمان المسن من إدارة أمواله أو الاستهزاء بنسيانه أو التحدث عنه في حضرته كأنه غائب غير عاقل؛ بل يُدار أمره بشفافية وأمانة ومشورة طبية متزنة تحمي حقوقه من أي استغلال داخلي أو خارجي.',
        bodyEn:
          'Social-support research confirms older adults deeply retain the need for respect and meaningful voice in everyday decisions affecting their care. Talking over an elder as though invisible, mocking memory lapses, or quietly siphoning savings violates core trust; transparent stewardship paired with medical guidance guards dignity against exploitation.',
        citationIds: ['REF-P-020', 'REF-T-009'],
      },
      {
        key: 'honoring_disagreed_parents',
        headingAr: 'حفظ حق المصاحبة بالمعروف حتى عند اختلاف القناعات أو الطباع',
        headingEn: 'Preserving Kindness Even Across Deep Value Differences',
        epistemicTag: 'S',
        bodyAr:
          'حتى في أقصى حالات التباين الفكري أو الديني، يبقى مبدأ الإحسان المعيشي والأدب الرفيع ثابتًا ومكفولًا للوالدين. ولا يشترط التقارب الإنساني التطابق التام في وجهات النظر، بل صدق النية وبقاء الجسر مفتوحًا بكلمة طيبة وسؤال دائم يحفظ وشائج القربى.',
        bodyEn:
          'Even across profound differences in outlook or conviction, generous everyday decency and gracious address remain intact. Enduring care does not demand uniform opinions—it honors steady presence and respectful humanity.',
        citationIds: ['REF-S-001', 'REF-Q-001'],
      },
      {
        key: 'boundaries_in_abuse_or_exploitation',
        headingAr: 'حفظ السلامة عند تعرّض الأبناء لأذى متكرر دون فقدان الإنصاف',
        headingEn: 'Protecting Safety When Chronic Harm Threatens Adult Children',
        epistemicTag: 'I',
        bodyAr:
          'متى تكرر الأذى اللفظي أو الجسدي أو الابتزاز العاطفي والمالي على نحو يضر بصحة الابن النفسية أو استقرار بيته وأطفاله، يصبح تنظيم مسافة آمنة وواضحة مع الإبقاء على الأدب العام والعدل المادي عند الحاجة حقًا مشروعًا تحميه قواعد عدم الضرر. فالحماية من الأذى لا تلغي الأدب الأخلاقي، بل تمنع تدمير الأسرتين معًا.',
        bodyEn:
          'Where persistent verbal cruelty, violence, or financial exploitation endangers an adult child’s mental health or young family, keeping calm, structured distance alongside basic fairness honors the core principle against self-harm. Protecting safety preserves justice rather than destroying morality.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'gratitude_as_living_ethic',
        headingAr: 'تربية العرفان اليومي وصيانة ذاكرة الفضل داخل الأسرة',
        headingEn: 'Cultivating Everyday Gratitude Across Generations',
        epistemicTag: 'I',
        bodyAr:
          'يزدهر الوفاء حين يعبّر الأبناء عن تقديرهم للأهل بالكلمة الواضحة في حياتهم لا بعد فوات الأوان، وحين يعلمون أطفالهم أن كرامة الكبار وحكمتهم وصبرهم كنز يُحفَظ بالمحبة والخدمة الصادقة والاحترام العملي.',
        bodyEn:
          'Gratitude flourishes best spoken aloud while parents can still hear it—teaching younger grandchildren that honoring elders through warmth, service, and dignity anchors a humane society.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-I-001', 'REF-P-020'],
  },

  'M07.B03.C01.S01.A04': {
    articleId: 'M07.B03.C01.S01.A04',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرسم دور الأب المعاصر كحاضن رحيم وقدوة متزنة وشريك فعلي في التربية لا مجرد ممول أو سلطة تخويف.',
      importanceEn: 'Frames fatherhood as warm presence, steady example, and active co-parenting—far beyond paycheck or fear.',
      scopeAr: 'الحضور العاطفي، المشاركة التربوية، أدلة التربية المشتركة، التوازن بين الحزم واللطف، ومسؤولية الأمان الأسري.',
      scopeEn: 'Emotional presence, active caregiving, coparenting evidence, gentle firmness, and household safety.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تربوي تطبيقي يعيد التوازن لصورة الأبوة الحديثة والأصيلة.',
      sizeRationaleEn: 'Applied family subtopic renewing balanced, nurturing fatherhood.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'father_beyond_provider',
        headingAr: 'الأبوة حضور عاطفي وتربوي حي لا مجرد توفير للمال',
        headingEn: 'Fatherhood as Warm Presence, Not Solely Financial Provision',
        epistemicTag: 'E',
        bodyAr:
          'يتعثر كثير من الآباء بسبب صورة مختزلة تجعل دور الأب محصورًا في جلب الرزق وإصدار الأوامر والعقاب عند الخطأ، بينما يغيب دفء حضن الأب، وحواره اليومي، ومشاركته في اللعب والدراسة والاهتمام بصحة الأبناء. ورغم نبل الكدّ المعيشي وقيمته العالية، فإن الطفل لا يكتفي بمأوى وطعام؛ بل يبحث في أبيه عن نموذج مرئي للأمان والقوة الرحيمة والعدل.\n\nوحين يحضر الأب بقلبه ووقته كما يحضر بعمله، يمنح أبناءه ثقة عميقة بالنفس وشعورًا صلبًا بأنهم محبوبون لذواتهم.',
        bodyEn:
          'Narrow cultural scripts too often box fathers into earning money and enforcing penalties while sidelining daily tenderness, homework patience, laughter, and emotional attunement. Earning a livelihood deserves deep respect, yet children need more than shelter and bills; they look directly to a father’s warmth as a living portrait of steady safety and gentle fairness.\n\nWhen a father offers attention alongside provision, children absorb sturdy confidence that they are genuinely cherished.',
        citationIds: ['REF-E-001', 'REF-P-033'],
      },
      {
        key: 'prophetic_model_of_fatherhood',
        headingAr: 'رفق الأبوة وتقبيل الأطفال وملاعبتهم في السنة النبوية الصحيحة',
        headingEn: 'Tenderness, Play, and Dignity in Authentic Prophetic Fatherhood',
        epistemicTag: 'S',
        bodyAr:
          'تحفل السنة النبوية الصحيحة بمشاهد دافئة لرحمة النبي صلى الله عليه وسلم بالأطفال وتقبيلهم وإجلاسهم بقربه وحملهم في الصلاة وملاطفتهم وتفقد مشاعرهم، وتقرّر صراحةً أن من لا يرحم لا يُرحم. وتنسف هذه السيرة الراقية كل تصور قاسٍ يجعل الجمود العاطفي علامةً للرجولة، وتؤكد أن التواضع والحنان تجاه الصغار أرفع مقامًا وأكثر تأثيرًا في تشكيل شخصياتهم.',
        bodyEn:
          'Authentic Prophetic guidance preserves deeply affectionate scenes of embracing children, lifting them gently, speaking playfully, and rebuking emotional coldness—explicitly affirming that mercy invites mercy. Such living example dismantles myths pairing fatherhood with stern aloofness, highlighting tender closeness as true moral strength.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-Q-001'],
      },
      {
        key: 'coparenting_research_father',
        headingAr: 'أثر المشاركة الفاعلة للأب والتربية المشتركة في نمو الطفل',
        headingEn: 'Empirical Impact of Active Fathering and Coparenting',
        epistemicTag: 'P',
        bodyAr:
          'يوضح إطار مارك فاينبرغ للتربية المشتركة والدراسات التطورية المتتابعة أن اتفاق الوالدين وتعاون الأب المباشر في تفاصيل الرعاية اليومية والتربية يرفعان جودة التوافق النفسي والأكاديمي للأبناء، ويخففان الاحتراق العاطفي عن الأم، ويعززان تماسك الزواج نفسه. ولا يُنظر إلى عمل الأب داخل البيت هنا كـ«مساعدة تفضلية» للأم، بل كمسؤولية أبوية أصيلة وشراكة عادلة لبناء الإنسان.',
        bodyEn:
          'Mark Feinberg’s coparenting framework and longitudinal developmental studies confirm that active paternal engagement and coordinated teamwork substantially improve children’s emotional regulation and schooling while lightening maternal burnout and strengthening marriage. Caring for shared children is never a favor to the mother; it stands as core paternal stewardship.',
        citationIds: ['REF-P-033'],
      },
      {
        key: 'gentle_firmness_not_fear',
        headingAr: 'الجمع بين الحزم الواضح والرحمة الثابتة بدل التخويف والصراخ',
        headingEn: 'Uniting Steady Guidance with Warmth Instead of Fear',
        epistemicTag: 'I',
        bodyAr:
          'يربي الأب الحكيم أبناءه بالقرب والوضوح والثبات لا بالرهبة والصوت العالي والضرب. فالقوة الهادئة التي تحدد قواعد مفهومة وتنصت لتبرير الطفل وتُصحح الخطأ بلطف تعلّم الابن احترام المبدأ نفسه حتى في غياب الرقيب، بينما يصنع التخويف طاعةً هشة تتبخر خارج المنزل وتملأ القلب بالكتمان والقلق.',
        bodyEn:
          'Effective fathers guide through calm consistency and clear explanation rather than intimidation or loud threats. Quiet strength teaching reasons behind rules builds internal conscience lasting well outside supervision, whereas fear breeds brittle compliance and secrecy.',
        citationIds: ['REF-I-001', 'REF-P-033'],
      },
      {
        key: 'modeling_respect_toward_mother',
        headingAr: 'كيف يصنع احترام الأب للأم أمان الطفل ونظرته للزواج',
        headingEn: 'How a Father’s Respect for the Mother Shapes Children’s Security',
        epistemicTag: 'I',
        bodyAr:
          'أعظم درس يلقّنه الأب لأبنائه وبناته لا يرد في محاضرة وعظية، بل في نبرته حين يخاطب زوجته وفي إنصافه لها وتقدير تعبها أمام الجميع. فالابن يتعلم من أبيه كيف يكرّم المرأة ويشارك في العدل، والابنة تستمد من معاملته أول مقياس عملي للأمان والكرامة التي تستحقها في حياتها المستقبلية.',
        bodyEn:
          'A father’s loudest sermon arrives daily in how he speaks to and honors his spouse. Sons absorb how strength pairs with justice and kindness; daughters form their earliest template of what respectful, safe partnership looks like.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'supporting_adolescents_and_vulnerability',
        headingAr: 'مرافقة المراهقين والإنصات لمشاعر الضعف والضيق بلا سخرية',
        headingEn: 'Staying Close During Adolescence Without Mockery',
        epistemicTag: 'E',
        bodyAr:
          'يتزايد احتياج البنين والبنات مع دخول الشباب إلى أب يجالسهم دون استعلاء، ويعترف أحيانًا بأخطائه وتجاربه السابقة بتواضع، ويدعم شغفهم وهواياتهم، ويسمح لهم بالكلام عن خوفهم أو إخفاقهم دون معايرة. وهذا القرب الصادق يصبح أمتن حصن نفسي يحمي الشاب من التيه والانقياد للضغوط السلبية.',
        bodyEn:
          'As children move into adolescence, an approachable father who admits past stumbles humbly, backs emerging talents, and hears vulnerability without sarcasm builds durable resilience against destructive peer drift.',
        citationIds: ['REF-E-001', 'REF-S-002'],
      },
      {
        key: 'present_father_busy_life',
        headingAr: 'تنظيم الوقت المحدود لصناعة حضور نوعي متكرر يوميًا',
        headingEn: 'Turning Busy Schedules Into Reliable Daily Connection',
        epistemicTag: 'I',
        bodyAr:
          'لا يُشترط للأب العامل أن يتفرغ طوال اليوم كي يكون أبًا رائعًا؛ بل تكفي مساحات قصيرة مركزة خالية من الهاتف كل يوم: توصيلة مدرسية بحوار دافئ، أو وجبة عشاء مشتركة، أو نصف ساعة لعب وقراءة ومشي، تترك أثرًا أعمق بكثير من ساعات طويلة من التواجد الشكلي المنشغل بالشاشات.',
        bodyEn:
          'Working fathers do not need endless free hours to leave a lifelong imprint; modest screen-free anchors—a warm commute chat, shared dinner, thirty minutes of play or reading—far outshine hours spent physically present yet lost behind devices.',
        citationIds: ['REF-P-033', 'REF-I-001'],
      },
    ],
    refIds: ['REF-E-001', 'REF-P-033', 'REF-S-001', 'REF-S-002', 'REF-Q-001', 'REF-I-001'],
  },

  'M07.B03.C01.S01.A05': {
    articleId: 'M07.B03.C01.S01.A05',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يكرّم دور الأم الواقعي بوصفه إنسانة كاملة لها طاقة وحقوق وتستحق الدعم الفعلي لا التمجيد الخطابي المرهق.',
      importanceEn: 'Honors motherhood realistically as whole human life deserving practical partnership—not exhausting idealized guilt.',
      scopeAr: 'الاعتراف العاطفي والعملي، التوازن بين العطاء والذات، منع احتراق الأم، ورفض لومها الدائم على كل تعثر.',
      scopeEn: 'Practical partnership, avoiding maternal burnout, rejecting unfair blame, and balancing care with personal well-being.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل إنصاف وتوازن لدعم الأمهات وحماية صحة الأسرة.',
      sizeRationaleEn: 'Compassionate subtopic supporting mothers’ dignity and sustainable care.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'honoring_mothers_beyond_slogans',
        headingAr: 'تكريم الأم الحقيقي يكون بالمساندة والعدل لا بالشعارات المنهكة',
        headingEn: 'Real Honor for Mothers Comes Through Relief and Fairness, Not Slogans',
        epistemicTag: 'I',
        bodyAr:
          'يتعالى المجتمع كثيرًا في مدح تضحيات الأم وصبرها وسهرها، لكنه أحيانًا يوقعها تحت ضغط قاسٍ حين يحوّل ذلك التمجيد إلى صورة أم مثالية خارقة لا تكلّ ولا تمرض ولا تخطئ ولا يحق لها وقت راحة أو طموح خاص. والتكريم الصادق يبدأ برؤية الأم بوصفها إنسانة حقيقية لها جسد يتعب وقلب يحتاج للتقدير والاحتواء وعقل يستحق الفرص والنمو.\n\nفالمساندة الفعلية في أعباء البيت والتربية، واحترام خصوصيتها وصحتها النفسية والجسدية، أبلغ ألف مرة من عبارات الثناء العابرة التي تُبقي الحمل كله على كتفيها.',
        bodyEn:
          'Communities gladly celebrate mothers’ tireless sacrifice in speeches—yet too often wrap praise into an exhausting halo expecting a superhuman woman who never tires, aches, errs, or claims personal rest. Honest honor begins by seeing a mother as a whole human being with finite stamina, legitimate feelings, and worth beyond constant labor.\n\nConcrete sharing of chores, emotional care, and protected rest honors mothers far more faithfully than poetic praise leaving every burden on her shoulders.',
        citationIds: ['REF-I-001', 'REF-P-035'],
      },
      {
        key: 'quran_sunnah_mothers_station',
        headingAr: 'عظمة مكانة الأم ورحمة الإسلام بها في القرآن والسنة الصحيحة',
        headingEn: 'High Station and Compassionate Honor of Mothers in Revelation',
        epistemicTag: 'S',
        bodyAr:
          'يُبرز القرآن الكريم مشقة الحمل والوضع والرضاع تقديرًا ملموسًا لجهد الأم الفريد ويأمر بالإحسان إليها، كما تضاعف السنة النبوية الصحيحة حقها في حسن الصحبة ثلاث مرات وتراعي ظروفها ورحمتها وتصون كرامتها المعيشية والعاطفية. وهذا التكريم الشرعي يستلزم دعمها عمليًا وتخفيف المشقة عنها لا تحميلها مزيدًا من التضحية القسرية باسم الأجر والصبر.',
        bodyEn:
          'The Quran explicitly remembers the physical labor of carrying and nurturing infants, and authentic Sunnah repeats a mother’s right to warm companionship threefold—calling families to shield her dignity and ease her strain rather than forcing endless martyrdom.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'maternal_burnout_evidence',
        headingAr: 'حقيقة احتراق الأمهات وأهمية الشراكة والدعم كما يبين البحث',
        headingEn: 'Evidence on Caregiver Strain, Burnout, and Shared Parenting',
        epistemicTag: 'P',
        bodyAr:
          'تلتقي أبحاث بينكوارت وسورنسن حول إرهاق مقدمي الرعاية مع إطار فاينبرغ للتربية المشتركة لتكشف أن تحمل الأم وحدها لكل شؤون الصغار والبيت — أو الجمع غير المدعوم بين وظيفة كاملة ومهام الرعاية — يرفع بقوة احتمالات الإرهاق المزمن والاكتئاب واضطراب النوم وسرعة الانفعال. وحين تشترك الأسرة والمجتمع والأب في تقاسم العبء تتعافى صحة الأم وتتحسن جودة الرعاية اليومية المقدمة للأطفال جميعًا.',
        bodyEn:
          'Pinquart and Sörensen’s caregiver research alongside Feinberg’s coparenting studies clearly show that solo responsibility for household care—or unsupported double shifts combining paid work and full home duties—sharply lifts exhaustion, sleep trouble, and low mood. Genuine partnership lifts maternal health and elevates warmth across the entire home.',
        citationIds: ['REF-P-035', 'REF-P-033'],
      },
      {
        key: 'refusing_unfair_maternal_blame',
        headingAr: 'رفض ثقافة تحميل الأم وحدها مسؤولية كل تعثر تربوي أو عائلي',
        headingEn: 'Rejecting Culture That Blames Mothers Alone for Every Strained Outcome',
        epistemicTag: 'I',
        bodyAr:
          'يميل كثير من الناس إلى سؤال الأم وحدها عند أي خطأ سلوكي يرتكبه طفل أو تعثر دراسي، مع التغاضي عن دور الأب والمدرسة والبيئة والأقران والظروف الصحية. هذا الانحياز القاسي يزرع ذنبًا مزمنًا يثقل ضمير الأمهات بلا حق. وتؤكد النظرة العلمية والأخلاقية أن التربية عمل جماعي تشاركي لا ينجح باللوم الفردي بل بالتعاون والإنصاف.',
        bodyEn:
          'Whenever a child stumbles academically or behaviorally, public blame too swiftly singles out the mother while overlooking fathers, schools, peers, and health context. That unfair bias fuels crushing guilt. Sound science and ethics affirm parenting as shared stewardship—never one person’s solitary trial.',
        citationIds: ['REF-I-001', 'REF-P-033'],
      },
      {
        key: 'balancing_care_and_personal_wellbeing',
        headingAr: 'مشروعية راحة الأم وصداقاتها وعلاجها النفسي عند الحاجة',
        headingEn: 'Legitimacy of Rest, Friendship, and Mental Health Care for Mothers',
        epistemicTag: 'P',
        bodyAr:
          'ليست عناية الأم بنومها وصحتها ووقتها الهادئ أنانية تخون أبناءها، بل ضرورة حيوية تحمي توازن البيت كله؛ فالشخص المنهك نفسيًا وجسديًا يعجز عن منح الصبر والدفء مهما أخلصت نيته. كما ينبغي تيسير وصول الأمهات — وخاصة في فترة ما بعد الولادة أو أثناء ضغوط الرعاية الطويلة — إلى التقييم الطبي والنفسي المبكر بلا خجل أو وصمة.',
        bodyEn:
          'Protecting sleep, friendships, movement, and health is never selfishness; depleted caregivers cannot pour steadiness they do not possess. Ensuring stigma-free access to medical and mental health care—especially postpartum or during chronic caregiving—protects mothers and children together.',
        citationIds: ['REF-P-035', 'REF-I-001'],
      },
      {
        key: 'working_and_homemaking_respect',
        headingAr: 'احترام خيارات الأمهات المتنوعة بين التفرغ المنزلي والعمل المهني',
        headingEn: 'Respecting Diverse Paths Between Homemaking and Paid Work',
        epistemicTag: 'I',
        bodyAr:
          'تتعدد اختيارات الأمهات وتوازنات الأسر بحسب الظروف الاقتصادية والميول الشخصية؛ فتستحق الأم المتفرغة للبيت التقدير الكامل لقيمة عملها غير المدفوع، كما تستحق الأم العاملة مساندة عملية وشراكة عادلة لا اتهامًا بالتقصير. ويختفي التوتر المصطنع حين تحترم المجتمعات قرار كل أسرة وتعينها على نجاحه.',
        bodyEn:
          'Families balance economics and caregiving differently: homemaking mothers deserve full honor for vital unpaid labor, while employed mothers deserve tangible partnership rather than guilt. Respecting each household’s workable path quiets needless cultural rivalry.',
        citationIds: ['REF-I-001', 'REF-Q-001'],
      },
      {
        key: 'sustainable_maternal_warmth',
        headingAr: 'كيف يغدو الدعم الصادق للأم استثمارًا في سلامة الجيل كله',
        headingEn: 'Why Caring for the Mother Protects the Entire Next Generation',
        epistemicTag: 'I',
        bodyAr:
          'حين تُحاط الأم بالأمان والتقدير والشراكة العادلة، لا يُنقذ ذلك صحتها وحدها، بل يهدّئ إيقاع البيت بأكمله ويعلّم الأبناء أروع درس عملي في الرحمة والإنصاف والمسؤولية المتبادلة.',
        bodyEn:
          'Surrounding mothers with safety, gratitude, and genuine shared load restores calm across the whole home while teaching children living equity and compassion.',
        citationIds: ['REF-S-002', 'REF-P-033'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-035', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-033'],
  },
};
