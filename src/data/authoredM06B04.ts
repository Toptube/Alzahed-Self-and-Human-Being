import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 29 — Volume VI, Book 4 (M06.B04): التكامل بين الإيمان والعلاج
 * (Integrating Faith & Clinical Care) — 9/9 internally published
 * Closes Volume VI (M06) internally at 34/34 topics.
 *
 * Immutable live structure verified from project files:
 *   Chapter 1 (M06.B04.C01.S01 — 8 applied entries):
 *     - M06.B04.C01.S01.A01 — أثر العبادة في التعافي (Worship Supporting Recovery)
 *     - M06.B04.C01.S01.A02 — الرجاء والصبر (Hope & Patience in Healing)
 *     - M06.B04.C01.S01.A03 — الدعم الاجتماعي (Social Support)
 *     - M06.B04.C01.S01.A04 — العلاج النفسي المتخصص (Specialized Psychotherapy)
 *     - M06.B04.C01.S01.A05 — الطب النفسي (Psychiatry) [ELEVATED]
 *     - M06.B04.C01.S01.A06 — الدواء والمتابعة الطبية (Medication & Follow-Up) [HIGH SENSITIVITY]
 *     - M06.B04.C01.S01.A07 — الإحالة إلى المتخصص (Referral Standards) [ELEVATED]
 *     - M06.B04.C01.S01.A08 — حدود التدخل غير المتخصص (Limits of Non-Specialist Help) [HIGH SENSITIVITY]
 *   Chapter 2 (M06.B04.C02.S01 — 1 reference entry):
 *     - M06.B04.C02.S01.A01 — مؤشرات الإحالة العاجلة للرعاية الطبية والوقاية من الخطر
 *       (Urgent Referral Thresholds & Safety Protocols) [HIGH SENSITIVITY]
 *
 * Editorial, epistemic & safety invariants:
 *   - Uses approved bulletsAr / bulletsEn, faqsAr / faqsEn, misconceptionsAr / misconceptionsEn fields.
 *   - Pure Arabic prose (zero Latin letters, zero raw IDs/epistemic tags).
 *   - Independent idiomatic English prose (zero Arabic characters, zero raw IDs/epistemic tags).
 *   - Strict citationIds ⊆ refIds ⊆ REFERENCES_DB; zero REF-T-006; zero uncited extra refs.
 *   - Clear five-role separation (psychiatrist, licensed therapist, family, counselor, imam/mentor).
 *   - Four-tier educational referral matrix (explicitly NOT a clinical diagnosis/triage tool).
 *   - Zero medication doses, zero start/stop/adjust orders, zero guaranteed cures, zero graphic details.
 *   - Internal editorial publication only; humanSpecialistReviewCompleted remains strictly false.
 */
export const AUTHORED_M06_B04: Record<string, FullArticleContent> = {
  // ---------------------------------------------------------------------------
  // 1. M06.B04.C01.S01.A01 — أثر العبادة في التعافي
  // ---------------------------------------------------------------------------
  'M06.B04.C01.S01.A01': {
    articleId: 'M06.B04.C01.S01.A01',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة والعشرين (مدخل تطبيقي): يبيّن الدور المساند للعبادة في المعنى والطمأنينة والانتظام اليومي أثناء رحلة التعافي، ويفصل بوضوح بين الارتباط الداعم في أبحاث الصحة والدين وبين بدائل العلاج السريري المثبتة، دون تكرار فقه التداوي في الكتاب الأول.',
    editorialNoteEn:
      'Phase 29 authoring (applied entry): examines how worship sustains meaning, rhythm, and community belonging alongside clinical recovery while distinguishing supportive observational associations from proven clinical replacements, deferring fiqh of treatment foundations to Book 1.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية السريرية واللغوية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, clinical psychology, and linguistic reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة بشرية متخصصة في علم النفس السريري والأبحاث الصحية للتحقق من دقة صياغة حدود الارتباط الإحصائي في دراسات الدين والصحة',
      'مراجعة شرعية بشرية لضبط التمييز بين أجر العبادة التعبدية وبين توظيفها النفسي العملي دون إكراه للمريض',
    ],
    openVerificationItemsEn: [
      'Independent human clinical research review confirming accurate phrasing of observational links in religion-and-health studies',
      'Human Sharia review safeguarding the distinction between devotional value and compassionate accommodation during illness',
    ],
    sections: [
      {
        key: 'worship_meaning_and_rhythm',
        headingAr: 'كيف تسند العبادة رحلة التعافي دون أن تُلغي العلاج؟',
        headingEn: 'How Worship Supports Recovery Without Replacing Care',
        epistemicTag: 'P',
        bodyAr:
          'تُجمع المراجعات البحثية الموسعة في حقل الدين والصحة على وجود ارتباطات إيجابية في العديد من الدراسات الرصدية بين الممارسة الدينية المتوازنة والشعور بالمعنى والأمل والدعم المجتمعي والتكيف الصحي مع الشدائد. غير أن هذه المراجعات نفسها تلتزم بالدقة المنهجية فتوضح أن الارتباط الرصدي لا يثبت وحده أن العبادة بروتوكول علاجي سريري يعالج اضطرابًا حيويًا أو نفسيًا معقّدًا بمفرده، كما ترصد أن التديّن القائم على الخوف الشديد أو جلد الذات قد يرتبط أحيانًا بارتفاع الضيق النفسي بدل تخفيفه.\n\nوفي إطار التكامل المسؤول الذي تعتمده هذه الموسوعة، تمثّل الصلاة والذكر والدعاء وتلاوة القرآن بيئة معنوية تعيد للإنسان اتزانه وتنظيم يومه وإحساسه بالانتماء، بينما تبقى الخطط الطبية والنفسية المرخصة ضرورة قائمة بذاتها متى استدعت الحالة تشخيصًا أو علاجًا سريريًا.',
        bodyEn:
          'Comprehensive reviews in religion-and-health scholarship document frequent positive observational associations between balanced religious practice, subjective meaning, social connectedness, and coping resilience. Careful researchers equally stress that observational correlation does not transform worship into a standalone clinical protocol capable of resolving severe neurobiological or psychiatric disorders—and that fear-driven, scrupulous, or guilt-heavy religious framing can correlate with heightened distress rather than relief.\n\nWithin responsible integration, prayer, remembrance, supplication, and Quranic reflection offer steadying rhythm, existential coherence, and relational belonging, while licensed medical and psychological care remain independent necessities whenever clinical impairment occurs.',
        citationIds: ['REF-P-028', 'REF-P-008'],
      },
      {
        key: 'worship_dignity_and_mercy',
        headingAr: 'العبادة بوصفها سعةً ورحمة لا عبئًا يُضاعف اللوم',
        headingEn: 'Devotional Mercy Rather Than Added Burden',
        epistemicTag: 'Q',
        bodyAr:
          'يؤسّس الخطاب القرآني العلاقة بالله على الرحمة ورفع الحرج وتيسير التكليف وفق الطاقة، وهو ما يمنح المريض النفسي والجسدي مساحةً تحفظ كرامته حين تتراجع قدرته مؤقتًا على التركيز أو الخشوع أو أداء النوافل. فالمرض الذي يعطّل التركيز الذهني أو يُثقل النهوض من الفراش لا يحوّل صاحبه إلى مقصِّر أخلاقي، بل يستوجب التدرّج الهادئ والتخفيف المشروع.\n\nوتظهر هنا قيمة الرحمة عمليًا لا شعارًا: فأفضل دعم روحي يتلقاه المريض هو ما يعينه على طلب العلاج دون خجل، ويتقبّل وتيرته المتواضعة في العبادة أثناء فترة التعب دون توبيخ أو مطالبة بنتائج فورية.',
        bodyEn:
          'Quranic guidance frames obligation around mercy, realistic capacity, and the lifting of undue hardship. That foundation protects dignity whenever illness temporarily limits concentration, energy, or devotional consistency. A condition that disrupts sleep, focus, or motivation does not reflect moral defiance; it invites gentleness, manageable steps, and respect for legitimate concessions.\n\nMercy becomes visible in practice rather than slogans when spiritual support encourages timely clinical care without shame and honors modest, steady devotion during recovery without demanding instant serenity.',
        bulletsAr: [
          'فصل القيمة التعبدية للذكر والصلاة عن توقّع اختفاء الأعراض السريرية فورًا.',
          'مراعاة الرخص والرفق بالذات عند اشتداد الإعياء أو ضعف التركيز المؤقت.',
          'التنبيه المبكر إلى مراجعة المختص متى تحوّلت الطاعات إلى دائرة وسواس أو خوف قهري.',
        ],
        bulletsEn: [
          'Separating the devotional value of prayer and remembrance from expectations of immediate symptom erasure.',
          'Honoring mercy and sustainable pacing during periods of exhaustion or impaired focus.',
          'Seeking specialist support early if devotional acts become entangled in compulsive repetition or fear.',
        ],
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'worship_anti_exploitation',
        headingAr: 'حدود التوظيف الإيماني ومنع الإجبار أو الاستغلال',
        headingEn: 'Boundaries Against Coercion or Devotional Exploitation',
        epistemicTag: 'I',
        bodyAr:
          'ينهار التكامل السليم حين تُفرض ممارسة إيمانية واحدة بالقوة على مريض منهك، أو حين يقدّم شخص غير مؤهّل جدول أذكار صارمًا بوصفه علاجًا بديلًا عن الطبيب أو ضمانًا للشفاء. فاحترام إرادة المريض وخصوصيته، وصون العبادة من المتاجرة بآلام الناس، وحفظ استقلال الاختصاصات الطبية والنفسية والشرعية هي الضوابط التي تحمي الدين والطب والإنسان معًا.',
        bodyEn:
          'Healthy integration breaks down whenever devotional routines are forced upon an exhausted patient, or when an unqualified adviser prescribes strict recitations as a substitute for medical assessment or a guarantee of cure. Respecting patient choice and privacy, keeping worship free from commercial exploitation, and honoring professional boundaries protect faith, medicine, and human dignity together.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يُثبت العلم الحديث أن الصلاة أو الدعاء يعوضان عن العلاج النفسي أو الدوائي؟',
        a: 'لا. تشير الدراسات البحثية إلى ارتباطات داعمة بين الإيمان المتوازن والقدرة على التكيف والشعور بالمعنى، لكنها لا تُقدِّم العبادة بديلًا سريريًا عن التشخيص أو العلاج النفسي والدوائي عند وجود اضطراب يستدعي ذلك.',
      },
      {
        q: 'ماذا يفعل من يشعر بفتور في العبادة أو صعوبة في الخشوع بسبب الاكتئاب أو القلق؟',
        a: 'يتعامل مع ذلك برفق وواقعية؛ فضعف التركيز والهمة من الأعراض المعروفة للإنهاك والاضطرابات النفسية وليس دليلًا على فساد القلب، ويُستحسن الجمع بين اليسر في العبادة ومراجعة مختص لتقييم السبب.',
      },
    ],
    faqsEn: [
      {
        q: 'Does research prove that prayer or devotional routines replace psychotherapy or medication?',
        a: 'No. Evidence documents meaningful supportive associations with coping, belonging, and hope, yet never justifies replacing licensed diagnosis, psychotherapy, or prescribed medical treatment.',
      },
      {
        q: 'What if depression or anxiety temporarily dulls focus or spiritual warmth?',
        a: 'Approach it with patience rather than shame. Diminished energy and concentration are recognized clinical symptoms rather than proof of hypocrisy, making gentle pacing alongside professional evaluation wise.',
      },
    ],
    misconceptionsAr: [
      'اعتبار تحسّن الشعور بالمعنى أثناء العبادة دليلًا على الاستغناء التام عن الطبيب أو المعالج.',
      'الحكم على المريض النفسي بضعف الإيمان كلما قلَّ نشاطه التعبدي أو غلبه التشتت أثناء مرضه.',
    ],
    misconceptionsEn: [
      'Assuming devotional comfort proves that medical or psychological evaluation is unnecessary.',
      'Judging a person’s faith as weak whenever clinical symptoms dampen concentration or devotional energy.',
    ],
    refIds: ['REF-P-028', 'REF-Q-001', 'REF-P-008', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 2. M06.B04.C01.S01.A02 — الرجاء والصبر
  // ---------------------------------------------------------------------------
  'M06.B04.C01.S01.A02': {
    articleId: 'M06.B04.C01.S01.A02',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة والعشرين (مدخل تطبيقي): يعالج الرجاء والصبر بوصفهما رافعتين واقعيتين لحماية المريض من الاستسلام وطول الانتظار أثناء التعافي المتدرج، مع رفض التفاؤل السطحي وإسكات الألم أو ربط بطء الشفاء بسوء الظن بالله، ويحيل مسارات الحزن والفقد إلى الكتاب الثالث.',
    editorialNoteEn:
      'Phase 29 authoring (applied entry): frames hope and patience as realistic anchors protecting patients against despair across gradual, non-linear recovery—rejecting forced positivity or blaming slow progress on weak faith, while cross-linking Book 3 grief and sadness pathways.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والحديثية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, Hadith, and psychological reviews have not started yet.',
    openVerificationItemsAr: [
      'مطابقة أرقام ومواضع أحاديث الصبر والرجاء والرحمة في صحيح البخاري وصحيح مسلم (مصنَّفان قيد التحقق الجزئي)',
      'مراجعة نفسية بشرية لتمييز الأمل الواقعي الداعم للعلاج عن الإنكار العاطفي أو التفاؤل القسري',
    ],
    openVerificationItemsEn: [
      'Manual print verification of cited narrations on patience and hope in Sahih al-Bukhari and Sahih Muslim (partially verified)',
      'Human clinical review refining the distinction between realistic hope and dismissive forced positivity',
    ],
    sections: [
      {
        key: 'hope_patience_not_silence',
        headingAr: 'الصبر الواعي والرجاء الواقعي مقابل التفاؤل السطحي',
        headingEn: 'Realistic Hope and Active Patience Versus Forced Positivity',
        epistemicTag: 'Q',
        bodyAr:
          'يتخذ مسار التعافي النفسي والطبي غالبًا شكلًا متعرِّجًا لا خطًا مستقيمًا صاعدًا؛ تمر فيه أيام من التحسّن وأخرى من التعب والتراجع المؤقت. وفي هذا الامتداد الزمني يبرز الرجاء والصبر بوصفهما طاقةً واقعية تمنع الاستسلام لليأس، بشرط ألا يُفرَّغا من معناهما الصحيح ليُستخدما لإسكات الألم أو مطالبة المريض بإخفاء حزنه وراء ابتسامة مصطنعة.\n\nفالقرآن الكريم يعترف بالمشقة والضيق البشري ويصاحبها ببشارة الفرج القريب مع العمل والتدبير، لا بإنكار الواقع. ومن ثمَّ فإن الصبر الناضج هو القدرة على الاستمرار الحكيم في الخطة العلاجية وطلب المساعدة حين تتأخر النتائج، لا تحمّل المعاناة في صمت مع إهمال الأسباب الميسَّرة.',
        bodyEn:
          'Clinical recovery rarely unfolds in a straight line; steadier weeks alternate with tiring setbacks. In that stretch, realistic hope and steady patience act as protective anchors against despair—provided they are never hollowed out to silence honest grief or coerce a smiling mask.\n\nQuranic guidance openly names human hardship while pairing perseverance with relief and effort rather than denial. Mature patience therefore means staying constructively engaged with appropriate care and seeking adjustments when progress slows, never enduring untreated distress in isolation.',
        citationIds: ['REF-Q-001'],
      },
      {
        key: 'prophetic_hope_and_mercy',
        headingAr: 'هدي الرحمة النبوية في مرافقة طول الابتلاء',
        headingEn: 'Prophetic Mercy Along Extended Trials',
        epistemicTag: 'S',
        bodyAr:
          'ترسم السنة الصحيحة صورةً إنسانية عميقة للتوازن بين التسليم لله وحق القلب في الحزن والسعي إلى العافية. فقد جاء التوجيه النبوي بحماية الناس من اليأس القاتل وتبشيرهم بسعة رحمة الله، مع الإقرار بأن الأنين والدموع والبحث عن الدواء لا تناقض الصبر الجميل. وهذا المعنى يحرّر المريض وأسرته من فكرة أن «الرجاء الحقيقي يعني رفض التقييم الطبي»، ويؤكّد أن الثبات على الخطة العلاجية وطلب المساندة صبر عملي مأجور بإذن الله.',
        bodyEn:
          'Authentic Prophetic guidance preserves harmony between trust in God, honest emotional expression, and practical pursuit of healing. Narrations consistently encourage mercy and guard against despair while confirming that tears, grief, and seeking treatment do not contradict dignified patience. This frees families from the false claim that hope forbids medical care—recognizing adherence to thoughtful treatment and steady follow-up as active patience itself.',
        citationIds: ['REF-S-001', 'REF-S-002'],
      },
      {
        key: 'hope_in_research_and_pacing',
        headingAr: 'الرجاء العملي كحافز للاستمرار لا كوعد بشفاء مضمون',
        headingEn: 'Hope as Sustainable Motivation, Never a Guaranteed Cure',
        epistemicTag: 'P',
        bodyAr:
          'تبيّن المراجعات البحثية في حقل الدين والصحة أن الأمل المعنوي المتوازن يرتبط غالبًا بمستويات أفضل من الالتزام بالرعاية وجودة الحياة ومواجهة الانتكاسات المؤقتة. غير أن الأمانة العلمية توجب التفريق الصارم بين «الأمل المشروع في التحسن والتكيف» وبين «الوعد بشفاء مضمون خلال مدة محددة». فالأخير يربك المريض ويدفعه إلى الإحباط العميق إن طال علاجه، بينما يبني الأول خطة واقعية تقيس التقدم بخطوات صغيرة وقابلة للاستدامة بالتنسيق مع الفريق المعالج.',
        bodyEn:
          'Religion-and-health research links balanced existential hope to greater resilience, steadier engagement in care, and healthier quality of life during chronic struggles. Scientific honesty, however, draws a sharp line between realistic hope for improvement and promises of guaranteed cure on a fixed schedule. The latter breeds crushing disillusionment when healing takes time; the former focuses on sustainable steps tracked gently with qualified clinicians.',
        bulletsAr: [
          'قياس التقدم بالقدرة اليومية والوظيفة والاستقرار النسبي لا بالمثالية المطلقة.',
          'مناقشة الطبيب أو المعالج بصراحة عند طول انتظار التحسن لتعديل الخطة بدل تركها فجأة.',
          'رفض العبارات التي تقارن وتيرة شفاء مريض بمريض آخر أو تنسب بطء التعافي لقلة الصبر.',
        ],
        bulletsEn: [
          'Tracking recovery through gradual daily functioning rather than perfection.',
          'Discussing stagnant progress candidly with clinicians to adjust care instead of abandoning it abruptly.',
          'Rejecting comparisons across patients or claims that slow improvement signals weak patience.',
        ],
        citationIds: ['REF-P-028'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يُعد الشعور بالملل أو التعب من طول مدة العلاج منافياً للصبر؟',
        a: 'لا. إرهاق العلاج الطويل استجابة إنسانية مفهومة تمامًا، ومصارحة المعالج أو الأسرة بهذا التعب تساعد في تعديل الإيقاع وتجديد الدعم بدل الانقطاع المفاجئ.',
      },
      {
        q: 'ما الفرق بين الرجاء الصحي والإنكار المرضي للواقع؟',
        a: 'الرجاء الصحي يعترف بصعوبة الحالة ويأخذ بأسباب التقييم والعلاج مع تفاؤل متزن بالتحسن، أما الإنكار فيرفض وجود المشكلة أو يؤجل الرعاية اللازمة بدعوى انتظار زوالها تلقائيًا.',
      },
    ],
    faqsEn: [
      {
        q: 'Does growing tired during long-term treatment mean failing at patience?',
        a: 'No. Treatment fatigue is a normal human experience. Sharing it openly with clinicians and supportive relatives allows pacing adjustments rather than abrupt dropout.',
      },
      {
        q: 'How does healthy hope differ from denial?',
        a: 'Healthy hope names real hardship and engages suitable care with measured expectation for growth, whereas denial dismisses symptoms and delays necessary support.',
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن الصابر يجب ألا يشكو ألمه لطبيب أو يطلب تعديل خطته العلاجية.',
      'ترويج وعود سريعة بالشفاء التام باسم الرجاء بما يسبب انهيارًا عند أي تراجع مؤقت.',
    ],
    misconceptionsEn: [
      'Believing patient people should never mention pain to doctors or ask to revise care plans.',
      'Framing hope as a guarantee of rapid total cure, deepening distress after ordinary setbacks.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-P-028'],
  },

  // ---------------------------------------------------------------------------
  // 3. M06.B04.C01.S01.A03 — الدعم الاجتماعي
  // ---------------------------------------------------------------------------
  'M06.B04.C01.S01.A03': {
    articleId: 'M06.B04.C01.S01.A03',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة والعشرين (مدخل تطبيقي): يحدّد دور الأسرة والأصدقاء والمجتمع كدائرة دعم آمنة تخفّف الوصمة والعزلة دون التحول إلى جهة تشخيص أو إكراه، ويعالج أسلوب إدارة الخلافات بين الأسرة والمختصين بأمانة وخصوصية، مع الإحالة إلى مناهضة الوصمة في المجلد الخامس.',
    editorialNoteEn:
      'Phase 29 authoring (applied entry): defines the protective role of family, friends, and community in easing stigma and isolation without diagnosing or coercing, and outlines constructive ways to handle disagreements between relatives and clinicians while cross-linking Volume 5 anti-stigma work.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة النفسية والأسرية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychological, family-systems, and Sharia reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة بشرية في الإرشاد الأسري والصحة النفسية لضبط صياغة حدود دور الأسرة عند الخلاف حول الخطة العلاجية',
      'مطابقة نص حديث التعاون والتراحم في صحيح البخاري (مصنَّف قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Human family-counseling and clinical review checking boundary phrasing for caregiver disagreements',
      'Manual print check of cited Sahih al-Bukhari narration on mutual mercy and aid (partially verified)',
    ],
    sections: [
      {
        key: 'social_support_protective_role',
        headingAr: 'دور الأسرة والأصدقاء: الاحتواء الآمن لا التشخيص',
        headingEn: 'The Family and Community Role: Safe Presence, Not Diagnosis',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر الأبحاث الصحية والاجتماعية المستفيضة أن شبكة الدعم المساندة تمثّل أحد أقوى العوامل الوقائية ضد تفاقم العزلة والوصمة والانقطاع عن العلاج. غير أن فعالية هذا الدعم تتوقف على إدراك حدوده الواضحة: فدور الأسرة والصديق القريب هو الاستماع الدافئ، والمساعدة العملية في المهام اليومية والمواعيد، وحماية الخصوصية، وتوفير بيئة خالية من السخرية أو التشهير، لا إطلاق تشخيصات نفسية ولا توزيع نصائح دوائية ولا ممارسة الضغط القسري على المريض.',
        bodyEn:
          'Broad health and family-systems literature recognizes reliable social support as a major buffer against isolation, stigma, and treatment dropout. Its benefit, however, hinges on clear boundaries. Relatives and trusted friends contribute warm listening, practical aid with daily tasks and appointments, privacy protection, and stigma-free companionship—never clinical diagnosis, medication advice, or coercive pressure.',
        citationIds: ['REF-P-028', 'REF-P-020'],
      },
      {
        key: 'handling_family_disagreements',
        headingAr: 'إدارة اختلاف الآراء بين الأسرة والمختصين دون تشتيت المريض',
        headingEn: 'Navigating Disagreements Between Families and Clinicians',
        epistemicTag: 'P',
        bodyAr:
          'كثيرًا ما يقع المريض وسط تضارب موجع بين أفراد الأسرة؛ فأحدهم يطالبه بالاعتماد على الرقية وحدها، وآخر يرفض الدواء خوفًا، وثالث يفرض معالجًا مختلفًا كل أسبوع. وتتطلب الرحمة وحفظ كرامة المريض البالغ العاقل أن يظل القرار المستنير بيده هو مع احترام خصوصيته، وأن يُدار أي خلاف بين الأسرة والمختصين عبر طرح الأسئلة العلمية الهادئة وطلب رأي طبي ثانٍ مرخص عند الشك، بدل تحويل بيت المريض إلى ساحة جدل أو اتهامات متبادلة.\n\nوفي حال وجود خطر إيذاء أو إكراه أو عنف داخل المنزل، تتقدّم السلامة الجسدية والنفسية للمريض على أي مجاملة عائلية، ولا يجوز إجباره على جلسات مصالحة تزيد تعرّضه للأذى.',
        bodyEn:
          'Patients often feel torn between competing family voices—one urging spiritual remedies alone, another opposing medication out of fear, a third switching practitioners impulsively. Dignity requires that informed decisions rest with the competent adult patient while preserving privacy. Constructive disagreement should be raised calmly through clarifying questions or a licensed second medical opinion rather than turning the household into a battleground.\n\nWhenever intimidation, coercion, or abuse is present at home, physical and psychological safety outweigh family appearances, and forced reconciliation meetings are unsafe.',
        bulletsAr: [
          'سؤال المريض أولًا عمّا يعينه فعليًا بدل فرض خطة مساعدة لم يطلبها.',
          'توحيد مصدر المعلومات الطبية لتقليل التشتت بين النصائح المتضاربة في المحيط العائلي.',
          'حفظ أسرار المريض وعدم تداول تشخيصه أو جلساته في مجالس الأقارب أو مجموعات التواصل.',
        ],
        bulletsEn: [
          'Asking the patient what practical support actually helps instead of imposing unsolicited fixes.',
          'Keeping medical questions anchored to licensed clinicians to avoid contradictory home directives.',
          'Protecting confidentiality and never broadcasting diagnoses or sessions across family chats.',
        ],
        citationIds: ['REF-P-020'],
      },
      {
        key: 'mercy_solidarity_in_islam',
        headingAr: 'المؤازرة الاجتماعية بوصفها واجب رحمة وتكافل',
        headingEn: 'Compassionate Solidarity as an Ethical Duty',
        epistemicTag: 'S',
        bodyAr:
          'يُقيم الإسلام العلاقة بين المؤمنين على التراحم وتفريج الكرب وستر العورة المعنوية والنفسية. فلا تقتصر المؤازرة على العبارات العابرة، بل تمتد إلى مرافقة المريض إلى الموعد عند رغبته، وتخفيف أعباء الأسرة اليومية، ومواجهة الوصمة الاجتماعية التي تحرم المحتاجين من العلاج المبكر، وحفظ حق كل إنسان في معاملة تحترم عقله ومكانته.',
        bodyEn:
          'Islamic ethics ground community life in mercy, easing hardship, and shielding personal vulnerability from exposure. Supportive solidarity goes beyond polite words: offering rides to appointments when invited, sharing practical household burdens, challenging stigmas that delay early care, and guarding every person’s right to respectful treatment.',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
    ],
    faqsAr: [
      {
        q: 'كيف تدعم الأسرة مريضًا رافضًا لمراجعة المختص دون إكراه؟',
        a: 'بالاستماع الهادئ لمخاوفه من الوصمة أو الدواء أو الكشف عن الخصوصيات، وتقديم معلومات موثوقة ومطمئنة، واقتراح استشارة تقييمية أولى دون تهديد أو سخرية — مع استشارة المختصين في حالات الخطر الفوري على السلامة.',
      },
      {
        q: 'هل يحق لأفراد الأسرة مطالبة الطبيب أو المعالج بكشف تفاصيل جلسات المريض البالغ؟',
        a: 'لا، ما لم يأذن المريض صراحةً أو توجد استثناءات قانونية ومهنية ضيقة تتعلق بخطر وشيك وجسيم على السلامة، لأن السرية المهنية أساس الثقة العلاجية.',
      },
    ],
    faqsEn: [
      {
        q: 'How can relatives encourage reluctant loved ones to consider care without coercion?',
        a: 'Listen calmly to fears around stigma, medication, or privacy; share reliable facts; and offer to accompany them to an initial consultation without threats or ridicule—while contacting urgent services whenever immediate safety is threatened.',
      },
      {
        q: 'Do relatives have an automatic right to hear details from an adult patient’s sessions?',
        a: 'No. Unless the adult patient grants explicit consent—or narrow legal exceptions apply regarding imminent serious danger—confidentiality anchors therapeutic trust.',
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن مشاركة تفاصيل مرض أحد أفراد الأسرة مع الأقارب وسيلة بريئة لطلب الدعاء والنصيحة.',
      'تخيّل أن الضغط على المريض لتغيير طبيبه أو قطع علاجه تحت بدعة «مصلحته» حق أسري مطلق.',
    ],
    misconceptionsEn: [
      'Assuming sharing an adult relative’s diagnosis across extended family is harmless if paired with prayers.',
      'Treating pressure to drop care or switch physicians against a competent patient’s wishes as family authority.',
    ],
    refIds: ['REF-P-028', 'REF-P-020', 'REF-Q-001', 'REF-S-001'],
  },

  // ---------------------------------------------------------------------------
  // 4. M06.B04.C01.S01.A04 — العلاج النفسي المتخصص
  // ---------------------------------------------------------------------------
  'M06.B04.C01.S01.A04': {
    articleId: 'M06.B04.C01.S01.A04',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة والعشرين (مدخل تطبيقي): دليل عملي لحقوق المريض ومعايير اختيار المعالج النفسي المؤهل والمرخص وتقييم الادعاءات العلاجية، مع الإحالة الكاملة إلى تفاصيل المدارس العلاجية ومراجعة أدلتها في الكتاب الثاني دون تكرارها.',
    editorialNoteEn:
      'Phase 29 authoring (applied entry): practical patient-facing criteria for selecting a licensed, ethical psychotherapist and scrutinizing treatment claims, deferring therapeutic school theory and evidence history to Book 2.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة المهنية النفسية والقانونية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human clinical psychology and legal reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة بشرية في أخلاقيات المهنة النفسية لمراعاة تفاوت أنظمة الترخيص والتنظيم المهني بين الدول المختلفة',
      'التأكيد البشري على حيادية العرض دون تفضيل مدرسة علاجية واحدة أو ترويج عيادات بعينها',
    ],
    openVerificationItemsEn: [
      'Human ethics review ensuring licensing descriptions reflect variation across national jurisdictions',
      'Human verification that guidance stays strictly neutral without endorsing specific schools or clinics',
    ],
    sections: [
      {
        key: 'therapist_role_and_licensing',
        headingAr: 'دور المعالج النفسي المؤهَّل وحدود اختصاصه',
        headingEn: 'The Licensed Psychotherapist’s Role and Scope Boundaries',
        epistemicTag: 'P',
        bodyAr:
          'يتولّى المعالج النفسي المرخَّص تقديم التدخلات النفسية القائمة على الدليل ضمن تأهيله العلمي وخبرته وتراخيصه الرسمية المعتمدة في بلده. وهو يختلف في نطاق عمله عن الطبيب النفسي الذي يضطلع بالتقييم الطبي ووصف الأدوية ومتابعتها، كما يختلف عن المستشار العام غير المتخصص في الاضطرابات السريرية، وعن الإمام أو المرشد الديني الذي يقدم الدعم الروحي والأخلاقي.\n\nوتقضي الأمانة المهنية بأن يوضح المعالج منذ الجلسة الأولى مؤهلاته وحدود اختصاصه، وأسلوب العمل المقترح، ومدة المتابعة التقريبية، وآلية حفظ السرية، وما يقدّمه مقابل ما يحتاج إلى إحالة طبية أو اجتماعية مساندة.',
        bodyEn:
          'A licensed psychotherapist delivers structured, evidence-informed psychological interventions strictly within their formal training, supervised competence, and jurisdiction’s regulatory license. That role differs clearly from the psychiatrist who manages medical diagnosis and medication, from general non-clinical counselors, and from religious mentors offering spiritual guidance.\n\nProfessional integrity means stating credentials, scope limits, proposed methods, anticipated goals, confidentiality rules, and referral triggers right from the outset.',
        citationIds: ['REF-P-021', 'REF-P-024'],
      },
      {
        key: 'evaluating_therapy_claims',
        headingAr: 'معايير اختيار المعالج وتمحيص الادعاءات باسم العلم أو الدين',
        headingEn: 'Selecting a Therapist and Evaluating Claims Made in Science or Faith',
        epistemicTag: 'P',
        bodyAr:
          'يحق لكل مراجع أن يسأل بعقل ناقد قبل بدء الجلسات، دون حرج أو مجاملة. فمنهجية البحث العلمي تضع معايير واضحة لتقييم المصداقية: وجود ترخيص مهني قابل للتحقق، وتوافق المنهج المستخدم مع طبيعة المشكلة، واستناد الادعاءات إلى أدلة بحثية منشورة لا إلى تجارب شخصية معزولة أو مصطلحات علمية رنانة تُستخدم لإضفاء هالة زائفة على ممارسات غير مثبتة.\n\nوفي المقابل، تشمل علامات التحذير الواضحة: الادعاء بنسبة شفاء مضمونة، أو اشتراط مبالغ مالية مقابل نتائج قطعية، أو إغراء المريض بالاعتماد العاطفي الطويل على المعالج، أو مهاجمة الأطباء والدواء بلا بيّنة، أو إقحام فتاوى فقهية خارج الاختصاص، أو استباحة أسرار المريض.',
        bodyEn:
          'Every prospective client has the right to ask critical questions before committing to care. Scientific standards point to concrete indicators of credibility: verifiable licensure, alignment between the chosen modality and the presenting issue, transparent grounding in published evidence rather than isolated anecdotes, and freedom from inflated jargon masking unproven techniques.\n\nClear warning signs include guaranteed-cure promises, high upfront fees tied to assured outcomes, cultivating emotional dependence, dismissing medical consultation without evidence, issuing religious rulings beyond competence, or violating privacy.',
        bulletsAr: [
          'التحقق من الدرجة الأكاديمية والترخيص الرسمي وسنوات التدريب والإشراف المهني.',
          'السؤال المباشر عن الدليل العلمي للنهج المقترح، وما إذا كان يُستخدم وحده أو بالتنسيق مع طبيب.',
          'مغادرة أي علاقة مهنية تتضمن تخويفًا أو استغلالًا ماليًا أو تجاوزًا للحدود الشخصية أو السرية.',
        ],
        bulletsEn: [
          'Verifying academic qualifications, active licensure, and supervised training.',
          'Asking plainly about empirical support for the proposed approach and when medical collaboration applies.',
          'Stepping away safely from any relationship marked by intimidation, financial exploitation, or boundary violations.',
        ],
        citationIds: ['REF-P-006', 'REF-P-021'],
      },
      {
        key: 'respecting_patient_values',
        headingAr: 'احترام قيم المريض وخصوصيته وحقه في الرأي الثاني',
        headingEn: 'Respecting Values, Privacy, and the Right to a Second Opinion',
        epistemicTag: 'I',
        bodyAr:
          'يقوم العلاج النفسي المهني على تحالف متكافئ يحترم معتقدات المريض وثقافته واستقلاليته دون فرض فلسفة شخصية على حياته، كما يضمن حقه في طلب توضيح أو استشارة معالج آخر مرخص أو إنهاء المتابعة بأمان وتنسيق كلما شعر بعدم الملاءمة المهنية أو القيمية. وهذه الفروسية المهنية تحمي المريض وتُعلي من شأن الأمانة في الاختصاص.',
        bodyEn:
          'Ethical psychotherapy builds a respectful alliance honoring the client’s beliefs, culture, and autonomy rather than imposing personal ideology. It equally protects the right to ask questions, seek a licensed second opinion, or transition safely to another qualified provider whenever professional fit is lacking.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يكفي لقب «مدرب حياة» أو «مستشار طاقة» لعلاج الاضطرابات النفسية؟',
        a: 'لا. الألقاب التسويقية العامة لا تحل محل التأهيل السريري والترخيص الرسمي، ويُعدّ استخدامها في علاج الاكتئاب أو الصدمات أو الوسواس أو الإدمان تجاوزًا للاختصاص وقد يؤخر حصول المريض على رعاية آمنة.',
      },
      {
        q: 'هل من الطبيعي أن أشعر بالحاجة إلى تبديل المعالج إذا لم أشعر بالأمان المهني؟',
        a: 'نعم. التحالف المهني الآمن والمحترم ركن أساسي في فعالية العلاج، ومن حق المريض طلب التوضيح أو البحث عن معالج مرخص آخر يناسب حاجته وقيمه دون شعور بالذنب.',
      },
    ],
    faqsEn: [
      {
        q: 'Are unregulated coaching or energy-healing titles qualified to treat clinical disorders?',
        a: 'No. Generic marketing titles never replace licensed clinical training. Treating depression, trauma, OCD, or addiction outside formal licensure crosses scope boundaries and can delay safe care.',
      },
      {
        q: 'Is it reasonable to change therapists if the professional fit does not feel safe?',
        a: 'Yes. A respectful, transparent therapeutic alliance underpins effective care, and choosing another licensed professional without guilt is entirely within a patient’s rights.',
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن شهرة المتحدث على منصات التواصل دليل على كفاءته العلاجية أو ترخيصه المهني.',
      'ظن أن المعالج المرخص سيفرض إلحادًا أو قيمًا تناقض إيمان المريض بحكم تخصصه.',
    ],
    misconceptionsEn: [
      'Equating social-media popularity with clinical competence or active regulatory licensure.',
      'Assuming every licensed therapist seeks to undermine a client’s religious beliefs.',
    ],
    refIds: ['REF-P-021', 'REF-P-024', 'REF-P-006', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 5. M06.B04.C01.S01.A05 — الطب النفسي
  // ---------------------------------------------------------------------------
  'M06.B04.C01.S01.A05': {
    articleId: 'M06.B04.C01.S01.A05',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-007'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة والعشرين (مدخل تطبيقي — حساسية مرتفعة): يبيّن الاختصاص الطبي الفريد للطبيب النفسي ومتى يكون التقييم الطبي النفسي ضروريًا، مع التمييز الصريح عن المعالج النفسي والإرشاد الديني، دون تشخيص آلي أو وصف جرعات دوائية.',
    editorialNoteEn:
      'Phase 29 authoring (applied entry — elevated sensitivity): defines the psychiatrist’s distinct medical role and assessment indications without providing self-diagnosis rules or medication dosages.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية النفسية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric and Sharia reviews have not started yet.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية بشرية لمراجعة صياغة مؤشرات التقييم الطبي النفسي واستبعاد الأسباب العضوية والعصبية',
      'مطابقة أرقام الصفحات الورقية لكتاب مصالح الأبدان والأنفس للبلخي (مصنَّف قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Human psychiatric review verifying assessment indications and organic/neurological rule-out wording',
      'Manual print-page check for al-Balkhi’s Masalih al-Abdan wa al-Anfus (partially verified)',
    ],
    sections: [
      {
        key: 'psychiatrist_medical_scope',
        headingAr: 'ما الذي يميّز اختصاص الطبيب النفسي عن غيره؟',
        headingEn: 'What Distinguishes the Psychiatrist’s Medical Scope?',
        epistemicTag: 'P',
        bodyAr:
          'الطبيب النفسي طبيب مجاز تخصّص بعد دراسة الطب العام في تشخيص وعلاج الاضطرابات النفسية والعصبية والسلوكية من منظور طبي شامل يجمع الجسد والنفس والبيئة. ويتفرّد اختصاصه بقدرته على استبعاد الأسباب العضوية المسبّبة أو المضاعِفة للأعراض (مثل اضطرابات الغدد أو النقص الغذائي الشديد أو التأثيرات الدوائية أو الحالات العصبية)، وإجراء التقييم الطبي النفسي والتشخيص التفريقي عند الاقتضاء، ووضع الخطة الطبية والدوائية ومتابعتها بأمان بالتنسيق مع المعالج النفسي أو أطباء التخصصات الأخرى.\n\nولا يمنح هذا الاختصاص الطبيب سلطةً مطلقة تلغي دور المعالج النفسي أو الأسرة أو المرشد الديني، كما لا يحق لأي من تلك الأدوار أن يصادر اختصاص الطبيب أو يفتي ببطلان تشخيصه أو دوائه.',
        bodyEn:
          'A psychiatrist is a licensed physician specialized in evaluating, diagnosing, and medically managing mental, neurological, and behavioral conditions across biological, psychological, and social factors. Unique to this scope is ruling out organic medical causes—endocrine disorders, severe deficiencies, medication interactions, or neurological illness—establishing differential diagnosis when warranted, and prescribing and monitoring pharmacotherapy safely alongside psychotherapy and other medical specialists.\n\nThat medical authority complements rather than replaces therapists, families, or religious mentors—while none of those other roles may override medical assessment or dismiss prescribed care.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-003'],
      },
      {
        key: 'when_psychiatric_eval_needed',
        headingAr: 'متى يُنصح بالتقييم الطبي النفسي المتخصص؟',
        headingEn: 'When Is Psychiatric Evaluation Appropriate?',
        epistemicTag: 'P',
        bodyAr:
          'تؤكّد الأدلة التصنيفية والإرشادات الصحية الدولية للرعاية غير المتخصصة ضرورة طلب تقييم طبي نفسي متى كانت الأعراض شديدة أو طويلة الأمد أو معيقة للحياة اليومية، أو لم تتحسن بالمساندة العامة والإرشاد، أو شملت تغيرات حادة في النوم والشهية والطاقة والتفكير، أو ترافقت مع أعراض جسدية وعصبية غامضة، أو نوبات ذهان وهوس وهلوسة وأوهام، أو تعاطٍ وإدمان، أو أفكار خطر على النفس أو الآخرين.',
        bodyEn:
          'International diagnostic references and non-specialist clinical guidelines emphasize psychiatric evaluation when symptoms are severe, persistent, or functionally impairing; fail to respond to general support; involve marked shifts in sleep, appetite, energy, or thinking; include unexplained neurological or somatic signs, psychosis, mania, substance dependence, or safety risks to self or others.',
        bulletsAr: [
          'استبعاد الأسباب الجسدية والعصبية قبل افتراض أن الأعراض «نفسية بحتة» أو «روحية».',
          'إتاحة خيار الجمع المتوازن بين العلاج الدوائي عند الحاجة والعلاج النفسي بالكلام.',
          'توثيق التاريخ المرضي والأدوية الحالية والحساسية الدوائية بوضوح خلال الزيارة.',
        ],
        bulletsEn: [
          'Ruling out physical and neurological contributors before assuming symptoms are purely psychological or spiritual.',
          'Coordinating pharmacotherapy where clinically indicated alongside structured talk therapy.',
          'Bringing complete medical histories, current prescriptions, and allergies to the consultation.',
        ],
        citationIds: ['REF-E-003', 'REF-P-002'],
      },
      {
        key: 'heritage_body_soul_perspective',
        headingAr: 'جذور الوعي بالبعد الجسدي في التراث الطبي الإسلامي',
        headingEn: 'Early Awareness of Body–Soul Interplay in Islamic Medicine',
        epistemicTag: 'T',
        bodyAr:
          'لم يكن التمييز بين الاعتلال البدني والنفسي وتداخلهما غريبًا عن الأطباء المسلمين الأوائل؛ فقد قرر أبو زيد البلخي في مصنّفه المبكر أن حفظ صحة الأبدان والأنفس يسيران معًا وأن لكل علة أسبابها وعلاجها المناسب، مع التحذير من إهمال الجسم عند علاج النفس أو إهمال النفس عند علاج الجسم. ويُقرأ هذا الوعي التراثي بوصفه شاهدًا حضاريًا على احترام العلم الطبي لا بوصفه بديلًا عن الطب النفسي الحديث وأدواته التشخيصية.',
        bodyEn:
          'Recognizing the interplay between bodily and psychological illness has deep roots in early Islamic medical writing. Abu Zayd al-Balkhi famously observed that sustenance for body and soul belong together, each requiring suited remedies. This heritage affirms respect for medical inquiry without claiming medieval texts substitute for modern psychiatric diagnostics or pharmacology.',
        citationIds: ['REF-T-002'],
      },
    ],
    faqsAr: [
      {
        q: 'هل تعني زيارة الطبيب النفسي بالضرورة أنني سأتناول أدوية مدى الحياة؟',
        a: 'لا على الإطلاق. قد ينتهي التقييم الطبي إلى الاطمئنان أو التوصية بالعلاج النفسي وحده أو فحوص جسدية أخرى، وحتى عند وصف دواء تكون مدته وخطة مراجعته قرارًا طبيًا فرديًا يُناقش معك بشفافية.',
      },
      {
        q: 'ما الفرق بين الطبيب النفسي والمعالج النفسي؟',
        a: 'الطبيب النفسي طبيب مجاز يتولى التقييم الطبي والتشخيص والوصف الدوائي، أما المعالج النفسي المرخص فيركز على الجلسات النفسية العلاجية وتعديل السلوك والأفكار والتكيف — وغالبًا يعمل الاثنان بتكامل يخدم المريض.',
      },
    ],
    faqsEn: [
      {
        q: 'Does seeing a psychiatrist automatically mean taking medication for life?',
        a: 'No. Assessment may conclude with reassurance, physical medical tests, or psychotherapy alone. Even when medication is recommended, duration and periodic review remain individualized discussions with your physician.',
      },
      {
        q: 'How do a psychiatrist and a psychotherapist differ?',
        a: 'A psychiatrist is a medical doctor focused on medical evaluation, diagnosis, and medication management; a licensed psychotherapist specializes in structured psychological therapies. Together, they frequently coordinate complementary care.',
      },
    ],
    misconceptionsAr: [
      'اعتبار زيارة الطبيب النفسي علامة جنون أو وصمة لا تُمحى أو فقدانًا للأهلية.',
      'الظن أن الطبيب النفسي يعارض القيم الدينية أو العلاج النفسي بالكلام تلقائيًا.',
    ],
    misconceptionsEn: [
      'Equating a psychiatric visit with loss of sanity, permanent stigma, or legal incapacity.',
      'Assuming psychiatric medicine automatically opposes religious faith or talk therapy.',
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-E-003', 'REF-T-002'],
  },

  // ---------------------------------------------------------------------------
  // 6. M06.B04.C01.S01.A06 — الدواء والمتابعة الطبية [HIGH SENSITIVITY]
  // ---------------------------------------------------------------------------
  'M06.B04.C01.S01.A06': {
    articleId: 'M06.B04.C01.S01.A06',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة والعشرين (مدخل تطبيقي — عالي الحساسية): يصحّح الخوف غير العلمي من الأدوية النفسية ويرسّخ مبدأ الموافقة المستنيرة والمتابعة الدورية مع الطبيب المختص، ويحظر تمامًا ذكر أي جرعات أو أسماء أدوية كوصفات أو توجيه بإيقاف العلاج أو تعديله ذاتيًا.',
    editorialNoteEn:
      'Phase 29 authoring (applied entry — high sensitivity): addresses myths around psychiatric medication, affirms informed consent and supervised physician follow-up, and strictly prohibits dosages, prescriptions, or self-discontinuation advice.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية النفسية والصيدلانية والشرعية البشرية إلزامية قبل أي نشر عام.',
    reviewNoteEn: 'Internal editorial publication; independent human psychiatric, pharmacological, and Sharia reviews are mandatory before any public release.',
    openVerificationItemsAr: [
      'مراجعة طبية نفسية وصيدلانية بشرية إلزامية لضوابط سلامة المتابعة الدوائية والتحذير من التوقف المفاجئ',
      'مطابقة المراجع الفقهية في الموافقات للشاطبي لحماية حفظ النفس والعقل (مصنَّف قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Mandatory human psychiatric and pharmacology review of follow-up safety language and abrupt-stop warnings',
      'Manual print check of al-Shatibi’s Al-Muwafaqat citations on preserving life and intellect (partially verified)',
    ],
    sections: [
      {
        key: 'dispelling_medication_myths',
        headingAr: 'تفكيك الخوف غير العلمي والتهويل حول الأدوية النفسية',
        headingEn: 'Dispelling Unscientific Fear and Stigma Around Psychiatric Medication',
        epistemicTag: 'P',
        bodyAr:
          'يتعرّض كثير من المرضى إلى ضغط نفسي واجتماعي قاسٍ يمنعهم من قبول تقييم دوائي أو يوقعهم في الخوف من شعارات معمّمة مثل «كل دواء نفسي يسبّب الإدمان أو يغيّر الشخصية». وتكشف المعرفة الطبية الرصينة بطلان التعميم في الاتجاهين: فالأدوية النفسية ليست «حلًا سحريًا» يناسب كل ضيق عابر، وليست «سمومًا» تُحارب على الإطلاق، بل هي فئات علاجية متنوعة تُوصف لحالات محددة بعد تقييم طبي فردي يوازن الفوائد المتوقعة بالمخاطر والآثار الجانبية المحتملة.\n\nوتؤكد الإرشادات الصحية الدولية أن قرار استخدام الدواء يظل قائمًا على الموافقة المستنيرة للمريض، ومراعاة التاريخ الصحي والأمراض المزمنة والتداخلات الدوائية، والتزام المتابعة الدورية مع الطبيب.',
        bodyEn:
          'Many patients face intense pressure discouraging medical options through sweeping slogans such as “every psychiatric medicine causes addiction or erases who you are.” Sound medical education rejects extremes in both directions: psychiatric medications are neither universal cures for ordinary stress nor blanket poisons. They comprise distinct therapeutic classes prescribed selectively after individualized assessment weighing benefits, risks, and side effects.\n\nInternational clinical guidance centers decisions on informed consent, medical history, drug interactions, and ongoing physician supervision.',
        citationIds: ['REF-E-003', 'REF-P-001', 'REF-P-002'],
      },
      {
        key: 'informed_consent_and_no_abrupt_stop',
        headingAr: 'المتابعة الطبية المستمرة وحظر الإيقاف المفاجئ بإيعاز غير مختص',
        headingEn: 'Supervised Follow-Up and Prohibiting Unsupervised Discontinuation',
        epistemicTag: 'P',
        bodyAr:
          'يُحظر في هذه الموسوعة تمامًا ذكر أسماء أدوية محددة كوصفات شخصية أو اقتراح جرعات أو توصية القارئ ببدء علاج دوائي أو زيادته أو خفضه أو إيقافه. كما يُعدّ إقدام أي قريب أو راقٍ أو مرشد غير طبيب على مطالبة المريض بإيقاف دوائه فجأة عند شعوره بأول تحسّن — أو بدعوى أنه «ضعف توكل» — تصرّفًا خطيرًا قد يعرّض المريض لأعراض انسحاب مزعجة أو انتكاس حاد أو تدهور في السلامة.\n\nوتشمل المتابعة المسؤولة إبلاغ الطبيب المعالج فورًا بأي أثر جانبي مقلق أو تحوّل مفاجئ في المزاج أو النوم أو السلوك، والتخطيط المشترك لأي تعديل أو تدرّج مستقبلي تحت إشراف طبي مباشر.',
        bodyEn:
          'This encyclopedia strictly avoids naming specific medications as personal prescriptions, quoting dosages, or telling readers to start, raise, lower, or stop treatment. Equally hazardous is any relative, spiritual healer, or non-medical adviser urging abrupt discontinuation after initial improvement—or labeling adherence “weak faith.” Sudden stops can trigger uncomfortable withdrawal reactions, sharp relapse, or severe safety deterioration.\n\nSafe follow-up means reporting concerning side effects or sudden mood, sleep, or behavioral shifts promptly to the prescribing physician and discussing any gradual changes exclusively under direct medical care.',
        bulletsAr: [
          'السؤال المباشر للطبيب عن هدف الدواء والمدة المتوقعة وآثاره الجانبية ومتى يجب التواصل فورًا.',
          'عدم مقارنة تجربتك الدوائية بتجربة قريب أو منشور على مواقع التواصل الاجتماعي.',
          'رفض أي ضغط خارجي يدعوك للتوقف المفاجئ أو استبدال المتابعة الطبية بمستحضرات مجهولة.',
        ],
        bulletsEn: [
          'Asking the prescribing clinician clearly about goals, expected timeline, side effects, and urgent warning signs.',
          'Avoiding comparisons with a relative’s medication experience or social-media commentary.',
          'Rejecting outside pressure to quit abruptly or swap physician supervision for unproven remedies.',
        ],
        citationIds: ['REF-E-003', 'REF-I-001'],
      },
      {
        key: 'maqasid_protection_and_autonomy',
        headingAr: 'مقاصد حفظ النفس والعقل واحترام قرار المريض',
        headingEn: 'Preserving Life and Mind While Honoring Autonomy',
        epistemicTag: 'T',
        bodyAr:
          'في ميزان المقاصد الشرعية الذي أصّله الإمام الشاطبي، يحتل حفظ النفس وحفظ العقل موقعًا أساسيًا يوجب دفع الضرر بالوسائل المشروعة الآمنة. ولا يتعارض احترام التداوي الطبي مع التوكل أو الكرامة؛ بل إن تعريض مريض للخطر بمنعه من متابعته الطبية هو ما يصادم مبدأ الرحمة وحفظ الأمانة.',
        bodyEn:
          'In classical objectives of Islamic law articulated by al-Shatibi, safeguarding life and intellect stand as foundational priorities requiring protection against preventable harm through legitimate means. Respecting medical supervision harmonizes with trust and dignity—whereas obstructing safe care violates mercy and stewardship.',
        citationIds: ['REF-T-009'],
      },
    ],
    faqsAr: [
      {
        q: 'أشعر بتحسّن ملحوظ بعد الدواء، هل يمكنني إيقافه بنفسي لتجنب الاعتماد عليه؟',
        a: 'لا تُوقف أي دواء نفسي من تلقاء نفسك أبدًا. التحسّن يعني غالبًا أن الخطة العلاجية تعمل بنجاح، ويجب مناقشة الطبيب المعالج حول التوقيت الآمن وأي خطة تدرج مستقبلية.',
      },
      {
        q: 'هل يجوز للراقي أو المرشد الديني أن يفتي بحرمة دواء نفسي معيّن؟',
        a: 'لا. تقييم الحاجة إلى الدواء وأمانه وتأثيراته الجانبية اختصاص طبي محض، ودور المرشد الديني هو دعم المريض معنويًا وحثّه على استشارة الطبيب الثقة.',
      },
    ],
    faqsEn: [
      {
        q: 'I feel much better now—can I stop my prescribed medication on my own?',
        a: 'Never stop psychiatric medication abruptly without physician supervision. Feeling better often reflects that care is working; discuss safe timelines and any eventual tapering plan directly with your prescriber.',
      },
      {
        q: 'May a religious mentor declare a specific psychiatric prescription forbidden?',
        a: 'No. Evaluating medical necessity, safety, and interactions belongs strictly to qualified physicians; spiritual mentors support dignity and encourage trusted clinical consultation.',
      },
    ],
    misconceptionsAr: [
      'التعميم بأن جميع الأدوية النفسية مخدّرة أو تسبب الإدمان حتمًا.',
      'ترويج فكرة أن ترك الدواء فجأة علامة شجاعة أو توكل صادق.',
    ],
    misconceptionsEn: [
      'Claiming every psychiatric prescription is sedating or inevitably addictive.',
      'Presenting abrupt self-discontinuation as proof of courage or religious trust.',
    ],
    refIds: ['REF-E-003', 'REF-P-001', 'REF-P-002', 'REF-T-009', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 7. M06.B04.C01.S01.A07 — الإحالة إلى المتخصص [ELEVATED]
  // ---------------------------------------------------------------------------
  'M06.B04.C01.S01.A07': {
    articleId: 'M06.B04.C01.S01.A07',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-033'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة والعشرين (مدخل تطبيقي — حساسية مرتفعة): يقدّم ميثاق توزيع الأدوار الخمسة (الطبيب النفسي، المعالج النفسي، الأسرة، المستشار/المرشد، الإمام/المرشد الديني) وضوابط الإحالة الدافئة ومنع تضارب النصائح، ويربط مباشرةً بمصفوفة الإحالة العاجلة في الفصل الثاني.',
    editorialNoteEn:
      'Phase 29 authoring (applied entry — elevated sensitivity): formalizes the five-role division of responsibility (psychiatrist, licensed therapist, family, counselor, imam/religious mentor), respectful warm-handoff standards, and conflict-prevention rules, cross-linked to the Chapter 2 referral matrix.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة متعددة التخصصات البشرية (طبيب نفسي، معالج، مستشار، شرعي) لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human multidisciplinary review (psychiatrist, therapist, counselor, Sharia scholar) has not started yet.',
    openVerificationItemsAr: [
      'مراجعة بشرية متعددة التخصصات لتدقيق لغة التنسيق بين الأدوار الخمسة وعدم تداخل الصلاحيات',
      'التأكد من عدم تقديم أي دور بصلاحية مطلقة على بقية الأدوار أو اختزال قرار المريض المستنير',
    ],
    openVerificationItemsEn: [
      'Multidisciplinary human review confirming non-overlapping wording across the five roles',
      'Verification that no single role holds absolute override authority over informed patient decisions',
    ],
    sections: [
      {
        key: 'five_role_matrix',
        headingAr: 'توزيع الأدوار الخمسة دون تجاوز للاختصاص',
        headingEn: 'Five Complementary Roles Without Crossing Scope Boundaries',
        epistemicTag: 'E',
        bodyAr:
          'يتحقق التكامل المسؤول حين يعرف كل طرف دوره وحدوده فلا يتنازع أحد سلطة مطلقة على المريض ولا يتركه تائهًا بين توجيهات متضاربة. وفي هذه الموسوعة تُضبط الشراكة عبر خمسة أدوار واضحة ومتكاملة يحكمها احترام المريض وخصوصيته:\n\nأولًا، الطبيب النفسي: يتولّى التقييم الطبي والنفسي والتشخيص عند الاقتضاء، وتحديد الخطة الطبية والدوائية ومتابعتها ضمن اختصاصه. ثانيًا، المعالج النفسي المؤهَّل: يقدّم التدخلات النفسية التي تقع ضمن تأهيله وترخيصه. ثالثًا، الأسرة والدعم الاجتماعي: تؤدي دور المساندة والاحتواء وتوفير بيئة آمنة دون فرض العلاج أو التحول إلى جهة تشخيص. رابعًا، المستشار أو المرشد العام: يقدّم الدعم والتوجيه ضمن حدود تأهيله مع الإحالة الفورية متى تجاوزت الحالة نطاقه. خامسًا، الإمام أو المرشد الديني: يقدّم الدعم الروحي والأخلاقي والاستماع والتوجيه الديني المسؤول مع احترام العلاج الطبي والنفسي والإحالة للمختص عند الحاجة.',
        bodyEn:
          'Responsible integration succeeds when every participant honors both competence and limits—no single role claims absolute authority over the patient, and nobody leaves the patient lost between contradictory orders. Five distinct, complementary roles anchor this model:\n\nFirst, the psychiatrist handles medical-psychiatric evaluation, diagnosis where appropriate, and physician-supervised medication care. Second, the licensed psychotherapist delivers evidence-informed psychological therapy within formal training. Third, family and social support provide compassionate presence and safety without diagnosing or coercing treatment. Fourth, the counselor or non-clinical adviser offers structured guidance within scope, referring promptly when complexity exceeds training. Fifth, the imam or religious mentor offers spiritual and moral listening alongside respect for medical care and timely clinical referral.',
        citationIds: ['REF-E-003', 'REF-P-021'],
      },
      {
        key: 'warm_handoff_standards',
        headingAr: 'آداب الإحالة المسؤولة ومنع تضارب التدخلات',
        headingEn: 'Warm Handoff Standards and Preventing Conflicting Advice',
        epistemicTag: 'P',
        bodyAr:
          'تُعد الشجاعة في الإحالة حين تتجاوز المشكلة قدرة المساعد علامةً أصيلة على الفروسية المهنية والأمانة لا علامة ضعف. والإحالة الناجحة لا تعني طرد المريض أو إخافته، بل خطوات واضحة: شرح سبب الحاجة إلى مختص بلغة مطمئنة تحفظ كرامته، وأخذ موافقته قبل أي تواصل مع جهة أخرى، وتجنّب إصدار تشخيصات قطعية أو وعود علاجية نيابةً عن المختص، وتشجيع المريض على إبلاغ كل طرف بالرعاية التي يتلقاها لدى الطرف الآخر لمنع تضارب النصائح.',
        bodyEn:
          'Courageous referral when a case exceeds one’s training embodies professional chivalry rather than failure. An ethical referral neither abandons nor frightens the person: it calmly explains why specialized skill helps, honors privacy and obtains consent before any direct coordination, refrains from issuing definitive labels on behalf of the clinician, and invites transparent communication across providers to prevent contradictory instructions.',
        bulletsAr: [
          'تمييز «التوجيه الودي إلى تقييم متخصص» عن «إلصاق تشخيص جاهز» بالمريض.',
          'الحصول على إذن صريح من المريض البالغ قبل مشاركة أي معلومة مع طبيب أو معالج أو فرد أسرة.',
          'إيقاف التوجيهات المنزلية أو الدينية المتعارضة مع الخطة الطبية لحين مناقشة المختص.',
        ],
        bulletsEn: [
          'Distinguishing a gentle referral suggestion from stamping an amateur diagnosis onto the person.',
          'Securing explicit adult consent prior to sharing details across providers or family members.',
          'Pausing conflicting informal advice until checked openly with licensed clinicians.',
        ],
        citationIds: ['REF-P-008', 'REF-E-003'],
      },
      {
        key: 'shared_accountability',
        headingAr: 'قرار المريض المستنير وميثاق الشراكة',
        headingEn: 'Informed Patient Autonomy Inside Coordinated Care',
        epistemicTag: 'I',
        bodyAr:
          'لا يوضع المريض في خانة المتلقي السلبي؛ بل يظل صاحب القرار المستنير في شأن رعايته — ما لم يتعطل تقديره للسلامة في حالة طوارئ تستوجب تدخلًا طبيًا وقانونيًا لحمايته. ومن حقّه أن يفهم سبب كل إحالة، ويسأل عن البدائل، ويحتفظ بسجل واضح لمواعيده وتوصياته ليتسق الجميع حول مصلحته وكرامته.',
        bodyEn:
          'Patients are never passive objects shifted between experts. Competent adults remain the primary decision-makers regarding their care, supported with clear explanations, alternative options, and transparent summaries of every referral—unless acute emergency risk requires immediate protective intervention under applicable law.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يُشترط أن يتفق الإمام والمعالج النفسي على كل تفسير قبل مساعدة المريض؟',
        a: 'لا يُشترط التطابق النظري، بل يُشترط الاحترام المتبادل لحدود الاختصاص وعدم تعطيل أحدهما لدور الآخر أو تشتيت المريض بنصائح متناقضة حول الدواء أو التشخيص.',
      },
      {
        q: 'كيف يشرح المربي أو الإمام فكرة الإحالة لمختص دون إثارة الخوف أو الوصمة؟',
        a: 'بالتأكيد على أن طلب رأي طبي أو نفسي خطوة حكيمة مشابهة لمراجعة طبيب الباطنية أو العيون، وبإبراز أن كرامة الشخص وإيمانه محفوظان تمامًا عند تلقي العون المتخصص.',
      },
    ],
    faqsEn: [
      {
        q: 'Must an imam and a therapist agree on every theoretical model before helping someone?',
        a: 'No. What protects patients is mutual respect for scope boundaries—neither party sabotaging the other’s role or issuing conflicting directives over medication or diagnosis.',
      },
      {
        q: 'How can a mentor suggest referral without triggering shame or fear?',
        a: 'Frame clinical evaluation as prudent stewardship comparable to seeing any other medical specialist, reassuring the person that dignity and faith stay wholly intact.',
      },
    ],
    misconceptionsAr: [
      'اعتبار إحالة الإمام أو المستشار لمختص اعترافًا بعجز الإرشاد الديني.',
      'منح أي فرد في الأسرة أو المرشدين سلطة إجبار المريض البالغ أو تعطيل خطة الطبيب.',
    ],
    misconceptionsEn: [
      'Treating timely referral from a mentor or counselor as failure of spiritual guidance.',
      'Granting any single non-medical figure absolute power to override clinical care plans.',
    ],
    refIds: ['REF-E-003', 'REF-P-021', 'REF-P-008', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 8. M06.B04.C01.S01.A08 — حدود التدخل غير المتخصص [HIGH SENSITIVITY]
  // ---------------------------------------------------------------------------
  'M06.B04.C01.S01.A08': {
    articleId: 'M06.B04.C01.S01.A08',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة والعشرين (مدخل تطبيقي — عالي الحساسية): ميثاق صريح للوقاية من الاستغلال والتضليل والتدخل خارج الاختصاص باسم الدين أو العلم، ويفرّق بدقة وعدل بين الممارسة الإيمانية المشروعة وبين الدجل والشعوذة والادعاءات العلاجية غير المثبتة، مع الإحالة إلى فقه الرقية والشعوذة في الكتاب الأول.',
    editorialNoteEn:
      'Phase 29 authoring (applied entry — high sensitivity): sets an explicit charter against exploitation, misinformation, and unqualified intervention under religious or scientific labels, carefully separating legitimate faith from superstition and pseudotherapy while cross-linking Book 1.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والقانونية والطبية النفسية البشرية إلزامية قبل أي نشر عام.',
    reviewNoteEn: 'Internal editorial publication; independent human Sharia, legal, and clinical reviews are mandatory before any public release.',
    openVerificationItemsAr: [
      'مراجعة شرعية وقانونية وطبية بشرية لضوابط كشف الاستغلال المالي والروحي دون تعميم ظالم على الرقاة أو الأئمة المنضبطين',
      'مطابقة المراجع التراثية (إغاثة اللهفان والموافقات) مع الطبعات الورقية (مصنَّفان قيد التحقق الجزئي)',
    ],
    openVerificationItemsEn: [
      'Human Sharia, legal, and clinical review ensuring anti-exploitation criteria avoid unfair generalizations against ethical clergy',
      'Manual print check of Ibn al-Qayyim and al-Shatibi heritage editions (partially verified)',
    ],
    sections: [
      {
        key: 'anti_exploitation_red_lines',
        headingAr: 'الممارسات المحظورة التي تستغل حاجة المريض النفسية أو الروحية',
        headingEn: 'Exploitative Practices That Prey on Vulnerability',
        epistemicTag: 'E',
        bodyAr:
          'يتحوّل الألم النفسي والروحي حين يطول إلى لحظة ضعف قد يستغلها البعض باسم الدين أو باسم العلم الزائف. وترصد هذه الموسوعة تسعة أنماط صريحة تستوجب الحذر والمساءلة وحماية المريض فورًا: إطلاق وعود بالشفاء المضمون؛ طلب مبالغ مالية مقابل ضمان نتائج علاجية؛ منع المريض من مراجعة الطبيب؛ مطالبته بإيقاف الدواء أو العلاج؛ تخويفه أو إشعاره بالذنب بسبب مرضه؛ استغلال أسراره أو نقاط ضعفه؛ الادعاء بامتلاك معرفة غيبية بحالة المريض أو سبب ألمه؛ استخدام الرقية أو الإرشاد الديني لتبرير الإهمال الطبي؛ وتوظيف مصطلحات علمية رنانة لإضفاء مصداقية زائفة على ممارسات غير مثبتة.\n\nوتتجلّى هنا قيمة الزهد بمعناها الأصيل: عدم تحويل وجع الإنسان أو حاجته إلى سلعة أو وسيلة لنفوذ ومكسب مادي غير مشروع.',
        bodyEn:
          'Prolonged distress creates acute vulnerability that unscrupulous actors exploit under either religious or pseudo-scientific labels. This encyclopedia flags nine concrete red lines demanding immediate caution: promising guaranteed cures; charging fees tied to assured outcomes; blocking doctor visits; ordering patients to stop medication or therapy; instilling fear or guilt over illness; exploiting secrets or emotional weakness; claiming hidden knowledge of unseen causes; invoking ruqyah or spiritual advice to justify medical neglect; and dressing unproven practices in scientific-sounding jargon.\n\nHere zuhd proves its practical integrity: refusing to monetize human suffering or leverage vulnerability for gain or power.',
        citationIds: ['REF-E-003', 'REF-P-006'],
      },
      {
        key: 'separating_faith_from_superstition',
        headingAr: 'التمييز العادل بين الإيمان المشروع والشعوذة والادعاء الزائف',
        headingEn: 'Fairly Distinguishing Legitimate Faith From Exploitation',
        epistemicTag: 'T',
        bodyAr:
          'تقتضي الأمانة العلمية والإنصاف الشرعي ألا يُجرَّم التدين الصادق أو تُعمَّم أخطاء المستغلين على الأئمة والمرشدين الملتزمين. فقد فرّق علماء الإسلام قديمًا بين الرقية المشروعة الساكنة المقرونة بالتداوي والأسباب، وبين تلبيسات الشعوذة واستثارة الأوهام واستدرار الأموال على حساب عقول الناس وقلوبهم. فالدعم الروحي المنضبط يحفظ كرامة المريض ويحيله إلى الطبيب عند الحاجة، بينما يزرع الدجل الخوف والعزلة والتبعية العمياء.',
        bodyEn:
          'Fairness demands never tarring sincere believers or conscientious clergy with the misconduct of exploiters. Classical Islamic scholarship firmly separated modest, lawful spiritual comfort paired with medical effort from sorcery, deception, and profit-driven fear-mongering. Disciplined spiritual support preserves autonomy and encourages clinical consultation; exploitation breeds dread, isolation, and blind dependency.',
        bulletsAr: [
          'أهل الأمانة لا يحتكرون «سر الشفاء» ولا يُحرّمون سؤال طبيب ثانٍ أو مختص.',
          'أي دعوى بمعرفة غيبية أو إلقاء تهم السحر والعين جزافًا على الأقارب تفتح باب الفتنة والظلم.',
          'التثقيف العام والمحتوى الرقمي لا يمنح صاحبه رخصة تشخيص فردي أو وصف علاج للمتابعين.',
        ],
        bulletsEn: [
          'Trustworthy advisers never claim exclusive cures or forbid seeking second medical opinions.',
          'Wild claims of unseen knowledge or accusing relatives of sorcery cause severe relational harm.',
          'Public education or online commentary never authorizes diagnosing or prescribing for individual followers.',
        ],
        citationIds: ['REF-T-007', 'REF-T-009'],
      },
      {
        key: 'imam_scope_and_referral',
        headingAr: 'حدود دور المرشد الديني ومتى يجب أن يحيل؟',
        headingEn: 'Boundaries of the Religious Mentor and Mandatory Referral',
        epistemicTag: 'I',
        bodyAr:
          'يُعظّم هذا الميثاق دور الإمام أو المرشد الديني الصادق بوصفه سندًا أخلاقيًا وروحيًا قريبًا من الناس، ويحدد حدوده بحكمة: يستمع بتعاطف ويواسي بالقرآن والدعاء ويصحّح مفاهيم اليأس والقنوط دون إصدار تشخيص طبي أو نفسي، ودون التدخل في الدواء، ودون إدارة حالات الصدمة الشديدة أو الإدمان أو خطر إيذاء النفس وحده. ومتى ظهرت مؤشرات إعاقة وظيفية أو خطر على السلامة، تصبح الإحالة السريعة إلى المختص أمانةً شرعية وأخلاقية لا خيارًا ثانويًا.',
        bodyEn:
          'This charter honors conscientious imams and religious mentors as vital moral anchors while defining clear boundaries: offering empathetic listening, Quranic comfort, and realistic hope without issuing diagnoses, altering prescriptions, or attempting to manage severe trauma, addiction, or self-harm crises solo. When impairment or safety danger appears, timely referral becomes a direct ethical obligation.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يستحق الشخص الذي يدّعي إزالة مرض نفسي مقابل مبلغ مالي مضمون الثقة؟',
        a: 'لا. ضمان النتيجة العلاجية مقابل المال يتعارض مع أخلاقيات الطب وعلم النفس ومع الأمانة الشرعية، ويُعد مؤشر استغلال واضحًا يستوجب التوقف وطلب الرعاية المرخصة.',
      },
      {
        q: 'ماذا أفعل إذا وجدت إمامًا أو معالجًا يحذرني من الأطباء ويطلب كتمان زيارتي له؟',
        a: 'السرية المطلوبة لإخفاء الممارسة عن الأهل والطبيب ومنع التحقق الطبي مؤشر خطر صريح؛ انسحب بأمان وتواصل مع شخص موثوق وجهة طبية مرخصة أو جهات الحماية المختصة عند اللزوم.',
      },
    ],
    faqsEn: [
      {
        q: 'Should someone guaranteeing psychological recovery in exchange for payment be trusted?',
        a: 'No. Selling guaranteed clinical outcomes violates medical ethics, scientific honesty, and religious integrity, signaling clear exploitation.',
      },
      {
        q: 'What if an adviser warns me away from doctors and demands strict secrecy about our meetings?',
        a: 'Demanding secrecy to block medical oversight or family awareness is a serious red flag. Step away safely and reach out to trusted people and licensed clinicians—or protective authorities if threatened.',
      },
    ],
    misconceptionsAr: [
      'اعتقاد أن انتقاد الاستغلال باسم الرقية يعني رفض الرقية الشرعية المشروعة أو إنكار أثر الدعاء.',
      'تصديق أي تقنية جديدة لمجرد تزويقها بمصطلحات «طاقة» أو «كمّ» أو «برمجة» دون دليل علمي محكّم.',
    ],
    misconceptionsEn: [
      'Assuming criticism of exploitative healers dismisses legitimate prayer or modest lawful ruqyah.',
      'Trusting unproven techniques merely because marketing wraps them in quantum, energy, or neuroscience buzzwords.',
    ],
    refIds: ['REF-T-007', 'REF-T-009', 'REF-E-003', 'REF-P-006', 'REF-I-001'],
  },

  // ---------------------------------------------------------------------------
  // 9. M06.B04.C02.S01.A01 — مؤشرات الإحالة العاجلة للرعاية الطبية والوقاية من الخطر [HIGH SENSITIVITY]
  // ---------------------------------------------------------------------------
  'M06.B04.C02.S01.A01': {
    articleId: 'M06.B04.C02.S01.A01',
    lastRevisedAt: '2026-12-27',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-27',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-039', 'WRK-040', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة التاسعة والعشرين (مدخل مرجعي — عالي الحساسية): يقدّم مصفوفة الإحالة والسلامة ذات المستويات الأربعة كأداة تثقيف وإرشاد فقط (وليست أداة تشخيص أو فرز سريري معتمدة)، مع علامات التصعيد العام والطوارئ دون تفاصيل مصوَّرة أو أرقام خطوط ساخنة وهمية.',
    editorialNoteEn:
      'Phase 29 authoring (reference entry — high sensitivity): presents the four-tier educational Referral & Safety Matrix strictly as awareness guidance (NOT a validated diagnostic or clinical triage tool), listing general escalation markers without graphic detail or fabricated hotline numbers.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الطبية الطارئة والنفسية والقانونية والشرعية البشرية إلزامية قبل أي استخدام عام.',
    reviewNoteEn: 'Internal editorial publication; independent human emergency-medicine, psychiatric, legal, and Sharia reviews are mandatory before any public use.',
    openVerificationItemsAr: [
      'مراجعة بشرية إلزامية من مختص طب طوارئ وطب نفسي لاعتماد صياغة مستويات مصفوفة الإحالة الأربعة',
      'التأكد من عدم إيراد أي أرقام هواتف طوارئ غير مؤكدة أو إجراءات فرز سريري توهم بالتشخيص الآلي',
    ],
    openVerificationItemsEn: [
      'Mandatory human emergency-medicine and psychiatric review verifying the four-tier educational matrix wording',
      'Confirmation that zero unverified hotline numbers or pseudo-diagnostic triage claims appear',
    ],
    sections: [
      {
        key: 'matrix_disclaimer_scope',
        headingAr: 'بيان النطاق: أداة تثقيف للإحالة لا أداة تشخيص أو فرز سريري',
        headingEn: 'Scope Notice: Educational Guidance, Never Diagnosis or Triage',
        epistemicTag: 'I',
        bodyAr:
          'صُمِّمت هذه الصفحة المرجعية لتكون دليلًا تثقيفيًا وإرشاديًا عامًا يساعد القارئ والأسرة والمرشد غير المختص على إدراك متى ينبغي طلب الرعاية المتخصصة ومتى يلزم التحرّك الفوري، وهي ليست أداة تشخيص آلي ولا نموذج فرز سريري معتمدًا ولا تغني عن تقييم طبيب أو خدمات الطوارئ المحلية. ولا ينبغي لأي قارئ يواجه خطرًا حادًا أو فوريًا أن ينتظر إكمال قراءة المقال قبل طلب المساعدة المباشرة.',
        bodyEn:
          'This reference page serves strictly as general educational guidance helping readers, families, and non-clinical mentors recognize when specialized assessment or urgent assistance is warranted. It is NOT a diagnostic engine, validated clinical triage instrument, or substitute for licensed physicians and local emergency services. Anyone facing immediate danger must never wait to finish reading before contacting direct help.',
        citationIds: ['REF-I-001', 'REF-E-003'],
      },
      {
        key: 'four_tier_referral_matrix',
        headingAr: 'مصفوفة الإحالة والسلامة ذات المستويات الأربعة',
        headingEn: 'The Four-Tier Educational Referral & Safety Matrix',
        epistemicTag: 'E',
        bodyAr:
          'لتبسيط القرار العملي بعيدًا عن التهويل أو التهاون، تميّز هذه المصفوفة التثقيفية بين أربعة مستويات واضحة لتصعيد الرعاية:\n\nالمستوى الأول — الدعم العام والمتابعة المعتادة: ضغوط يومية مفهومة أو تعب عابر دون تعطّل شديد للعمل أو النوم أو العلاقات، وتكفيه المساندة الأسرية والراحة وتنظيم الروتين والدعم الإيماني المتزن مع مراقبة تطور الحال.\n\nالمستوى الثاني — حجز موعد مع مختص نفسي أو طبي: استمرار القلق أو الحزن أو الأرق أو الأفكار المتسللة لأسابيع، أو بدء التأثير الملحوظ في الدراسة أو العمل أو العلاقات، أو فشل خطوات الدعم العام في إحداث تحسن كافٍ.\n\nالمستوى الثالث — تقييم عاجل خلال وقت قصير جدًا: تدهور متسارع وشديد في أداء الوظائف اليومية، أو نوبات هلع متكررة معيقة، أو اضطراب شديد في التفكير والإدراك والسلوك، أو انقطاع مفاجئ عن دواء مهم، أو أعراض انسحاب من مواد مسببة للإدمان تستلزم إشرافًا طبيًا.\n\nالمستوى الرابع — حالة طوارئ تتطلب مساعدة فورية: وجود خطر إيذاء النفس أو الآخرين، أو فقدان القدرة على حفظ السلامة الشخصية، أو أعراض جسدية وعصبية حادة مفاجئة كفقدان الوعي أو ألم الصدر الشديد أو ضعف الحركة المفاجئ أو التشوّش الحاد، أو التسمم والانسحاب الطبي الخطر. في هذا المستوى يُتواصل فورًا مع خدمات الطوارئ المحلية أو أقرب قسم طوارئ مستشفى دون تأخير.',
        bodyEn:
          'To keep practical judgment clear without panic or complacency, this educational matrix separates four escalating tiers of support:\n\nTier 1 — General Support & Routine Follow-Up: understandable daily stress or brief distress without major disruption to sleep, work, or relationships. Rest, healthy routines, compassionate family presence, and balanced faith practices suffice while monitoring changes.\n\nTier 2 — Scheduled Clinical or Psychological Appointment: persistent worry, low mood, insomnia, intrusive thoughts, or emotional strain lasting weeks, beginning to impair work, study, or relationships, or not easing with everyday support.\n\nTier 3 — Urgent Professional Assessment: rapid, severe decline in daily functioning; escalating, disabling panic; markedly disturbed perception, judgment, or behavior; abrupt disruption of essential prescribed medication; or withdrawal symptoms requiring prompt medical supervision.\n\nTier 4 — Immediate Emergency Care: active risk of harm to self or others; inability to maintain personal safety; acute severe physical or neurological warning signs (such as loss of consciousness, severe chest pain, sudden weakness, or acute confusion); or dangerous overdose or medical withdrawal. Contact local emergency services or go immediately to the nearest emergency department without delay.',
        bulletsAr: [
          'المستوى الأول: دعم أسري وإيماني وتنظيم روتين يومي ومتابعة هادئة.',
          'المستوى الثاني: موعد منظم مع معالج نفسي مرخص أو طبيب لتقييم واضح.',
          'المستوى الثالث: تقييم طبي أو نفسي عاجل دون تأجيل لأيام طويلة أو انتظار «زوال الأعراض وحدها».',
          'المستوى الرابع: مساعدة طوارئ فورية ومرافقة آمنة للشخص حتى وصول المختصين.',
        ],
        bulletsEn: [
          'Tier 1: steady family support, balanced routines, and quiet monitoring.',
          'Tier 2: scheduled evaluation with a licensed clinician or physician.',
          'Tier 3: prompt urgent clinical review rather than waiting for symptoms to vanish on their own.',
          'Tier 4: immediate emergency response with calm, safe companionship until professionals take over.',
        ],
        citationIds: ['REF-E-003', 'REF-P-002', 'REF-E-002'],
      },
      {
        key: 'red_flags_and_safe_response',
        headingAr: 'العلامات العامة للتصعيد وأدب الاستجابة الآمنة',
        headingEn: 'General Escalation Signs and Safe Supportive Response',
        epistemicTag: 'P',
        bodyAr:
          'لا يجوز التقليل من شأن أي تغيّر حاد أو إخضاع الشخص للتأنيب أو التكفير أو الجدل العقائدي أثناء الأزمة. وتشير إرشادات الوقاية الدولية والمراجع التصنيفية إلى أن الاستجابة الأسلم أمام علامات الخطر هي الحفاظ على الهدوء، وعدم ترك الشخص المعرّض للخطر وحده متى أمكن بأمان دون تعريض المساعد للضرر، وإبعاد الأخطار الواضحة إن كان ذلك آمنًا، والاتصال الفوري بجهة الطوارئ المحلية أو أقرب طبيب ومستشفى.\n\nويُختَم بهذا المرجع المجلد السادس كله على القاعدة الجامعة للموسوعة: طلب الحق بأمانة، وحفظ كرامة الإنسان، ومعرفة حدود كل اختصاص، وجعل الرحمة أساس التعامل مع كل ألم.',
        bodyEn:
          'Sharp behavioral or safety shifts must never be brushed aside, scolded, or met with harsh theological debate during a crisis. International prevention guidance emphasizes responding calmly, avoiding leaving a distressed person alone when safe to stay without endangering yourself, ensuring immediate safety, and contacting local emergency responders or the nearest hospital without hesitation.\n\nThis reference entry closes Volume Six on the encyclopedia’s guiding ethic: seeking truth honestly, upholding human dignity, respecting every discipline’s boundaries, and anchoring care for pain in mercy.',
        citationIds: ['REF-E-002', 'REF-P-001'],
      },
    ],
    faqsAr: [
      {
        q: 'هل يجب التأكد من «التشخيص الدقيق» قبل التوجه إلى الطوارئ؟',
        a: 'لا أبدًا. عند وجود خطر على الحياة أو السلامة أو أعراض جسدية وعصبية حادة أو اضطراب شديد في الإدراك، يكون التوجه الفوري إلى الطوارئ هو القرار الآمن دون انتظار تسمية الحالة.',
      },
      {
        q: 'ماذا أفعل إن كنت مترددًا بين المستوى الثاني والثالث؟',
        a: 'عند الحيرة في سلامة الشخص أو شدة الأعراض، يُقدَّم الخيار الأحوط دائمًا: التواصل مع طبيب أو عيادة أو خط إرشاد طبي محلي موثوق لتقدير درجة الاستعجال مهنيًا بدل الانتظار بصمت.',
      },
    ],
    faqsEn: [
      {
        q: 'Do I need a confirmed diagnosis before going to an emergency department?',
        a: 'Never. Whenever safety is threatened, physical or neurological signs escalate abruptly, or perception becomes severely impaired, seek emergency evaluation immediately without waiting for a label.',
      },
      {
        q: 'What if I am unsure whether a situation falls under Tier 2 or Tier 3?',
        a: 'Err safely toward caution: contact a licensed physician, clinic, or verified local medical advisory line so professionals can judge urgency rather than waiting silently.',
      },
    ],
    misconceptionsAr: [
      'الانتظار طويلًا بعد ظهور علامات خطر واضحة أملًا في أن تزول وحدها أو خوفًا من كلام الناس.',
      'استخدام الجداول التثقيفية كتشخيص نهائي يغني عن الفحص الطبي المباشر.',
    ],
    misconceptionsEn: [
      'Delaying emergency care after clear warning signs appear out of hope they pass alone or fear of gossip.',
      'Treating educational referral guides as definitive clinical diagnosis replacing physician examination.',
    ],
    refIds: ['REF-P-002', 'REF-E-003', 'REF-E-002', 'REF-P-001', 'REF-I-001'],
  },
};
