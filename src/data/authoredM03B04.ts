import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 12 — Volume III, Book 4 (M03.B04): الفراسة وقراءة السلوك
 * (Firasah & Reading Behavior)
 *
 * All 11 immutable topics (C01: A01–A09 + C02: A01–A02).
 * Strict epistemic separation:
 *   - No raw IDs, epistemic letter tags, Latin tokens, or ASCII digits in Arabic prose/headings.
 *   - Clear distinction among observation, possible interpretation, multi-evidence inference, and unproven verdict.
 *   - Zero claims of reading character, secrets, truth, or lies from facial traits, single gestures, or names.
 *   - Heritage accounts are never presented as empirical validation of physiognomy or pseudoscience.
 *   - Internal editorial publication only; human specialist review remains NOT STARTED.
 */
export const AUTHORED_M03_B04: Record<string, FullArticleContent> = {
  'M03.B04.C01.S01.A01': {
    articleId: 'M03.B04.C01.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-011', 'WRK-013', 'WRK-015', 'WRK-017', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (بحث موسوعي): يؤصل مفهوم الفراسة لغةً وقرآنًا وتراثًا، ويفصل بين الدلالة التربوية والخبرة التاريخية وبين الادعاءات الحديثة غير المثبتة.',
    editorialNoteEn:
      'Phase 12 authoring (encyclopedic entry): tracing firasah across Arabic lexicon, scripture, and heritage while separating historical wisdom from modern unproven claims.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة (شرعية، لغوية، تاريخية) لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: [
      'مطابقة طبعات لسان العرب والمفردات ومدارج السالكين ومقدمة ابن خلدون لمدخل «فرس/توسم»',
      'تخريج الروايات المنسوبة إلى الفراسة في كتب التراث وعدم الاستشهاد بالضعيف منها',
      'مراجعة شرعية ولغوية وتاريخية بشرية مستقلة',
    ],
    openVerificationItemsEn: [
      'Lock print editions of Lisan al-Arab, al-Mufradat, Madarij al-Salikin, and Muqaddimah for firasah entries',
      'Independent hadith grading for any heritage reports commonly quoted under firasah',
      'Independent human Sharia, linguistic, and historical reviews',
    ],
    sections: [
      {
        key: 'lexical_and_quran',
        headingAr: 'الفراسة في اللغة والتوجيه القرآني للتوسّم والتبصّر',
        headingEn: 'Lexical Roots and Quranic Framing of Discernment',
        epistemicTag: 'Q',
        bodyAr:
          'في أصل اللسان العربي، يدور لفظ «الفراسة» حول دقة النظر وجودة الإدراك حين تُفحَص القرائن الظاهرة بعقل هادئ. وقد أورد القرآن الكريم معنى قريبًا منه في سورة الحجر (الآية ٧٥): ﴿إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّلْمُتَوَسِّمِينَ﴾، أي لمن يتأملون العلامات والعبر بعقل مفتوح لا غفلة فيه. كما يقرن القرآن هذا التبصّر بقاعدة التثبّت الصارمة في سورة الإسراء (الآية ٣٦): ﴿وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ﴾.\n\nمن هنا نلحظ منذ اللحظة الأولى أن الدلالة القرآنية لا تبشر بقوة سحرية تكشف أسرار القلوب أو تمنح صاحبها إذنًا بإصدار أحكام غيبية على الناس، بل تدعو إلى وعي متأنٍ يقرأ الدلائل المعتبرة ويقف باحترام عند حدود ما لا يعلمه.',
        bodyEn:
          'In classical Arabic lexicons, firasah denotes sharp observation and calm reading of visible signs. The Quran points to a related attitude in Surah al-Hijr (15:75), noting signs for al-mutawassimin—those who look carefully and reflect deeply. Yet it immediately pairs insight with restraint in Surah al-Isra (17:36): never pursue verdicts over what you have no knowledge of.\n\nFrom the outset, the scriptural frame promises no magical power to expose secrets or judge hearts. It cultivates attentive, humble discernment that respects the boundary of the unseen.',
        citationIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011'],
      },
      {
        key: 'sunnah_caution',
        headingAr: 'الحديث المأثور وتدقيق التوثيق في باب الفراسة',
        headingEn: 'Verification Discipline Around Reports on Firasah',
        epistemicTag: 'S',
        bodyAr:
          'تتداول الكتب والمجالس كثيرًا حديثًا مشهورًا بلفظ «اتقوا فراسة المؤمن فإنه ينظر بنور الله»، غير أن أئمة الحديث النقاد قد تحفظوا على إسناده وضعّفه جمع من المحققين؛ ولذلك تلتزم موسوعة الزاهد بعدم بناء أصل علمي أو حكم عملي على رواية مختلف في ثبوتها دون بيان درجتها بأمانة.\n\nأما الثابت المحكم في السنة الصحيحة فيوجّه الإنسان إلى التعامل مع الناس بالظاهر المنصف، وتحريم التجسّس وتتبع العورات، وترك السرائر إلى الله، وهو ما يتطابق تمامًا مع روح التحرز المنهجي في فهم السلوك البشري.',
        bodyEn:
          'A widely quoted saying warns readers to heed the insight of the believer who sees by God’s light; yet classical hadith critics graded its chain as weak or contested. Zahed therefore refuses to anchor behavioral claims on disputed narrations without stating their status honestly.\n\nBy contrast, firmly authentic Prophetic teaching directs us to treat people fairly according to clear conduct, avoid spying or probing hidden faults, and leave private intentions to God.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-I-001'],
      },
      {
        key: 'heritage_vs_science',
        headingAr: 'بين إشارات التراث الإسلامي وبين معايير الدليل التجريبي',
        headingEn: 'Distinguishing Heritage Reflections From Empirical Proof',
        epistemicTag: 'T',
        bodyAr:
          'تناول عدد من علماء التراث موضوع الفراسة بزوايا متنوعة؛ فقد عرض ابن قيم الجوزية في «مدارج السالكين» معنى الفراسة الإيمانية بوصفها يقظة قلبية لا تشرّع للغلو أو ادعاء الغيب، بينما راقب ابن خلدون في «المقدمة» كيف تصوغ البيئة والعادة والمهنة طبائع الناس وأساليب حديثهم.\n\nوالقاعدة العلمية الحاسمة التي تضبط قراءة هذا التراث اليوم بسيطة وعادلة: ملاحظات العلماء القدامى تراث فكري وأدبي وتربوي جدير بالاحترام والنقد، لكنه لا يُعدّ دليلًا مخبريًا يثبت صحة كل نظرية حديثة عن قراءة الشخصية من شكل الوجه أو نبرة الصوت. فالتكامل الصادق بين التراث والعلم يضع كل مصدر في مجاله الطبيعي دون ليّ عنق النصوص أو مصادرة مناهج التحقق المعاصرة.',
        bodyEn:
          'Classical Muslim authors approached firasah from varied angles: Ibn al-Qayyim discussed spiritual alertness in Madarij al-Salikin without licensing supernatural claims over strangers, while Ibn Khaldun observed in his Muqaddimah how habits, trades, and social settings leave visible traces on conduct.\n\nOne scientific rule keeps this legacy honest: heritage wisdom is valuable historical and moral reflection, never experimental proof that modern face-reading or personality-profiling claims actually work.',
        citationIds: ['REF-T-008', 'REF-T-014', 'REF-P-006', 'REF-P-009'],
      },
    ],
    misconceptionsAr: [
      'توظيف آيات التوسّم لإضفاء قدسية على اختبارات قراءة الوجوه أو الملامح التجارية.',
      'الاستشهاد بالروايات الضعيفة في باب الفراسة وكأنها أصول قطعية في تقييم الناس.',
      'مساواة ملاحظات التراث الأدبية والتربوية بالأدلة التجريبية المحكمة.',
    ],
    misconceptionsEn: [
      'Using verses on reflection to lend sacred authority to commercial face-reading claims.',
      'Quoting weak narrations on firasah as definitive rules for judging people.',
      'Equating classical literary reflections with controlled empirical evidence.',
    ],
    faqsAr: [
      {
        q: 'هل تعترف موسوعة الزاهد بوجود فراسة أصلًا؟',
        a: 'نعم، في معناها اللغوي والعملي المتوازن: حسن الانتباه إلى القرائن السلوكية المتعددة مع التواضع في التفسير واحترام الغيب والكرامة الإنسانية، لا بوصفها قراءة سحرية للأسرار.',
      },
      {
        q: 'لماذا تفصل الموسوعة بين الفهم التراثي للفراسة وبين علم النفس الحديث؟',
        a: 'لأن لكل مجال أدواته وحدوده؛ فالتراث يقدم حكمة أخلاقية وتجربة تاريخية، والعلم الحديث يختبر الفرضيات بالتجربة والتكرار، وخلطهما يظلم كليهما.',
      },
    ],
    faqsEn: [
      {
        q: 'Does Zahed accept the concept of firasah?',
        a: 'Yes, within its grounded linguistic and ethical meaning: attentive reading of multiple visible cues paired with humble judgment and respect for privacy—never magical mind-reading.',
      },
      {
        q: 'Why separate classical discussions of firasah from modern psychology?',
        a: 'Because each domain uses different tools. Heritage offers moral and historical wisdom, while science tests hypotheses through controlled observation and replication.',
      },
    ],
    refIds: [
      'REF-Q-001',
      'REF-S-001',
      'REF-S-002',
      'REF-T-008',
      'REF-T-010',
      'REF-T-011',
      'REF-T-014',
      'REF-P-006',
      'REF-P-009',
      'REF-I-001',
    ],
  },

  'M03.B04.C01.S01.A02': {
    articleId: 'M03.B04.C01.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-015', 'WRK-019', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (دراسة تحليلية): يوضح معنى البصيرة الإيمانية ويضع حدودًا شرعية ونفسية واضحة تمنع ادعاء علم الغيب أو تضليل البسطاء.',
    editorialNoteEn:
      'Phase 12 authoring (analytical study): defining spiritual discernment while setting firm religious and psychological boundaries against claims of unseen knowledge.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية مستقلة حول البصيرة وحدود ادعاء الإلهام'],
    openVerificationItemsEn: ['Independent human Sharia and psychological reviews on discernment and intuition'],
    sections: [
      {
        key: 'calm_heart_not_magic',
        headingAr: 'صفاء القصد يساعد على الرؤية، لكنه لا يكشف الغيب',
        headingEn: 'Inner Clarity Sharpens Attention Without Unveiling the Unseen',
        epistemicTag: 'T',
        bodyAr:
          'عندما يتحرر الإنسان من الهوى العاجل ومن العجلة ومن حب الانتقام، يغدو أكثر قدرة على رؤية ما أمام عينيه كما هو فعلًا؛ لا لأن شيئًا خارقًا هبط عليه، بل لأن الضوضاء الداخلية التي كانت تعمي بصره قد هدأت. بهذا المعنى المعقول تحدّث الحارث المحاسبي في «الرعاية» وابن الجوزي في «صيد الخاطر» وابن القيم في «مدارج السالكين» عن يقظة القلب وحسن البصيرة.\n\nغير أن الفاصل الحاسم يبقى قائمًا دائمًا: البصيرة الإيمانية لا تساوي علم الغيب، ولا تُعطي صاحبها حقًا شرعيًا ولا أخلاقيًا في أن يقول لغيره «قلبي أخبرني أنك تكذب» أو «شعرت في داخلي بأن نيتك خبيثة». فهذه الدعاوى تفتح باب الظلم والغرور الروحي وتصادم أصلًا مقررًا في القرآن: أن ما في الصدور لا يحيط به إلا الله.',
        bodyEn:
          'When a person cools down ego, haste, and resentment, everyday realities come into clearer focus—not through supernatural downloads, but because inner static stops distorting sight. That sober sense of alertness is how classical writers like al-Muhasibi, Ibn al-Jawzi, and Ibn al-Qayyim framed discernment.\n\nOne unbreakable line remains: spiritual insight never equals knowledge of the unseen. It gives nobody the right to announce, "My heart told me you are lying," or "I sense malice inside your soul." Such claims breed arrogance and injustice.',
        citationIds: ['REF-T-001', 'REF-T-008', 'REF-T-016'],
      },
      {
        key: 'psychological_safety_boundary',
        headingAr: 'متى يختلط «الشعور الداخلي» بالقلق أو الوسواس أو الانحياز؟',
        headingEn: 'When Gut Feelings Reflect Anxiety, Bias, or Overload',
        epistemicTag: 'P',
        bodyAr:
          'يرى علم النفس المعرفي أن ما يظنه الناس «حدسًا روحانيًا صافيًا» قد يكون في أحيان كثيرة انفعالًا مخبأً: خوفًا سابقًا من خذلان قديم، أو قلقًا عاليًا يجعل الدماغ يقرأ كل صمت كتهديد، أو تحيزًا ثقافيًا ضد هيئة أو لهجة معينة، أو حتى إجهادًا جسديًا يضعف التثبت. وتصبح المشكلة أشد تعقيدًا إذا اقترنت بإحساس يقيني زائف يمنع الإنسان من سؤال نفسه: «ما دليلي الواقعي على هذا الشعور؟».\n\nالقاعدة الناضجة التي تجمع الفروسية بالرحمة: إذا لم يكن مع الخاطر دليل ملموس يُرى ويُناقش، فهو مجرد احتمال داخلي يُراجَع بهدوء ولا يُبنى عليه اتهام أو قطيعة أو تشهير.',
        bodyEn:
          'Cognitive research shows that what feels like pure inner certainty is often old fear, social bias, fatigue, or heightened anxiety wearing dignified clothes. When certainty feels unchallengeable, checking for external facts becomes even more essential.\n\nA chivalrous and humane rule holds firm: without observable evidence that can be tested fairly, an inner hunch stays a private question—never grounds for accusation, shaming, or broken ties.',
        citationIds: ['REF-P-004', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الظن بأن شدة الإحساس الداخلي بصدقية فكرة تعني أنها إلهام صحيح بالضرورة.',
      'تبرير الحكم الأخلاقي على إنسان أو اتهامه بالكذب بحجة «ارتياح القلب أو انقباضه».',
    ],
    misconceptionsEn: [
      'Assuming emotional intensity inside a hunch proves its truth.',
      'Using personal comfort or unease to accuse another person of deceit.',
    ],
    faqsAr: [
      {
        q: 'هل يعني ذلك تجاهل عدم الارتياح الداخلي في المواقف العملية؟',
        a: 'لا؛ عدم الارتياح قد يدفعك إلى التريث وجمع معلومات إضافية أو استشارة أمين أو حماية حدودك بأدب، لكنه لا يمنحك حق إدانة الشخص قبل وجود بينة.',
      },
    ],
    faqsEn: [
      {
        q: 'Should I ignore quiet discomfort around a situation?',
        a: 'No. Discomfort can invite you to pause, verify facts, seek counsel, or keep polite boundaries—without turning an unverified feeling into a verdict against someone.',
      },
    ],
    refIds: ['REF-T-001', 'REF-T-008', 'REF-T-016', 'REF-P-004', 'REF-I-001'],
  },

  'M03.B04.C01.S01.A03': {
    articleId: 'M03.B04.C01.S01.A03',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-017', 'WRK-031', 'WRK-034', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (مقال معرفي): يشرح كيف تُبنى مهارة الملاحظة المكتسبة عبر الخبرة والتعلم والمراجعة المستمرة لا عبر الموهبة الفطرية الخارقة.',
    editorialNoteEn:
      'Phase 12 authoring (knowledge article): explaining acquired observational skill built through attention, pattern calibration, and honest feedback.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية ومعرفية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human cognitive and psychological reviews'],
    sections: [
      {
        key: 'skill_of_attention',
        headingAr: 'المهارة المكتسبة ليست قراءة عقول، بل جودة ملاحظة وتراكم خبرة',
        headingEn: 'Acquired Insight Is Calibrated Attention, Not Mind-Reading',
        epistemicTag: 'P',
        bodyAr:
          'يتمرس الطبيب البارع والمعلّم الخبير والأب اليقظ على ملاحظة تغيّرات دقيقة يمرّ بها غيرهم دون انتباه: هبوط طاقة طفلٍ عن عادته الأسبوعية، أو توتر نبرة طالب أمام مسألة محددة، أو تغيّر في انتظام حديث مراجع. هذه ليست موهبة خارقة، بل مهارة مكتسبة تتشكّل من ثلاثة عناصر قابلة للتطوير: حضور ذهني يلاحظ التفاصيل دون تشتّت، ومعرفة متراكمة بالخط القاعدي المعتاد للشخص، وتصحيح متواصل للانطباعات كلما ظهرت معلومات جديدة.\n\nغير أن أصحاب الخبرة الحقيقية أنفسهم يعلمون أن الخبرة لا تعصم من الخطأ؛ لأن من يتكرر نجاح تقديره في ميدان واحد قد ينخدع بثقته الزائدة خارج ذلك الميدان.',
        bodyEn:
          'Experienced clinicians, teachers, and observant parents notice subtle shifts others miss—a child’s unusual quietness, a student’s tension before one subject, a patient’s change in rhythm. That skill relies on three trainable habits: uncluttered attention, knowing a person’s ordinary baseline, and revising impressions when fresh facts arrive.\n\nTrue experts also know experience is never infallible; confidence earned in one setting can easily misfire outside it.',
        citationIds: ['REF-P-004', 'REF-P-017'],
      },
      {
        key: 'feedback_loop',
        headingAr: 'المراجعة الصادقة هي الفارق بين الخبرة النامية والوهم المكرر',
        headingEn: 'Honest Feedback Separates Growing Skill From Repeated Illusion',
        epistemicTag: 'I',
        bodyAr:
          'كثير من الناس يقولون «أنا أعرف الناس من أول نظرة منذ عشرين سنة»، لكنهم لم يختبروا قط كم مرة صدق حدسهم وكم مرة خاب بصمت. فالعقل يذكر النبوءات التي وافقت الواقع وينسى التي أخطأت. أما الملاحظ المتزن فيحتفظ بميزان التواضع العلمي: يسأل عن الأثر العملي لتوقعه، ويعترف حين يتبيّن له خطأ انطباعه الأول، ويقدّر الفروق الثقافية والظرفية التي أشار إليها ابن خلدون في «المقدمة» عند دراسة طبائع الجماعات والمهن.',
        bodyEn:
          'Many insist they "read people instantly for twenty years" without ever tallying their silent misses; memory naturally highlights hits and forgets errors. Grounded observers stay humble: they check outcomes honestly, welcome correction when first impressions fail, and account for cultural and occupational context much as Ibn Khaldun emphasized.',
        citationIds: ['REF-T-014', 'REF-P-006', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن تكرار السنوات في التعامل مع الناس يضمن دقة التقدير دون مراجعة ذاتية.',
      'تعميم مهارة الملاحظة في مجال مهني واحد على جميع المواقف والعلاقات الشخصية.',
    ],
    misconceptionsEn: [
      'Assuming years of social exposure automatically yield accurate judgment without feedback.',
      'Assuming sharp judgment in one profession transfers automatically everywhere.',
    ],
    faqsAr: [
      {
        q: 'ما أبسط تدريب يومي لتحسين دقة الملاحظة السلوكية؟',
        a: 'قارن الشخص بنفسه في أوقاته المعتادة لا بصورة مثالية متخيلة، ودوّن انطباعك كـ«سؤال يحتاج تحققًا» لا كحكم، ثم راجع نفسك بعد معرفة الظرف الكامل.',
      },
    ],
    faqsEn: [
      {
        q: 'What simple habit strengthens observational accuracy?',
        a: 'Compare a person against their own usual baseline rather than an abstract stereotype, frame impressions as open questions, and review them after learning full context.',
      },
    ],
    refIds: ['REF-T-014', 'REF-P-004', 'REF-P-006', 'REF-P-017', 'REF-I-001'],
  },

  'M03.B04.C01.S01.A04': {
    articleId: 'M03.B04.C01.S01.A04',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-005', 'WRK-030', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (دراسة تحليلية): يضع خطًا فاصلًا واضحًا بين الوعي اليقظ وسوء الظن المذموم، ويحيل للتفسير الخاطئ للأحداث في الكتاب الثاني من هذا المجلد دون تكرار.',
    editorialNoteEn:
      'Phase 12 authoring (analytical study): drawing a firm line between alert discernment and harmful suspicion while cross-linking rather than repeating misattribution entries.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human Sharia and psychological reviews'],
    sections: [
      {
        key: 'boundary_table',
        headingAr: 'أربع علامات تفرّق بين التبصّر المتزن وبين سوء الظن',
        headingEn: 'Four Clear Tests Separating Discernment From Suspicion',
        epistemicTag: 'Q',
        bodyAr:
          'يتقاطع هذا الباب مع ما فُصّل في «التفسير الخاطئ للأحداث» ضمن كتاب أنماط التفكير، لكنه يضيف زاوية عملية خاصة بالتعامل مع الآخرين تحت شعار «الفراسة». فالمعيار الفاصل بين الفهم السوي وبين سوء الظن المنهي عنه في سورة الحجرات (الآية ١٢) ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اجْتَنِبُوا كَثِيرًا مِّنَ الظَّنِّ إِنَّ بَعْضَ الظَّنِّ إِثْمٌ﴾ يتضح من أربع علامات متتابعة:',
        bodyEn:
          'Building on our earlier treatment of misattribution in Patterns of Thinking, this entry focuses on the disguise suspicion often wears: claiming to be "good at reading people." Measured against Surah al-Hujurat (49:12), four plain signs separate alert fairness from unjust suspicion:',
        bulletsAr: [
          'مصدر الحكم: التبصّر يبدأ من سلوك متكرر وقرائن ظاهرة، بينما سوء الظن يبدأ من فراغ أو همسة أو نفور شخصي.',
          'القابلية للمراجعة: المتبصّر يرحّب بما يكذّب شكّه ويرتاح إن ظهر الخير، أما سيّئ الظن فيبحث عمّا يثبت توقعه السيّئ فقط.',
          'حفظ الكرامة: التبصّر يحرس ستر الآخر ولا يشوّه سمعته بأوهام، وسوء الظن يسرّب الاتهامات في المجالس والرسائل.',
          'الغرض العملي: التبصّر يهدف للحماية المتزنة وحسن التعامل، بينما سوء الظن يُرضي رغبة السيطرة أو تبرير القطيعة.',
        ],
        bulletsEn: [
          'Starting point: discernment begins with repeated observable facts; suspicion feeds on gaps, rumors, or personal dislike.',
          'Openness to revision: fair observers feel relieved when proved wrong; suspicious minds hunt exclusively for proof confirming blame.',
          'Dignity: discernment protects privacy and reputation; suspicion leaks unverified doubts into gossip.',
          'Aim: discernment safeguards wise conduct; suspicion serves control or excuses coldness.',
        ],
        citationIds: ['REF-Q-001', 'REF-T-001', 'REF-I-001'],
      },
      {
        key: 'prudence_not_naivety',
        headingAr: 'الحذر المشروع لا يحتاج إلى اتهام النوايا',
        headingEn: 'Prudent Safeguards Need No Verdict on Hidden Motives',
        epistemicTag: 'I',
        bodyAr:
          'يتحجج البعض بأن رفض سوء الظن يترك الإنسان فريسة سهلة للخداع. والحل الأخلاقي أذكى بكثير من السذاجة ومن الريبة معًا: يمكنك أن توثّق العقود وتتحقّق من الشروط وتحمي خصوصيتك وخصوصية أسرتك وألا تسلّم مالك أو سرك إلا لمن ثبتت أمانته بالفعل — كل ذلك دون أن تسيء الظن بالناس أو تتهم نياتهم. فالقانون الواضح والعقد المكتوب والحد الهادئ أدوات فروسية تحفظ الحقوق دون تسميم القلوب.',
        bodyEn:
          'Fairness never asks anyone to walk blindly into exploitation. You can draft clear written agreements, verify credentials, guard family privacy, and extend deep trust gradually after proven reliability—all without pronouncing verdicts on unseen hearts. Clear boundaries protect rights without poisoning trust.',
        citationIds: ['REF-S-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الافتراض بأن سوء الظن الدائم يُثبت قوة الشخصية أو حدة الذكاء.',
      'الخلط بين توثيق العقود والاحتياط القانوني وبين التشكيك في أخلاق الطرف المقابل.',
    ],
    misconceptionsEn: [
      'Treating chronic cynicism as proof of intelligence or strength.',
      'Confusing clear written agreements with personal disrespect.',
    ],
    faqsAr: [
      {
        q: 'كيف أحمي نفسي إذا تكررت من شخص إشارات غير مريحة دون أن أقع في الإثم؟',
        a: 'اتخذ خطوات أمان هادئة ومناسبة للسلوك الظاهر المتكرر (تقليل المشاركة الخاصة أو التوثيق أو الاستشارة) دون إشاعة اتهامات عن نواياه أو اختلاق قصص لم تثبت.',
      },
    ],
    faqsEn: [
      {
        q: 'How do I stay safe when troubling patterns repeat without sliding into unfair gossip?',
        a: 'Take proportionate safeguards matched to observable repetition—limit private exposure, keep records, consult trusted advisors—without spreading stories about unproven motives.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-001', 'REF-I-001'],
  },

  'M03.B04.C01.S01.A05': {
    articleId: 'M03.B04.C01.S01.A05',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-031', 'WRK-034', 'WRK-036'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (دراسة تحليلية): يرسخ المستويات الأربعة الفاصلة بين الملاحظة السلوكية والتفسير المحتمل والاستنتاج متعدد الأدلة والحكم غير القابل للإثبات.',
    editorialNoteEn:
      'Phase 12 authoring (analytical study): establishing the four epistemic steps from behavioral observation to multi-evidence inference and refusing unproven verdicts.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة منهجية ونفسية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human methodological and psychological reviews'],
    sections: [
      {
        key: 'four_levels',
        headingAr: 'المستويات الأربعة: لا تقفز من لقطة واحدة إلى حكم نهائي',
        headingEn: 'Four Steps: Never Leap From One Snapshot to a Final Verdict',
        epistemicTag: 'P',
        bodyAr:
          'أكثر أخطاء التواصل الاجتماعي والتربوي والمهني تقع حين يُدمَج «ما رأيته فعلًا» بـ«ما ظننت أنه يعنيه» في جملة واحدة. ولتجنّب هذا الخلط المضرّ، تقدّم منهجية الملاحظة المنضبطة أربع درجات متتابعة يجب أن يتوقف الإنسان عندها بوضوح:',
        bodyEn:
          'Countless conflicts at home and work erupt because people fuse what actually happened with what they assumed it meant inside a single sentence. Disciplined behavioral observation keeps four distinct tiers apart:',
        bulletsAr: [
          'الملاحظة السلوكية: وصف فعل محدد قابل للمشاهدة أو السماع دون أوصاف مشحونة؛ مثل «قاطع المتحدث ثلاث مرات خلال خمس دقائق».',
          'التفسير المحتمل: فرضية واحدة أو أكثر تشرح الملاحظة؛ مثل «قد يكون متحمسًا للفكرة أو متوترًا من ضيق الوقت أو غير معتاد على قواعد هذا الاجتماع».',
          'الاستنتاج المدعوم بأدلة متعددة: نتيجة حذرة لا تُبنى إلا عند اجتماع أنماط متكررة عبر مواقف وزمان وسياقات مختلفة مع سؤال المعني إن أمكن.',
          'الحكم الذي لا يمكن إثباته: ادعاء معرفة النية الخفية أو جوهر الشخصية أو الكذب المؤكد مثل «هو شخص أناني متعجرف لا يحترم أحدًا».',
        ],
        bulletsEn: [
          'Behavioral observation: a neutral, verifiable description—for instance, "interrupted three times in five minutes."',
          'Possible interpretation: one or more calm hypotheses—excitement, time pressure, cultural habit, or anxiety.',
          'Multi-evidence inference: a cautious conclusion supported only by repeated patterns across contexts and ideally clarified through conversation.',
          'Unproven verdict: claiming hidden motives or permanent essence—for instance, "he is arrogant and despises everyone."',
        ],
        citationIds: ['REF-P-006', 'REF-P-004'],
      },
      {
        key: 'context_and_baseline',
        headingAr: 'السياق والخط القاعدي: نفس الفعل يحمل معنيين متباعدين',
        headingEn: 'Context and Baseline: Identical Behavior Can Mean Different Things',
        epistemicTag: 'P',
        bodyAr:
          'تختلف دلالة السلوك باختلاف السياق والوضع الصحي والزمني: الصمت الطويل على طاولة الطعام قد يشير إلى حزن شخصي، أو ألم أسنان، أو إرهاق عمل، أو عادة هادئة نشأ عليها صاحبها منذ الطفولة. كذلك فإن مقارنة تصرف شخصٍ في لحظة ضغط حاد بمستواه في الأيام الهادئة تضلل الملاحظ وتدفعه إلى وصم طارئ يظنّه طبعًا دائمًا. لذا يظل السؤال السياقي البسيط «هل هذا سلوك معتاد منه أم تغيّر مفاجئ؟» مفتاح الإنصاف الأول.',
        bodyEn:
          'Silence across the dinner table may reflect grief, a toothache, exhaustion, or lifelong quiet temperament. Reading someone during acute stress as if that moment defines their permanent nature invites error. One simple question restores fairness: is this their steady baseline, or a sudden shift?',
        citationIds: ['REF-P-006', 'REF-P-017'],
      },
    ],
    misconceptionsAr: [
      'عدّ الأوصاف الانفعالية مثل «متعالٍ» أو «بارد» ملاحظات موضوعية.',
      'تفسير سلوك عارض أثناء أزمة أو مرض على أنه دليل قاطع على معدن الشخص.',
    ],
    misconceptionsEn: [
      'Mistaking loaded labels like "cold" or "arrogant" for neutral observations.',
      'Treating a brief reaction during illness or crisis as someone’s permanent nature.',
    ],
    faqsAr: [
      {
        q: 'هل يعيق استخدام هذه المستويات الأربعة سرعة التصرف في الحياة؟',
        a: 'بالعكس؛ هي تستغرق ثوانٍ معدودة ذهنيًا («هذا ما رأيته، وهناك احتمالات أخرى»)، وتوفّر ساعات طويلة من سوء الفهم والاعتذار والخلافات التي كان يمكن تفاديها.',
      },
    ],
    faqsEn: [
      {
        q: 'Does separating these four steps slow everyday conversations down?',
        a: 'Not at all. The mental check takes seconds—"here is what happened, and other causes are possible"—saving hours of needless conflict later.',
      },
    ],
    refIds: ['REF-P-004', 'REF-P-006', 'REF-P-017', 'REF-I-001'],
  },

  'M03.B04.C01.S01.A06': {
    articleId: 'M03.B04.C01.S01.A06',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-034', 'WRK-036', 'WRK-038'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (بحث موسوعي): يناقش لغة الجسد وتعبيرات الوجه بواقعية علمية صارمة، ويفكك خرافة «كشف الكذب من حركة واحدة أو نظرة عين».',
    editorialNoteEn:
      'Phase 12 authoring (encyclopedic entry): reviewing body language and facial expressions under strict scientific standards, dismantling single-cue lie-detection myths.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية تجريبية بشرية حول دقة قراءة التعبيرات الوجهية وكشف الخداع'],
    openVerificationItemsEn: ['Independent experimental psychology review on facial expression and deception literature'],
    sections: [
      {
        key: 'no_dictionary',
        headingAr: 'لا يوجد «قاموس سري» يربط كل حركة جسدية بمعنى واحد ثابت',
        headingEn: 'There Is No Secret Dictionary Mapping One Gesture to One Motive',
        epistemicTag: 'P',
        bodyAr:
          'تروج دورات ومنصات مرئية لفكرة جذابة لكنها غير دقيقة علميًا: أن عقد الذراعين يعني «الدفاع والانغلاق»، ولمس الأنف يعني «الكذب»، وتحويل النظر جهة اليمين يعني «الاختلاق». غير أن الأبحاث التجريبية في علم النفس الاجتماعي والمعرفي ومنهجية البحث تؤكد أن هذه الإشارات الفردية غامضة إلى حد كبير؛ فقد يعقد إنسان ذراعيه لأنه يشعر بالبرد، أو لأنه يريح ظهره، أو لأنها جلسته المفضلة أثناء التفكير العميق، وقد يلمس وجهه بسبب حساسية أو عادة عصبية بريئة.\n\nولا تعني هذه الحقيقة أن لغة الجسد بلا قيمة إطلاقًا، بل تعني أنها إشارة سياقية مساعدة لا دليل قاطع أبدًا. قراءة مجموعة إشارات متسقة عبر الزمن ومعرفة السياق تختلف جوهريًا عن اصطياد حركة واحدة وبناء محاكمة عليها.',
        bodyEn:
          'Popular videos love rigid cheat-sheets: crossed arms mean defensiveness, touching the nose means lying, looking aside means inventing a story. Controlled psychological research consistently rejects such one-to-one formulas. People cross arms when cold, tired, or thinking comfortably; they touch their face from itchiness or habit; they avert gaze out of respect, shyness, or concentration.\n\nBody language still offers gentle contextual clues when viewed alongside baseline, speech, and setting—just never standalone proof.',
        citationIds: ['REF-P-004', 'REF-P-006'],
      },
      {
        key: 'facial_expressions_limits',
        headingAr: 'تعبيرات الوجه: ما يمكن ملاحظته وما لا يمكن الجزم به',
        headingEn: 'Facial Expressions: What They Can Suggest and What They Cannot Prove',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر الملامح الوجهية أحيانًا انفعالات عامة ملحوظة مثل الضيق الشديد أو الدهشة أو السرور، خاصة في السياقات الواضحة. لكن حتى التعبيرات الوجهية تختلف شدتها وصورها بين الثقافات والشخصيات؛ فقد يبتسم إنسان أثناء الإحراج الشديد أو الصدمة، وقد يبدو وجه آخر صارمًا ومتجهمًا وهو في تمام الهدوء بسبب طبيعة عضلات الوجه أو قلة النوم أو الصداع أو أثر دواء طبي.\n\nوما يُسوَّق أحيانًا عن «كشف الكذب المؤكد من تعبير خاطف يظهر لجزء من الثانية» لا تسنده الأدلة المحكمة بالقدر الذي تسمح به الدعاية؛ فالمتوتر الصادق قد يرتجف ويتلعثم ويحمر وجهه تمامًا — وربما أكثر — من الكاذب الهادئ الواثق. لذا حذّرت مراجعات البحث السلوكي من استخدام هذه الإشارات وحدها لاتهام متهم أو إدانة زوج أو موظف.',
        bodyEn:
          'Facial cues can sometimes hint at broad states like joy, shock, or fatigue inside clear situations. Even there, culture, neurology, pain, sleep loss, and individual anatomy create huge variation—someone may smile out of awkwardness, while another looks stern simply when concentrating or fighting a migraine.\n\nLikewise, dramatic claims of guaranteed lie detection through fleeting micro-expressions far outrun peer-reviewed evidence. An innocent, anxious speaker often sweats, fidgets, and hesitates more than a calm deceiver.',
        citationIds: ['REF-P-004', 'REF-P-006', 'REF-P-009'],
      },
      {
        key: 'cultural_neuro_differences',
        headingAr: 'الفروق الثقافية والعصبية: حين يصبح سوء القراءة ظلمًا مباشرًا',
        headingEn: 'Cultural and Neurodevelopmental Differences: When Misreading Harms',
        epistemicTag: 'I',
        bodyAr:
          'من أخطر مظالم القراءة المتسرعة للجسد: تفسير قلة التواصل البصري أو ندرة تعبيرات الوجه لدى بعض الثقافات التي تعلّم خفض البصر أدبًا واحترامًا، أو لدى أشخاص من ذوي طيف التوحد أو القلق الاجتماعي، على أنها «كذب أو عدم احترام أو قلة صدق». هنا تلتقي الأمانة العلمية برحمة الزاهد الأخلاقية: احترام تنوّع البشر أولى من استعراض مهارات قراءة مبالغ فيها.',
        bodyEn:
          'One of the sharpest harms of pop body-language rules strikes people who avoid direct eye contact out of cultural modesty, shyness, or neurodevelopmental traits like autism. Labeling those differences as deceit or disrespect inflicts real injustice. Sound science and humane mercy demand humility before human diversity.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الجزم بأن حركة عين واحدة أو لمس الوجه أو عقد الذراعين يثبت الكذب أو الإخفاء.',
      'تفسير التوتر أو التلعثم أثناء الحديث تلقائيًا كعلامة على عدم الصدق.',
      'إسقاط معايير التواصل البصري لثقافة واحدة على جميع الشعوب والأفراد.',
    ],
    misconceptionsEn: [
      'Declaring a single eye shift, nose touch, or crossed-arm posture proof of deceit.',
      'Equating nervousness or stammering automatically with dishonesty.',
      'Applying one culture’s eye-contact norm universally across all people.',
    ],
    faqsAr: [
      {
        q: 'هل يُعتمد على لغة الجسد في كشف الكذب داخل التحقيقات والقرارات المصيرية؟',
        a: 'لا تصلح وحدها إطلاقًا لإثبات الكذب أو نفيه؛ فالأدلة المعتبرة هي القرائن المادية والوثائق والشهادات المتقاطعة واتساق الرواية مع الوقائع، وليس انطباعًا عن حركة يد أو رمشة عين.',
      },
    ],
    faqsEn: [
      {
        q: 'Can body language alone prove deception in serious investigations or disputes?',
        a: 'No. Reliable decisions rely on verifiable facts, records, corroboration, and factual consistency—never a twitch, glance, or posture.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-006', 'REF-P-009', 'REF-I-001'],
  },

  'M03.B04.C01.S01.A07': {
    articleId: 'M03.B04.C01.S01.A07',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-027', 'WRK-028', 'WRK-034'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (مقال معرفي): يشرح التفاعل بين الكلمة ونبرة الصوت والإيقاع والصمت، ويحذّر من قراءة النبرة خارج السياق.',
    editorialNoteEn:
      'Phase 12 authoring (knowledge article): exploring how words, vocal tone, pace, and silence interact—and why tone never speaks with absolute certainty.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية ولغوية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human psychological and linguistic reviews'],
    sections: [
      {
        key: 'misused_percentages',
        headingAr: 'أسطورة «النسبة السحرية» للتواصل غير اللفظي',
        headingEn: 'The Myth of the Magic Non-Verbal Percentage',
        epistemicTag: 'P',
        bodyAr:
          'يتردد في عشرات الدورات شعار مشهور يقول إن سبعة بالمئة فقط من التواصل يعود للكلمات والباقي للنبرة ولغة الجسد. هذا التعميم أُسيء فهمه وانتزاعه من سياقه؛ فتلك النسب القديمة جاءت من تجارب محدودة للغاية حول نقل مشاعر بسيطة عبر كلمات مفردة متعارضة مع النبرة، ولم تُقصد أبدًا لتفسير محاضرة علمية أو عقد عمل أو حوار عائلي متكامل. فلو كانت الكلمات لا تساوي سوى جزء ضئيل لما استطعنا فهم الكتب والرسائل النصية والقوانين والعلوم.',
        bodyEn:
          'Training slides endlessly repeat that spoken words carry only a tiny slice of communication while tone and posture carry almost everything. That slogan distorts narrow early experiments on single emotionally mismatched words—it was never meant for books, agreements, lessons, or ordinary conversations.',
        citationIds: ['REF-P-004', 'REF-P-006'],
      },
      {
        key: 'tone_and_silence',
        headingAr: 'نبرة الصوت والصمت: إشارة تدعوك إلى السؤال لا إلى الاتهام',
        headingEn: 'Tone and Silence: Cues to Ask Gently, Never to Accuse',
        epistemicTag: 'I',
        bodyAr:
          'تؤثر نبرة الصوت وسرعة الكلام وتوقفاته في الطريقة التي نلتقط بها دفء العبارة أو حدّتها؛ فجملة «لا بأس» قد تعني تسامحًا صادقًا أو ألمًا مكتومًا بحسب السياق. كذلك يحمل الصمت احتمالات متعددة: تفكير عميق، أو تعب، أو خجل، أو محاولة لضبط النفس كي لا يقول الإنسان كلامًا يؤذي.\n\nلذلك يبقى السلوك الأنضج عند حدوث فجوة بين الكلام والنبرة بسيطًا ومهذبًا: اسأل برفق بدل أن تفسّر على هواك («أسمعك تقول لا بأس، لكن نبرتك تبدو متعبة اليوم، هل تحب أن نتحدث الآن أم لاحقًا؟»). وفي المراسلات المكتوبة التي تغيب عنها النبرة أصلًا، يصبح التريث والوضوح مضاعف الأهمية لأن القارئ يميل إلى إسقاط مزاجه اللحظي على الكلمات.',
        bodyEn:
          'Vocal warmth, pace, and pauses shape how a sentence lands—yet silence equally hides deep thought, fatigue, shyness, or careful self-restraint. When words and tone appear misaligned, mature kindness simply checks: "You said it’s fine, though you sound tired—want to talk now or later?"\n\nIn text messages, where voice disappears completely, pause twice before taking offense; readers routinely project their own tired mood onto plain sentences.',
        citationIds: ['REF-P-014', 'REF-P-016', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاستناد إلى نسبة التواصل غير اللفظي الشهيرة كقانون عام يقلل من شأن الكلمة والمعنى.',
      'الجزم بمعنى الصمت أو تغيّر النبرة دون سؤال الطرف الآخر ومراعاة إرهاقه أو لغته.',
    ],
    misconceptionsEn: [
      'Quoting the famous non-verbal percentage as a universal rule downgrading spoken meaning.',
      'Reading silence or voice shifts as guaranteed hostility without asking.',
    ],
    faqsAr: [
      {
        q: 'لماذا تكثر الخلافات بسبب الرسائل النصية؟',
        a: 'لأن الرسالة النصية تجرد العبارة من النبرة والملامح والسياق المباشر، فيملأ دماغ القارئ الفراغ بتوقعه الشخصي ومزاجه في تلك اللحظة.',
      },
    ],
    faqsEn: [
      {
        q: 'Why do plain text messages spark so many avoidable arguments?',
        a: 'Because text strips out voice warmth and context, prompting the reader’s current mood to fill in the missing tone.',
      },
    ],
    refIds: ['REF-P-004', 'REF-P-006', 'REF-P-014', 'REF-P-016', 'REF-I-001'],
  },

  'M03.B04.C01.S01.A08': {
    articleId: 'M03.B04.C01.S01.A08',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-036', 'WRK-038', 'WRK-039', 'WRK-040'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (دراسة تحليلية): يوضح الفارق المنهجي بين الانطباع الأولي السريع وبين التقييم العلمي المقنن، ويشير لخطر التحيزات دون تكرار درس التحيزات المعرفية.',
    editorialNoteEn:
      'Phase 12 authoring (analytical study): distinguishing rapid first impressions from structured scientific assessment and cross-linking bias entries cleanly.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة منهجية وسريرية بشرية مستقلة حول أدوات التقييم النفسي'],
    openVerificationItemsEn: ['Independent human methodological and clinical reviews on psychological assessment'],
    sections: [
      {
        key: 'first_impression_bias',
        headingAr: 'كيف يغشّنا الانطباع الأول؟ أثر الهالة وتثبيت الصورة',
        headingEn: 'How First Impressions Mislead: Halo Effects and Anchoring',
        epistemicTag: 'P',
        bodyAr:
          'يكون الدماغ انطباعًا سريعًا عن الشخص خلال ثوانٍ، لكنه كثيرًا ما يقع في وهم الهالة: إن بدا الشخص أنيقًا ولطيف الحديث في الدقيقة الأولى، افترضنا تلقائيًا أنه أمين وكفء في كل شيء؛ وإن ارتبك في لحظة بداية، افترضنا ضعفه كله. سبق أن استعرضنا آلية التحيزات المعرفية تفصيلًا في كتاب أنماط التفكير، وهنا نرى أثرها العملي المباشر في قراءة الناس: حين يتثبّت الانطباع الأول، نميل إلى تفسير كل تصرف لاحق بما يخدم تلك الصورة المبكرة.',
        bodyEn:
          'First impressions form rapidly and easily spark halo effects: assuming a polished, charming speaker is equally reliable everywhere, or dismissing an awkward beginner as incapable. Echoing the cognitive biases explored in Patterns of Thinking, early snap images stubbornly color every clue that follows.',
        citationIds: ['REF-P-004', 'REF-P-006'],
      },
      {
        key: 'scientific_assessment',
        headingAr: 'مواصفات التقييم العلمي الذي لا يملكه الانطباع الشخصي',
        headingEn: 'What Scientific Assessment Requires Beyond Personal Feel',
        epistemicTag: 'P',
        bodyAr:
          'لا يصبح التقييم علميًا لمجرد أنه طويل أو يحوي أرقامًا ومصطلحات طبية، بل عندما يستوفي أربعة شروط منهجية واضحة: أداة مقننة ثبت صدقها وثباتها في ثقافة المفحوص؛ ومصادر متعددة للمعلومات (سيرة زمنية، وملاحظات متنوعة، ومقابلة منظمة، ومعلومات من السياق الفعلي عند الحاجة)؛ وضوابط تحمي من انحياز المقيِّم؛ وإقرار صريح بهامش الخطأ وبأن النتيجة وصف مرحلي لحالة قابلة للتغيّر لا حكم أبدي على إنسان. وهو ما تشدّد عليه الأدلة السريرية المعتمدة عندما تقصر التشخيص الطبي على المختصين المرخصين وحدهم.',
        bodyEn:
          'Assessment becomes scientific only when four disciplines hold: validated, culturally adapted tools; multiple converging information sources over time; safeguards against rater bias; and an honest margin of uncertainty treating results as revisable snapshots rather than eternal labels. That is why recognized clinical manuals reserve formal diagnosis strictly for licensed professionals.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-P-006', 'REF-P-009'],
      },
    ],
    misconceptionsAr: [
      'استخدام انطباع مقابلة واحدة سريعة لتقييم أمانة إنسان أو أهليته الأخلاقية الكاملة.',
      'تسمية قائمة أسئلة منتشرة عبر الإنترنت «تقييمًا علميًا دقيقًا».',
    ],
    misconceptionsEn: [
      'Using one brief interview to judge someone’s whole moral integrity.',
      'Calling viral internet quizzes "scientific psychological evaluations."',
    ],
    faqsAr: [
      {
        q: 'هل يُعد الانطباع الشخصي عديم الفائدة تمامًا في الحياة اليومية؟',
        a: 'لا؛ هو إشارة افتتاحية أولية لتنظيم الأسئلة وتوخي اللباقة والحذر العاقل، بشرط أن يظل مفتوحًا للتصحيح أمام الأدلة والمواقف المتعددة.',
      },
    ],
    faqsEn: [
      {
        q: 'Are personal first impressions completely useless?',
        a: 'No. They serve as tentative opening questions to guide polite caution—so long as they stay open to correction by real behavior over time.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-002', 'REF-P-004', 'REF-P-006', 'REF-P-009', 'REF-I-001'],
  },

  'M03.B04.C01.S01.A09': {
    articleId: 'M03.B04.C01.S01.A09',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-010', 'WRK-016', 'WRK-041'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (مقال معرفي): يرسم الميثاق الأخلاقي للتعامل مع المعرفة السلوكية وحماية الخصوصية ومنع التلاعب والاستغلال النفسي.',
    editorialNoteEn:
      'Phase 12 authoring (knowledge article): setting the ethical charter for behavioral insight—privacy, dignity, and refusal of manipulation.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وحقوقية ونفسية بشرية مستقلة'],
    openVerificationItemsEn: ['Independent human Sharia, ethics, and psychological reviews'],
    sections: [
      {
        key: 'chivalry_over_manipulation',
        headingAr: 'المعرفة السلوكية أمانة للرحمة لا أداة للسيطرة والتلاعب',
        headingEn: 'Behavioral Insight Exists for Mercy, Never Manipulation',
        epistemicTag: 'I',
        bodyAr:
          'يتعامل بعض الناس مع مهارات فهم السلوك كأنها سلاح خفي لكسب المناظرات أو استدراج المشاعر أو إحراج الخصوم في المجالس أو بيع سلع بالضغط النفسي على نقاط الضعف. هنا يظهر ميزان الزاهد الأخلاقي في أوضح صوره: الفروسية ترفض استغلال هشاشة إنسان أو محاصرته بملاحظاتك الشخصية لتثبت تفوقك عليه، والرحمة تجعل فهمك لقلق غيرك أو خجله سببًا لتلطيف حديثك معه وصون كرامته لا لكشفه أمام الناس.\n\nأما الزهد التحرري فيحررك من شهوة «الظهور بمظهر العليم ببواطن البشر»، تلك الشهوة التي تدفع أصحابها إلى التعالي والوصاية والتدخل في شؤون الآخرين دون استئذان.',
        bodyEn:
          'Some people treat behavioral reading as a stealth weapon—steering weak moments, embarrassing rivals, or nudging buyers through pressure. Here Zahed’s ethical compass speaks plainly: chivalry refuses to exploit another’s vulnerability to prove superiority, mercy softens your voice when you notice someone’s shyness or grief, and inner restraint frees you from the vanity of pretending to see inside every heart.',
        citationIds: ['REF-I-001', 'REF-T-004', 'REF-T-009'],
      },
      {
        key: 'privacy_rules',
        headingAr: 'ثلاثة ضوابط لحفظ الخصوصية والكرامة عند قراءة السلوك',
        headingEn: 'Three Ground Rules Protecting Privacy and Dignity',
        epistemicTag: 'S',
        bodyAr:
          'تتأكد هذه الأخلاق العملية في قواعد ستر الناس وعدم تتبع عوراتهم المقررة في السنة الصحيحة وفي مبادئ احترام الكرامة الإنسانية الحديثة:',
        bodyEn:
          'Both authentic Prophetic ethics protecting privacy and modern human-dignity standards anchor three straightforward limits:',
        bulletsAr: [
          'لا تفتّش عمّا لا يخصك: إن لم تكن لك مسؤولية رعاية أو تعامل مباشر يبرر السؤال، فالانشغال بتحليل الناس فضول وتعدٍ على الخصوصية.',
          'لا تُحرج إنسانًا بتحليلك العلني: حتى لو ظننت أنك فهمت سبب توتره، إعلان ذلك أمام الآخرين أذى لا حكمة فيه.',
          'لا تستخدم الضعف للتفاوض أو الاتهام: إذا باح لك شخص بحزنه أو خوفه فذلك عهد أمانة لا يُستعمل لاحقًا ضده عند أول خلاف.',
        ],
        bulletsEn: [
          'Mind your real boundary: without legitimate care or direct responsibility, profiling people’s inner states is intrusion.',
          'Never dissect someone publicly: even if you guess why they feel tense, announcing it in front of others humiliates rather than helps.',
          'Guard shared vulnerability: pain confided in trust is a covenant, never ammunition during a later disagreement.',
        ],
        citationIds: ['REF-S-001', 'REF-E-002', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'اعتبار إظهار تحليل نفسي علني لأصدقائك أو أسرتك نوعًا من الذكاء والاهتمام.',
      'استعمال المعلومات العاطفية كأداة ضغط داخل المفاوضات أو الخلافات الزوجية.',
    ],
    misconceptionsEn: [
      'Treating unsolicited public psychoanalyzing of friends or relatives as care.',
      'Weaponizing private emotional insights during arguments or negotiations.',
    ],
    faqsAr: [
      {
        q: 'متى يكون الحديث عن ملاحظتي لسلوك شخص قريب عملًا رحيمًا ومشروعًا؟',
        a: 'عندما يكون في خصوصية تامة، بلغة غير متّهمة تصف الفعل فقط، وبدافع صادق للمساندة والاطمئنان مع قبول حقه الكامل في التوضيح أو عدم الخوض في الأمر.',
      },
    ],
    faqsEn: [
      {
        q: 'When is it caring to share a behavioral observation with someone close?',
        a: 'In complete privacy, describing only observable behavior without blame, motivated by genuine support, and honoring their right to clarify or decline.',
      },
    ],
    refIds: ['REF-S-001', 'REF-T-004', 'REF-T-009', 'REF-E-002', 'REF-I-001'],
  },

  'M03.B04.C02.S01.A01': {
    articleId: 'M03.B04.C02.S01.A01',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-036', 'WRK-037', 'WRK-038'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (بحث موسوعي نقدي): يفكك الادعاءات غير المثبتة حول قراءة الشخصية أو الصدق أو القدر من شكل الوجه والعينين والأنف والخط أو الأسماء.',
    editorialNoteEn:
      'Phase 12 authoring (critical encyclopedic entry): dismantling unproven claims about reading character, honesty, or fate from facial features, eye shape, nose, handwriting, or names.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة علمية وتاريخية وشرعية بشرية مستقلة حول نقد الفراسة الشكلية'],
    openVerificationItemsEn: ['Independent scientific, historical, and Sharia reviews on critiquing physiognomy'],
    sections: [
      {
        key: 'anatomy_is_not_destiny',
        headingAr: 'شكل الوجه والعين والأنف لا يخبرك بخلق الإنسان ولا بصدقه',
        headingEn: 'Face Shape, Eyes, and Nose Never Reveal Character or Honesty',
        epistemicTag: 'P',
        bodyAr:
          'تنتشر منذ قرون — وعادت اليوم بلباس عصري ومصطلحات براقة — مزاعم تربط طول الأنف بالطموح، أو اتساع الجبهة بالذكاء، أو تباعد العينين بالصدق، أو شكل الذقن بالقسوة، أو نبرة معينة بالخيانة، أو حروف اسم الإنسان بمصيره وصفاته النفسية. الفحص المنهجي العلمي لهذه الادعاءات يخلص إلى نتيجة صريحة: لا يوجد دليل تجريبي محكم ومتكرر يثبت إمكانية تحديد أخلاق الإنسان أو أمانته أو كذبه أو شخصيته من ملامحه الخَلقية أو من حروف اسمه.\n\nبل أثبت تاريخ علم النفس وفلسفة العلم أن محاولات تصنيف البشر وفق تقاسيم الجمجمة أو الوجه في القرنين الماضيين انتهت إلى أخطاء فادحة، وأُسيء استخدامها لتبرير التمييز والعنصرية وظلم الأبرياء بسبب صور خلقية لم يختاروها.',
        bodyEn:
          'For centuries—and now repackaged with sleek modern jargon—claims have linked nose length to ambition, forehead width to intellect, eye spacing to honesty, chin shape to harshness, or the letters of a person’s name to their temperament. Rigorous empirical testing yields a plain verdict: no replicable scientific evidence supports reading morals, honesty, lying, or personality from physical anatomy or names.\n\nWorse, the history of psychology and philosophy of science reminds us how earlier skull- and face-profiling movements fueled discrimination and harmed innocent people for traits they never chose.',
        citationIds: ['REF-P-006', 'REF-P-007', 'REF-P-009'],
      },
      {
        key: 'why_people_believe',
        headingAr: 'لماذا تبدو هذه القراءات «صحيحة جدًا» لكثير من السامعين؟',
        headingEn: 'Why Unproven Readings Can Feel Uncannily Accurate',
        epistemicTag: 'P',
        bodyAr:
          'السبب لا يعود لدقة الأداة، بل لثلاث آليات نفسية مفهومة: صياغة عبارات عامة ومرنة تنطبق على أغلب البشر («تبدو قويًا من الخارج لكنك حساس من الداخل»، أو «تقدر الوفاء لكنك خُذلت ممن وثقت بهم»)؛ والتقاط الشخص ما يطابق حياته ونسيان ما يخالفها؛ ومجاملة القارئ بمديح رقيق يفتح قبوله ثم إقناعه بنتيجة حاسمة. ومن ثم فإن «نجاحها معي شخصيًا» لا يثبت علميتها أبدًا ما لم تجتز اختبارات محايدة محكمة.',
        bodyEn:
          'The illusion rests on familiar psychology, not accuracy: vague statements that fit nearly everyone ("strong outside, sensitive inside; loyal yet bruised by trust"), selective memory latching onto hits while brushing away misses, and warm flattery lowering skepticism. Personal resonance never substitutes for controlled testing.',
        citationIds: ['REF-P-004', 'REF-P-006'],
      },
      {
        key: 'dignity_and_quran',
        headingAr: 'كرامة الخلقة ورفض القفز على الغيب والتنجيم المقنّع',
        headingEn: 'Honoring God’s Creation and Rejecting Disguised Divination',
        epistemicTag: 'Q',
        bodyAr:
          'يتعارض الحكم الأخلاقي على الناس عبر ملامح وجوههم أو أسمائهم مع مبدأ الكرامة الإنسانية والمسؤولية الفردية المقررة في القرآن؛ فالإنسان يُقيَّم بقوله وعمله وأمانته وما يقدّمه في الواقع، لا بصورة خِلقته التي لا يد له فيها. كما تحذّر قاعدة التثبّت ﴿وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ﴾ (سورة الإسراء: ٣٦) من تسويق تخمينات غير مبرهنة على أنها علم يقيني أو بصيرة إيمانية.',
        bodyEn:
          'Judging character through facial traits or names violates human dignity and moral accountability alike. People are weighed by chosen speech, deeds, and fairness—never by inherited appearance. Surah al-Isra (17:36) stands directly against dressing unverified guesswork up as certainty.',
        citationIds: ['REF-Q-001', 'REF-I-001'],
      },
    ],
    misconceptionsAr: [
      'الاعتقاد بأن قدم فكرة «قراءة الوجه» أو وجود كتب تراثية فيها يثبت صحتها التجريبية.',
      'ظن أن استنتاج صفة شخصية من حروف اسم الشخص أو تاريخ ميلاده نوع من علم النفس.',
    ],
    misconceptionsEn: [
      'Assuming age or classical mentions prove face-reading scientifically.',
      'Mistaking readings based on letters of a name or birth dates for psychology.',
    ],
    faqsAr: [
      {
        q: 'هل يُقاس ذلك أيضًا على تطبيقات الذكاء الاصطناعي التي تزعم كشف الشخصية من صورة؟',
        a: 'نعم؛ ما لم يثبت بدليل مستقل منشور وقابل للتكرار مع شفافية كاملة حول التحيز والخطأ، تظل المزاعم الآلية بتحديد الأخلاق أو الصدق من صورة الوجه غير موثوقة ومهدّدة للعدالة والخصوصية.',
      },
    ],
    faqsEn: [
      {
        q: 'Does the same skepticism apply to apps claiming to detect honesty from a selfie?',
        a: 'Yes. Without transparent, independently replicated validation and strict bias audits, automated moral profiling from faces remains unreliable and unjust.',
      },
    ],
    refIds: ['REF-Q-001', 'REF-P-004', 'REF-P-006', 'REF-P-007', 'REF-P-009', 'REF-I-001'],
  },

  'M03.B04.C02.S01.A02': {
    articleId: 'M03.B04.C02.S01.A02',
    lastRevisedAt: '2026-12-25',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-25',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-036', 'WRK-038', 'WRK-039'],
    editorialNoteAr:
      'تأليف ضمن المرحلة الثانية عشرة (دراسة تحليلية): يقيّم اختبارات الشخصية الشائعة بميزان علمي منصف، ويحذّر من القولبة الصندوقية وإقصاء التنوع البشري.',
    editorialNoteEn:
      'Phase 12 authoring (analytical study): weighing popular personality quizzes fairly while guarding against rigid boxes that shrink human growth.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة البشرية المتخصصة لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; independent human specialist reviews have not started yet.',
    openVerificationItemsAr: ['مراجعة نفسية قياسية بشرية مستقلة حول صدق وثبات مقاييس الشخصية'],
    openVerificationItemsEn: ['Independent psychometric review on validity and reliability of personality scales'],
    sections: [
      {
        key: 'spectrum_not_boxes',
        headingAr: 'البشر أطياف مرنة، لا صناديق مغلقة بأربعة حروف',
        headingEn: 'Humans Live on Flexible Spectrums, Not Inside Rigid Four-Letter Boxes',
        epistemicTag: 'P',
        bodyAr:
          'يُقبل كثير من الشباب على اختبارات الأنماط الشعبية بحثًا عن فهم أسرع لأنفسهم؛ وذلك فضول مشروع وطبيعي. لكن الفارق العلمي مهم جدًا: المقاييس الأكاديمية الحديثة تصف الميول الإنسانية بوصفها «درجات متصلة» تتفاوت بين شخص وآخر وتتأثر بالعمر والسياق (مثلاً: إنسان متوسط الاجتماعية قد يميل للانفراد في العمل وللمبادرة بين أصدقائه)، بينما تميل الاختبارات الترفيهية والتجارية إلى قصّ الناس في قوالب حادة («أنت كذا أو لست كذا») تتغير نتائجها كثيرًا إذا أعدت الاختبار بعد أسابيع قليلة.',
        bodyEn:
          'Curiosity drives millions toward popular personality quizzes, and wanting self-knowledge is healthy. Still, psychometric science draws a vital line: rigorous tools measure traits along continuous spectrums that shift with role and age, whereas viral typing tests slice people into rigid binary boxes whose labels frequently flip upon retesting weeks later.',
        citationIds: ['REF-P-006', 'REF-P-009'],
      },
      {
        key: 'cost_of_labeling',
        headingAr: 'مخاطر القولبة على المسؤولية الشخصية وعلى الزواج والعمل',
        headingEn: 'The Cost of Labeling in Growth, Marriage, and Hiring',
        epistemicTag: 'I',
        bodyAr:
          'أخطر ضرر للقولبة ليس الاختبار ذاته بل استعماله كعذر أو كحكم إقصائي: كأن يرفض شاب تطوير مهارة الإنصات بحجة «نمطي صريح وحاد»، أو يُرفض موظف كفء أو خاطب صالح بسبب رمز اختبار غير ملزم علميًا. في رؤية الزاهد، أي أداة تساعدك على طرح سؤال بنّاء حول عاداتك مرحّب بها بقدرها، وأما الأداة التي تجمّد الإنسان في صندوق واحد وتلغي قدرته على التعلّم والتزكية وتحرم غيره من الإنصاف فهي عائق أمام النضج لا معين عليه.',
        bodyEn:
          'The real damage arrives when labels become excuses or gates: declining to build patience because "my type is blunt," or rejecting a capable colleague or spouse over an unvalidated code. Any tool sparking honest reflection earns modest respect; any label freezing people inside a box harms growth and fairness.',
        citationIds: ['REF-I-001', 'REF-P-001'],
      },
    ],
    misconceptionsAr: [
      'استخدام نتائج اختبار أنماط إلكتروني لتشخيص اضطرابات نفسية أو تحديد صلاحية الزواج أو الوظيفة.',
      'تبرير السلوكيات المؤذية أو التقصير الأخلاقي بـ«طبيعة نمط شخصيتي».',
    ],
    misconceptionsEn: [
      'Using online typing quizzes to diagnose disorders or rule out marriages and hires.',
      'Excusing hurtful habits as permanent traits of a personality label.',
    ],
    faqsAr: [
      {
        q: 'هل يمكنني الاستفادة من اختبارات الشخصية كمدخل للحوار الذاتي فقط؟',
        a: 'نعم، إذا تعاملت معها كمرآة تقريبية غير ملزمة تفتح أسئلة عن تفضيلاتك في العمل والراحة، لا كهوية ثابتة أو حكم على قيمتك أو على الآخرين.',
      },
    ],
    faqsEn: [
      {
        q: 'Can popular quizzes still serve as a light conversation starter?',
        a: 'Yes—strictly as loose prompts about work or rest preferences, never as fixed identity or verdicts over yourself or others.',
      },
    ],
    refIds: ['REF-P-001', 'REF-P-006', 'REF-P-009', 'REF-I-001'],
  },
};
