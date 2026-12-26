import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 22 — Volume V, Book 5 (M05.B05): الاضطرابات النمائية والعصبية
 * (Neurodevelopmental & Cognitive Disorders) — Single Book Only
 *
 * All 6 immutable topics from the live M05 structure (exact match with M05_AUTHORING_PLAN):
 *   Chapter 1 (C01.S01 — مباحث الاضطرابات النمائية والعصبية):
 *     - M05.B05.C01.S01.A01 — التوحد (Autism Spectrum) [Encyclopedic Research]
 *     - M05.B05.C01.S01.A02 — اضطراب فرط الحركة وتشتت الانتباه (ADHD) [Encyclopedic Research]
 *     - M05.B05.C01.S01.A03 — صعوبات التعلم (Specific Learning Disorders) [Analytical Study]
 *     - M05.B05.C01.S01.A04 — الاضطرابات المعرفية (Cognitive Disorders) [Encyclopedic Research]
 *     - M05.B05.C01.S01.A05 — الاضطرابات المرتبطة بالتقدم في العمر (Age-Related Disorders) [Analytical Study]
 *   Chapter 2 (C02.S01 — مباحث الفروق بين الاضطرابات النفسية والعصبية والنمائية):
 *     - M05.B05.C02.S01.A01 — الفروق بين الاضطرابات النفسية والعصبية والنمائية (Distinguishing Psychiatric, Neurological & Neurodevelopmental Conditions) [Encyclopedic Research]
 *
 * Scientific, neurodevelopmental, anti-stigma & editorial invariants strictly enforced:
 *   - Uses approved bulletsAr / bulletsEn field names only.
 *   - Pure Arabic prose (Arabic-Indic numerals, zero Latin letters/acronyms, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic characters, zero raw IDs/epistemic tags).
 *   - Upholds fixed human dignity independent of ability, independence, verbal speech, or grades.
 *   - Never blames parents, parenting style, or lack of faith for neurodevelopmental/neurological conditions.
 *   - Never promises cures, promotes coercive masking, or endorses unproven commercial remedies.
 *   - Zero medication dosages, zero self-adjustment advice, zero DIY diagnosis checklists.
 *   - Urgent local emergency warnings for acute neurological red flags without hazardous medical instructions.
 *   - Faith/prayer/ruqyah treated as optional supportive meaning, never a substitute for medical/rehabilitative care.
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M05_B05: Record<string, FullArticleContent> = {
  'M05.B05.C01.S01.A01': {
    articleId: 'M05.B05.C01.S01.A01',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-035', 'WRK-036', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والعشرين (بحث موسوعي): يعرض طيف التوحد بوصفه تنوعًا نمائيًا عصبيًا واسع الاحتياجات والقدرات لا مرضًا واحدًا متطابقًا، مع رفض لوم الوالدين أو إجبار المصاب على إخفاء اختلافاته، ورفض الوعود التجارية أو العلاجات غير المثبتة، وصون كرامة الأطفال والبالغين.',
    editorialNoteEn:
      'Phase 22 authoring (encyclopedic research): presents the autism spectrum as a wide neurodevelopmental variation with diverse strengths and support needs rather than one uniform illness, rejecting parent-blaming, coercive masking, cure promises, and unproven commercial claims while honoring child and adult dignity.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والتربوية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychological, educational, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نمائية ونفسية بشرية مستقلة لضبط مستويات الدعم والفروق عن التأخر اللغوي والقلق الاجتماعي',
      'مطابقة طبعات وصفحات المرجع المصنَّف قيد التحقق الجزئي (بولبي)',
    ],
    openVerificationItemsEn: [
      'Independent human developmental-medical and psychological review of support levels and differentials from language delay and social anxiety',
      'Manual print-edition and page check for partially verified reference (Bowlby)',
    ],
    sections: [
      {
        key: 'spectrum_diversity',
        headingAr: 'مفهوم طيف التوحد وتنوّع القدرات والاحتياجات',
        headingEn: 'Understanding the Autism Spectrum and Its Diversity',
        epistemicTag: 'P',
        bodyAr:
          'يُصنَّف التوحد في الطب المعاصر ضمن الاضطرابات النمائية العصبية التي تظهر ملامحها المبكرة غالبًا في سنوات الطفولة الأولى، وقد لا تُكتشف لدى بعض الأفراد إلا في سن المدرسة أو البلوغ حين تتزايد المتطلبات الاجتماعية والمهنية. وتستخدم المراجع العلمية مصطلح «طيف التوحد» لأن صورة الحالة تتباين تباينًا واسعًا من إنسان لآخر؛ فليس التوحد قالبًا واحدًا متطابقًا في الأعراض أو القدرات أو مستوى الحاجة إلى الدعم.\n\nوتتجمع المحاور الوصفية الأساسية للتقييم المهني في مجالين متكاملين دون اختزال الإنسان في تشخيصه:',
        bodyEn:
          'Contemporary medicine classifies autism among neurodevelopmental conditions whose early signs commonly emerge in early childhood—though for some individuals recognition arrives only in school years or adulthood when social and workplace demands increase. Scientific manuals use the phrase "autism spectrum" because presentation varies dramatically from person to person; autism is never a single uniform template of traits, abilities, or support needs.\n\nProfessional assessment centers on two complementary descriptive domains without reducing a person to a label:',
        bulletsAr: [
          'اختلافات التواصل والتفاعل الاجتماعي: قد تظهر في أساليب استخدام الكلام أو التواصل غير اللفظي أو التواصل البصري أو فهم التلميحات الضمنية وبناء الصداقات؛ ولا تعكس قلة الكلام أو اختلاف النبرة انعدام المشاعر أو ضعف المودة أو سوء الأخلاق.',
          'الأنماط المتكررة والاهتمامات العميقة والحساسية الحسية: مثل تفضيل الروتين المتوقَّع، أو التعلّق الشغوف بموضوعات دقيقة، أو الحركات التنظيمية الذاتية، أو الحساسية المرتفعة أو المنخفضة للأصوات والأضواء والملمس والروائح.',
          'التباين في مستويات الدعم: يحتاج بعض الأفراد إلى دعم ميسَّر في التنظيم والتواصل الاجتماعي، بينما يحتاج آخرون إلى مساندة مكثفة ومستمرة في الحياة اليومية والتواصل البديل والمعزِّز.',
        ],
        bulletsEn: [
          'Differences in social communication and interaction: may involve alternative ways of using speech, gestures, eye contact, unspoken cues, or building friendships; quieter speech or differing tone never implies lack of emotion, affection, or character.',
          'Repetitive patterns, focused interests, and sensory differences: predictable routines, deep passions in specific subjects, self-regulating movements, or heightened or reduced sensitivity to sounds, lights, textures, or smells.',
          'Varying support needs: some individuals thrive with light accommodations in planning and social navigation, while others require substantial ongoing daily support and augmentative or alternative communication tools.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005'],
      },
      {
        key: 'differential_and_non_blame',
        headingAr: 'التمييز عن الحالات المشابهة وتبرئة الأسرة من اللوم',
        headingEn: 'Differentiating Overlapping Conditions and Ending Parent-Blame',
        epistemicTag: 'P',
        bodyAr:
          'يتطلب تشخيص التوحد تقييمًا متعدد التخصصات يستند إلى التاريخ النمائي والملاحظة السلوكية والفحص الطبي والسمعي، لأن سماتٍ قريبة في ظاهرها قد تتداخل مع التأخر اللغوي المعزول أو ضعف السمع أو القلق الاجتماعي أو فرط الحركة وتشتت الانتباه أو آثار الحرمان البيئي أو الصدمات المبكرة. ولا يصح أبدًا الجزم بالتوحد من خلال مقطع قصير أو قائمة سريعة على الإنترنت أو مجرد تفضيل الطفل للعب الفردي أحيانًا.\n\nوقد فنّدت البحوث العلمية القاطعة الخرافات المؤلمة التي ألقت باللوم على «برود الوالدين» أو «التربية»؛ فالأدلة تشير إلى دور معقد لعوامل جينية وعصبية نمائية مبكرة دون سبب وحيد بسيط. كما أن الوالدين لا يسبّبان التوحد، وليسا مسؤولين عن فرض نتيجة علاجية خارج سيطرتهما؛ بل هما شريكان يستحقان المساندة العلمية والنفسية، وتجنّب استنزافهما بالوعود التجارية غير المثبتة أو ادعاءات «الشفاء السريع».',
        bodyEn:
          'Accurate diagnosis requires multidisciplinary evaluation drawing on developmental history, structured observation, and medical and hearing checks, because outward similarities overlap with isolated language delay, hearing impairment, social anxiety, attention-deficit hyperactivity disorder, early deprivation, or trauma. Diagnosing autism from a brief video, an online checklist, or occasional solo play is scientifically invalid.\n\nDecades of research decisively refuted harmful myths blaming "cold parenting" or family upbringing. Evidence points to complex genetic and early neurodevelopmental influences rather than one simplistic cause. Parents do not cause autism and cannot be held responsible for producing outcomes beyond their control; they deserve grounded support and protection from exploitative commercial promises of quick cures.',
        citationIds: ['REF-P-006', 'REF-E-001', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'respectful_support_and_adult_dignity',
        headingAr: 'الدعم القائم على الاحترام وحقوق البالغين والتكيفات البيئية',
        headingEn: 'Respectful Support, Accommodations, and Adult Dignity',
        epistemicTag: 'P',
        bodyAr:
          'تركز الرعاية الحديثة الرصينة على دعم النمو والتواصل وجودة الحياة والاستقلالية المناسبة لقدرات كل فرد، لا على إجباره بأساليب قسرية أو مؤذية على إخفاء اختلافاته لتقليد الآخرين ظاهريًا؛ فإرغام الشخص على «التمويه القسري» يستنزف طاقته النفسية ويزيد خطر القلق والاحتراق. ويشمل الدعم الفعّال خدمات النطق واللغة ووسائل التواصل المعزِّز والبديل، والعلاج الوظيفي، وتعديل الإضاءة والضوضاء والتوقعات الحسية في المنزل والمدرسة ومكان العمل، والتنسيق التعليمي الفردي.\n\nويخطئ الخطاب العام حين يقتصر حديثه عن التوحد على الطفولة وكأن البالغين من ذوي الطيف غير موجودين؛ فللبالغين كامل الحق في التعليم الجامعي أو المهني، والعمل الملائم، والخصوصية، والمشاركة في القرارات التي تخص حياتهم وفق قدراتهم. وعند ترافُق قلق شديد أو اضطرابات نوم أو مشكلات صحية جسدية، تُناقَش الخيارات الطبية مع طبيب مختص ضمن خطة فردية، دون ذكر جرعات أو وصفات دوائية أو وعود شفاء هنا.',
        bodyEn:
          'Sound modern support builds communication, adaptive skills, and quality of life tailored to individual capacity—rather than coercing people through harsh tactics to suppress harmless differences merely to appear typical. Forced "masking" drains mental energy and heightens anxiety and exhaustion. Respectful care encompasses speech-language therapy, augmentative and alternative communication, occupational therapy, sensory-friendly lighting and acoustics across home, school, and workplace, and individualized educational planning.\n\nPublic discourse also errs when framing autism solely as a childhood topic. Autistic adults hold full rights to higher or vocational education, meaningful employment, privacy, and participation in life decisions suited to their abilities. When co-occurring anxiety, sleep challenges, or medical conditions arise, options belong in individualized care with qualified physicians—with zero dosages or cure claims offered here.',
        bulletsAr: [
          'مثال توضيحي عام: طالب يجد صعوبة في الضوضاء الشديدة في ساحة المدرسة، فيوفر له الفريق التربوي ركنًا هادئًا مؤقتًا وسماعات عازلة للصوت مع شرح تعليمات بصرية واضحة؛ ينخفض توتره وترتفع مشاركته دون إجبار أو إحراج.',
          'تمييز ضروري: التدخل المبكر يهدف إلى تيسير التواصل وتطوير المهارات وتعزيز الراحة لا إلى محو شخصية الإنسان أو فرض صورة نمطية واحدة عليه.',
        ],
        bulletsEn: [
          'Illustrative example: a student overwhelmed by hallway noise receives a quiet pause corner, noise-dampening headphones, and clear visual instructions; stress eases and classroom participation rises without coercion or shame.',
          'Essential distinction: early support nurtures communication, practical skills, and comfort—it never aims to erase a person’s identity or enforce one rigid mold.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'islamic_dignity_and_pillars',
        headingAr: 'الكرامة الإنسانية الثابتة والأركان الأخلاقية الثلاثة',
        headingEn: 'Fixed Human Dignity and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'تنطلق موسوعة الزاهد من قاعدة حاكمة ثابتة: كرامة الإنسان ثابتة، ولا تتوقف على قدراته أو إنجازه أو سرعة نطقه أو اختلافه عن الآخرين. ولا يُعدّ التوحد أو أي اختلاف نمائي علامةً على ضعف الإيمان أو عقوبةً إلهية أو تقصيرًا في التربية؛ وتظل الموارد الإيمانية والدعاء دعمًا اختياريًا يبعث السكينة للأسر لمن يرغب فيها، دون أن تكون بديلًا عن التقييم الطبي أو التأهيلي المتخصص.\n\nوتتجلى الأركان الثلاثة هنا بصورة حية: الزهد يُحرّرنا من قياس قيمة أطفالنا أو الراشدين بمقاييس التفاخر والتنافس المظهري؛ والفروسية توجب الإنصاف ومناهضة التنمر والإقصاء والدفاع عن حقهم في التعليم والعمل والمشاركة؛ والرحمة تُرشد الأسرة والمجتمع إلى الرفق العملي والاحترام دون شفقة جارحة أو استعلاء.',
        bodyEn:
          'This encyclopedia rests on an unwavering ethical rule: human dignity is inherent and never hinges on ability, achievement, verbal fluency, or conformity to others. Autism and neurodevelopmental differences never signify weak faith, divine punishment, or poor upbringing; prayer and spiritual comfort remain valued optional supports for families who seek them, never replacements for clinical assessment or rehabilitative care.\n\nThe three pillars translate directly into action: zuhd frees families and communities from measuring human worth by status or outward competition; chivalry stands against bullying and exclusion while defending rights to education, work, and participation; and mercy replaces pity or condescension with practical respect and tenderness.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الأشخاص ذوو التوحد لا يملكون مشاعر أو لا يحبون التواصل»: خطأ مؤلم؛ كثير منهم يشعرون بعمق ويحبون القرب، لكنهم قد يعبّرون عن مشاعرهم ويتواصلون بأساليب حسية ولفظية مختلفة.',
      '«التربية السيئة أو قسوة الوالدين تسبّب التوحد»: خرافة قديمة دحضها العلم تمامًا؛ التوحد حالة نمائية عصبية معقدة لا تنتج عن أسلوب التربية.',
      '«توجد خلطة أو برنامج تجاري مضمون للشفاء التام من التوحد»: ادعاء غير علمي يستغل قلق الأسر؛ الهدف الرصين هو الدعم والتأهيل والتكيّف وتحسين جودة الحياة.',
    ],
    misconceptionsEn: [
      '"Autistic people lack feelings or dislike connection": deeply inaccurate; many experience intense empathy and care while expressing warmth and communicating through differing verbal or sensory styles.',
      '"Poor parenting causes autism": an outdated myth firmly refuted by science; autism is a complex neurodevelopmental condition unrelated to parental warmth.',
      '"Commercial programs guarantee a complete cure": unscientific claims exploiting family anxiety; responsible care focuses on tailored support, accommodations, and quality of life.',
    ],
    faqsAr: [
      {
        q: 'هل يعني تأخر الكلام عند الطفل تلقائيًا أنه ضمن طيف التوحد؟',
        a: 'لا. لتأخر الكلام أسباب متعددة منها ضعف السمع والتأخر اللغوي المعزول والفروق الفردية؛ والتقييم الطبي والسمعي والنمائي المتخصص هو السبيل الصحيح للفهم دون استباق.',
      },
      {
        q: 'هل يمكن أن يمرّ شخص بطفولته دون تشخيص ثم يُكتشف التوحد في شبابه؟',
        a: 'نعم؛ خاصةً لدى من طوروا استراتيجيات تكيف وإخفاء مرهقة. ويُساعد التقييم المهني العادل في البلوغ كثيرًا على فهم الذات وتقليل الاحتراق وتنظيم بيئة العمل والدراسة.',
      },
    ],
    faqsEn: [
      {
        q: 'Does delayed speech in a toddler automatically mean autism?',
        a: 'No. Speech delay has numerous causes—including hearing differences, isolated language delay, or normal pace variation. Medical, audiological, and developmental evaluation clarifies needs without jumping to conclusions.',
      },
      {
        q: 'Can someone go undiagnosed in childhood and recognize autism in adulthood?',
        a: 'Yes—particularly individuals who relied heavily on exhausting adaptation or masking strategies. Thoughtful specialist evaluation in adulthood often fosters self-understanding, eases burnout, and guides practical accommodations.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-006', 'REF-P-008', 'REF-E-001', 'REF-I-001'],
  },

  'M05.B05.C01.S01.A02': {
    articleId: 'M05.B05.C01.S01.A02',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-034', 'WRK-035', 'WRK-031'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والعشرين (بحث موسوعي): يتناول اضطراب فرط الحركة وتشتت الانتباه في الطفولة والبلوغ مع التركيز على الوظائف التنفيذية وظهور الصعوبات في أكثر من سياق، والتفريق عن النشاط الطبيعي والكسل وسوء التربية، وحماية الأطفال من العقاب والوصم دون وصف جرعات دوائية.',
    editorialNoteEn:
      'Phase 22 authoring (encyclopedic research): examines ADHD across childhood and adulthood through executive-function research and cross-context criteria, separating it from normal energy, laziness, or bad parenting while shielding children from harsh punishment and stigma without prescribing dosages.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والتربوية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychological, educational, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نمائية ونفسية بشرية مستقلة لتدقيق العروض الثلاثة والتمييز عن القلق والنوم وصعوبات التعلم',
      'مطابقة طبعات وصفحات المرجع المصنَّف قيد التحقق الجزئي (باندورا)',
    ],
    openVerificationItemsEn: [
      'Independent human developmental-medical and psychological review of the three presentations and differentials from anxiety, sleep, and learning conditions',
      'Manual print-edition and page check for partially verified reference (Bandura)',
    ],
    sections: [
      {
        key: 'core_concept_and_presentations',
        headingAr: 'بين النشاط الطبيعي واضطراب فرط الحركة وتشتت الانتباه',
        headingEn: 'Everyday Energy vs. Persistent ADHD Across Childhood and Adulthood',
        epistemicTag: 'P',
        bodyAr:
          'يُعَدّ اضطراب فرط الحركة وتشتت الانتباه من أكثر الحالات النمائية العصبية دراسةً في الطب النفسي وعلم الأعصاب المعرفي. ومن الخطأ الفادح مساواته بالحيوية الطبيعية أو الشقاوة المرحة أو التشتت العابر في يومٍ مُرهق؛ فالحكم السريري يشترط نمطًا مستمرًا من صعوبات الانتباه والتنظيم الذاتي أو فرط الحركة والاندفاع، يبدأ غالبًا في الطفولة، ويظهر في أكثر من سياق (كالبيت والمدرسة أو العمل معًا)، ويعيق الأداء اليومي أو العلاقات أو التعلّم بوضوح.\n\nوتصف المراجع التشخيصية الحديثة ثلاث صور رئيسية تتباين باختلاف العمر والشخص:',
        bodyEn:
          'Attention-deficit hyperactivity disorder is among the most extensively researched neurodevelopmental conditions in psychiatry and cognitive neuroscience. Equating it with healthy high energy, playful mischief, or distraction on a tiring day is scientifically wrong. Clinical identification requires a persistent pattern of attention, self-regulation, or hyperactivity-impulsivity difficulties starting in childhood, appearing across more than one setting (such as home and school or work), and meaningfully impairing daily functioning.\n\nModern diagnostic manuals describe three primary presentations that shift across development:',
        bulletsAr: [
          'الصورة يغلب عليها تشتت الانتباه: صعوبة الحفاظ على التركيز في المهام الطويلة أو الرتيبة، وتكرار النسيان، وفقدان الأدوات، وصعوبة تنظيم الوقت والتخطيط وبدء المهام؛ وكثيرًا ما تمر دون اكتشاف مبكر لدى الهادئين.',
          'الصورة يغلب عليها فرط الحركة والاندفاع: إحساس دائم بالتململ أو صعوبة البقاء جالسًا عند الحاجة، والمقاطعة غير المقصودة، وصعوبة انتظار الدور أو كبح الاستجابة الفورية؛ وقد يتحول في البلوغ إلى قلق حركي داخلي لا ركض ظاهر.',
          'الصورة المختلطة: تجمع بين صعوبات تنظيم الانتباه وبين النشاط الزائد أو الاندفاع معًا.',
        ],
        bulletsEn: [
          'Predominantly inattentive presentation: difficulty sustaining focus on lengthy or routine tasks, frequent forgetfulness, losing items, and struggles with time planning and task initiation—often overlooked in quieter children and adults.',
          'Predominantly hyperactive-impulsive presentation: persistent restlessness, difficulty staying seated when expected, unintentional interrupting, or trouble waiting turns; in adulthood this often shifts inward as mental restlessness rather than visible running.',
          'Combined presentation: integrates significant attention-regulation challenges alongside hyperactivity and impulsivity.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004'],
      },
      {
        key: 'executive_functions_and_differentials',
        headingAr: 'الوظائف التنفيذية والفصل عن الكسل والتشخيصات المتداخلة',
        headingEn: 'Executive Functions, Refuting "Laziness," and Differential Care',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علوم الأعصاب المعرفية أن الجوهر الأعمق لاضطراب فرط الحركة وتشتت الانتباه لا يكمن في «عدم معرفة ما ينبغي فعله»، بل في صعوبة تنظيم الانتباه والكبح والذاكرة العاملة وتقدير الزمن في اللحظة الفعلية. ولذلك قد ينغمس المصاب ساعات في عمل يثير فضوله بينما يعجز عن إتمام مهمة إدارية قصيرة؛ وهذا تباين في تنظيم الدافع والانتباه، وليس دليلًا على الكسل أو ضعف الإرادة أو الاستهانة بالواجب.\n\nويُلزم الفحص المهني بالتحقق من حالات أخرى قد تُشبه الأعراض أو تترافق معها: مثل قلة النوم المزمنة أو انقطاع النفس النومي، أو القلق والاكتئاب، أو آثار الصدمات النفسية، أو صعوبات التعلّم المحددة، أو مشكلات السمع والبصر والغدة الدرقية. ولا يجوز بناء التشخيص على شكوى فصل دراسي واحد أو اختبار سريع غير معتمد.',
        bodyEn:
          'Cognitive neuroscience clarifies that the core challenge in ADHD is rarely "not knowing what to do," but difficulty regulating attention, inhibition, working memory, and time perception in real time. A person may stay deeply absorbed for hours in a fascinating project yet struggle to begin a brief administrative chore; that reflects uneven motivation-and-attention regulation rather than laziness, weak willpower, or disrespect.\n\nResponsible clinical assessment checks overlapping or mimicking factors: chronic sleep deprivation or sleep-disordered breathing, anxiety, depression, trauma reactions, specific learning disorders, or hearing, vision, and thyroid conditions. Diagnosis must never hinge on a single classroom complaint or an unvalidated quick quiz.',
        citationIds: ['REF-P-004', 'REF-P-005', 'REF-P-006'],
      },
      {
        key: 'supports_accommodations_and_care',
        headingAr: 'الدعم الأسري والمدرسي والمهني وخيارات الرعاية',
        headingEn: 'Family, School, Workplace Support, and Evidence-Based Care',
        epistemicTag: 'P',
        bodyAr:
          'تحمي البيئة المنظمة المتعاطفة الأطفال والبالغين من دائرة اللوم والفشل المتكرر؛ وتشير نظرية التعلّم الاجتماعي والتطبيقات التربوية الحديثة إلى جدوى تقسيم المهام الكبيرة إلى خطوات قصيرة مرئية، واستخدام المنبّهات والجداول المكتوبة، ومنح فواصل حركة مخططة، وتقليل المشتتات البصرية والسمعية، وتعزيز المحاولات الصادقة بالتشجيع الواضح لا بالسخرية أو العقاب البدني.\n\nوعلى الصعيد العلاجي، تختلف الخطط الفردية وفق العمر والشدة والأعراض المترافقة؛ فقد تجمع بين التثقيف النفسي وتدريب الوالدين وتنظيم البيئة والعلاج السلوكي المعرفي لتنمية مهارات التخطيط، وأحيانًا خيارات دوائية يشرف عليها الطبيب النفسي وحده بعد فحص طبي شامل. ولا تُقدّم هذه الموسوعة أي أسماء أو جرعات دوائية، ولا تنصح بإيقاف علاج موصوف أو تعديله خارج إشراف الطبيب.',
        bodyEn:
          'Structured, compassionate environments shield children and adults from chronic shame and failure cycles. Social-learning principles and modern educational practice support breaking large assignments into short visible steps, using external timers and written checklists, building planned movement breaks, trimming unnecessary distractions, and reinforcing sincere effort with clear encouragement rather than sarcasm or physical punishment.\n\nCare plans vary by age, severity, and co-occurring needs—combining psychoeducation, parent coaching, environmental adjustments, cognitive-behavioral planning strategies, and in some cases physician-prescribed medications following thorough medical evaluation. This encyclopedia lists zero drug names or dosages and never advises altering or stopping prescribed treatment independently.',
        bulletsAr: [
          'مثال توضيحي عام: موظف كفء يكثر نسيان مواعيد التسليم فيشعر بخجل شديد؛ حين يستبدل الاعتماد على الذاكرة بلوحة مهام مرئية وتنبيهات مبكرة وتقسيم العمل لكتل زمنية قصيرة، تتراجع الأخطاء ويرتفع اطمئنانه.',
          'مبدأ حماية الطفل: الصراخ والضرب والمقارنة القاسية بالآخرين تدمّر الثقة بالنفس وتفاقم التجنب والتوتر دون أن تُعالج صعوبات الوظائف التنفيذية.',
        ],
        bulletsEn: [
          'Illustrative example: a capable employee repeatedly misses deadlines and feels deep shame; replacing memory reliance with a visible task board, early reminders, and short time blocks markedly lowers errors and restores calm.',
          'Child-protection principle: shouting, hitting, and harsh comparisons shatter self-worth and heighten avoidance without improving executive function.',
        ],
        citationIds: ['REF-P-017', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'pillars_and_dignity',
        headingAr: 'الثبات الأخلاقي وكرامة الإنسان والأركان الثلاثة',
        headingEn: 'Ethical Steadiness, Inherent Dignity, and the Three Pillars',
        epistemicTag: 'I',
        bodyAr:
          'كرامة الإنسان ثابتة لا ترتبط بترتيب مكتبه أو سرعته في إنجاز اختبار مدرسي؛ فليست صعوبة التركيز علامةً على قلة الأدب أو ضعف التدين. وهنا يعمل الزهد في تحرير الأسر من هوس المقارنات التنافسية بين الأبناء؛ وتعمل الفروسية في الدفاع عن حق الطفل والبالغ في فرص تعلّم وعمل عادلة وتوجيهٍ خالٍ من التنمر؛ وتعمل الرحمة في الصبر المنظم وتقدير الجهد اليومي الحقيقي دون استهزاء أو شفقة مهينة.',
        bodyEn:
          'Human dignity never depends on having a spotless desk or finishing a timed exam first; attention challenges never signify poor manners or weak faith. Here zuhd frees families from competitive comparisons among children; chivalry protects equitable access to learning and work free of bullying; and mercy sustains patient structure that honors genuine daily effort without mockery or demeaning pity.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«اضطراب فرط الحركة وتشتت الانتباه عذرٌ مصطنَع للكسل أو الدلال»: غير صحيح علميًا؛ هو حالة نمائية عصبية موثقة ترتبط بصعوبات حقيقية في الوظائف التنفيذية والتنظيم الذاتي.',
      '«إذا كان الطفل يركّز ساعات أمام لعبة أو رسم فهو لا يعاني من تشتت الانتباه»: فهم خاطئ؛ التباين بين الانغماس فيما يثير الاهتمام الفوري وبين صعوبة بدء المهام الرتيبة سمة معروفة للحالة.',
      '«يختفي الاضطراب حتمًا بمجرد دخول سن البلوغ»: غير دقيق؛ تتغير مظاهره مع العمر، وتبقى تحديات التنظيم وإدارة الوقت لدى كثير من البالغين.',
    ],
    misconceptionsEn: [
      '"ADHD is just an excuse for laziness or spoiled behavior": scientifically false; it is a well-documented neurodevelopmental condition involving measurable executive-function challenges.',
      '"If a child focuses for hours on a game or drawing, they cannot have ADHD": a misconception; intense absorption in engaging tasks alongside struggle on routine tasks is a recognized feature of attention regulation.',
      '"ADHD always vanishes automatically at adulthood": inaccurate; outward restlessness often shifts inward while planning and time-management hurdles persist for many adults.',
    ],
    faqsAr: [
      {
        q: 'هل يُشترط وجود فرط حركة جسدي واضح لتشخيص الحالة؟',
        a: 'لا. كثير من الأطفال — والبالغين كذلك — يعانون من صورة يغلب عليها تشتت الانتباه والتنظيم دون حركة زائدة لافتة، ولذلك قد يتأخر اكتشاف حاجتهم للدعم.',
      },
      {
        q: 'هل يعني التشخيص أن العلاج الدوائي إلزامي لكل الحالات؟',
        a: 'لا توجد خطة واحدة تناسب الجميع؛ يناقش الطبيب المختص والأسرة أو البالغ جميع الخيارات التربوية والسلوكية والطبية وفق درجة التأثير والفائدة المتوقعة.',
      },
    ],
    faqsEn: [
      {
        q: 'Must obvious physical hyperactivity be present for an ADHD diagnosis?',
        a: 'No. Many children and adults experience a predominantly inattentive presentation without conspicuous restlessness, which is why their support needs are often noticed later.',
      },
      {
        q: 'Does an ADHD diagnosis mean medication is mandatory for every person?',
        a: 'No single plan fits everyone. A qualified physician collaborates with the family or adult to weigh behavioral, educational, environmental, and medical options based on individual impact and benefit.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-P-006', 'REF-P-017', 'REF-I-001'],
  },

  'M05.B05.C01.S01.A03': {
    articleId: 'M05.B05.C01.S01.A03',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-026', 'WRK-027'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والعشرين (دراسة تحليلية): يفصل بدقة بين صعوبات التعلم المحددة والإعاقة الذهنية والتأخر الدراسي العارض ومشكلات البصر والسمع والتعليم، مؤكدًا أن أداء مادة واحدة لا يحدّد ذكاء الإنسان ولا قيمته، ومبنيًا على فرص التعلم العادل.',
    editorialNoteEn:
      'Phase 22 authoring (analytical study): sharply separates specific learning disorders, intellectual disability, situational academic lag, and vision/hearing or instructional gaps, underscoring that performance in one subject never defines intelligence or human worth.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة التربوية والنفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human educational, psychological, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة تربوية ونفسية بشرية مستقلة لتدقيق الفروق بين صعوبات التعلم المحددة والتأخر الدراسي والإعاقة الذهنية',
      'مطابقة طبعات وصفحات المراجع المصنفة قيد التحقق الجزئي (بياجيه وفيغوتسكي)',
    ],
    openVerificationItemsEn: [
      'Independent human educational and psychological review distinguishing specific learning disorders, academic lag, and intellectual disability',
      'Manual print-edition and page check for partially verified references (Piaget and Vygotsky)',
    ],
    sections: [
      {
        key: 'specific_vs_general_distinctions',
        headingAr: 'التفريق بين صعوبات التعلم المحددة والإعاقة الذهنية والتأخر الدراسي',
        headingEn: 'Specific Learning Disorders vs. Intellectual Disability and Academic Lag',
        epistemicTag: 'P',
        bodyAr:
          'تُعدّ صعوبات التعلم المحددة (مثل صعوبات القراءة أو الكتابة والتهجئة أو الحساب) اختلافات نمائية تؤثر في مهارة أكاديمية بعينها رغم توفر قدرة عقلية عامة طبيعية أو فوق طبيعية وتعليم كافٍ. ولذلك من الجور العلمي والتربوي استنتاج ذكاء الطفل أو البالغ أو قدرته على النجاح في الحياة من درجاته في مادة واحدة أو من بطء قراءته الجهرية.\n\nويتطلب الفهم الدقيق الفصل الواضح بين أربع حالات يخلط بينها الكثيرون:',
        bodyEn:
          'Specific learning disorders—affecting domains such as reading, written expression, or mathematics—are developmental differences impacting discrete academic skills despite average or above-average general intellectual ability and adequate schooling. Inferring a child’s or adult’s intelligence or life potential from one subject grade or slow reading aloud is scientifically and ethically unfair.\n\nAccurate understanding separates four commonly confused situations:',
        bulletsAr: [
          'صعوبات التعلم المحددة: تعثر مستمر في مهارة محددة (كربط الحروف بالأصوات أو فهم العمليات الحسابية) رغم الجهد الصادق والتدريس المناسب، ولا يعني ضعف الذكاء العام.',
          'الإعاقة الذهنية النمائية: صعوبة أوسع وأعم في الوظائف المعرفية والتكيفية اليومية معًا منذ سنوات النمو، وتحتاج تقييمًا شاملًا ودعمًا تأهيليًا ومشارَكةً مصمَّمة باحترام كامل للكرامة.',
          'التأخر الدراسي الظرفي: هبوط في التحصيل بسبب غياب متكرر أو ضعف جودة التدريس أو عائق لغوي أو ضغوط أسرية أو نفسية، وغالبًا يتحسن عند إزالة العائق وتوفير شرح مناسب.',
          'العوائق الحسية أو الجسدية: قد يبدو الطفل «غير منتبه» أو «ضعيف الاستيعاب» بينما يعاني في الحقيقة من ضعف بصر أو سمع غير مكتشف.',
        ],
        bulletsEn: [
          'Specific learning disorders: persistent hurdles in a targeted skill (such as decoding text or grasping number concepts) despite sincere effort and appropriate teaching—never indicating low general intelligence.',
          'Intellectual developmental disability: broader differences affecting both general cognitive reasoning and everyday adaptive functioning across development, calling for comprehensive assessment and dignified lifelong support.',
          'Situational academic lag: lowered grades driven by missed schooling, instructional gaps, language barriers, or family and emotional stress—often improving once the barrier is addressed.',
          'Sensory or medical barriers: unrecognized vision or hearing differences frequently masquerade as poor comprehension or disengagement.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004'],
      },
      {
        key: 'scaffolding_and_fair_assessment',
        headingAr: 'التقييم الشامل والتدخل التعليمي العادل',
        headingEn: 'Comprehensive Assessment and Equitable Educational Scaffolding',
        epistemicTag: 'P',
        bodyAr:
          'تضيء مبادئ النمو المعرفي عند جان بياجيه ومفهوم السقالات التعليمية ومنطقة النمو القريب عند ليف فيغوتسكي فكرة تربوية بالغة النبل: الأطفال والبالغون يختلفون في طرق استقبال المعلومة وتنظيمها، فالتعليم العادل لا يعني اختبار الجميع بأداة واحدة متصلبة، بل تيسير المسار للوصول إلى المعرفة بوسائل متنوعة.\n\nويبدأ التدخل الصحيح بتقييم شامل يشارك فيه المختص التربوي والنفسي والأسرة بعد استبعاد مشكلات السمع والبصر، ثم تتبعه تكييفات تعليمية ميسرة تحفظ العدالة وتزيل الإحراج: مثل إتاحة وقت إضافي في الاختبارات، أو استخدام الكتب الصوتية أو الخطوط الواضحة، أو السماح بالتعبير الشفوي عن الفهم بجانب الكتابة، والتدريس المتدرج متعدد الحواس، دون وصم الطالب أو عزله.',
        bodyEn:
          'Developmental insights from Jean Piaget alongside Lev Vygotsky’s scaffolding and zone of proximal development highlight a generous truth: learners vary in how they absorb and organize information. Fair education does not force everyone through one rigid gate; it widens dignified pathways toward understanding.\n\nSound support starts with comprehensive educational-psychological evaluation after ruling out vision or hearing issues, followed by equitable accommodations that remove unnecessary barriers: extra exam time, audiobooks or clear layouts, oral demonstration of knowledge alongside writing, and structured multisensory instruction—without shaming or isolating the learner.',
        citationIds: ['REF-P-013', 'REF-P-014', 'REF-P-001'],
      },
      {
        key: 'dignity_and_pillars',
        headingAr: 'الأثر النفسي للمقارنات والأركان الأخلاقية الثلاثة',
        headingEn: 'Harm of Comparisons and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'أخطر ما يلحق بذوي صعوبات التعلم ليس التحدي الدراسي نفسه، بل الجروح النفسية الناتجة عن التسميات القاسية («غبي» أو «فاشل» أو «لا يفهم») ومقارنته بأشقائه أو زملائه. وحين نعود إلى القاعدة الحاكمة — أن كرامة الإنسان ثابتة لا تقاس بمجموع درجاته — يظهر دور الأركان الثلاثة جليًا: الزهد يُوقف سباق التفاخر بالشهادات؛ والفروسية تمنع التنمر والسخرية وتطالب بفرص تعلّم عادلة؛ والرحمة تجعل البيت والمدرسة مساحة أمان تكتشف مواطن القوة الحقيقية وتُعين المتعثر بصبر ومودة.',
        bodyEn:
          'The deepest wound inflicted on learners with specific learning disorders is rarely the academic hurdle itself—it is the emotional harm of harsh labels ("stupid," "lazy," "failure") and relentless comparisons with siblings or peers. Remembering that human dignity never hangs on report-card scores brings the three pillars alive: zuhd ends boastful grade-worship; chivalry blocks mockery and demands equitable schooling; and mercy turns home and classroom into safe ground where genuine strengths emerge with patient support.',
        bulletsAr: [
          'تطبيق تربوي آمن: امتداح الجهد والاستراتيجية والمثابرة بدل حصر الثناء في الدرجة النهائية، وإشراك الطفل في اكتشاف نقاط قوته خارج المهارة المتعثرة.',
          'حفظ الخصوصية: تجنّب إعلان صعوبة الطالب أو مناقشتها أمام زملائه في الفصل أو أمام الأقارب في المجالس العائلية.',
        ],
        bulletsEn: [
          'Safe classroom and home habit: praise effort, strategy, and persistence instead of grading worth by raw test scores, helping learners discover strengths alongside challenging skills.',
          'Protecting privacy: never disclose or discuss a student’s learning differences in front of classmates or extended family gatherings.',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«صعوبة القراءة أو الحساب تعني أن الطفل منخفض الذكاء»: خطأ علمي فادح؛ كثير من ذوي صعوبات التعلم المحددة يتمتعون بذكاء طبيعي أو مرتفع ومواهب إبداعية وعملية بارزة.',
      '«المزيد من الضرب والحفظ القسري يُزيل صعوبة التعلم»: غير صحيح؛ الإكراه يزيد الخوف والتجنب المدرسي، بينما تُثمر التكييفات المنهجية والتدريس المتدرج.',
    ],
    misconceptionsEn: [
      '"Struggling with reading or math means low intelligence": completely false; many people with specific learning disorders hold average or strong intelligence and standout practical or creative talents.',
      '"Harsher pressure and rote punishment erase learning disorders": counterproductive; intimidation fuels fear and avoidance, whereas structured multisensory teaching and accommodations succeed.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي دروس التقوية الإضافية العادية لتجاوز صعوبة التعلم المحددة؟',
        a: 'إذا كان السبب فجوة تعليمية مؤقتة فقد تكفي التقوية؛ أما في صعوبات التعلم المحددة فيُفضّل دعم تربوي متخصص مصمّم وفق أسلوب تعلّم الطالب بعد تقييم مهني واضح.',
      },
    ],
    faqsEn: [
      {
        q: 'Does ordinary extra tutoring alone resolve a specific learning disorder?',
        a: 'If the hurdle is a temporary instructional gap, standard tutoring may suffice. For a specific learning disorder, targeted specialist instruction matched to the learner’s profile after formal assessment works far better.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-013', 'REF-P-014', 'REF-I-001'],
  },

  'M05.B05.C01.S01.A04': {
    articleId: 'M05.B05.C01.S01.A04',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-034', 'WRK-035', 'WRK-009'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والعشرين (بحث موسوعي): يعرض مفهوم الاضطرابات المعرفية والعصبية المكتسبة والفرق بينها وبين الاختلافات النمائية والتقلبات المؤقتة القابلة للعلاج، مع تنبيه عاجل لطلب الطوارئ المحلية عند العلامات العصبية الحادة المفاجئة دون تعليمات طبية خطرة.',
    editorialNoteEn:
      'Phase 22 authoring (encyclopedic research): explains acquired neurocognitive disorders vs. neurodevelopmental differences and reversible cognitive fluctuations, with urgent local emergency escalation for sudden acute neurological red flags and zero dangerous medical instructions.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والعصبية والطارئة واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, neurological, emergency, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية عصبية وطارئة بشرية مستقلة لتدقيق العلامات الحادة العاجلة والتمييز بين الهذيان والاضطرابات المعرفية المزمنة',
      'مطابقة طبعات وصفحات المرجع المصنَّف قيد التحقق الجزئي (ابن سينا — كتاب النفس)',
    ],
    openVerificationItemsEn: [
      'Independent human neurological and emergency review of acute red flags and delirium vs. chronic neurocognitive disorders',
      'Manual print-edition and page check for partially verified reference (Ibn Sina — Kitab al-Nafs)',
    ],
    sections: [
      {
        key: 'cognitive_domains_and_categories',
        headingAr: 'ما هي الاضطرابات المعرفية؟ وتمييزها عن النسيان العابر',
        headingEn: 'What Are Cognitive Disorders? Separating Them from Everyday Forgetfulness',
        epistemicTag: 'P',
        bodyAr:
          'تشمل الوظائف المعرفية الأساسية التي يعتمد عليها الإنسان يوميًا: الانتباه المعقد، والوظائف التنفيذية، والتعلّم والذاكرة، واللغة، والإدراك الحسي الحركي، والإدراك الاجتماعي. ونسيان مكان المفتاح أو اسم شخص عند الإرهاق وقلة النوم أمر بشري شائع لا يعني أبدًا مرضًا عصبيًا أو معرفيًا.\n\nأما في التصنيفات الطبية المعاصرة فتُعرَّف الاضطرابات المعرفية العصبية بحدوث تراجع ملحوظ ومثبت عن مستوى الأداء المعرفي السابق للفرد في مجال واحد أو أكثر، وليس مجرد اختلاف نمائي قائم منذ الطفولة. ويميز الأطباء بدقة بين ثلاث صور كبرى:',
        bodyEn:
          'Core cognitive domains supporting daily life include complex attention, executive functioning, learning and memory, language, perceptual-motor skill, and social cognition. Misplacing keys or blanking on a name during exhaustion or poor sleep is ordinary human experience—never evidence of neurological disease.\n\nModern medical manuals define neurocognitive disorders as a clear, documented decline from a person’s own prior cognitive baseline in one or more domains—distinct from lifelong neurodevelopmental differences. Clinicians carefully separate three broad categories:',
        bulletsAr: [
          'الهذيان الحاد: تشوّش مفاجئ ومتقلب في الانتباه والوعي والإدراك يتطور خلال ساعات أو أيام نتيجة حالة طبية أو عدوى أو جفاف أو اضطراب دوائي أو استقلابي؛ وهو حالة طبية عاجلة تتطلب تقييمًا فوريًا في أقرب مركز طوارئ.',
          'الاضطراب المعرفي العصبي الطفيف: تراجع ملحوظ عن السابق مع احتفاظ الشخص بقدرته الأساسية على الاستقلالية اليومية وإن احتاج جهدًا أكبر أو أدوات تنظيم إضافية.',
          'الاضطراب المعرفي العصبي الجسيم: تراجع يؤثر بوضوح في استقلالية الحياة اليومية مثل إدارة الشؤون المالية أو الأدوية أو التنقل، وقد تنشأ أسبابه عن إصابات دماغية أو أمراض وعائية أو تنكسية أو عوامل طبية قابلة للعلاج أحيانًا.',
        ],
        bulletsEn: [
          'Acute delirium: a sudden, fluctuating disturbance in attention, awareness, and cognition unfolding over hours or days due to infection, dehydration, metabolic imbalance, or medication effects; it is a medical emergency requiring prompt hospital evaluation.',
          'Mild neurocognitive disorder: noticeable decline from baseline while everyday independence remains largely intact, sometimes aided by extra effort or planning tools.',
          'Major neurocognitive disorder: decline significant enough to impair independent daily activities such as managing medications, finances, or travel—linked to varied vascular, traumatic, degenerative, or sometimes reversible medical causes.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004'],
      },
      {
        key: 'reversible_causes_and_emergency',
        headingAr: 'الأسباب القابلة للعلاج ومتى نلجأ فورًا للطوارئ',
        headingEn: 'Reversible Mimics and Urgent Neurological Red Flags',
        epistemicTag: 'P',
        bodyAr:
          'لا يجوز الافتراض التلقائي بأن كل تراجع في التركيز أو الذاكرة مرضٌ عصبي مزمن لا رجعة فيه؛ فقد تنتج أعراض مشابهة عن أسباب طبية أو نفسية قابلة للمعالجة عند كشفها مبكرًا، مثل نقص بعض الفيتامينات، أو اضطرابات الغدة الدرقية، أو فقر الدم، أو انقطاع النفس النومي، أو تداخلات دوائية، أو الاكتئاب الشديد والتوتر المزمن. ولذلك يُشكّل الفحص الطبي المخبري والسريري خطوة أساسية قبل أي حكم.\n\nوفي المقابل، إذا ظهر تغير معرفي أو عصبي حاد ومفاجئ — مثل التشوّش المفاجئ في الوعي أو صعوبة الكلام الفجائية أو ضعف مفاجئ في أحد جانبي الجسم أو صداع غير مسبوق شديد أو نوبة تشنج — فلا يُنتظر ولا يُلجأ إلى اجتهادات منزلية خطرة؛ بل تكون الأولوية القصوى للتوجه الفوري إلى خدمات الطوارئ المحلية.',
        bodyEn:
          'It is wrong to assume every dip in focus or memory reflects irreversible neurological illness. Closely similar symptoms often trace back to treatable medical or psychological causes—such as vitamin deficiencies, thyroid imbalance, anemia, sleep-disordered breathing, medication interactions, severe depression, or chronic stress—making thorough medical screening essential before drawing conclusions.\n\nConversely, sudden acute changes—such as abrupt confusion or altered consciousness, sudden slurred speech, one-sided weakness, an unprecedented severe headache, or seizures—demand immediate action rather than risky home remedies: contact local emergency medical services right away.',
        citationIds: ['REF-P-005', 'REF-P-006', 'REF-P-002'],
      },
      {
        key: 'multidisciplinary_care_no_dosages',
        headingAr: 'دور الفرق الطبية والتأهيلية وحدود هذه الموسوعة',
        headingEn: 'Multidisciplinary Care and Scope of This Encyclopedia',
        epistemicTag: 'P',
        bodyAr:
          'يتعاون في تقييم الاضطرابات المعرفية طبيب الأعصاب والطبيب النفسي وطبيب الباطنية أو المسنين وأخصائي علم النفس العصبي والعلاج الوظيفي، لوضع صورة واضحة عن مواطن القوة ومواطن الاحتياج. وتشمل الرعاية الداعمة تكييف البيئة المنزلية، وتبسيط الروتين اليومي، والحفاظ على الأنشطة الآمنة والتواصل الاجتماعي، ومعالجة الأمراض المرافقة كضغط الدم والسكري واضطرابات النوم، مع مناقشة أي خيارات دوائية مع الطبيب المختص وحده دون ذكر جرعات أو نصائح تعديل علاج هنا.',
        bodyEn:
          'Evaluating cognitive disorders draws on neurologists, psychiatrists, internists or geriatricians, neuropsychologists, and occupational therapists working together to map strengths alongside support needs. Care focuses on safe home adaptations, predictable routines, meaningful social engagement, and managing vascular or medical contributors such as blood pressure, diabetes, or sleep health—leaving any medication decisions strictly to qualified physicians.',
        citationIds: ['REF-P-001', 'REF-P-005'],
      },
      {
        key: 'heritage_and_pillars',
        headingAr: 'التأصيل التراثي الحذر والأركان الأخلاقية الثلاثة',
        headingEn: 'Cautious Heritage Perspective and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'اهتم علماء الطب والفلسفة في التراث الإسلامي — كابن سينا في «كتاب النفس» ضمن موسوعة الشفاء — بدراسة قوى الإدراك والذاكرة والتخيّل، وتُقرأ تلك المساهمات بروح التقدير التاريخي دون مساواتها بوسائل التصوير العصبي والتشخيص المخبري الحديث. ولا يجوز أبدًا تفسير التراجع المعرفي بأنه غفلة إيمانية أو ضعف عزيمة، كما لا تغني الرقية أو الدعاء عن الطوارئ الطبية والفحص العصبي.\n\nوتحفظ الأركان الثلاثة ميزان الرعاية: فالزهد ينقذ الأسرة من الخجل الاجتماعي بسبب تغيّر قدرات أحد أحبائها؛ والفروسية توجب الأمانة والمسارعة إلى حمايته من الاستغلال وحفظ حقوقه؛ والرحمة تُلهمنا الصبر واللطف والحفاظ على كرامته مهما تبدّلت ذاكرته.',
        bodyEn:
          'Classical Muslim physicians and philosophers—such as Ibn Sina in Kitab al-Nafs—explored perception, memory, and imagination thoughtfully; this heritage is respected historically without equating it to modern neuroimaging or lab diagnostics. Cognitive decline is never spiritual negligence or weak willpower, and prayer never replaces urgent hospital care or neurological assessment.\n\nAll three pillars anchor care: zuhd frees families from social embarrassment over a loved one’s changing abilities; chivalry protects vulnerable adults from exploitation while honoring legal and personal rights; and mercy sustains gentleness and dignity regardless of how memory shifts.',
        citationIds: ['REF-T-013', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«أي نسيان بسيط يعني بداية مرض معرفي خطير»: غير صحيح؛ الإرهاق والتوتر وقلة النوم تسبّب هفوات ذاكرة مؤقتة شائعة لا تعني تدهورًا عصبيًا.',
      '«كل تراجع معرفي غير قابل للعلاج»: خاطئ؛ كثير من الحالات المرتبطة بالهذيان أو التغذية أو الأدوية أو الاكتئاب تتحسن كثيرًا عند علاج السبب الأصلي.',
    ],
    misconceptionsEn: [
      '"Every minor memory lapse signals serious dementia": inaccurate; fatigue, stress, and poor sleep routinely cause harmless temporary slips.',
      '"All cognitive decline is untreatable": false; delirium and declines tied to nutrition, thyroid issues, medications, or depression often improve markedly once the underlying cause is treated.',
    ],
    faqsAr: [
      {
        q: 'ما الذي يجعل التغيّر المعرفي حالة طوارئ فورية؟',
        a: 'ظهوره المفاجئ خلال ساعات أو أيام — كالتشوّش المفاجئ في الوعي أو اضطراب النطق أو ضعف طرف أو تشنج — يستلزم التوجه العاجل لخدمات الطوارئ المحلية دون تأخير.',
      },
    ],
    faqsEn: [
      {
        q: 'When does a cognitive change constitute an immediate medical emergency?',
        a: 'Sudden onset over hours or days—such as abrupt confusion, slurred speech, limb weakness, or seizures—calls for immediate local emergency medical evaluation without delay.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-P-006', 'REF-T-013', 'REF-I-001'],
  },

  'M05.B05.C01.S01.A05': {
    articleId: 'M05.B05.C01.S01.A05',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-035', 'WRK-033', 'WRK-032'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والعشرين (دراسة تحليلية): يفصل بين التقدم الصحي الطبيعي في العمر وبين الاضطرابات المعرفية والنفسية المرتبطة بالشيخوخة، ويركّز على الوقاية من العوامل القابلة للتعديل، وصون كرامة كبار السن، ورعاية مقدمي الرعاية من الاحتراق دون وعود شفاء أو وصم.',
    editorialNoteEn:
      'Phase 22 authoring (analytical study): distinguishes healthy aging from age-associated cognitive and emotional disorders, highlighting modifiable protective health habits, elder dignity, and caregiver burnout prevention without cure claims or stigma.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychological, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وطب مسنين بشرية مستقلة لتدقيق الفروق بين الشيخوخة الطبيعية والاكتئاب والخَرَف',
      'مطابقة طبعات وصفحات المرجع المصنَّف قيد التحقق الجزئي (بولبي)',
    ],
    openVerificationItemsEn: [
      'Independent human geriatric, medical, and psychiatric review differentiating normal aging, depression, and dementia',
      'Manual print-edition and page check for partially verified reference (Bowlby)',
    ],
    sections: [
      {
        key: 'healthy_aging_vs_disorder',
        headingAr: 'التقدم الطبيعي في العمر ليس مرضًا: حدود الفروق العلمية',
        headingEn: 'Healthy Aging Is Not a Disease: Scientific Distinctions',
        epistemicTag: 'P',
        bodyAr:
          'يتغيّر أداء الجسد والدماغ تدريجيًا عبر سنوات العمر، فالتباطؤ البسيط في سرعة استرجاع الأسماء أو الحاجة إلى وقت أطول قليلًا لتعلّم تقنية جديدة أمر طبيعي لا ينتقص من الحكمة ولا الخبرة ولا الكرامة. والخطأ الشائع في المجتمع يتأرجح بين طرفين: إما تصوير كل كبير سن بأنه مصاب بضعف عقلي، وإما إهمال التغيرات المقلقة بدعوى «هذا مجرد كِبَر في السن».\n\nوتعتمد الممارسة الطبية الحديثة على فحص متكامل يفرّق بين الشيخوخة الصحية وبين حالات تستحق الرعاية، منها:',
        bodyEn:
          'Body and brain gradually adjust with age; modest slowing in word retrieval or taking slightly longer to master a new tool reflects healthy aging without diminishing wisdom, judgment, or dignity. Popular attitudes often swing between two extremes: stereotyping older adults as mentally frail, or dismissing genuine warning signs as "just getting old."\n\nModern clinical care distinguishes normal aging from conditions deserving active attention:',
        bulletsAr: [
          'الشيخوخة الطبيعية: استقلالية يومية محفوظة وحكم عملي متزن، مع تباطؤ طفيف في سرعة المعالجة لا يُعطّل الحياة.',
          'التراجع المعرفي أو الخَرَف: تغيّر متدرج واضح في الذاكرة الحديثة أو التخطيط أو اللغة أو التوجه المكاني أو السلوك يعطّل الأنشطة اليومية ويستلزم تقييمًا طبيًا عصبيًا.',
          'الأسباب المتنكرة في صورة شيخوخة: الاكتئاب في كبار السن، وفقدان السمع أو البصر غير المعالَج، والعزلة الاجتماعية، والجفاف، وتراكم الأدوية وتفاعلاتها، واضطرابات النوم.',
        ],
        bulletsEn: [
          'Healthy aging: preserved everyday independence and grounded judgment alongside gentle slowing in processing speed that leaves life intact.',
          'Cognitive decline or dementia: progressive disruption of recent memory, planning, language, orientation, or behavior affecting daily tasks and warranting neurological-medical evaluation.',
          'Treatable mimics of aging: late-life depression, uncorrected hearing or vision loss, social isolation, dehydration, medication buildup or interactions, and sleep disorders.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004'],
      },
      {
        key: 'protective_habits_and_caregiver_support',
        headingAr: 'عوامل الحماية ورعاية مقدمي الرعاية من الاحتراق',
        headingEn: 'Protective Habits and Safeguarding Caregivers from Burnout',
        epistemicTag: 'P',
        bodyAr:
          'تشير الأبحاث الطبية والوبائية إلى أن بعض العوامل القابلة للتعديل تُقلّل خطر التراجع المعرفي وتدعم صحة الدماغ دون تقديم ضمانة مطلقة: ومن ذلك متابعة ضغط الدم والسكري وصحة القلب، والنشاط البدني الملائم للحالة الصحية، وتصحيح ضعف السمع والبصر مبكرًا، والنوم الجيد، والغذاء المتوازن، والتواصل الاجتماعي الدافئ، والحفاظ على الفضول الذهني الآمن.\n\nوفي موازاة ذلك يُهمِل كثير من الأسر احتياجات مقدمي الرعاية أنفسهم. فرعاية قريب يعاني من مرض معرفي أو مزمن عملٌ إنساني شاق يحتاج إلى توزيع عادل للأدوار بين أفراد الأسرة، والاستفادة من الخدمات الطبية والتأهيلية والاجتماعية المتخصصة، ومنح مقدم الرعاية فترات راحة ودعمًا نفسيًا حقيقيًا يحميه من الإنهاك والذنب الصامت.',
        bodyEn:
          'Epidemiological and medical research notes that modifiable habits lower risk and sustain brain health without promising absolute immunity: managing blood pressure, diabetes, and cardiovascular health, safe age-appropriate movement, prompt hearing and vision correction, restful sleep, balanced nutrition, warm social connection, and gentle cognitive engagement.\n\nEqually vital—and frequently neglected—is caring for family caregivers. Supporting a loved one through chronic or cognitive illness is demanding work that calls for fair shared responsibility across relatives, utilization of professional medical and community services, and planned respite and emotional support protecting caregivers from exhaustion and silent guilt.',
        citationIds: ['REF-P-005', 'REF-E-001', 'REF-P-008'],
      },
      {
        key: 'elder_dignity_and_pillars',
        headingAr: 'الوفاء لكبار السن والأركان الأخلاقية الثلاثة',
        headingEn: 'Honoring Older Adults and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'تُجسّد معاملة كبار السن الاختبار الأصدق لثبات القيم في المجتمع؛ فكرامة الإنسان باقية لا تنقص بتقدّم عمره أو تراجع طاقته أو ذاكرته. وهنا يتكامل الزهد بتحرّرنا من ثقافة تقديس الشباب والسرعة وإهمال من ضعف إنتاجه؛ والفروسية بحماية حقوق الكبير المالية والشخصية واستشارته بما يناسب قدرته ومنع أي استغلال أو إهمال؛ والرحمة بالبرّ العملي والرفق واللطف الهادئ في التحدث والاستماع.',
        bodyEn:
          'How a community treats older adults is the truest test of its moral fabric: human dignity never fades with advancing years, slower pace, or softer memory. Zuhd releases society from worshiping youth and productivity while discarding elders; chivalry guards older adults’ dignity, finances, and participation against neglect or exploitation; and mercy turns devotion into steady kindness, patience, and attentive listening.',
        bulletsAr: [
          'تطبيق عائلي محترم: التحدث مباشرةً إلى كبير السن لا عنه كأنه غير موجود، وتبسيط الخيارات بعبارات هادئة واضحة دون استعلاء أو تصغير.',
          'ملاحظة طبية وقائية: عرض أي تغيّر سلوكي أو نفسي مفاجئ لدى كبير السن على طبيب مختص وعدم الاكتفاء بتفسيره على أنه «عنيد» أو «يعود طفلًا».',
        ],
        bulletsEn: [
          'Respectful family habit: speak directly to the older adult rather than around them as if absent, offering clear calm choices without condescension.',
          'Preventive medical note: have sudden behavioral or mood changes evaluated by a clinician rather than dismissing them as "stubbornness" or "becoming like a child."',
        ],
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الاضطرابات المعرفية والخَرَف جزء طبيعي محتوم من الشيخوخة لكل إنسان»: خطأ علمي؛ كثير من كبار السن يحافظون على صفاء ذهني جيد مع تقدم العمر.',
      '«إصابة كبير السن بالاكتئاب أو التراجع تجعله فاقدًا للإحساس بالكرامة أو بالاستبعاد حوله»: خطأ إنساني جسيم؛ يحتاج الاحترام والتقدير والإنصات أكثر من أي وقت مضى.',
    ],
    misconceptionsEn: [
      '"Dementia is an inevitable part of normal aging for everyone": scientifically false; many older adults preserve clear judgment and strong daily functioning throughout late life.',
      '"Memory loss or late-life depression erases awareness of respect": deeply mistaken; older adults feel tone, warmth, and dignity acutely and deserve full respect.',
    ],
    faqsAr: [
      {
        q: 'هل يجب على الأسرة أن تتحمّل رعاية كبير السن المصاب بمفردها دون طلب مساعدة خارجية؟',
        a: 'لا. الاستعانة بالفرق الطبية والتأهيلية وتوزيع المهام وتنظيم أوقات راحة لمقدم الرعاية ليس تقصيرًا في البر، بل وسيلة مسؤولة لضمان استمرارية الرعاية الآمنة والكرامة للجميع.',
      },
    ],
    faqsEn: [
      {
        q: 'Must a family shoulder caregiving entirely alone without external support?',
        a: 'No. Involving medical, rehabilitative, and community services alongside shared family duties and respite is not neglect—it safeguards sustainable, dignified care for both the elder and caregivers.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-005', 'REF-P-008', 'REF-E-001', 'REF-I-001'],
  },

  'M05.B05.C02.S01.A01': {
    articleId: 'M05.B05.C02.S01.A01',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-035', 'WRK-038', 'WRK-007'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية والعشرين (بحث موسوعي): يقدّم الخريطة المنهجية الفاصلة بين الاضطرابات النمائية العصبية والأمراض العصبية المكتسبة والاضطرابات النفسية والاختلافات الفردية الطبيعية، ويوضّح أدوار التخصصات الطبية والنفسية والتأهيلية والتنبيه للطوارئ الحادة، وحفظ دور الرعاية الطبية عن أي بدائل غير علمية.',
    editorialNoteEn:
      'Phase 22 authoring (encyclopedic research): lays out the methodological map separating neurodevelopmental conditions, acquired neurological diseases, psychiatric disorders, and ordinary individual differences, detailing multidisciplinary specialist roles, acute red flags, and why spiritual care complements rather than replaces clinical medicine.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والعصبية والنفسية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, neurological, psychiatric, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية عصبية ونفسية بشرية مستقلة لتدقيق خريطة التداخل والتمييز بين التخصصات ومسارات الإحالة العاجلة',
      'مطابقة طبعات وصفحات المرجع المصنَّف قيد التحقق الجزئي (البلخي)',
    ],
    openVerificationItemsEn: [
      'Independent human neurological and psychiatric review of overlap boundaries, specialist referral pathways, and emergency cues',
      'Manual print-edition and page check for partially verified reference (al-Balkhi)',
    ],
    sections: [
      {
        key: 'four_distinct_domains',
        headingAr: 'خريطة الفروق المنهجية: أربع دوائر لا يصح خلطها',
        headingEn: 'A Clear Methodological Map: Four Distinct Domains',
        epistemicTag: 'P',
        bodyAr:
          'يتسبّب الخلط بين «النفسي» و«العصبي» و«النمائي» و«الاختلاف الطبيعي» في أخطاء مؤلمة في الفهم والتشخيص والتعامل الأسري؛ فقد يُعالَج طفل يعاني من اختلاف نمائي بعقاب تربوي، أو يُفسَّر عَرَض عصبي جسدي خطير بأنه مجرد توتر نفسي، أو تُوصَم حالة نفسية قابلة للعلاج بأنها ضعف شخصية. ويُبيّن المنهج العلمي وفلسفة العلم أن الفواصل بين هذه الدوائر أدوات تنظيمية عملية لتوجيه التقييم الصحيح، وليست جدرانًا مطلقة تمنع التداخل:',
        bodyEn:
          'Blurring "psychiatric," "neurological," "neurodevelopmental," and "ordinary individual difference" causes painful errors in understanding and care: a child’s developmental difference may be punished as misbehavior, an acute neurological symptom may be brushed off as stress, or a treatable psychiatric condition may be dismissed as weakness. Scientific methodology clarifies that these categories guide accurate evaluation rather than acting as rigid walls denying overlap:',
        bulletsAr: [
          'الاختلافات الفردية الطبيعية: تنوّع بشري سليم في الطباع وأسلوب التعلّم والنشاط والهدوء لا يستلزم تشخيصًا طبيًا ولا علاجًا ما دام لا يُسبّب معاناة أو عجزًا وظيفيًا معتبرًا.',
          'الاضطرابات النمائية العصبية: اختلافات تبدأ في مرحلة النمو المبكرة وتؤثر في تطور التواصل أو الانتباه أو التعلّم أو التكيف (مثل التوحد وفرط الحركة وتشتت الانتباه وصعوبات التعلم المحددة).',
          'الاضطرابات النفسية: حالات تؤثر غالبًا في المزاج أو القلق أو التفكير أو السلوك والتكيّف (مثل الاكتئاب واضطرابات القلق والوسواس والصدمة)، وتُقيَّم طبيًا ونفسيًا.',
          'الأمراض العصبية والطبية المكتسبة: اضطرابات تصيب بنية أو وظيفة الدماغ والأعصاب والجسد على نحو مباشر أو مكتسب (مثل السكتة الدماغية والصرع والأمراض التنكسية أو الأورام أو الاضطرابات الاستقلابية)، وقد تُظهر أيضًا أعراضًا نفسية أو سلوكية.',
        ],
        bulletsEn: [
          'Ordinary individual differences: healthy human variety in temperament, learning pace, energy, and quietness requiring no diagnosis or treatment when free of meaningful distress or impairment.',
          'Neurodevelopmental conditions: differences originating in early development affecting communication, attention, learning, or adaptation (such as autism, ADHD, and specific learning disorders).',
          'Psychiatric disorders: conditions primarily involving mood, anxiety, thought, distress regulation, or behavior (such as depression, anxiety disorders, OCD, and trauma-related conditions).',
          'Acquired neurological and medical diseases: conditions directly affecting brain, nerve, or systemic physiology (such as stroke, epilepsy, degenerative diseases, tumors, or metabolic disorders) that can also produce mood or behavioral symptoms.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-009', 'REF-P-005'],
      },
      {
        key: 'coexistence_and_diagnostic_humility',
        headingAr: 'التداخل والترافق لا يعني أن الجميع حالة واحدة',
        headingEn: 'Coexistence and Diagnostic Humility',
        epistemicTag: 'P',
        bodyAr:
          'من أبرز حقائق الطب الحديث أن هذه الدوائر قد تتجاور في حياة الإنسان الواحد؛ فقد يعاني شخص ضمن طيف التوحد أو ذي صعوبات تعلّم من قلق أو اكتئاب مصاحب بسبب الضغوط المستمرة والتنمر ونقص التكيّف البيئي، وقد تُرافق أمراضًا عصبية كالصرع أو إصابات الرأس تغيّراتٌ مزاجية أو معرفية تحتاج متابعة متوازية. لذلك لا يُجزم من عَرَض منفرد بأصل واحد، بل يطرح الفريق الطبي أسئلة منظمة تشمل التوقيت (هل بدأ منذ الطفولة أم ظهر حديثًا؟) والسياق (هل يظهر في بيئة واحدة أم عدة بيئات؟) والأعراض الجسدية المرافقة.',
        bodyEn:
          'A central fact of modern medicine is coexistence: an autistic person or learner with specific learning differences may also experience anxiety or depression compounded by chronic pressure, bullying, or lack of accommodation, while neurological illnesses such as epilepsy or head injury can carry parallel mood or cognitive changes. Accordingly, single symptoms never prove a single cause; clinicians weigh onset (lifelong developmental pattern vs. new shift), context (one setting vs. multiple), and physical signs together.',
        citationIds: ['REF-P-006', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'specialist_roles_and_emergency',
        headingAr: 'توزيع أدوار المختصين والتدخل الطارئ العاجل',
        headingEn: 'Specialist Team Roles and Urgent Emergency Escalation',
        epistemicTag: 'P',
        bodyAr:
          'يختصر فهم التخصص الصحيح سنواتٍ من التيه والقلق على الأسر، دون إلغاء التكامل بينها: طبيب الأعصاب يفحص الدماغ والأعصاب والصرع والسكتات وتدهور الحركة أو الذاكرة العضوي؛ وطبيب النمو والسلوك أو طبيب الأطفال يتابع مؤشرات النمو المبكرة؛ والطبيب النفسي يشخّص الاضطرابات النفسية والنمائية المعقدة ويشرف على التقييم الدوائي عند الحاجة؛ والأخصائي النفسي السريري والتربوي يقدّم الاختبارات والعلاج النفسي والتكييفات التعليمية؛ وأخصائيو النطق والعلاج الوظيفي يدعمون التواصل والمهارات الحياتية.\n\nوفي جميع الأحوال، عند ظهور علامات عصبية حادة مفاجئة — مثل ضعف مفاجئ في الوجه أو الأطراف، أو تعثر فجائي في الكلام، أو نوبة تشنج، أو هبوط مفاجئ في الوعي، أو تشوّش ذهني حاد — يجب طلب الإسعاف وخدمات الطوارئ المحلية فورًا دون تقديم أي إجراءات منزلية خطرة أو انتظار.',
        bodyEn:
          'Knowing which specialist leads each question saves families years of confusion while preserving teamwork: neurologists evaluate structural and electrical brain or nerve conditions such as epilepsy, stroke, movement, and degenerative disorders; developmental pediatricians track early milestones; psychiatrists assess complex psychiatric and neurodevelopmental presentations and oversee medication when indicated; clinical and educational psychologists administer assessments, therapy, and learning accommodations; and speech and occupational therapists build communication and daily-life skills.\n\nWhenever sudden acute neurological warning signs appear—such as abrupt facial or limb weakness, sudden trouble speaking, seizures, sudden drop in alertness, or acute confusion—contact local emergency medical services immediately without delay or hazardous home interventions.',
        bulletsAr: [
          'تمييز عملي: لا تُلغي أهمية التغذية والرياضة والنوم والطمأنينة الإيمانية حاجة الإنسان للفحص الطبي الصحيح عندما تظهر أعراض تستدعي التقييم.',
          'قاعدة الأمانة المعرفية: لا يُقدَّم الدعاء أو الرقية أو النصائح العامة بديلًا عن الفحص العصبي أو التأهيل أو الرعاية الطبية اللازمة.',
        ],
        bulletsEn: [
          'Practical distinction: nutrition, movement, sleep, and spiritual comfort matter deeply, yet never remove the need for proper medical assessment when warning symptoms arise.',
          'Epistemic integrity rule: prayer, spiritual care, and general advice are never presented as substitutes for neurological evaluation, rehabilitation, or clinical treatment.',
        ],
        citationIds: ['REF-P-005', 'REF-P-008', 'REF-P-002'],
      },
      {
        key: 'balkhi_heritage_and_pillars',
        headingAr: 'التكامل التراثي الواعي والأركان الأخلاقية الثلاثة',
        headingEn: 'Aware Heritage Synthesis and the Three Ethical Pillars',
        epistemicTag: 'I',
        bodyAr:
          'يمثّل كتاب «مصالح الأبدان والأنفس» لأبي زيد البلخي خطوةً تاريخية مبكرة في التمييز بين الاعتلالات البدنية والعوارض النفسية، وتحتفي به الموسوعة في موقعه التاريخي دون إسقاط مصطلحات القرن الحادي والعشرين عليه. وتعود الأركان الثلاثة لتجمع شمل الكتاب الخامس من المجلد الخامس: فالزهد يحرّر الأسر من خرافات العيب الاجتماعي بسبب زيارة طبيب الأعصاب أو النفسي؛ والفروسية تقتضي قول الحقيقة العلمية وإنصاف كل إنسان وحمايته من التمييز والإهمال؛ والرحمة تجعل طريق الرعاية واضحًا ورحيمًا يحفظ الكرامة الإنسانية الثابتة في كل حال.',
        bodyEn:
          'Abu Zayd al-Balkhi’s Masalih al-Abdan wa al-Anfus stands as an early historical milestone differentiating somatic ailments from psychological distress—honored here in its proper historical context without projecting twenty-first-century manuals backward. Together the three pillars close this book cleanly: zuhd strips away social shame around visiting a neurologist or psychiatrist; chivalry speaks scientific truth and defends vulnerable people against discrimination or neglect; and mercy keeps pathways to care clear, humane, and anchored in fixed human dignity.',
        citationIds: ['REF-T-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«إذا كان الاضطراب في الدماغ فلا دور للعلاج النفسي أو التأهيل التربوي»: غير صحيح؛ الدعم النفسي والسلوكي والتربوي والتكييف البيئي يُحدث فارقًا جوهريًا في جودة الحياة حتى في الحالات ذات الأساس العصبي أو النمائي.',
      '«الأعراض السلوكية تعني دائمًا مرضًا نفسيًا وليس جسديًا أو عصبيًا»: خطأ خطير قد يؤخّر اكتشاف التهابات أو صرع أو اضطرابات استقلابية أو غددية قابلة للعلاج.',
      '«طلب المساعدة الطبية يضعف التوكل»: فهم مغلوط؛ التداوي واللجوء إلى أهل الاختصاص من تمام الأخذ بالأسباب وحفظ الأمانة.',
    ],
    misconceptionsEn: [
      '"If a condition involves the brain, psychotherapy or educational support has no role": inaccurate; psychological, behavioral, rehabilitative, and environmental supports markedly improve quality of life even in neurological and neurodevelopmental conditions.',
      '"Behavioral symptoms are always purely psychiatric, never medical or neurological": a dangerous error that can delay catching treatable infections, seizures, thyroid issues, or metabolic disturbances.',
      '"Seeking medical evaluation undermines trust in God": a mistaken view; consulting qualified specialists is responsible stewardship of life and health.',
    ],
    faqsAr: [
      {
        q: 'بمن أبدأ إذا احترت هل المشكلة عصبية أم نمائية أم نفسية؟',
        a: 'البداية العملية الآمنة هي طبيب الأسرة أو طبيب الأطفال (للصغار) لإجراء فحص طبي مبدئي وتوجيه إحالة دقيقة إلى التخصص المناسب — أو الطوارئ المحلية مباشرةً إذا كانت الأعراض مفاجئة وشديدة.',
      },
    ],
    faqsEn: [
      {
        q: 'Where should someone start if unsure whether a concern is neurological, developmental, or psychiatric?',
        a: 'A practical, safe first step is a primary-care physician (or pediatrician for children) for initial screening and targeted referral—or local emergency services immediately whenever symptoms are sudden and severe.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-006', 'REF-P-008', 'REF-P-009', 'REF-T-002', 'REF-I-001'],
  },
};
