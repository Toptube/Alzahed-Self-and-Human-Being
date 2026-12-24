import { FullArticleContent } from '../types/encyclopedia';

/**
 * Phase 8 Authorship — Volume II, Book M02.B04 (منهج تزكية النفس — ALL 14 immutable IDs: C01.S01.A01–A13 + C02.S01.A01)
 * Strict epistemic separation (Q/S/T/P/E/I), zero fabricated citations or hadith numbers, zero REF-T-006 usage.
 * Human specialist reviews remain strictly NOT STARTED.
 */

export const AUTHORED_M02_B04: Record<string, FullArticleContent> = {
  'M02.B04.C01.S01.A01': {
    articleId: 'M02.B04.C01.S01.A01',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-014', 'WRK-015', 'WRK-030'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يقدم التوبة بوابةً للرحمة والتجدد لا لجلد الذات السام.',
    editorialNoteEn: 'Phase 8 authoring presenting repentance (tawbah) as a doorway to mercy and renewal, never toxic shame.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وسريرية للتمييز بين الندم البنّاء والخزي المزمن'],
    openVerificationItemsEn: ['Human Sharia and clinical review separating constructive remorse from toxic shame'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'التوبة: عودة حقيقية ومغفرة واسعة (Q/T)',
        headingEn: 'Repentance: Genuine Return & Expansive Mercy (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'التوبة في اللغة والشرع هي الرجوع الواعي من الخطأ إلى الصواب وإلى الله، وقد فتح القرآن بابها بأوسع عبارات الرجاء: ﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا﴾ (سورة الزمر: 53). ويبيّن ابن قيم الجوزية في «مدارج السالكين» (REF-T-008) أن أركانها الصادقة عملية: الإقلاع، والندم الصادق، والعزم على عدم العودة، وردّ حقوق العباد إذا تعلق الذنب بظلم الآخرين.',
        bodyEn:
          'Repentance (tawbah) means consciously turning away from harm back toward truth and God. The Quran opens this door with radical mercy: never despair of God’s mercy (Surah al-Zumar, 39:53). Ibn al-Qayyim (REF-T-008) summarizes its grounded pillars: stopping the harm, sincere remorse, resolve not to repeat it, and restoring human rights whenever others were wronged.',
        citationIds: ['REF-Q-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'بين الندم الصحي والخزي السام (P)',
        headingEn: 'Healthy Guilt vs. Toxic Shame (P)',
        epistemicTag: 'P',
        bodyAr:
          'تُفرّق المراجع النفسية المعرفية (REF-P-003، REF-P-001) بوضوح بين «الذنب البنّاء» الذي يقول «فعلتُ خطأً وأستطيع إصلاحه»، وبين «الخزي السام» الذي يقول «أنا إنسان فاسد ميؤوس مني». الخزي يُشلّ الحركة ويغذي الانتكاسة أو الاكتئاب، بينما التوبة الصحيحة تفصل قيمة الإنسان المكرَّم عن خطئه وتعيد له الأمل والمسؤولية.',
        bodyEn:
          'Cognitive psychology (REF-P-003, REF-P-001) distinguishes constructive guilt ("I did wrong and can repair it") from toxic shame ("I am broken beyond hope"). Shame paralyzes growth and fuels relapse, whereas healthy repentance separates human dignity from mistake and restores agency.',
        citationIds: ['REF-P-003', 'REF-P-001'],
      },
      {
        key: 'compass',
        headingAr: 'الانطلاق بعد الانتكاسة (I)',
        headingEn: 'Restarting After Relapse (I)',
        epistemicTag: 'I',
        bodyAr:
          'في نهج التزكية الواقعي: لو تعثر الإنسان مئة مرة، يُجدّد توبته في المرة الواحدة بعد المئة دون يأس ولا تبرير. وإذا ارتبط السلوك بعادة قهرية أو إدمان، فجمع التوبة إلى خطة سلوكية وعلاج مختص هو ذروة الصدق.',
        bodyEn:
          'Real growth expects stumbles: renew repentance sincerely without despair or excuses, and when struggling with compulsion or addiction, pair repentance with structured behavioral support and professional care.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل تُقبل التوبة إذا ضعفتُ وتكرّر مني نفس الخطأ؟', a: 'نعم، ما دامت التوبة في كل مرة صادقة بنية الإصلاح والبحث عن أسباب الانتكاسة وعلاجها لا استهتارًا بالذنب.' },
    ],
    faqsEn: [
      { q: 'Is repentance still open if I stumbled into the same mistake again?', a: 'Yes, whenever each return is sincere and paired with honest effort to address what triggers the stumble.' },
    ],
    misconceptionsAr: [
      'الظن بأن كثرة تعذيب النفس وإيذائها شرط لقبول التوبة.',
      'إغفال رد الحقوق والاعتذار عند ظلم الآخرين بحجة الاستغفار الفردي.',
    ],
    misconceptionsEn: [
      'Thinking harsh self-punishment is required for forgiveness.',
      'Ignoring apologies or restitution when others were harmed.',
    ],
    refIds: ['REF-Q-001', 'REF-T-008', 'REF-P-003', 'REF-P-001', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A02': {
    articleId: 'M02.B04.C01.S01.A02',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-005', 'WRK-015'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يرسي الإخلاص كدافع تحرري يريح النفس من التملق والخوف من نقد الناس.',
    editorialNoteEn: 'Phase 8 authoring framing sincerity (ikhlas) as inner freedom from people-pleasing and image anxiety.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لتفكيك قلق الكمال في الإخلاص'],
    openVerificationItemsEn: ['Human review addressing perfectionist anxiety around sincerity'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'حقيقة الإخلاص في القرآن والسنة (Q/S)',
        headingEn: 'Essence of Sincerity in Quran & Sunnah (Q/S)',
        epistemicTag: 'Q',
        bodyAr:
          'الإخلاص هو تصفية القصد في العبادة والعمل النافع لله وحده لا طلبًا لثناء زائف ولا خوفًا من لوم الناس: ﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾ (سورة البينة: 5)، وبالتكامل مع حديث عمر بن الخطاب: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ» (البخاري #1، مسلم #1907). كما أن الإخلاص يمنح صاحبه صدقًا في عمله الدنيوي لا يُنتج غشًا في غياب الرقيب.',
        bodyEn:
          'Sincerity (ikhlas) purifies purpose toward God rather than chasing applause or fearing gossip (Surah al-Bayyinah, 98:5; Sahih al-Bukhari #1; Sahih Muslim #1907). It anchors genuine integrity even when no one is watching.',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'psychological_freedom',
        headingAr: 'الإخلاص كحرية نفسية من «إرضاء الجميع» (T/P)',
        headingEn: 'Ikhlas as Freedom from People-Pleasing (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'يكشف الحارث المحاسبي (REF-T-001) وابن القيم (REF-T-008) أن القلق المزمن من نظرة الناس يستعبد القلب؛ فالمخلص يرتاح نفسيًا لأن مرجعيته واحدة عادلة لا تتقلب حسب مزاج الجمهور. وفي الأدبيات النفسية المعاصرة (REF-P-016، REF-P-003)، يتقاطع هذا مع «الأصالة الداخلية» (authenticity) وتقليل السعي القهري للاستحسان الخارجي (approval-seeking) دون إنكار الحاجة الفطرية للمودة والتقدير الصحي.',
        bodyEn:
          'Al-Muhasibi (REF-T-001) and Ibn al-Qayyim (REF-T-008) observe that living for crowd approval enslaves the heart. Modern psychology (REF-P-016, REF-P-003) highlights parallel benefits in authenticity and reduced approval-seeking, while honoring natural needs for warm respect.',
        citationIds: ['REF-T-001', 'REF-T-008', 'REF-P-016', 'REF-P-003'],
      },
      {
        key: 'practice',
        headingAr: 'تحرير الإخلاص من الكمالية الوسواسية (I)',
        headingEn: 'Freeing Sincerity from Perfectionism (I)',
        epistemicTag: 'I',
        bodyAr:
          'لا يشترط الإخلاص غياب كل خاطر بشري؛ بل يكفي أن تجاهد لإبقاء وجهتك لله، وتعمل عملك بإتقان حتى حين لا يصفق لك أحد. فالإخلاص رحلة إصلاح متدرجة لا امتحانًا واحدًا يُلقي الخائف خارج الحلبة.',
        bodyEn:
          'Sincerity does not demand zero passing human thoughts—it means steadily orienting your effort toward God and working honestly even without applause.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل أخذ أجر مالي مقابل التدريس أو العمل الخيري المؤسسي ينافي الإخلاص؟', a: 'لا؛ ما دام العمل مشروعًا وأُدي بأمانة وإتقان، فالأجر حق مشروع لا يُلغي نية النفع والإصلاح.' },
    ],
    faqsEn: [
      { q: 'Does earning a fair salary for teaching or nonprofit work contradict sincerity?', a: 'No. Fair compensation sustains honest, dedicated service and never cancels sincere intention.' },
    ],
    misconceptionsAr: [
      'اعتقاد أن الإخلاص يعني اشتراط عدم وجود أي راحة نفسية أو تقدير بشري مصاحب.',
      'التشكيك المستمر في صلاح كل عمل خيري بدعوى «لم أصل للإخلاص الكامل».',
    ],
    misconceptionsEn: [
      'Assuming sincerity forbids receiving fair pay or respectful appreciation.',
      'Abandoning good work because perfection feels unattainable.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008', 'REF-P-016', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A03': {
    articleId: 'M02.B04.C01.S01.A03',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-015', 'WRK-034'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يقدم المراقبة كحضور قلبي مطمئن لا كتفتيش بوليسي مرهق.',
    editorialNoteEn: 'Phase 8 authoring framing muraqaba as reassuring mindful presence rather than hypervigilant policing.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والسريرية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة سريرية وشرعية لضابط الوقاية من فرط المراقبة الوسواسية'],
    openVerificationItemsEn: ['Human clinical and Sharia review of hypervigilance/OCD safeguards'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'المراقبة: وعي دائم بمعية الله الرحيمة (Q/T)',
        headingEn: 'Muraqaba: Steady Awareness of God’s Merciful Presence (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'المراقبة هي استحضار علم الله بك ورعايته لقلبك وعملك في السر والعلن: ﴿وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ﴾ (سورة الحديد: 4)، وهي روح الإحسان التربوي. ويؤصلها ابن القيم في «مدارج السالكين» (REF-T-008) والمحاسبي (REF-T-001) على أنها حارس يمنعك من الظلم والغش حين يغيب رقيب البشر، وتملؤك أنسًا حين يطول عليك طريق الصدق.',
        bodyEn:
          'Muraqaba is steady awareness that God sees and knows you everywhere (Surah al-Hadid, 57:4). Ibn al-Qayyim (REF-T-008) and al-Muhasibi (REF-T-001) frame it as both ethical guardian when unwatched and quiet reassurance during hard journeys.',
        citationIds: ['REF-Q-001', 'REF-T-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'المراقبة مقابل فرط اليقظة والقلق (P)',
        headingEn: 'Mindful Vigilance vs. Anxious Hypervigilance (P)',
        epistemicTag: 'P',
        bodyAr:
          'في علم النفس المعرفي (REF-P-004، REF-P-003)، يُفرَّق بين «الانتباه اليقظ الهادئ» الذي يلاحظ الفكرة والانفعال دون ذعر، وبين «فرط المراقبة» الذي يتعقّب كل خاطر عابر أو خطأ صغير بخوف منهك. المراقبة الإيمانية الصحيحة تستصحب رحمة الله وعفوه؛ فإن تحولت إلى رعب يومي أو تكرار قهري للفحص (REF-P-001) وجب التهدئة ومراجعة مختص.',
        bodyEn:
          'Cognitive psychology (REF-P-004, REF-P-003) distinguishes calm mindful awareness from anxious hypervigilance. Healthy muraqaba holds God’s mercy alongside accountability; if monitoring turns into chronic panic or compulsive checking (REF-P-001), step back and seek clinical support.',
        citationIds: ['REF-P-001', 'REF-P-003', 'REF-P-004'],
      },
      {
        key: 'practice',
        headingAr: 'ثلاث لحظات عملية للمراقبة اليومية (I)',
        headingEn: 'Three Calm Daily Checkpoints (I)',
        epistemicTag: 'I',
        bodyAr:
          'يمكن ممارسة المراقبة ببساطة قبل ثلاث محطات: قبل كتابة تعليق أو رد في لحظة غضب، قبل توقيع أو تعامل مالي، وعند بداية الصلاة. هذا يكفي لبناء ضمير حيّ دون إجهاد.',
        bodyEn:
          'Practice gently at three daily gates: before replying in anger, before financial or promise commitments, and as you enter prayer.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'أشعر بتعب نفسي شديد لأنني أراقب كل حركة وكلمة؛ هل هذا مطلوب؟', a: 'لا. المراقبة المطلوبة هادئة تتعلق بالعدل والصدق والحدود الكبرى لا بتعقب الأنفاس والوساوس.' },
    ],
    faqsEn: [
      { q: 'I feel exhausted policing every tiny thought—is that expected?', a: 'No. Healthy muraqaba focuses calmly on major ethics and honesty, never exhausting micromanagement of thoughts.' },
    ],
    misconceptionsAr: [
      'تصوير المراقبة على أنها شعور دائم بأنك تحت كاميرا عقابية مترصدة.',
      'تأصيل القلق والوسواس القهري باعتبارهما «ورعًا ومراقبة».',
    ],
    misconceptionsEn: [
      'Framing muraqaba solely as terror of surveillance rather than loving awareness.',
      'Praising anxious hypervigilance or OCD rituals as heightened piety.',
    ],
    refIds: ['REF-Q-001', 'REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-003', 'REF-P-004', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A04': {
    articleId: 'M02.B04.C01.S01.A04',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-012', 'WRK-030'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يحوّل المحاسبة إلى مراجعة عادلة للذات لا محاكمة قاسية.',
    editorialNoteEn: 'Phase 8 authoring framing muhasaba as fair, growth-oriented self-review rather than harsh self-prosecution.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وسريرية للتمييز بين المحاسبة وجلد الذات'],
    openVerificationItemsEn: ['Human review separating accountability from harsh self-blame'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'تأصيل المحاسبة ومعيار العدل مع النفس (Q/T)',
        headingEn: 'Scriptural Roots & Fairness Toward Oneself (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'تستند المحاسبة إلى التبصر في العمل والمآل: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ﴾ (سورة الحشر: 18). وأرسى الحارث المحاسبي (REF-T-001) والغزالي (REF-T-005، مع التحذير الحديثي) منهجًا يقوم على مراجعة اليوم لا لاكتشاف العيوب فقط، بل لشكر الخير المثبت وتصحيح الخطأ برفق وحكمة.',
        bodyEn:
          'Self-accountability (muhasaba) rests on looking ahead thoughtfully at what we put forward (Surah al-Hashr, 59:18). Al-Muhasibi (REF-T-001) and al-Ghazali (REF-T-005) framed daily review as balanced: appreciating steady good while calmly correcting mistakes.',
        citationIds: ['REF-Q-001', 'REF-T-001', 'REF-T-005'],
      },
      {
        key: 'modern',
        headingAr: 'المحاسبة مقارنة بالتفكير التأملي والتشويهات المعرفية (P)',
        headingEn: 'Muhasaba vs. Reflective Review & Cognitive Distortions (P)',
        epistemicTag: 'P',
        bodyAr:
          'يُنبّه العلاج المعرفي (REF-P-003) إلى أن المراجعة غير المنضبطة تنزلق سريعًا إلى «التفكير بالكل أو لا شيء» أو «تضخيم السقطات» أو «لوم الذات الشامل». أما المحاسبة العادلة فتشبه مراجعة علمية هادئة (REF-P-006): ما الذي نفع ونجح اليوم؟ ما الخطأ المحدد الذي يحتاج تعديلًا؟ وما الخطوة الصغيرة الواضحة غدًا؟',
        bodyEn:
          'Cognitive therapy (REF-P-003) warns that unguarded self-scrutiny slips into all-or-nothing thinking and self-condemnation. Healthy muhasaba resembles calm reflective assessment: what worked today, what specific habit needs adjusting, and what single small step improves tomorrow?',
        citationIds: ['REF-P-003', 'REF-P-006'],
      },
      {
        key: 'practice',
        headingAr: 'نموذج الخمس دقائق المسائية (I)',
        headingEn: 'A Five-Minute Evening Review (I)',
        epistemicTag: 'I',
        bodyAr:
          'خصّص خمس دقائق فقط قبل النوم: دوّن أمرًا واحدًا تشكر الله عليه، وموقفًا أحسنت فيه، وخطأً واحدًا تعتزم إصلاحه أو الاعتذار عنه، ثم نمْ مطمئنًا وتوقف عن المحاكمة الليلية.',
        bodyEn:
          'Keep it to five minutes before sleep: name one blessing to thank God for, one moment you handled well, and one concrete repair for tomorrow—then rest peacefully.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل ذكر إيجابياتي أثناء المحاسبة يُعد غرورًا؟', a: 'لا؛ الاعتراف بالخير فضل من الله يبني التوازن النفسي ويمنع اليأس الذي يدفع لترك التزكية كلها.' },
    ],
    faqsEn: [
      { q: 'Is noticing what went well during self-review arrogant?', a: 'No. Recognizing God’s help in steady progress keeps review honest and prevents discouraging burnout.' },
    ],
    misconceptionsAr: [
      'قصر المحاسبة على قائمة العيوب والشتائم الداخلية.',
      'تأجيل النوم بسبب اجترار أحداث اليوم بدعوى «محاسبة النفس».',
    ],
    misconceptionsEn: [
      'Turning self-review into a catalog of insults and flaws.',
      'Losing sleep to rumination and calling it muhasaba.',
    ],
    refIds: ['REF-Q-001', 'REF-T-001', 'REF-T-005', 'REF-P-003', 'REF-P-006', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A05': {
    articleId: 'M02.B04.C01.S01.A05',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-008', 'WRK-015', 'WRK-031'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يحرر المجاهدة من فكرة الحرب المدمرة مع الجسد نحو التهذيب المتدرج المستدام.',
    editorialNoteEn: 'Phase 8 authoring framing mujahada as sustainable self-discipline rather than self-destructive harshness.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لحدود المجاهدة وتنظيم العادات'],
    openVerificationItemsEn: ['Human review of sustainable self-discipline and habit change'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'المجاهدة وبناء الإرادة (Q/T)',
        headingEn: 'Mujahada & Building Moral Discipline (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'المجاهدة هي الجهد المستمر الهادئ لضبط النفس عن الأذى وتعويدها على الحق والإحسان، وتفتح أبواب الهداية العملية: ﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾ (سورة العنكبوت: 69). ويؤكد ابن مسكويه (REF-T-003) وابن القيم (REF-T-008) أن الأخلاق تُكتسب بالتمرين المتدرج والمثابرة لا بالتمني العابر.',
        bodyEn:
          'Mujahada is steady, patient effort guiding the self away from harm and toward integrity (Surah al-Ankabut, 29:69). Both Ibn Miskawayh (REF-T-003) and Ibn al-Qayyim (REF-T-008) stress that character grows through gradual practice rather than fleeting wishes.',
        citationIds: ['REF-Q-001', 'REF-T-003', 'REF-T-008'],
      },
      {
        key: 'modern',
        headingAr: 'تنظيم الذات وتصميم البيئة والعادات (P)',
        headingEn: 'Self-Regulation, Environment & Habit Design (P)',
        epistemicTag: 'P',
        bodyAr:
          'تُثبت أبحاث باندورا في الكفاءة الذاتية (REF-P-017) ومبادئ علم النفس المعرفي (REF-P-004) أن قوة الإرادة البشرية محدودة وتضعف عند الجوع والإرهاق والضغط؛ لذلك فإن «المجاهدة الذكية» تعتمد على تهيئة البيئة وتصغير الخطوات وتثبيت العادات أكثر من اعتمادها على استنزاف الأعصاب في مقاومة الإغراء المباشر كل لحظة.',
        bodyEn:
          'Research on self-regulation (REF-P-017, REF-P-004) demonstrates that willpower depletes under hunger, fatigue, and overload. Wise mujahada shapes environments, breaks goals into small steps, and builds sustainable routines instead of relying on exhausting sheer grit.',
        citationIds: ['REF-P-017', 'REF-P-004'],
      },
      {
        key: 'compass',
        headingAr: 'الرفق بالبدن وقانون القليل الدائم (I)',
        headingEn: 'Kindness to the Body & Steady Consistency (I)',
        epistemicTag: 'I',
        bodyAr:
          'لا تُعالج العادة السيئة بالقسوة أو الحرمان المفاجئ الذي يُفجّر الانتكاسة، بل بالتدرج الرحيم الذي يبقي على النوم والطعام والصحة، مع التوقف وطلب المساندة إذا صار الانفلات إدمانًا خارج قدرة الجهد الفردي وحده.',
        bodyEn:
          'Sustainable discipline respects sleep, nutrition, and pace. Whenever compulsion crosses into addiction beyond solo willpower, seeking structured support and treatment is wise mujahada.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'لماذا تفشل خطط التغيير الحماسية بعد أسبوع واحد غالبًا؟', a: 'لأنها تقفز لخطوات ضخمة تستنزف الطاقة دون مراعاة النوم أو البيئة أو التدرج؛ القليل المستمر يبني شخصية أصلب.' },
    ],
    faqsEn: [
      { q: 'Why do intense willpower sprints often collapse after a week?', a: 'Because oversized leaps ignore fatigue and environment. Small, repeatable habits reshape character far more reliably.' },
    ],
    misconceptionsAr: [
      'اعتبار إرهاق البدن بالحرمان من النوم أو الطعام علامة مجاهدة عليا.',
      'لوم النفس بالعجز الأخلاقي عند فشل خطة غير واقعية.',
    ],
    misconceptionsEn: [
      'Equating sleep or food deprivation with spiritual strength.',
      'Calling an unrealistic plan’s failure moral weakness.',
    ],
    refIds: ['REF-Q-001', 'REF-T-003', 'REF-T-008', 'REF-P-017', 'REF-P-004', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A06': {
    articleId: 'M02.B04.C01.S01.A06',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-012', 'WRK-015', 'WRK-041'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يفصل الصبر الفاعل عن الخضوع السلبي للظلم أو ترك التداوي.',
    editorialNoteEn: 'Phase 8 authoring differentiating active patience (sabr) from passive endurance of abuse or avoiding medical care.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وحقوقية لحماية ضحايا العنف من إساءة توظيف الصبر'],
    openVerificationItemsEn: ['Human Sharia and safeguarding review preventing misuse of sabr against abuse victims'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'أنواع الصبر في التراث الإسلامي (Q/T)',
        headingEn: 'Forms of Patience in Islamic Heritage (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'الصبر من أعظم مفاتيح الاتزان في القرآن الكريم: ﴿إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ﴾ (سورة الزمر: 10)، ولا يعني الجمود بل الثبات على القيم في ثلاثة مجالات كما فصل ابن القيم (REF-T-008): الصبر على الطاعة والاستمرار فيها، الصبر عن المعصية والأذى، والصبر عند الابتلاء دون جزع مهلك أو اعتراض على عدل الله.',
        bodyEn:
          'Patience (sabr) anchors emotional steadiness (Surah al-Zumar, 39:10). Ibn al-Qayyim (REF-T-008) describes three active forms: perseverance in good deeds, restraint from harm, and steadiness during hardship without collapsing into despair.',
        citationIds: ['REF-Q-001', 'REF-T-008'],
      },
      {
        key: 'safeguards',
        headingAr: 'ما ليس صبرًا: الصمت على العنف ورفض العلاج (P/E/S)',
        headingEn: 'What Sabr Is Not: Enduring Abuse or Refusing Care (P/E/S)',
        epistemicTag: 'I',
        bodyAr:
          'تؤكد موسوعة الزاهد — انسجامًا مع الكرامة الإنسانية (DIG-01) ومبدأ التداوي النبوي (البخاري #5678) وموجهات السلامة الصحية (REF-E-002) — أن الصبر لا يُلزم الضحية بالصمت على العنف الأسري أو الاعتداء أو الظلم الممكن رفعه، كما لا يعني تحمل مرض جسدي أو نفسي دون علاج؛ بل الشكوى لطبيب أو قاضٍ أو صديق أمين لا تنافي الصبر الجميل.',
        bodyEn:
          'In alignment with human dignity (DIG-01), Prophetic encouragement to seek remedy (Bukhari #5678), and health guidance (REF-E-002), sabr never requires enduring domestic violence, abuse, or removable injustice in silence, nor refusing treatment. Seeking a doctor, lawful protection, or trusted support fully aligns with dignified patience.',
        citationIds: ['REF-S-001', 'REF-E-002', 'REF-I-001'],
      },
      {
        key: 'practice',
        headingAr: 'المرونة النفسية والاتزان وقت الأزمات (P/I)',
        headingEn: 'Psychological Resilience During Crisis (P/I)',
        epistemicTag: 'P',
        bodyAr:
          'يتكامل الصبر مع «المرونة النفسية» (resilience) في تقبّل وجود المشاعر الطبيعية كالحزن والبكاء دون إنكار، مع الاستمرار المتدرج في اتخاذ الخطوات الممكنة يومًا بيوم.',
        bodyEn:
          'Sabr aligns closely with healthy resilience: allowing normal grief or tears without denial while taking manageable, dignified steps one day at a time.',
        citationIds: ['REF-P-003'],
      },
    ],
    faqsAr: [
      { q: 'هل البكاء أو التحدث عن ألمي مع معالج نفسي ينقص من صبري؟', a: 'قطعًا لا؛ التعبير العادل عن الألم وطلب العون المهني يعين على الصبر الحقيقي ويحفظ الصحة.' },
    ],
    faqsEn: [
      { q: 'Does crying or speaking about pain with a therapist undermine patience?', a: 'Never. Honest expression and seeking professional help sustain genuine, healthy patience.' },
    ],
    misconceptionsAr: [
      'أمر المرأة أو الطفل أو الموظف المظلوم بـ«الصبر» بدل حمايتهم ورفع الضرر.',
      'اعتبار الصبر تبلّدًا يُحرّم البكاء أو الحزن عند الفقد.',
    ],
    misconceptionsEn: [
      'Telling abused spouses, children, or workers to endure harm quietly in the name of sabr.',
      'Equating patience with suppressing natural grief after loss.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-008', 'REF-P-003', 'REF-E-002', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A07': {
    articleId: 'M02.B04.C01.S01.A07',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-012', 'WRK-015', 'WRK-029'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يقدم الشكر كفعل قلبي ولساني وسلوكي بعيد عن الإيجابية السامة.',
    editorialNoteEn: 'Phase 8 authoring presenting gratitude (shukr) across heart, speech, and action without toxic positivity.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لتفادي توظيف الشكر لإسكات الألم الحقيقي'],
    openVerificationItemsEn: ['Human review avoiding toxic-positivity misuse of gratitude'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'أركان الشكر الثلاثة في الوحي والتراث (Q/T)',
        headingEn: 'The Three Pillars of Gratitude (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'الشكر ليس مجرد لفظ «الحمد لله» العابر، بل يقترن بالزيادة والبركة: ﴿لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾ (سورة إبراهيم: 7). ويوضحه ابن القيم (REF-T-008) والغزالي (REF-T-005) بثلاثة أركان متكاملة: اعتراف القلب بالنعمة، وثناء اللسان بها، واستعمالها في الخير والعدل دون بطر أو إيذاء.',
        bodyEn:
          'Gratitude (shukr) deepens blessings (Surah Ibrahim, 14:7) and spans three dimensions (REF-T-008, REF-T-005): recognizing the gift inwardly, expressing thanks verbally, and channeling blessings into fairness and kindness.',
        citationIds: ['REF-Q-001', 'REF-T-005', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'أثر الامتنان والفرق عن «الإيجابية السامة» (P)',
        headingEn: 'Benefits of Gratitude vs. Toxic Positivity (P)',
        epistemicTag: 'P',
        bodyAr:
          'تُبرز أدبيات علم النفس المعرفي (REF-P-003) والرفاه (REF-P-015) أن ملاحظة النعم الواقعية تخفّف حدة المقارنة الاجتماعية وتُعيد توازن الانتباه الذي يميل فطريًا لتضخيم التهديد. ولكن يُنبَّه بقوة ضد «الإيجابية السامة» التي تُلزم المتألم أو المكلوم أن يتصنّع الامتنان ليتجاهل حزنه أو ظلمه أو مرضه.',
        bodyEn:
          'Cognitive and well-being research (REF-P-003, REF-P-015) notes that grounded gratitude balances the brain’s negativity bias and eases social comparison. Yet Zahed firmly rejects "toxic positivity"—forcing grieving or hurting people to pretend everything is fine.',
        citationIds: ['REF-P-003', 'REF-P-015'],
      },
      {
        key: 'practice',
        headingAr: 'شكر الناس جزء من شكر الله (I)',
        headingEn: 'Thanking People as Part of Gratitude (I)',
        epistemicTag: 'I',
        bodyAr:
          'أبسط تطبيق يومي: كلمة شكر صريحة لمن أحسن إليك في البيت أو العمل، وتخصيص دقائق قليلة لتسمية نعم صغيرة ملموسة (نفس هادئ، صديق، سقف آمن، فرصة تعلم) مع إبقاء مساحة صريحة للألم عندما يحين وقته.',
        bodyEn:
          'Simple practice: thank the people who support you clearly each day, notice concrete ordinary blessings, and still allow honest room for grief or difficulty.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل أكون جاحدًا إذا اشتكيت من تعب أو ضغط رغم أن عندي نعمًا كثيرة؟', a: 'لا. الجمع بين الاعتراف بالنعمة والاعتراف الصادق بالألم والحاجة للعون هو عين الصدق والاتزان.' },
    ],
    faqsEn: [
      { q: 'Am I ungrateful if I admit feeling exhausted despite having blessings?', a: 'No. Honesty holds both gratitude for gifts and truthful acknowledgement of pain at the same time.' },
    ],
    misconceptionsAr: [
      'استعمال عبارة «اشكر ربك، غيرك أسوأ حالًا» لإسكات متألم أو مريض نفسي.',
      'حصر الشكر في التلفظ باللسان دون أثر في الكرم والعدل.',
    ],
    misconceptionsEn: [
      'Saying "others have it worse" to dismiss real suffering or depression.',
      'Limiting gratitude to words while neglecting fair, kind stewardship.',
    ],
    refIds: ['REF-Q-001', 'REF-T-005', 'REF-T-008', 'REF-P-003', 'REF-P-015', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A08': {
    articleId: 'M02.B04.C01.S01.A08',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-015', 'WRK-012', 'WRK-030'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يفكك الخلط بين الرضا الإيماني وبين الخنوع أو انعدام الطموح.',
    editorialNoteEn: 'Phase 8 authoring separating spiritual contentment (rida) from passivity, resignation, or lack of ambition.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لضابط الرضا دون تبرير الظلم'],
    openVerificationItemsEn: ['Human review ensuring rida never justifies preventable injustice'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'تعريف الرضا ومكانته القلبية (Q/T)',
        headingEn: 'Defining Contentment (Rida) (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'الرضا هو سكينة القلب بحكمة الله وتقديره بعد بذل الجهد المشروع، وتصديق عدله في الابتلاء دون سخط يُفقد الإنسان إنسانيته: ﴿رَّضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ﴾ (سورة البينة: 8). ويميز ابن القيم في «مدارج السالكين» (REF-T-008) بدقة بين الرضا بالقضاء (الذي هو فعل الله العادل) وبين الرضا بالمعصية أو الظلم (وهو غير مطلوب بل واجب الإصلاح ما أمكن).',
        bodyEn:
          'Contentment (rida) is quiet peace with God’s wisdom after sincere effort (Surah al-Bayyinah, 98:8). Ibn al-Qayyim (REF-T-008) draws a vital line: resting in God’s decree is noble, whereas consenting passively to injustice, abuse, or sin is never commanded.',
        citationIds: ['REF-Q-001', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'الرضا مقابل الاستسلام واليأس (P)',
        headingEn: 'Contentment vs. Helpless Resignation (P)',
        epistemicTag: 'P',
        bodyAr:
          'يُوضّح علم النفس المعرفي (REF-P-003) ومفاهيم تحقيق الذات (REF-P-015، REF-P-016) أن القبول الواعي للواقع الذي لا يمكن تغييره الآن يخفف الصراع النفسي العبثي ويوفر الطاقة لتغيير ما يمكن تغييره. أما «الاستسلام العاجز» فينطفئ فيه الأمل ويستسلم الإنسان لأوضاع قابلة للإصلاح.',
        bodyEn:
          'Psychological literature (REF-P-003, REF-P-015, REF-P-016) distinguishes active acceptance—reducing futile inner war over unchangeable facts so energy serves constructive change—from learned helplessness that surrenders to fixable problems.',
        citationIds: ['REF-P-003', 'REF-P-015', 'REF-P-016'],
      },
      {
        key: 'compass',
        headingAr: 'طموح حرّ بلا احتراق (I)',
        headingEn: 'Ambition Without Inner Burnout (I)',
        epistemicTag: 'I',
        bodyAr:
          'يتعايش الرضا مع الطموح الجميل تمامًا: تبذل أقصى جهد متوازن لتحسين علمك ورزقك وعلاقاتك، ثم إذا اختارت الأقدار نتيجة مختلفة قبلتها بسكينة وبدأت جولة جديدة بكرامة.',
        bodyEn:
          'Rida harmonizes with healthy ambition: work earnestly with balance, and when outcomes differ from hopes, receive them with peace and adapt gracefully.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل السعي لتغيير وظيفة سيئة أو علاج مرض ينافي الرضا؟', a: 'بالعكس تمامًا؛ تغيير ما يؤذيك وما يمكن إصلاحه من العمل المشروع والأخذ بالأسباب.' },
    ],
    faqsEn: [
      { q: 'Does seeking a healthier job or medical treatment contradict contentment?', a: 'Not at all. Improving harmful, changeable circumstances is wise action aligned with peace of heart.' },
    ],
    misconceptionsAr: [
      'استعمال «ارضَ بقسمتك» لتسكين المظلوم أو إسكات الفقر القابل للمعالجة.',
      'اعتقاد أن الإنسان الراضي لا يسعى أو لا يخطط لمستقبله.',
    ],
    misconceptionsEn: [
      'Misusing "accept your lot" to silence victims of injustice.',
      'Assuming contentment forbids planning or self-improvement.',
    ],
    refIds: ['REF-Q-001', 'REF-T-008', 'REF-P-003', 'REF-P-015', 'REF-P-016', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A09': {
    articleId: 'M02.B04.C01.S01.A09',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-012', 'WRK-015'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يؤكد أن التوكل يشمل الأخذ الكامل بالأسباب العلمية والطبية لا إهمالها.',
    editorialNoteEn: 'Phase 8 authoring affirming that tawakkul explicitly requires practical, scientific, and medical action.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وطبية للتأكيد الدائم على تكامل التوكل والتداوي'],
    openVerificationItemsEn: ['Human Sharia and medical review of tawakkul + treatment integration'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'التوكل الصحيح مقابل التواكل (Q/S)',
        headingEn: 'Authentic Reliance (Tawakkul) vs. Fatalism (Q/S)',
        epistemicTag: 'Q',
        bodyAr:
          'التوكل هو صدق اعتماد القلب على الله في تحصيل الخير ودفع الضر مع القيام التام بالأسباب المشروعة: ﴿وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ﴾ (سورة الطلاق: 3). ويؤسّس التداوي النبوي الصحيح أن البحث عن العلاج لا يناقض التوكل بل من تمامه، لقوله صلى الله عليه وسلم: «مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً» (صحيح البخاري #5678).',
        bodyEn:
          'Tawakkul is placing deepest trust in God while faithfully taking every lawful, practical means (Surah al-Talaq, 65:3). Authentic Prophetic teaching affirms medical care as part of responsible trust: God sent down no disease without a cure (Sahih al-Bukhari #5678).',
        citationIds: ['REF-Q-001', 'REF-S-001'],
      },
      {
        key: 'heritage_psychology',
        headingAr: 'أثر التوكل في خفض وهم السيطرة المطلقة والقلق (T/P)',
        headingEn: 'Relieving the Illusion of Total Control (T/P)',
        epistemicTag: 'P',
        bodyAr:
          'يُبرز ابن القيم (REF-T-008) والغزالي (REF-T-005) أن ترك السبب قدح في العقل والشرع، وأن الاعتماد على السبب وحده مع نسيان الله يُورث القلق والكبر. وفي علم النفس المعرفي (REF-P-003)، يُعد «التحرر من وهم السيطرة المطلقة» على النتائج الخارجية بعد بذل الجهد عاملًا حاسمًا في تهدئة القلق المزمن والاحتراق.',
        bodyEn:
          'Classical scholars (REF-T-008, REF-T-005) reject both abandoning means and idolizing them. Cognitively (REF-P-003), releasing the illusion of total control over uncertain outcomes—once honest action is done—significantly lowers chronic anxiety and burnout.',
        citationIds: ['REF-T-005', 'REF-T-008', 'REF-P-003'],
      },
      {
        key: 'practice',
        headingAr: 'قاعدة الخطوتين في القرارات والأزمات (I)',
        headingEn: 'Two-Step Rule for Crises & Decisions (I)',
        epistemicTag: 'I',
        bodyAr:
          'في أي أزمة صحية أو مهنية أو أسرية: نفّذ أولًا كل ما تملكه من تخطيط واستشارة وعلاج طبي أو نفسي مرخص، ثم اترك ما خرج عن يدك لله بسكينة حقيقية.',
        bodyEn:
          'In any health, career, or family crisis: take every responsible step—planning, counsel, licensed medical or psychological care—then entrust what lies beyond your reach to God.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل تناول الدواء النفسي أو الذهاب لطبيب يضعف توكلي على الله؟', a: 'قطعًا لا؛ الدواء والاستشارة من الأسباب التي سخّرها الله، وتوكلك هو يقينك بأن الشفاء الحقيقي بيده وحده.' },
    ],
    faqsEn: [
      { q: 'Does taking prescribed psychiatric medication weaken my reliance on God?', a: 'Not at all. Medicine and therapy are means provided by God; tawakkul means trusting Him as the source of healing while honoring those means.' },
    ],
    misconceptionsAr: [
      'رفض العلاج الطبي أو الخطط المالية بدعوى «التوكل على الله».',
      'الخلط بين التواكل الكسول وبين الطمأنينة الإيمانية.',
    ],
    misconceptionsEn: [
      'Refusing medical care or prudent planning in the name of tawakkul.',
      'Confusing passive neglect with spiritual trust.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-T-005', 'REF-T-008', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A10': {
    articleId: 'M02.B04.C01.S01.A10',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-014', 'WRK-015', 'WRK-030'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يفصل حسن الظن بالله عن التمني بلا عمل وعن إنكار الألم.',
    editorialNoteEn: 'Phase 8 authoring separating healthy hope in God from wishful denial or passive complacency.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية ونفسية بشرية لضبط التوازن بين الرجاء والعمل'],
    openVerificationItemsEn: ['Human review balancing hope in mercy with realistic effort'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'حسن الظن بالله: رجاءٌ في الرحمة والحكمة (Q/S)',
        headingEn: 'Good Opinion of God: Trust in Mercy & Wisdom (Q/S)',
        epistemicTag: 'S',
        bodyAr:
          'حسن الظن بالله هو اعتقاد رحمته الواسعة وحكمته وعدله حتى حين لا تظهر الحكمة فورًا لعقولنا المحدودة، وتقريره مستند إلى الحديث القدسي الثابت في الصحيحين: «أَنَا عِنْدَ ظَنِّ عَبْدِي بِي» (رواه البخاري ومسلم — مع إبقاء مطابقة الرقم لطبعة واحدة قيد المراجعة البشرية). ويكمل ذلك التحذير القرآني من اليأس (سورة يوسف: 87).',
        bodyEn:
          'Holding a good opinion of God means trusting His vast mercy and wisdom even when immediate understanding is partial, grounded in the authentic sacred hadith ("I am as My servant expects of Me," recorded in Sahih al-Bukhari and Sahih Muslim—single-edition numbering pending manual check) and Quranic guidance against despair (Surah Yusuf, 12:87).',
        citationIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002'],
      },
      {
        key: 'psychology',
        headingAr: 'التفريق بين حسن الظن والأماني الساذجة (T/P)',
        headingEn: 'Grounded Hope vs. Complacent Wishfulness (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'نبّه ابن القيم في «مدارج السالكين» (REF-T-008) إلى أن حسن الظن يولّد العمل والطمأنينة لا الكسل والغرور؛ فمن عصى أو أهمل دون توبة ثم ادّعى حسن الظن فقد خلط بينه وبين التمني. ومن منظور علم النفس المعرفي (REF-P-003)، يُضاهي التوقع الإيجابي الواقعي مقاومة التهويل والتعميم السلبي (catastrophizing) الذي يُقفل أفق الحلول.',
        bodyEn:
          'Ibn al-Qayyim (REF-T-008) stresses that genuine good expectation inspires effort and peace rather than complacency. Cognitively (REF-P-003), grounded hope counters catastrophic thinking that shuts down problem-solving.',
        citationIds: ['REF-T-008', 'REF-P-003'],
      },
      {
        key: 'compass',
        headingAr: 'المساندة عند فقدان الأمل أو الاكتئاب (I)',
        headingEn: 'Support During Severe Hopelessness (I)',
        epistemicTag: 'I',
        bodyAr:
          'حين يثقل اليأس صدر إنسان بسبب اكتئاب أو صدمة، لا يُعالج بعبارات وعظية قاسية مثل «أنت تسيء الظن بالله»، بل يُحتضن برحمة ويُرافَق إلى طبيب أو معالج نفسي مختص ليعود إليه نور الأمل بأمان.',
        bodyEn:
          'When hopelessness stems from depression or trauma, harsh accusations ("you lack faith in God") cause harm. Respond with gentle presence and guide the person toward licensed care.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'ماذا لو خفتُ من المستقبل رغم رغبتي في حسن الظن بالله؟', a: 'القلق البشري عند عدم اليقين طبيعي ولا ينفي إيمانك؛ حسن الظن هو عودتك المتكررة للطمأنينة بعد لحظة الخوف.' },
    ],
    faqsEn: [
      { q: 'What if I feel worried about the future even though I want to trust God?', a: 'Normal uncertainty anxiety does not negate faith; good expectation is gently returning to hope after fear passes.' },
    ],
    misconceptionsAr: [
      'إهانة المصاب بالاكتئاب بأنه «يسيء الظن بالله».',
      'الاعتماد على حسن الظن لتبرير إهمال العمل والدراسة والعلاج.',
    ],
    misconceptionsEn: [
      'Shaming someone with depression for "distrusting God."',
      'Using optimism as an excuse to neglect effort or care.',
    ],
    refIds: ['REF-Q-001', 'REF-S-001', 'REF-S-002', 'REF-T-008', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A11': {
    articleId: 'M02.B04.C01.S01.A11',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-012', 'WRK-015', 'WRK-030'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يرسم جناحي الخوف والرجاء بتوازن يحمي من الذعر المرضي ومن التسيّب.',
    editorialNoteEn: 'Phase 8 authoring balancing fear (khawf) and hope (raja) to prevent both chronic panic and complacency.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وسريرية للتحذير من خطاب الترهيب المفرط'],
    openVerificationItemsEn: ['Human review cautioning against fear-only spiritual messaging'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'توازن المحبة والخوف والرجاء (Q/T)',
        headingEn: 'Balancing Love, Reverent Fear & Hope (Q/T)',
        epistemicTag: 'Q',
        bodyAr:
          'يجمع القرآن بين هيبة الحق وسعة الرحمة في سياقات متتابعة: ﴿نَبِّئْ عِبَادِي أَنِّي أَنَا الْغَفُورُ الرَّحِيمُ ۝ وَأَنَّ عَذَابِي هُوَ الْعَذَابُ الْأَلِيمُ﴾ (سورة الحجر: 49–50). وقد شبّه التراث الإسلامي — كما عند ابن القيم (REF-T-008) والغزالي (REF-T-005) — القلب بطائر يمضي بالمحبة ويحفظ توازنه بجناحي الخوف والرجاء.',
        bodyEn:
          'The Quran pairs God’s forgiveness and mercy directly with moral accountability (Surah al-Hijr, 15:49–50). Classical scholars (REF-T-008, REF-T-005) picture the heart traveling on love, steadied by the two wings of reverent fear and active hope.',
        citationIds: ['REF-Q-001', 'REF-T-005', 'REF-T-008'],
      },
      {
        key: 'psychology',
        headingAr: 'مخاطر خطاب التخويف المفرط (P)',
        headingEn: 'Risks of Fear-Dominated Messaging (P)',
        epistemicTag: 'P',
        bodyAr:
          'تُظهر الممارسة السريرية (REF-P-001، REF-P-003) أن الخطاب الديني أو التربوي المعتمد على الترهيب وحده يغذي اضطرابات القلق والوسواس والشعور المزمن بالذنب أو النفور، بينما يولد التساهل الذي يُغفل المسؤولية الأخلاقية استهتارًا بحقوق العباد. لذلك تضبط موسوعة الزاهد الميزان بقاعدة الرحمة: عند الضعف أو المرض أو لحظة الاحتضار يُغلَّب جانب الرجاء واللطف.',
        bodyEn:
          'Clinical observation (REF-P-001, REF-P-003) highlights how fear-only religious messaging feeds anxiety, scrupulosity, and burnout—whereas ignoring accountability breeds carelessness. Zahed prioritizes mercy and reassurance especially during vulnerability, illness, or grief.',
        citationIds: ['REF-P-001', 'REF-P-003'],
      },
      {
        key: 'compass',
        headingAr: 'الخوف الصحي يحمي من الظلم لا من الحياة (I)',
        headingEn: 'Healthy Reverence Protects Against Harm, Not Joy (I)',
        epistemicTag: 'I',
        bodyAr:
          'الخوف الإيماني الصحيح هو حياء يردعك عن الظلم والغش والأذى، ثم يتركك تعيش بسلام ورجاء وفرح مشروع.',
        bodyEn:
          'Healthy reverence keeps you away from injustice and deceit while leaving you free to live with calm hope and lawful joy.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'أشعر بأنني أخاف أكثر بكثير مما أرجو وأعاني نوبات ضيق؛ ماذا أفعل؟', a: 'ركز مرحليًا على آيات الرحمة والمغفرة واطلب تقييمًا نفسيًا للقلق، لأن الخوف الذي يخنق الحياة ليس المقصود شرعًا.' },
    ],
    faqsEn: [
      { q: 'Fear overwhelms hope for me and triggers panic—what should I do?', a: 'Lean intentionally toward mercy, pause harsh fear-heavy media, and consider a clinical check for anxiety.' },
    ],
    misconceptionsAr: [
      'اعتبار القلق المزمن أو نوبات الهلع دليلًا على علوّ الخوف من الله.',
      'تخويف الأطفال والمراهقين كأسلوب وحيد في التربية الدينية.',
    ],
    misconceptionsEn: [
      'Calling chronic panic disorders heightened spiritual fear.',
      'Relying on fear as the primary parenting tool.',
    ],
    refIds: ['REF-Q-001', 'REF-T-005', 'REF-T-008', 'REF-P-001', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A12': {
    articleId: 'M02.B04.C01.S01.A12',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-002', 'WRK-015', 'WRK-031'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يقدم الاستقامة كثبات مرن لا كصلابة متجمدة أو كمالية مستحيلة.',
    editorialNoteEn: 'Phase 8 authoring presenting steadfastness (istiqama) as resilient consistency rather than rigid perfectionism.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مطابقة رقم حديث «قل آمنت بالله ثم استقم» لطبعة مسلم المعتمدة', 'مراجعة شرعية بشرية'],
    openVerificationItemsEn: ['Lock single-edition Sahih Muslim number for the istiqama hadith', 'Human Sharia review'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'الاستقامة: ثبات على الطريق الصحيح مع التدرج (Q/S)',
        headingEn: 'Steadfastness: Staying True Over Time (Q/S)',
        epistemicTag: 'Q',
        bodyAr:
          'الاستقامة هي جمع الإيمان بالثبات الأخلاقي والسلوكي المستمر: ﴿إِنَّ الَّذِينَ قَالُوا رَبُّنَا اللَّهُ ثُمَّ اسْتَقَامُوا فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ﴾ (سورة الأحقاف: 13)، وهي الوصية الجامعة في السنة الصحيحة: «قُلْ آمَنْتُ بِاللَّهِ ثُمَّ اسْتَقِمْ» (رواه مسلم — مطابقة الرقم لطبعة واحدة قيد المراجعة البشرية). كما يقرّر القرآن واقعيتها بالسداد والمقاربة: ﴿فَاسْتَقِيمُوا إِلَيْهِ وَاسْتَغْفِرُوهُ﴾ (سورة فصلت: 6) اعترافًا بأن الإنسان يحتاج للاستغفار وسط طريقه.',
        bodyEn:
          'Steadfastness (istiqama) pairs conviction with enduring integrity (Surah al-Ahqaf, 46:13; Sahih Muslim—edition numbering pending manual check). Crucially, Surah Fussilat (41:6) pairs "be steadfast" immediately with "and seek His forgiveness," acknowledging that honest consistency always makes room for imperfection.',
        citationIds: ['REF-Q-001', 'REF-S-002', 'REF-T-008'],
      },
      {
        key: 'modern',
        headingAr: 'الاستمرارية الهادئة ومقاومة الإرهاق (P)',
        headingEn: 'Sustainable Consistency vs. Perfectionism (P)',
        epistemicTag: 'P',
        bodyAr:
          'تؤكد دراسات السلوك والكفاءة الذاتية (REF-P-017، REF-P-006) أن القفزات المرهقة تنتهي غالبًا بالاحتراق، وأن البقاء على مسار معتدل مرن — يستدرك التقصير دون انهيار — أنجح على المدى الطويل في بناء الثقة بالنفس والسلامة الأخلاقية.',
        bodyEn:
          'Behavioral and self-efficacy literature (REF-P-017, REF-P-006) confirms that flexible, steady commitment outperforms brittle all-or-nothing perfectionism over the long run.',
        citationIds: ['REF-P-017', 'REF-P-006'],
      },
      {
        key: 'compass',
        headingAr: 'الثبات الأخلاقي في العمل والأسرة (I)',
        headingEn: 'Steady Ethics at Work & Home (I)',
        epistemicTag: 'I',
        bodyAr:
          'تُقاس الاستقامة في الثبات على العدل واللطف حتى حين يتعب الإنسان أو يختلف مع الناس، والرجوع السريع كلما مال الميزان.',
        bodyEn:
          'True steadfastness shows in consistent fairness and gentleness even under pressure—and prompt course-correction whenever we drift.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل الوقوع في زلة بعد سنوات من الالتزام يعني أن الاستقامة قد انقطعت؟', a: 'لا؛ الاستقامة خط طويل يسمح بالتصحيح السريع ولا ينهدم بسقطة تتبعها توبة ومراجعة.' },
    ],
    faqsEn: [
      { q: 'Does one slip erase years of steadfast effort?', a: 'No. Steadfastness is a long trajectory strengthened by prompt, honest recovery.' },
    ],
    misconceptionsAr: [
      'اعتبار الاستقامة خلوًا مطلقًا من الأخطاء أو التعب.',
      'تفسير الاستقامة بأنها جمود يرفض التعلم والمراجعة.',
    ],
    misconceptionsEn: [
      'Equating istiqama with flawless perfection.',
      'Confusing steadfastness with rigid refusal to learn or adapt.',
    ],
    refIds: ['REF-Q-001', 'REF-S-002', 'REF-T-008', 'REF-P-017', 'REF-P-006', 'REF-I-001'],
  },

  'M02.B04.C01.S01.A13': {
    articleId: 'M02.B04.C01.S01.A13',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-001', 'WRK-002', 'WRK-005', 'WRK-015'],
    editorialNoteAr: 'تأليف موسوعي ضمن المرحلة الثامنة (M02.B04) يقدم تجديد النية وتصحيحها كعادة بسيطة تمنح الحياة معنىً متجددًا.',
    editorialNoteEn: 'Phase 8 authoring presenting ongoing renewal of intention as a gentle habit enriching everyday meaning.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة الشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة شرعية وسريرية لضبط الوقاية من وسواس إعادة النية'],
    openVerificationItemsEn: ['Human Sharia and clinical review safeguarding against compulsive intention-restarting'],
    sections: [
      {
        key: 'foundation',
        headingAr: 'إصلاح النية: تحويل العادة اليومية إلى عمل ذي معنى (S/T)',
        headingEn: 'Reforming Intention: Turning Routine into Meaning (S/T)',
        epistemicTag: 'S',
        bodyAr:
          'يتجدد معنى الحياة كلها بفضل محورية القصد في الحديث الجامع: «إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى» (صحيح البخاري #1، صحيح مسلم #1907). ويوضح التراث (REF-T-001، REF-T-008) أن النية المصلَحة تحوّل الأكل والنوم والعمل والرياضة والإصلاح الأسري من روتين آلي إلى طاعة ومساهمة رحيمة في عمارة الحياة.',
        bodyEn:
          'Because deeds hinge on intention (Sahih al-Bukhari #1; Sahih Muslim #1907), reforming purpose (REF-T-001, REF-T-008) elevates ordinary rest, family care, exercise, and honest labor into meaningful stewardship.',
        citationIds: ['REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008'],
      },
      {
        key: 'safeguards',
        headingAr: 'ضابط ضد الوسواس والتكلف (P)',
        headingEn: 'Safeguard Against Compulsive Rechecking (P)',
        epistemicTag: 'P',
        bodyAr:
          'تُنبّه المراجع السريرية (REF-P-001، REF-P-003) إلى أن تكرار استحضار النية بعبارات جامدة أو إعادة الصلاة والوضوء بحجة «فساد النية» عرض شائع في الوسواس القهري الديني. النية الصحيحة حركة قلب طبيعية هادئة تكفيها دفقة قصد واحدة عند الشروع، وتصحيح لطيف دون ذعر إن لاحظ الإنسان ميلًا للتباهي أو الأنانية.',
        bodyEn:
          'Clinical insight (REF-P-001, REF-P-003) warns that compulsively repeating words of intention or restarting prayers often reflects religious OCD. Authentic intention is simply a calm inner orientation—once set, carry on without anxiety.',
        citationIds: ['REF-P-001', 'REF-P-003'],
      },
      {
        key: 'practice',
        headingAr: 'تعدد النوايا الحسنة في العمل الواحد (I)',
        headingEn: 'Layering Healthy Intentions in One Task (I)',
        epistemicTag: 'I',
        bodyAr:
          'يمكن لعمل يومي واحد (مثل الوظيفة أو رعاية البيت) أن يحمل ثلاث نوايا بسيطة: كفاية النفس والأهل بالحلال، نفع الناس بإتقان، وحفظ الكرامة من ذل السؤال.',
        bodyEn:
          'One ordinary task can hold multiple quiet intentions: lawful provision, genuine benefit to others, and dignified independence.',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل يلزمني التلفظ بالنية بصوت مسموع أو إعادة استحضارها كل دقيقة؟', a: 'لا؛ النية محلها القلب ولا تتطلب تكلفًا لفظيًا ولا مراجعة متوترة كل دقيقة.' },
    ],
    faqsEn: [
      { q: 'Do I have to repeat my intention aloud or check it constantly?', a: 'No. Intention resides naturally in the heart without verbal strain or anxious repetition.' },
    ],
    misconceptionsAr: [
      'الربط بين صحة النية وبين المعاناة والتكرار القهري.',
      'حصر النية الصالحة في الشعائر المسجدية دون العمل والرعاية الأسرية.',
    ],
    misconceptionsEn: [
      'Equating sincere intention with painful compulsive checking.',
      'Restricting good intention strictly to formal rituals.',
    ],
    refIds: ['REF-S-001', 'REF-S-002', 'REF-T-001', 'REF-T-008', 'REF-P-001', 'REF-P-003', 'REF-I-001'],
  },

  'M02.B04.C02.S01.A01': {
    articleId: 'M02.B04.C02.S01.A01',
    lastRevisedAt: '2026-12-24',
    publicationStatus: 'published',
    internalPublishedAt: '2026-12-24',
    internalReviewPassed: true,
    linkedWorkIds: ['WRK-005', 'WRK-015', 'WRK-030', 'WRK-033', 'WRK-036'],
    editorialNoteAr: 'مدخل منهجي مقارن ختامي للكتاب الرابع (M02.B04) يضبط الفروق الدقيقة بين المصطلحات التزكوية والنظائر النفسية الحديثة دون إسقاط قسري.',
    editorialNoteEn: 'Concluding comparative chapter for Book M02.B04 clarifying exact distinctions between tazkiyah concepts and modern psychological constructs.',
    reviewNoteAr: 'نشر تحريري داخلي؛ المراجعة المنهجية والشرعية والنفسية البشرية لم تبدأ بعد.',
    reviewNoteEn: 'Internal editorial publication; human reviews not started yet.',
    openVerificationItemsAr: ['مراجعة أكاديمية متخصصة في علم النفس المقارن وأصول الفقه'],
    openVerificationItemsEn: ['Specialist academic review in comparative psychology and legal methodology'],
    sections: [
      {
        key: 'principle',
        headingAr: 'قاعدة عدم الإسقاط المتعسف (T/P/I)',
        headingEn: 'Principle of Non-Forced Equivalence (T/P/I)',
        epistemicTag: 'I',
        bodyAr:
          'من أخطر الاختزالات الشائعة الادّعاء بأن مصطلحات التزكية الإسلامية (كالمحاسبة والرضا والصبر) تطابق حرفيًا مصطلحات علم النفس الحديث (كالتفكير التأملي أو التقبل أو المرونة النفسية). يعتمد هذا المدخل منهج «الفصل مع الاستفادة» (راجع M01.B01.C01.S01.A06 وM06.B02.C01.S01.A05): فالمفاهيم التزكوية تقوم على علاقة الإنسان بالله والآخرة والمساءلة الأخلاقية، بينما تقيس الأدبيات العلمية الحديثة (REF-P-006، REF-P-008، REF-P-009) سلوكًا ومؤشرات معرفية وانفعالية قابلة للملاحظة والتجربة.',
        bodyEn:
          'Claiming exact one-to-one identity between classical tazkiyah terms and modern psychological constructs distorts both traditions. Following Zahed’s comparative method (REF-P-006, REF-P-008, REF-P-009), tazkiyah explicitly anchors meaning in God, accountability, and ultimate purpose, whereas modern constructs measure observable cognitive, emotional, and behavioral processes.',
        citationIds: ['REF-P-006', 'REF-P-008', 'REF-P-009', 'REF-I-001'],
      },
      {
        key: 'comparisons',
        headingAr: 'مقارنة عملية: المحاسبة والرضا ونظائرهما (T/P)',
        headingEn: 'Practical Contrast: Muhasaba, Rida & Modern Parallels (T/P)',
        epistemicTag: 'T',
        bodyAr:
          'في «المحاسبة» (REF-T-001، REF-T-008) نجد قاسمًا مشتركًا مع «ما وراء المعرفة والمراجعة السلوكية» (REF-P-003، REF-P-004) في رصد الأفكار والعادات وتعديلها، لكن المحاسبة تشمل نية العمل وحقوق العباد والآخرة. وفي «الرضا» نجد تقاطعًا عمليًا مع «التقبل الصحي» في خفض الصراع النفسي تجاه ما لا يُملَك، غير أن الرضا يقوم على الثقة بحكمة الله وعدله ولا يحل محل تغيير الظلم أو علاج الاضطراب. وهذه الدقة تحفظ الكرامة العلمية وتمنع تحويل الدين إلى مجرد تنمية ذاتية أو استخدام التزكية ذريعة لإهمال العلاج (DIG-03، CMP-03).',
        bodyEn:
          'Muhasaba (REF-T-001, REF-T-008) shares self-monitoring tools with reflective cognitive practice (REF-P-003, REF-P-004) while incorporating intention, ethics, and accountability before God. Rida overlaps with healthy acceptance in easing futile resistance, yet rests on trust in divine wisdom rather than indifferent detachment. Preserving these distinctions protects both intellectual honesty and dignified clinical care (DIG-03, CMP-03).',
        citationIds: ['REF-T-001', 'REF-T-008', 'REF-P-003', 'REF-P-004'],
      },
      {
        key: 'practice',
        headingAr: 'كيف ننتفع بالمنهجين بأمان؟ (I)',
        headingEn: 'Benefiting Safely from Both Frameworks (I)',
        epistemicTag: 'I',
        bodyAr:
          'يأخذ القارئ الواعي البوصلة والغاية والرحمة من الوحي والتزكية، ويأخذ أدوات التقييم السلوكي والوقاية والعلاج المرخص من العلم التجريبي — مع نسبة كل فكرة لطبقتها المعرفية (Q/S/T/P/E/I).',
        bodyEn:
          'Draw purpose, ethics, and mercy from revelation and tazkiyah; draw structured behavioral tools and licensed clinical care from empirical science—always labeling each layer honestly (Q/S/T/P/E/I).',
        citationIds: ['REF-I-001'],
      },
    ],
    faqsAr: [
      { q: 'هل يعني التفريق بين المحاسبة والمراقبة النفسية الحديثة أننا لا نستفيد من أدوات علم النفس؟', a: 'على العكس؛ التفريق الواضح يجعل الاستفادة أعمق وأدق دون أن نخلط المعايير أو نظلم التراث أو العلم.' },
    ],
    faqsEn: [
      { q: 'Does distinguishing classical terms from modern constructs stop us from using psychology?', a: 'Not at all. Clear boundaries enable deeper, safer collaboration without distorting either heritage or empirical science.' },
    ],
    misconceptionsAr: [
      'القول بأن «الرضا هو نفسه التقبل السريري تمامًا» أو «المحاسبة هي نفسها CBT».',
      'اختزال التزكية في نصائح إنتاجية وتطوير ذات خالية من القيم والأخلاق.',
    ],
    misconceptionsEn: [
      'Claiming rida is identical to clinical acceptance or muhasaba equals CBT.',
      'Reducing spiritual refinement to value-free productivity hacks.',
    ],
    refIds: ['REF-T-001', 'REF-T-008', 'REF-P-003', 'REF-P-004', 'REF-P-006', 'REF-P-008', 'REF-P-009', 'REF-I-001'],
  },
};
