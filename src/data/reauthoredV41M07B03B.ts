import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 41 (v41.0.0) — Batch 2D: M07.B03 (Part B: A06–A09)
 * Co-Parenting, Managing Family Disagreements, Aging Parents, Sibling Relationships.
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

export const REAUTHORED_V41_M07_B03_B: Record<string, Omit<FullArticleContent, 'faqsAr' | 'faqsEn' | 'misconceptionsAr' | 'misconceptionsEn'>> = {
  'M07.B03.C01.S01.A06': {
    articleId: 'M07.B03.C01.S01.A06',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يوضح أبعاد التربية المشتركة داخل الزواج وبعد الانفصال كضمانة مباشرة لاستقرار الطفل النفسي.',
      importanceEn: 'Clarifies coparenting teamwork within marriage and after separation as direct shelter for children.',
      scopeAr: 'أبعاد فاينبرغ للتربية المشتركة، خطر تقويض الشريك أمام الأطفال، أثر النزاع بين الأبوين، وبناء الاتساق المرن.',
      scopeEn: 'Feinberg coparenting dimensions, avoiding parental undermining, interparental conflict research, and calm coordination.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل تطبيقي مركزي لحماية الأطفال وتعزيز شراكة الوالدين.',
      sizeRationaleEn: 'Applied parenting-coordination subtopic protecting child well-being.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'coparenting_core_concept',
        headingAr: 'التربية المشتركة: تنسيق متكامل يوحّد الأمان للطفل',
        headingEn: 'Co-Parenting as Coordinated Teamwork Anchoring Child Safety',
        epistemicTag: 'P',
        bodyAr:
          'لا تعني التربية المشتركة مجرد تقسيم المواعيد أو تبادل نفقات الأبناء، بل تمثل قدرة الوالدين — سواء أكانا متزوجين أم منفصلين — على العمل بوصفهما فريقًا راشدًا يضع مصلحة الطفل وأمانه النفسي فوق الخلافات الشخصية. وقد بيّن مارك فاينبرغ في نموذجه العلمي أن التربية المشتركة تقوم على أربعة محاور مترابطة: الاتفاق الأساسي في تربية الطفل، وتوزيع العمل بإنصاف، والمساندة المتبادلة بدل التقويض، والإدارة المشتركة للخلافات بعيدًا عن توريط الأبناء.\n\nوحين يشعر الطفل بانسجام مرجعيته الأسرية تقل حيرته واضطرابه ويزدهر إحساسه بالثقة والانتماء.',
        bodyEn:
          'Co-parenting reaches well beyond splitting schedules or expenses; it describes how parents—married or separated—act as calm adult teammates placing a child’s emotional safety above personal friction. Mark Feinberg’s framework highlights four linked pillars: shared child-rearing agreements, fair division of labor, mutual backing rather than sabotage, and keeping conflict from trapping children.\n\nConsistent guidance across caregivers lowers confusion and lets children relax into secure growth.',
        citationIds: ['REF-P-033', 'REF-P-020'],
      },
      {
        key: 'interparental_conflict_cost',
        headingAr: 'أثر الصراع المستمر بين الوالدين على نفسية الطفل وسلوكه',
        headingEn: 'Research on How Interparental Conflict Shapes Youth Health',
        epistemicTag: 'P',
        bodyAr:
          'تكشف المراجعة العلمية لغوردون هارولد وروث سيلرز حول النزاع بين الوالدين أن تعرض الطفل المتكرر للخلافات العدائية وغير المحلولة يرتبط مباشرةً بارتفاع القلق والاكتئاب والمشكلات السلوكية وتدني الأداء الدراسي، حتى حين لا يُوجَّه العنف للطفل نفسه. ذلك أن الطفل يلوم نفسه أحيانًا على الشجار ويعيش حالة استنفار عصبي دائم خشية انهيار أسرته.\n\nوفي المقابل يشكّل الخلاف الهادئ الذي ينتهي بإصلاح محترم أمام الطفل درسًا عمليًا قيّمًا في كيفية تسوية الفروق بسلمية.',
        bodyEn:
          'Gordon Harold and Ruth Sellers’ research review shows that repeated exposure to hostile, unresolved parental conflict directly raises risks for youth anxiety, depression, conduct strain, and academic decline—even when anger never targets the child directly. Children often blame themselves quietly while staying on edge dreading family collapse.\n\nCalm disagreement followed by respectful repair teaches the exact opposite: that relationships can weather friction safely.',
        citationIds: ['REF-P-034'],
      },
      {
        key: 'avoiding_undermining',
        headingAr: 'خطورة تقويض سلطة الشريك أو تشويه صورته أمام الأبناء',
        headingEn: 'Why Undermining the Other Parent Destabilizes Children',
        epistemicTag: 'I',
        bodyAr:
          'يُلحق نقض قرار أحد الوالدين علنًا أمام الطفل أو السخرية منه أو تجميع الأبناء في حلف ضده ضررًا مزدوجًا؛ فهو يهز احترام الطفل لكلا والديه ويعلمه التلاعب والانقسام بين الكبار للحصول على ما يريد. والطريقة الناضجة هي إبقاء الاختلاف حول القواعد التربوية في جلسة خاصة مغلقة بين الوالدين للوصول إلى اتفاق مرن موحد يُعرض على الطفل بهدوء ووضوح.',
        bodyEn:
          'Overriding a co-parent publicly, mocking their rules, or recruiting kids into silent alliances confuses loyalties and invites manipulation. Mature parents resolve rule differences privately behind closed doors, presenting calm united expectations outward.',
        citationIds: ['REF-I-001', 'REF-P-033'],
      },
      {
        key: 'sharia_compassion_shared_trust',
        headingAr: 'التوجيه الشرعي إلى التشاور والرحمة وعدم الإضرار بالأبناء',
        headingEn: 'Scriptural Guidance on Consultation and Protecting Children',
        epistemicTag: 'Q',
        bodyAr:
          'يرسخ القرآن الكريم مبدأ التشاور والتراضي في رعاية الصغار وعدم جعل الطفل أداة إضرار بين أمه وأبيه حتى في ظروف الفراق، وتؤكد السنة النبوية الصحيحة أن رعاية الأبناء أمانة مشتركة يُسأل عنها كل طرف بالعدل والرحمة وحسن التربية. وهذه الأصول الأخلاقية تفرض تنحية الكبرياء الشخصي جانبًا متى تعلق الأمر بأمن الطفل ومستقبله.',
        bodyEn:
          'The Quran explicitly anchors infant and child care in consultation and mutual consent—forbidding either parent from turning a child into leverage for spite—while authentic Sunnah treats upbringing as a shared moral trust answered with mercy and fairness.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'coparenting_after_separation',
        headingAr: 'التربية المشتركة المنظمة بعد الطلاق بسلام وكرامة',
        headingEn: 'Structured Post-Separation Co-Parenting Without Hostility',
        epistemicTag: 'P',
        bodyAr:
          'عند انتهاء الزواج تظل صفة الأبوة والأمومة قائمة لا تنقضي. وتنجح التربية المشتركة بعد الانفصال عبر اعتماد جدول مكتوب وواضح للزيارات والعطلات والمصاريف والمدرسة والصحة، وتبادل التواصل اللوجستي المختصر والمهذب بعيدًا عن النزاعات الشخصية، ومنع استخدام الطفل ناقلًا لرسائل العتاب أو طلبات المال.\n\nوفي حالات العنف الشديد أو الخطر الموثق تُستبدل اللقاءات المشتركة بترتيبات حماية منظمة وقانونية تضمن سلامة الطفل والطرف المتضرر.',
        bodyEn:
          'Even after marriage ends, parenting continues. Post-divorce teamwork thrives on clear written calendars for visits, schooling, health, and expenses, brief businesslike communication free of lingering jabs, and zero reliance on children as couriers. Whenever documented violence or coercion exists, structured protective arrangements replace direct joint contact.',
        citationIds: ['REF-P-033', 'REF-P-034'],
      },
      {
        key: 'flexibility_without_chaos',
        headingAr: 'الجمع بين ثبات القواعد الأساسية واحترام التنوع بين الأساليب',
        headingEn: 'Core Consistency Paired with Room for Different Styles',
        epistemicTag: 'I',
        bodyAr:
          'لا يشترط نجاح التربية المشتركة استنساخ طريقة واحدة حرفيًا في الأكل أو اللعب؛ بل يكفي الاتفاق الصلب على الثوابت الحامية للصحة والأخلاق والمدرسة والأمان، مع ترك مساحة لطيفة لكل والد ليعيش عفويته وقربه الخاص بأطفاله دون مراقبة مزعجة.',
        bodyEn:
          'Co-parenting succeeds without carbon-copy scripting: holding firm on essentials—sleep, safety, schooling, basic manners—leaves relaxed room for each parent’s natural warmth and humor.',
        citationIds: ['REF-I-001', 'REF-P-033'],
      },
      {
        key: 'child_peace_measure',
        headingAr: 'المقياس الصادق: هل يرتاح الطفل ويُحب والديه بحرية وأمان؟',
        headingEn: 'The True Benchmark: A Child Free to Love Both Parents Safely',
        epistemicTag: 'I',
        bodyAr:
          'أنقى علامة على نجاح التربية المشتركة أن يتحرك الطفل بين والديه وهو واثق بأنه لا يخون أحدهما حين يحب الآخر أو يبتسم معه. وهذا الشعور بالتحرر من تمزق الولاء يهب الأبناء طمأنينة عميقة ترافقهم مدى الحياة.',
        bodyEn:
          'The clearest proof of healthy co-parenting shows when a child can love both parents openly without fearing disloyalty—carrying enduring emotional peace into adulthood.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
    ],
    refIds: ['REF-P-033', 'REF-P-020', 'REF-P-034', 'REF-I-001', 'REF-Q-001', 'REF-S-001', 'REF-S-002'],
  },

  'M07.B03.C01.S01.A07': {
    articleId: 'M07.B03.C01.S01.A07',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يعالج إدارة الخلافات الأسرية المتداخلة بحساسية عالية ويفصل بحزم بين النزاع العادي والتعرض للأذى والصدمة.',
      importanceEn: 'Guides safe handling of multi-party family disagreements while separating ordinary friction from traumatic abuse.',
      scopeAr: 'مخاطر التحالفات والانحياز، حماية الأطفال والمسنين، الوساطة العادلة، ومؤشرات الحماية العاجلة.',
      scopeEn: 'Alliance traps, protecting children and elders, neutral mediation, and trauma/safety red lines.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية لمنع تفجر النزاعات العائلية وإلحاق الضرر بالضعفاء.',
      sizeRationaleEn: 'High-sensitivity subtopic protecting vulnerable members during family conflict.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'family_conflict_complexity',
        headingAr: 'تشابك الخلافات داخل الأسرة الممتدة وأهمية ضبط الاستقطاب',
        headingEn: 'Complexity of Multi-Generation Conflict and Avoiding Polarization',
        epistemicTag: 'I',
        bodyAr:
          'تختلف الخلافات الأسرية الكبرى عن نقاشات الفردين لأنها تجذب سريعًا الإخوة والأعمام والأجداد وتحيي جراحًا ومقارنات قديمة قد تعود لعقود مضت. وحين يتحول الخلاف إلى معسكرات تتنافس على كسب الأنصار ونقل القصص الناقصة، يضيع الحق وتتشوه الروابط وتطول القطيعة سنوات على أمر كان يمكن احتواؤه بجلسة صريحة هادئة.\n\nوتتطلب الإدارة الحكيمة حصر المشكلة في أطرافها المباشرين، ومنع تحويل الغرف العائلية ومجموعات المراسلة الرقمية إلى محاكم مفتوحة للاتهام والتشهير.',
        bodyEn:
          'Extended-family conflicts quickly pull in siblings, in-laws, and grandparents, waking buried resentments from decades past. Once disagreement fractures into rival camps swapping partial accounts through group chats or whispers, fairness vanishes and estrangement stretches for years over issues a single calm meeting could have resolved.\n\nWise containment keeps disputes inside the direct circle involved and refuses to turn family rooms into public trials.',
        citationIds: ['REF-I-001', 'REF-T-009'],
      },
      {
        key: 'impact_on_vulnerable_members',
        headingAr: 'ضرر الخلافات الممتدة على الأطفال وكبار السن في البيت',
        headingEn: 'How Chronic Family Feuds Harm Children and Older Relatives',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد مراجعات هارولد وسيلرز أن الأطفال الذين يعيشون في مناخ نزاع مستمر يعانون من توتر مزمن وتشتت ذهني واضطراب عاطفي حتى لو لم يكونوا طرفًا في النقاش. وبالمثل يدفع كبار السن ثمنًا صحيًا ونفسيًا ثقيلًا حين يتحول بيت العائلة إلى ساحة صراعات على الميراث أو الرعاية أو السيطرة، مما يفاقم العزلة وأمراض القلب والضغط والاكتئاب.\n\nولذلك يمثّل تحييد الأطفال والمسنين عن نيران الخلاف واجبًا إنسانيًا وأخلاقيًا عاجلًا.',
        bodyEn:
          'Research by Harold and Sellers highlights how children caught around persistent hostility suffer elevated anxiety and emotional strain even as silent bystanders. Aging parents pay a parallel health toll whenever homes fracture over inheritance, caregiving duties, or control—worsening loneliness and distress.\n\nShielding young and old alike from adult feuds stands as an urgent moral priority.',
        citationIds: ['REF-P-034', 'REF-E-003'],
      },
      {
        key: 'anti_gossip_and_verification',
        headingAr: 'منهج التبيّن وحفظ الستر ومنع نقل الكلام المثير للفتنة',
        headingEn: 'Verification, Discretion, and Refusing Inflammatory Gossip',
        epistemicTag: 'Q',
        bodyAr:
          'يؤسس القرآن الكريم قاعدة ذهبية لحماية المجتمعات والأسر عبر الأمر بالتبيّن قبل تصديق الأخبار وتجنب سوء الظن والغيبة والنميمة. فالناقل غير المسؤول للكلمات المقتطعة أثناء الغضب يشعل نيرانًا لا يستطيع إطفاءها. وحين يحافظ أفراد الأسرة على ثقافة المواجهة المباشرة المهذبة بدل الكلام من خلف الظهور، تتلاشى معظم الأزمات في مهدها.',
        bodyEn:
          'Quranic ethics protect families through clear mandates to verify news before acting and refuse backbiting or rumor-carrying. Repeating heated half-quotes lights fires nobody easily extinguishes; direct courteous dialogue keeps most sparks small.',
        citationIds: ['REF-Q-001', 'REF-T-009'],
      },
      {
        key: 'fair_family_mediation',
        headingAr: 'شروط الوساطة العادلة ومخاطر الوسيط المنحاز',
        headingEn: 'Conditions for Fair Mediation Versus Biased Pressure',
        epistemicTag: 'I',
        bodyAr:
          'حين يعجز الأطراف عن الحوار المباشر قد تنجح الوساطة في فتح طريق للإنصاف شريطة توفر أربعة شروط أساسية في الوسيط: الحياد الحقيقي وعدم الانحياز لابنه أو قريبه الأقرب، والاستماع الكافي لجميع الروايات، وحفظ السرية، والالتزام بالعدل لا بإجبار الطرف الأضعف على التنازل حفظًا للمظاهر. أما الوسيط المنحاز الذي يكمم الأفواه فإنه يعمّق الجرح ولا يصلحه.',
        bodyEn:
          'Neutral mediation unlocks stalemate only when four pillars hold: true impartiality regardless of kinship closeness, equal hearing for every side, strict discretion, and genuine justice rather than pressuring the weaker party to yield for appearances. Biased intermediaries deepen wounds instead of healing them.',
        citationIds: ['REF-I-001', 'REF-E-003'],
      },
      {
        key: 'trauma_and_abuse_boundary',
        headingAr: 'خط أحمر: التفريق بين الخلاف الأسري وبين العنف والصدمة المستمرة',
        headingEn: 'Red Line: Abuse and Trauma Are Never Mere Family Disputes',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أبحاث الصدمة لجوديث هيرمان وأخلاقيات الرعاية السريرية أن إخضاع ضحية العنف الجسدي أو التحرش أو الإذلال المنهجي أو الابتزاز لجلسة صلح عائلية تقليدية يضاعف الصدمة ويعرّض حياتها لخطر أكبر. وفي هذه الحالات تتوقف الوساطة العادية تمامًا، ويُقدَّم الأمان الجسدي والنفسي والدعم الطبي والقانوني الموثوق دون أي مجاملة أو خوف من كلام الناس.',
        bodyEn:
          'Trauma research summarized by Herman makes clear that pushing victims of violence, assault, or coercive intimidation into informal family reconciliation meetings multiplies harm and danger. In such cases routine mediation stops immediately and safety, clinical support, and lawful protection take full command.',
        citationIds: ['REF-P-026', 'REF-E-003'],
      },
      {
        key: 'structured_distance_when_needed',
        headingAr: 'تنظيم المسافة الآمنة حين يستمر الاستنزاف دون نية إصلاح',
        headingEn: 'Calmly Adjusting Contact When Toxicity Refuses to Change',
        epistemicTag: 'I',
        bodyAr:
          'إذا باءت كل محاولات الحوار الصادق والإصلاح العادل بالفشل مع استمرار التعدي على الكرامة أو التحريض، تصبح العلاقة المحدودة والمحترمة — بتقليل مدة الزيارات وحصر الموضوعات في العام المهذب دون قطيعة حاقدة إن كان ذلك آمنًا — خيارًا حكيمًا يحفظ الصحة النفسية ويمنع تجدد النزاع.',
        bodyEn:
          'When sincere efforts repeatedly meet hostility or provocation, maintaining respectful limited contact—brief, calm, bounded visits free of vengefulness where safe—protects emotional health without feeding endless war.',
        citationIds: ['REF-I-001', 'REF-P-026'],
      },
      {
        key: 'restoring_fair_peace',
        headingAr: 'مقومات الصلح المستدام بعد الخلافات الكبيرة',
        headingEn: 'Anchors That Make Reconciled Peace Endure',
        epistemicTag: 'Q',
        bodyAr:
          'لا يصمد الصلح على مجرد كلمات مجاملة سريعة؛ بل يقوم على وضوح الحقوق والالتزامات المالية أو الأسرية، وإيقاف الإيذاء المتكرر، وتواضع الاعتراف بالأخطاء، والتدرج الصبور في إعادة بناء الثقة دون استعجال النسيان الكامل.',
        bodyEn:
          'Lasting peace rests not on rushed slogans but on clarified duties, halted mistreatment, humble ownership of error, and patient rebuilding of trust over time.',
        citationIds: ['REF-Q-001', 'REF-P-034'],
      },
    ],
    refIds: ['REF-I-001', 'REF-T-009', 'REF-P-034', 'REF-E-003', 'REF-Q-001', 'REF-P-026'],
  },

  'M07.B03.C01.S01.A08': {
    articleId: 'M07.B03.C01.S01.A08',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يرعى الوالدين المسنين برحمة وكرامة وواقعية طبية تحميهم من الإهمال والاستغلال وتحمي مقدمي الرعاية من الاحتراق.',
      importanceEn: 'Guides dignified, medically informed care for aging parents while shielding elders from neglect and caregivers from burnout.',
      scopeAr: 'الوقار والحفاظ على الاستقلالية، التغيرات المعرفية والصحية، عبء مقدم الرعاية، ومنع الإساءة المالية أو الجسدية.',
      scopeEn: 'Preserving elder autonomy, aging and cognitive changes, caregiver burnout evidence, and preventing abuse or neglect.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل عالي الحساسية لحماية المسنين والأسر القائمة على رعايتهم.',
      sizeRationaleEn: 'High-sensitivity elder-care subtopic uniting dignity and safety.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'dignity_in_aging',
        headingAr: 'كرامة الوالدين المسنين لا تنقص بضعف الجسد أو بطء الذاكرة',
        headingEn: 'Aging Parents’ Dignity Remains Whole Despite Physical Frailty',
        epistemicTag: 'Q',
        bodyAr:
          'تُعد شيخوخة الوالدين اختبارًا أخلاقيًا وإنسانيًا عميقًا لوفاء الأبناء والمجتمع؛ إذ تتزايد احتمالات ضعف السمع أو البصر أو الحركة أو تراجع الذاكرة بينما تبقى المشاعر الإنسانية وكرامة الشخص حية وحساسة للغاية. ويجعل القرآن الكريم والسنة النبوية الصحيحة توقير الكبير وخفض الجناح له وملاطفته في الكلام واجبًا رفيعًا لا يسقط بالتعب أو ضيق الوقت.\n\nوتقتضي الرحمة الواعية إشراك الوالدين المسنين في القرارات التي تخص حياتهم اليومية وطعامهم وزياراتهم قدر استطاعتهم بدل معاملتهم بوصفهم أشياء تُدار من خلفهم.',
        bodyEn:
          'Parents’ aging stands as a profound moral test of family loyalty: sight, hearing, mobility, or memory may gradually soften while human feeling and sensitivity to dignity remain fully alive. The Quran and authentic Sunnah lift honor, gentleness, and courteous speech toward older adults to towering duty regardless of busy schedules.\n\nRespectful care keeps aging parents actively consulted about daily meals, visits, and comfort rather than managing them silently from across the room.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'medical_changes_not_stubbornness',
        headingAr: 'فهم التغيرات الصحية والمعرفية في الكبر بدل اتهام المسن بالعناد',
        headingEn: 'Recognizing Medical Shifts Rather Than Labeling Elders Stubborn',
        epistemicTag: 'E',
        bodyAr:
          'يُسيء كثير من الأبناء تفسير تكرار الأسئلة أو الانعزال أو تقلب المزاج أو الشك غير المبرر لدى المسن بوصفه عنادًا أو جحودًا، فيحين الوقت لتعجل اللوم والصراخ. غير أن التقييم الطبي المتخصص يكشف كثيرًا أن وراء هذه التصرفات عوامل جسدية وعلاجية واضحة مثل ضعف السمع غير المشخص، أو الآثار الجانبية لتداخل الأدوية، أو التهابات خفية، أو اكتئاب الشيخوخة، أو بداية اضطرابات الذاكرة والخرف.\n\nويحمي الفحص الطبي المبكر المسن من المعاناة الصامتة ويهيئ الأسرة للتعامل برفق ومعرفة علمية.',
        bodyEn:
          'Relatives too often misread repeated questions, withdrawal, irritability, or sudden suspicion as stubbornness or ingratitude. Careful medical evaluation frequently reveals treatable drivers underneath—uncorrected hearing loss, medication interactions, hidden infections, late-life depression, or early cognitive decline.\n\nPrompt geriatric assessment relieves silent suffering and equips households with patience grounded in real understanding.',
        citationIds: ['REF-E-003', 'REF-P-035'],
      },
      {
        key: 'caregiver_burnout_and_shared_duty',
        headingAr: 'دعم مقدم الرعاية ومنع استنزافه النفسي والجسدي',
        headingEn: 'Protecting Caregivers from Exhaustion Through Shared Systems',
        epistemicTag: 'P',
        bodyAr:
          'تُثبت المراجعة التلوية لبينكوارت وسورنسن ارتفاع معدلات الإرهاق البدني والاكتئاب وتوتر النوم بين مقدمي الرعاية طويلة الأمد حين يغيب تقاسم الأعباء أو الاستعانة بخدمات الرعاية المساندة. ومن الحكمة الأخلاقية توزيع المهام بعدل بين الإخوة والأخوات، وترتيب فترات راحة دورية للقائم الرئيسي على الرعاية، وعدم تجريم الاستعانة بممرضة منزلية أو مركز رعاية متخصص موثوق عند الحاجة الطبية المعقدة.\n\nفالإرهاق المزمن لا يخدم المسن، بل يهدد سلامة الطرفين معًا.',
        bodyEn:
          'Pinquart and Sörensen’s meta-analysis documents sharply elevated stress, sleep loss, and depression among long-term caregivers lacking relief. Ethical stewardship divides tasks fairly among siblings, schedules regular respite, and embraces qualified home-nursing or specialized care without false guilt whenever medical needs surpass household capacity.\n\nChronic burnout serves neither parent nor child.',
        citationIds: ['REF-P-035'],
      },
      {
        key: 'preventing_elder_abuse_and_neglect',
        headingAr: 'خط أحمر صارم ضد الإهمال أو العنف أو الاستغلال المالي للمسنين',
        headingEn: 'Zero Tolerance for Elder Neglect, Violence, or Financial Abuse',
        epistemicTag: 'T',
        bodyAr:
          'تؤكد مقاصد حفظ النفس والعقل والمال أن ترك المسن دون غذاء كافٍ أو دواء أو نظافة، أو تعريضه للصراخ والإهانة والعزل والحبس، أو استغلال ضعف ذاكرته للسيطرة على أمواله وممتلكاته، تمثل جميعها صورًا جسيمة للظلم والإساءة التي لا يقرها شرع ولا قانون ولا ضمير إنساني. ويجب التحرك الفوري لحماية المسن وإشراك الجهات الطبية والاجتماعية والحقوقية عند رصد أي إهمال أو تعدٍّ.',
        bodyEn:
          'Withholding adequate food, medication, or hygiene, yelling or isolating a frail elder, or exploiting fading memory to divert money and property constitute grave injustice condemned by ethics and law alike. Suspected neglect or exploitation demands swift protective intervention through medical and social-protection channels.',
        citationIds: ['REF-T-009', 'REF-E-003'],
      },
      {
        key: 'home_safety_and_routine',
        headingAr: 'تأمين البيئة المنزلية وإبقاء الإيقاع اليومي هادئًا ومتوقعًا',
        headingEn: 'Practical Home Safety and Gentle Predictable Routines',
        epistemicTag: 'I',
        bodyAr:
          'تقلل التعديلات البسيطة من الحوادث المؤلمة وتمنح المسن استقلالية أطول: إضاءة واضحة ليلًا، وإزالة العوائق والسجاد المنزلق، وتثبيت مقابض آمنة في الحمام، وتنظيم الأدوية في علب واضحة ومراقبة، والحفاظ على مواعيد هادئة للنوم والوجبات والزيارات خاصة لمن يعانون من تشوش الذاكرة.',
        bodyEn:
          'Modest adjustments guard safety and prolong independence: clear night lighting, removing slippery rugs, grab bars inside bathrooms, organized medication boxes, and gentle predictable meal and sleep rhythms—especially soothing when memory softens.',
        citationIds: ['REF-I-001', 'REF-E-003'],
      },
      {
        key: 'emotional_connection_when_words_fade',
        headingAr: 'استمرار التواصل العاطفي حتى عند تراجع النطق أو الذاكرة',
        headingEn: 'Sustaining Tenderness Even When Memory or Words Fade',
        epistemicTag: 'I',
        bodyAr:
          'تُبيّن خبرات الرعاية الإنسانية أن المسن المصاب بتراجع الذاكرة قد ينسى أسماء أو أحداثًا قريبة، لكنه يبقى حساسًا جدًا لنبرة الصوت الدافئة ولمسة اليد الحانية والمحبة الهادئة. فلا يصح مجادلته بقسوة حول صحة تذكّره؛ بل تجلب الطمأنينة والابتسامة والإنصات الرفيق راحة فورية لقلبه.',
        bodyEn:
          'Even when names or recent dates slip away, older adults remain remarkably attuned to warm tone, gentle touch, and unhurried presence. Replacing sharp correction with calm reassurance brings immediate peace.',
        citationIds: ['REF-I-001', 'REF-S-002'],
      },
      {
        key: 'honest_planning_and_legacy',
        headingAr: 'التخطيط المبكر والعادل لمراحل الرعاية المتقدمة',
        headingEn: 'Honest, Respectful Planning Before Crisis Arrives',
        epistemicTag: 'I',
        bodyAr:
          'يسهم الحوار العائلي المبكر والمحترم حول رغبات الوالدين الصحية والسكنية والمالية — قبل وقوع أزمة مفاجئة — في تقليل الشجار بين الإخوة وحفظ إرادة الوالدين وكرامتهما، وتحويل سنواتهم الأخيرة إلى فصل من الرحمة والامتنان والسكينة.',
        bodyEn:
          'Respectful early conversations around health wishes, living arrangements, and finances before emergencies hit reduce sibling friction and keep parents’ dignity squarely at the center of their final chapter.',
        citationIds: ['REF-Q-001', 'REF-P-035'],
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-E-003', 'REF-P-035', 'REF-T-009', 'REF-I-001'],
  },

  'M07.B03.C01.S01.A09': {
    articleId: 'M07.B03.C01.S01.A09',
    lastRevisedAt: PHASE41_DATE,
    editorialNoteAr: NOTE_AR,
    editorialNoteEn: NOTE_EN,
    reviewNoteAr: REV_AR,
    reviewNoteEn: REV_EN,
    qualityProfileV39: {
      encyclopedicType: 'subtopic',
      importanceAr: 'يعالج بناء علاقات أخوية متوازنة تمتد مدى الحياة وتتحرر من التنافس والمقارنة والظلم بين الأبناء.',
      importanceEn: 'Nurtures resilient lifelong sibling bonds freed from chronic rivalry, unfair comparison, and adult resentment.',
      scopeAr: 'العدل الوالدي كحاضنة للأخوة، أثر النزاع المنزلي، الغيرة والتنافس، والحفاظ على الصلة في الرشد والميراث.',
      scopeEn: 'Parental fairness, interparental conflict spillover, managing rivalry, and protecting kinship in adulthood.',
      targetMinWords: 600,
      targetMaxWords: 900,
      sizeRationaleAr: 'مدخل ختامي لكتاب العلاقات الأسرية الممتدة في المجلد السابع.',
      sizeRationaleEn: 'Closing subtopic completing M07.B03 intergenerational family ties.',
    },
    contentByLang: LANG_META,
    sections: [
      {
        key: 'siblings_lifelong_companions',
        headingAr: 'علاقة الإخوة أول مدرسة اجتماعية وأطول رفقة في العمر',
        headingEn: 'Siblings as Life’s Earliest Social Workshop and Longest Bond',
        epistemicTag: 'I',
        bodyAr:
          'يتشارك الإخوة ذكريات الطفولة، وقواعد البيت الأول، وأوقات الفرح والفقد، مما يجعل رابطة الأخوة غالبًا أطول علاقة أسرية تمتد عبر العمر حتى بعد رحيل الوالدين. ففي هذه المساحة اليومية يتمرّن الطفل لأول مرة على المشاركة، والانتظار، وحفظ الخصوصية، والاعتذار، والدفاع عن الآخر عند الشدة، وحسم النزاع دون إيذاء.\n\nغير أن هذه الرابطة القيمة لا تنمو ناضجة تلقائيًا، بل تتأثر بعمق بعدل الوالدين وأسلوب إدارة التنافس داخل المنزل منذ السنوات الأولى.',
        bodyEn:
          'Siblings share childhood memories, household rules, losses, and milestones—often forming the longest-running bond in a human lifetime. Inside that daily arena children rehearse sharing, turn-taking, defending one another, apologizing, and negotiating disagreement without cruelty.\n\nDurable warmth never appears purely by chance; it grows strongly out of parental fairness and how rivalry gets guided early on.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
      {
        key: 'quran_sunnah_kinship_fairness',
        headingAr: 'صلة الرحم والعدل بين الأبناء في القرآن الكريم والسنة الصحيحة',
        headingEn: 'Kinship Loyalty and Fairness Among Children in Revelation',
        epistemicTag: 'S',
        bodyAr:
          'تؤكد النصوص القرآنية والنبوية الصحيحة مكانة صلة الرحم وخطورة القطيعة، وتدعو في الوقت نفسه الوالدين إلى العدل التام بين الأبناء والبنات في العطاء والاهتمام والمعاملة، لأن التفضيل الظالم يزرع بذور الغيرة والخصومة التي قد تنفجر بعد عقود. ويحفظ هذا التوازن القيمة الأخلاقية للعدل بوصفه شرطًا مسبقًا لصفاء المودة بين الإخوة.',
        bodyEn:
          'Quranic and authentic Prophetic guidance strongly honors kinship loyalty while instructing parents to uphold strict fairness among sons and daughters in attention, gifts, and dignity—warning that favoritism plants resentment lingering for decades. Justice always precedes lasting affection.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'rivalry_vs_conflict_spillover',
        headingAr: 'جذور التنافس الأخوي وانتقال توتر الوالدين إلى الإخوة',
        headingEn: 'Roots of Rivalry and Spillover From Parental Conflict',
        epistemicTag: 'P',
        bodyAr:
          'تبيّن أبحاث هارولد وسيلرز أن ارتفاع حدة الصراع بين الوالدين ينتقل كثيرًا إلى علاقة الإخوة فتزداد المشادات والعدوانية أو التباعد بينهم. كما تغذي المقارنة اللفظية المستمرة — لماذا لا تكون متفوقًا مثل أخيك أو هادئًا مثل أختك — مشاعر الدونية والحسد وتجعل نجاح أحد الإخوة يبدو للآخر تهديدًا لقيمته بدل أن يكون مصدر فخر ومودة.',
        bodyEn:
          'Research reviewed by Harold and Sellers links intense parental conflict directly to heightened sibling hostility and distance. Constant comparisons—asking why one child cannot match another’s grades or calm—turn sibling success into a personal threat rather than shared pride.',
        citationIds: ['REF-P-034', 'REF-P-020'],
      },
      {
        key: 'guiding_conflict_fairly',
        headingAr: 'كيف يتعامل الوالدان مع شجارات الإخوة دون انحياز دائم',
        headingEn: 'Coaching Sibling Conflict Without Rigid Labels or Bias',
        epistemicTag: 'I',
        bodyAr:
          'بدل إلصاق ألقاب ثابتة على الطفل مثل المشاغب أو الضحية الدائمة، تساعد التربية العادلة على تهدئة الطرفين، وسماع كل رواية دون قفز للحكم، وتشجيعهما على اقتراح حل يحفظ حق كل منهما، مع منع الأذى الجسدي والإهانة منعًا قاطعًا. كما يُستحب إشراك كل ابن بمفرده في وقت دافئ يطمئن فيه إلى مكانته الخاصة غير القابلة للمنافسة.',
        bodyEn:
          'Rather than stamping permanent labels like troublemaker or helpless victim, fair parents calm both kids, hear each story evenly, coach practical problem-solving, forbid hitting or insults firmly, and protect small one-on-one windows affirming each child’s unique place.',
        citationIds: ['REF-I-001', 'REF-P-034'],
      },
      {
        key: 'adult_siblings_boundaries',
        headingAr: 'تجديد علاقة الإخوة في الرشد بعد الزواج وتنوع ظروف الحياة',
        headingEn: 'Renewing Adult Sibling Ties Across Diverging Paths',
        epistemicTag: 'I',
        bodyAr:
          'تتبدل مسارات الإخوة في الرشد بين تفاوت الدخل والتعليم والزواج والغربة، مما يختبر نضج المحبة بعيدًا عن المقارنة والوصاية. وتحفظ العلاقة الأخوية السليمة حدود كل بيت جديد، وتمنع التدخل المزعج في خيارات الأخ أو الأخت، وتجمع بين حرارة السؤال الصادق والتقدير الهادئ لاختلاف الشخصيات.',
        bodyEn:
          'Adulthood scatters siblings across differing incomes, homes, and cities. Healthy adult ties retire old childhood hierarchies, honor each household’s privacy, and pair warm loyalty with quiet acceptance of differing life paths.',
        citationIds: ['REF-I-001', 'REF-P-020'],
      },
      {
        key: 'inheritance_and_eldercare_fairness',
        headingAr: 'حماية الأخوة عند منعطفات رعاية الوالدين وقسمة الحقوق المالية',
        headingEn: 'Protecting Kinship During Elder Care and Inheritance Turns',
        epistemicTag: 'Q',
        bodyAr:
          'تُعد مرحلتا مرض الوالدين وقسمة الميراث أخطر منعطفين تنكشف عندهما الخصومات الأخوية المدفونة. وتقي الشفافية المالية الكاملة، وتوثيق الاتفاقات، والالتزام الصارم بالعدل والإنصاف الشرعي والقانوني دون محاباة أو تلاعب، علاقة الإخوة من الانقسام المؤلم وتحفظ ذكرى الوالدين طيبةً نقيةً.',
        bodyEn:
          'Elder caregiving and inheritance represent the sharpest flashpoints testing adult siblings. Full financial transparency, documented agreements, and uncompromising fidelity to fair legal and moral shares protect kinship bonds and honor parents’ memory peacefully.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'healing_old_sibling_wounds',
        headingAr: 'خطوات بسيطة لإصلاح جفاء قديم بين الإخوة بكرامة',
        headingEn: 'Gentle Steps Toward Repairing Distant Sibling Ties',
        epistemicTag: 'I',
        bodyAr:
          'إذا طال فتور بين أخوين، تبدأ خطوة الترميم بتواضع بسيط: رسالة هادئة تبتعد عن فتح الدفاتر القديمة، أو قبول اختلاف الأسلوب مع إبقاء المودة الأساسية، أو جلسة صريحة بحضور مصلح عادل عند وجود حقوق عالقة. فصفاء الأخوة رصيد إنساني لا يعوّض متى حفظه الإنصاف والاحترام.',
        bodyEn:
          'Mending long sibling chill often opens with one humble gesture—a calm note free of scorekeeping, honoring different personalities while safeguarding basic care, or impartial mediation when practical fairness waits to be settled.',
        citationIds: ['REF-I-001', 'REF-S-002'],
      },
    ],
    refIds: ['REF-I-001', 'REF-P-020', 'REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-034'],
  },
};
