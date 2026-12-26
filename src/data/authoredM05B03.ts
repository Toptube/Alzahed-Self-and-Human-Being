import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 20 — Volume V, Book 3 (M05.B03): اضطرابات الوسواس والصدمة
 * (OCD & Trauma-Related Disorders) — Single Book Only
 *
 * All 7 immutable topics from the live M05 structure:
 *   Chapter 1 (C01.S01 — المحور الأساسي: اضطرابات الوسواس والصدمة):
 *     - M05.B03.C01.S01.A01 — الوسواس القهري (Obsessive-Compulsive Disorder) [Encyclopedic Research]
 *     - M05.B03.C01.S01.A02 — الوساوس الدينية (Religious Scrupulosity) [Encyclopedic Research]
 *     - M05.B03.C01.S01.A03 — اضطراب ما بعد الصدمة (PTSD) [Encyclopedic Research]
 *     - M05.B03.C01.S01.A04 — الضغوط النفسية (Chronic Stress) [Analytical Study]
 *     - M05.B03.C01.S01.A05 — الصدمات المركبة (Complex Trauma) [Encyclopedic Research]
 *     - M05.B03.C01.S01.A06 — آليات التعامل والتعافي (Coping & Recovery Pathways) [Analytical Study]
 *   Chapter 2 (C02.S01 — الدعم الأسري والتمييز السريري في الوسواس والصدمة):
 *     - M05.B03.C02.S01.A01 — الأخطاء الأسرية الشائعة في التعامل مع الوسواس القهري والصدمة (Common Family Pitfalls in OCD & Trauma Support) [Encyclopedic Research]
 *
 * Trauma-informed, clinical, ethical & editorial invariants strictly enforced:
 *   - Uses approved bulletsAr / bulletsEn field names only.
 *   - Pure Arabic prose (Arabic-Indic numerals, zero Latin letters/acronyms, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic characters).
 *   - Never equates intrusive thoughts with desires, values, or moral/faith failure.
 *   - Never invents fiqh rules or feeds compulsive reassurance loops; separates clinical care from qualified fiqh guidance.
 *   - Trauma-informed non-graphic writing: never blames victims, never forces recounting, never gives DIY exposure tasks.
 *   - Zero medication dosages, zero advice to stop/alter medication, zero unproven remedies presented as proven cures.
 *   - Zero portraying OCD or trauma survivors as dangerous to others.
 *   - Crisis & self-harm safe messaging aligned with WHO/IASP 2023 (REF-E-002): zero methods, urgent local emergency escalation.
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M05_B03: Record<string, FullArticleContent> = {
  'M05.B03.C01.S01.A01': {
    articleId: 'M05.B03.C01.S01.A01',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-030', 'WRK-007'],
    editorialNoteAr:
      'تأليف ضمن المرحلة العشرين (بحث موسوعي): يشرح اضطراب الوسواس القهري بوضوح علمي وإنساني، مفرّقًا بين الأفكار العابرة والاقتحامية والوساوس المرضية، وبين الوساوس والأفعال القهرية الظاهرة والذهنية، ومؤكدًا أن محتوى الفكرة غير المرغوبة لا يعكس نية صاحبها أو قيمه، دون تحويل المقال إلى علاج ذاتي.',
    editorialNoteEn:
      'Phase 20 authoring (encyclopedic research): explains obsessive-compulsive disorder with scientific and humane clarity—separating passing thoughts, intrusive thoughts, and clinical obsessions, as well as visible and mental compulsions, emphasizing that unwanted thought content never defines character or intent, without turning psychoeducation into DIY therapy.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, psychological, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة لضبط الفروق بين الوسواس القهري والقلق العام والاكتئاب والحالات المتداخلة',
      'مطابقة طبعات وصفحات المراجع المصنفة قيد التحقق الجزئي (البلخي وآرون بيك)',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review of differentials between OCD, generalized anxiety, depression, and overlapping conditions',
      'Manual print-edition and page check for partially verified references (al-Balkhi and Aaron Beck)',
    ],
    sections: [
      {
        key: 'thoughts_obsessions_compulsions',
        headingAr: 'بين الفكرة العابرة والفكرة الاقتحامية واضطراب الوسواس القهري',
        headingEn: 'Passing Thoughts, Intrusive Thoughts, and Clinical Obsessions',
        epistemicTag: 'P',
        bodyAr:
          'تمرّ بعقل كل إنسان تقريبًا أفكارٌ عابرة غريبة أو غير مرغوبة — شكٌّ سريع في إغلاق الباب، أو صورةٌ مزعجة لحظية، أو خاطرٌ يخالف قيمه تمامًا. في الأحوال المعتادة يمضي العقل ويتجاهلها دون توقف. أما في اضطراب الوسواس القهري فتعلق هذه الأفكار أو الصور أو الاندفاعات غير المرغوبة على نحو متكرر ومؤلم، فتثير قلقًا شديدًا أو اشمئزازًا أو شعورًا لا يُطاق بالضيق وعدم الاطمئنان.\n\nويعتمد التقييم العلمي على تمييزٍ دقيق بين مستويات التجربة الذهنية والسلوكية:',
        bodyEn:
          'Nearly everyone experiences stray, odd, or unwanted thoughts—a fleeting doubt about locking the door, an unsettling passing image, or a thought at odds with personal values. Normally the mind lets it pass. In obsessive-compulsive disorder, however, unwanted thoughts, images, or urges recur relentlessly, triggering intense anxiety, disgust, or distressing unease.\n\nCareful clinical understanding separates distinct layers of this experience:',
        bulletsAr: [
          'الأفكار العابرة والاقتحامية: خواطر مفاجئة لا يطلبها الإنسان، قد تحدث للجميع ولا تعني أبدًا رغبة في الفعل أو موافقة قلبية عليها.',
          'الوساوس المرضية: أفكار أو صور أو اندفاعات متكررة ومُلِحّة يرفضها صاحبها عادةً ويجدها مناقضةً لقيمه ونواياه، ومع ذلك تسبّب له عذابًا نفسيًا وتصعُب إزاحتها.',
          'الأفعال القهرية الظاهرة: سلوكيات متكررة يضطر المصاب للقيام بها لتخفيف الضيق مؤقتًا أو درء خطر متوقّع، مثل الغسل المتكرر أو التحقق المبالَغ فيه أو الترتيب وفق قواعد صارمة.',
          'الأفعال القهرية الذهنية أو الداخلية: طقوس غير مرئية للآخرين، مثل تكرار العدّ أو استدعاء عبارات محددة في الذهن، أو المراجعة الداخلية المتواصلة للموقف، أو طلب الطمأنة المتكرر من الآخرين لإسكات الشك.',
        ],
        bulletsEn: [
          'Passing and intrusive thoughts: uninvited flashes that happen to almost everyone and never signify intent, endorsement, or desire to act.',
          'Clinical obsessions: persistent, unwanted thoughts, images, or urges experienced as distressing and ego-dystonic—clashing with the person’s real values and intentions.',
          'Overt compulsions: repetitive visible behaviors performed to temporarily lower distress or avert feared harm, such as excessive washing, checking, or rigid ordering.',
          'Mental or covert compulsions: invisible rituals carried out inside the mind—such as silent counting, repeating phrases, replaying memories mentally, or persistently seeking reassurance to quiet doubt.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'content_does_not_define_person',
        headingAr: 'محتوى الفكرة وحده لا يشخّص ولا يعبّر عن قيم الإنسان',
        headingEn: 'Thought Content Alone Never Diagnoses—or Defines a Person’s Values',
        epistemicTag: 'P',
        bodyAr:
          'من أكثر الأخطاء إيلامًا أن يعتقد المصاب — أو من حوله — أن ورود فكرة مخيفة أو مؤذية يعني أنه يريد تنفيذها فعلًا أو أنه شخص سيئ أو خطر على غيره. ويؤكد الطب النفسي المعاصر عكس ذلك: فالوسواس القهري يستهدف غالبًا أكثر الأشياء قداسةً أو أهميةً لدى الإنسان، ولهذا تحديدًا يصيب صاحبه بالرعب والاشمئزاز حين تخطر الفكرة بباله. ولا يُصوَّر المصابون بالوسواس القهري باعتبارهم مصدر خطر على الآخرين بصورة عامة.\n\nكما أن الحرص المعقول على النظافة أو النظام أو الدقة المهنية أو التدين الصادق لا يُعدّ وسواسًا؛ إنما ينظر المختص في التقييم المهني إلى الوقت المستهلك يوميًا، وحجم المعاناة الداخلية، ودرجة تعطل العمل أو الدراسة أو العلاقات، مع التمييز السريري بين الوسواس القهري وبين القلق العام (الذي تدور فيه المخاوف غالبًا حول مشكلات حياتية واقعية) أو الاكتئاب (حيث يغلب الاجترار الحزين) أو حالات أخرى قد تتداخل أعراضها.',
        bodyEn:
          'One of the most painful misconceptions is believing—either personally or socially—that an alarming thought means the person secretly wants to act on it or poses danger to others. Clinical science consistently shows the opposite: obsessions typically latch onto whatever a person values most, which is precisely why the thoughts provoke horror and revulsion rather than desire. People living with OCD are not generally a danger to others.\n\nSimilarly, healthy care for cleanliness, order, diligence, or sincere faith is not OCD. Professional evaluation weighs time consumed daily, depth of distress, and functional disruption across work, study, or relationships—carefully differentiating OCD from generalized anxiety (which centers more on realistic everyday problems), depressive rumination, and other overlapping conditions.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-004'],
      },
      {
        key: 'evidence_based_care_boundaries',
        headingAr: 'المعالجة العلمية التخصصية وحدود التثقيف النفسي',
        headingEn: 'Evidence-Based Specialist Care and Boundaries of Psychoeducation',
        epistemicTag: 'P',
        bodyAr:
          'رغم أن الفعل القهري يمنح راحةً لحظيةً سريعة، فإنه يُبقي حلقة الوسواس حيّةً ويعلّم الدماغ أن الفكرة كانت حقًا خطرًا يتطلب الطقس لإيقافه. ولذلك تعتمد الأطر العلاجية النفسية المعتمدة — وعلى رأسها العلاج المعرفي السلوكي وتقنية التعرّض ومنع الاستجابة — على مساعدة المصاب تدريجيًا وبإشراف مختص مؤهل على التوقف عن تغذية الحلقة وتقبّل قدرٍ محتمل من عدم اليقين دون الانصياع للطقس القهري.\n\nوتؤكد هذه الموسوعة التمييز الواضح بين التثقيف النفسي والعلاج الفردي: فهي تشرح مبدأ العلاج فقط دون تقديم تمارين تعرض ذاتي غير مشرفة. وفي بعض الحالات المتوسطة أو الشديدة قد يناقش الطبيب النفسي خيارات دوائية مناسبة كجزء من خطة طبية فردية؛ ولا تُذكر هنا جرعات، ولا يُنصح أبدًا بإيقاف دواء أو تغييره خارج إشراف الطبيب. كما يتكامل دور الطبيب النفسي (للتشخيص الطبي والمتابعة الدوائية عند الحاجة) مع دور الأخصائي النفسي السريري والمعالج المؤهل. وقد رصد أبو زيد البلخي قديمًا في «مصالح الأبدان والأنفس» أثر الأفكار المتسلطة في استنزاف النفس، ودعا إلى العناية والتلطف لا القسوة، مع حفظ الفصل المنهجي بين وصفه التاريخي والتشخيص الطبي الحديث.',
        bodyEn:
          'Although a compulsion brings momentary relief, it sustains the obsession loop by teaching the brain that the thought truly demanded a ritual for safety. Evidence-based psychological treatments—foremost cognitive behavioral therapy incorporating exposure and response prevention—help individuals gradually, under qualified supervision, step out of the ritual cycle and tolerate ordinary uncertainty.\n\nThis encyclopedia keeps psychoeducation distinct from treatment: it explains clinical principles without offering unsupervised DIY exposure exercises. In moderate or severe cases, a psychiatrist may discuss medication options as part of an individualized medical plan; no dosages or medication-adjustment instructions appear here. Psychiatrists handle medical diagnosis and prescribing when indicated, while clinical psychologists and licensed therapists deliver structured psychotherapy. Centuries ago, Abu Zayd al-Balkhi noted in Masalih al-Abdan wa al-Anfus how persistent distressing thoughts drain the self and called for gentle care rather than harshness—read historically without equating his terms directly with modern manuals.',
        bulletsAr: [
          'مثال توضيحي عام: شخص يتفقد قفل الموقد خمس عشرة مرة قبل الخروج رغم رؤيته إياه مغلقًا، ثم يعود في منتصف الطريق ليتأكد مرة أخرى فيتأخر عن عمله ويعاني من إرهاق وإحراج؛ الخلل ليس في إهماله بل في حلقة الشك المُلِحّ التي تستهلك وقته.',
          'الموارد الروحية والداعمة: قد تُعين السكينة الإيمانية والصحبة المتفهمة على تحمّل مشقة العلاج لمن يرغب فيها، لكنها لا تحلّ محل التقييم النفسي أو الطبي المتخصص.',
        ],
        bulletsEn: [
          'Illustrative example: a person checks the stove fifteen times despite clearly seeing it turned off, then turns back halfway to work out of agonizing doubt; the issue is not carelessness, but a demanding doubt loop consuming time and peace.',
          'Supportive resources: personal faith and understanding companionship can help sustain patience during recovery for those who desire them, without replacing specialist assessment or clinical care.',
        ],
        citationIds: ['REF-P-001', 'REF-P-003', 'REF-T-002', 'REF-P-008'],
      },
      {
        key: 'pillars_and_dignity',
        headingAr: 'الزهد والفروسية والرحمة في فهم الوسواس القهري',
        headingEn: 'Zuhd, Chivalry, and Mercy in Understanding OCD',
        epistemicTag: 'I',
        bodyAr:
          'يتجلّى الزهد هنا في التحرر من عبودية مطاردة اليقين المطلق والكمال المستحيل، وألا تُسلِّم الإنسان حياته لطغيان فكرة عابرة أو لوصمة المجتمع. وتتمثّل الفروسية في الشجاعة بالاعتراف بالحاجة إلى مختص والصدق في وصف المعاناة دون خجل، والإنصاف في رفض اتهام المصابين بالوسواس بالسوء أو الخطر. أما الرحمة فميزانها أن نرى حجم الاستنزاف الصامت الذي يبذله المصاب، فنُحفظ خصوصيته وحدوده دون استهزاء أو إذلال.',
        bodyEn:
          'Here zuhd means stepping free from slavery to absolute certainty and impossible perfection, refusing to surrender life to intrusive alarm or social stigma. Chivalry appears in the courage to ask for help, speak honestly about distress, and reject unfair labels casting sufferers as bad or dangerous. Mercy sees the silent exhaustion behind rituals and guards privacy and dignity without mockery.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«من يحب الترتيب أو النظافة مصاب بالوسواس القهري»: غير صحيح؛ النظام والنظافة عادات طبيعية صحية، أما الوسواس القهري فمعاناة قسرية مؤلمة تستهلك الوقت وتُعطّل الحياة.',
      '«مجرد ورود فكرة مؤذية أو منافية للقيم يثبت أن صاحبها ينوي فعلها»: خطأ علمي وأخلاقي جسيم؛ وجود الفكرة ورفض صاحبها المؤلم لها يعكسان صراعًا وسواسيًا لا رغبة ولا خطرًا عامًا.',
      '«الأفعال القهرية لا تكون إلا حركية ظاهرة»: غير دقيق؛ كثير من المصابين ينفّذون طقوسًا ذهنية صامتة لا يراها أحد.',
    ],
    misconceptionsEn: [
      '"Anyone who likes neatness or cleanliness has OCD": inaccurate; orderly habits are healthy, whereas OCD involves painful, unwanted distress and time-consuming impairment.',
      '"Having a disturbing thought means the person intends to act on it": scientifically and ethically false; intense distress at the thought reflects an obsessional trap, not hidden intent or general danger.',
      '"Compulsions are always visible physical actions": incomplete; many individuals perform silent mental rituals invisible to onlookers.',
    ],
    faqsAr: [
      {
        q: 'هل يختفي الوسواس القهري إذا ركّزت في إبعاد الفكرة بالقوة؟',
        a: 'عادةً يؤدي قمع الفكرة بالقوة ومجادلتها إلى نتيجة عكسية فيزيد توتر الدماغ ويلتصق بها أكثر. تساعد الأساليب العلاجية المعتمدة مع المختص على تغيير أسلوب التعامل مع الفكرة دون الانصياع لطقوسها.',
      },
      {
        q: 'هل يمكنني تطبيق تمارين التعرّض ومنع الاستجابة بمفردي من الإنترنت؟',
        a: 'لا يُنصح ببدء تمارين مواجهة قاسية ذاتيًا دون تقييم متخصص؛ فالتدرّج السليم وتفريق الوسواس عن الصدمة أو القلق أو الاكتئاب يحتاجان إلى إشراف مختص مؤهل يضمن السلامة والفاعلية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does OCD go away if I force unwanted thoughts out of my mind?',
        a: 'Aggressive thought suppression usually backfires, heightening alertness and making the thought stick harder. Evidence-based therapy with a qualified clinician focuses on changing how you respond rather than battling the thought.',
      },
      {
        q: 'Should I run exposure and response prevention exercises alone from the internet?',
        a: 'DIY intense exposure without prior assessment is not recommended; safe pacing and distinguishing OCD from trauma, anxiety, or depression call for guidance from a trained professional.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-004', 'REF-P-008', 'REF-T-002', 'REF-I-001'],
  },

  'M05.B03.C01.S01.A02': {
    articleId: 'M05.B03.C01.S01.A02',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-014', 'WRK-007', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة العشرين (بحث موسوعي شديد الحساسية): يفصل بصرامة بين الورع والتدين والسؤال الشرعي الطبيعي وبين الوسواس القهري ذي الطابع الديني أو الأخلاقي، ويحظر إصدار فتاوى أو تشخيصات عقائدية أو تعزيز دوائر طلب الطمأنة القهرية، مع إحالة السؤال الفقهي لأهل العلم والعارض النفسي للمختص الطبي والنفسي.',
    editorialNoteEn:
      'Phase 20 authoring (sensitive encyclopedic research): draws strict boundaries between sincere piety, natural religious inquiry, and religious/moral scrupulosity OCD—avoiding fabricated rulings, judgments of faith, or endless reassurance loops, referring genuine jurisprudence to qualified scholars and clinical symptoms to qualified mental health clinicians.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والفقهية والطبية النفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia/fiqh, psychiatric, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة شرعية وفقهية بشرية مستقلة للتحقق من الفصل الدقيق بين الإحالة الفقهية والعلاج النفسي دون وضع قواعد فقهية غير مسندة',
      'مراجعة طبية نفسية بشرية مستقلة لضمان عدم تعزيز دوائر طلب الطمأنة القهرية في نص المقال',
      'مطابقة طبعات وصفحات مرجعي ابن القيم (إغاثة اللهفان) والبلخي المصنفين قيد التحقق الجزئي',
    ],
    openVerificationItemsEn: [
      'Independent human Sharia/fiqh review verifying clean separation between jurisprudential referral and clinical care without ungrounded rulings',
      'Independent human psychiatric review ensuring article copy avoids feeding compulsive reassurance loops',
      'Manual print-edition and page check for partially verified references (Ibn al-Qayyim and al-Balkhi)',
    ],
    sections: [
      {
        key: 'piety_inquiry_vs_scrupulosity',
        headingAr: 'الفارق الجوهري بين الورع والسؤال الديني وبين الوسواس القهري الديني',
        headingEn: 'Sincere Piety, Natural Inquiry, and Religious Scrupulosity',
        epistemicTag: 'P',
        bodyAr:
          'يتخذ اضطراب الوسواس القهري أحيانًا محتوى دينيًا أو أخلاقيًا شديد الحساسية فيُعرَف سريريًا بالوسواس القهري ذي الطابع الديني أو الأخلاقي. وفي هذا النمط تدور الأفكار الاقتحامية حول مخاوف متسلطة مثل صحة النية أو الطهارة أو ألفاظ العبادة أو الخوف القاهر من الكفر أو الخطيئة أو إيذاء الآخرين أخلاقيًا — على الرغم من شدة حرص الشخص ومحبته للدين.\n\nولذلك لا يجوز أبدًا الخلط بين ثلاث حالات مختلفة تمامًا:',
        bodyEn:
          'Obsessive-compulsive disorder sometimes centers on deeply held religious or moral themes, known clinically as scrupulosity. Intrusive thoughts may revolve around purity, valid intention, ritual wording, fear of blasphemy, or fear of moral harm—precisely because the person cares deeply about integrity and faith.\n\nThree very different experiences must never be blended together:',
        bulletsAr: [
          'التدين السليم والورع المتزن: يبعث على السكينة واليسر وحسن الخلق، ويتسع للتصحيح الهادئ عند الخطأ دون رعب دائم أو تكرار منهك.',
          'السؤال الديني والشك العابر: استفسار طبيعي أو تساؤل عابر يبحث عن معرفة هادئة، ويستقر غالبًا حين يصل صاحبه إلى إجابة موثقة من أهل الاختصاص.',
          'الوسواس القهري ذو الطابع الديني: أفكار وشكوك اقتحامية مؤلمة تتكرر بإلحاح قاسٍ لا يهدأ حتى بعد سماع الجواب، وتدفع صاحبها إلى إعادة العبادات أو المراجعة الذهنية أو الفحص المستمر للنية، مما يستهلك وقته ويُفقده طمأنينة العبادة وحياته اليومية.',
        ],
        bulletsEn: [
          'Healthy piety and balanced conscience: fosters serenity, ease, and sound character, allowing quiet correction after genuine mistakes without unrelenting dread.',
          'Natural inquiry and passing doubt: ordinary curiosity or occasional questions seeking clarity, typically settling once answered reliably.',
          'Religious scrupulosity OCD: relentless, painful intrusive doubts that refuse to quiet even after receiving answers—driving repeated rituals, mental review, or agonizing checks of inner intention that drain daily life and joy in worship.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002'],
      },
      {
        key: 'intrusive_thoughts_not_faith_defect',
        headingAr: 'ورود الفكرة غير المرغوبة لا يحكم على إيمان الإنسان ولا نيته',
        headingEn: 'Unwanted Thoughts Do Not Judge Faith or Inner Intent',
        epistemicTag: 'I',
        bodyAr:
          'من أخطر ما يقع فيه المصاب أو من يقدّم له نصيحة غير مختصة أن تُفسَّر الفكرة الدينية غير المرغوبة باعتبارها دليلًا على فساد العقيدة أو خبث النية أو «نقص الإيمان» أو تشخيصًا تلقائيًا بالشيطان. فهذه الموسوعة ليست جهةً تصدر أحكامًا على إيمان الأشخاص أو نواياهم، ولا تنسب تشخيصًا طبيًا حديثًا إلى نص شرعي لم يذكره.\n\nوقد نبّه علماء التراث الإسلامي أنفسهم إلى خطورة الاسترسال مع الوساوس؛ وتناول ابن قيم الجوزية في «إغاثة اللهفان» صور المبالغة في التشدد والشكوك في الطهارة والعبادة بعين نقدية رحيمة تنهى عن التعنت والمشقة، كما سبق البلخي في ملاحظة أثر الخواطر المتسلطة على راحة النفس. ومع ذلك تلتزم قراءتنا المعاصرة بالفصل المنهجي التام: فالمرجع التراثي يوضح المعنى التاريخي والإنساني في رفض المشقة، بينما يتولى الطبيب النفسي والمختص السريري تشخيص الاضطراب ومعالجته.',
        bodyEn:
          'One of the gravest harms occurs when an unwanted religious thought is treated as proof of corrupt belief, bad intent, weak faith, or an automatic spiritual diagnosis. This encyclopedia never sits in judgment of anyone’s faith or heart, and never projects modern clinical diagnoses onto scriptural texts that did not define them.\n\nClassical scholars themselves warned against feeding obsessive doubt: Ibn al-Qayyim critically addressed harsh over-scrupulosity in worship within Ighathat al-Lahfan, opposing needless self-torment, while al-Balkhi noted the exhausting toll of persistent thoughts. Disciplined modern reading keeps both domains separate: heritage illuminates compassion and ease, whereas psychiatric evaluation diagnoses and treats OCD.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-T-007', 'REF-T-002', 'REF-I-001'],
      },
      {
        key: 'reassurance_trap_and_dual_referral',
        headingAr: 'خطر دوائر الطمأنة القهرية والفصل بين السؤال الفقهي والعرض النفسي',
        headingEn: 'Avoiding Reassurance Loops and Separating Fiqh from Clinical Care',
        epistemicTag: 'P',
        bodyAr:
          'حين يشتد الخوف، قد يلجأ المصاب إلى سؤال الأهل أو البحث المتواصل عبر الإنترنت أو تكرار سؤال المفتي عن المسألة نفسها مرات ومرات. وتكشف الخبرة السريرية أن الإجابات المطمئنة المتكررة — مهما بدت لطيفة — قد تعمل كفعل قهري يخفف القلق دقائق ثم يعيد الشك أقوى وأشد.\n\nلذلك تقوم الحكمة العملية على مسارين متكاملين ومنفصلين بوضوح: لا تضع هذه الموسوعة قواعد فقهية من عندها ولا تنسب أحكامًا لمذهب دون مصدر موثق، بل تُحيل المسألة الفقهية الحقيقية إلى عالم أو مفتٍ مؤهل موثوق مع احترام تنوع المذاهب والاجتهادات؛ وتحيل العرض النفسي القهري المتكرر إلى طبيب نفسي أو أخصائي نفسي سريري مؤهل لمعالجة الحلقة ذاتها. ولا يُشجَّع المصاب أبدًا على إعادة العبادات أو تكرار الطهارة أو التحقق بصورة قهرية.',
        bodyEn:
          'When dread peaks, a sufferer often asks family, searches online, or repeatedly contacts religious advisers with the exact same question. Clinical experience shows that repeated reassurance—however kind—frequently acts like a compulsion, soothing panic briefly before returning sharper doubt.\n\nSound practice therefore maintains two distinct, respectful pathways: this encyclopedia never invents legal rulings or attributes unverified positions to schools of jurisprudence. Genuine jurisprudential questions belong with a qualified, trustworthy scholar (respecting recognized scholarly differences), while recurring compulsive symptoms belong with a qualified psychiatrist or clinical psychologist trained to treat the OCD cycle. Repeating acts of worship or checking compulsively is never encouraged.',
        citationIds: ['REF-P-001', 'REF-P-003', 'REF-P-008'],
      },
      {
        key: 'compassion_without_blame',
        headingAr: 'العبادة ليست موضع اتهام والرحمة لا تفرض اختبارًا على القلوب',
        headingEn: 'Worship Is Never on Trial and Mercy Protects the Hurting Heart',
        epistemicTag: 'I',
        bodyAr:
          'من الضروري حماية مقام العبادة من أن تُصوَّر بوصفها سبب المرض، وحماية المريض من أن يُحمَّل مسؤولية مرضه الأخلاقية. فالزهد يحرر المؤمن من هوس الكمال المستحيل ومن استعباد القلق القاسي؛ والفروسية تمنح الشجاعة لطلب العلاج دون خوف من وصم الناس؛ والرحمة تُبقي الباب مفتوحًا أمام العافية واليسر، بعيدًا عن إدانة المتألمين أو استغلالهم بوعود غير موثقة.',
        bodyEn:
          'Worship is never the villain behind illness, and a patient is never morally guilty for experiencing intrusive doubts. Zuhd relieves the believer from pursuing impossible perfection and living under anxious tyranny; chivalry encourages honest help-seeking without fear of shame; and mercy preserves dignity and gentleness free from condemnation or exploitation.',
        citationIds: ['REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الوساوس الدينية دليل على أن الشخص منافق أو سيئ النية»: غير صحيح إطلاقًا؛ كراهية المصاب لتلك الخواطر وألمه الشديد منها يميّزان الوسواس القهري عن الاعتقاد أو القصد الحقيقي.',
      '«الإكثار من إعادة العبادة أو تكرار السؤال حتى يطمئن القلب تمامًا هو العلاج»: خطأ؛ هذا النمط يغذي حلقة الوسواس ويضاعف المشقة مع الوقت.',
      '«يكفي أن أقرأ فتوى عامة على الإنترنت كلما عادت الفكرة لأتعافى»: القراءة المتكررة للطمأنينة تتحول أحيانًا إلى طقس قهري، بينما يعالج المختص النفسي آلية الشك ذاتها مع بقاء المسألة الفقهية لأهل العلم.',
    ],
    misconceptionsEn: [
      '"Religious obsessions prove hypocrisy or evil intent": completely false; the sufferer’s pain and revulsion toward the thoughts separate OCD from genuine belief or intention.',
      '"Repeating worship or asking the same question until feeling 100% certain cures it": mistaken; that pattern strengthens the obsession loop and multiplies distress.',
      '"Searching online rulings whenever the thought returns resolves scrupulosity": compulsive reassurance-seeking keeps the loop active; genuine legal questions go to qualified scholars once, while OCD itself requires clinical care.',
    ],
    faqsAr: [
      {
        q: 'هل يجب عليّ أن أجزم في كل لحظة ما إذا كانت الفكرة تساؤلًا طبيعيًا أم وسواسًا؟',
        a: 'محاولة التحقق القهري الدائم من نوع الفكرة قد تصبح نفسها جزءًا من الحلقة؛ والمؤشر الأوضح للمراجعة المهنية هو التكرار المرهِق واستهلاك الوقت والعجز عن التوقف عن الإعادة أو الفحص، فيُستحسن عرض الأمر على مختص نفسي مؤهل.',
      },
      {
        q: 'هل ينوب الطبيب النفسي عن المفتي أو المفتي عن الطبيب النفسي؟',
        a: 'لكلٍّ مجاله المعتبر: يوضّح المفتي المؤهل الحكم الفقهي للمسألة الحقيقية بيسر وعلم، ويتولى الطبيب النفسي أو الأخصائي السريري تشخيص الوسواس القهري وعلاجه علميًا. وتكامل التخصصين دون تداخل يرفع الحرج ويحفظ السلامة.',
      },
    ],
    faqsEn: [
      {
        q: 'Do I need to analyze constantly whether each thought is normal or OCD?',
        a: 'Trying endlessly to prove what a thought "really is" often becomes a mental ritual itself. The practical sign to consult a clinician is distressing repetition, lost time, and feeling trapped in checking or repeating.',
      },
      {
        q: 'Does a clinician replace a religious scholar, or vice versa?',
        a: 'Each honors a distinct domain: a qualified scholar clarifies genuine jurisprudential questions, while a psychiatrist or clinical psychologist evaluates and treats OCD. Respecting both roles prevents confusion and relieves needless burden.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-008', 'REF-T-007', 'REF-T-002', 'REF-Q-001', 'REF-S-001', 'REF-I-001'],
  },

  'M05.B03.C01.S01.A03': {
    articleId: 'M05.B03.C01.S01.A03',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-032', 'WRK-035', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة العشرين (بحث موسوعي مراعٍ للصدمة النفسية): يشرح اضطراب ما بعد الصدمة والفرق بينه وبين الاستجابة الطبيعية للحدث المؤلم، ويفصّل المحاور الأربعة للأعراض وفق الدليلين التشخيصيين المعتمدين، دون أوصاف تصويرية صادمة أو إجبار على السرد أو لوم للضحية.',
    editorialNoteEn:
      'Phase 20 authoring (trauma-informed encyclopedic research): explains PTSD versus normal stress reactions across the four recognized symptom domains without graphic descriptions, forced recounting, or victim-blaming, distinguishing psychoeducation from formal diagnosis.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية النفسية والطارئة واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, emergency, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة لضبط وصف محاور أعراض اضطراب ما بعد الصدمة وحدود التقييم التفريقي',
      'مطابقة طبعات وصفحات مرجع بولبي المصنف قيد التحقق الجزئي',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review of PTSD symptom clusters and differential diagnosis boundaries',
      'Manual print-edition and page check for partially verified Bowlby reference',
    ],
    sections: [
      {
        key: 'event_vs_response_vs_ptsd',
        headingAr: 'الحدث المؤلم لا يساوي تلقائيًا اضطراب ما بعد الصدمة',
        headingEn: 'A Painful Event Does Not Automatically Equal PTSD',
        epistemicTag: 'P',
        bodyAr:
          'من الضروري التفريق منذ السطر الأول بين «الحدث الصعب أو الصادم» نفسه وبين «الاستجابة النفسية له» وبين «اضطراب ما بعد الصدمة» بوصفه تشخيصًا طبيًا محددًا. فالأشخاص قد يمرّون بالحدث المؤلم نفسه ويستجيبون بطرق بالغة الاختلاف تبعًا لظروفهم وتاريخهم الصحي وشبكة الدعم المحيطة بهم ومعنى الحدث لديهم.\n\nوالارتباك واضطراب النوم والحذر الشديد بعد تجربة مخيفة أو حادث أو فقد مفاجئ قد تمثّل استجابةً طبيعيةً مؤقتةً للجهاز العصبي وهو يحاول استعادة شعوره بالأمان. لا يُقيَّم اضطراب ما بعد الصدمة لمجرد التعرض لحدث مؤلم أو وجود عرض واحد، بل عندما تستمر أنماط محددة من الأعراض فترةً ممتدة وبشدة ملحوظة تُعطّل الحياة اليومية وتحتاج إلى تقييم مهني متكامل.',
        bodyEn:
          'First and foremost, separate the distressing event itself, the human response to it, and post-traumatic stress disorder as a specific clinical diagnosis. Two people can live through the exact same event and react very differently based on prior history, context, support networks, and personal meaning.\n\nUnsettled sleep, heightened alertness, and intense emotion right after a frightening incident often reflect normal short-term nervous-system protection trying to restore safety. PTSD is never diagnosed solely because trauma occurred or a single symptom appeared; clinicians look for sustained, clinically significant symptom clusters causing functional disruption over time.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-001'],
      },
      {
        key: 'four_symptom_domains',
        headingAr: 'المحاور الأربعة للأعراض وفق التصنيفات الطبية المعتمدة',
        headingEn: 'Four Symptom Domains in Recognized Diagnostic Frameworks',
        epistemicTag: 'P',
        bodyAr:
          'تُجمع الأعراض التي يقيّمها المختص في اضطراب ما بعد الصدمة — وفق الدليل التشخيصي والإحصائي للاضطرابات النفسية في طبعته الخامسة المراجعة، والتصنيف الدولي للأمراض في إصداره الحادي عشر — في أربعة محاور مترابطة تختلف شدتها وصورتها من شخص لآخر:',
        bodyEn:
          'Diagnostic manuals—including the Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR) and the International Classification of Diseases (ICD-11)—organize evaluated PTSD symptoms across four interconnected domains that manifest differently from person to person:',
        bulletsAr: [
          'إعادة المعايشة والأعراض الاقتحامية: ذكريات مؤلمة متكررة لا يستدعيها الشخص، أو أحلام مزعجة متصلة بالحدث، أو استرجاعات ذهنية وجسدية حادة تشعر المرء أحيانًا وكأن الخطر يعود الآن.',
          'التجنّب: محاولة الابتعاد عن الأفكار أو المشاعر أو الأماكن أو الأشخاص أو المحادثات التي تذكّر بالتجربة المؤلمة، حفاظًا على النفس من فرط الألم.',
          'التغيرات السلبية في المزاج والتفكير: شعور ممتد بعدم الأمان، أو صعوبة في الثقة بالآخرين، أو لوم قاسٍ للذات رغم عدم مسؤوليتها عن الحدث، أو خدر عاطفي وانكماش في القدرة على الفرح والارتباط.',
          'فرط الاستثارة والتأهب: سرعة الجفول والاستجابة الحادة للضوضاء، أو يقظة مفرطة لمخاطر غير موجودة، أو صعوبة في التركيز والنوم، أو حدة في التوتر وسرعة الانفعال.',
        ],
        bulletsEn: [
          'Re-experiencing and intrusive symptoms: uninvited distressing memories, trauma-related nightmares, or intense flashbacks making past threat feel suddenly present.',
          'Avoidance: stepping away from thoughts, feelings, places, people, or conversations tied to reminders of the event in an effort to protect against overwhelm.',
          'Negative shifts in mood and cognition: lingering loss of safety, strained trust, harsh self-blame despite not being responsible for the harm, emotional numbness, or shrinking capacity for warmth and joy.',
          'Hyperarousal and reactivity: exaggerated startle responses, constant scanning for threat, disrupted sleep or focus, and persistent tension or irritability.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-005'],
      },
      {
        key: 'complexity_of_memory_and_care',
        headingAr: 'تعقيد الذاكرة والحق في الصمت ومسارات التقييم المهني',
        headingEn: 'Complexity of Memory, the Right to Silence, and Clinical Assessment',
        epistemicTag: 'P',
        bodyAr:
          'تشير علوم الأعصاب المعرفية إلى أن الذاكرة والاستجابة للضغط الشديد عمليتان معقدتان؛ فلا يصح اختزال اضطراب ما بعد الصدمة في مشهد واحد أو تفسير مبسّط أو قطعي. ولا تُشخِّص قائمة أعراض حالةً فردية، بل يتطلب التشخيص مقابلة سريرية متخصصة تميّز الاضطراب عن القلق والاكتئاب والحالات الطبية أو العصبية الأخرى وتأخذ السياق الثقافي والشخصي في الاعتبار.\n\nوتؤكد الكتابة المراعية للصدمة قاعدةً إنسانية صارمة: لا يجوز إجبار المصاب على سرد تفاصيل التجربة المؤلمة أو استعادة ذكرياتها أمام الأسرة أو الأصدقاء أو في أي موقف غير آمن، بل يُحترم حقه الكامل في الصمت والاختيار وتحديد وتيرة الحديث. وتعتمد العلاجات المتخصصة المراعية للصدمة على استعادة الإحساس بالأمان أولًا، وتُدار حصرًا بواسطة مختصين مؤهلين لا عبر تمارين ذاتية عشوائية.',
        bodyEn:
          'Cognitive neuroscience underscores that memory and extreme stress responses are complex, dynamic processes—never reducible to one single snapshot or simplistic formula. No symptom checklist diagnoses an individual; formal assessment requires a trained clinician differentiating PTSD from anxiety, depression, and physical or neurological conditions in cultural context.\n\nTrauma-informed ethics safeguard one firm boundary: never pressure a survivor to recount graphic details or revisit painful memories for family, friends, or informal advice. The person holds full rights over silence, pacing, and choice. Specialized trauma-focused therapies begin by establishing safety and belong strictly in qualified clinical hands—not unsupervised self-guided exercises.',
        citationIds: ['REF-P-001', 'REF-P-005', 'REF-P-006', 'REF-P-009'],
      },
      {
        key: 'dignity_and_safety',
        headingAr: 'حفظ الكرامة ومنع لوم الضحية وإرشادات السلامة عند الأزمات',
        headingEn: 'Protecting Dignity, Ending Victim-Blaming, and Crisis Safety',
        epistemicTag: 'E',
        bodyAr:
          'لا تعبّر استجابات الصدمة عن ضعف أو جبن أو قلة إيمان أو قلة صبر، ولا تُحمَّل الضحية مسؤولية الأذى الذي تعرضت له، كما لا يُنظر إلى الصدمة بوصفها عقوبةً إلهية. فالزهد هنا يحرر الإنسان من قسوة الوصم الاجتماعي؛ والفروسية تحمي المتضرر من الاستغلال والتشكيك؛ والرحمة تعامل صمته وحدوده باحترام عميق.\n\nوإذا ظهرت في أي وقت أفكار لإيذاء النفس أو خطر وشيك — عملًا بمعايير الرسائل الآمنة الصادرة عن منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار — فلا يُترك الشخص وحيدًا، ويُتواصَل فورًا مع خدمات الطوارئ المحلية أو أقرب قسم طوارئ طبي بمرافقة شخص موثوق. لا يُغني هذا المقال أبدًا عن التدخل الطبي العاجل.',
        bodyEn:
          'Trauma responses never signify weakness, cowardice, impatience, or deficient faith; survivors are never responsible for harm done to them, and trauma is never interpreted as divine punishment. Zuhd breaks free from social stigma, chivalry guards survivors against doubt and exploitation, and mercy honors silence and personal pace.\n\nIf thoughts of self-harm or immediate danger ever emerge—aligned with World Health Organization and International Association for Suicide Prevention safe-messaging standards—do not leave the person alone; contact local emergency services or go to the nearest urgent medical facility right away with a trusted companion. Reading can never replace urgent care.',
        citationIds: ['REF-E-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«كل من يتعرض لحادث مؤلم سيُصاب حتمًا باضطراب ما بعد الصدمة»: غير صحيح؛ كثير من الناس يتعافون تدريجيًا بمساندة طبيعية، والتشخيص يحدده المختص وفق الاستمرار والشدة والأثر الوظيفي.',
      '«إخبار الضحية بتفاصيل ما حدث سيشفيها سريعًا»: خطأ؛ إجبار المصاب على السرد أو استعادة الذكريات دون إشراف متخصص قد يفاقم الألم ويعيد إحياء الصدمة.',
      '«اضطراب ما بعد الصدمة يعني أن المصاب ضعيف أو خطر على من حوله»: غير صحيح ومجحف؛ هو استجابة عصبية ونفسية مفهومة لخطر بالغ الشدة ولا يجعل المصاب تهديدًا عامًا للآخرين.',
    ],
    misconceptionsEn: [
      '"Everyone who faces a severe event inevitably develops PTSD": false; many recover steadily with time and support, and diagnosis hinges on persistent, impairing patterns evaluated by a clinician.',
      '"Forcing someone to describe every detail heals trauma faster": harmful; pressured recounting outside safe clinical care can intensify distress and retraumatize.',
      '"PTSD means weakness or danger to others": inaccurate and unfair; it reflects a human threat-system strain following severe harm, not moral failure or general dangerousness.',
    ],
    faqsAr: [
      {
        q: 'هل يمكن أن تظهر أعراض اضطراب ما بعد الصدمة بعد شهور من الحدث؟',
        a: 'نعم، لا تظهر الأعراض لدى الجميع فور وقوع الحدث؛ فقد تتأخر لدى البعض تبعًا للظروف وإحساس الأمان وتراكم الضغوط، ولهذا يُراعى التوقيت والسياق كاملًا في التقييم المهني.',
      },
      {
        q: 'هل من الطبيعي أن أنسى أجزاءً من تجربة صادمة أو أشعر بخدر؟',
        a: 'قد تتأثر الذاكرة والاستجابة العاطفية بالضغط البالغ بطرق معقدة ومتفاوتة من شخص لآخر؛ ولا يُحكم على صدق التجربة أو حدتها بمجرد اكتمال تذكر كل تفصيل فيها.',
      },
    ],
    faqsEn: [
      {
        q: 'Can PTSD symptoms emerge months after a traumatic event?',
        a: 'Yes. Symptoms do not always appear immediately; for some people they surface later depending on safety, circumstances, and added strain, which clinicians weigh during assessment.',
      },
      {
        q: 'Is it normal to have blurry memories or feel numb after trauma?',
        a: 'Extreme stress affects memory and emotional processing in complex, individualized ways. Difficulty recalling every detail never invalidates a person’s experience.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-005', 'REF-P-006', 'REF-P-009', 'REF-E-001', 'REF-E-002', 'REF-I-001'],
  },

  'M05.B03.C01.S01.A04': {
    articleId: 'M05.B03.C01.S01.A04',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-035', 'WRK-034', 'WRK-036', 'WRK-001'],
    editorialNoteAr:
      'تأليف ضمن المرحلة العشرين (دراسة تحليلية): يستعرض آثار الضغوط النفسية المزمنة في الجسد والمناعة والتركيز واتخاذ القرار دون تبسيط أو تهويل، مفرّقًا بين الضغط الحاد العابر والضغط المزمن المستنزف، ومؤكدًا عدم مساواة كل إجهاد باضطراب نفسي أو صدمة.',
    editorialNoteEn:
      'Phase 20 authoring (analytical study): examines the toll of chronic psychological stress on body, immune regulation, cognition, and decision-making without oversimplifying or dramatizing—distinguishing acute helpful stress from exhausting chronic load without equating all strain with clinical disorder.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية والنفسية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human medical, psychological, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية ونفسية بشرية مستقلة لصياغة أثر الضغط المزمن على النوم والمناعة والوظائف التنفيذية دون تعميمات قطعية',
    ],
    openVerificationItemsEn: [
      'Independent human medical and psychological review of phrasing around chronic stress, sleep, immune modulation, and executive function',
    ],
    sections: [
      {
        key: 'acute_vs_chronic_stress',
        headingAr: 'الفرق بين الضغط الحاد العابر والضغط النفسي المزمن',
        headingEn: 'Acute Stress Versus Chronic Psychological Load',
        epistemicTag: 'P',
        bodyAr:
          'الضغط النفسي الحاد القصير — مثل إنجاز مهمة عاجلة أو التعامل مع ظرف طارئ ليوم أو يومين — استجابةٌ تكيفية تحشد الطاقة والانتباه لإتمام المطلوب ثم يعود الجسد بعدها إلى الهدوء والتوازن. أما الضغط النفسي المزمن فيحدث حين تستمر المطالب أو التهديدات اليومية (كالأزمات المالية الممتدة، أو بيئة عمل شديدة التوتر، أو رعاية مريض فترةً طويلة دون دعم) من غير فرص كافية للراحة والتعافي.\n\nولا يعني المرور بضغط مزمن بالضرورة أن الإنسان مصاب باضطراب قلقي أو باضطراب ما بعد الصدمة؛ غير أن استمراره طويلًا يستنزف الاحتياطي الجسدي والذهني ويرفع القابلية للإرهاق والاعتلال الصحي عند إهماله.',
        bodyEn:
          'Short-term acute stress—meeting a tight deadline or handling an unexpected household issue—mobilizes alertness and energy so the body can respond and then return to baseline. Chronic stress arises when demands or threats keep running—prolonged financial strain, hostile workplaces, or unsupported long-term caregiving—without real windows to recover.\n\nCarrying chronic stress does not automatically mean someone has an anxiety disorder or PTSD, yet leaving unrelenting load unaddressed steadily erodes physical and cognitive reserves and heightens vulnerability to exhaustion and illness.',
        citationIds: ['REF-P-005', 'REF-P-004'],
      },
      {
        key: 'body_immunity_and_decisions',
        headingAr: 'كيف يؤثر الضغط المستمر في الجسد والمناعة والقرار؟',
        headingEn: 'How Prolonged Stress Affects Body, Immunity, and Decision-Making',
        epistemicTag: 'P',
        bodyAr:
          'تشير الأدبيات الطبية وعلوم الأعصاب المعرفية إلى أن بقاء منظومة الاستجابة للضغط مُفعَّلةً لمدد طويلة يؤثر بتفاوت فردي في عدة محاور حيوية؛ ولا يُفسَّر أي مرض جسدي بالضغط النفسي وحده دون فحص طبي:',
        bodyEn:
          'Medical and cognitive neuroscience literature shows that prolonged activation of stress-response systems affects multiple domains to varying degrees across individuals—while cautioning never to blame any physical disease solely on stress without proper medical evaluation:',
        bulletsAr: [
          'الجسد والنوم: اضطراب عمق النوم وتقطعه، وشد العضلات، والصداع المتكرر، وإرهاق يصعب تعويضه براحة عابرة، مع اضطرابات هضمية أو تقلب في ضغط الدم عند بعض الأفراد.',
          'المناعة: تشير الأبحاث إلى أن الضغط المزمن قد يُضعف كفاءة التنظيم المناعي بصورة متدرجة لدى بعض الأشخاص؛ غير أن العلاقة متعددة العوامل ولا يجوز الجزم بأن الضغط وحده سبب عدوى أو مرض مزمن بعينه.',
          'الانتباه والقرار: يضغط التوتر المستمر على الذاكرة العاملة والوظائف التنفيذية فيجعل التفكير أضيق أفقًا، ويميل بالإنسان إلى القرارات العاجلة الدفاعية أو التأجيل المرهِق أو صعوبة الموازنة بين الخيارات البعيدة.',
        ],
        bulletsEn: [
          'Body and sleep: fragmented or shallow sleep, muscle tension, tension headaches, lingering fatigue, digestive discomfort, or blood-pressure strain in some people.',
          'Immune regulation: research links chronic stress with gradual shifts in immune balance for some individuals, though outcomes remain multifactorial—stress alone never proves the cause of a specific infection or chronic illness.',
          'Attention and decisions: unrelenting pressure taxes working memory and executive control, narrowing perspective toward rushed defensive choices, exhausting postponement, or difficulty weighing long-term trade-offs.',
        ],
        citationIds: ['REF-P-005', 'REF-P-004', 'REF-P-006'],
      },
      {
        key: 'stewardship_and_pacing',
        headingAr: 'توزيع العبء وحق البدن في الراحة وتوقيت طلب المساندة',
        headingEn: 'Sharing the Load, Honoring Rest, and Seeking Support',
        epistemicTag: 'I',
        bodyAr:
          'يدفع كثير من الناس أنفسهم فوق طاقتهم بدافع الخجل أو التنافس أو الخوف من الفشل، حتى يحين وقت الانهيار. وفي الميزان الأخلاقي الصحيح — كما أرساه هدي النبي صلى الله عليه وسلم في إقرار مبدأ إعطاء البدن والنفس والأهل حقوقهم في حديث سلمان وأبي الدرداء في صحيح البخاري (كتاب الصوم — مع مراعاة فروق الترقيم بين الطبعات) — فإن الاعتراف بالحدود وتخفيف العبء الممكن وطلب المساعدة العملية جزءٌ من الحكمة والأمانة لا من الكسل.\n\nوإذا بدأ الضغط المزمن يُنتج أرقًا متصلًا أو يأسًا أو نوبات هلع أو عجزًا واضحًا عن الأداء اليومي، فإن مراجعة طبيب الرعاية الأولية أو مختص صحة نفسية خطوة وقائية رحيمة.',
        bodyEn:
          'Many people push far past sustainable limits out of shame, rivalry, or fear of falling behind until exhaustion hits. Balanced ethical stewardship—echoed in the authentic Prophetic affirmation in Sahih al-Bukhari (Book of Fasting, noting minor cross-edition numbering variation) that one’s body, soul, and family each carry rightful claims—treats honest limits, rest, and shared responsibility as wisdom rather than laziness.\n\nWhenever chronic strain leads to persistent insomnia, despair, panic surges, or inability to sustain daily roles, consulting a primary-care physician or mental health clinician is a timely, compassionate step.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الإجهاد الشديد الدائم علامة على النجاح والجدّ»: غير صحيح؛ الاستنزاف المزمن يُضعف جودة القرار والإبداع والصحة على المدى البعيد.',
      '«أي ألم أو مرض جسدي في فترة ضغط سببه نفسي بالتأكيد»: خطأ طبي؛ الفحص العضوي يظل ضروريًا دائمًا لاستبعاد الأسباب الجسدية المباشرة.',
    ],
    misconceptionsEn: [
      '"Constant burnout-level stress proves ambition and success": inaccurate; chronic depletion steadily erodes decision quality, clarity, and health.',
      '"Any bodily symptom during a stressful month is purely psychological": medically unsafe; physical symptoms always deserve appropriate medical evaluation.',
    ],
    faqsAr: [
      {
        q: 'هل تكفي إجازة نهاية الأسبوع لإنهاء أثر الضغط المزمن؟',
        a: 'تخفّف الراحة القصيرة حدة الإرهاق مؤقتًا، لكنها نادرًا ما تُصلح مصدر ضغط مزمن يظل قائمًا كل أسبوع؛ لذا يُفيد عادةً الجمع بين فترات استشفاء منتظمة ومعالجة السبب العملي وتوزيع الأعباء.',
      },
    ],
    faqsEn: [
      {
        q: 'Can one restful weekend erase chronic stress?',
        a: 'Brief rest eases immediate fatigue, yet rarely resolves an ongoing structural stressor repeating every week; sustainable relief pairs regular recovery with addressing root demands and sharing responsibilities.',
      },
    ],
    refIds: ['REF-P-004', 'REF-P-005', 'REF-P-006', 'REF-S-001', 'REF-I-001'],
  },

  'M05.B03.C01.S01.A05': {
    articleId: 'M05.B03.C01.S01.A05',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-040', 'WRK-039', 'WRK-032', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة العشرين (بحث موسوعي مراعٍ للصدمة النفسية): يشرح الصدمات المركبة الناجمة عن الإيذاء أو التهديد المتكرر الممتد، ويوضح الفرق التصنيفي بدقة بين التصنيف الدولي للأمراض والدليل التشخيصي الأمريكي دون اختلاق تشخيصات، مع رفض لوم الضحية وأهمية الدعم الآمن طويل الأمد.',
    editorialNoteEn:
      'Phase 20 authoring (trauma-informed encyclopedic research): explains complex trauma arising from repeated or prolonged interpersonal harm, notes classification distinctions accurately between ICD-11 and DSM-5-TR without inventing labels, rejects victim-blaming, and highlights safe long-term support.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية النفسية والاجتماعية والطارئة واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, social-care, emergency, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة للتمييز التصنيفي الدقيق بين اضطراب كرب ما بعد الصدمة المعقّد في التصنيف الدولي وأطره المقابلة في الدليل التشخيصي الأمريكي',
      'مطابقة طبعات وصفحات مرجع بولبي المصنف قيد التحقق الجزئي',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review of classification nuances between ICD-11 complex PTSD and DSM-5-TR framing',
      'Manual print-edition and page check for partially verified Bowlby reference',
    ],
    sections: [
      {
        key: 'repeated_trauma_vs_single_event',
        headingAr: 'ما الصدمات المركبة؟ وكيف تختلف عن الصدمة المرتبطة بحدث واحد؟',
        headingEn: 'What Is Complex Trauma and How Does It Differ from Single-Event Trauma?',
        epistemicTag: 'P',
        bodyAr:
          'تنشأ الصدمة المركبة غالبًا عن تعرّض متكرر أو طويل الأمد لأنواع قاسية من الإيذاء أو الإهمال أو التهديد يصعُب الهروب منها أو تقع داخل علاقات يفترض أن توفر الأمان — مثل الإيذاء الأسري المستمر، أو الإهمال الشديد في الطفولة، أو الاستغلال الممتد، أو الحصار والعنف المزمن. ولا تُذكر هنا أي تفاصيل تصويرية أو مشاهد صادمة التزامًا بالكتابة المراعية للصدمة.\n\nوتفرّق الأدبيات الطبية المعاصرة بدقة تصنيفية: فالتصنيف الدولي للأمراض في إصداره الحادي عشر يدرج «اضطراب كرب ما بعد الصدمة المعقّد» فئةً مستقلة تضيف إلى محاور ما بعد الصدمة الثلاثة (إعادة المعايشة، والتجنّب، والتأهب) ثلاثة تحديات عميقة في تنظيم الذات، بينما لا يعتمد الدليل التشخيصي والإحصائي للاضطرابات النفسية في طبعته الخامسة المراجعة فئةً مستقلة بهذا الاسم وإن كان يتناول آثاره ضمن توصيف اضطراب ما بعد الصدمة الممتد.',
        bodyEn:
          'Complex trauma generally arises from repeated or prolonged exposure to severe harm, neglect, or threat from which escape feels difficult or impossible—often inside relationships meant to be safe, such as ongoing family abuse, severe childhood neglect, prolonged exploitation, or chronic captivity and violence. Consistent with trauma-informed writing, no graphic details appear here.\n\nModern manuals also differ slightly in taxonomy: the International Classification of Diseases (ICD-11) formally lists complex PTSD as a distinct diagnosis adding three pervasive self-organization disturbances to core PTSD symptoms, whereas the Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR) does not list a separate diagnosis under that name, capturing many overlapping features within its broader PTSD framework.',
        citationIds: ['REF-P-002', 'REF-P-001', 'REF-E-001'],
      },
      {
        key: 'long_term_effects_non_reductive',
        headingAr: 'الآثار الممتدة في تنظيم الانفعال وصورة الذات والعلاقات',
        headingEn: 'Lasting Effects on Emotion Regulation, Self-View, and Relationships',
        epistemicTag: 'P',
        bodyAr:
          'تختلف الآثار من إنسان لآخر، وليس كل من عاش ظروفًا قاسية يُصاب باضطراب دائم؛ لكن الإيذاء المتكرر حين يطول أمده قد يترك بصمات أعمق مما يتركه حادث عابر، وتتناول الرعاية التخصصية ثلاثة محاور رئيسة:',
        bodyEn:
          'Impacts vary widely, and not everyone who endures prolonged adversity develops a lasting disorder. Still, repeated harm over time can leave deeper imprints than an isolated incident, frequently affecting three core areas:',
        bulletsAr: [
          'صعوبة تنظيم الانفعال: تقلبات حادة في الشعور بالغضب أو الخوف أو الخدر العاطفي، مع صعوبة استعادة الهدوء سريعًا عند استشعار أي توتر طفيف.',
          'نظرة قاسية ومشوّهة للذات: شعور مزمن بالعار أو الذنب أو انعدام القيمة، رغم أن المسؤولية الأخلاقية تقع على المعتدي لا على المتضرر.',
          'اضطراب الأمان والثقة في العلاقات: تأرجح بين التوجّس الشديد والابتعاد عن القرب وبين التمسك المرهِق بعلاقات غير آمنة بدافع الخوف من الوحدة أو الهجر.',
        ],
        bulletsEn: [
          'Emotion-regulation strain: intense swings between anger, fear, or emotional numbness, with difficulty settling back down after minor stressors.',
          'Distorted, harsh self-view: lingering shame, misplaced guilt, or feelings of worthlessness—even though moral responsibility rests strictly with those who caused the harm.',
          'Relational safety and trust challenges: oscillating between guarded distance and clinging to unsafe relationships out of fear of abandonment or isolation.',
        ],
        citationIds: ['REF-P-002', 'REF-E-001'],
      },
      {
        key: 'long_term_safe_care',
        headingAr: 'قيمة الدعم الآمن طويل الأمد واحترام وتيرة التعافي',
        headingEn: 'Safe Long-Term Support and Respecting Recovery Pace',
        epistemicTag: 'P',
        bodyAr:
          'لأن الصدمات المركبة تشكّلت عبر زمن طويل، فإن التعافي منها نادرًا ما يتحقق بحلّ سريع أو جلسة واحدة؛ بل يقوم غالبًا على مسار صبور ومتدرج تقوده رعاية نفسية مراعية للصدمة تبدأ ببناء الأمان الحقيقي في الحاضر والمهارات العملية لتنظيم المشاعر ووضع الحدود، ثم تقترب من الذكريات المؤلمة — إن رأى المختص ذلك مناسبًا وبموافقة الشخص الكاملة — عندما تصبح قدرات التحمّل جاهزة. ولا يُنصح أبدًا باستعادة الذكريات أو كشف الأسرار قسرًا دون إشراف متخصص، كما يُراجَع الطبيب النفسي عند الحاجة لتقييم أي أعراض متزامنة مثل الاكتئاب الشديد أو القلق المزمن.',
        bodyEn:
          'Because complex trauma unfolds over long stretches, healing rarely happens through quick fixes or a single session. It typically rests on steady, phased, trauma-informed care: building genuine present-day safety, emotion-regulation skills, and healthy boundaries first, and addressing painful memories only if appropriate and fully consented to within qualified therapy. Pressured memory retrieval or forced disclosure outside specialist supervision is never advised; a psychiatrist also evaluates co-occurring depression or severe anxiety when needed.',
        citationIds: ['REF-P-002', 'REF-P-001', 'REF-P-008'],
      },
      {
        key: 'victim_protection_and_crisis',
        headingAr: 'حماية الضحية من اللوم والتصرف الآمن في حالات الخطر',
        headingEn: 'Zero Victim-Blaming and Urgent Safety Pathways',
        epistemicTag: 'E',
        bodyAr:
          'لا تسلب التجربة المؤلمة المتكررة الإنسانَ كرامته أو قيمته، ولا يُبرَّر الإيذاء تحت أي مسمى أسري أو اجتماعي أو ديني؛ ولا يُفرض صلحٌ يسبق الأمان الجسدي والنفسي. فالرحمة والفروسية تقفان دائمًا إلى جانب الحقيقة وحماية الضعيف، والزهد يحرر المتألم من الخجل الذي يصنعه الجاني أو المجتمع الصامت.\n\nوفي حال وجود خطر وشيك على السلامة أو عنف جارٍ أو أفكار لإيذاء النفس — عملًا بضوابط الرسائل الآمنة الصادرة عن منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار — فيجب عدم البقاء وحيدًا والتواصل فورًا مع خدمات الطوارئ المحلية أو أقرب جهة طبية أو حماية عاجلة، بمرافقة شخص موثوق. قراءة هذه الموسوعة لا تغني أبدًا عن الحماية والتدخل العاجل.',
        bodyEn:
          'Repeated harm never strips a human being of dignity or worth; abuse is never excused under family, social, or religious labels, and reconciliation must never come before real physical and emotional safety. Chivalry and mercy stand on the side of protection and truth, while zuhd frees survivors from shame manufactured by abusers or silent bystanders.\n\nWhenever imminent danger, ongoing violence, or thoughts of self-harm are present—following World Health Organization and International Association for Suicide Prevention safe-messaging standards—do not stay alone; contact local emergency services, protective agencies, or the nearest urgent medical facility right away with a trusted companion. Reading never substitutes for immediate protection or emergency care.',
        citationIds: ['REF-E-002', 'REF-Q-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«الصمت الطويل للضحية أو بقائها في البيئة المؤذية يثبت أنها راضية»: خطأ ظالم؛ الخوف والتبعية المالية والعاطفية وتهديد الأمان تمنع كثيرين من الخروج بسهولة.',
      '«من كَبُر في بيئة مؤذية لا أمل في تعافيه»: غير صحيح؛ رغم صعوبة المسار وطوله، يساعد الدعم الآمن والرعاية المتخصصة كثيرًا في بناء علاقات أكثر أمانًا واستقرارًا.',
    ],
    misconceptionsEn: [
      '"A survivor’s silence or staying in harm proves consent": deeply unjust; fear, dependency, isolation, and safety threats routinely block easy exit.',
      '"Someone raised in prolonged harm can never recover": false; though recovery takes patience and time, safe support and trauma-informed care help many build steadier, healthier lives.',
    ],
    faqsAr: [
      {
        q: 'هل يجب أن أسامح من آذاني كي أبدأ التعافي؟',
        a: 'تضع الرعاية النفسية المراعية للصدمة الأمان وحفظ الحدود ومعالجة الألم في المقدمة؛ ولا يُفرض قرار المسامحة أو قطعها قسرًا على المتألم، بل يُترك خيارًا شخصيًا حرًا دون لوم.',
      },
    ],
    faqsEn: [
      {
        q: 'Must I forgive whoever harmed me before healing can begin?',
        a: 'Trauma-informed care prioritizes safety, boundaries, and processing pain first. Forgiveness is never forced or rushed; it remains a personal, unpressured choice free from guilt.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-008', 'REF-E-001', 'REF-E-002', 'REF-Q-001', 'REF-I-001'],
  },

  'M05.B03.C01.S01.A06': {
    articleId: 'M05.B03.C01.S01.A06',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-041', 'WRK-033', 'WRK-030'],
    editorialNoteAr:
      'تأليف ضمن المرحلة العشرين (دراسة تحليلية): يجمع خارطة طريق علمية وهادئة للتعامل والتعافي من اضطرابات الوسواس والصدمة، مفرّقًا بين الأساليب المثبتة بالدليل وما يزال بحاجة إلى دليل أقوى، ومبيّنًا أدوار المختصين وشبكة الدعم، دون وصفات ذاتية أو وعود مضمونة.',
    editorialNoteEn:
      'Phase 20 authoring (analytical study): maps realistic coping and recovery pathways for OCD and trauma conditions—distinguishing evidence-based approaches from methods needing stronger proof, clarifying clinician roles, and avoiding DIY therapy or guaranteed timelines.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية النفسية والطارئة واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, emergency, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية مستقلة لتوازن توصيف العلاجات المثبتة بالدليل مقابل الأساليب التي تحتاج أدلة أقوى',
    ],
    openVerificationItemsEn: [
      'Independent human psychiatric review ensuring balanced phrasing between established evidence-based therapies and less-established approaches',
    ],
    sections: [
      {
        key: 'safety_first_and_evidence',
        headingAr: 'الأمان أولًا: التمييز بين العلاج المثبَت وما يحتاج دليلًا أقوى',
        headingEn: 'Safety First: Separating Proven Care from Less-Established Approaches',
        epistemicTag: 'P',
        bodyAr:
          'يتوقف التعافي من اضطرابات الوسواس القهري والصدمة على احترام ترتيب منطقي وواقعي: يبدأ بتأمين السلامة الجسدية والنفسية وتثبيت معلومات موثوقة عن طبيعة الحالة، ثم الانتقال إلى التقييم المهني لاختيار خطة علاجية تتناسب مع شدة الأعراض واحتياجات الشخص وتاريخه الصحي.\n\nوتفرّق الأدلة العلمية بوضوح بين التدخلات ذات الدليل القوي وبين الممارسات الداعمة أو غير المحسومة:',
        bodyEn:
          'Meaningful recovery from OCD and trauma-related conditions follows a steady, realistic order: securing present-day safety and reliable psychoeducation first, then moving into qualified assessment to match care with severity, history, and personal needs.\n\nScientific evidence cleanly separates established therapies from supportive habits or unproven claims:',
        bulletsAr: [
          'العلاجات النفسية المسندة بدليل قوي: تشمل أطر العلاج المعرفي السلوكي المتخصصة للوسواس القهري (بما في ذلك التعرّض ومنع الاستجابة بإشراف مختص)، والعلاجات النفسية المراعية للصدمة القائمة على الدليل لحالات ما بعد الصدمة.',
          'التدخل الطبي الدوائي: يناقش الطبيب النفسي خيارات دوائية مناسبة عند الحاجة في الحالات المتوسطة أو الشديدة أو المتزامنة مع اكتئاب أو قلق؛ لا تُذكر جرعات هنا ولا يُنصح بتغيير أي دواء أو إيقافه ذاتيًا.',
          'ممارسات داعمة مساعدة لا بديلة: تنظيم النوم، والحركة البدنية اللطيفة، وتنفس الاسترخاء، والمساندة الاجتماعية والروحية الاختيارية تسند المسار، لكنها لا تُقدَّم بوصفها علاجًا وحيدًا يشفي اضطرابًا شديدًا.',
          'الأساليب التي تحتاج دليلًا أقوى أو غير الموثقة: أي وصفات شعبية أو برامج سريعة تعد بـ«محو الصدمة أو الوسواس نهائيًا في أيام» تفتقر إلى السند العلمي وقد تؤخر الرعاية الفاعلة أو تؤذي المريض ماليًا ونفسيًا.',
        ],
        bulletsEn: [
          'Strongly evidenced psychotherapies: specialized cognitive behavioral therapy for OCD (including supervised exposure and response prevention) and evidence-based trauma-focused psychotherapies for PTSD.',
          'Medical care: a psychiatrist may discuss individualized medication options for moderate, severe, or co-occurring presentations; no dosages appear here, and medications are never altered or stopped without medical guidance.',
          'Supportive aids (never substitutes): steady sleep, gentle movement, calming breathing, and optional social or spiritual support reinforce well-being without replacing clinical care for severe conditions.',
          'Approaches lacking strong proof: folk remedies or commercial programs promising "total erasure of OCD or trauma in days" lack scientific support and risk delaying helpful care or exploiting vulnerable people.',
        ],
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-008', 'REF-P-009'],
      },
      {
        key: 'roles_and_support_network',
        headingAr: 'أدوار المختصين وقوة شبكة الدعم الآمنة',
        headingEn: 'Clinician Roles and the Value of a Safe Support Network',
        epistemicTag: 'E',
        bodyAr:
          'يختصر وضوح التخصصات كثيرًا من التيه والإحباط: فالطبيب النفسي طبيب مختص بالتشخيص الطبي واستبعاد الأسباب العضوية ووصف الدواء ومتابعته عند الحاجة؛ والأخصائي النفسي السريري مختص بالتقييم النفسي والعلاج بالكلام المتخصص؛ والمعالج النفسي المؤهل يمارس العلاج ضمن نطاق ترخيصه وتدريبه.\n\nوإلى جانب العيادة، تُعد شبكة الدعم الآمنة — من أسرة واعية لا تضغط ولا تسخر، أو صديق أمين يحفظ السر، أو مجموعات دعم يديرها مختصون وفق ضوابط واضحة — رافعةً إنسانية تخفف العزلة وتحفظ الإحساس بالانتماء خلال فترات التقدم والتعثر على حد سواء.',
        bodyEn:
          'Knowing who does what saves exhausting trial and error: psychiatrists are physicians handling medical evaluation, differential diagnosis, and prescribing; clinical psychologists focus on psychological assessment and structured therapy; licensed therapists practice strictly within their accredited training.\n\nOutside the clinic, a trustworthy support circle—informed family who neither pressure nor mock, a confidential friend, or professionally moderated peer groups—helps dissolve isolation and sustain belonging across both steady gains and temporary setbacks.',
        citationIds: ['REF-P-008', 'REF-E-001'],
      },
      {
        key: 'realistic_recovery_and_crisis',
        headingAr: 'التعافي مسار متدرج لا خطٌّ مستقيم، وأمان الأزمات',
        headingEn: 'Recovery as a Realistic Journey and Crisis Safeguards',
        epistemicTag: 'I',
        bodyAr:
          'نادرًا ما يسير التعافي في خط صاعد مستقيم؛ فقد تتخلله أيام تشتد فيها الأعراض مع قلة النوم أو زيادة الضغوط، ولا تعني الانتكاسة المؤقتة ضياع كل الجهد السابق، بل هي إشارة لإعادة ضبط الخطة مع المختص. فالزهد يحرر المتعافي من انتظار كمال مستحيل، والفروسية تمنحه شجاعة المواصلة وطلب العون عند التعثر، والرحمة تمنعه من جلد ذاته.\n\nوعند أي خطر وشيك أو أفكار لإيذاء النفس — عملًا بمعايير الرسائل الآمنة الصادرة عن منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار — لا تنتظر الموعد الدوري ولا تبقَ وحيدًا؛ تواصل فورًا مع خدمات الطوارئ المحلية أو أقرب قسم طوارئ طبي بمرافقة شخص موثوق.',
        bodyEn:
          'Recovery rarely climbs in a straight line; stressful weeks or short sleep can stir temporary flares without erasing hard-won progress. Such dips signal a moment to recalibrate with the clinician rather than give up. Zuhd eases the demand for flawless days, chivalry supports returning for help, and mercy replaces harsh self-blame.\n\nWhenever imminent danger or self-harm thoughts arise—aligned with World Health Organization and International Association for Suicide Prevention safe-messaging standards—do not wait for a routine appointment and do not remain alone; contact local emergency services or go to the nearest urgent medical facility right away with a trusted companion.',
        citationIds: ['REF-E-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      '«إن لم تتحسّن تمامًا بعد أول أسابيع فهذا يعني أن العلاج فشل»: غير صحيح؛ بناء المهارات والأمان مسار متدرج يختلف إيقاعه بين الأشخاص وقد يتطلب تعديل الأسلوب مع المختص.',
      '«الأفضل الاحتفاظ بالمعاناة سرًا وعدم إشراك أحد أبدًا»: العزلة التامة تزيد وطأة الخجل والألم؛ مشاركة شخص موثوق أمين ومختص مؤهل تفتح باب التعافي.',
    ],
    misconceptionsEn: [
      '"If symptoms are not completely gone in a few weeks, treatment failed": incorrect; building safety and skills unfolds at individual speeds and sometimes requires thoughtful plan adjustments.',
      '"Hiding distress completely from everyone is always safest": total isolation intensifies shame and pain; confiding in one trustworthy person and a qualified clinician opens genuine pathways forward.',
    ],
    faqsAr: [
      {
        q: 'هل يجب أن أختار معالجًا متخصصًا في الوسواس أو الصدمة تحديدًا؟',
        a: 'إن توفر، يكون ذلك مفيدًا جدًا؛ لأن التعامل مع الوسواس القهري أو الصدمات المعقدة يتطلب أدوات مهنية دقيقة ومراعية للأمان، ومن حقك أن تسأل المختص عن تدريبه وخبرته في هذه المجال قبل بدء الجلسات.',
      },
    ],
    faqsEn: [
      {
        q: 'Is it helpful to look for a clinician trained specifically in OCD or trauma?',
        a: 'Yes, when available. Both OCD and complex trauma call for specialized, safety-minded training, and it is completely appropriate to ask a clinician about their experience before starting care.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-P-008', 'REF-P-009', 'REF-E-001', 'REF-E-002', 'REF-I-001'],
  },

  'M05.B03.C02.S01.A01': {
    articleId: 'M05.B03.C02.S01.A01',
    lastRevisedAt: '2026-12-26',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-26',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-041', 'WRK-032', 'WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة العشرين (بحث موسوعي — الفصل الثاني من الكتاب الثالث): يوضح الأخطاء الأسرية الشائعة بحسن نية عند مساندة المصاب بالوسواس القهري أو الصدمة، وعلى رأسها التكيّف الأسري وطلب الطمأنة القهرية وإجبار المصاب على السرد أو المواجهة القسرية، مع تقديم بدائل رحيمة وحماية حدود مقدم الرعاية وأمان الأزمات.',
    editorialNoteEn:
      'Phase 20 authoring (encyclopedic research — Chapter 2, Book 3): explains well-intentioned family pitfalls in OCD and trauma support—especially family accommodation/reassurance loops and forced recounting or exposure—alongside humane alternatives, caregiver boundaries, and WHO/IASP 2023 crisis steps.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الأسرية والنفسية والطارئة والشرعية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human family-care, psychiatric, emergency, scriptural, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة أسرية ونفسية وسريرية بشرية مستقلة لقواعد تقليص التكيّف الأسري مع الطقوس القهرية تدريجيًا وبالتعاون مع المعالج',
      'مراجعة طبية طارئة بشرية مستقلة لإرشادات الأسرة عند الخطر الوشيك وإيذاء النفس',
    ],
    openVerificationItemsEn: [
      'Independent human family-therapy and psychiatric review on gently stepping back from OCD accommodation in coordination with clinicians',
      'Independent human emergency-care review of family safety steps during imminent self-harm risk',
    ],
    sections: [
      {
        key: 'reassurance_and_accommodation_pitfalls',
        headingAr: 'كيف تتحوّل الطمأنة المتكررة والمشاركة في الطقوس إلى وقود للوسواس؟',
        headingEn: 'How Repeated Reassurance and Accommodation Quietly Fuel OCD',
        epistemicTag: 'P',
        bodyAr:
          'تفعل معظم الأسر ما تظنه رحمةً خالصة حين يجتاح القلق قريبها المصاب بالوسواس القهري: فتجيب عن سؤاله عشرات المرات («نعم، الباب مغلق»، «لا، يدك نظيفة»، «صلاتك صحيحة بالتأكيد»)، أو تشاركه في غسل الأشياء وتفقد المفاتيح بدلاً عنه كي يرتاح وينام. ويُعرف هذا النمط علميًا بـ«التكيّف الأسري مع الوسواس».\n\nالمشكلة أن هذه الراحة قصيرة العمر جدًا؛ إذ تبعث برسالة غير مقصودة إلى عقل المصاب مفادها أن الخطر كان حقيقيًا وأن الاحتمال المقلق لا يُحتمل إلا بإشراك الآخرين في الطقس، فتزداد الأسئلة إلحاحًا وتتوسع الدائرة لتستنزف البيت كله. ولا يعني هذا قطع التواصل بقسوة أو إهانة المصاب فجأة، بل الاتفاق الهادئ مع المختص المعالج على خطة متدرجة تقلّص المشاركة في الطقس مع بقاء المحبة والدعم حاضرَين.',
        bodyEn:
          'Out of sincere love, families often answer an OCD sufferer’s questions dozens of times ("yes, the door is locked," "no, your hands are clean"), or take over washing and checking chores so their loved one can finally rest. Clinicians refer to this pattern as family accommodation.\n\nThe trouble is that relief vanishes fast—and quietly signals that the feared threat was real and intolerable without extra rituals, expanding demands across the entire household. Stepping back does not mean abrupt coldness or humiliation; it means coordinating gently with the treating clinician on a gradual shift away from rituals while keeping warmth unmistakably steady.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-008'],
      },
      {
        key: 'forced_recounting_and_trauma_pitfalls',
        headingAr: 'أخطاء مؤذية عند دعم المتأثر بالصدمة: إجبار السرد والتقليل والتسرّع',
        headingEn: 'Painful Trauma-Support Pitfalls: Forced Recounting, Minimizing, and Rushing',
        epistemicTag: 'E',
        bodyAr:
          'تقع بعض الأسر كذلك — غالبًا بدافع القلق أو قلة المعرفة — في أخطاء تضاعف ألم من مرّ بصدمة نفسية أو صدمة مركبة:',
        bodyEn:
          'Well-meaning families can also stumble into painful missteps when standing beside someone affected by trauma or complex trauma:',
        bulletsAr: [
          'إجبار المصاب على تذكر التفاصيل أو سردها: طلب «احكِ كل شيء كي ترتاح وتفرّغ قلبك» يهدد إحساس الأمان ويعيد استثارة الجهاز العصبي بقوة؛ والأصح ترك قرار الحكي وتوقيته له وحده.',
          'التقليل من التجربة أو المقارنة: عبارات مثل «الأمر انتهى منذ زمن» أو «غيرك مرّ بأسوأ» تجرح الكرامة وتغلق باب الثقة والتواصل.',
          'المواجهة القسرية: مفاجأة المصاب بالأماكن أو المواقف التي تخيفه «لكسر الحاجز» قد تسبب ذعرًا حادًا ونكسةً موجعة وتفقد الأسرة ثقته.',
          'تحويل الأعراض إلى لوم أخلاقي أو ديني: اتهام المصاب بقلة الصبر أو ضعف الإيمان أو الإهمال يعزله ويمنعه من طلب العناية المهنية.',
        ],
        bulletsEn: [
          'Forcing disclosure or detailed retelling: urging "tell us everything to get it off your chest" undermines safety and floods the nervous system; timing and depth belong strictly to the survivor.',
          'Minimizing or comparing pain: phrases like "it ended long ago" or "others had it worse" wound dignity and shut down openness.',
          'Surprise forced confrontation: ambushing someone with feared reminders to "break the barrier" risks severe distress and breaks family trust.',
          'Moralizing or blaming symptoms: framing reactions as impatience or weak faith deepens shame and blocks legitimate clinical help.',
        ],
        citationIds: ['REF-E-001', 'REF-P-002'],
      },
      {
        key: 'helpful_alternatives_and_caregiver_limits',
        headingAr: 'بدائل رحيمة تحفظ البيت وحدود مقدّم الرعاية',
        headingEn: 'Humane Alternatives and Protecting Caregiver Boundaries',
        epistemicTag: 'I',
        bodyAr:
          'بدلًا من الغرق في الطمأنة القهرية أو الصمت القاسي أو إجبار السرد، تنفع الأسرةَ مواقفُ بسيطة وصادقة: قول «أعلم أن هذا القلق يؤلمك، وأنا بجانبك ولن أشارك في تكرار التحقق لأنني أريدك أن تتعافى بأمان» بالتنسيق مع المعالج، وقول «لا حاجة لأن تحكي لي أي تفصيل لا تريد قوله؛ المهم أن تشعر بالأمان». كما يُحترَم حق أفراد الأسرة أنفسهم في الراحة والخصوصية وتوزيع الأعباء وطلب إرشاد أسري متخصص حتى لا يحترق الجميع بصمت.\n\nوتتجلى الركائز الأخلاقية الثلاث في قلب البيت: فالزهد يحرر العائلة من خوفها من كلام الناس الذي يؤخر طلب المختص؛ والفروسية تحمي المريض من الاستغلال والتشهير أو إفشاء أسراره؛ والرحمة تُوازن بين اللطف الصبور ورفض تغذية المرض.',
        bodyEn:
          'In place of endless reassurance, harsh silence, or pressured recounting, simple steady support works better: "I know this doubt hurts; I care deeply about you and want to follow our agreed plan instead of feeding the checking loop," and "You never have to share details you do not wish to share; your safety comes first." Caregivers also deserve rest, privacy, shared household loads, and access to family guidance so they do not burn out silently.\n\nZahed’s three pillars guide daily family life: zuhd stops social embarrassment from delaying care; chivalry protects privacy and guards against exploitation; and mercy unites tender patience with firm refusal to feed suffering.',
        citationIds: ['REF-P-008', 'REF-Q-001', 'REF-I-001'],
      },
      {
        key: 'crisis_protocol_family',
        headingAr: 'أمان الأسرة وقت الأزمات ومخاطر إيذاء النفس',
        headingEn: 'Family Safety During Crises and Self-Harm Risk',
        epistemicTag: 'E',
        bodyAr:
          'إذا لاحظت الأسرة في أي وقت علامات خطر وشيك أو حديثًا عن إيذاء النفس أو عنفًا مستمرًا يهدد السلامة — عملًا بإرشادات الرسائل الآمنة الصادرة عن منظمة الصحة العالمية والجمعية الدولية لمنع الانتحار — فلا يُكتم الأمر خوفًا من الفضيحة، ولا يُترَك المصاب وحيدًا؛ بل يُستجاب فورًا بهدوء ورحمة عبر التواصل مع خدمات الطوارئ المحلية أو التوجه إلى أقرب مستشفى أو جهة حماية عاجلة، مع مرافقة شخص موثوق. لا تملك المقالات ولا النصيحة المنزلية أن تغني عن التدخل الطبي العاجل.',
        bodyEn:
          'If a family ever notices imminent danger, talk of self-harm, or ongoing violence threatening safety—aligned with World Health Organization and International Association for Suicide Prevention safe-messaging standards—silence out of embarrassment is unsafe. Stay calm and compassionate, do not leave the person alone, and contact local emergency services or go to the nearest urgent medical or protective facility with a trusted companion. Articles and home advice never substitute for emergency intervention.',
        citationIds: ['REF-E-002', 'REF-P-001'],
      },
    ],
    misconceptionsAr: [
      '«الرفض الفظ أو السخرية من طقوس الوسواس يجبر المصاب على التوقف»: خطأ؛ الإهانة والغضب يرفعان القلق فيشتد التمسك بالطقوس القهرية.',
      '«مشاركة المريض في كل طقوسه هو البر الحقيقي»: مع الصدق في النية، يُعد تقليص التكيّف القهري تدريجيًا بالتعاون مع المختص أرحمَ وأنفعَ للمريض وأسرته.',
      '«تذكير المتضرر بالصدمة دائمًا بأنه «يجب أن يكون قويًا» يعيد ثقته»: بل قد يشعره بأنه غير مفهوم ومجبور على إخفاء ألمه.',
    ],
    misconceptionsEn: [
      '"Mocking or angrily forbidding rituals forces OCD to stop": false; shame and anger spike anxiety, tightening the urge to perform rituals.',
      '"Joining every compulsion is true kindness": though well-intended, gradually stepping back from accommodation in coordination with a clinician is far kinder and healthier long-term.',
      '"Constantly telling a trauma survivor to stay strong restores confidence": it often makes them feel unheard and forced to hide real pain.',
    ],
    faqsAr: [
      {
        q: 'هل يجب على الأسرة أن توقف كل طمأنة أو مساعدة في يوم واحد؟',
        a: 'لا يُنصح بالقطع المفاجئ الجاف أو العقابي؛ بل الأفضل التمهيد بحنان ووضوح والتنسيق مع المعالج النفسي على خطوات تدريجية يفهمها الطرفان وتُبقي المودة قائمة.',
      },
      {
        q: 'ماذا أفعل إذا لم أكن أعرف ما الذي أقوله لشخص مرّ بصدمة؟',
        a: 'الصدق البسيط يكفي وأفضل من المواعظ الجاهزة: «أنا معك، ولستَ مضطرًا لشرح شيء الآن، وأقدر أن أساعدك في أي خطوة عملية تريحك أو نصل لمختص عندما تشعر بالاستعداد».',
      },
    ],
    faqsEn: [
      {
        q: 'Should families cut off all reassurance abruptly in a single day?',
        a: 'No. Sudden cold cutoffs can feel punitive and escalate panic. Calm communication paired with a gradual plan coordinated alongside the treating clinician preserves trust and warmth.',
      },
      {
        q: 'What if I do not know what to say to a loved one after trauma?',
        a: 'Simple honesty outperforms scripted speeches: "I am here with you, you do not need to explain anything right now, and I can help with practical steps or reaching a specialist whenever you feel ready."',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-008', 'REF-E-001', 'REF-E-002', 'REF-Q-001', 'REF-I-001'],
  },
};
