import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 34 — Volume VII, Book 4 (M07.B04): الأطفال داخل الأسرة (Children Within the Family)
 *
 * Official live structure verified from BOOK_BY_ID['M07.B04'] (9 entries, 1 chapter, 1 section):
 *   Part 2 (M07.P02) — Chapter 1 (M07.B04.C01.S01 — 9 entries):
 *     - A01 الاحتواء (Emotional Holding) [standard]
 *     - A02 الأمان (Safety at Home) [high_sensitivity]
 *     - A03 الحب والتقدير (Love & Affirmation) [standard]
 *     - A04 العدل بين الأبناء (Fairness Among Children) [elevated]
 *     - A05 التعامل مع الغيرة (Addressing Sibling Jealousy) [standard]
 *     - A06 الحوار (Family Dialogue) [standard]
 *     - A07 العقاب (Discipline & Limits) [high_sensitivity]
 *     - A08 بناء الشخصية (Character Building at Home) [standard]
 *     - A09 الاستقلال والمسؤولية (Autonomy & Duty) [standard]
 *
 * Purity & integrity invariants:
 *   - Independent AR & EN prose (zero Latin in AR, zero Arabic in EN).
 *   - Zero raw technical IDs, zero HTML tags, zero REF-T-006.
 *   - Every refId is cited in sections[].citationIds (and vice versa).
 *   - Never justifies abuse, humiliation, beating, or neglect under discipline, patience, or obedience.
 *   - Never blames a child for mistreatment or forces reconciliation in the presence of danger.
 *   - Never diagnoses a child from a single behavior or treats normal variation as disorder.
 *   - No fabricated statistics, consensus claims, emergency hotlines, or unverified links.
 *   - Human specialist review remains strictly NOT STARTED.
 */

const PHASE34_DATE = '2026-12-27';

export const AUTHORED_M07_B04: Record<string, FullArticleContent> = {
  // 1. M07.B04.C01.S01.A01 — الاحتواء [standard]
  'M07.B04.C01.S01.A01': {
    articleId: 'M07.B04.C01.S01.A01',
    lastRevisedAt: PHASE34_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة والثلاثين (الكتاب الرابع فقط: الأطفال داخل الأسرة): يتناول الاحتواء العاطفي بوصفه مهارة تربوية وتطورية تساعد الطفل على تنظيم انفعالاته، مع التمييز الواضح بين تقبل الشعور وضبط السلوك، وفصل الدليل النفسي عن التوجيه الشرعي والعرف الاجتماعي.',
    editorialNoteEn:
      'Phase 34 authoring (Book 4 only: Children Within the Family): examines emotional holding as a developmental and parenting skill that helps children regulate feelings, clearly distinguishing acceptance of emotions from behavioral limits and separating empirical findings from scriptural guidance and social custom.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو التربوية أو اللغوية البشرية بعد. مطابقة الصفحات الورقية للمراجع الجزئية قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, educational, and linguistic reviews have not started yet. Print pagination verification for partially verified references remains pending.',
    sections: [
      {
        key: 'developmental_holding',
        headingAr: 'الاحتواء العاطفي ونمو التنظيم الذاتي لدى الطفل',
        headingEn: 'Emotional Holding and Developing Self-Regulation',
        epistemicTag: 'P',
        bodyAr:
          'يتعلم الطفل تهدئة انفعالاته عبر علاقة متكررة وموثوقة مع راشد هادئ يستجيب لإشاراته قبل أن تتفاقم إلى ذعر أو انفعال مفرط. ويوضح إطار التعلق الذي أسسه بولبي أن الاستجابة المتزنة تمنح الصغير قاعدة آمنة يستند إليها عندما يخاف أو يخطئ أو يواجه تحديًا جديدًا، كما تبين دراسات النمو المعرفي عند بياجيه أن قدرة الطفل على فهم أسباب غضبه أو حزنه تتدرج مع العمر فلا يُطالَب الصغير بنضج وجداني يفوق مرحلته. وعندما يتعرض البيت لتوترات متكررة بين الوالدين، توضح مراجعة هارولد وسيلرز أن احتواء الطفل يقتضي إبعاده عن موقع الخلاف لا تحميله عبء مواساة الكبار. كما أن نوبة بكاء واحدة أو ترددًا عابرًا لا يُعد تشخيصًا لاضطراب نفسي، بل يحتاج إلى قراءة سياقية هادئة.',
        bodyEn:
          'Children learn to regulate intense emotions through steady interaction with a calm caregiver who responds before distress escalates into panic. Bowlby’s attachment framework shows how dependable responsiveness builds a secure base during fear, mistakes, and new transitions, while Piaget’s cognitive developmental work illustrates that a child’s capacity to interpret frustration matures gradually—so young children should never be expected to show adult emotional composure. When households face tension between parents, Harold and Sellers’s review emphasizes shielding children from adult conflict rather than expecting them to soothe caregivers. A single outburst or passing hesitation never constitutes a clinical diagnosis; it calls for calm, contextual observation.',
        citationIds: ['REF-E-001', 'REF-P-013', 'REF-P-034'],
      },
      {
        key: 'mercy_and_dignity',
        headingAr: 'الرحمة النبوية وتقبل المشاعر دون سخرية أو قمع',
        headingEn: 'Prophetic Mercy and Receiving Feelings Without Mockery',
        epistemicTag: 'S',
        bodyAr:
          'يكشف الهدي النبوي عن رعاية حانية لمشاعر الصغار؛ فقد قبّل النبي صلى الله عليه وسلم الحسن بن علي رضي الله عنهما، وحين تعجب الأقرع بن حابس قائلًا إنه لم يقبل أحدًا من أولاده العشرة قال له: «من لا يرحم لا يُرحم» (صحيح البخاري: 5997؛ صحيح مسلم: 2318 — مع بقاء مطابقة الطبعات الورقية قيد المراجعة البشرية). ومن المهم التحريري الفصل بين هذا الأصل النبوي في الرحمة وبين أعراف ثقافية تخلط بين الرجولة أو الوقار وبين قمع دموع الطفل والسخرية من خوفه؛ إذ لا يُعد الإذلال أو الكبت القسري منهجًا تربويًا شرعيًا.',
        bodyEn:
          'Prophetic guidance modeled overt tenderness toward children’s inner lives. When al-Aqra ibn Habis expressed surprise that the Prophet kissed his grandson al-Hasan ibn Ali—claiming he had never kissed any of his own ten children—the Prophet replied: "Whoever does not show mercy will not be shown mercy" (Sahih al-Bukhari 5997; Sahih Muslim 2318; print-edition collation remains pending human review). Editorially, this authentic ethic of mercy must be clearly separated from social habits that equate toughness or dignity with shaming a child’s tears or mocking childhood fears.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'practical_holding',
        headingAr: 'كيف يُمارَس الاحتواء مع بقاء الحدود الواضحة',
        headingEn: 'Practicing Emotional Holding Alongside Clear Limits',
        epistemicTag: 'I',
        bodyAr:
          'الاحتواء لا يعني الاستسلام لكل رغبة أو إلغاء القواعد الأسرية، بل يعني فصل قبول الشعور الإنساني عن قبول السلوك المؤذي. فيمكن للوالد أن يعترف بغضب الطفل أو إحباطه بلغة بسيطة وهادئة، مع منع الضرب أو التخريب بثبات ولطف في الوقت ذاته. وعندما تتكرر نوبات الضيق الشديد لفترة طويلة أو تعيق نوم الطفل ودراسته وعلاقاته، فإن الاحتواء الأسري يُستكمل باستشارة مختص نفسي أو طبيب أطفال لتقييم شامل يحفظ مصلحة الصغير دون وصم أو تعجل.',
        bodyEn:
          'Emotional holding does not mean surrendering every boundary or permitting harmful acts; it means accepting the child’s feeling while steadily guiding the behavior. A parent can acknowledge anger or disappointment in plain, calm words while firmly preventing hitting or destruction. Whenever intense distress persists and disrupts sleep, learning, or friendships, family support works best alongside a licensed pediatrician or child mental health specialist for a balanced evaluation—never relying on labels or guesswork at home.',
        bulletsAr: [
          'تسمية الشعور بلطف قبل التوجيه: أرى أنك غاضب أو خائف الآن.',
          'الإنصات الهادئ وتجنب عبارات الاستخفاف مثل هذا أمر تافه.',
          'الفصل الصريح بين حق الطفل في الشعور وبين منعه من إيذاء نفسه أو غيره.',
        ],
        bulletsEn: [
          'Naming the feeling calmly before coaching: acknowledging anger, sadness, or worry plainly.',
          'Listening attentively without dismissive phrases that mock or minimize a child’s experience.',
          'Separating a child’s right to feel an emotion from firm limits against harmful actions.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الاحتواء وتسمية المشاعر يُضعف شخصية الطفل أو يفسده بالدلال.',
      'الظن بأن قمع البكاء بالقسوة أو السخرية يعلم الطفل الصبر والصلابة.',
    ],
    misconceptionsEn: [
      'Assuming emotional holding weakens a child’s resilience or encourages spoiling.',
      'Believing that silencing tears through mockery or harshness teaches patience and strength.',
    ],
    faqsAr: [
      {
        q: 'هل يعني الاحتواء الموافقة على كل ما يطلبه الطفل؟',
        a: 'لا؛ الاحتواء يقبل الشعور ويعترف به، بينما تظل الحدود التربوية العادلة والآمنة ثابتة وواضحة.',
      },
      {
        q: 'هل تكفي نوبة غضب أو بكاء متكرر لتشخيص مشكلة نفسية لدى الطفل؟',
        a: 'لا؛ نوبات الانفعال قد ترتبط بالتعب أو التغير المرحلي أو الضغوط اليومية، ولا يُشخَّص الطفل إلا بتقييم مهني متخصص عند استمرار الأثر وتعطّل حياته.',
      },
    ],
    faqsEn: [
      {
        q: 'Does emotional holding mean agreeing to every demand a child makes?',
        a: 'No. Holding validates the emotion respectfully while keeping fair, protective limits firmly in place.',
      },
      {
        q: 'Can occasional tantrums or crying spells diagnose a disorder?',
        a: 'No. Passing outbursts often reflect fatigue, developmental shifts, or stress. Diagnosis belongs solely to qualified professionals assessing persistent impairment.',
      },
    ],
    refIds: ['REF-E-001', 'REF-P-013', 'REF-P-034', 'REF-S-001', 'REF-S-002', 'REF-I-001'],
  },

  // 2. M07.B04.C01.S01.A02 — الأمان [high_sensitivity]
  'M07.B04.C01.S01.A02': {
    articleId: 'M07.B04.C01.S01.A02',
    lastRevisedAt: PHASE34_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة والثلاثين (الكتاب الرابع فقط: الأطفال داخل الأسرة) — مدخل عالي الحساسية يتناول الأمان الأسري، والوقاية من الإهمال والعنف، وحماية الخصوصية والحدود الجسدية، وأثر الخلافات الأسرية والانفصال. لا يتضمن أرقام طوارئ مختلقة، ولا يحمل الطفل مسؤولية الإساءة، ولا يفرض المصالحة عند وجود خطر.',
    editorialNoteEn:
      'Phase 34 authoring (Book 4 only: Children Within the Family) — high-sensitivity entry addressing home safety, prevention of neglect and violence, privacy and bodily boundaries, and the impact of family conflict and separation. Contains no fabricated hotlines, never blames children for mistreatment, and never imposes reconciliation when danger exists.',
    reviewNoteAr:
      'مدخل عالي الحساسية يتطلب مراجعة بشرية طبية ونفسية وحقوقية وشرعية إلزامية قبل أي نشر عام؛ المنشور هنا داخلي تحريري فقط.',
    reviewNoteEn:
      'High-sensitivity entry requiring mandatory human medical, psychological, protective-rights, and Sharia review prior to any public release; currently internal editorial publication only.',
    sections: [
      {
        key: 'home_as_refuge',
        headingAr: 'البيت كملاذ آمن وحماية الطفل من الإهمال والعنف',
        headingEn: 'Home as a Calm Refuge and Protection From Neglect and Violence',
        epistemicTag: 'P',
        bodyAr:
          'الأمان في الطفولة لا يقتصر على سلامة الجسد من الضرب، بل يشمل الطمأنينة النفسية، وانتظام الرعاية الأساسية من غذاء ونوم وإشراف طبي، والابتعاد عن الصراخ المزمن والتهديد والإهمال العاطفي. وقد أظهرت المراجعة المنهجية والتحليل التلوي لنورمان وزملائه ارتباط التعرض للإيذاء الجسدي أو العاطفي أو الإهمال في الطفولة بارتفاع مخاطر الاضطرابات النفسية والصحية على المدى الطويل، مع التأكيد أن معظم بيانات التحليل مصدرها دراسات رصدية في أمريكا الشمالية وأوروبا وأستراليا، وأن هذه النتائج تصف عوامل خطر إحصائية لا حتمية فردية لكل طفل. كما تؤكد هيرمان أن استعادة الأمان الفعلي والاستقرار تسبق دائمًا أي معالجة نفسية عميقة لآثار الأذى.',
        bodyEn:
          'Childhood safety extends beyond preventing physical blows to include emotional steadiness, reliable basic care—nutrition, sleep, medical attention—and freedom from chronic yelling, intimidation, and emotional neglect. The systematic review and meta-analysis by Norman and colleagues linked non-sexual physical abuse, emotional abuse, and neglect in childhood with elevated long-term risks for depression, self-harm, and behavioral difficulties, while noting honestly that included studies drew largely from observational cohorts in North America, Europe, and Oceania and reflect population risk rather than inevitable personal destiny. Herman’s trauma framework likewise underscores that real physical safety and stabilization always precede deeper therapeutic processing.',
        citationIds: ['REF-P-037', 'REF-P-026'],
      },
      {
        key: 'conflict_separation_and_boundaries',
        headingAr: 'أثر الخلافات والانفصال وصيانة الخصوصية والحدود الشخصية',
        headingEn: 'Impact of Conflict and Separation, Privacy, and Personal Boundaries',
        epistemicTag: 'P',
        bodyAr:
          'عندما تتصاعد الخلافات الأسرية أو يحدث الانفصال، تبين مراجعة هارولد وسيلرز أن تعرض الطفل المستمر لنزاعات عدائية غير محلولة أو استقطابه ضد أحد الوالدين يرتبط بزيادة القلق ومشكلات التكيف أكثر من واقعة الانفصال ذاتها في كثير من الحالات. ولا يُلزم الصغير باختيار طرف أو حفظ أسرار مؤذية. ومن الأمان الأسري تعليم الطفل بلغة مناسبة لعمره حدود خصوصيته وجسده وحقه في رفض أي لمسة أو سلوك يسبب له ضيقًا أو خوفًا، مع طمأنته الدائمة أنه ليس مذنبًا أبدًا إذا أساء إليه راشد، وأن إخبار شخص راشد موثوق أو مختص خطوة شجاعة ومحمية.',
        bodyEn:
          'When marital tension escalates or parents separate, Harold and Sellers’s review indicates that chronic, hostile, unresolved conflict—and drawing children into loyalty binds against a parent—carries stronger associations with youth distress than separation alone in many contexts. Children must never be forced to pick sides or guard harmful secrets. Safety at home also requires age-appropriate teaching on bodily autonomy and personal privacy: assuring children they may refuse uncomfortable touch or intrusive behavior, that abuse is never the child’s fault, and that telling a trustworthy adult or qualified specialist is safe and right.',
        citationIds: ['REF-P-034'],
      },
      {
        key: 'dignity_and_safe_referral',
        headingAr: 'مقصد حفظ النفس والكرامة وأولوية السلامة على المصالحة',
        headingEn: 'Preserving Dignity and Prioritizing Safety Over Reconciliation',
        epistemicTag: 'I',
        bodyAr:
          'تقوم منظومة المقاصد الشرعية على حفظ النفس والعقل والعرض والنسل، وتأكيد القرآن الكريم تكريم بني آدم (سورة الإسراء: 70) ورفض الظلم والإضرار. ويفصل المنهج التحريري هنا بين الإصلاح الودي عند الخلاف العادي وبين وجود عنف أو تهديد أو إهمال جسيم؛ فلا تُفرض المصالحة أو التستر على الأذى باسم ستر الأسرة أو طاعة الوالدين. كما تشير إرشادات منظمة الصحة العالمية للرعاية غير المتخصصة إلى أن القراءة التثقيفية لا تغني عن تقييم مهني وحماية قانونية فعلية عند الاشتباه بخطر على سلامة الطفل، دون تقديم أرقام طوارئ غير موثقة داخل الموسوعة، بل يُنصح بالتوجه الفوري للجهات الصحية أو خدمات حماية الطفل المحلية المعتمدة في بلد الأسرة.',
        bodyEn:
          'Islamic legal objectives prioritize protecting life, mind, dignity, and family integrity, grounded in Quranic affirmation of human dignity (Surah al-Isra, 17:70) and the prohibition of harm and injustice. Editorially, constructive mediation for ordinary disagreements is strictly distinct from situations involving violence, intimidation, or serious neglect: reconciliation and secrecy must never be demanded in the name of family reputation or obedience when a child is unsafe. Consistent with non-specialist guidance from the World Health Organization, educational reading never replaces licensed clinical evaluation or child-protection intervention; where immediate danger exists, families and witnesses should contact verified local medical or child-protection authorities in their jurisdiction (no unverified hotline numbers are listed here).',
        bulletsAr: [
          'عدم لوم الطفل إطلاقًا على أي إهمال أو إساءة يتعرض لها.',
          'حفظ خصوصية الطفل وحدوده الجسدية والنفسية وتصديق شكاواه بجدية.',
          'إعطاء الأولوية للأمان الفعلي قبل أي حديث عن التسامح أو إعادة الجمع الأسري.',
        ],
        bulletsEn: [
          'Never blaming a child for neglect, intimidation, or any form of mistreatment.',
          'Respecting bodily and emotional privacy and taking a child’s disclosures seriously.',
          'Placing actual safety ahead of any demand for forgiveness or premature reunification.',
        ],
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-E-003', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن الخلافات والصراخ داخل البيت لا تؤثر في الأطفال ما داموا لا يُضربون.',
      'الاعتقاد بأن ستر الأسرة يوجب إخفاء العنف أو الإهمال الجسيم وعدم طلب الحماية المختصة.',
    ],
    misconceptionsEn: [
      'Assuming frequent yelling and hostile tension do not affect children so long as no one strikes them.',
      'Believing family privacy requires hiding ongoing abuse or serious neglect from qualified protective services.',
    ],
    faqsAr: [
      {
        q: 'هل يجب إبقاء الطفل في بيئة تشهد خطرًا فعليًا من أجل وحدة الأسرة؟',
        a: 'لا؛ سلامة الطفل الجسدية والنفسية مقدمة على بقاء الشكل الأسري، ولا يُفرض البقاء في خطر أو المصالحة تحت التهديد.',
      },
      {
        q: 'هل كل بيت يمر بانفصال يعني تلفًا نفسيًا حتميًا للأطفال؟',
        a: 'لا؛ تتفاوت النتائج بصورة واسعة، وتتحسن فرص التكيف كثيرًا عندما ينخفض النزاع ويحظى الطفل بالأمان والرعاية المنتظمة والاحترام.',
      },
    ],
    faqsEn: [
      {
        q: 'Should a child remain in an actively dangerous home for the sake of keeping the family together?',
        a: 'No. A child’s physical and emotional safety takes precedence over preserving appearances, and reconciliation is never appropriate under ongoing threat.',
      },
      {
        q: 'Does parental separation inevitably cause permanent harm to children?',
        a: 'No. Outcomes vary substantially; children adjust far better when chronic conflict declines and steady, protective care continues.',
      },
    ],
    refIds: ['REF-P-037', 'REF-P-034', 'REF-P-026', 'REF-E-003', 'REF-Q-001', 'REF-T-009', 'REF-I-001'],
  },

  // 3. M07.B04.C01.S01.A03 — الحب والتقدير [standard]
  'M07.B04.C01.S01.A03': {
    articleId: 'M07.B04.C01.S01.A03',
    lastRevisedAt: PHASE34_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة والثلاثين (الكتاب الرابع فقط: الأطفال داخل الأسرة): يتناول الحب والتقدير بوصفهما أساس الكرامة والثقة الذاتية عند الطفل، مع الفصل الواضح بين قبول ذات الطفل وبين تقويم أفعاله، دون إفراط في المديح الفارغ أو التسيب التربوي.',
    editorialNoteEn:
      'Phase 34 authoring (Book 4 only: Children Within the Family): explores love and affirmation as foundations of dignity and healthy self-worth, distinguishing unconditional warmth toward the child from clear evaluation of actions, without hollow flattery or permissiveness.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو التربوية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, educational, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'unconditional_warmth',
        headingAr: 'الفصل بين حب الطفل ذاته وبين تقويم سلوكه',
        headingEn: 'Separating Love for the Child From Evaluation of Behavior',
        epistemicTag: 'P',
        bodyAr:
          'يتشكل تقدير الذات السليم لدى الطفل حين يوقن أن محبة والديه له ليست جائزة مشروطة بدرجاته الدراسية أو بمثاليته المستمرة. وتبرز دراسة غرولنيك ورايان أن انخراط الوالدين الدافئ ودعمهما لاحتياجات الطفل مع وجود تنظيم واضح يرتبط بتحسن التنظيم الذاتي والكفاءة المدرسية مقارنة بالتحكم القائم على السحب العاطفي. كما يشير إطار التعلق لبولبي إلى أن الثقة في ثبات المحبة تجعل الطفل أكثر قدرة على الاعتراف بالخطأ والتعلم منه بدل إخفائه خوفًا من الرفض. ويُلاحَظ أن هذه العلاقات ارتباطية تطورية لا تصنف أسلوبًا تربويًا واحدًا بوصفه ضمانًا مطلقًا لكل نتيجة.',
        bodyEn:
          'Healthy self-worth develops when children sense that parental love is not a prize reserved solely for top grades or flawless obedience. Grolnick and Ryan’s research linked warm parental involvement and autonomy support—paired with clear structure—to stronger self-regulation and school competence than controlling styles relying on emotional withdrawal. Bowlby’s attachment framework similarly highlights that confidence in steady love helps children admit mistakes and learn rather than concealing errors out of fear of rejection. These findings describe developmental associations rather than rigid guarantees for any single outcome.',
        citationIds: ['REF-P-038', 'REF-E-001'],
      },
      {
        key: 'prophetic_affection',
        headingAr: 'التوجيه النبوي في إظهار المودة للأطفال',
        headingEn: 'Prophetic Guidance on Expressing Affection to Children',
        epistemicTag: 'S',
        bodyAr:
          'لم تكن المحبة الأبوية في الهدي النبوي شعورًا مكتومًا يُستحى من إظهاره، بل تجلت في التقبيل والملاطفة وإجلاس الصغار بقرب النبي صلى الله عليه وسلم وتقريبهم بالرحمة، كما يثبت حديث أبي هريرة رضي الله عنه في تقبيل الحسن بن علي وقوله: «من لا يرحم لا يُرحم» (صحيح البخاري: 5997؛ صحيح مسلم: 2318 — تبقى مطابقة الطبعات الورقية قيد المراجعة البشرية). ومن الضروري فصل هذا الهدي الثابت عن الأعراف الاجتماعية التي تخوّف الوالدين من إبداء الحنان ظنًا أن القسوة أو التجهم يصنعان الهيبة.',
        bodyEn:
          'In Prophetic example, parental love was never a concealed feeling treated as weakness; it showed itself in gentle affection, welcoming children warmly, and honoring their presence, anchored in the narration affirming mercy toward the young (Sahih al-Bukhari 5997; Sahih Muslim 2318; print-edition collation remains pending human review). Editorial honesty requires separating this authentic warmth from local customs that warn parents against expressing affection out of fear of losing authority.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'affirmation_in_practice',
        headingAr: 'تقدير الجهد والكرامة بعيدًا عن المبالغة والمقارنة',
        headingEn: 'Affirming Effort and Dignity Without Flattery or Comparison',
        epistemicTag: 'I',
        bodyAr:
          'يتوازن التقدير الحقيقي حين يجمع الوالدان بين عبارات القبول الدافئة وبين ملاحظة الجهد الصادق والتقدم الشخصي للطفل، دون مقارنته بإخوته أو ربط قيمته بالتفوق الخارجي فقط. وبهذا يتعلم الطفل التواضع والثقة معًا؛ فلا يغتر بمديح مبالغ فيه ولا ينكسر عند إخفاق طبيعي، ويبقى التصحيح التربوي موجهًا نحو السلوك القابل للتحسين لا نحو وصم الشخصية أو تجريح الكرامة.',
        bodyEn:
          'Balanced affirmation pairs steady warmth with specific recognition of genuine effort and personal growth, avoiding comparisons with siblings or tying worth solely to external achievement. In this climate children learn both humility and quiet confidence: neither inflated by vague praise nor crushed by ordinary setbacks, with correction directed toward changeable habits rather than attacking their dignity.',
        bulletsAr: [
          'إخبار الطفل صراحة بحبه وتقديره في أوقات الهدوء لا بعد الإنجاز فقط.',
          'الثناء على المحاولة والأمانة والمثابرة بدل حصره في الذكاء أو المركز الأول.',
          'توجيه الملاحظة للفعل المحدد لا لوصف الطفل بألقاب سلبية ثابتة.',
        ],
        bulletsEn: [
          'Expressing love clearly during ordinary calm moments, not only after achievements.',
          'Recognizing effort, honesty, and perseverance rather than praising innate brilliance alone.',
          'Critiquing a specific action rather than attaching fixed negative labels to the child.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن حجب الحب مؤقتًا أو تهديد الطفل بالتخلي عنه وسيلة ناجحة لإصلاح السلوك.',
      'الخلط بين التقدير العادل وبين المديح المطلق الذي يمنع الطفل من رؤية أخطائه.',
    ],
    misconceptionsEn: [
      'Thinking emotional withdrawal or threats of rejection effectively reshape behavior.',
      'Confusing respectful affirmation with unchecked praise that blinds children to mistakes.',
    ],
    faqsAr: [
      {
        q: 'هل يُقصد بالتقدير عدم محاسبة الطفل عند الخطأ؟',
        a: 'لا؛ الحب الثابت للطفل يتعايش تمامًا مع التصحيح الهادئ وتحميله أثر خطئه بما يناسب عمره.',
      },
      {
        q: 'هل يختلف التعبير عن الحب مع نمو الطفل؟',
        a: 'نعم؛ فالصغير يطمئن أكثر للعناق واللعب، بينما يقدّر المراهق الاستماع الجاد واحترام خصوصيته ووقته.',
      },
    ],
    faqsEn: [
      {
        q: 'Does affirmation mean never correcting a child’s mistakes?',
        a: 'No. Steady love works alongside calm accountability and age-appropriate correction.',
      },
      {
        q: 'Does the expression of love change as children grow?',
        a: 'Yes. Young children often lean on physical closeness and play, whereas older children and teens deeply value attentive listening and respect for privacy.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-E-001', 'REF-P-038', 'REF-I-001'],
  },

  // 4. M07.B04.C01.S01.A04 — العدل بين الأبناء [elevated]
  'M07.B04.C01.S01.A04': {
    articleId: 'M07.B04.C01.S01.A04',
    lastRevisedAt: PHASE34_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة والثلاثين (الكتاب الرابع فقط: الأطفال داخل الأسرة) — مدخل بحساسية مرتفعة نظرًا لتعلقه بالخلاف الفقهي في صفة العدل في العطايا، والتمييز بين العطية والنفقة المرتبطة بالحاجة، والأثر النفسي الطويل للمحاباة والمقارنات بين الإخوة.',
    editorialNoteEn:
      'Phase 34 authoring (Book 4 only: Children Within the Family) — elevated-sensitivity entry addressing juristic nuances regarding equity in gifts, the distinction between gifts and need-based maintenance, and the lasting relational hurt of favoritism and comparisons among siblings.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ يتطلب مراجعة فقهية ونفسية وأسرية بشرية مستقلة ومطابقة طبعات الحديث والتراث الجزئية.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; requires independent human juristic, psychological, and family review plus print collation of partially verified Hadith and heritage citations.',
    sections: [
      {
        key: 'sharia_and_fiqh_distinction',
        headingAr: 'الأمر النبوي بالعدل والفصل بين الحكم والخلاف الفقهي',
        headingEn: 'Prophetic Command for Justice and Separating Text From Juristic Debate',
        epistemicTag: 'S',
        bodyAr:
          'في حديث النعمان بن بشير رضي الله عنهما المتفق عليه أن أباه خصه بعطية وطلب إشهاد النبي صلى الله عليه وسلم، فقال له: «أفعلت هذا بولدك كلهم؟» قال: لا، فقال: «اتقوا الله واعدلوا بين أولادكم» فرجع أبوه فرد تلك الصدقة (صحيح البخاري: 2587؛ صحيح مسلم: 1623 — مع إبقاء مطابقة الطبعات الورقية قيد المراجعة البشرية). ويُعد التمييز التحريري هنا ضروريًا: فالمتفق عليه في أصل الأدب هو تحريم الجور والإيثار الجائر الذي يزرع الضغينة، أما في تفاصيل «كيفية التسوية في العطية» فقد اختلف الفقهاء بين من يرى التسوية المطلقة بين الذكر والأنثى وبين من يرى التوزيع على قدر الميراث، دون دعوى إجماع على قول واحد. كما يُفصل بين العطية والهبة وبين «النفقة الواجبة» كالعلاج والتعليم التي تتبع الحاجة الفعلية لكل ابن.',
        bodyEn:
          'In the mutually agreed narration of al-Nu’man ibn Bashir, when his father gifted him property exclusively and asked the Prophet to witness it, the Prophet asked whether he had done the same for all his children; upon hearing no, he declared: "Fear God and be just among your children," and the gift was retracted (Sahih al-Bukhari 2587; Sahih Muslim 1623; print collation pending human review). Editorially, the core text condemns unjust favoritism that breeds resentment, while classical jurists differed on how equality in voluntary gifts is measured—some holding equal shares for sons and daughters, others applying inheritance proportions—so no single view is presented as undisputed consensus. Equally, voluntary gifts differ from obligatory maintenance (such as healthcare or schooling), which naturally follows each child’s actual need.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-009'],
      },
      {
        key: 'individual_differences_and_hurt',
        headingAr: 'الفروق الفردية والعدل مقابل التطابق الآلي',
        headingEn: 'Individual Differences: Fairness Versus Rigid Sameness',
        epistemicTag: 'P',
        bodyAr:
          'لا تعني العدالة بين الأبناء تجاهل فروقهم الفردية أو قدراتهم واحتياجاتهم العمرية والصحية. فكما يوضح النموذج النسقي للأسرة عند مينوتشين، تؤدي الأدوار الجامدة مثل وصف أحد الإخوة بالذكي والآخر بالمتعب، أو تمييز طفل واحد بالاستثناء المستمر، إلى توتر طويل الأمد بين الإخوة وتصدع في التحالف الأسري. وتشير مراجعة فولينغ إلى تباين استجابات الأطفال لانتقالات الأسرة، حيث يظهر التنافس بصورة أوضح كلما شعر الطفل باختلال الانتباه أو غياب الشفافية عن سبب اختلاف الدعم الممنوح لأخيه.',
        bodyEn:
          'Fairness does not mean ignoring individual temperament, age, or health needs through blind uniformity. As Minuchin’s structural family theory clarifies, rigid family roles—labeling one child the achiever and another the difficult one, or granting persistent unearned exceptions—strain sibling cohesion over time. Volling’s empirical review similarly notes that children respond unevenly to family transitions, with rivalry sharpening when perceived parental attention feels inconsistent or unexplained.',
        citationIds: ['REF-P-020', 'REF-P-039'],
      },
      {
        key: 'practical_fairness',
        headingAr: 'ممارسات يومية تصون العدالة وتُطفئ المقارنات',
        headingEn: 'Daily Practices That Safeguard Equity and End Comparisons',
        epistemicTag: 'I',
        bodyAr:
          'العدل الأعمق لا يقتصر على المال، بل يمتد إلى الوقت والإنصات والاعتراف بالخطأ والعتاب الهادئ. فشرح السبب بلطف عند تخصيص دعم إضافي لطفل مريض أو مقبل على مرحلة دراسية مختلفة يمنع تولد الشعور بالظلم، كما أن منع المقارنات العلنية وتوزيع المهام المنزلية بإنصاف يحمي الأخوة من تحول البيت إلى ساحة تنافس قاسية على رضا الوالدين. وعند الخلافات المالية الحساسة في الهبات أو التركات يُرجع إلى الفتوى الشرعية المتخصصة والقانون المحلي المختص.',
        bodyEn:
          'Real equity extends well beyond finances to cover time, listening, gentle correction, and fair acknowledgment of effort. Explaining calmly why a sibling temporarily requires extra medical or academic support prevents quiet resentment, while eliminating public comparisons protects sibling bonds from turning into a competition for parental approval. For binding legal or inheritance distributions, families should consult qualified jurists and local statutory guidance rather than relying on general educational summaries.',
        bulletsAr: [
          'إلغاء المقارنة بين الأبناء في الدراسة أو الطباع أو المظهر.',
          'توضيح فرق الاحتياج المؤقت عن التفضيل الشخصي بلغة واضحة للصغار.',
          'مراجعة توزيع الوقت والانتباه العاطفي بين جميع الأبناء بصورة منتظمة.',
        ],
        bulletsEn: [
          'Stopping comparisons across academics, temperament, or appearance.',
          'Explaining temporary need-based support plainly so children do not confuse it with favoritism.',
          'Checking regularly how time and emotional attention are shared among all children.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن العدل يلزم بإعطاء طفل صحيح تمامًا ما يُصرف على علاج أخيه المريض.',
      'الاعتقاد بأن تفضيل أحد الأبناء بسبب تفوقه أو بره يبيح التمييز الجائر في العطايا أو الاحترام.',
    ],
    misconceptionsEn: [
      'Thinking fairness requires giving a healthy child the exact amount spent on a sibling’s medical care.',
      'Believing higher achievement or compliance justifies unjust favoritism in gifts or dignity.',
    ],
    faqsAr: [
      {
        q: 'هل يُعد دعم الابن ذي الإعاقة أو المرض بوقت وتكاليف أكثر إخلالًا بالعدل؟',
        a: 'لا؛ هذا من النفقة والرعاية التابعة للحاجة الفعلية، مع أهمية احتواء بقية الإخوة وشرح الأمر لهم وتخصيص وقت خاص لهم أيضًا.',
      },
      {
        q: 'هل توجد طريقة واحدة مجمع عليها فقهيًا في تقسيم الهبة بين الذكور والإناث؟',
        a: 'لا؛ تختلف المذاهب الفقهية المعتبرة في هذه المسألة التفصيلية، ولا يصح ادعاء إجماع، بل يُراجع مختص فقهي موثوق للحالات العملية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does spending extra time or resources on a child with illness or disability violate fairness?',
        a: 'No. That falls under need-based care, while ensuring siblings also receive reassurance, honest explanation, and dedicated time.',
      },
      {
        q: 'Is there one undisputed juristic rule for dividing voluntary gifts between sons and daughters?',
        a: 'No. Classical schools hold differing views on this specific detail, so real financial allocations should be reviewed with a qualified jurist.',
      },
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-009', 'REF-P-020', 'REF-P-039', 'REF-I-001'],
  },

  // 5. M07.B04.C01.S01.A05 — التعامل مع الغيرة [standard]
  'M07.B04.C01.S01.A05': {
    articleId: 'M07.B04.C01.S01.A05',
    lastRevisedAt: PHASE34_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة والثلاثين (الكتاب الرابع فقط: الأطفال داخل الأسرة): يتناول الغيرة بين الإخوة ومرحلة قدوم مولود جديد بوصفها تكيفًا تطوريًا طبيعيًا متفاوت الشدة، لا أزمة حتمية أو شرًا أخلاقيًا يُعالَج بالتوبيخ والإقصاء.',
    editorialNoteEn:
      'Phase 34 authoring (Book 4 only: Children Within the Family): addresses sibling jealousy and the arrival of a new baby as a normal developmental transition of varying intensity—neither an inevitable crisis nor a moral flaw to be treated with scolding or shaming.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو التربوية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, educational, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'transition_not_crisis',
        headingAr: 'الغيرة عند قدوم مولود جديد: انتقال أسري لا أزمة حتمية',
        headingEn: 'Arrival of a New Sibling: A Family Transition, Not an Inevitable Crisis',
        epistemicTag: 'P',
        bodyAr:
          'تفحص المراجعة التجريبية لبِريندا فولينغ أبحاث تكيف الطفل الأكبر بعد ولادة شقيق جديد، وتخلص بوضوح علمي إلى أن الأدلة لا تدعم «نموذج الأزمة الموحد» لجميع الأطفال؛ بل تتفاوت الاستجابات كثيرًا بين من يظهر تراجعًا مؤقتًا في النوم أو طلب القرب، ومن يستمر بتوازن، ومن يبدي نموًا واضحًا في المهارات الاجتماعية. ومن ثم لا يُصنَّف الطفل الغيور بوصفه حسودًا فاسدًا أو مصابًا باضطراب من مجرد سلوك عابر، بل يُقرأ سلوكه بوصفه سؤالًا صامتًا عن بقاء مكانته الآمنة في قلب والديه كما يوضح منظور التعلق والنسق الأسري.',
        bodyEn:
          'Brenda Volling’s empirical review of firstborn adjustment after the birth of a sibling concludes clearly that research does not support a uniform "crisis model" for every child. Responses vary widely: some children show temporary regression in sleep or clinging, others remain steady, and many demonstrate genuine growth in social competence. Thus, a jealous child should never be labeled wicked or disordered on the basis of passing reactions; drawing on attachment and family-systems perspectives, jealousy often acts as an unspoken question asking whether the child’s secure place in the parents’ hearts remains safe.',
        citationIds: ['REF-P-039', 'REF-E-001', 'REF-P-020'],
      },
      {
        key: 'scriptural_and_ethical_wisdom',
        headingAr: 'البصيرة القرآنية في حساسية مشاعر الإخوة',
        headingEn: 'Quranic Insight Into the Sensitivity of Sibling Feelings',
        epistemicTag: 'Q',
        bodyAr:
          'يسوق القرآن الكريم قصة يوسف وإخوته عليهم السلام لتنبيه الأسرة إلى عمق ما يثيره تصور التفضيل داخل القلوب (سورة يوسف: 8–9). [ملاحظة فصل معرفي: ما يلي استنباط تربوي وتحريري من سياق القصة وليس حكمًا فقهيًا مباشرًا]: تكشف القصة أن مشاعر المنافسة والإقصاء لا تُصلَح بالقهر أو التوبيخ القاسي ولا بسوق المقارنات، بل بالوعي المبكر للوالدين وحفظ مشاعر كل ابن وإشراك الإخوة في لغة عادلة لا تغذي الشعور بالحرمان أو الاستبدال.',
        bodyEn:
          'The Quranic narrative of Prophet Yusuf and his brothers illuminates how deeply perceived favoritism can stir human hearts (Surah Yusuf, 12:8–9). [Epistemic separation note: the following educational reflection represents editorial reasoning rather than a direct legal ruling]: the narrative illustrates that rivalry cannot be healed through harshness, shaming, or dismissive lectures, but calls for early parental awareness that guards each sibling’s sense of belonging and avoids fueling feelings of replacement.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'gentle_reassurance_steps',
        headingAr: 'استراتيجيات الاستيعاب العملي بدل التوبيخ',
        headingEn: 'Practical Reassurance Instead of Harsh Scolding',
        epistemicTag: 'I',
        bodyAr:
          'يبدأ التعامل الحكيم مع الغيرة قبل قدوم المولود بالتهيئة الصادقة دون وعود وردية زائفة، ثم يستمر بعد الولادة بحماية روتين الطفل الأكبر قدر الإمكان، ومنحه وقتًا فرديًا قصيرًا ومنتظمًا، وعدم تحميله دور الحارس أو المربي الصغير رغمًا عنه. وعند صدور سلوك مؤذٍ تجاه الرضيع يُمنع الأذى بهدوء وثبات مع طمأنة الأخ الأكبر وإعادة توجيهه بلطف، دون استخدام ألقاب من قبيل أنت كبير فلا تغار أو أنت سيئ.',
        bodyEn:
          'Wise support begins before the new baby arrives through honest, age-appropriate preparation without unrealistic promises, and continues afterward by preserving the older child’s routine where possible, offering brief regular one-on-one time, and never forcing the older child into an unwanted caretaker role. If an older child acts roughly toward the infant, caregivers intervene immediately and calmly to protect the baby while addressing the older child’s underlying feeling—without shaming labels like "you are big now, stop being jealous."',
        bulletsAr: [
          'تخصيص دقائق يومية فردية للأخ الأكبر بعيدًا عن مسؤوليات الرضيع.',
          'السماح للطفل بالتعبير عن مشاعره المتضاربة بالكلام بدل كبتها أو السخرية منها.',
          'الامتناع عن استخدام قدوم المولود وسيلة لتقريع الأكبر أو دفعه للتنازل القسري.',
        ],
        bulletsEn: [
          'Protecting brief daily one-on-one time with the older child away from baby chores.',
          'Welcoming mixed feelings in words rather than silencing or ridiculing them.',
          'Never using the new baby to guilt the older child or force premature relinquishment.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الغيرة العابرة عند ولادة شقيق تعني فساد خلق الطفل أو ضعف تربيته.',
      'الظن بأن تكليف الطفل الأكبر بحماية الرضيع دائمًا يزيل الغيرة تلقائيًا.',
    ],
    misconceptionsEn: [
      'Assuming temporary jealousy after a sibling’s birth proves poor character or failed parenting.',
      'Thinking that making the older child constantly guard the baby automatically erases jealousy.',
    ],
    faqsAr: [
      {
        q: 'هل يجب إجبار الطفل الأكبر على مشاركة كل ألعابه مع المولود الصغير؟',
        a: 'لا؛ احترام بعض ممتلكات الطفل الخاصة يمنحه إحساسًا بالأمان ويقلل المقاومة، مع تشجيع المشاركة الاختيارية بلطف.',
      },
      {
        q: 'متى تستدعي الغيرة بين الإخوة استشارة مختص؟',
        a: 'عندما تستمر لفترة طويلة بشدة معيِقة، أو تترافق مع عدوان متكرر يهدد السلامة أو تراجع ملحوظ وممتد في وظائف الطفل اليومية.',
      },
    ],
    faqsEn: [
      {
        q: 'Must the older child be forced to share every toy immediately?',
        a: 'No. Protecting a few special belongings sustains security and reduces resistance, while gentle optional sharing grows naturally.',
      },
      {
        q: 'When does sibling jealousy warrant professional consultation?',
        a: 'When intense distress persists for an extended period, involves repeated unsafe aggression, or significantly impairs daily functioning.',
      },
    ],
    refIds: ['REF-P-039', 'REF-E-001', 'REF-P-020', 'REF-Q-001', 'REF-I-001'],
  },

  // 6. M07.B04.C01.S01.A06 — الحوار [standard]
  'M07.B04.C01.S01.A06': {
    articleId: 'M07.B04.C01.S01.A06',
    lastRevisedAt: PHASE34_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة والثلاثين (الكتاب الرابع فقط: الأطفال داخل الأسرة): يتناول الحوار الأسري اليومي بوصفه مساحة إنصات حقيقي بلا شاشات ولا استجواب، مع مراعاة خصوصية الطفل وحمايته من إقحامه في خلافات الكبار.',
    editorialNoteEn:
      'Phase 34 authoring (Book 4 only: Children Within the Family): examines daily family dialogue as screen-free attentive listening free from interrogation, respecting children’s privacy and shielding them from adult conflicts.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو التربوية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, educational, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'dialogue_and_development',
        headingAr: 'الحوار بوصفه أداة لبناء اللغة والتفكير والثقة',
        headingEn: 'Dialogue as a Scaffold for Language, Thinking, and Trust',
        epistemicTag: 'P',
        bodyAr:
          'يتطور وعي الطفل باللغة والمعاني والانفعالات داخل حوار متبادل مع راشد يصغي ويجيب بوضوح، وهو ما يوضحه المنظور الاجتماعي الثقافي لفيغوتسكي في دور التفاعل اللفظي في تنمية التفكير والتنظيم الداخلي. كما تشير دراسة غرولنيك ورايان إلى أن الحوار الداعم الذي يستمع لوجهة نظر الطفل ويوضح أسباب القواعد يعزز التنظيم الذاتي أكثر من الأوامر الجافة. أما عند وجود مشكلات حساسة أو خلافات بين الوالدين، فتؤكد مراجعة هارولد وسيلرز أهمية حماية الطفل من الحوارات العدائية وعدم تحويله إلى وسيط أو ناقل رسائل بين الكبار.',
        bodyEn:
          'Children develop language, reasoning, and emotional literacy through back-and-forth conversation with attentive adults—an idea anchored in Vygotsky’s sociocultural account of guided dialogue shaping inner thought. Grolnick and Ryan’s research similarly links dialogues that acknowledge a child’s perspective and explain rationales behind rules with stronger self-regulation than terse commands. When adult tensions run high, Harold and Sellers’s review warns against exposing children to hostile exchanges or pulling them into the role of messenger between parents.',
        citationIds: ['REF-P-014', 'REF-P-038', 'REF-P-034'],
      },
      {
        key: 'quranic_dialogue',
        headingAr: 'الأسلوب القرآني في خطاب الأبناء بلطف ومنطق',
        headingEn: 'Quranic Modeling of Gentle, Reasoned Speech With Children',
        epistemicTag: 'Q',
        bodyAr:
          'تقدم وصايا لقمان لابنه في القرآن الكريم نموذجًا تربويًا رفيعًا يبدأ بالنداء المحبب «يا بني» قبل توجيه المعنى والقيمة وتوضيح الحكمة (سورة لقمان: 13–19). وفي هذا الأسلوب توازن دقيق بين الوضوح الأخلاقي والرفق العاطفي، إذ يظل الحوار بابًا مفتوحًا للسؤال والفهم، لا منصة للتوبيخ أو الإحراج أمام الآخرين. ويُلاحظ التفريق التحريري بين أصل الرفق والبيان القرآني وبين عادات تقيد سؤال الطفل أو تعد استفساره سوء أدب.',
        bodyEn:
          'Luqman’s counsel to his son in Surah Luqman (31:13–19) models warm, reasoned address—opening with the affectionate phrase "my dear son" before offering ethical clarity and wisdom. That style balances moral steadiness with emotional gentleness, keeping dialogue open for honest questions rather than turning conversations into public scolding. Editorially, authentic scriptural openness differs sharply from social customs that dismiss a child’s curiosity as disrespect.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'screen_free_listening_and_privacy',
        headingAr: 'الإنصات اليومي بلا شاشات وصيانة خصوصية الطفل',
        headingEn: 'Screen-Free Listening and Respecting a Child’s Privacy',
        epistemicTag: 'I',
        bodyAr:
          'ينجح الحوار حين يكون الطفل واثقًا أن كلامه يُسمع بتركيز لا تُقاطعه الهواتف والشاشات، وأنه لا يُقابل بتحقيق بوليسي أو بنشر أسراره البسيطة للضحك في المجالس. فاحترام خصوصية الطفل — بما يتناسب مع عمره وضرورات سلامته — يشجعه على المصارحة الطوعية عند الوقوع في خطأ أو التعرض لمضايقة خارج البيت، وهو ما يبني خط وقاية حقيقيًا لا تمنحه المراقبة القاسية وحدها.',
        bodyEn:
          'Daily dialogue flourishes when children know they have undivided, screen-free attention—free from rapid-fire interrogation or seeing their harmless confidences retold for amusement to relatives. Respecting age-appropriate privacy alongside protective supervision encourages voluntary honesty when mistakes happen or discomfort arises outside the home, offering far deeper safety than harsh suspicion alone.',
        bulletsAr: [
          'تخصيص وقت يومي قصير بلا هواتف أو تلفاز لسماع حكاية الطفل وأسئلته.',
          'تفضيل الأسئلة المفتوحة الهادئة على أسلوب التحقيق والمقاطعة السريعة.',
          'الامتناع عن إفشاء أسرار الطفل اليومية على سبيل المزاح أو السخرية.',
        ],
        bulletsEn: [
          'Setting aside brief daily screen-free moments to hear a child’s stories and questions.',
          'Preferring open, patient questions over rapid interrogation or premature lecturing.',
          'Avoiding retelling a child’s everyday confidences as jokes in front of others.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الحوار مع الطفل يعني إلقاء محاضرات طويلة أو تبرير كل قرار بلا حدود.',
      'الظن بأن كشف مذكرات الطفل أو أسراره للسخرية أو المقارنة يبني ثقة وصراحة.',
    ],
    misconceptionsEn: [
      'Assuming dialogue means long lectures or surrendering adult judgment to endless debate.',
      'Believing that mocking or exposing a child’s private thoughts encourages openness.',
    ],
    faqsAr: [
      {
        q: 'ماذا يفعل الوالد إذا كان الطفل قليل الكلام بطبعه؟',
        a: 'يحترم طبعه ولا يضغط عليه بالتحقيق؛ فالمشاركة في نشاط مشترك أو رحلة قصيرة أو لعب هادئ تفتح باب الحديث تدريجيًا.',
      },
      {
        q: 'هل احترام خصوصية الطفل يعني إهمال الإشراف على سلامته؟',
        a: 'لا؛ الإشراف الواعي الهادئ يحمي الطفل من المخاطر، مع احترام كرامته وعدم انتهاك مساحته الشخصية بغير مبرر سلامة.',
      },
    ],
    faqsEn: [
      {
        q: 'What should a parent do if a child is naturally quiet?',
        a: 'Respect that temperament without forcing interrogation; shared errands, gentle walks, or calm play often invite conversation naturally.',
      },
      {
        q: 'Does respecting privacy mean abandoning supervision for safety?',
        a: 'No. Calm, attentive supervision protects children from real risks while preserving dignity and avoiding intrusive suspicion.',
      },
    ],
    refIds: ['REF-P-014', 'REF-P-038', 'REF-P-034', 'REF-Q-001', 'REF-I-001'],
  },

  // 7. M07.B04.C01.S01.A07 — العقاب [high_sensitivity]
  'M07.B04.C01.S01.A07': {
    articleId: 'M07.B04.C01.S01.A07',
    lastRevisedAt: PHASE34_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة والثلاثين (الكتاب الرابع فقط: الأطفال داخل الأسرة) — مدخل عالي الحساسية يتناول الضبط الإيجابي والحدود العادلة دون ضرب أو إذلال، مع عرض أمين للأدلة العلمية وحدودها، وفصل واضح بين الهدي النبوي في الرفق وبين العنف المنسوب زورًا للتربية.',
    editorialNoteEn:
      'Phase 34 authoring (Book 4 only: Children Within the Family) — high-sensitivity entry examining constructive discipline and fair limits without hitting or humiliation, presenting empirical findings and their limits honestly, and separating authentic Prophetic gentleness from abusive customs.',
    reviewNoteAr:
      'مدخل عالي الحساسية يتطلب مراجعة بشرية طبية ونفسية وشرعية وحقوقية إلزامية قبل أي نشر عام؛ المنشور هنا داخلي تحريري فقط.',
    reviewNoteEn:
      'High-sensitivity entry requiring mandatory human medical, psychological, Sharia, and child-protection review prior to any public release; currently internal editorial publication only.',
    sections: [
      {
        key: 'evidence_on_corporal_punishment',
        headingAr: 'الأدلة البحثية حول الضرب التربوي وأثر الإذلال',
        headingEn: 'Research Evidence on Corporal Punishment and Humiliation',
        epistemicTag: 'P',
        bodyAr:
          'يتناول التحليل التلوي الواسع لغرشوف وغروغان-كيلور مئة وإحدى عشرة قيمة تأثير تمثل أكثر من مئة وستين ألف طفل، ويخلص إلى ارتباط الضرب بارتفاع احتمالات نتائج نمائية سلبية متعددة دون دليل على تحسين الطاعة الداخلية أو التعافي السلوكي طويل الأمد، مع الإشارة المنهجية الأمينة إلى أن معظم الدراسات في هذا المجال رصدية لا تجريبية خالصة وأن النتائج تعبّر عن زيادة مخاطر لا مصيرًا حتميًا لكل حالة. كما يؤكد التحليل التلوي لنورمان وزملائه أن الإيذاء الجسدي والعاطفي والإهمال ترتبط بأعباء صحية ونفسية ممتدة، مما يرسخ الفصل القاطع بين «الضبط والحدود التربوية» وبين «الإيلام الجسدي أو التحقير اللفظي».',
        bodyEn:
          'The large-scale meta-analysis by Gershoff and Grogan-Kaylor synthesized 111 unique effect sizes representing over 160,000 children, finding statistically significant links between spanking and elevated risk for detrimental outcomes—without evidence supporting improved long-term internalization—while noting transparently that the literature relies largely on observational designs and captures increased risk rather than deterministic destiny. Norman and colleagues’ meta-analysis similarly documented long-term mental and physical health risks tied to physical abuse, emotional abuse, and neglect, reinforcing a firm line between constructive boundaries and physical pain or verbal shaming.',
        citationIds: ['REF-P-036', 'REF-P-037'],
      },
      {
        key: 'prophetic_gentleness_and_nonviolence',
        headingAr: 'الرفق النبوي ونفي تبرير الإيذاء باسم التربية أو الطاعة',
        headingEn: 'Prophetic Gentleness and Rejecting Violence Under Discipline',
        epistemicTag: 'S',
        bodyAr:
          'تثبت السنة الصحيحة سيرة النبي صلى الله عليه وسلم في التعامل داخل البيت وخارجه؛ فقد روت عائشة رضي الله عنها أنه «ما ضرب رسول الله صلى الله عليه وسلم شيئًا قط بيده ولا امرأة ولا خادمًا إلا أن يجاهد في سبيل الله» (صحيح مسلم: 2328)، كما قرر أصل الرفق بقوله: «إن الرفق لا يكون في شيء إلا زانه، ولا يُنزع من شيء إلا شانه» (صحيح مسلم: 2594 — تبقى مطابقة الطبعات الورقية قيد المراجعة البشرية). وتُلزم الأمانة العلمية والشرعية بالتصريح بأن تبرير الضرب المبرح أو الإهانة أو الحرمان القاسي باسم التأديب أو الطاعة أو الحرص ليس من روح الرحمة والمقاصد الشرعية الحافظة للنفس والكرامة، وأن وجود روايات أو اجتهادات تاريخية في سياق تأديب مقيد لا يبرر الإيذاء ولا يُقدَّم خارج ضوابطه ونظرته المقاصدية ومراجعة العلماء المختصين.',
        bodyEn:
          'Authentic Sunnah records the Prophet’s personal restraint from violence in daily life: Aisha narrated that the Messenger of God never struck anything with his hand—neither a woman nor a servant—except in lawful defense on the battlefield (Sahih Muslim 2328), and he taught: "Gentleness is not found in anything except that it adorns it, and is not removed from anything except that it mars it" (Sahih Muslim 2594; print collation pending human review). Honesty requires stating plainly that justifying harsh beating, humiliation, or cruel deprivation under discipline, obedience, or piety contradicts the protective aims of Islamic ethics; historical juristic discussions of narrow corrective contexts must never be used to excuse harm or bypass qualified scholarly and protective standards.',
        citationIds: ['REF-S-002', 'REF-T-009'],
      },
      {
        key: 'constructive_limits_and_support',
        headingAr: 'الانضباط الإيجابي والحدود العادلة ومتى نطلب الدعم',
        headingEn: 'Positive Discipline, Fair Limits, and When to Seek Help',
        epistemicTag: 'I',
        bodyAr:
          'لا تعني إدانة العنف ترك الطفل بلا قواعد؛ بل ينجح الانضباط الإيجابي بالاتفاق المسبق على قواعد واضحة وقليلة، وعواقب منطقية ومتناسبة لا تمس كرامة الطفل ولا تحرمه من طعام أو أمان، مع تهدئة الراشد لغضبه أولًا قبل التدخل. وعندما يلاحظ الوالد أنه يفقد السيطرة على غضبه أو أن سلوك الطفل يتسم بعنف متكرر أو معاناة شديدة، فإن طلب مساعدة إرشادية أو طبية نفسية متخصصة يُعد مسؤولية رشيدة لحماية الطفل والأسرة معًا، انسجامًا مع مبادئ الرعاية غير المتخصصة لمنظمة الصحة العالمية (مع التأكيد عدم إدراج أرقام طوارئ غير موثقة هنا).',
        bodyEn:
          'Rejecting violence never means leaving children without structure. Positive discipline relies on a few clear, advance expectations, calm and proportionate logical consequences that never withhold food, affection, or safety, and caregiver self-regulation before correcting behavior. When parents notice they are losing control of anger—or when a child displays persistent severe aggression or distress—seeking licensed guidance or pediatric mental health assessment reflects responsible stewardship aligned with World Health Organization non-specialist care boundaries (with no fabricated hotlines listed here).',
        bulletsAr: [
          'تجنب التصحيح لحظة ثورة الغضب والتوقف لتهدئة النفس أولًا.',
          'ربط العاقبة المنطقية بالسلوك مباشرة دون إهانة أو تهديد بالهجر.',
          'الاعتذار الصادق للطفل إذا صدر عن الراشد صراخ أو تسرع غير لائق.',
        ],
        bulletsEn: [
          'Pausing to regulate adult anger before delivering any correction.',
          'Linking logical consequences directly to the action without shaming or threats of abandonment.',
          'Offering a sincere apology if a parent shouts or reacts unfairly.',
        ],
        citationIds: ['REF-E-003', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الصمت المؤدب بعد الضرب أو الإهانة دليل على نجاح التربية واكتساب القيمة.',
      'الظن بأن غياب الضرب يساوي التسيب والفوضى وغياب القواعد داخل البيت.',
    ],
    misconceptionsEn: [
      'Mistaking fearful silence after striking or shaming for genuine moral growth.',
      'Assuming that rejecting corporal punishment means abandoning all household rules and structure.',
    ],
    faqsAr: [
      {
        q: 'ما البديل العملي عن الضرب والصراخ عند عناد الطفل المتكرر؟',
        a: 'الثبات الهادئ على قاعدة واضحة، والتقليل من الأوامر المتلاحقة، واستخدام عواقب منطقية ومتناسبة مرتبطة بالسلوك نفسه مع التوجيه الإيجابي للبديل الصحيح.',
      },
      {
        q: 'هل يُعد العقاب النفسي مثل الهجر الطويل أو التجاهل القاسي بديلًا آمنًا عن الضرب؟',
        a: 'لا؛ الحرمان العاطفي والتحقير والسخرية تؤذي شعور الطفل بالأمان والكرامة مثل الأذى الجسدي أو أشد، ولا تُعد انضباطًا سليمًا.',
      },
    ],
    faqsEn: [
      {
        q: 'What practically replaces hitting and shouting when a child repeatedly resists?',
        a: 'Calm consistency around clear rules, fewer piled-on commands, logical proportionate consequences tied directly to the action, and modeling the desired alternative.',
      },
      {
        q: 'Are emotional withdrawal or harsh silent treatment safer substitutes for hitting?',
        a: 'No. Emotional deprivation, mockery, and prolonged silent treatment harm dignity and felt security and are not healthy discipline.',
      },
    ],
    refIds: ['REF-P-036', 'REF-P-037', 'REF-S-002', 'REF-T-009', 'REF-E-003', 'REF-I-001'],
  },

  // 8. M07.B04.C01.S01.A08 — بناء الشخصية [standard]
  'M07.B04.C01.S01.A08': {
    articleId: 'M07.B04.C01.S01.A08',
    lastRevisedAt: PHASE34_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة والثلاثين (الكتاب الرابع فقط: الأطفال داخل الأسرة): يتناول بناء الشخصية والأمانة والصدق وحفظ الحقوق بالممارسة والقدوة، مع مراعاة الفروق الفردية وفصل النمو الأخلاقي الطبيعي عن الوصم الديني أو الكمالية الخانقة.',
    editorialNoteEn:
      'Phase 34 authoring (Book 4 only: Children Within the Family): explores character building—honesty, trustworthiness, and fairness—through daily practice and modeling, honoring individual differences and separating normal moral learning from shaming or suffocating perfectionism.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو التربوية أو اللغوية البشرية بعد. مطابقة الطبعات الورقية للتراث الجزئي قيد الانتظار.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, educational, and linguistic reviews have not started yet. Print collation for partially verified heritage editions remains pending.',
    sections: [
      {
        key: 'modeling_and_habits',
        headingAr: 'القدوة والممارسة اليومية في تكوين الضمير والأمانة',
        headingEn: 'Modeling and Daily Practice in Forming Conscience and Integrity',
        epistemicTag: 'P',
        bodyAr:
          'يتعلم الطفل الصدق والإنصاف مما يراه يتكرر في سلوك الراشدين حوله أكثر مما يتعلمه من المواعظ المجردة. وتبرز نظرية التعلم المعرفي الاجتماعي لباندورا أثر النمذجة والملاحظة في اكتساب السلوكيات الأخلاقية وتكوين الكفاءة الذاتية، كما تدعم دراسة غرولنيك ورايان فكرة أن الضمير الداخلي المستقر ينمو بفاعلية أكبر في بيئة تجمع بين الدعم العاطفي وتوضيح أسباب القواعد واحترام صوت الطفل، بدل الامتثال الشكلي المبني على الخوف من العقوبة فقط.',
        bodyEn:
          'Children absorb honesty and fairness far more deeply from consistent adult behavior than from abstract slogans. Bandura’s social cognitive theory highlights observational modeling in acquiring habits and moral self-efficacy, while Grolnick and Ryan’s findings indicate that internalized conscience develops more reliably in homes blending warmth, autonomy support, and clear rationales—rather than outward compliance driven solely by fear of punishment.',
        citationIds: ['REF-P-017', 'REF-P-038'],
      },
      {
        key: 'quran_and_heritage_character',
        headingAr: 'تهذيب الأخلاق بالممارسة المتدرجة لا بالكمال الفوري',
        headingEn: 'Cultivating Character Gradually Rather Than Demanding Instant Perfection',
        epistemicTag: 'Q',
        bodyAr:
          'تجمع وصايا لقمان في القرآن الكريم بين الصدق في التوجه والقصد، وإقامة العدل، والصبر، والتواضع، وخفض الصوت واحترام الناس (سورة لقمان: 17–19)، مما يبرز أن الأخلاق ممارسات اجتماعية حية داخل البيت لا شعارات نظرية. وفي التراث التربوي الأخلاقي يبين ابن مسكويه في «تهذيب الأخلاق» أن الفضائل تُكتسب بالمجاهدة والعادة المتدرجة ومراعاة طباع الناس لا بالتكلف المفاجئ (وتبقى مطابقة أرقام الصفحات الورقية قيد المراجعة البشرية). كما يراعي التأصيل أن خطأ الطفل العفوي أو الكذب الخوفي المؤقت علامة على حاجته إلى الأمان والتوجيه لا إلى الوصم الأخلاقي الدائم.',
        bodyEn:
          'Luqman’s Quranic counsel unites sincerity, justice, patience, humility, and restrained speech (Surah Luqman, 31:17–19), framing virtue as lived daily conduct inside family and society. Within classical moral philosophy, Ibn Miskawayh emphasized in Tahdhib al-Akhlaq that virtues develop through gradual habituation suited to temperament rather than sudden force (print pagination remains pending human review). This balanced view treats occasional childish errors or fear-driven fibs as cues for safety and coaching rather than permanent moral stains.',
        citationIds: ['REF-Q-001', 'REF-T-003'],
      },
      {
        key: 'individual_temperament_and_rights',
        headingAr: 'احترام الفروق الفردية والتدرب على الاعتذار وحفظ الحقوق',
        headingEn: 'Honoring Individual Differences, Apology, and Everyday Fairness',
        epistemicTag: 'I',
        bodyAr:
          'لا يصبح جميع الأطفال متطابقين في سرعة التعبير أو الجرأة أو التنظيم؛ فبناء الشخصية السليم يحترم الفروق الفردية ويقيس التقدم بالطفل نفسه لا بصورة نمطية واحدة. ومن أنفع الممارسات المنزلية أن يرى الطفل والديه يفيان بالوعد، ويعترفان بالخطأ، ويعيدان الحق لصاحبه حتى في الأمور الصغيرة. كما يُحذر تحريريًا من تحويل القيم الدينية إلى وسيلة تخويف أو إثارة ذنب مفرط، إذ يُراد للإيمان أن يثمر طمأنينة ورحمة ومسؤولية متزنة.',
        bodyEn:
          'Children naturally vary in temperament, pace, openness, and organization; healthy character education honors those individual differences instead of forcing one mold. Among the strongest household habits is letting children watch parents keep promises, apologize plainly, and repair small wrongs fairly. Editorially, faith must never be turned into a tool of excessive guilt or terror; revealed values are meant to nurture calm integrity, mercy, and balanced accountability.',
        bulletsAr: [
          'الصدق في الوعود اليومية وعدم تعليم الطفل المراوغة في الرد على الهاتف أو الضيوف.',
          'الاعتراف بخطأ الراشد والاعتذار منه عمليًا أمام الأبناء.',
          'ممارسة حفظ حقوق الإخوة والجيران والضعفاء ضمن مواقف حياتية بسيطة.',
        ],
        bulletsEn: [
          'Keeping everyday promises and never coaching children into convenient excuses.',
          'Owning adult mistakes and offering plain apologies in front of children.',
          'Practicing fairness toward siblings, neighbors, and vulnerable people in small daily moments.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تكرار الموعظة اللفظية يكفي لغرس الصدق حتى لو تناقض مع سلوك الوالدين.',
      'الظن بأن الاعتراف بالخطأ أمام الطفل يضعف هيبة الأب أو الأم.',
    ],
    misconceptionsEn: [
      'Assuming verbal lectures alone instill honesty even when adult actions contradict them.',
      'Thinking that apologizing to a child weakens parental respect or authority.',
    ],
    faqsAr: [
      {
        q: 'كيف نتصرف إذا أخطأ الطفل وخاف من قول الحقيقة؟',
        a: 'نخفض التوتر أولًا ونؤكد أن الصدق محل تقدير، ثم نعالجه خطأ السلوك بعاقبة مناسبة وعادلة كي لا يتعلم إخفاء الحقيقة خوفًا.',
      },
      {
        q: 'هل يُعد الكذب الخيالي في الطفولة المبكرة دليلًا على ضعف الأخلاق؟',
        a: 'لا؛ في السنوات المبكرة يختلط الخيال بالواقع أحيانًا، ويُوجَّه الصغير بلطف نحو التمييز بين الحكاية والخبر دون عقاب أو تجريح.',
      },
    ],
    faqsEn: [
      {
        q: 'How should parents respond when a child hides a mistake out of fear?',
        a: 'Lower emotional tension first, affirm truthfulness warmly, and address the original mistake fairly so fear does not reward concealment.',
      },
      {
        q: 'Does imaginative storytelling in early childhood signal dishonesty?',
        a: 'No. Young children often blend imagination and fact; gentle guidance helps separate stories from real reports without shaming.',
      },
    ],
    refIds: ['REF-P-017', 'REF-P-038', 'REF-Q-001', 'REF-T-003', 'REF-I-001'],
  },

  // 9. M07.B04.C01.S01.A09 — الاستقلال والمسؤولية [standard]
  'M07.B04.C01.S01.A09': {
    articleId: 'M07.B04.C01.S01.A09',
    lastRevisedAt: PHASE34_DATE,
    editorialNoteAr:
      'تأليف ضمن المرحلة الرابعة والثلاثين (الكتاب الرابع فقط: الأطفال داخل الأسرة): يختم الكتاب الرابع بتناول تدرج الاستقلال والمسؤولية والثقة، مع التوازن الدقيق بين الحماية المفرطة وبين الإهمال أو تحميل الطفل أعباء الكبار.',
    editorialNoteEn:
      'Phase 34 authoring (Book 4 only: Children Within the Family): closes Book 4 by examining graduated autonomy, responsibility, and confidence, balancing carefully against both overprotection and neglect or premature adult burdens.',
    reviewNoteAr:
      'منشور تحريريًا داخليًا فقط بعد دورة الخطوات الست عشرة الداخلية؛ لم تبدأ المراجعة الشرعية أو النفسية أو التربوية أو اللغوية البشرية بعد.',
    reviewNoteEn:
      'Internally published only after the 16-step internal cycle; human Sharia, psychological, educational, and linguistic reviews have not started yet.',
    sections: [
      {
        key: 'graduated_autonomy_science',
        headingAr: 'دعم الاستقلال المتدرج مقابل الحماية المفرطة أو الإهمال',
        headingEn: 'Graduated Autonomy Support Versus Overprotection or Neglect',
        epistemicTag: 'P',
        bodyAr:
          'يتشكل الاعتماد الصحي على النفس عبر تدرج مدروس يمنح الطفل خيارات مناسبة لعمره مع بقاء إرشاد الراشد قريبًا ومشجعًا. وتبين دراسة غرولنيك ورايان أن دعم الاستقلال المقترن بالهيكل الواضح والاهتمام الدافئ يرتبط بتحسن التنظيم الذاتي والكفاءة الدراسية، بينما يعرقل التحكم المفرط نمو المبادرة والثقة. ويتناغم ذلك مع مفهوم السقالة التربوية المستمد من منظور فيغوتسكي حيث تُخفَّض المساعدة تدريجيًا كلما أتقن الصغير المهمة، ومع مراعاة مراحل النمو المعرفي عند بياجيه والفروق الفردية بين الأطفال دون استعجال.',
        bodyEn:
          'Healthy self-reliance grows through graduated opportunities to choose, try, and learn while steady adult guidance stays close. Grolnick and Ryan’s research links autonomy support—paired with structure and involvement—to stronger self-regulation and competence, whereas overly controlling supervision dampens initiative. This aligns closely with Vygotskian scaffolding—gradually stepping back assistance as skill grows—and Piaget’s view that capacities unfold progressively alongside real individual differences.',
        citationIds: ['REF-P-038', 'REF-P-014', 'REF-P-013'],
      },
      {
        key: 'stewardship_and_balance',
        headingAr: 'مفهوم الرعاية والمسؤولية المتناسبة مع الوسع والمرحلة',
        headingEn: 'Stewardship and Responsibility Matched to Capacity and Stage',
        epistemicTag: 'S',
        bodyAr:
          'يقرر الحديث النبوي المتفق عليه مبدأ المسؤولية الإنسانية بقوله صلى الله عليه وسلم: «كلكم راعٍ وكلكم مسؤول عن رعيته» (صحيح البخاري: 893؛ صحيح مسلم: 1829 — تبقى مطابقة الطبعات الورقية قيد المراجعة البشرية). ويدل هذا الأصل الأخلاقي — في قراءته التربوية — على تدريب الناشئ تدريجيًا على حفظ أشيائه ووقته وأمانته ضمن قدرته، لا على تحميل الصغير مسؤوليات الكبار المالية أو العاطفية أو رعاية إخوته بدل الوالدين؛ فالأعباء غير المتناسبة مع العمر تؤدي إلى إنهاك مبكر لا إلى نضج حقيقي.',
        bodyEn:
          'The agreed narration teaches shared stewardship: "Each of you is a shepherd and each of you is responsible for those under your care" (Sahih al-Bukhari 893; Sahih Muslim 1829; print collation pending human review). Applied carefully in parenting, stewardship means training young people gradually to care for belongings, time, and commitments within their capacity—never imposing adult financial burdens, emotional mediation, or parental caretaking duties onto children, which exhaust rather than mature them.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'confidence_and_boundaries',
        headingAr: 'بناء الثقة والحدود الشخصية والاستعداد للحياة',
        headingEn: 'Building Confidence, Personal Boundaries, and Readiness for Life',
        epistemicTag: 'I',
        bodyAr:
          'تنمو الثقة بالنفس عندما يُسمح للطفل بمواجهة تحديات آمنة تناسب عمره، مع تقبل الخطأ البسيط بوصفه جزءًا من التعلم بدل انتزاع المهمة من يده أو تعنيفه عليها. ويشمل الاستقلال الصحي أيضًا تعلّم حدوده الشخصية وقدرته على قول «لا» باحترام أمام الضغط غير اللائق من أقرانه أو الكبار، وهي مهارة وقاية أساسية تصونه مع انتقاله إلى المراهقة والرشد. وهكذا يخرج الناشئ من البيت قادرًا على التفكير واتخاذ القرار دون خوف شللٍ ولا اندفاع أرعن.',
        bodyEn:
          'Authentic confidence grows when children tackle safe, age-appropriate tasks and treat modest mistakes as normal steps in learning—rather than watching adults snatch chores away or scold imperfect attempts. Healthy autonomy equally includes learning personal boundaries and practicing respectful refusal when facing inappropriate peer or adult pressure, an essential safeguard as children move into adolescence and adulthood.',
        bulletsAr: [
          'إتاحة اختيارات يومية محدودة وآمنة تناسب عمر الطفل.',
          'توكيل مهام منزلية متدرجة تلائم القدرة دون تحميل أعباء الكبار.',
          'تشجيع الطفل على حل المشكلات الصغيرة بنفسه قبل تدخل الراشد.',
        ],
        bulletsEn: [
          'Offering safe, structured everyday choices appropriate to the child’s age.',
          'Assigning gradual household duties suited to capacity without adult burdens.',
          'Inviting children to brainstorm solutions to small problems before stepping in.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن الاستقلال يعني ترك الطفل يواجه مخاطر لا يطيقها دون إشراف.',
      'الظن بأن إنجاز كل واجب ومهمة نيابة عن الطفل يعبّر عن الحب والحرص الأمثل.',
    ],
    misconceptionsEn: [
      'Confusing autonomy with leaving children to face unsafe situations without supervision.',
      'Assuming doing every task and chore for a child represents the highest form of love.',
    ],
    faqsAr: [
      {
        q: 'هل يصح تحميل الطفل الأكبر مسؤولية تربية إخوته الأصغر بدلًا من الوالدين؟',
        a: 'لا؛ المشاركة اللطيفة المحدودة مفيدة أحيانًا، لكن تحويل الطفل إلى راعٍ بديل يحرمه من طفولته ويضع عليه عبئًا نفسيًا يفوق مرحلته.',
      },
      {
        q: 'ماذا إذا تباطأ طفل في اكتساب مهارة استقلالية مقارنة بأقرانه؟',
        a: 'يُراعى وجود فروق فردية واسعة في وتيرة النمو؛ نواصل الدعم الهادئ دون مقارنة أو توبيخ، وتُستشار الجهة الطبية المختصة فقط عند وجود تأخر مستمر ومقلق.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it healthy to make an older child responsible for raising younger siblings?',
        a: 'No. Brief, voluntary helping can build teamwork, but treating a child as a substitute parent steals childhood and creates excessive emotional burden.',
      },
      {
        q: 'What if a child develops independence more slowly than peers?',
        a: 'Honor individual developmental pace with calm encouragement and no shaming comparisons; consult a qualified clinician only if broad, persistent delays raise concern.',
      },
    ],
    refIds: ['REF-P-038', 'REF-P-014', 'REF-P-013', 'REF-S-001', 'REF-S-002', 'REF-I-001'],
  },
};
