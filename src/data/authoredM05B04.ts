import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 21 — Volume V, Book 4 (M05.B04): اضطرابات الشخصية والسلوك
 * (Personality & Behavioral Disorders) — Single Book Only
 *
 * All 6 immutable topics from the live M05 structure (exact match with M05_AUTHORING_PLAN):
 *   Chapter 1 (C01.S01 — مباحث اضطرابات الشخصية والسلوك):
 *     - M05.B04.C01.S01.A01 — مفهوم اضطرابات الشخصية (Concept of Personality Disorders) [Encyclopedic Research]
 *     - M05.B04.C01.S01.A02 — الأنماط المختلفة وفق التصنيفات الطبية (Patterns per Medical Taxonomies) [Encyclopedic Research]
 *     - M05.B04.C01.S01.A03 — الاندفاع (Impulsivity) [Analytical Study]
 *     - M05.B04.C01.S01.A04 — العدوان (Aggression) [Encyclopedic Research]
 *     - M05.B04.C01.S01.A05 — الاضطرابات السلوكية (Behavioral Disorders) [Encyclopedic Research]
 *     - M05.B04.C01.S01.A06 — صعوبات تنظيم الانفعال (Emotion Dysregulation) [Analytical Study]
 *
 * Clinical, anti-stigma, responsibility & editorial invariants strictly enforced:
 *   - Uses approved bulletsAr / bulletsEn field names only.
 *   - Pure Arabic prose (Arabic-Indic numerals, zero Latin letters/acronyms, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic characters, zero raw IDs/epistemic tags).
 *   - Strictly differentiates personality, everyday traits, situational distress, and clinical disorders.
 *   - Zero weaponized pop-psychology labels, zero armchair diagnosis from one-sided stories, zero self-diagnosis checklists.
 *   - Strictly separates behavior, moral/legal accountability, and diagnosis: explaining never excuses harm; victims' safety comes first.
 *   - Never equates personality disorders automatically with violence, danger, manipulation, or lack of feeling.
 *   - Zero medication dosages, zero advice to stop/alter medication, zero DIY therapy prescriptions, zero cure promises.
 *   - Never treats religious/moral terms (hypocrisy, arrogance, envy, caprice, demonic influence) as clinical diagnoses.
 *   - Crisis & imminent-risk safe messaging aligned with WHO/IASP 2023 (REF-E-002): zero methods, urgent local emergency escalation.
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M05_B04: Record<string, FullArticleContent> = {
  'M05.B04.C01.S01.A01': {
    articleId: 'M05.B04.C01.S01.A01',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-030', 'WRK-036', 'WRK-008'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والعشرين (بحث موسوعي): يؤسّس لمفهوم اضطرابات الشخصية بحدود علمية وأخلاقية صارمة؛ فيفصل بين الشخصية الإنسانية والسمات الطبيعية والاضطراب السريري الممتد، ويمنع استخدام التشخيصات كسلاح أو عذر للإساءة، ويفصل بين تفسير السلوك وتبريره والمسؤولية الأخلاقية والقانونية.',
    editorialNoteEn:
      'Phase 21 authoring (encyclopedic research): establishes the concept of personality disorders with strict scientific and ethical guardrails—separating broad personality, ordinary traits, and enduring clinical patterns, barring weaponized labels or excuses for harm, and distinguishing explanation from justification and moral/legal responsibility.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, psychological, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة لضبط معايير الاستمرار والقصور الوظيفي وحدود التمييز عن اضطرابات المزاج والقلق والصدمة',
      'مطابقة طبعات وصفحات المراجع المصنفة قيد التحقق الجزئي (آرون بيك وابن مسكويه)',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review of persistence, impairment criteria, and differentials from mood, anxiety, and trauma conditions',
      'Manual print-edition and page check for partially verified references (Aaron Beck and Ibn Miskawayh)',
    ],
    sections: [
      {
        key: 'personality_traits_vs_disorder',
        headingAr: 'بين الشخصية والسمات الطبيعية والاضطراب السريري',
        headingEn: 'Personality, Everyday Traits, and Clinical Disorder',
        epistemicTag: 'P',
        bodyAr:
          'تُعبّر الشخصية عن التنظيم الفريد والممتد لطرق تفكير الإنسان وشعوره وتفاعله مع ذاته والآخرين والعالم. وهي مفهوم إنساني رحب يتسع لاختلاف الطباع والخلفيات والثقافات وأساليب التواصل؛ فأن يكون إنسانٌ أكثر هدوءًا أو تحفظًا، وآخرُ أكثر اندفاعًا اجتماعيًا أو حساسيةً أو ميلًا للحسم والتنظيم، هو تنوّع بشري طبيعي لا علاقة له بالمرض النفسي.\n\nولا يصحّ علميًا تحويل سمة مفردة أو موقف عابر أو خلاف أسري أو صدمة عاطفية إلى تشخيص باضطراب شخصية. وإنما يَصف الطب النفسي اضطراب الشخصية عند توافر صورة معقدة تتكامل عناصرها عبر تقييم مهني متخصص، لا عبر انطباعات يومية عابرة:',
        bodyEn:
          'Personality denotes the distinctive, enduring organization of how a person thinks, feels, relates to others, and meets the world. It is a broad human concept embracing wide diversity in temperament, culture, and communication style. One person being quieter or more reserved while another is more expressive, sensitive, or preference-driven toward structure reflects normal human variation—not illness.\n\nIt is scientifically invalid to turn a single trait, an isolated argument, a family conflict, or a painful breakup into a personality-disorder label. Clinical psychiatry reserves the term for a far stricter constellation assessed professionally, never by casual impression:',
        bulletsAr: [
          'نمط مستمر وممتد زمنيًا: يظهر عبر سنوات وليس ردّ فعل مؤقتًا على ضغط حاد أو فقد أو أزمة معيشية، وغالبًا ما تتضح جذوره في أواخر المراهقة أو بدايات الرشد.',
          'ثبات وجمود عبر سياقات متعددة: يتكرر الأسلوب الجامد في الأسرة والعمل والصداقات معًا، لا في علاقة واحدة متوترة فقط.',
          'انحراف واضح عن المتوقّع ثقافيًا واجتماعيًا: مع الحذر الشديد من اعتبار الاختلاف الثقافي أو التربوي مرضًا بحد ذاته.',
          'معاناة ذاتية معتبرة أو قصور وظيفي ملموس: يؤثر النمط بوضوح في استقرار العلاقات أو العمل أو القدرة على رعاية الذات، وليس مجرد طبع يختلف به الإنسان عن غيره.',
        ],
        bulletsEn: [
          'Enduring longitudinal pattern: stretches across years rather than representing a passing reaction to acute stress, loss, or crisis, commonly becoming clearer by late adolescence or early adulthood.',
          'Cross-situational rigidity: inflexible ways of perceiving and responding recur across family, work, and friendships—not solely inside one strained relationship.',
          'Marked divergence from cultural expectations: weighed cautiously so cultural, regional, or communication differences are never misread as pathology.',
          'Meaningful distress or functional impairment: produces clear suffering or disruption in relationships, work, or self-care rather than harmless uniqueness.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-006'],
      },
      {
        key: 'behavior_responsibility_diagnosis',
        headingAr: 'الفصل الحاسم بين السلوك والمسؤولية والتشخيص',
        headingEn: 'Separating Behavior, Accountability, and Diagnosis',
        epistemicTag: 'I',
        bodyAr:
          'تقوم هذه الوحدة كلها على قاعدة معرفية وأخلاقية مركزية: يمكن رفض السلوك المؤذي، ووضع حدود واضحة لحماية النفس والآخرين، ومحاسبة صاحبه على أفعاله، دون الحاجة إلى تشخيصه أو إهانته أو نزع كرامته الإنسانية. فالتشخيص السريري ليس أداةً للانتقام في الخلافات، ولا سلاحًا يُرمى به شريك أو أب أو مدير بناءً على رواية طرف واحد؛ كما أنه ليس بطاقة إعفاء تُلغي المسؤولية الأخلاقية أو القانونية تلقائيًا.\n\nويُخطئ الناس كثيرًا حين يخلطون بين تفسير السلوك وتبريره: فالتفسير يبحث في العوامل النفسية أو التنموية أو البيئية التي قد تساعد المختص على فهم كيف تكوّن نمط معين وكيف يُعالج، أما التبرير فيُضفي مشروعيةً على الأذى ويُضيّع حق المتضرر في الأمان والإنصاف. وكذلك فإن السلوك المؤذي وحده لا يثبت وجود اضطراب شخصية؛ فالأذى قد ينشأ عن اختيارات أنانية واعية أو ضغط عارض أو تعلّم اجتماعي سيئ أو تعاطي مواد أو اضطرابات أخرى تحتاج فحصًا طبيًا ونفسيًا مستقلًا.',
        bodyEn:
          'This entire book rests on a foundational ethical rule: harmful behavior can be firmly rejected, clear boundaries can be set for safety, and people can be held accountable for their actions without diagnosing, humiliating, or dehumanizing them. Clinical diagnoses are neither weapons for settling personal scores nor verdicts passed on a spouse, parent, or manager from a one-sided account; equally, a diagnosis does not automatically erase moral or legal responsibility.\n\nPeople frequently confuse explaining behavior with excusing it. Explanation examines psychological, developmental, or contextual factors so qualified clinicians can understand how a pattern took hold and how change might be supported. Justification legitimizes harm and strips away the injured party’s right to safety and fairness. Nor does harmful conduct alone prove a personality disorder: harm may arise from deliberate selfish choices, situational strain, learned habits, substance effects, or unrelated medical and psychiatric conditions.',
        citationIds: ['REF-I-001', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'assessment_care_and_recovery',
        headingAr: 'التقييم المهني وإمكانات التحسّن وحدود التثقيف',
        headingEn: 'Specialist Assessment, Change Potential, and Scope of Psychoeducation',
        epistemicTag: 'P',
        bodyAr:
          'لا يتم تشخيص اضطراب الشخصية باستبيان سريع على الإنترنت، ولا بمقاطع قصيرة تسرُد علامات عامة؛ بل يتطلب مقابلة سريرية متأنية يجريها طبيب نفسي أو أخصائي نفسي سريري مؤهل، تشمل التاريخ النمائي والأسري، واستبعاد الأسباب الطبية والعصبية وتأثير المواد واضطرابات المزاج والقلق والصدمة التي قد تُنتج أعراضًا مشابهة. ولذلك تكتفي هذه الموسوعة بالتثقيف النفسي المنضبط، دون تقديم تشخيصات فردية أو قوائم فحص ذاتية.\n\nوقد ساد سابقًا تصورٌ متشائم يزعم أن اضطرابات الشخصية قدرٌ جامد لا يتغير. غير أن البحوث الطولية الحديثة تشير إلى صورة أكثر توازنًا وواقعية: كثير من الأنماط تتراجع حدّتها بمرور الوقت، وبعض التدخلات النفسية المنظمة القائمة على الأدلة تُسهم في تطوير مهارات تنظيم الانفعال والوعي الذاتي وبناء علاقات أكثر أمانًا، دون إطلاق وعود علاجية مطلقة أو افتراض مسار واحد للجميع. وتبقى الاستشارة الطبية ضرورية عند وجود أعراض متداخلة قد تستدعي تقييمًا دوائيًا فرديًا يشرف عليه الطبيب وحده دون ذكر جرعات أو توصيات بإيقاف العلاج هنا.',
        bodyEn:
          'Personality disorders cannot be diagnosed through online quizzes or short videos listing vague signs. Proper diagnosis requires a patient clinical interview conducted by a psychiatrist or licensed clinical psychologist, examining developmental and family history while ruling out medical, neurological, substance-related, mood, anxiety, and trauma conditions that can mimic enduring traits. Accordingly, this encyclopedia offers disciplined psychoeducation only—never individual diagnoses or self-test checklists.\n\nAn older pessimistic stereotype claimed personality disorders are rigidly permanent. Longitudinal research paints a more nuanced and realistic picture: symptom intensity often softens over time, and structured evidence-based psychotherapies help many individuals strengthen emotion regulation, self-reflection, and healthier relational boundaries—without promising universal cures or implying one single cause or trajectory. Medical consultation remains important when overlapping symptoms warrant an individualized psychiatric plan managed exclusively by a physician, with zero medication dosages or adjustment advice presented here.',
        bulletsAr: [
          'مثال توضيحي عام: شخص يمر بضغط عمل خانق ويفقد أعصابه مرتين خلال أسبوع ثم يعتذر ويعود لتوازنه المعتاد في بيته وصداقاته؛ هذا إرهاق ظرفي لا اضطراب شخصية، بينما يسأل المختص عن أنماط متكررة ممتدة لسنوات عبر عدة مجالات حياة.',
          'دور الأسرة المتزن: يجمع بين التفهم الإنساني وحفظ الحدود الآمنة، فلا ينجرّ إلى إهانة المتألم أو تشخيصه، ولا يُضحّي بسلامة الآخرين بدعوى الصبر أو تبرير الأذى.',
        ],
        bulletsEn: [
          'Illustrative example: an employee under intense deadline pressure snaps twice in one week, apologizes, and otherwise maintains steady warmth at home and with friends; that reflects situational strain rather than a personality disorder, whereas clinicians evaluate rigid patterns persisting over years across domains.',
          'Balanced family posture: pairs humane understanding with clear protective boundaries—neither shaming or diagnosing a struggling relative nor sacrificing others’ safety to excuse harm.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-008'],
      },
      {
        key: 'heritage_and_pillars',
        headingAr: 'المنظور الإسلامي الرصين والأركان الأخلاقية الثلاثة',
        headingEn: 'Disciplined Islamic Perspective and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'فرّق التراث التربوي الإسلامي — كما يظهر في كتابات ابن مسكويه في «تهذيب الأخلاق» — بين الطبع والاستعداد الأولي وبين العادات والملَكات التي تنمو بالتجربة والتكرار، مما يفتح أملًا واقعيًا في تهذيب السلوك دون إسقاط مصطلحات الطب النفسي الحديث على النصوص القديمة أو اعتبار المصاب باضطراب نفسي ضعيف الإيمان أو فاسد الخُلق تلقائيًا. ولا يجوز استخدام مفاهيم دينية وأخلاقية مثل النفاق أو الكبر أو الحسد أو الوسوسة الشيطانية بوصفها تشخيصات نفسية بديلة عن التقييم المهني.\n\nوفي ميزان الموسوعة تتفاعل الأركان الثلاثة بتكامل عملي: الزهد يحرّر القلب من شهوة التصنيف المتعالي والأحكام الاجتماعية الجاهزة فلا نقيس قيمة الإنسان بصورة نمطية؛ والفروسية تقتضي الإنصاف والصدق والشجاعة الأخلاقية في الاعتراف بالخطأ ورفض الظلم ووضع الحدود باحترام؛ والرحمة ترى المعاناة الإنسانية خلف السلوك المتعثر دون أن تُلغي حق المتضررين في الحماية والأمان.',
        bodyEn:
          'Classical Islamic ethical literature—such as Ibn Miskawayh’s Tahdhib al-Akhlaq—distinguished initial temperament from habits formed through repetition, inspiring realistic hope in gradual character growth without projecting modern clinical manuals onto heritage texts or labeling someone with a mental disorder as weak in faith or morally corrupt. Religious and moral concepts such as hypocrisy, arrogance, envy, or spiritual whispers must never serve as substitute psychological diagnoses.\n\nWithin the encyclopedia’s compass, the three pillars act together concretely: zuhd frees the heart from arrogant labeling and enslavement to social reputation; chivalry demands fairness, honesty, moral courage to admit wrongdoing, and respectful boundary-setting; and mercy recognizes human suffering behind rigid struggles without compromising anyone’s right to protection and safety.',
        citationIds: ['REF-T-003', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«أي شخص عنيد أو حساس أو صعب المراس مصاب باضطراب شخصية»: غير صحيح؛ اختلاف الطباع وأساليب التواصل طبيعي ولا يرقى إلى الاضطراب إلا عند توافر نمط جامد ممتد عبر سياقات متعددة يسبّب معاناة أو قصورًا وظيفيًا يُقيّمه المختص.',
      '«اضطراب الشخصية يعني أن الإنسان شرير أو غير قابل للتحسن أو مصدر خطر دائم»: وصمة غير علمية؛ لا يرتبط التشخيص تلقائيًا بالعنف أو انعدام المشاعر، وتُظهر الأدلة إمكانية تحسن التكيف وجودة الحياة بالدعم والعلاج المناسبين.',
      '«وجود اضطراب نفسي يعفي صاحبه من المحاسبة على الأذى»: خطأ أخلاقي وقانوني؛ تفسير السلوك لا يبرره، وللمتضرر حق كامل في الأمان والحدود والإنصاف.',
    ],
    misconceptionsEn: [
      '"Anyone stubborn, sensitive, or difficult has a personality disorder": false; diverse temperaments and communication styles are normal unless an enduring, cross-context inflexible pattern causes meaningful distress or impairment assessed professionally.',
      '"A personality disorder means someone is evil, unchangeable, or automatically dangerous": unscientific stigma; diagnoses do not equate automatically to violence or lack of feeling, and evidence shows meaningful improvement is possible with appropriate support.',
      '"Having a disorder excuses hurting others": ethically and legally incorrect; explaining behavior never justifies harm, and injured parties keep a full right to safety, boundaries, and accountability.',
    ],
    faqsAr: [
      {
        q: 'هل يمكنني الحكم على شريكي أو أحد أقاربي بأنه مصاب باضطراب شخصية بعد خلاف متكرر؟',
        a: 'لا. الخلافات العائلية والزوجية لا تصلح أداةً لتشخيص أحد، ولا يجوز إطلاق أوصاف سريرية اعتمادًا على رواية طرف واحد. ويمكنك التركيز على وصف السلوك المؤثر فيك ووضع حدود واضحة أو طلب إرشاد أسري أو تقييم مهني متخصص عند الحاجة.',
      },
      {
        q: 'هل تكفي الرغبة الشخصية والإرادة لتغيير أنماط الشخصية الجامدة؟',
        a: 'الرغبة والوعي خطوتان ثمينتان، غير أن الأنماط المترسخة منذ سنوات قد ترتبط بآليات دفاعية وتعلّم عاطفي عميق تجعل الدعم النفسي المتخصص والبيئة الآمنة عاملَين مساعدَين أساسيين لتغيير مستدام.',
      },
    ],
    faqsEn: [
      {
        q: 'Can I conclude a partner or relative has a personality disorder after repeated arguments?',
        a: 'No. Family or marital conflicts cannot diagnose another person, and clinical labels should never rest on one-sided accounts. Focus instead on concrete behaviors affecting safety and respect, clear boundaries, and qualified relational or clinical support when needed.',
      },
      {
        q: 'Is willpower alone enough to shift long-standing rigid personality patterns?',
        a: 'Willingness and insight matter greatly, yet patterns rehearsed for years often involve deeply learned coping reflexes where structured professional therapy and a supportive, boundary-respecting environment meaningfully assist sustainable change.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-006', 'REF-P-008', 'REF-T-003', 'REF-I-001'],
  },

  'M05.B04.C01.S01.A02': {
    articleId: 'M05.B04.C01.S01.A02',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-036', 'WRK-038', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والعشرين (بحث موسوعي): يعرض كيف تنظم التصنيفات الطبية المعاصرة اضطرابات الشخصية (المجموعات الفئوية الثلاث والنموذج البديل البُعدي مقابل نموذج الشدة والسمات)، مع منع استخدام المصطلحات السريرية كأوصاف شعبية للشتم أو القوائم الذاتية.',
    editorialNoteEn:
      'Phase 21 authoring (encyclopedic research): explains how contemporary diagnostic frameworks organize personality disorders (three categorical clusters and alternative dimensional perspective vs. severity-and-trait-domain modeling), firmly rejecting pop-psychology weaponized labels and self-diagnosis checklists.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, psychological, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة لتدقيق أوصاف الفئات الثلاث والتحول البُعدي بين الدليلين التشخيصيين الدوليين',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review verifying cluster descriptions and the dimensional shift across both international manuals',
    ],
    sections: [
      {
        key: 'two_medical_frameworks',
        headingAr: 'كيف تنظم التصنيفات الطبية المعاصرة أنماط الشخصية؟',
        headingEn: 'How Contemporary Medical Manuals Organize Personality Patterns',
        epistemicTag: 'P',
        bodyAr:
          'لا توجد خريطة جامدة واحدة تُجمع عليها المدارس العلمية كافة لتقسيم أنماط اضطرابات الشخصية؛ بل تطورت أدوات التصنيف عبر عقود من البحث لتُسهّل التواصل المهني بين الأطباء والباحثين وتُحسّن اختيار الرعاية. ويعتمد المجتمع الطبي العالمي اليوم مرجعين رئيسيين يقدّمان زاويتين متكاملتين:\n\nيتبع الدليل التشخيصي والإحصائي للاضطرابات النفسية (الطبعة الخامسة المعدَّلة نصيًا) في متنه الأساسي منهجًا فئويًا يُجمّع عشر فئات في ثلاث مجموعات وصفية كبرى تيسّر الدراسة، إلى جانب إدراج نموذج بديل بُعدي قيد الاستخدام البحثي والسريري المتخصص. في حين اتجه التصنيف الدولي للأمراض (الإصدار الحادي عشر) الصادر عن منظمة الصحة العالمية إلى تحوّل منهجي مهم يستعيض عن القوالب الفئوية المنفصلة بنموذج بُعدي يقيس أولًا درجة الشدة العامة للخلل الوظيفي (خفيف أو متوسط أو شديد)، ثم يصف السمات البارزة التي تُسهم في الصعوبة.',
        bodyEn:
          'No single rigid grid commands unanimous finality across clinical science; diagnostic systems evolved over decades to sharpen professional communication and guide appropriate care. Today two major reference manuals offer complementary views:\n\nThe Diagnostic and Statistical Manual of Mental Disorders (fifth edition, text revision) retains in its main section a categorical framework grouping ten diagnoses into three broad descriptive clusters, while also offering an alternative dimensional model used in research and specialized practice. By contrast, the World Health Organization’s International Classification of Diseases (eleventh revision) adopts a major methodological shift—replacing rigid separate labels with a dimensional system that first assesses overall severity of functional impairment (mild, moderate, or severe) and then specifies prominent trait qualifiers contributing to the difficulty.',
        bulletsAr: [
          'المجموعة الأولى (الأنماط الغريبة أو المنعزلة): تجمع أنماطًا يغلب عليها الارتياب الشديد أو الانفصال الاجتماعي العميق أو الغرابة في التصور والتفكير، وهي أوصاف سريرية لا تعني بالضرورة انقطاع الصلة بالواقع أو خطرًا على الآخرين.',
          'المجموعة الثانية (الأنماط الانفعالية أو المتقلبة أو المندفعة): تضم أنماطًا تتأثر فيها تنظيمات الانفعال أو صورة الذات أو تقدير حدود الآخرين أو الاندفاع السلوكي؛ وتحتاج فهمًا دقيقًا لأنها أكثر المسميات تعرضًا لإساءة الاستخدام الشعبي.',
          'المجموعة الثالثة (الأنماط القلقة أو الخائفة): تشمل أنماطًا يتصدر فيها القلق الشديد من الرفض أو الاعتماد المفرط أو السعي الجامد للكمال والتحكم خوفًا من الخطأ.',
          'نموذج السمات البُعدية في التصنيف الدولي: ينظر إلى شدة الأداء النفسي والعلائقي مع سمات مثل الانفعالية السلبية أو الانعزال أو الاندفاع أو ضعف التبادل الاجتماعي أو التصلب، مما يحدّ من التداخل المربك بين الفئات المتجاورة.',
        ],
        bulletsEn: [
          'Cluster A (odd or detached patterns): groups patterns marked by pervasive distrust, deep social detachment, or unusual perceptions and thinking—clinical descriptors that do not automatically signify psychosis or danger.',
          'Cluster B (emotional, erratic, or impulsive patterns): covers patterns involving intense emotion dysregulation, unstable self-image, impulse control challenges, or impaired empathy boundaries—requiring special caution because these terms are most frequently abused in popular speech.',
          'Cluster C (anxious or fearful patterns): includes patterns dominated by intense fear of rejection, excessive dependency, or rigid perfectionism aimed at averting error and uncertainty.',
          'Dimensional trait model in the international classification: evaluates overall severity of interpersonal and self-functioning alongside trait domains such as negative affectivity, detachment, dissociality, disinhibition, and anankastia, reducing confusing overlap between discrete boxes.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'against_weaponized_labels',
        headingAr: 'خطورة القوالب الشعبية واستخدام المسميات كسلاح',
        headingEn: 'The Harm of Pop-Psychology Labels and Weaponized Diagnoses',
        epistemicTag: 'P',
        bodyAr:
          'مع انتشار المحتوى السريع على الشبكات الاجتماعية شاعت عبارات مثل «نرجسي» و«حدّي» و«معادٍ للمجتمع» بوصفها شتائم مبطنة أو تفسيرات جاهزة لكل خلاف عاطفي أو وظيفي. ويفقد المصطلح العلمي بهذا الابتذال معناه الدقيق ويُلحق ضررًا مزدوجًا: فهو يَظلم أشخاصًا قد يعانون من ضغوط عادية أو أنانية قابلة للمعالجة الأخلاقية دون اضطراب، كما يَزيد وصمة المرضى الفعليين ويصرفهم عن طلب المساعدة المتخصصة.\n\nوتؤكد فلسفة العلم ومناهج البحث السلوكي أن الفئة التصنيفية أداة وصفية تقريبية تساعد على تنظيم الفرضيات العلاجية وليست «جوهرًا ثابتًا» يُختزل فيه الإنسان كله. لذلك يرفض الخطاب المهني تشخيص أي شخص عبر الشاشة أو من خلال وصف طرف واحد غاضب، كما يرفض تقديم قوائم مختصرة توحي بأن توافر ثلاث أو أربع علامات يعني الإصابة الفعلية؛ فالعلاقة بين الأعراض متداخلة، وكثير من العلامات تظهر بصورة عابرة لدى أغلب البشر في ظروف الضغط والحزن والإرهاق.',
        bodyEn:
          'With rapid social-media content, words like "narcissist," "borderline," and "antisocial" have turned into disguised insults or instant explanations for every romantic or workplace clash. This popular misuse strips clinical language of precision and causes double harm: it unfairly stigmatizes ordinary people whose conflicts stem from stress, immaturity, or addressable selfishness, while intensifying shame that drives genuinely struggling patients away from care.\n\nPhilosophy of science and behavioral research methodology emphasize that diagnostic categories are working descriptive tools guiding clinical hypotheses—not fixed essences capturing a whole human being. Ethical practice therefore rejects diagnosing people through screens or via one angry party’s narrative, and refuses simplified checklists implying that matching three or four traits proves a disorder. Symptoms overlap extensively across diagnoses, and many appear temporarily in ordinary people under stress, grief, or exhaustion.',
        citationIds: ['REF-P-006', 'REF-P-009', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'differential_and_cultural_humility',
        headingAr: 'التداخل السريري والتواضع الثقافي وحدود التشخيص',
        headingEn: 'Clinical Overlap, Cultural Humility, and Diagnostic Boundaries',
        epistemicTag: 'P',
        bodyAr:
          'تشير المراجعات السريرية إلى أن تداخل الأنماط يشكّل القاعدة لا الاستثناء؛ فالشخص الذي يواجه صعوبات شديدة في العلاقات وتنظيم الانفعال قد يستوفي في الوقت نفسه علامات متداخلة مع القلق المزمن أو الاكتئاب أو آثار الصدمات المركبة أو صعوبات نمائية وعصبية لم تُكتشف سابقًا. ولهذا يدعو العلاج النفسي التكاملي المعاصر إلى النظر الشامل في السياق الأسري والثقافي والبيئي والروحي للشخص قبل إطلاق أي وصف سريري جامد.\n\nوعمليًا، لا ينبغي أن ينتهي فهم الفروق بين التصنيفات الطبية إلى هوس بالأسماء أو مطاردة للتسميات؛ بل إلى إجابة عملية أهدأ: ما نوع المعاناة الفعلية التي يعيشها الإنسان؟ وما أثرها في سلامته وعلاقاته؟ وهل يحتاج إلى تقييم طبي أو نفسي متخصص أو حماية حدودية آمنة أو دعم أسري منظم؟',
        bodyEn:
          'Clinical reviews show that overlapping features are the rule rather than the exception. Someone struggling severely with relationships and emotional regulation may simultaneously exhibit signs overlapping with chronic anxiety, depression, complex trauma, or previously unrecognized neurodevelopmental conditions. Contemporary integrative clinical models therefore call for examining family, cultural, environmental, and meaning-making contexts before affixing any rigid label.\n\nPractically, understanding differences among medical taxonomies should never spiral into label-hunting. It serves quieter, more helpful questions: what real distress is the person experiencing, how does it affect safety and relationships, and what kind of assessment, protective boundary, or structured care would genuinely help?',
        bulletsAr: [
          'تمييز مهم: استخدام كلمة «نرجسية» في الحديث العام لوصف غرور أو أنانية أخلاقية يختلف جذريًا عن اضطراب الشخصية النرجسية الذي يُشخّصه المختص بمعايير صارمة واستمرارية عبر عدة سياقات.',
          'تمييز آخر: الحساسية العاطفية أو التقلّب أثناء أزمة عاطفية أو بعد صدمة لا يكفي أبدًا للحكم بوجود نمط سريري ممتد في الشخصية.',
        ],
        bulletsEn: [
          'Key distinction: everyday talk of "narcissism" referring to vanity or selfishness differs fundamentally from clinical narcissistic personality disorder assessed by strict cross-situational criteria.',
          'Further distinction: emotional sensitivity or reactivity during a crisis or following trauma never by itself establishes an enduring personality disorder.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'pillars_in_classification',
        headingAr: 'التعامل الأخلاقي مع التصنيفات في ضوء الأركان الثلاثة',
        headingEn: 'Ethical Stewardship of Taxonomies Through the Three Pillars',
        epistemicTag: 'I',
        bodyAr:
          'تقتضي أمانة الكلمة عند عرض التصنيفات الطبية حضور الزهد والفروسية والرحمة بصورة عملية: فالزهد يكبح رغبة الأنا في التسلط المعرفي وإطلاق الأحكام الفوقية على الناس بأسماء علمية مستعارة؛ والفروسية توجب الصدق مع الحدود العلمية والإنصاف في رفض التشهير أو التشخيص عن بُعد؛ والرحمة تُذكّر القارئ بأن كل تصنيف إنما وُضع لخدمة إنسان يتألم وتخفيف معاناته دون أن يُبرّر إيذاءه أو إيذاء غيره.',
        bodyEn:
          'Stewarding diagnostic taxonomies honestly calls for all three pillars in action: zuhd restrains the ego’s appetite for superiority and armchair labeling under borrowed scientific jargon; chivalry demands epistemic honesty and fairness in rejecting defamation or remote diagnosing; and mercy reminds readers that classifications exist to serve suffering people and guide care—never to dehumanize anyone or excuse harm.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«كل مصطلح في الدليل الطبي يمكن استخدامه لوصف شخص مزعج في العمل أو الأسرة»: خطأ فادح يُحوّل أدوات الرعاية إلى وسائل تشهير ووصم ويحرم الجميع من الوضوح والإنصاف.',
      '«التصنيفات الطبية قوالب نهائية متفق عليها تمامًا لا تتغير»: غير صحيح؛ التحول البُعدي الحديث في التصنيف الدولي دليل حيّ على أنها أدوات وصفية تتطور مع تراكم الأدلة البحثية.',
      '«إذا انطبقت عليّ ثلاث نقاط من مقال عام فأنا مصاب باضطراب شخصية»: استنتاج غير علمي؛ كثير من الصفات تظهر مؤقتًا في حالات التعب أو الحزن أو الضغط ولا يشخّصها إلا مختص عبر تقييم شامل.',
    ],
    misconceptionsEn: [
      '"Any term in a diagnostic manual can be thrown at an annoying coworker or relative": a serious misuse turning tools of care into weapons of stigma and defamation.',
      '"Medical taxonomies are permanent, settled boxes that never change": inaccurate; the modern shift toward dimensional assessment demonstrates that diagnostic frameworks evolve with research evidence.',
      '"Matching three points from an online article means I have a personality disorder": unscientific; many traits emerge temporarily during fatigue, grief, or stress and require comprehensive specialist evaluation.',
    ],
    faqsAr: [
      {
        q: 'لماذا ابتعد التصنيف الدولي الحديث عن المسميات الفئوية المنفصلة لاضطرابات الشخصية؟',
        a: 'لأن الأبحاث أظهرت تداخلًا كبيرًا بين الفئات وتباينًا واضحًا في درجة الشدة؛ فقياس مستوى القصور الوظيفي أولًا ثم تحديد السمات البارزة يوفّر وصفًا أدق وأكثر عدالةً لاحتياجات العلاج مقارنةً بحصر المريض في مربع واحد.',
      },
      {
        q: 'كيف أتصرف إن وصفني أحدهم باسم اضطراب شخصية أثناء خلاف؟',
        a: 'حاول عدم الانجرار إلى جدال حول التسمية بوصفها سلاحًا، وركّز على مناقشة السلوك الفعلي والاحترام المتبادل والحدود. وإذا شعرت بقلق حقيقي على صحتك النفسية فالمسار الآمن هو استشارة مختص مؤهل يمنحك تقييمًا محايدًا لا حكمًا غاضبًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Why did the latest international classification move away from rigid separate personality labels?',
        a: 'Research demonstrated extensive overlap among categories and wide variation in severity. Rating overall functional impairment first and noting prominent trait domains captures clinical reality and treatment needs more accurately than forcing patients into a single box.',
      },
      {
        q: 'How should I respond if someone throws a personality-disorder label at me during an argument?',
        a: 'Avoid getting pulled into fighting over a weaponized label; steer back toward concrete behaviors, mutual respect, and boundaries. If you feel genuine concern about your well-being, consult a qualified professional for a neutral assessment rather than accepting an angry verdict.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-006', 'REF-P-008', 'REF-P-009', 'REF-I-001'],
  },

  'M05.B04.C01.S01.A03': {
    articleId: 'M05.B04.C01.S01.A03',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-034', 'WRK-035', 'WRK-031', 'WRK-018'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والعشرين (دراسة تحليلية): يقدّم تحليلًا متعدد الأبعاد لمفهوم الاندفاع (تفريقًا بين العفوية الصحية والاندفاع المسبّب للضرر والاضطراب السريري)، ويفحص الارتباطات المعرفية والعصبية والبيئية دون اختزال سببي أو تحويل «ذم الهوى» التراثي إلى تشخيص طبي.',
    editorialNoteEn:
      'Phase 21 authoring (analytical study): delivers a multidimensional analysis of impulsivity—distinguishing healthy spontaneity from impairing impulsivity and clinical disorders, examining cognitive, neural, and environmental correlates without single-cause reductionism or equating classical ethics texts with clinical diagnoses.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والعصبية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychological, neuroscientific, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وعصبية بشرية مستقلة لتدقيق أبعاد الاندفاع والفروق عن الحالات النمائية والمزاجية',
      'مطابقة طبعات وصفحات المراجع المصنفة قيد التحقق الجزئي (باندورا وابن الجوزي)',
    ],
    openVerificationItemsEn: [
      'Independent human psychological and neurocognitive review of impulsivity facets and overlaps with neurodevelopmental and mood conditions',
      'Manual print-edition and page check for partially verified references (Bandura and Ibn al-Jawzi)',
    ],
    sections: [
      {
        key: 'impulsivity_facets',
        headingAr: 'تعريف الاندفاع وتمييزه عن العفوية والحسم الطبيعي',
        headingEn: 'Defining Impulsivity vs. Healthy Spontaneity and Decisiveness',
        epistemicTag: 'P',
        bodyAr:
          'ليس الاندفاع سمةً بسيطةً واحدة، ولا هو مجرد «سرعة في الكلام» أو «حب للمغامرة». في علم النفس المعرفي وعلم الأعصاب السلوكي، يشير الاندفاع إلى ميل متكرر للاستجابة السريعة للمؤثرات الداخلية أو الخارجية دون تقدير كافٍ للعواقب القريبة والبعيدة على الذات أو الآخرين. أما العفوية الدافئة أو الحسم السريع في موقف طارئ أو المبادرة الشجاعة في عمل مدروس، فهي قدرات صحية ومثمرة لا تُعدّ خللًا.\n\nوتُبيّن أبحاث الوظائف التنفيذية أن للاندفاع وجوهًا متعددة قد يجتمع بعضها أو يفترق من شخص لآخر:',
        bodyEn:
          'Impulsivity is neither a single flat trait nor simply talking quickly or enjoying adventure. In cognitive psychology and behavioral neuroscience, it refers to a recurring tendency to act rapidly on internal or external urges without adequately weighing short- and long-term consequences for oneself or others. By contrast, warm spontaneity, brisk decision-making in genuine emergencies, or thoughtful initiative are healthy strengths—not deficits.\n\nExecutive-function research shows impulsivity comprises distinct facets that may appear separately or together:',
        bulletsAr: [
          'الاستعجال الانفعالي: صعوبة التوقف عند شدة الغضب أو الضيق أو حتى الفرح العارم قبل التفوّه بكلمات أو اتخاذ قرارات يندم عليها الإنسان لاحقًا.',
          'ضعف كبح الاستجابة: تعثّر قدرة الجهاز التنفيذي في إيقاف فعل أوشك على البدء رغم توفر إشارة واضحة بضرورة التمهل.',
          'انخفاض المثابرة أو تفضيل المكافأة الفورية: صعوبة تأجيل الإشباع السريع مقابل هدف أكبر وأبطأ، أو ترك المهمة فور ظهور الملل أو العائق.',
          'تفاوت الأسباب والتداخلات: قد يشتد الاندفاع بسبب قلة النوم أو الضغط المزمن أو بيئة تفتقر إلى النماذج الهادئة، كما قد يظهر عرضًا متداخلًا في اضطرابات نمائية أو مزاجية أو سلوكية أو تعاطي مواد، دون أن يعني وجوده تلقائيًا اضطراب شخصية.',
        ],
        bulletsEn: [
          'Emotional urgency: difficulty pausing amid intense anger, distress, or even surging excitement before speaking or acting in ways regretted later.',
          'Weak response inhibition: strained executive capacity to halt an action already underway even when clear cues signal the need to stop.',
          'Low persistence and delay discounting: trouble deferring instant gratification for larger long-term goals, or abandoning tasks quickly once boredom or friction sets in.',
          'Multiple correlates and overlaps: impulsivity may intensify with sleep deprivation, chronic stress, or environments lacking calm modeling, and may appear inside neurodevelopmental, mood, behavioral, or substance-related conditions—never automatically signifying a personality disorder.',
        ],
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'learning_context_and_accountability',
        headingAr: 'التعلّم الاجتماعي وتفسير الاندفاع دون إسقاط المسؤولية',
        headingEn: 'Social Learning, Explanation, and Accountability',
        epistemicTag: 'P',
        bodyAr:
          'توضح النظرية المعرفية الاجتماعية أن التنظيم الذاتي مهارة تتطور بالتفاعل مع البيئة والقدوات والتجارب؛ فالشخص الذي نشأ في محيط سريع الانفعال لا يتعلم التوقف والتأمل بالسهولة التي ينشأ عليها من تدرب على الحوار وتقبّل الانتظار. ومع ذلك لا تقدّم الأبحاث الارتباط البيئي أو العصبي بوصفه حتميةً تُلغي الإرادة؛ فوجود ميل اندفاعي يفسّر صعوبة الكبح في اللحظة، لكنه لا يُبرّر إيذاء الآخرين أو إنفاق مال الأسرة بتهور أو خرق حدود الاحترام.\n\nوتظهر قيمة هذا التمييز في الممارسة اليومية: فالمحيط المتزن يتجنّب تحويل كل زلّة إلى وصمة أخلاقية نهائية، لكنه في الوقت نفسه يُرتّب على التصرفات نتائج واضحة ومنصفة تحفظ سلامة الجميع وتُشجّع على تعلّم بدائل عملية أهدأ. ومتى صار الاندفاع مزمنًا ومسبّبًا لخسائر متكررة أو خطر على السلامة الشخصية أو سلامة الآخرين، تصبح استشارة الطبيب النفسي أو الأخصائي المؤهل خطوة مسؤولة لبحث العوامل الطبية والنفسية الكامنة.',
        bodyEn:
          'Social cognitive theory highlights that self-regulation grows through environments, modeling, and practice: someone raised amid reactive urgency faces steeper learning curves than someone coached in dialogue and patient waiting. Still, empirical findings treat biological and environmental correlates as influences rather than absolute fate. An impulsive tendency helps explain why braking feels harder in the moment—it does not excuse hurting others, recklessly depleting family finances, or violating respect boundaries.\n\nThis balance matters daily: healthy communities avoid reducing every slip to a permanent moral verdict while maintaining clear, fair consequences that protect safety and foster calmer alternatives. Whenever impulsivity turns chronic and triggers repeated harm or risk to personal or public safety, consulting a psychiatrist or licensed psychologist becomes a responsible step to evaluate underlying medical or psychological factors.',
        citationIds: ['REF-P-017', 'REF-P-004', 'REF-P-005'],
      },
      {
        key: 'deliberation_heritage_and_practice',
        headingAr: 'مهارات التمهّل والتوازن الأخلاقي وحدود التراث',
        headingEn: 'Safe Pauses, Ethical Balance, and Boundaries of Heritage',
        epistemicTag: 'I',
        bodyAr:
          'عُني التراث الأخلاقي الإسلامي بضبط الهوى والتروّي قبل الإقدام — ومن أمثلته مؤلفات ابن الجوزي مثل «ذم الهوى» — وتقرأ الموسوعة هذه النصوص في موضعها الأخلاقي والتربوي لا بوصفها بديلًا عن الفحص الطبي أو النفسي؛ فليست كل صعوبة عصبية أو انفعالية في كبح الاستجابة معصيةً متعمدة. غير أن التحلي بمساحة التوقف بين المثير والاستجابة يجمع بين الحكمة التربوية والمهارة المعرفية الحديثة.\n\nوفي ضوء أركان الموسوعة: يعين الزهد على كبح الاستعجال خلف اللذات العابرة والمظاهر الفورية؛ وتتجلى الفروسية في ملك النفس عند الاستفزاز والاعتراف الصادق بعد الخطأ وتحمّل تبعاته؛ وتحفظ الرحمة كرامة من يجاهد ميلًا اندفاعيًا دون التسامح مع الإيذاء.',
        bodyEn:
          'Classical Islamic ethics devoted deep attention to curbing impulsive caprice and practicing deliberation—illustrated by works such as Ibn al-Jawzi’s Dhamm al-Hawa. This encyclopedia reads such texts strictly within their moral and educational scope rather than as substitutes for medical or psychological evaluation, since neurocognitive inhibition difficulties are not automatically deliberate sin. Yet cultivating a pause between trigger and response unites timeless wisdom with modern cognitive skill.\n\nThrough the encyclopedia’s pillars, zuhd loosens the grip of chasing instant gratification and status; chivalry shows in steadiness under provocation and owning mistakes honestly; and mercy upholds the dignity of those wrestling with impulsivity without tolerating harm.',
        bulletsAr: [
          'تطبيق عملي آمن: قاعدة التمهّل البسيطة عند ارتفاع التوتر — تأجيل إرسال الرسائل الحادة أو اتخاذ القرارات المالية الكبرى لمدة أربع وعشرين ساعة مع استشارة شخص حكيم وموثوق.',
          'تطبيق وقائي: تنظيم النوم وتقليل المحفزات المستمرة ومعرفة المواقف التي يسبق فيها الانفعال التفكير (مثل الجوع الشديد أو الإجهاد المتراكم).',
        ],
        bulletsEn: [
          'Safe practical habit: build a cooling-off pause when tension spikes—delaying heated messages or major financial commitments for twenty-four hours and checking in with a calm trusted voice.',
          'Preventive anchor: protect steady sleep, reduce constant overstimulation, and map predictable triggers such as severe fatigue or accumulated pressure.',
        ],
        citationIds: ['REF-T-015', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«كل شخص اندفاعي مصاب باضطراب شخصية أو فرط حركة»: غير صحيح؛ الاندفاع سمة متدرجة قد ترتبط بظروف مؤقتة أو عادات متعلَّمة أو حالات أخرى مختلفة لا يُحسم تشخيصها إلا مهنيًا.',
      '«العفوية والجرأة المحسوبة هما نفس الاندفاع»: خلط شائع؛ العفوية تنسجم مع الأمان والقيم، أما الاندفاع المضر فيتجاهل العواقب ويكرر الندم والأذى.',
    ],
    misconceptionsEn: [
      '"Anyone impulsive automatically has a personality disorder or attention disorder": inaccurate; impulsivity sits on a spectrum shaped by temporary states, habits, or varied conditions requiring formal assessment.',
      '"Spontaneity and thoughtful boldness equal impulsivity": a common confusion; spontaneity honors safety and values, whereas harmful impulsivity disregards consequences and breeds repeated regret.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن تقليل الاندفاع اليومي دون انتظار أزمة كبيرة؟',
        a: 'نعم؛ البدء بعادات عملية مثل التمهل المخطط قبل الرد، وتحسين النوم، ومراجعة المواقف التي يتكرر فيها الندم مع مختص أو مرشد موثوق يُسهم في تقوية مسافة التفكير قبل الفعل.',
      },
    ],
    faqsEn: [
      {
        q: 'Can everyday impulsivity be managed before a major crisis occurs?',
        a: 'Yes. Practicing planned pauses before responding, protecting sleep, and reviewing recurring regret patterns with a trusted counselor or clinician strengthens space for reflection before action.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-P-017', 'REF-T-015', 'REF-I-001'],
  },

  'M05.B04.C01.S01.A04': {
    articleId: 'M05.B04.C01.S01.A04',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-035', 'WRK-031', 'WRK-041', 'WRK-006'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والعشرين (بحث موسوعي): يفصل بدقة بين الغضب كشعور والحزم الصحي والعدوان كسلوك مؤذٍ والاضطراب السريري، ويرفض ربط اضطرابات الشخصية تلقائيًا بالعنف، ويحمي حق المتضررين في الأمان والحدود مع توجيه عاجل للطوارئ المحلية عند الخطر الوشيك.',
    editorialNoteEn:
      'Phase 21 authoring (encyclopedic research): sharply distinguishes anger (emotion), healthy assertiveness (boundaries), aggression (harmful conduct), and clinical disorder; rejects stereotyping personality disorders as inherently violent; prioritizes victim safety and urgent local emergency escalation when imminent danger exists.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والشرعية والطارئة واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, psychological, scriptural, crisis, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة نفسية وطارئة وشرعية بشرية مستقلة لضبط رسائل الأمان في حالات الخطر الوشيك والتمييز بين التهدئة الآمنة والمساءلة',
      'مطابقة طبعات وصفحات المراجع المصنفة قيد التحقق الجزئي (صحيح البخاري والرازي وباندورا)',
    ],
    openVerificationItemsEn: [
      'Independent human psychological, crisis-safety, and scriptural review of imminent-danger messaging and de-escalation vs. accountability',
      'Manual print-edition and page check for partially verified references (Sahih al-Bukhari, al-Razi, and Bandura)',
    ],
    sections: [
      {
        key: 'anger_assertiveness_aggression',
        headingAr: 'الفروق الجوهرية بين الغضب والحزم الصحي والعدوان والاضطراب',
        headingEn: 'Core Distinctions: Anger, Assertiveness, Aggression, and Disorder',
        epistemicTag: 'P',
        bodyAr:
          'يتداخل الغضب والعدوان في الحديث اليومي رغم اختلافهما العلمي والأخلاقي الكامل: الغضب انفعال بشري طبيعي قد ينبّه الإنسان إلى ظلم أو تجاوز أو تعب، ويمكن التعبير عنه بسلامة واتزان. أما الحزم الصحي فهو وضع حدٍّ واضح ومحترم لحفظ الكرامة دون إذلال الطرف الآخر أو إيذائه. وأما العدوان فهو سلوك مقصود أو خارج عن الضبط يسبّب ضررًا جسديًا أو لفظيًا أو معنويًا أو اجتماعيًا للنفس أو للآخرين أو للممتلكات.\n\nولا يعني وقوع سلوك عدواني تلقائيًا أن الفاعل مصاب باضطراب شخصية، كما لا يجوز علميًا ولا أخلاقيًا ربط اضطرابات الشخصية تلقائيًا بالعنف أو الخطر؛ فأكثر المصابين بالصعوبات النفسية ليسوا عنيفين، وكثير من أعمال الأذى والعدوان تصدر عن أناس لا يعانون من اضطراب نفسي سريري بل عن اختيارات مؤذية أو ثقافة تطبيع مع القسوة.',
        bodyEn:
          'Everyday speech blurs anger and aggression despite their clear scientific and ethical difference. Anger is a natural human emotion signaling perceived injustice, threat, or exhaustion, and it can be expressed safely. Healthy assertiveness sets firm, respectful boundaries to protect dignity without humiliating or harming anyone. Aggression, however, is behavior—verbal, physical, relational, or destructive—that inflicts harm on people or property.\n\nAggressive conduct does not automatically mean the actor has a personality disorder, nor is it scientifically or ethically valid to equate personality disorders automatically with violence or danger. Most people living with mental health challenges are not violent, and substantial harm stems from people with no clinical disorder acting out of deliberate hostility or normalized cruelty.',
        bulletsAr: [
          'عدوان لفظي أو علائقي: الإهانة، والتهديد، والتشهير، والتقليل المتكرر من قيمة الآخر، أو الإقصاء المتعمد بقصد الإيلام.',
          'عدوان جسدي أو مادي: الاعتداء المباشر أو الإتلاف أو الترويع؛ وهو سلوك خطير لا يُقابَل بالتبرير النفسي بل بالحماية والمساءلة.',
          'عدوان انفعالي مقابل عدوان مخطط: يندلع الأول غالبًا في ذروة استثارة حادة وشعور بالتهديد، بينما يُستخدم الثاني بهدوء بارد كوسيلة للسيطرة أو نيل مصلحة؛ وكلاهما لا يُعفي من المسؤولية.',
        ],
        bulletsEn: [
          'Verbal or relational aggression: insults, threats, defamation, persistent belittling, or deliberate exclusion intended to wound.',
          'Physical or material aggression: direct assault, intimidation, or property destruction—serious conduct met with safety protection and accountability rather than psychological excuses.',
          'Reactive vs. instrumental aggression: the first erupts under heightened arousal and perceived threat, whereas the second is deployed coolly to dominate or gain advantage; neither removes responsibility.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-017'],
      },
      {
        key: 'factors_and_non_excuse',
        headingAr: 'العوامل المتشابكة خلف العدوان وحدود التفسير',
        headingEn: 'Multifactorial Influences Behind Aggression and Limits of Explanation',
        epistemicTag: 'P',
        bodyAr:
          'يتشكل العدوان ضمن شبكة عوامل متداخلة لا سبب واحد لها: فقد أظهرت أبحاث التعلّم الاجتماعي دور مشاهدة العنف وتطبيعه ومكافأته في ترسيخ السلوك العدائي، بينما تلقي علوم الأعصاب المعرفية الضوء على أثر الإجهاد الشديد واضطرابات النوم وتأثير الكحول والمواد والألم المزمن وبعض الحالات الطبية أو العصبية في إضعاف كبح الانفعال. وقد يتقاطع العدوان المتكرر مع صعوبات في تنظيم الانفعال أو اضطرابات سلوكية أو مزاجية تحتاج تقييمًا متخصصًا.\n\nغير أن وجود هذه العوامل لا يحوّل العنف إلى قضاء محتوم ولا يضع اللوم على الضحية أبدًا. فالقاعدة الصلبة أن التفسير العلمي يسعى لمنع تكرار الأذى وتحسين العلاج، لا إلى إسقاط المساءلة الأخلاقية أو القانونية أو إقناع المتضرر بتحمّل الإساءة بحجة «ظروف الطرف الآخر» أو «حالته النفسية».',
        bodyEn:
          'Aggression arises from interacting influences rather than a single cause. Social-learning research highlights how witnessing, normalizing, or rewarding violence entrenches hostile behavior, while cognitive neuroscience examines how severe stress, sleep loss, alcohol or substances, chronic pain, and certain medical or neurological conditions weaken behavioral braking. Recurring aggression may also overlap with emotion-regulation difficulties, behavioral disorders, or mood conditions requiring specialist evaluation.\n\nYet none of these factors turns violence into inevitable destiny—nor ever shifts blame onto victims. Scientific explanation exists to interrupt harm and inform care, never to cancel moral or legal accountability or pressure an injured person into enduring abuse because of the other party’s "condition" or "hardships."',
        citationIds: ['REF-P-017', 'REF-P-005', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'safety_deescalation_and_emergency',
        headingAr: 'أولوية السلامة والحدود والتدخل الطارئ',
        headingEn: 'Prioritizing Safety, Boundaries, and Emergency Response',
        epistemicTag: 'P',
        bodyAr:
          'لا توجد نصيحة واحدة تصلح لكل المواقف المتوترة؛ ففي الخلافات العادية غير الخطرة قد تنفع تهدئة النبرة وتأجيل النقاش حتى تنخفض حرارة الانفعال، بينما لا تصلح المواجهة المستفزة ولا التجاهل السلبي الممتد ولا التنازل المذل في مواقف الاعتداء المتكرر. وتكون الأولوية المطلقة عند وجود تهديد جسدي أو عنف وشيك أو خطر على النفس أو الآخرين هي الابتعاد الفوري إلى مكان آمن والتواصل مع خدمات الطوارئ المحلية والجهات المختصة بحماية السلامة، مع الاستعانة برعاية طبية ونفسية مهنية بعد تأمين الوضع.\n\nوتؤكد معايير التواصل الآمن المعتمدة دوليًا (منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار في تحديث ٢٠٢٣) أن طلب الحماية العاجلة في الأزمات الخطرة عمل مسؤول وشجاع يحفظ الأرواح، ولا يُعالج الخطر الوشيك بالتعتيم أو المحاولات الفردية المحفوفة بالمجازفة.',
        bodyEn:
          'No single tactic fits every tense encounter. In ordinary, non-dangerous disagreements, lowering voice volume and pausing the conversation until arousal cools may work well; by contrast, escalating confrontation, passive silence, or self-erasing appeasement are unsafe amid recurring abuse. Whenever physical threat, imminent violence, or danger to oneself or others is present, the absolute priority is moving immediately to safety and contacting local emergency services and protective authorities—seeking clinical follow-up once safety is secured.\n\nInternationally aligned safe-messaging guidance (World Health Organization and International Association for Suicide Prevention, 2023 update) affirms that seeking urgent protection during acute danger is a responsible, life-saving action; imminent risk must never be met with secrecy or hazardous solo handling.',
        citationIds: ['REF-E-002', 'REF-P-002'],
      },
      {
        key: 'sunnah_heritage_and_pillars',
        headingAr: 'ضبط الغضب في الهدي الأخلاقي والأركان الثلاثة',
        headingEn: 'Restraining Anger in Ethical Heritage and the Three Pillars',
        epistemicTag: 'T',
        bodyAr:
          'تُرسّخ السنة النبوية — كما يروي صحيح البخاري في كتاب الأدب — أن القوة الحقيقية هي ملك النفس عند الغضب لا الغلبة بالبطش، كما تناول أبو بكر الرازي في «الطب الروحاني» خطورة الانقياد للهيجان الغضبي على العقل والعلاقات، مع قراءة هذه الموارد التراثية في إطارها الأخلاقي لا كتشخيصات طبية. ولا يجوز أبدًا استغلال أحاديث الحلم والعفو لإلزام ضحية العنف بالصمت أو البقاء في خطر.\n\nوهكذا تلتقي أركان الموسوعة: الزهد يحرّر القلب من شهوة السيطرة والانتصار للنفس؛ والفروسية تقرن الشجاعة بكفّ الأذى عن الضعفاء ونصرة المظلوم ووضع حدود عادلة؛ والرحمة تحفظ الأرواح والكرامة فترفض القسوة والوصم معًا.',
        bodyEn:
          'Prophetic guidance recorded in Sahih al-Bukhari (Book of Manners) defines true strength as mastering oneself in anger rather than overpowering others, and Abu Bakr al-Razi warned in Spiritual Medicine about the toll of unchecked rage on judgment and relationships—read here within their moral framework rather than as clinical diagnoses. Texts praising patience and forgiveness must never be weaponized to silence victims or trap anyone in danger.\n\nHere the three pillars unite clearly: zuhd releases the heart from dominating others or avenging the ego; chivalry couples courage with restraint, protecting the vulnerable and upholding fair boundaries; and mercy safeguards both life and dignity—rejecting cruelty and stigma alike.',
        citationIds: ['REF-S-001', 'REF-T-012', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الغضب نفسه حرام أو مرض نفسي»: غير دقيق؛ الغضب شعور طبيعي قد ينبّه إلى ظلم، إنما الخلل والأذى في فقدان الضبط وتحويله إلى عدوان وترويع.',
      '«اضطرابات الشخصية تعني حتمًا أن الشخص عنيف وخطير»: وصمة خاطئة علميًا؛ أغلب أصحاب الصعوبات النفسية ليسوا خطرين على غيرهم.',
      '«العفو الديني يعني الصمت على الأذى وعدم طلب الحماية»: فهم مشوّه؛ حفظ النفس والكرامة ومنع الظلم أصل أخلاقي مقدّم على مجاملة المعتدي.',
    ],
    misconceptionsEn: [
      '"Anger itself is a mental disorder or moral failure": inaccurate; anger is a natural emotion alerting us to perceived harm or injustice—injury arises when it turns into uncontrolled aggression or intimidation.',
      '"Personality disorders automatically mean someone is violent and dangerous": false stigma; most people living with psychiatric challenges are not dangerous to others.',
      '"Forgiveness requires staying silent inside ongoing harm": a distorted reading; protecting life, dignity, and preventing abuse are foundational ethical obligations.',
    ],
    faqsAr: [
      {
        q: 'ما الذي أفعله إذا شعرت بأن نوبة غضب قد تخرج عن سيطرتي أو تتطور إلى أذى؟',
        a: 'انسحب فورًا بهدوء من المكان المتوتر لإعطاء نفسك مسافة أمان جسدية وزمنية، واستعن بشخص موثوق أو بخط الطوارئ المحلي إذا كان هناك خطر وشيك، ثم ابحث عن دعم مهني متخصص لتدريب مهارات التهدئة وفهم مسببات الاستثارة.',
      },
    ],
    faqsEn: [
      {
        q: 'What should I do if anger feels close to spiraling into harm?',
        a: 'Step away calmly from the tense space immediately to create physical and emotional distance. Contact a trusted support person or local emergency services if danger is imminent, then pursue specialist care to strengthen regulation skills and understand triggers.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-017', 'REF-E-002', 'REF-S-001', 'REF-T-012', 'REF-I-001'],
  },

  'M05.B04.C01.S01.A05': {
    articleId: 'M05.B04.C01.S01.A05',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-031', 'WRK-032', 'WRK-008'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والعشرين (بحث موسوعي): يعرض مظلة الاضطرابات السلوكية وضبط الدوافع عبر المراحل العمرية، مفرّقًا بين الشقاوة والسلوك العارض والاضطراب السريري، وموضّحًا أدوار الأسرة والمدرسة والمختصين دون وصم الأطفال أو تبرير الأذى.',
    editorialNoteEn:
      'Phase 21 authoring (encyclopedic research): surveys behavioral and impulse-control disorders across developmental stages—separating ordinary misbehavior and situational reactions from persistent clinical patterns, detailing family, school, and multidisciplinary roles without labeling children "bad" or excusing harm.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والتربوية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, psychological, educational, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وتربوية بشرية مستقلة لتدقيق الفروق العمرية بين السلوك النمائي الطبيعي والاضطرابات السلوكية السريرية',
      'مطابقة طبعات وصفحات المراجع المصنفة قيد التحقق الجزئي (بولبي وباندورا وابن مسكويه)',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric and educational review of developmental norms vs. clinical behavioral disorders',
      'Manual print-edition and page check for partially verified references (Bowlby, Bandura, and Ibn Miskawayh)',
    ],
    sections: [
      {
        key: 'misbehavior_vs_behavioral_disorder',
        headingAr: 'المفهوم العلمي: بين السلوك المزعج والاضطراب السلوكي',
        headingEn: 'Scientific Scope: Ordinary Misbehavior vs. Behavioral Disorder',
        epistemicTag: 'P',
        bodyAr:
          'يتعثر كل طفل ومراهق وراشد أحيانًا في الالتزام بالقواعد أو يُظهر عنادًا أو عصبيةً في فترات الانتقال والنمو والضغط. غير أن التصنيفات الطبية المعاصرة — مثل الدليل التشخيصي والإحصائي والتصنيف الدولي للأمراض — تضع فواصل واضحة قبل استخدام وصف «اضطراب سلوكي» أو اضطرابات ضبط الدوافع والسلوك الفوضوي.\n\nفالمختص ينظر في شدة السلوك وتكراره واستمراره عدة أشهر أو أكثر، وفي خروجه الواضح عن المتوقع من الفئة العمرية والثقافية، وفي مدى تسبّبه بمعاناة ملموسة أو تعطل فعلي في البيت والمدرسة والعمل والعلاقات. ولذلك لا يصح وسم طفل كثير الحركة أو مراهق يختبر الحدود بأنه «صاحب اضطراب سلوكي» من موقف منفرد أو شكوى مدرسية عابرة.',
        bodyEn:
          'Every child, adolescent, and adult occasionally pushes rules, acts stubbornly, or loses composure during transitions, growth, or stress. Contemporary medical manuals—including both major international classifications—establish clear thresholds before applying the term "behavioral disorder" or disruptive/impulse-control diagnosis.\n\nClinicians evaluate frequency, intensity, duration over months or longer, marked departure from developmental and cultural norms, and clear impairment across home, school, work, or relationships. Labeling an energetic child or boundary-testing teenager with a clinical disorder after one episode or an isolated school note is scientifically improper.',
        bulletsAr: [
          'العوامل المتداخلة المحتملة: تتراكم عوامل بيئية وعلائقية وتعليمية وعصبية — مثل أمان التعلق المبكر، والنماذج الأسرية، والصعوبات التعليمية غير المكتشفة، وقلة النوم، أو آثار الصدمات — بوصفها روابط محتملة لا سببًا وحيدًا حتميًا.',
          'التفريق عن حالات أخرى: قد تشبه الصعوبة السلوكية في ظاهرها أعراض القلق أو الاكتئاب أو آثار الصدمة أو صعوبات الانتباه والتعلّم أو مشاكل السمع والنوم، مما يجعل الفحص الشامل ضرورةً قبل أي تصنيف.',
        ],
        bulletsEn: [
          'Interacting potential influences: environmental, relational, educational, and neural factors—including early attachment safety, family modeling, unrecognized learning differences, sleep deficit, or trauma—act as probabilistic influences rather than a single inevitable cause.',
          'Differential overlap: outward behavioral challenges can mirror anxiety, depression, trauma reactions, attention or learning differences, or even hearing and sleep problems—making comprehensive evaluation vital before any label.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-001', 'REF-P-017'],
      },
      {
        key: 'family_school_multidisciplinary_care',
        headingAr: 'التدخلات القائمة على الأدلة وتكامل البيت والمدرسة والمختص',
        headingEn: 'Evidence-Based Interventions and Home-School-Clinician Collaboration',
        epistemicTag: 'P',
        bodyAr:
          'لا توجد وصفة سحرية واحدة تعالج جميع الصعوبات السلوكية؛ بل تُشير الأدبيات العلمية إلى فاعلية الخطط المركّبة التي تبدأ بفهم وظيفة السلوك لا الاكتفاء بعقابه. وفي حالات الأطفال والمراهقين تبرز برامج دعم مهارات الوالدية القائمة على الوضوح والاتساق والدفء، والتدخلات المعرفية السلوكية، والتعاون المنظم مع المدرسة لتوفير بيئة واضحة القواعد ومُشجّعة على البدائل الإيجابية.\n\nويمتاز الدور المهني السليم بالتعاون بين الأخصائي النفسي والطبيب النفسي والتربوي عند الحاجة، دون وصف أدوية أو جرعات هنا أو توجيه أي أسرة لتعديل خطة طبية ذاتيًا. كما يُحذّر التثقيف النفسي من أسلوبين متطرفين: القسوة والإذلال والعقاب البدني الذي يفاقم العدوان والخوف، والتساهل المطلق الذي يُعطل الشعور بالمسؤولية ويُعرّض الآخرين للضرر.',
        bodyEn:
          'No single magic fix addresses all behavioral difficulties. Research consistently favors structured, layered plans that begin by understanding what function a behavior serves rather than merely punishing it. For children and adolescents, strong evidence supports parent-management programs grounded in warmth and consistency, cognitive-behavioral skill building, and coordinated school routines reinforcing clear rules and positive alternatives.\n\nSound care unites psychologists, psychiatrists (when medical assessment is indicated), and educators—with zero medication dosages or self-adjustment advice offered here. Balanced psychoeducation also guards against two extremes: harsh humiliation or physical punishment that amplifies fear and defiance, and unchecked permissiveness that erodes accountability and endangers others.',
        bulletsAr: [
          'مثال توضيحي عام: طالب يكرّر إثارة الفوضى في حصة بعينها، فتكشف المراجعة المهنية لاحقًا أنه يعاني من صعوبة قراءة غير مكتشفة ويفضّل التظاهر بالتمرد على الشعور بالإحراج أمام زملائه؛ معالجة الأصل التعليمي تُقلّص السلوك جذريًا.',
          'قاعدة الإنصاف: نحترم كرامة الفرد ونستكشف حاجاته ومسبّباته، لكننا نُبقي قواعد الأمان والحدود العادلة لحماية الزملاء والأسرة والمجتمع.',
        ],
        bulletsEn: [
          'Illustrative example: a student repeatedly disrupts one specific class; careful review later uncovers an unrecognized reading difficulty, where acting defiant felt safer than looking embarrassed before peers—addressing the learning barrier eases the behavior markedly.',
          'Principle of fairness: honor dignity and investigate underlying needs, while preserving clear safety rules and fair boundaries protecting peers, family, and community.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-006', 'REF-P-008'],
      },
      {
        key: 'accountability_and_social_impact',
        headingAr: 'المسؤولية الاجتماعية وعدم وصم الشخص بالخلل الأخلاقي',
        headingEn: 'Social Impact, Accountability, and Avoiding Permanent Moral Labels',
        epistemicTag: 'I',
        bodyAr:
          'حين تتفاقم الصعوبات السلوكية دون تدخل مبكر قد تترك آثارًا ممتدة على التحصيل الدراسي والصداقات واستقرار الأسرة وفرص العمل. ومع ذلك يضرّ المجتمع بنفسه حين يختصر إنسانًا — ولا سيما طفلًا أو يافعًا — في وصف «سيئ» أو «فاسد» أو «خطر لا يُرجى صلاحه». فالسلوك فعلٌ قابل للتقييم والمحاسبة والتعديل، وليس جوهرًا أبديًا يختم على قيمة الإنسان.',
        bodyEn:
          'When persistent behavioral challenges go unaddressed, they can ripple across schooling, friendships, family stability, and later employment. Yet communities harm themselves when they reduce a person—especially a child or youth—to a fixed verdict such as "bad," "corrupt," or "beyond hope." Behavior is conduct that can be evaluated, held accountable, and redirected—not an eternal essence sealing a person’s worth.',
        citationIds: ['REF-I-001', 'REF-E-001'],
      },
      {
        key: 'character_education_and_pillars',
        headingAr: 'البناء التربوي التراثي والأركان الأخلاقية الثلاثة',
        headingEn: 'Character Cultivation Heritage and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'يرى ابن مسكويه في «تهذيب الأخلاق» أن العادات تنمو بالتدرج والصحبة الحسنة والقدوة الملموسة، وتتناغم هذه الرؤية التربوية — دون خلطها بالتشخيص السريري الحديث — مع أهمية البيئة الصالحة والوضوح التربوي. وتُضبط الممارسة بأركان الموسوعة: الزهد يُحرّر المربي من استعجال السمعة والانبهار بالطاعة الظاهرة الشكلية؛ والفروسية تقتضي العدل والوضوح وشجاعة الإصلاح بدل التستر أو الإذلال؛ والرحمة تجعل التقويم طريقًا للبناء وحفظ الأمان لا للثأر.',
        bodyEn:
          'Ibn Miskawayh argued in Tahdhib al-Akhlaq that habits grow steadily through practice, wise companionship, and tangible modeling—an educational insight harmonized here without conflating it with modern psychiatric diagnosis. All three pillars guide practice: zuhd frees caregivers from obsessing over outward reputation or superficial obedience; chivalry demands fairness, clarity, and courage to repair harm rather than conceal or humiliate; and mercy keeps correction oriented toward growth and safety rather than retaliation.',
        citationIds: ['REF-T-003', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«كل اضطراب سلوكي سببه فشل الوالدين في التربية»: تبسيط ظالم؛ تسهم عوامل بيولوجية وعصبية وتعليمية واجتماعية متعددة بجانب دور البيئة الأسرية.',
      '«القسوة والصراخ هما الحل الأسرع لضبط السلوك»: خطأ تربوي؛ القسوة قد تُسكِت السلوك لحظيًا بدافع الخوف لكنها تُضعف الأمان والثقة وتزيد العناد أو العدوان على المدى الأبعد.',
    ],
    misconceptionsEn: [
      '"Every behavioral disorder stems purely from bad parenting": unfair oversimplification; biological, neural, learning, and broader social factors interact with home environment.',
      '"Harshness and shouting fix disruptive behavior fastest": counterproductive; intimidation may suppress conduct momentarily through fear while eroding safety and increasing long-term defiance or aggression.',
    ],
    faqsAr: [
      {
        q: 'متى تطلب الأسرة تقييمًا مهنيًا لسلوك طفل أو مراهق؟',
        a: 'عندما يستمر السلوك المؤذي أو المعطِّل لعدة أشهر عبر أكثر من بيئة، أو يُسبّب أذىً للنفس أو الآخرين، أو يصحبه تراجع دراسي أو عزلة واضحة لا تتحسن بالدعم التربوي المعتاد.',
      },
    ],
    faqsEn: [
      {
        q: 'When should a family seek professional evaluation for a child’s or teen’s behavior?',
        a: 'When harmful or disruptive patterns persist over several months across more than one setting, involve harm to self or others, or accompany clear academic decline or withdrawal unresponsive to steady everyday support.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-006', 'REF-P-008', 'REF-P-017', 'REF-E-001', 'REF-T-003', 'REF-I-001'],
  },

  'M05.B04.C01.S01.A06': {
    articleId: 'M05.B04.C01.S01.A06',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-030', 'WRK-032', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الحادية والعشرين (دراسة تحليلية): يشرح صعوبات تنظيم الانفعال بوصفها بُعدًا عابرًا للتشخيصات وليس عيبًا أخلاقيًا أو تشخيصًا منفردًا، مع تفريق التنظيم عن القمع والتبلد، وضوابط الرعاية الداعمة ورسائل الأمان للأزمات وإيذاء النفس دون وصفات ذاتية.',
    editorialNoteEn:
      'Phase 21 authoring (analytical study): explains emotion dysregulation as a transdiagnostic difficulty rather than a moral flaw or standalone diagnosis, separating regulation from suppression or numbness, outlining evidence-based care boundaries, supportive family posture, and crisis-safety messaging without DIY prescriptions.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والطارئة والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, psychological, crisis, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وطارئة بشرية مستقلة لضبط وصف التدخلات القائمة على الأدلة ورسائل الأمان عند خطر إيذاء النفس',
      'مطابقة طبعات وصفحات المراجع المصنفة قيد التحقق الجزئي (آرون بيك وبولبي ومدارج السالكين)',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric and crisis-safety review of evidence-based therapy descriptions and self-harm safety guidance',
      'Manual print-edition and page check for partially verified references (Aaron Beck, Bowlby, and Madarij al-Salikin)',
    ],
    sections: [
      {
        key: 'regulation_vs_suppression_dysregulation',
        headingAr: 'ما المقصود بتنظيم الانفعال؟ وما الفرق بين التنظيم والقمع والاضطراب؟',
        headingEn: 'Emotion Regulation vs. Suppression, Numbness, and Dysregulation',
        epistemicTag: 'P',
        bodyAr:
          'لا يعني تنظيم الانفعال أن يصبح الإنسان باردًا بلا مشاعر أو أن يبتلع ألمه صامتًا حتى ينفجر؛ فالشعور بالحزن أو الغضب أو الخوف جزء أصيل من اليقظة الإنسانية. التنظيم الصحي هو القدرة المرنة على ملاحظة الانفعال وفهم رسالته، وتهدئة شدته بأساليب آمنة لا تُدمّر الذات أو العلاقات، واختيار استجابة متسقة مع القيم والموقف.\n\nأما صعوبات تنظيم الانفعال فتبرز حين تصبح الموجة العاطفية أسرع وأقسى من قدرة الشخص المتاحة على احتوائها، فتطول مدة عودته إلى الهدوء، أو يندفع إلى استجابات مُكلِفة مثل الانسحاب القاسي أو الانفجار اللفظي أو سلوكيات مؤذية تُخفف التوتر لحظيًا وتفاقمه لاحقًا. وهذه الصعوبة بُعد عابر للتشخيصات يظهر بدرجات متباينة في ظروف الضغط المزمن، واضطرابات القلق والمزاج، والصدمات، وبعض الحالات النمائية، وبعض أنماط اضطرابات الشخصية؛ فلا تصلح وحدها لتشخيص اضطراب بعينه.',
        bodyEn:
          'Emotion regulation never means turning cold, robotic, or silently swallowing pain until it bursts. Grief, anger, and fear belong intrinsically to human awareness. Healthy regulation is the flexible capacity to notice an emotion, interpret what it signals, soothe its intensity safely without harming oneself or others, and choose a response aligned with values and context.\n\nEmotion dysregulation emerges when an emotional wave surges faster and harder than a person’s currently accessible coping tools can hold—prolonging the return to baseline or triggering costly escapes such as harsh shutdowns, verbal outbursts, or harmful coping behaviors that dull pain momentarily while worsening it later. Importantly, dysregulation is a transdiagnostic dimension seen across chronic stress, anxiety and mood disorders, trauma, certain neurodevelopmental conditions, and some personality patterns; by itself it does not diagnose one specific disorder.',
        bulletsAr: [
          'الانفعال الطبيعي المتألم: يرتبط بسبب مفهوم، ويمكن استعادة الاتزان فيه تدريجيًا بالحوار أو الراحة أو الدعم المعتاد.',
          'القمع والتبلّد: كبت ظاهري ينفصل فيه الإنسان عن مشاعره أو يتظاهر بالقوة المطلقة بينما يتراكم الاستنزاف الداخلي.',
          'صعوبة التنظيم المؤثرة وظيفيًا: حساسية انفعالية حادة، واشتعال سريع، وبطء في التهدئة، مع تضرّر العلاقات أو العمل أو الأمان الشخصي على نحو متكرر.',
        ],
        bulletsEn: [
          'Healthy painful emotion: connects to recognizable circumstances and eases gradually through rest, reflection, or ordinary support.',
          'Suppression and numbness: outward masking that disconnects a person from feeling while inner strain quietly accumulates.',
          'Clinically impairing dysregulation: intense emotional sensitivity, rapid escalation, slow return to baseline, and recurring disruption to relationships, work, or personal safety.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-E-001'],
      },
      {
        key: 'evidence_based_skills_and_crisis_safety',
        headingAr: 'طرق الرعاية المبنية على الأدلة وسلامة الأزمات الحادة',
        headingEn: 'Evidence-Based Care Pathways and Acute Crisis Safety',
        epistemicTag: 'P',
        bodyAr:
          'تستفيد صعوبات تنظيم الانفعال المعتبرة من أطر علاجية نفسية منظمة يشرف عليها مختصون مؤهلون — ومنها الأساليب المعرفية السلوكية والعلاج السلوكي الجدلي والتدخلات المراعية للصدمة والتعلق — حيث تُدرَّب مهارات الوعي بالجسد والانفعال، وتهدئة الاستثارة الفسيولوجية، واحتمال الضيق دون إيذاء، وتحسين التواصل وحدود العلاقات. وتشرح الموسوعة هذه المبادئ للتثقيف فقط، دون تقديم جلسات علاج ذاتي أو توصيف أدوية أو جرعات أو وعود شفاء مضمونة.\n\nوفي اللحظات التي تتضخم فيها المشاعر لدرجة ظهور أفكار بإيذاء النفس أو فقدان الشعور بالأمان، تتقدم رسالة السلامة المعتمدة دوليًا (منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار لعام ٢٠٢٣): عدم البقاء وحيدًا، والتواصل الفوري مع شخص بالغ موثوق أو خدمات الطوارئ المحلية، وتأجيل أي قرار خطير حتى يتم تأمين الرعاية المهنية العاجلة، دون الخوض في أي تفاصيل أو وسائل لإيذاء النفس.',
        bodyEn:
          'Significant emotion dysregulation responds well for many individuals to structured psychotherapies led by qualified clinicians—including cognitive-behavioral frameworks, dialectical behavior therapy, and trauma- and attachment-informed care. Such care builds somatic and emotional awareness, physiological calming skills, distress tolerance without self-harm, and healthier interpersonal boundaries. This encyclopedia outlines those principles strictly for psychoeducation, offering zero DIY therapy plans, medication dosages, or guaranteed cure claims.\n\nWhenever distress escalates into thoughts of self-harm or loss of safety, internationally aligned crisis guidance (World Health Organization and International Association for Suicide Prevention, 2023 update) takes immediate priority: do not stay alone, reach out right away to a trusted person or local emergency services, and seek urgent professional support—without any mention of methods or details of self-harm.',
        citationIds: ['REF-P-003', 'REF-P-008', 'REF-E-002', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'family_balance_and_pillars',
        headingAr: 'دور المحيط الداعم والمنظور التراثي والأركان الثلاثة',
        headingEn: 'Balanced Support Networks, Heritage Reflection, and the Three Pillars',
        epistemicTag: 'I',
        bodyAr:
          'تحتاج الأسرة مع من يواجه صعوبات انفعالية إلى توازن دقيق بين التعاطف والحدود: الاعتراف بصدق بأن الألم حقيقي دون استخفاف («أنت تبالغ»)، مع رفض واضح وهادئ للسلوك المؤذي دون إهانة أو تهديد أو تحوّل أحد أفراد الأسرة إلى معالج نفسي بديل. وقد قدّم ابن قيم الجوزية في «مدارج السالكين» تأملات رقيقة في تدرّج القلب وترويض خواطره — تُقرأ تاريخيًا وروحيًا دون مساواتها بالعلاج الطبي أو جعل الإيمان مقياسًا لقوة التحمل العاطفي.\n\nوفي هذا الباب تجتمع أركان الزاهد: الزهد يُحرّر الإنسان من مطالبة نفسه أو غيره بالثبات الخارق المثالي؛ والفروسية تمنح شجاعة الاعتراف بالضغط وطلب العون ووضع حدود منصفة؛ والرحمة تُبقي الباب مفتوحًا أمام الرعاية والكرامة والأمان للجميع.',
        bodyEn:
          'Families supporting someone through intense dysregulation walk a thoughtful line combining empathy with boundaries: acknowledging that emotional pain is real rather than dismissing it ("you are exaggerating"), while calmly declining harmful behavior without shaming, threatening, or stepping into the role of an untrained therapist. Classical reflection such as Ibn al-Qayyim’s Madarij al-Salikin explored the heart’s gradual steadiness—read spiritually and historically rather than substituted for clinical care or used to grade faith by emotional endurance.\n\nHere all three pillars converge: zuhd relieves the demand for superhuman perfection; chivalry supplies the courage to name strain, seek help, and hold fair boundaries; and mercy keeps care, dignity, and safety open for everyone.',
        citationIds: ['REF-T-008', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«القوي هو من لا يشعر ولا يبكي أبدًا»: تصور خاطئ يؤدي إلى الكبت والاحتراق؛ التنظيم الصحي يعترف بالشعور ويُحسن توجيهه لا دفنه.',
      '«صعوبة تنظيم الانفعال دليل قاطع على اضطراب شخصية واحد معين»: غير صحيح؛ هي بُعد عابر للتشخيصات يرتبط بالتوتر والصدمة والقلق والمزاج والنماء أيضًا.',
    ],
    misconceptionsEn: [
      '"Strong people never feel shaken or cry": a damaging myth feeding suppression and burnout; healthy regulation recognizes feeling and guides it wisely rather than burying it.',
      '"Emotion dysregulation proves one specific personality disorder": false; it is a transdiagnostic difficulty occurring across stress, trauma, anxiety, mood, and neurodevelopmental conditions as well.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي عبارات التهدئة السريعة لمساعدة شخص في ذروة انفعال شديد؟',
        a: 'غالبًا لا تنفع المحاضرات أو اللوم أثناء الذروة؛ الأجدى خفض النبرة، ومنح مساحة هادئة وآمنة إذا لم يوجد خطر، والاعتراف بصعوبة اللحظة دون تبرير الأذى، مع اللجوء فورًا للطوارئ المحلية إذا ظهر أي خطر وشيك على السلامة.',
      },
    ],
    faqsEn: [
      {
        q: 'Do quick logical lectures calm someone at the peak of intense emotional overwhelm?',
        a: 'Lectures and criticism rarely help at peak arousal. Lowering tone, offering quiet safe space when no danger exists, and acknowledging distress without excusing harm work far better—while contacting local emergency services immediately whenever imminent safety risk arises.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-P-008', 'REF-E-001', 'REF-E-002', 'REF-T-008', 'REF-I-001'],
  },
};
