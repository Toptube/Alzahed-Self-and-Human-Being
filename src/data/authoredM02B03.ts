import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 8 Authorship — Volume II, Book M02.B03 (أمراض القلوب — ALL 13 immutable IDs: C01.S01.A01–A12 + C02.S01.A01)
 * Strict epistemic separation (Q/S/T/P/E/I), zero fabricated citations or hadith numbers, zero REF-T-006 usage.
 * Human specialist reviews remain strictly NOT STARTED.
 */

export const AUTHORED_M02_B03: Record<string, FullArticleContent> = {
  'M02.B03.C01.S01.A01': {
    articleId: 'M02.B03.C01.S01.A01',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-012', 'WRK-014', 'WRK-021'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يعرّف الكبر شرعيًا وأخلاقيًا ويميزه عن تقدير الذات الصحي وعن الاضطرابات السريرية.',
    editorialNoteEn: 'Phase 8 authoring defining arrogance (kibr) ethically and distinguishing it from healthy self-esteem and clinical diagnoses.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human Sharia and psychology reviews not started yet.',
    openVerificationItemsAr: ['توثيق رقم حديث تعريف الكبر عبر طبعة واحدة معتمدة لصحيح مسلم', 'مراجعة شرعية ونفسية بشرية'],
    openVerificationItemsEn: ['Lock single-edition Sahih Muslim number for the kibr hadith', 'Human Sharia and psychology review'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'تعريف الكبر وتأصيله الشرعي (Q/S)',
        headingEn: 'Defining Arrogance & Scriptural Roots (Q/S)',
        epistemicTag: 'Q',
        bodyAr:
          'الكبر في المعيار الشرعي والأخلاقي هو استعلاء الإنسان على الحق أو على عباد الله، ويصف القرآن خطره بوصفه سببًا للإفساد وردّ النصيحة: ﴿تِلْكَ الدَّارُ الْآخِرَةُ نَجْعَلُهَا لِلَّذِينَ لَا يُرِيدُونَ عُلُوًّا فِي الْأَرْضِ وَلَا فَسَادًا﴾ (سورة القصص: 83). وفي السنة الصحيحة يُضبط الكبر بحدّين عمليين واضحين: «بَطَرُ الْحَقِّ وَغَمْطُ النَّاسِ» (رواه مسلم، باب تحريم الكبر وبيانه — وتبقى مطابقة رقم الطبعة قيد التحقق البشري)، أي ردّ الحق عند بيانه واحتقار الناس واستصغار كرامتهم.',
        bodyEn:
          'Arrogance (kibr) is elevating oneself above truth or above other human beings. The Quran warns against seeking haughty dominance and corruption on earth (Surah al-Qasas, 28:83). Authentic Prophetic teaching defines kibr behaviorally as rejecting truth when it is clear and looking down upon people (Sahih Muslim, Book of Faith—single-edition numbering pending manual verification).',
        citationIds: ['REF-Q-001', 'REF-S-002'],
      },
      {
        key: 'heritage_modern',
        headingAr: 'قراءة التراث والتمييز عن تقدير الذات والوسم السريري (T/P)',
        headingEn: 'Classical Insight vs. Healthy Self-Esteem & Clinical Labels (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'نبّه الحارث المحاسبي (REF-T-001) والغزالي (REF-T-005، مع التزام التخريج المستقل لأي حديث في الإحياء) وابن تيمية في «أمراض القلوب وشفاؤها» (REF-T-018) إلى أن الكبر قد يتسلل بلباس العلم أو التدين أو النسب أو المال، فلا يقتصر على التفاخر بالمظهر. وفي المنظور النفسي المعاصر (REF-P-001، REF-P-003)، يُفرَّق بدقة بين «الكبر» بوصفه خُلقًا غير عادل، وبين «تقدير الذات الصحي» وحماية الكرامة من الإهانة، كما يُمنع تحويل التشخيص السريري لاضطراب الشخصية النرجسية إلى إدانة دينية أو رمي كل شخص واثق بنفسه بالكبر.',
        bodyEn:
          'Al-Muhasibi (REF-T-001), al-Ghazali (REF-T-005, independent Hadith grading required), and Ibn Taymiyyah (REF-T-018) noted that arrogance often disguises itself in knowledge, piety, lineage, or wealth. Contemporary psychology (REF-P-001, REF-P-003) distinguishes destructive grandiosity from healthy self-esteem and healthy boundaries, and forbids turning clinical personality labels into religious verdicts.',
        citationIds: ['REF-T-001', 'REF-T-005', 'REF-T-018', 'REF-P-001', 'REF-P-003'],
      },
      {
        key: 'remedy',
        headingAr: 'الفروسية والتواضع العملي (I)',
        headingEn: 'Chivalry & Practical Humility (I)',
        epistemicTag: 'I',
        bodyAr:
          'علاج الكبر ليس احتقار الذات أو التذلل للظلم، بل التواضع الواعي: قبول الحق ولو صدر من أصغر الناس، والاعتراف بالخطأ، وحفظ كرامة الضعيف والخدمة اليومية دون انتظار تصفيق. وهنا تتجلى الفروسية والزهد التحرري معًا: قوة لا تبطش، ومعرفة لا تتعالى.',
        bodyEn:
          'The remedy for arrogance is never self-debasement or tolerating abuse; it is grounded humility: accepting truth regardless of messenger, admitting error honestly, and honoring everyone’s dignity (DIG-01).',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل حسن المظهر أو الفرح بالإنجاز يُعد كبرًا؟', a: 'لا؛ إذا لم يصاحبه ردّ للحق أو احتقار للناس أو إعجاب يستصغر الآخرين، فجمال المظهر والفرح المتواضع بفضل الله مشروعان.' },
    ],
    faqsEn: [
      { q: 'Is dressing well or taking joy in achievement arrogance?', a: 'No. As long as truth is accepted and others are not belittled, neatness and grateful joy are healthy and permissible.' },
    ],
    misconceptionsAr: [
      'الخلط بين الثقة الهادئة ورفض الإهانة وبين الكبر المحرّم.',
      'تفسير التواضع بأنه ذلّ أو سكوت على الظلم وضياع الحقوق.',
    ],
    misconceptionsEn: [
      'Confusing quiet self-respect and firm boundaries with forbidden arrogance.',
      'Mistaking humility for passivity or tolerance of injustice.',
    ],
    refIds: ['REF-Q-001', 'REF-S-002', 'REF-T-001', 'REF-T-005', 'REF-T-018', 'REF-P-001', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A02': {
    articleId: 'M02.B03.C01.S01.A02',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-012', 'WRK-015'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يميز العجب الباطني عن الكبر الاجتماعي وعن الكفاءة الذاتية الصحية.',
    editorialNoteEn: 'Phase 8 authoring differentiating inner self-conceit (ujb) from interpersonal arrogance and healthy self-efficacy.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لحدود العجب مقابل تقدير الكفاءة'],
    openVerificationItemsEn: ['Human review distinguishing ujb from healthy self-efficacy'],
    sections: [
      {
        key: 'definition',
        headingAr: 'ما هو العُجب وكيف يفترق عن الكبر؟ (T/Q)',
        headingEn: 'What Is Self-Conceit (Ujb) & How Does It Differ from Kibr? (T/Q)',
        epistemicTag: 'T',
        bodyAr:
          'العُجب هو استعظام الإنسان لنفسه أو لعلمه أو لعبادته مع نسيان فضل الله ومنّة توفيقه. ويفترق عن الكبر في أن الكبر يحتاج إلى طرف آخر يتعالى عليه صاحبه، بينما قد يقع العُجب ولو كان المرء وحيدًا حين ينسب النجاح لقدرته المطلقة. وقد نبّه القرآن إلى أن الاغترار بالكثرة أو القدرة قد يورد صاحبه الهزيمة، كما في قوله تعالى: ﴿وَيَوْمَ حُنَيْنٍ ۙ إِذْ أَعْجَبَتْكُمْ كَثْرَتُكُمْ فَلَمْ تُغْنِ عَنكُمْ شَيْئًا﴾ (سورة التوبة: 25).',
        bodyEn:
          'Self-conceit (ujb) is inflating one’s own intellect, work, or worship while forgetting divine enabling. Unlike kibr, which targets another person, ujb can exist in solitude. The Quran warns against relying blindly on sheer numbers or strength, citing the lesson of Hunayn (Surah al-Tawbah, 9:25).',
        citationIds: ['REF-Q-001', 'REF-T-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'العجب والتحيزات المعرفية مقابل الكفاءة الذاتية (P/T)',
        headingEn: 'Ujb, Cognitive Bias & Healthy Self-Efficacy (P/T)',
        epistemicTag: 'P',
        bodyAr:
          'أوضح ابن قيم الجوزية في «مدارج السالكين» (REF-T-008) والغزالي (REF-T-005، مع التحذير من عدم نقل أي حديث فيه دون تخريج) أن العُجب يورث الغرور ويُوقف التطور لأن المعجب يظن أنه وصل إلى الكمال. وفي علم النفس المعاصر، يرتبط هذا المفهوم ببعض «التحيزات المعرفية في تقدير الذات» حين ينسب الفرد كل نجاح لعبقريته ويلقي كل إخفاق على الظروف، وهو غير «الكفاءة الذاتية» عند باندورا (REF-P-017) التي تعني الثقة الواقعية بالقدرة على التعلم وبذل الجهد.',
        bodyEn:
          'Ibn al-Qayyim (REF-T-008) and al-Ghazali (REF-T-005) warned that ujb freezes growth by convincing a person they have already arrived. In psychology, it parallels self-serving attribution bias rather than Bandura’s self-efficacy (REF-P-017), which reflects grounded confidence in effort and learning.',
        citationIds: ['REF-T-005', 'REF-T-008', 'REF-P-017'],
      },
      {
        key: 'practice',
        headingAr: 'الوقاية المتزنة دون جلد الذات (I)',
        headingEn: 'Balanced Prevention Without Self-Abasement (I)',
        epistemicTag: 'I',
        bodyAr:
          'تُعالج النفس من العُجب بردّ الفضل إلى الله شكرًا، وبالاستشارة وقبول النقد، وتذكّر نقص العلم البشري، مع الاعتراف الصحي بالجهد المبذول والامتنان للقدرات دون أن ينقلب التواضع إلى استصغار مرضي أو إنكار للمهارات الحقيقية.',
        bodyEn:
          'Countering ujb means returning ultimate credit to God with gratitude, welcoming constructive feedback, and staying teachable—without swinging into toxic self-hatred or denying genuine competence.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل كل شعور بالفرح بعد تعب أو نجاح يُسمى عُجبًا؟', a: 'لا؛ الفرح بنعمة التوفيق شكر مشروع. العُجب يبدأ حين تنسى فضل الله وتُغلِق باب التعلم وتظن أنك فوق الخطأ.' },
    ],
    faqsEn: [
      { q: 'Is feeling pleased after hard work self-conceit?', a: 'No. Grateful pleasure is healthy; ujb begins when gratitude fades, learning stops, and infallibility is assumed.' },
    ],
    misconceptionsAr: [
      'مساواة العُجب بالتفاؤل أو الاعتراف بنقاط القوة.',
      'العلاج المزعوم للعُجب بتحقير النفس المستمر وإتلاف الثقة.',
    ],
    misconceptionsEn: [
      'Equating ujb with acknowledging genuine strengths.',
      'Trying to cure ujb through chronic self-deprecation.',
    ],
    refIds: ['REF-Q-001', 'REF-T-001', 'REF-T-005', 'REF-T-008', 'REF-P-017', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A03': {
    articleId: 'M02.B03.C01.S01.A03',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-010', 'WRK-014', 'WRK-021'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يميز الحسد المحرّم عن الغبطة وعن خاطر المقارنة العابر.',
    editorialNoteEn: 'Phase 8 authoring distinguishing destructive envy (hasad) from benign aspiration (ghibta) and fleeting comparison.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لحدود الحسد والضغوط الرقمية المقارنة'],
    openVerificationItemsEn: ['Human review of envy boundaries and social comparison pressure'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'الحسد والغبطة: فرق حاسم (Q/T)',
        headingEn: 'Envy (Hasad) vs. Benign Aspiration (Ghibta) (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'الحسد هو كراهية نعمةٍ على الغير أو تمني زوالها عنه، وقد أمر الله بالاستعاذة من شره: ﴿وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾ (سورة الفلق: 5). أما «الغبطة» فهي أن تتمنى لنفسك مثل ما عند غيرك من خير دون كراهية بقائه له، وهي دافع مشروع للتنافس الشريف. وتؤكد نصوص ابن تيمية في «أمراض القلوب» (REF-T-018) وابن حزم (REF-T-004) أن مجرد خطور المقارنة في الصدر ليس إثمًا قاطعًا إذا جاهدها الإنسان ولم يُتبعها بقول مؤذٍ أو كيدٍ أو تمنٍّ للزوال.',
        bodyEn:
          'Envy (hasad) is resenting another’s blessing or wishing it removed; the Quran commands seeking refuge from its harm (Surah al-Falaq, 113:5). Benign aspiration (ghibta), wishing for similar good without begrudging others, is healthy. Ibn Taymiyyah (REF-T-018) and Ibn Hazm (REF-T-004) note that fleeting comparison differs from acted-upon malice.',
        citationIds: ['REF-Q-001', 'REF-T-004', 'REF-T-018'],
      },
      {
        key: 'modern',
        headingAr: 'سيكولوجية المقارنة الاجتماعية في عصر الشاشات (P)',
        headingEn: 'Social Comparison in the Digital Age (P)',
        epistemicTag: 'P',
        bodyAr:
          'تشير أدبيات علم النفس المعرفي والاجتماعي (REF-P-003، REF-P-004) إلى أن كثرة المقارنة التصاعدية غير الواقعية — كما في منصات التواصل التي تعرض «لقطات مختارة» للنجاح والثراء — تغذي الشعور بالنقص والمرارة وتضغط على تقدير الذات. كما أن تحويل مصطلح «الحسد» إلى شماعة تُعلَّق عليها كل نكسة صحية أو مالية يمنع الإنسان من البحث الطبي والتخطيط السليم، رغم ثبوت وجود الحسد بوصفه حقيقة شرعية لا تلغي الأسباب المادية والسريرية.',
        bodyEn:
          'Modern cognitive-social literature (REF-P-003, REF-P-004) shows that upward social comparison—especially on curated social media feeds—intensifies inadequacy and bitterness. Meanwhile, blaming every illness or setback reflexively on "envy" undermines medical care and sober planning.',
        citationIds: ['REF-P-003', 'REF-P-004'],
      },
      {
        key: 'practice',
        headingAr: 'خطوات التحرر من الحسد (I)',
        headingEn: 'Practical Steps Toward Inner Freedom (I)',
        epistemicTag: 'I',
        bodyAr:
          'من الزهد العملي التحرر من متابعة ما يثير المقارنة المرة، والدعاء بالبركة لصاحب النعمة، وتحويل الطاقة من التمني السالب إلى السعي الهادف في مجالك الخاص، وشكر النعم المتاحة بالفعل. وتُنبه الموسوعة إلى عدم إيذاء الناس باتهامهم بالحسد أو التشهير بهم.',
        bodyEn:
          'Liberating zuhd reduces exposure to toxic comparison triggers, encourages wishing others well, redirects energy toward constructive personal effort, and cultivates gratitude—while never falsely accusing others of envy.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'ماذا أفعل إذا شعرتُ بغصة عابرة عند نجاح شخص آخر؟', a: 'لاحظ الشعور بهدوء دون جلد ذات، ثم ادعُ له بالبركة ووجّه نظرك لنعمتك وخطتك؛ هذا يحوّل الخاطر العابر إلى نضج لا حقد.' },
    ],
    faqsEn: [
      { q: 'What if I feel a brief sting when someone else succeeds?', a: 'Notice it calmly without self-hate, wish them well sincerely, and return focus to your own blessings and goals.' },
    ],
    misconceptionsAr: [
      'الخلط بين الشعور العابر بالمقارنة وبين الحسد الخبيث المتعمد.',
      'تفسير كل مرض نفسي أو تعثر اقتصادي بأنه «عين وحسد» بدل الفحص الطبي والأسباب الواقعية.',
    ],
    misconceptionsEn: [
      'Equating fleeting comparison with malicious envy.',
      'Blaming clinical illness or economic setbacks solely on envy instead of seeking proper care and solutions.',
    ],
    refIds: ['REF-Q-001', 'REF-T-004', 'REF-T-018', 'REF-P-003', 'REF-P-004', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A04': {
    articleId: 'M02.B03.C01.S01.A04',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-007', 'WRK-010', 'WRK-030'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يفصل بين الحقد المدمر وبين ألم الظلم المشروع ووضع الحدود.',
    editorialNoteEn: 'Phase 8 authoring separating corrosive resentment (hiqd) from legitimate hurt after injustice and healthy boundaries.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لتفكيك الخلط بين العفو وإهدار الحقوق'],
    openVerificationItemsEn: ['Human review ensuring forgiveness framing never erases justice or safety'],
    sections: [
      {
        key: 'definition',
        headingAr: 'الحقد وألمه المتراكم (Q/T)',
        headingEn: 'Resentment & Accumulated Grudges (Q/T)',
        epistemicTag: 'T',
        bodyAr:
          'الحقد هو إمساك الغضب في الصدر وتحويله إلى رغبة دائمة في الانتقام أو الأذى كلما سنحت فرصة. ويميز القرآن بين المؤمنين بسلامة الصدور: ﴿وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا﴾ (سورة الحشر: 10)، ويشيد بالكاظمين الغيظ والعافين عن الناس (سورة آل عمران: 134). غير أن العفو في المنظومة الإسلامية فضيلة لا إلزامٌ بإسقاط حق المظلوم أو البقاء تحت الأذى المستمر.',
        bodyEn:
          'Resentment (hiqd) is holding onto anger until it calcifies into a chronic wish for revenge. The Quran honors restraining anger, forgiving others (3:134), and praying for hearts free of malice (59:10). Yet forgiveness is a voluntary virtue—never a command to stay under ongoing abuse or surrender lawful justice.',
        citationIds: ['REF-Q-001', 'REF-T-002', 'REF-T-004'],
      },
      {
        key: 'psychology',
        headingAr: 'الاجترار الغاضب وتأثيره الجسدي والنفسي (P)',
        headingEn: 'Angry Rumination & Psychological Toll (P)',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر أبحاث العلاج المعرفي (REF-P-003) وأدبيات التوتر أن اجترار الإساءات القديمة يُبقي الجهاز العصبي في حالة استنفار متكرر، مما يستنزف النوم والتركيز والعلاقات، دون أن يعالج الظلم الواقع. وفي المقابل، فإن «العفو القسري» الذي يضغط على الضحية كي تنكر ألمها قبل الأمان أو الاعتذار أو الإنصاف يعمّق الجرح ولا يشفيه.',
        bodyEn:
          'Cognitive therapy research (REF-P-003) notes that brooding over past wrongs keeps stress physiology activated, harming sleep, focus, and relationships without repairing harm. Conversely, coerced "instant forgiveness" that pressures victims to deny pain before safety or justice deepens trauma.',
        citationIds: ['REF-P-003'],
      },
      {
        key: 'practice',
        headingAr: 'التعافي بين العدل والعفو (I)',
        headingEn: 'Healing Between Justice & Forgiveness (I)',
        epistemicTag: 'I',
        bodyAr:
          'يعالج الفارس المظلوم حقده بطريق منصف: يحفظ سلامته ويضع حدودًا واضحة ويطالب بحقه عبر المسارات العادلة إن لزم، ثم لا يسمح لكراهية الظالم أن تسكن قلبه أو تفسد حياته. سلامة الصدر قوة تحرر الضحية، لا تبرئة للجاني.',
        bodyEn:
          'Healing frees the harmed person: preserve safety, set firm boundaries, pursue lawful redress if needed, and refuse to let bitterness dictate your future. Forgiveness liberates the victim without excusing wrongdoing.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل يعني التخلص من الحقد أن أعود لعلاقة مؤذية؟', a: 'قطعًا لا. يمكن أن تحمي نفسك وتضع مسافة آمنة مع إبقاء قلبك حرًا من رغبة الانتقام الأعمى.' },
    ],
    faqsEn: [
      { q: 'Does letting go of resentment mean returning to a harmful relationship?', a: 'Never. You may maintain firm boundaries and distance while choosing not to carry corrosive vengeance.' },
    ],
    misconceptionsAr: [
      'الضغط على ضحايا العنف أو الإيذاء للمسامحة الفورية باسم الدين.',
      'تفسير عدم الرغبة في القرب من المؤذي بأنه حقد محرّم.',
    ],
    misconceptionsEn: [
      'Pressuring abuse victims into premature forgiveness in the name of religion.',
      'Labeling healthy protective distance from harmful people as sin.',
    ],
    refIds: ['REF-Q-001', 'REF-T-002', 'REF-T-004', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A05': {
    articleId: 'M02.B03.C01.S01.A05',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-011', 'WRK-013', 'WRK-015'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يضبط دلالة الغل معجميًا وقرآنيًا ويميزه عن الغضب العابر.',
    editorialNoteEn: 'Phase 8 authoring defining deep-seated malice (ghill) lexically and Quranically, distinct from temporary anger.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة اللغوية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة لغوية وشرعية بشرية للفروق بين الغل والحقد والغضب'],
    openVerificationItemsEn: ['Human linguistic and Sharia review of ghill vs. hiqd'],
    sections: [
      {
        key: 'lexical',
        headingAr: 'المعنى المعجمي والقرآني للغل (Q/T)',
        headingEn: 'Lexical & Quranic Meaning of Ghill (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'الغل في المعاجم العربية (REF-T-010، REF-T-011) داء باطني مستقر من الضغينة والخيانة المستترة؛ سُمّي غلًا لأنه يتغلغل في الصدر كما يتغلغل الشيء الخفي. وفي القرآن يُذكر تطهير الصدور منه من نعيم أهل الجنة: ﴿وَنَزَعْنَا مَا فِي صُدُورِهِم مِّنْ غِلٍّ إِخْوَانًا عَلَىٰ سُرُرٍ مُّتَقَابِلِينَ﴾ (سورة الحجر: 47)، مما يدل على أن صفاء الصدر قيمة روحية واجتماعية عليا.',
        bodyEn:
          'Arabic lexicons (REF-T-010, REF-T-011) define ghill as concealed, deep-seated malice or resentment lodged inside the heart. The Quran names its removal as part of paradise’s serenity (Surah al-Hijr, 15:47), underscoring clean-heartedness as a supreme spiritual and relational ideal.',
        citationIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011'],
      },
      {
        key: 'relational',
        headingAr: 'الفرق بين الخلاف الصحي والغل المستبطن (T/P)',
        headingEn: 'Healthy Disagreement vs. Concealed Malice (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'يُنبّه ابن حزم (REF-T-004) ومناهج التواصل النفسي السليم (REF-P-003) إلى أن الخلاف الصريح المؤدب والمصارحة المحترمة لا تعني الغل؛ بل كتم الاعتراضات طويلة الأمد مع إظهار المجاملة الزائفة هو ما يُنتج الغل ويُفجّر الثقة في الأسر وبيئات العمل.',
        bodyEn:
          'Ibn Hazm (REF-T-004) and modern communication perspectives (REF-P-003) converge on a practical truth: respectful, honest disagreement does not equal malice—whereas chronic suppression paired with fake politeness breeds hidden bitterness and erodes trust.',
        citationIds: ['REF-T-004', 'REF-P-003'],
      },
      {
        key: 'compass',
        headingAr: 'صدق الظاهر والباطن (I)',
        headingEn: 'Alignment of Outer & Inner Conduct (I)',
        epistemicTag: 'I',
        bodyAr:
          'يدعو نهج الفروسية في الموسوعة إلى شفافية رحيمة: إن أمكن الحوار والصلح فأقدِم عليهما بكرامة، وإن تبيّن عدم التوافق فافصل بلطف وعدل دون مكائد أو تشويه سمعة خلف الظهر.',
        bodyEn:
          'Chivalry calls for merciful transparency: engage honestly when repair is possible, or step back cleanly with dignity rather than resorting to covert undermining.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل المصارحة الهادئة بالاستياء تُعد غلًا؟', a: 'بل هي من أنجع طرق الوقاية منه، متى أُديت بأدب ولغة واضحة تبحث عن حل لا عن جرح الآخر.' },
    ],
    faqsEn: [
      { q: 'Is calmly expressing hurt or disagreement considered ghill?', a: 'No—respectful honesty prevents hidden malice by seeking clarity and repair instead of brooding.' },
    ],
    misconceptionsAr: [
      'اعتبار الصمت المزمن والمجاملة المصطنعة علامة على صفاء القلب.',
      'المطالبة بحل الغل بالكبت بدل الحوار العادل أو الدعاء والانفصال الآمن.',
    ],
    misconceptionsEn: [
      'Equating chronic silence and fake politeness with a pure heart.',
      'Attempting to erase bitterness through suppression instead of fair dialogue or healthy distance.',
    ],
    refIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011', 'REF-T-004', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A06': {
    articleId: 'M02.B03.C01.S01.A06',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-012', 'WRK-015'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يعالج الرياء مع وقاية القارئ من الوسواس القهري في فحص النية.',
    editorialNoteEn: 'Phase 8 authoring addressing ostentation (riya) with explicit safeguards against scrupulosity/OCD.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وسريرية لضبط الحماية من وسواس الرياء'],
    openVerificationItemsEn: ['Human Sharia and clinical review of riya scrupulosity safeguards'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'تعريف الرياء وميزان النية (Q/S)',
        headingEn: 'Defining Ostentation & the Measure of Intention (Q/S)',
        epistemicTag: 'S',
        bodyAr:
          'الرياء هو أداء العمل الصالح أو تحسينه لأجل أن يراه الناس ويُثنوا عليه، مما يفرغه من الإخلاص لله. والميزان الجامع في السنة النبوية هو حديث عمر بن الخطاب رضي الله عنه: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى» (صحيح البخاري #1، صحيح مسلم #1907)، مع النهي القرآني عن إفساد الصدقة بالمنّ والأذى والإنفاق رئاء الناس (سورة البقرة: 264).',
        bodyEn:
          'Ostentation (riya) is performing or embellishing religious deeds specifically to earn human admiration rather than sincerity before God. Authentic Sunnah centers deeds on intention (Sahih al-Bukhari #1; Sahih Muslim #1907), while the Quran warns against charity done merely to be seen (Surah al-Baqarah, 2:264).',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'heritage_clinical',
        headingAr: 'المحاسبي وخطر وسواس الرياء (T/P)',
        headingEn: 'Al-Muhasibi & Guarding Against Scrupulosity (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'خصّص الحارث المحاسبي في «الرعاية لحقوق الله» (REF-T-001) فصولًا دقيقة للتنبيه على خفايا طلب المحمدة، وبيّن ابن القيم في «مدارج السالكين» (REF-T-008) أن ترك العمل الصالح خوفًا من كلام الناس أو بسبب خاطر عابر يُعد أيضًا من مداخل التعطيل. وتؤكد المراجع السريرية (REF-P-001، REF-P-003) أن مراقبة النية المفرطة قد تتحول لدى المصابين بالوسواس القهري الديني إلى شلل وإرهاق متواصل؛ لذا يُفرَّق بين المحاسبة الهادئة وبين القهر الوسواسي الذي يستلزم علاجًا مختصًا.',
        bodyEn:
          'Al-Muhasibi (REF-T-001) analyzed hidden desires for praise carefully, while Ibn al-Qayyim (REF-T-008) cautioned against abandoning good deeds out of fear of riya. Clinical references (REF-P-001, REF-P-003) emphasize that hyper-monitoring intentions can fuel religious scrupulosity (OCD), requiring distinction from calm moral reflection and professional help when distressing.',
        citationIds: ['REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-003'],
      },
      {
        key: 'practice',
        headingAr: 'معيار التوازن في عصر النشر الرقمي (I)',
        headingEn: 'Balanced Standards in the Age of Sharing (I)',
        epistemicTag: 'I',
        bodyAr:
          'الاعتدال يجمع بين الإخلاص والقدوة الحسنة: أعمال خفية لا يعلمها إلا الله، وعدم التظاهر بما ليس فيك، مع التحفظ من اتهام نوايا الآخرين لمجرد أنهم أظهروا صدقة أو خيرًا قد يهدف إلى تحفيز الناس. فالنوايا غيب لا يحكم عليه إلا الله.',
        bodyEn:
          'Balance unites hidden private goodness with honest public example—never accusing others of riya based on appearances, since inner motives remain known only to God.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'إذا سررتُ لأن الناس أثنوا على خير فعلتُه فهل فسد عملي؟', a: 'ليس بالضرورة؛ إذا كان أصل عملك لله ثم جاءك ثناء غير متكلَّف ففرحت بقبوله، فقد فُصِّل في التراث أن ذلك من عاجل بشرى المؤمن ما لم يتحول العمل لأجل المدح.' },
    ],
    faqsEn: [
      { q: 'Does appreciating spontaneous praise ruin my good deed?', a: 'Not automatically. If the deed began sincerely for God, un-chased appreciation does not invalidate it unless seeking applause becomes the motive.' },
    ],
    misconceptionsAr: [
      'ترك الصدقة أو العلم أو النصيحة خوفًا من أن يقال «مرائي».',
      'الحكم على نوايا الناشطين والمعلنين للخير بأنهم مراؤون.',
    ],
    misconceptionsEn: [
      'Abandoning charity or learning out of fear of being labeled insincere.',
      'Policing others’ unseen motives when good work is shared publicly.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A07': {
    articleId: 'M02.B03.C01.S01.A07',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-012'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يميز النفاق العملي السلوكي عن النفاق الاعتقادي وعن الضعف البشري التائب.',
    editorialNoteEn: 'Phase 8 authoring distinguishing behavioral inconsistency (practical hypocrisy) from doctrinal hypocrisy and human frailty.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مطابقة أرقام أحاديث آية المنافق عبر طبعة معتمدة للبخاري ومسلم', 'مراجعة شرعية بشرية'],
    openVerificationItemsEn: ['Lock single-edition Bukhari/Muslim numbering for the signs-of-hypocrisy hadith', 'Human Sharia review'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'النفاق العملي مقابل الاعتقادي (T/S)',
        headingEn: 'Practical vs. Doctrinal Hypocrisy (T/S)',
        epistemicTag: 'T',
        bodyAr:
          'يميّز أهل العلم بين «النفاق الاعتقادي» (إبطان الكفر وإظهار الإيمان، وهو أمر غيبي خطير)، وبين «النفاق العملي» أي صفات التناقض الأخلاقي بين القول والفعل، كالكذب في الحديث وإخلاف الوعد وخيانة الأمانة والفجور عند الخصومة (كما ورد في الصحيحين — وتبقى مطابقة الرقم في الطبعة المعتمدة قيد التحقق البشري). وهذا المفهوم يتكامل مباشرة مع نموذج «أخلاق الفارس» (M08.B02.C01.S01.A01) القائم على مطابقة الظاهر والباطن.',
        bodyEn:
          'Classical scholars distinguish doctrinal hypocrisy (concealing disbelief) from practical hypocrisy: behavioral contradictions such as lying, breaking promises, betraying trust, and becoming vicious during disputes (recorded in Sahih al-Bukhari and Sahih Muslim—edition numbering pending manual check). This directly connects to Zahed’s Ethics of the Knight (M08.B02.C01.S01.A01).',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-005'],
      },
      {
        key: 'clinical_safeguard',
        headingAr: 'حماية القارئ من الاتهام القاسي ووسواس النفاق (P/I)',
        headingEn: 'Preventing Harsh Labeling & Scrupulosity (P/I)',
        epistemicTag: 'P',
        bodyAr:
          'التعثر في وعدٍ بسبب ظرف طارئ، أو ضعف الإنسان وتوبته، أو تراجع الدافعية بسبب الإرهاق النفسي أو الاكتئاب، لا يجوز أبدًا تصنيفها «نفاقًا». كما تُظهر الملاحظة السريرية (REF-P-001، REF-P-003) أن كثيرًا من الصادقين المصابين بالوسواس القهري أو القلق يظنون أن تقلب خشوعهم علامة نفاق، بينما التمييز الصحيح يقوم على الإخلاص في المعاملة والأمانة وتصحيح الخطأ عند وقوعه.',
        bodyEn:
          'Missing a promise due to emergency, stumbling and repenting, or losing emotional energy during depression must never be labeled hypocrisy. Clinical insight (REF-P-001, REF-P-003) shows anxious or scrupulous individuals often fear normal fluctuations prove hypocrisy; real integrity means honest dealing and owning mistakes.',
        citationIds: ['REF-P-001', 'REF-P-003'],
      },
      {
        key: 'practice',
        headingAr: 'معيار الأمانة اليومية (I)',
        headingEn: 'Daily Integrity Benchmark (I)',
        epistemicTag: 'I',
        bodyAr:
          'المقياس العملي لمكافحة التناقض: صِدق الوعد أو الاعتذار المسبق عند العجز، وحفظ الأمانة في غياب الرقيب، وضبط اللسان عند الغضب، وعدم تكفير أو وصف أي مخالف بـ«المنافق».',
        bodyEn:
          'Practical integrity means keeping commitments or communicating honestly when unable, honoring trust when unwatched, guarding speech in anger, and never accusing others of hypocrisy.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل ضعف الخشوع أحيانًا أو التقصير مع الشعور بالندم يعني النفاق؟', a: 'لا؛ بل خوف المسلم على صدقه وندمه عند التقصير من أمارات الإيمان الحي لا النفاق.' },
    ],
    faqsEn: [
      { q: 'Does fluctuating focus in prayer or feeling remorse mean hypocrisy?', a: 'No. Caring about sincerity and feeling gentle remorse reflect living conscience, not hypocrisy.' },
    ],
    misconceptionsAr: [
      'استخدام كلمة «منافق» كشتيمة في الخلافات السياسية أو الأسرية.',
      'الخلط بين الإخفاق البشري والتعب النفسي وبين الخيانة المتعمدة.',
    ],
    misconceptionsEn: [
      'Weaponizing "hypocrite" as an insult during everyday disagreements.',
      'Confusing human fatigue or clinical distress with deliberate deceit.',
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-005', 'REF-P-001', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A08': {
    articleId: 'M02.B03.C01.S01.A08',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-011', 'WRK-016'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يميز البخل عن التدبير والادخار الحكيم.',
    editorialNoteEn: 'Phase 8 authoring differentiating stinginess (bukhl) from prudent saving and financial stewardship.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لضابط الكفاية مقابل البخل'],
    openVerificationItemsEn: ['Human review of prudence vs. stinginess boundaries'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'تعريف البخل وتمييزه عن التدبير المالي (Q/T)',
        headingEn: 'Defining Stinginess vs. Prudent Stewardship (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'البخل هو منع الحق الواجب ماديًا أو التقتير القاسي على النفس والأهل والفقراء مع القدرة والسعة، بدافع الخوف المرضي من الفقر أو التعلق المفرط بالمال. ويوازن القرآن بين الإفراط والبخل بصياغة بديعة: ﴿وَلَا تَجْعَلْ يَدَكَ مَغْلُولَةً إِلَىٰ عُنُقِكَ وَلَا تَبْسُطْهَا كُلَّ الْبَسْطِ فَتَقْعُدَ مَلُومًا مَّحْسُورًا﴾ (سورة الإسراء: 29). أما الادخار المنظم ومراعاة الميزانية والاعتدال في الاستهلاك فليست بخلًا بل حكمة ومقصد مالي سليم (REF-T-009).',
        bodyEn:
          'Stinginess (bukhl) is withholding rightful obligations or harshly depriving oneself, family, or the needy despite means, driven by compulsive fear of poverty or worship of wealth. The Quran teaches balanced spending between closed-handedness and ruinous extravagance (Surah al-Isra, 17:29). Prudent budgeting and saving remain wise stewardship (REF-T-009).',
        citationIds: ['REF-Q-001', 'REF-T-009', 'REF-T-010'],
      },
      {
        key: 'psychology',
        headingAr: 'جذور القلق المالي والخوف من الندرة (P)',
        headingEn: 'Roots in Scarcity Anxiety (P)',
        epistemicTag: 'P',
        bodyAr:
          'تشير النظرة المعرفية والتاريخية للنفس (REF-P-003، REF-E-001) إلى أن التقتير المفرط أحيانًا ما يختزن خبرة طفولة من الفقر الشديد أو عدم الأمان الاقتصادي، حيث يتحول الرقم في الحساب إلى بديل نفسي عن الطمأنينة؛ لذا لا يُعالَج باللوم فقط بل بتحليل مخاوف الأمان والتدرب المتدرج على الكرم المعقول.',
        bodyEn:
          'Cognitive and attachment-informed insights (REF-P-003, REF-E-001) recognize that extreme hoarding sometimes reflects early scarcity or economic trauma where account balances substitute for safety—requiring compassionate reflection alongside gradual generosity.',
        citationIds: ['REF-P-003', 'REF-E-001'],
      },
      {
        key: 'compass',
        headingAr: 'الزهد والكرم الواقعي (I)',
        headingEn: 'Zuhd & Realistic Generosity (I)',
        epistemicTag: 'I',
        bodyAr:
          'الكرم لا يُقاس بحرمان أسرتك لأجل استعراض اجتماعي، بل بالبدء بالنفقة الكريمة على الأهل ثم أداء الحقوق والصدقة بانتظام يبعث السكينة في الصدر ويحرر القلب من عبودية التخزين.',
        bodyEn:
          'True generosity begins with warm provision for one’s household and steady, sustainable giving—freeing the heart from hoarding without reckless display.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل رفض الإنفاق على الكماليات أو المظاهر يُعد بخلًا؟', a: 'لا؛ الحكمة والزهد يشملان ترشيد الاستهلاك ورفض التبذير مع التوسعة الطيبة في الحاجات الحقيقية.' },
    ],
    faqsEn: [
      { q: 'Is saying no to wasteful luxury purchases stinginess?', a: 'No. Wise stewardship rejects ostentatious waste while ensuring fair, comfortable fulfillment of real needs.' },
    ],
    misconceptionsAr: [
      'وصف الإنسان المنظم ماليًا أو المدّخر للحالات الطارئة بأنه بخيل.',
      'تبرير التقتير القاسي على الزوجة والأبناء باسم «الزهد».',
    ],
    misconceptionsEn: [
      'Calling disciplined savers stingy.',
      'Justifying harsh deprivation of dependents in the name of zuhd.',
    ],
    refIds: ['REF-Q-001', 'REF-T-009', 'REF-T-010', 'REF-P-003', 'REF-E-001', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A09': {
    articleId: 'M02.B03.C01.S01.A09',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-011', 'WRK-013', 'WRK-018'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يوضح الفرق الدقيق بين الشحّ (حالة قلبية أعمق) والبخل (سلوك في المنع).',
    editorialNoteEn: 'Phase 8 authoring clarifying covetousness (shuhh) as a deeper inner greed compared to behavioral stinginess (bukhl).',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة اللغوية والشرعية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة لغوية وشرعية بشرية للفروق بين الشح والبخل'],
    openVerificationItemsEn: ['Human linguistic and Sharia review of shuhh vs. bukhl'],
    sections: [
      {
        key: 'lexical',
        headingAr: 'تعريف الشحّ وخطره الاجتماعي (Q/T)',
        headingEn: 'Defining Covetousness (Shuhh) & Its Social Cost (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'الشحّ أشدّ وأعمّ من البخل (REF-T-010، REF-T-011)؛ فالبخل منعٌ لما في يدك، أما الشحّ فهو شدة حرص النفس على ما عندك وعلى ما في أيدي الناس أيضًا مع ضيق الصدر عن البذل والإنصاف. ولذلك جعل القرآن الوقاية منه شرطًا للفلاح: ﴿وَمَن يُوقَ شُحَّ نَفْسِهِ فَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ﴾ (سورة الحشر: 9؛ وسورة التغابن: 16).',
        bodyEn:
          'Lexically (REF-T-010, REF-T-011), shuhh runs deeper than bukhl: stinginess withholds what one possesses, while covetousness (shuhh) pairs tight-fistedness with craving what belongs to others. The Quran ties real flourishing directly to protection from one’s own shuhh (Surah al-Hashr, 59:9; al-Taghabun, 64:16).',
        citationIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011'],
      },
      {
        key: 'forms',
        headingAr: 'صور الشحّ غير المالية (T/P)',
        headingEn: 'Non-Financial Forms of Shuhh (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'لا يقتصر الشحّ على المال، كما يُفهم من تحليل ابن الجوزي (REF-T-015)؛ بل قد يكون شحًا بالاعتراف بفضل الآخرين، أو بالوقت والحنان داخل الأسرة، أو بالمعلومة المفيدة في بيئة العمل، مما يصنع ثقافة احتكار وتنافس مدمّر يستنزف الأمان الجماعي (REF-P-003).',
        bodyEn:
          'As Ibn al-Jawzi’s insights suggest (REF-T-015), shuhh extends beyond money: hoarding credit, affection, mentoring, or helpful knowledge breeds toxic scarcity and erodes collective trust (REF-P-003).',
        citationIds: ['REF-T-015', 'REF-P-003'],
      },
      {
        key: 'compass',
        headingAr: 'الكرم بالمودة والاعتراف والعلم (I)',
        headingEn: 'Generosity of Credit, Care & Knowledge (I)',
        epistemicTag: 'I',
        bodyAr:
          'الوقاية من الشحّ تبدأ بتدريب يومي لطيف: أن تُعطي المال الواجب والصدقة، وأن تُسخي بالكلمة الطيبة والشكر الصادق والاعتراف بنجاح زملائك، وأن تؤمن بأن رزق الله أوسع من معادلة الصفر.',
        bodyEn:
          'Daily practice dismantles shuhh: give fairly, share credit warmly, mentor generously, and let go of zero-sum fear.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'ما أبسط اختبار عملي لمعرفة هل أقع في الشحّ؟', a: 'انظر كيف تستجيب حين يحتاج شخص حقًا معلومةً أو اعترافًا بجهده أو قسطًا من وقتك وأنت قادر: هل تضيق صدرًا بلا سبب؟' },
    ],
    faqsEn: [
      { q: 'What is a simple self-check for shuhh?', a: 'Notice how you react when someone reasonably asks for credit, helpful knowledge, or fair support you can easily offer.' },
    ],
    misconceptionsAr: [
      'حصر الشحّ في المال فقط دون شحّ العاطفة والاعتراف والإنصاف.',
      'تفسير التنافس الاحتكاري في العمل بأنه ذكاء مهني لا آفة أخلاقية.',
    ],
    misconceptionsEn: [
      'Limiting shuhh to money while ignoring withheld kindness or credit.',
      'Praising hoarding behavior at work as smart strategy.',
    ],
    refIds: ['REF-Q-001', 'REF-T-010', 'REF-T-011', 'REF-T-015', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A10': {
    articleId: 'M02.B03.C01.S01.A10',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-014', 'WRK-019', 'WRK-034'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يربط الغفلة الشرعية بتشتت الانتباه الرقمي مع التمييز عن اضطرابات الانتباه السريرية.',
    editorialNoteEn: 'Phase 8 authoring connecting spiritual heedlessness (ghafla) with digital distraction while separating clinical attention disorders.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة سريرية وشرعية للتفريق بين الغفلة واضطرابات الانتباه/الإرهاق'],
    openVerificationItemsEn: ['Human clinical and Sharia review distinguishing ghafla from ADHD/burnout'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'الغفلة: الانشغال عن الغاية الكبرى (Q/T)',
        headingEn: 'Heedlessness: Losing Sight of Ultimate Purpose (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'الغفلة في المصطلح القرآني والتراثي هي استغراق الإنسان في عاجل اليومي وتفاصيله حتى ينسى مآل عمله وحق الله وحقوق من حوله: ﴿اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِي غَفْلَةٍ مُّعْرِضُونَ﴾ (سورة الأنبياء: 1). ويبيّن ابن الجوزي في «صيد الخاطر» (REF-T-016) وابن القيم في «إغاثة اللهفان» (REF-T-007) أن الغفلة ليست جهلًا بالمعلومات، بل غياب الحضور القلبي والاستغراق الآلي في الروتين.',
        bodyEn:
          'Heedlessness (ghafla) is becoming so absorbed in surface routines that ultimate meaning, accountability, and duties fade from awareness (Surah al-Anbiya, 21:1). Ibn al-Jawzi (REF-T-016) and Ibn al-Qayyim (REF-T-007) emphasize that ghafla is rarely ignorance of facts—it is autopilot living.',
        citationIds: ['REF-Q-001', 'REF-T-007', 'REF-T-016'],
      },
      {
        key: 'modern_clinical',
        headingAr: 'تشتت الانتباه الرقمي مقابل الاضطراب السريري (P)',
        headingEn: 'Digital Distraction vs. Clinical Attention Conditions (P)',
        epistemicTag: 'P',
        bodyAr:
          'توضح أبحاث علم النفس المعرفي (REF-P-004، REF-P-005) أن المنصات المصممة لاختطاف الانتباه تُبقي العقل في حلقة تنقل سريع تضعف التأمل العميق والسكينة. غير أننا نفرّق بصرامة علمية ورحمة بين «الغفلة» الاختيارية التي تُعالج بإعادة ترتيب الأولويات، وبين «الشرود الناتج عن قلة النوم أو الإرهاق أو اضطراب فرط الحركة وتشتت الانتباه ADHD» (REF-P-001)؛ فهذه حالات جسدية أو عصبية نمائية لا تُعاب أخلاقيًا ولا تُسمّى غفلة.',
        bodyEn:
          'Cognitive science (REF-P-004, REF-P-005) documents how attention-capturing feeds erode deep reflection and calm. Crucially, Zahed separates voluntary heedlessness from sleep deprivation, burnout, or neurodevelopmental conditions such as ADHD (REF-P-001)—which are medical/cognitive realities, never moral failures.',
        citationIds: ['REF-P-001', 'REF-P-004', 'REF-P-005'],
      },
      {
        key: 'practice',
        headingAr: 'استعادة الحضور والانتباه (I)',
        headingEn: 'Reclaiming Calm Presence (I)',
        epistemicTag: 'I',
        bodyAr:
          'يُعالج الفتور اليومي بجرعات صغيرة من الحضور: أوقات هادئة بلا شاشات، ومراجعة صلاةٍ واحدة بتركيز حقيقي، ولحظة صمت قبل النوم للسؤال: أين صُرف وقتي اليوم؟ هذا هو الزهد المعاصر في زمن الضجيج.',
        bodyEn:
          'Small daily anchors break autopilot: screen-free quiet intervals, one unhurried mindful prayer, and a gentle evening pause asking where your attention went.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل ضعف التركيز في العمل أو الصلاة يعني دائمًا أنني غافل ومقصّر دينيًا؟', a: 'لا؛ قلة النوم والتوتر والإنهاك والاضطرابات الطبية كلها تؤثر مباشرة على الانتباه ويجب فحصها برحمة وواقعية.' },
    ],
    faqsEn: [
      { q: 'Does struggling to concentrate always mean spiritual heedlessness?', a: 'No. Poor sleep, chronic stress, exhaustion, and medical conditions directly affect attention and deserve compassionate practical care.' },
    ],
    misconceptionsAr: [
      'إطلاق حكم «الغفلة» على المصابين بـ ADHD أو الإرهاق العصبي المزمن.',
      'تفسير اليقظة الدائمة بأنها حظر كامل للترفيه والاستراحة المباحة.',
    ],
    misconceptionsEn: [
      'Labeling ADHD or severe burnout as spiritual heedlessness.',
      'Assuming wakefulness forbids healthy rest and wholesome recreation.',
    ],
    refIds: ['REF-Q-001', 'REF-T-007', 'REF-T-016', 'REF-P-001', 'REF-P-004', 'REF-P-005', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A11': {
    articleId: 'M02.B03.C01.S01.A11',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-014', 'WRK-030', 'WRK-039', 'WRK-040'],
    editorialNoteAr: 'تأليف موسوعي بالغ الحساسية ضمن المرحلة الثامنة (M02.B03) يحمي مرضى الاكتئاب وتبلّد المشاعر الناتج عن الصدمة من وصمة «قسوة القلب».',
    editorialNoteEn: 'High-sensitivity Phase 8 entry protecting people experiencing depression or trauma-related emotional numbing from being labeled "hard-hearted."',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والسريرية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human Sharia and clinical reviews not started yet.',
    openVerificationItemsAr: ['مراجعة سريرية متخصصة وشرعية لتمييز التبلّد الصدمي والاكتئابي عن القسوة الأخلاقية'],
    openVerificationItemsEn: ['Specialist clinical and Sharia review of trauma/depression numbing vs. moral callousness'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'تعريف قسوة القلب الشرعي والأخلاقي (Q/T)',
        headingEn: 'Defining Moral Hardness of Heart (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'قسوة القلب في السياق القرآني والتراثي (REF-T-007) هي جمود الإحساس الأخلاقي أمام الحق والظلم وآلام الناس، والاستمرار المتعمّد في الإيذاء أو الإعراض عن التذكير: ﴿ثُمَّ قَسَتْ قُلُوبُكُم مِّن بَعْدِ ذَٰلِكَ فَهِيَ كَالْحِجَارَةِ أَوْ أَشَدُّ قَسْوَةً﴾ (سورة البقرة: 74). وهي تتناقض جوهريًا مع ركيزة الرحمة والكرامة الإنسانية (CMP-01، CMP-03، DIG-01).',
        bodyEn:
          'Hardness of heart (qaswa) in Quranic usage describes moral callousness—persisting in harm and ignoring truth or human suffering (Surah al-Baqarah, 2:74; REF-T-007). It stands directly opposed to mercy and human dignity (CMP-01, CMP-03, DIG-01).',
        citationIds: ['REF-Q-001', 'REF-T-007'],
      },
      {
        key: 'critical_distinction',
        headingAr: 'حاجز أمان حاسم: التبلّد الاكتئابي والصدمي ليس «قسوة قلب» (P/E)',
        headingEn: 'Critical Safety Distinction: Emotional Numbing Is Not Hardness of Heart (P/E)',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد المراجع الطبية العالمية (DSM-5-TR / REF-P-001، ICD-11 / REF-P-002، وتوجيهات السلامة الصحية REF-E-002) أن فقدان القدرة على البكاء أو الشعور بالحزن أو الفرح، أو خدر المشاعر المفاجئ، عرضٌ سريري شائع جدًا في «الاكتئاب» و«اضطراب ما بعد الصدمة» و«الإنهاك العاطفي» وبعض الأدوية النفسية. إن اتهام المريض المتألم بأنه «قاسي القلب وبعيد عن الله» ظلمٌ جسيم (DIG-06) يزيد الخزي وخطر اليأس ويؤخر طلب العلاج، وهو مرفوض قاطعًا في منهج الزاهد.',
        bodyEn:
          'International clinical manuals (DSM-5-TR, REF-P-001; ICD-11, REF-P-002; WHO/IASP framing, REF-E-002) confirm that emotional numbness, inability to cry, or flattened feeling are common symptoms of depression, trauma/PTSD, severe burnout, or certain medications. Accusing a suffering person of "hard-heartedness" is a serious injustice (DIG-06) that deepens shame and delays care.',
        citationIds: ['REF-P-001', 'REF-P-002', 'REF-E-002', 'REF-P-003'],
      },
      {
        key: 'remedy',
        headingAr: 'تليين القلب بالرحمة العملية وطلب المساعدة (I)',
        headingEn: 'Softening Hearts Through Practical Mercy & Care (I)',
        epistemicTag: 'I',
        bodyAr:
          'تُعالَج القسوة الأخلاقية بالرحمة العملية: الإصغاء للمظلوم، جبر الخواطر، الإحسان للضعفاء، والاعتراف بالأخطاء، مع التوصية الصريحة بمراجعة مختص نفسي أو طبيب مرخص كلما كان التبلّد مصحوبًا بألم نفسي أو أرق أو يأس أو أعراض صدمة.',
        bodyEn:
          'Moral callousness softens through concrete mercy: listening to the vulnerable, repairing harm, and humble accountability. Whenever numbness comes with persistent distress, insomnia, trauma, or hopelessness, seeking licensed clinical evaluation is an act of wisdom and mercy.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'أصبحت لا أبكي عند الموعظة وأشعر بخدر داخلي رغم رغبتي في الخير؛ هل قسا قلبي؟', a: 'على الأرجح لا؛ خوفك على قلبك علامة حياة لا قسوة. كما أن الخدر العاطفي كثيرًا ما ينتج عن الإرهاق الشديد أو الاكتئاب أو الصدمة، ويستحق فحصًا طبيًا نفسيًا مطمئنًا.' },
    ],
    faqsEn: [
      { q: 'I feel emotionally numb and cannot cry even though I want to be good—is my heart hard?', a: 'Very likely not. Caring that you feel numb signals conscience, and numbness itself commonly reflects exhaustion, depression, or trauma deserving compassionate clinical evaluation.' },
    ],
    misconceptionsAr: [
      'ربط عدم البكاء أو تبلّد الاكتئاب بـ«قسوة القلب» وقلة الإيمان.',
      'تفسير القسوة بأنها سمة «رجولة وفروسية» بينما الفروسية قائمة على الرحمة (CMP-06).',
    ],
    misconceptionsEn: [
      'Equating depressive or trauma-related emotional numbing with moral hard-heartedness.',
      'Confusing cruelty with strength or chivalry, which is rooted in mercy (CMP-06).',
    ],
    refIds: ['REF-Q-001', 'REF-T-007', 'REF-P-001', 'REF-P-002', 'REF-P-003', 'REF-E-002', 'REF-I-001'],
  },

  'M02.B03.C01.S01.A12': {
    articleId: 'M02.B03.C01.S01.A12',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-012', 'WRK-015', 'WRK-029'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B03) يربط مرض التعلق بالدنيا بمفهوم الزهد التحرري (ZUH-01/05/06).',
    editorialNoteEn: 'Phase 8 authoring connecting excessive worldly attachment to Zahed’s liberating zuhd framework (ZUH-01/05/06).',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لتفكيك ثنائية «إما الزهد المتقشف أو التكالب»'],
    openVerificationItemsEn: ['Human review breaking false binary between ascetic withdrawal and greed'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'التعلق المفرط بالدنيا: حين تصبح الوسيلة معبودًا (Q/T)',
        headingEn: 'Excessive Worldly Attachment: Means Becoming Idols (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'لا يذم القرآن المال ولا الزينة ولا العمارة في ذاتها، وإنما يذم الهوس الذي يستغرق القلب حتى ينسى الآخرة والقيم: ﴿أَلْهَاكُمُ التَّكَاثُرُ﴾ (سورة التكاثر: 1). ويوضح ابن القيم (REF-T-008) والغزالي (REF-T-005، مع التحفظ الحديثي) أن التعلق المرضي يحدث حين يُعرّف الإنسان قيمته كاملة بما يملك أو بما يقوله الناس عنه، فيفقد سكينته عند أول خسارة مالية أو تراجع في المكانة.',
        bodyEn:
          'The Quran does not condemn lawful livelihood or beauty, but obsessive rivalry that swallows purpose (Surah al-Takathur, 102:1). Ibn al-Qayyim (REF-T-008) and al-Ghazali (REF-T-005) explain that unhealthy attachment occurs when personal worth depends entirely on possessions or status, leaving peace hostage to loss.',
        citationIds: ['REF-Q-001', 'REF-T-005', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'الثروة والرضا النفسي وحدود السباق الاستهلاكي (P)',
        headingEn: 'Wealth, Well-Being & the Hedonic Treadmill (P)',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد أدبيات الدافعية والرفاه النفسي (REF-P-015، REF-P-006) أن المال ضروري لرفع الفقر والأمان، لكن بعد كفاية الحاجات الأساسية يضعف أثره على السعادة المستدامة إذا خلا الإنسان من المعنى والعلاقات الطيبة؛ وتؤدي حلقة التكيف اللذي (Hedonic treadmill) بالمرء إلى مطاردة مزيد لا يشبعه أبدًا.',
        bodyEn:
          'Motivation and well-being literature (REF-P-015, REF-P-006) distinguishes essential security from endless accumulation: once basic safety is met, chasing status or luxury without meaning and warm relationships triggers diminishing returns and chronic restlessness.',
        citationIds: ['REF-P-015', 'REF-P-006'],
      },
      {
        key: 'compass',
        headingAr: 'الزهد التحرري: الدنيا في اليد لا في القلب (I)',
        headingEn: 'Liberating Zuhd: In the Hand, Not the Heart (I)',
        epistemicTag: 'I',
        bodyAr:
          'يرى الزاهد أن الزهد (ZUH-01، ZUH-05، ZUH-06) ليس الفقر ولا كراهية النجاح، بل التحرر الداخلي: أن تعمل وتتقن وتكتسب بالحلال وتعمّر الأرض، وفي الوقت نفسه تستطيع أن تنام هادئًا دون خوف الذل أو التنازل عن مبادئك لأجل صفقة أو منصب (راجع M09.B02.C01.S01.A01).',
        bodyEn:
          'Zahed defines zuhd (ZUH-01/05/06) not as poverty or rejecting excellence, but inner freedom: work skillfully and build lawfully while remaining unwilling to trade integrity or dignity for status or profit (see M09.B02.C01.S01.A01).',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل الغنى والطموح المهني يتعارضان مع سلامة القلب؟', a: 'لا؛ المعيار هو موضع الدنيا من قلبك: هل تملكها لتنفع بها وتصون كرامتك أم تملكك فتجعلك تظلم أو تقلق بلا انقطاع؟' },
    ],
    faqsEn: [
      { q: 'Do wealth and career ambition conflict with a healthy heart?', a: 'No. The test is inner sovereignty: do you steward resources with integrity, or do possessions dictate your ethics and peace?' },
    ],
    misconceptionsAr: [
      'اعتبار الكسل أو الرضا بالفقر المؤذي دليلًا على الزهد.',
      'ربط القيمة الإنسانية بحجم الثروة أو عدد المتابعين.',
    ],
    misconceptionsEn: [
      'Equating laziness or avoidable hardship with zuhd.',
      'Measuring human dignity by net worth or online following.',
    ],
    refIds: ['REF-Q-001', 'REF-T-005', 'REF-T-008', 'REF-P-015', 'REF-P-006', 'REF-I-001'],
  },

  'M02.B03.C02.S01.A01': {
    articleId: 'M02.B03.C02.S01.A01',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-016', 'WRK-017'],
    editorialNoteAr: 'مدخل تطبيقي ختامي للكتاب الثالث (M02.B03) يجمع بين عمارة الأرض والصلة بالله في معادلة نفسية متزنة.',
    editorialNoteEn: 'Concluding applied chapter for Book M02.B03 integrating worldly stewardship and spiritual devotion for heart health.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وتربوية بشرية لنموذج التوازن اليومي'],
    openVerificationItemsEn: ['Human Sharia and educational review of the daily balance model'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'المعادلة القرآنية والنبوية للتوازن (Q/S)',
        headingEn: 'The Quranic & Prophetic Balance Equation (Q/S)',
        epistemicTag: 'Q',
        bodyAr:
          'تُختزل صحة القلب في التوازن العملي بين الدنيا والآخرة: ﴿وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ ۖ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا﴾ (سورة القصص: 77)، كما أقرّ النبي صلى الله عليه وسلم نصيحة سلمان الفارسي لأبي الدرداء في توزيع الحقوق بين الله والنفس والأهل بقوله: «صَدَقَ سَلْمَانُ» (صحيح البخاري #1968).',
        bodyEn:
          'Heart health rests on active balance: seeking the hereafter through what God grants without neglecting one’s rightful share of this world (Surah al-Qasas, 28:77), echoed in the Prophet’s endorsement of Salman’s counsel to honor duties toward God, body/soul, and family (Sahih al-Bukhari #1968).',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'integration',
        headingAr: 'كيف يخدم الإتقان الدنيوي صحة النفس والدين؟ (T/P)',
        headingEn: 'How Worldly Stewardship Supports Spiritual & Mental Health (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'يبرز الشاطبي (REF-T-009) وابن خلدون (REF-T-014) أن قيام الدين والمجتمع يتطلب عمارةً وأعمالًا وصناعات عادلة؛ فالإحسان في العمل وتوفير الأمان للأسرة عبادة عملية إذا صحّت النية. وتؤكد أدبيات الدافعية (REF-P-015) أن المعنى والروتين المنتج والحضور الأسري تحمي الإنسان من الفراغ والكآبة والعزلة المدمرة، بينما التطرف في أي طرف — انعزال مدمّر أو انغماس لا يلتفت للقيم — يولّد أمراض القلوب (M02.B03.C01.S01.A12).',
        bodyEn:
          'Al-Shatibi (REF-T-009) and Ibn Khaldun (REF-T-014) show that thriving moral communities depend on honest labor and stewardship. Psychological frameworks (REF-P-015) add that meaningful routine and relational belonging buffer against emptiness and isolation. Extremes in either direction—destructive withdrawal or soulless overwork—erode heart health (M02.B03.C01.S01.A12).',
        citationIds: ['REF-T-009', 'REF-T-014', 'REF-P-015'],
      },
      {
        key: 'practice',
        headingAr: 'خريطة مراجعة أسبوعية بسيطة (I)',
        headingEn: 'A Simple Weekly Balance Check-In (I)',
        epistemicTag: 'I',
        bodyAr:
          'راجع أسبوعيًا أربعة محاور متوازنة دون كمالية مرهقة: محور الصلة بالله، محور الجسد والنوم والصحة، محور الأهل والعلاقات الطيبة، ومحور العمل النافع والعطاء (راجع M09.B02.C01.S01.A01). التوازن مرن يتغير حسب مواسم الحياة والابتلاء، وليس جدولًا جامدًا يُشعر صاحبه بالفشل.',
        bodyEn:
          'Check four flexible pillars weekly without perfectionism: devotion, body/rest/health, family/relationships, and purposeful work/giving. Healthy balance adapts across life’s seasons rather than demanding rigid perfection.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'ماذا لو غلب جانب العمل في موسم ضغط أو دراسة ثم أردتُ استعادة التوازن؟', a: 'التوازن ديناميكي لا مثالي؛ عندما تنقضي فترة الضغط، ارجع تدريجيًا لتقوية الراحة والأسرة والخلوة دون جلد ذات.' },
    ],
    faqsEn: [
      { q: 'What if work or study temporarily dominates during an intense season?', a: 'Balance is dynamic. Once the demanding season passes, gently restore rest, connection, and spiritual reflection without guilt.' },
    ],
    misconceptionsAr: [
      'اعتبار التوازن توزيعًا حرفيًا بالساعات المتساوية يوميًا وإلا شَعَرَ المرء بالذنب.',
      'الفصل المصطنع بين العمل المهني الشريف وبين طريق الآخرة.',
    ],
    misconceptionsEn: [
      'Expecting mathematically equal hours every single day.',
      'Treating honest professional work as divorced from spiritual meaning.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-009', 'REF-T-014', 'REF-P-015', 'REF-I-001'],
  },
};
